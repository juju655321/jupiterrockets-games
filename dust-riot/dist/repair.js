(()=>{function Ed(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(h=>h?.connected),a=o.find(h=>/8bitdo|pro 2/i.test(h.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],h=>h.pressed||h.value>.52),u=h=>c[h]&&!i[h],f=t(a?.axes[0]),p=t(a?.axes[1]),d=t(a?.axes[2]),x=t(a?.axes[3]),y=c[14]?-1:c[15]?1:f,g=c[12]?-1:c[13]?1:p;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=y<-.65,c[18]=y>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:y,dy:g,pan:d,tilt:x,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function Cd(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let g of u)g();a=null}for(let[g,h,b]of[["walk","dx","dy"],["aim","pan","tilt"]]){let _=function(){v=null,c[h]=c[b]=0,m.style.transform=""},A=function(T){if(v!==T.pointerId)return;let S=w.getBoundingClientRect(),M=S.width*.36,C=T.clientX-S.left-S.width/2,I=T.clientY-S.top-S.height/2,E=M/Math.max(M,Math.hypot(C,I));c[h]=C*E/M,c[b]=I*E/M,m.style.transform="translate("+C*E+"px,"+I*E+"px)"},w=i(g),m=w.firstElementChild,v;u.push(_),w.onpointerdown=T=>{v==null&&(T.preventDefault(),t(),v=T.pointerId,w.setPointerCapture?.(v),A(T))},w.onpointermove=A,w.onpointerup=w.onpointercancel=w.onlostpointercapture=T=>{T.pointerId===v&&_()}}let p=i("road");p.onpointerdown=g=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:g.pointerId,x:g.clientX,y:g.clientY},p.setPointerCapture?.(g.pointerId))},p.onpointermove=g=>{if(a?.id!==g.pointerId)return;let h=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(g.clientX-a.x)*h,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(g.clientY-a.y)*h)),a.x=g.clientX,a.y=g.clientY},p.onpointerup=p.onpointercancel=p.onlostpointercapture=g=>{a?.id===g.pointerId&&(a=null)};function d(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],d();try{localStorage.setItem("dust.repair.layout",o)}catch{}},d();let x="";function y(){let g=e.pilot?e.mode:"guided";x!==g&&(f(),x=g,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",g==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=g==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:y,reset:f,enabled:l,get layout(){return o}}}var nm=["twin","heavy","rocket","twin","heavy"],gr=i=>nm[i]||"twin";var Rd=i=>gr(i.model)==="rocket"?1:36;function xa(i){return gr(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var im=.127;var I3=.62+im;var Pd=[.521,.772,1.877,.688,1.892,1.33,.68],rm=[.353,.624,1.952,.63,1.963,1.01,.79],sm=[.545,1.012,1.95,.842,1.952,1.4,.65],om=[.521,.958,2.062,.937,2.065,1.39,.91],Dd=[.57,.816,1.963,.665,1.982,1.61,.79];function kr(i,e,t,n,r,s){let o=Math.cos(n),a=Math.sin(n),l=e-i*(o*1.123-a*1.48),c=t+i*(a*1.123+o*1.48),u=[0,e-i*(.021*o+.279*a),t+i*(.021*a-.279*o)],f=[[-.448*i,e,t],u,[.448*i,e,t]];return{size:i,offset:[0,l,c],angle:n,points:f,roof:r,tail:s}}var am=kr(.78,1.109,-1.421,.061,2.36,Pd),lm=kr(.78,1.041,-1.421,.199,2.21,Pd),cm=kr(.69,1.354,-1.423,.222,2.48,rm),um=kr(.815,1.115,-1.501,.143,2.1,sm),Id=kr(.86,1.326,-1.506,.088,2.273,om),fm=kr(.93,1.217,-1.48,.021,2.168,Dd),hm=kr(.93,1.217,-1.48,.021,2.168,[.595,.88,2.28,.683,2.322,1.12,.695]),dm=kr(1,1.123,-1.48,0,2.1,Dd);function xr(i=3,e=2){return i===0?e===1||e===3?lm:am:i===1?cm:i===2?um:[hm,Id,dm,fm,Id][e]}var Cl=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var pm=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Ld(i){return[i,...pm.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var Js=[16735235,40959,16759809,16716581,13511935,63642];var hs=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Fd=Ld(hs),Cn=12e3;var{sin:gn,cos:Ks,abs:ya,atan:Z3,exp:J3,max:mm,min:vf}=Math,Be=(i,e,t)=>mm(e,vf(i,t));function $s(i){return i=Be(i,0,1),i*i*(3-2*i)}var Bi=i=>$s(vf((i-3920)/260,(6110-i)/260)),on=i=>9.64+.55*gn(i/131)+.32*gn(i/64)+Bi(i)*1.2-.79*$s(vf((i-6e3)/250,(8050-i)/240)),fs=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],Il=new Float32Array(Cn+1);function Ud(i){if(!i||i===fs.length-1)return 0;let[e,t]=fs[i],[n,r]=fs[i-1],[s,o]=fs[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<fs.length;i++){let[e,t]=fs[i-1],[n,r]=fs[i],s=n-e,o=Ud(i-1)*s,a=Ud(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;Il[l]=t+(r-t)*$s(c)+c*(1-c)*(o*(1-c)-a*c)}}function It(i){if(i<=0||i>=Cn)return 0;let e=Math.floor(i);return Il[e]+(i-e)*(Il[e+1]-Il[e])}var Oi=i=>(It(i+2)-It(i-2))*.25,Si=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Rl=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],Bn=[];function Mi(i,e,t){Bn.push({s:i,x:It(i)+e,kind:t})}Mi(65,-2.65,"nitro");Mi(65,2.65,"shield");for(let i=0;i<Si.length;i++){let[e]=Si[i],t=i%2?1:-1,n=Si[i+1]?.[0]??Cn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(Mi(e+25,s,Rl[i%3]),i%4===2&&Mi(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);Mi(o,-a,Rl[(i+1)%3]),Mi(o,a,Rl[3+[2,3,1,0,1,3][i%6]])}i+1<Si.length&&r>270&&Mi(n-76,-t*(i%4===1?.25:2.8),Rl[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;Bn.every(t=>ya(t.s-e)>14)&&Si.every(t=>ya(t[0]-e)>22)&&Mi(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(Bn.some(r=>ya(r.s-n)<14)||Si.some(r=>n>=r[0]-13&&n<r[0]+48))){Mi(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Mi(87,-1.2,"fury");Mi(245,0,"fury");var va=Bn.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<va.length;i++){let e=Math.round((va[i]+va[i-1])/2);if(!(va[i]-va[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(Bn.some(r=>ya(r.s-n)<18)||Si.some(r=>n>=r[0]-15&&n<r[0]+70))){Mi(n,0,"fury");break}}}Bn.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var Pl=new Float32Array(Cn+1);for(let[i,e,t]of Si)for(let n=-t;n<=t;n++)Pl[i+n]=e*.5*(1+Ks(n*Math.PI/t));function gm(i){let e=Math.floor(i);return(i>0&&i<Cn?Pl[e]+(i-e)*(Pl[e+1]-Pl[e]):0)+(1-Bi(i))*(3.5*gn(i*.011)+1.3*gn(i*.023)+.28*gn(i*.047))+.19*gn(i*.031)}function Le(i,e){let t=i-It(e),n=ya(t);if(n>=240)return 0;let r=1-Bi(e),s=0;if(n<84){s=gm(e)+r*(t*.019*gn(e*.026)+.067*gn(e*.095+i*.22)+.028*Ks(e*.159-i*.16));let x=$s((n-on(e)+1.1)/51);if(x&&(s+=x*(13+8*gn(e/48+i/26)+3*gn(i/11+e/17)+6*Ks(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*gn(.024*e-.013*i)+.15*gn(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Ks(e*.052+i*.017),l=.058*i-.019*e+.81*gn(.018*i+.027*e),c=gn(o+.24*Ks(2*o)+.065*gn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=gn(l*.73+gn(o)*1.23),p=1.1-1.09*Math.sqrt(f*f+.018),d=1.7+(.09+.91*r)*(u*(16.8+6.5*Ks(a))+5.2*gn(a*.73)+2.3*gn(.041*i+.023*e)+p*(2.3+2.8*u));return n<84?s+$s((n-20)/64)*(d-s):d*(1-$s((n-120)/120))}var xm=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function vm(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||xm[i],model:n,bot:!e.name,x:s,s:r,y:Le(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:Rd({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Nd(i=[],e=!1){let t=e?1:Be(i.length,2,10),n=Array.from({length:t},(r,s)=>vm(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var{sin:yf,cos:ym,hypot:_f,abs:Bd,min:_a,max:Mf}=Math,On=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],bf=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function _m(i,e){let t=bf.findIndex(l=>l[0]>=e),[n,r]=bf[t-1],[s,o]=bf[t],a=Be((.39-Bd(i))*10,0,1)*Be(_a(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*Mf(0,1-Bd(e-.11)*6)}function Od(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=_a(2,r+1))}function c(u,f,p,d){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Be(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let x=yf(i.yaw),y=ym(i.yaw),g=f.dx||0,h=f.dy||0,b=.78*u/Mf(1,_f(g,h)),w=Be(i.z+b*(x*g+y*h),-1.66,1.52),m=.58-.16*Be(_a(w+.44,1.53-w)*3,0,1),v=Be(i.x+b*(y*g-x*h),-m,m),_=_a(1,_f(v-i.x,w-i.z)/b);i.x=v,i.z=w,i.moving=_>.03,i.notice-=u;let A=v+x*.364+y*.038,T=w-y*.364+x*.038,S=1/0;for(let[M,[C,I]]of On.entries()){let E=_f(C-A,I-T);i.fix[M]<3&&E<S&&(S=E,i.idx=M)}return i.target=S<=.198&&i.pitch>.32?i.idx:-1,i.label=On[i.idx][2],i.range=S,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=_a(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:Mf(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*_*yf(24*p)+.003*yf(p*19),d.group.position.set(v,_m(v,w)+i.bob,w),d.group.rotation.y=-i.yaw,d.group.scale.setScalar(1),d.group.visible=!0,d.update(p,i.hit,!0,_),_}return{init:o,stop:a,center:s,strike:l,walk:c}}var gp=0,ah=1,xp=2;var el=1,vp=2,or=3,Hi=0,Dn=1,Ct=2,Er=0,vs=1,oi=2,lh=3,ch=4,yp=5,Jr=100,_p=101,bp=102,Mp=103,Sp=104,wp=200,Tp=201,Ap=202,Ep=203,lc=204,cc=205,Cp=206,Rp=207,Ip=208,Pp=209,Dp=210,Lp=211,Up=212,Fp=213,Np=214,Vc=0,Gc=1,Hc=2,ys=3,Wc=4,Xc=5,qc=6,Yc=7,Zc=0,Bp=1,Op=2,Cr=0,zp=1,kp=2,Vp=3,Gp=4,Hp=5,Wp=6,Xp=7;var uh=300,Es=301,Cs=302,Do=303,Jc=304,tl=306,In=1e3,Yr=1001,nr=1002,ri=1003,qp=1004;var nl=1005;var jt=1006,Kc=1007;var Ln=1008,fh=1008,Xi=1009,hh=1010,dh=1011,Lo=1012,$c=1013,ar=1014,qi=1015,Uo=1016,jc=1017,Qc=1018,Fo=1020,ph=35902,mh=35899,gh=1021,xh=1022,Zn=1023,vo=1026,No=1027,Bo=1028,eu=1029,vh=1030,tu=1031;var nu=1033,il=33776,rl=33777,sl=33778,ol=33779,iu=35840,ru=35841,su=35842,ou=35843,au=36196,lu=37492,cu=37496,uu=37808,fu=37809,hu=37810,du=37811,pu=37812,mu=37813,gu=37814,xu=37815,vu=37816,yu=37817,_u=37818,bu=37819,Mu=37820,Su=37821,wu=36492,Tu=36494,Au=36495,Eu=36283,Cu=36284,Ru=36285,Iu=36286;var Ua=2300,uc=2301,oc=2302,Qf=2400,eh=2401,th=2402;var Yp=3200,Zp=3201;var Pu=0,Jp=1,Yi="",Pt="srgb",_s="srgb-linear",Fa="linear",Ut="srgb";var xs=7680;var nh=519,Kp=512,$p=513,jp=514,yh=515,Qp=516,e0=517,t0=518,n0=519,fc=35044,Bt=35048;var _h="300 es",Gi=2e3,Na=2001;var Tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sf=Math.PI/180,hc=180/Math.PI;function Zr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function bm(i,e){return(i%e+e)%e}function wf(i,e,t){return(1-t)*i+t*e}function tr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],p=s[o+0],d=s[o+1],x=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=x,e[t+3]=y;return}if(f!==y||l!==p||c!==d||u!==x){let g=1-a,h=l*p+c*d+u*x+f*y,b=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let v=Math.sqrt(w),_=Math.atan2(v,h*b);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v}let m=a*b;if(l=l*g+p*m,c=c*g+d*m,u=u*g+x*m,f=f*g+y*m,g===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],p=s[o+1],d=s[o+2],x=s[o+3];return e[t]=a*x+u*f+l*d-c*p,e[t+1]=l*x+u*p+c*f-a*d,e[t+2]=c*x+u*d+a*p-l*f,e[t+3]=u*x-a*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),p=l(n/2),d=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"YXZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"ZXY":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"ZYX":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"YZX":this._x=p*u*f+c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f-p*d*x;break;case"XZY":this._x=p*u*f-c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tf.copy(this).projectOnVector(e),this.sub(Tf)}reflect(e){return this.sub(Tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tf=new V,zd=new Qt,ft=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],x=n[8],y=r[0],g=r[3],h=r[6],b=r[1],w=r[4],m=r[7],v=r[2],_=r[5],A=r[8];return s[0]=o*y+a*b+l*v,s[3]=o*g+a*w+l*_,s[6]=o*h+a*m+l*A,s[1]=c*y+u*b+f*v,s[4]=c*g+u*w+f*_,s[7]=c*h+u*m+f*A,s[2]=p*y+d*b+x*v,s[5]=p*g+d*w+x*_,s[8]=p*h+d*m+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,p=a*l-u*s,d=c*s-o*l,x=t*f+n*p+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=p*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Af.makeScale(e,t)),this}rotate(e){return this.premultiply(Af.makeRotation(-e)),this}translate(e,t){return this.premultiply(Af.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Af=new ft;function bh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){let i=yo("canvas");return i.style.display="block",i}var kd={};function _o(i){i in kd||(kd[i]=!0,console.warn(i))}function r0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Vd=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ut&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(r.r=xo(r.r),r.g=xo(r.g),r.b=xo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yi?Fa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _o("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _o("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var Mt=Mm();function wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=yo("canvas")),js.width=e.width,js.height=e.height;let r=js.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=wr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wr(t[n]/255)*255):t[n]=wr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ef(r[o].image)):s.push(Ef(r[o]))}else s=Ef(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ef(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wm=0,Cf=new V,Vn=class i extends Tr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yr,r=Yr,s=jt,o=Ln,a=Zn,l=Xi,c=i.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Zr(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cf).x}get height(){return this.source.getSize(Cf).y}get depth(){return this.source.getSize(Cf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=uh;Vn.DEFAULT_ANISOTROPY=1;var Lt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],x=l[9],y=l[2],g=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,m=(d+1)/2,v=(h+1)/2,_=(u+p)/4,A=(f+y)/4,T=(x+g)/4;return w>m&&w>v?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=_/n,s=A/n):m>v?m<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),n=_/r,s=T/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=A/s,r=T/s),this.set(n,r,s,t),this}let b=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(f-y)/b,this.z=(p-u)/b,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pc=class extends Tr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Vn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new bo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ba=class extends Vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends Vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ll.copy(n.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),Ul.subVectors(this.max,ba),Qs.subVectors(e.a,ba),eo.subVectors(e.b,ba),to.subVectors(e.c,ba),Vr.subVectors(eo,Qs),Gr.subVectors(to,eo),ds.subVectors(Qs,to);let t=[0,-Vr.z,Vr.y,0,-Gr.z,Gr.y,0,-ds.z,ds.y,Vr.z,0,-Vr.x,Gr.z,0,-Gr.x,ds.z,0,-ds.x,-Vr.y,Vr.x,0,-Gr.y,Gr.x,0,-ds.y,ds.x,0];return!Rf(t,Qs,eo,to,Ul)||(t=[1,0,0,0,1,0,0,0,1],!Rf(t,Qs,eo,to,Ul))?!1:(Fl.crossVectors(Vr,Gr),t=[Fl.x,Fl.y,Fl.z],Rf(t,Qs,eo,to,Ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vr=[new V,new V,new V,new V,new V,new V,new V,new V],zi=new V,Ll=new ir,Qs=new V,eo=new V,to=new V,Vr=new V,Gr=new V,ds=new V,ba=new V,Ul=new V,Fl=new V,ps=new V;function Rf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ps.fromArray(i,s);let a=r.x*Math.abs(ps.x)+r.y*Math.abs(ps.y)+r.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Tm=new ir,Ma=new V,If=new V,rr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ma,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(If.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(If)),this.expandByPoint(Ma.copy(e.center).sub(If))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yr=new V,Pf=new V,Nl=new V,Hr=new V,Df=new V,Bl=new V,Lf=new V,Mo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yr.copy(this.origin).addScaledVector(this.direction,t),yr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Pf.copy(e).add(t).multiplyScalar(.5),Nl.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(Pf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Nl),a=Hr.dot(this.direction),l=-Hr.dot(Nl),c=Hr.lengthSq(),u=Math.abs(1-o*o),f,p,d,x;if(u>0)if(f=o*l-a,p=o*a-l,x=s*u,f>=0)if(p>=-x)if(p<=x){let y=1/u;f*=y,p*=y,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-x?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c):p<=x?(f=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Pf).addScaledVector(Nl,p),d}intersectSphere(e,t){yr.subVectors(e.center,this.origin);let n=yr.dot(this.direction),r=yr.dot(yr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yr)!==null}intersectTriangle(e,t,n,r,s){Df.subVectors(t,e),Bl.subVectors(n,e),Lf.crossVectors(Df,Bl);let o=this.direction.dot(Lf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hr.subVectors(this.origin,e);let l=a*this.direction.dot(Bl.crossVectors(Hr,Bl));if(l<0)return null;let c=a*this.direction.dot(Df.cross(Hr));if(c<0||l+c>o)return null;let u=-a*Hr.dot(Lf);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,p,d,x,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,p,d,x,y,g)}set(e,t,n,r,s,o,a,l,c,u,f,p,d,x,y,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=x,h[11]=y,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/no.setFromMatrixColumn(e,0).length(),s=1/no.setFromMatrixColumn(e,1).length(),o=1/no.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=o*u,d=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+x*c,t[5]=p-y*c,t[9]=-a*l,t[2]=y-p*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,d=l*f,x=c*u,y=c*f;t[0]=p+y*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-x,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,d=l*f,x=c*u,y=c*f;t[0]=p-y*a,t[4]=-o*f,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*u,t[9]=y-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,d=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=x*c-d,t[8]=p*c+y,t[1]=l*f,t[5]=y*c+p,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-p*f,t[8]=x*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+x,t[10]=p-y*f}else if(e.order==="XZY"){let p=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+y,t[5]=o*u,t[9]=d*f-x,t[2]=x*f-d,t[6]=a*u,t[10]=y*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Em)}lookAt(e,t,n){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Wr.crossVectors(n,hi),Wr.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Wr.crossVectors(n,hi)),Wr.normalize(),Ol.crossVectors(hi,Wr),r[0]=Wr.x,r[4]=Ol.x,r[8]=hi.x,r[1]=Wr.y,r[5]=Ol.y,r[9]=hi.y,r[2]=Wr.z,r[6]=Ol.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],x=n[2],y=n[6],g=n[10],h=n[14],b=n[3],w=n[7],m=n[11],v=n[15],_=r[0],A=r[4],T=r[8],S=r[12],M=r[1],C=r[5],I=r[9],E=r[13],R=r[2],U=r[6],O=r[10],X=r[14],H=r[3],me=r[7],Y=r[11],ce=r[15];return s[0]=o*_+a*M+l*R+c*H,s[4]=o*A+a*C+l*U+c*me,s[8]=o*T+a*I+l*O+c*Y,s[12]=o*S+a*E+l*X+c*ce,s[1]=u*_+f*M+p*R+d*H,s[5]=u*A+f*C+p*U+d*me,s[9]=u*T+f*I+p*O+d*Y,s[13]=u*S+f*E+p*X+d*ce,s[2]=x*_+y*M+g*R+h*H,s[6]=x*A+y*C+g*U+h*me,s[10]=x*T+y*I+g*O+h*Y,s[14]=x*S+y*E+g*X+h*ce,s[3]=b*_+w*M+m*R+v*H,s[7]=b*A+w*C+m*U+v*me,s[11]=b*T+w*I+m*O+v*Y,s[15]=b*S+w*E+m*X+v*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],d=e[14],x=e[3],y=e[7],g=e[11],h=e[15];return x*(+s*l*f-r*c*f-s*a*p+n*c*p+r*a*d-n*l*d)+y*(+t*l*d-t*c*p+s*o*p-r*o*d+r*c*u-s*l*u)+g*(+t*c*f-t*a*d-s*o*f+n*o*d+s*a*u-n*c*u)+h*(-r*a*u-t*l*f+t*a*p+r*o*f-n*o*p+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],d=e[11],x=e[12],y=e[13],g=e[14],h=e[15],b=f*g*c-y*p*c+y*l*d-a*g*d-f*l*h+a*p*h,w=x*p*c-u*g*c-x*l*d+o*g*d+u*l*h-o*p*h,m=u*y*c-x*f*c+x*a*d-o*y*d-u*a*h+o*f*h,v=x*f*l-u*y*l-x*a*p+o*y*p+u*a*g-o*f*g,_=t*b+n*w+r*m+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/_;return e[0]=b*A,e[1]=(y*p*s-f*g*s-y*r*d+n*g*d+f*r*h-n*p*h)*A,e[2]=(a*g*s-y*l*s+y*r*c-n*g*c-a*r*h+n*l*h)*A,e[3]=(f*l*s-a*p*s-f*r*c+n*p*c+a*r*d-n*l*d)*A,e[4]=w*A,e[5]=(u*g*s-x*p*s+x*r*d-t*g*d-u*r*h+t*p*h)*A,e[6]=(x*l*s-o*g*s-x*r*c+t*g*c+o*r*h-t*l*h)*A,e[7]=(o*p*s-u*l*s+u*r*c-t*p*c-o*r*d+t*l*d)*A,e[8]=m*A,e[9]=(x*f*s-u*y*s-x*n*d+t*y*d+u*n*h-t*f*h)*A,e[10]=(o*y*s-x*a*s+x*n*c-t*y*c-o*n*h+t*a*h)*A,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*d-t*a*d)*A,e[12]=v*A,e[13]=(u*y*r-x*f*r+x*n*p-t*y*p-u*n*g+t*f*g)*A,e[14]=(x*a*r-o*y*r-x*n*l+t*y*l+o*n*g-t*a*g)*A,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*p+t*a*p)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,p=s*c,d=s*u,x=s*f,y=o*u,g=o*f,h=a*f,b=l*c,w=l*u,m=l*f,v=n.x,_=n.y,A=n.z;return r[0]=(1-(y+h))*v,r[1]=(d+m)*v,r[2]=(x-w)*v,r[3]=0,r[4]=(d-m)*_,r[5]=(1-(p+h))*_,r[6]=(g+b)*_,r[7]=0,r[8]=(x+w)*A,r[9]=(g-b)*A,r[10]=(1-(p+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=no.set(r[0],r[1],r[2]).length(),o=no.set(r[4],r[5],r[6]).length(),a=no.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ki.copy(this);let c=1/s,u=1/o,f=1/a;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=f,ki.elements[9]*=f,ki.elements[10]*=f,t.setFromRotationMatrix(ki),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Gi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),x,y;if(l)x=s/(o-s),y=o*s/(o-s);else if(a===Gi)x=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Na)x=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Gi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),p=-(t+e)/(t-e),d=-(n+r)/(n-r),x,y;if(l)x=1/(o-s),y=o/(o-s);else if(a===Gi)x=-2/(o-s),y=-(o+s)/(o-s);else if(a===Na)x=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},no=new V,ki=new vt,Am=new V(0,0,0),Em=new V(1,1,1),Wr=new V,Ol=new V,hi=new V,Hd=new vt,Wd=new Qt,Sn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cm=0,Xd=new V,io=new Qt,_r=new vt,zl=new V,Sa=new V,Rm=new V,Im=new Qt,qd=new V(1,0,0),Yd=new V(0,1,0),Zd=new V(0,0,1),Jd={type:"added"},Pm={type:"removed"},ro={type:"childadded",child:null},Uf={type:"childremoved",child:null},Et=class i extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Sn,n=new Qt,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new ft}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis(qd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return Xd.copy(e).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zl.copy(e):zl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(Sa,zl,this.up):_r.lookAt(zl,Sa,this.up),this.quaternion.setFromRotationMatrix(_r),r&&(_r.extractRotation(r.matrixWorld),io.setFromRotationMatrix(_r),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),ro.child=e,this.dispatchEvent(ro),ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,Rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Et.DEFAULT_UP=new V(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new V,br=new V,Ff=new V,Mr=new V,so=new V,oo=new V,Kd=new V,Nf=new V,Bf=new V,Of=new V,zf=new Lt,kf=new Lt,Vf=new Lt,Sr=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Vi.subVectors(e,t),r.cross(Vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Vi.subVectors(r,t),br.subVectors(n,t),Ff.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(br),l=Vi.dot(Ff),c=br.dot(br),u=br.dot(Ff),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,d=(c*l-a*u)*p,x=(o*u-a*l)*p;return s.set(1-d-x,x,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Mr)===null?!1:Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mr.x),l.addScaledVector(o,Mr.y),l.addScaledVector(a,Mr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return zf.setScalar(0),kf.setScalar(0),Vf.setScalar(0),zf.fromBufferAttribute(e,t),kf.fromBufferAttribute(e,n),Vf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(zf,s.x),o.addScaledVector(kf,s.y),o.addScaledVector(Vf,s.z),o}static isFrontFacing(e,t,n,r){return Vi.subVectors(n,t),br.subVectors(e,t),Vi.cross(br).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),br.subVectors(this.a,this.b),Vi.cross(br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;so.subVectors(r,n),oo.subVectors(s,n),Nf.subVectors(e,n);let l=so.dot(Nf),c=oo.dot(Nf);if(l<=0&&c<=0)return t.copy(n);Bf.subVectors(e,r);let u=so.dot(Bf),f=oo.dot(Bf);if(u>=0&&f<=u)return t.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(so,o);Of.subVectors(e,s);let d=so.dot(Of),x=oo.dot(Of);if(x>=0&&d<=x)return t.copy(s);let y=d*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(oo,a);let g=u*x-d*f;if(g<=0&&f-u>=0&&d-x>=0)return Kd.subVectors(s,r),a=(f-u)/(f-u+(d-x)),t.copy(r).addScaledVector(Kd,a);let h=1/(g+y+p);return o=y*h,a=p*h,t.copy(n).addScaledVector(so,o).addScaledVector(oo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xr={h:0,s:0,l:0},kl={h:0,s:0,l:0};function Gf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Mt.workingColorSpace){if(e=bm(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Gf(o,s,e+1/3),this.g=Gf(o,s,e),this.b=Gf(o,s,e-1/3)}return Mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=s0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Mt.workingToColorSpace(kn.copy(this),e),Math.round(mt(kn.r*255,0,255))*65536+Math.round(mt(kn.g*255,0,255))*256+Math.round(mt(kn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(kn.copy(this),t);let n=kn.r,r=kn.g,s=kn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Pt){Mt.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,r=kn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Xr),this.setHSL(Xr.h+e,Xr.s+t,Xr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xr),e.getHSL(kl);let n=wf(Xr.h,kl.h,t),r=wf(Xr.s,kl.s,t),s=wf(Xr.l,kl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Ye;Ye.NAMES=s0;var Dm=0,Ai=class extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=vs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==Hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lc&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==Jr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tt=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var hn=new V,Vl=new Ge,Lm=0,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fc&&(e.usage=this.usage),e}};var za=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ka=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Um=0,wi=new vt,Hf=new Et,ao=new V,di=new ir,wa=new ir,Mn=new V,ct=class i extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bh(e)?ka:za)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ft().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return Hf.lookAt(e),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];di.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(di.min,wa.min),di.expandByPoint(Mn),Mn.addVectors(di.max,wa.max),di.expandByPoint(Mn)):(di.expandByPoint(wa.min),di.expandByPoint(wa.max))}di.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Mn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Mn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(ao.fromBufferAttribute(e,c),Mn.add(ao)),r=Math.max(r,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new V,l[T]=new V;let c=new V,u=new V,f=new V,p=new Ge,d=new Ge,x=new Ge,y=new V,g=new V;function h(T,S,M){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),p.fromBufferAttribute(s,T),d.fromBufferAttribute(s,S),x.fromBufferAttribute(s,M),u.sub(c),f.sub(c),d.sub(p),x.sub(p);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(C),a[T].add(y),a[S].add(y),a[M].add(y),l[T].add(g),l[S].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,S=b.length;T<S;++T){let M=b[T],C=M.start,I=M.count;for(let E=C,R=C+I;E<R;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let w=new V,m=new V,v=new V,_=new V;function A(T){v.fromBufferAttribute(r,T),_.copy(v);let S=a[T];w.copy(S),w.sub(v.multiplyScalar(v.dot(S))).normalize(),m.crossVectors(_,S);let C=m.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,C)}for(let T=0,S=b.length;T<S;++T){let M=b[T],C=M.start,I=M.count;for(let E=C,R=C+I;E<R;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,f=new V;if(e)for(let p=0,d=e.count;p<d;p+=3){let x=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),d=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let h=0;h<u;h++)p[x++]=c[d++]}return new ut(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$d=new vt,ms=new Mo,Gl=new rr,jd=new V,Hl=new V,Wl=new V,Xl=new V,Wf=new V,ql=new V,Qd=new V,Yl=new V,nt=class extends Et{constructor(e=new ct,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ql.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Wf.fromBufferAttribute(f,e),o?ql.addScaledVector(Wf,u):ql.addScaledVector(Wf.sub(t),u))}t.add(ql)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(s),ms.copy(e.ray).recast(e.near),!(Gl.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Gl,jd)===null||ms.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&($d.copy(s).invert(),ms.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=p.length;x<y;x++){let g=p[x],h=o[g.materialIndex],b=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let m=b,v=w;m<v;m+=3){let _=a.getX(m),A=a.getX(m+1),T=a.getX(m+2);r=Zl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=x,h=y;g<h;g+=3){let b=a.getX(g),w=a.getX(g+1),m=a.getX(g+2);r=Zl(this,o,e,n,c,u,f,b,w,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=p.length;x<y;x++){let g=p[x],h=o[g.materialIndex],b=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let m=b,v=w;m<v;m+=3){let _=m,A=m+1,T=m+2;r=Zl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=x,h=y;g<h;g+=3){let b=g,w=g+1,m=g+2;r=Zl(this,o,e,n,c,u,f,b,w,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Fm(i,e,t,n,r,s,o,a){let l;if(e.side===Dn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Hi,a),l===null)return null;Yl.copy(a),Yl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yl);return c<t.near||c>t.far?null:{distance:c,point:Yl.clone(),object:i}}function Zl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Hl),i.getVertexPosition(l,Wl),i.getVertexPosition(c,Xl);let u=Fm(i,e,t,n,Hl,Wl,Xl,Qd);if(u){let f=new V;Sr.getBarycoord(Qd,Hl,Wl,Xl,f),r&&(u.uv=Sr.getInterpolatedAttribute(r,a,l,c,f,new Ge)),s&&(u.uv1=Sr.getInterpolatedAttribute(s,a,l,c,f,new Ge)),o&&(u.normal=Sr.getInterpolatedAttribute(o,a,l,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new V,materialIndex:0};Sr.getNormal(Hl,Wl,Xl,p.normal),u.face=p,u.barycoord=f}return u}var an=class i extends ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,d=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(f,2));function x(y,g,h,b,w,m,v,_,A,T,S){let M=m/A,C=v/T,I=m/2,E=v/2,R=_/2,U=A+1,O=T+1,X=0,H=0,me=new V;for(let Y=0;Y<O;Y++){let ce=Y*C-E;for(let se=0;se<U;se++){let te=se*M-I;me[y]=te*b,me[g]=ce*w,me[h]=R,c.push(me.x,me.y,me.z),me[y]=0,me[g]=0,me[h]=_>0?1:-1,u.push(me.x,me.y,me.z),f.push(se/A),f.push(1-Y/T),X+=1}}for(let Y=0;Y<T;Y++)for(let ce=0;ce<A;ce++){let se=p+ce+U*Y,te=p+ce+U*(Y+1),ge=p+(ce+1)+U*(Y+1),re=p+(ce+1)+U*Y;l.push(se,te,re),l.push(te,ge,re),H+=6}a.addGroup(d,H,S),d+=H,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Gn(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let r in n)e[r]=n[r]}return e}function Nm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var o0={clone:Rs,merge:Gn},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Va=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qr=new V,ep=new Ge,tp=new Ge,Rn=class extends Va{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hc*2*Math.atan(Math.tan(Sf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lo=-90,co=1,gc=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rn(lo,co,e,t);r.layers=this.layers,this.add(r);let s=new Rn(lo,co,e,t);s.layers=this.layers,this.add(s);let o=new Rn(lo,co,e,t);o.layers=this.layers,this.add(o);let a=new Rn(lo,co,e,t);a.layers=this.layers,this.add(a);let l=new Rn(lo,co,e,t);l.layers=this.layers,this.add(l);let c=new Rn(lo,co,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,p,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ga=class extends Vn{constructor(e=[],t=Es,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xc=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ga(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new an(5,5,5),s=new At({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Er});s.uniforms.tEquirect.value=t;let o=new nt(r,s),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=jt),new gc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},bt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},zm={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),h=this._getHandJoint(c,y);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&p>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ha=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var wo=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=Zr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new V,To=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ao=class extends Ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uo,Ta=new V,fo=new V,ho=new V,po=new Ge,Aa=new Ge,a0=new vt,Jl=new V,Ea=new V,Kl=new V,np=new Ge,Xf=new Ge,ip=new Ge,Xa=class extends Et{constructor(e=new Ao){if(super(),this.isSprite=!0,this.type="Sprite",uo===void 0){uo=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wa(t,5);uo.setIndex([0,1,2,0,2,3]),uo.setAttribute("position",new To(n,3,0,!1)),uo.setAttribute("uv",new To(n,2,3,!1))}this.geometry=uo,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fo.setFromMatrixScale(this.matrixWorld),a0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ho.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fo.multiplyScalar(-ho.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;$l(Jl.set(-.5,-.5,0),ho,o,fo,r,s),$l(Ea.set(.5,-.5,0),ho,o,fo,r,s),$l(Kl.set(.5,.5,0),ho,o,fo,r,s),np.set(0,0),Xf.set(1,0),ip.set(1,1);let a=e.ray.intersectTriangle(Jl,Ea,Kl,!1,Ta);if(a===null&&($l(Ea.set(-.5,.5,0),ho,o,fo,r,s),Xf.set(0,1),a=e.ray.intersectTriangle(Jl,Kl,Ea,!1,Ta),a===null))return;let l=e.ray.origin.distanceTo(Ta);l<e.near||l>e.far||t.push({distance:l,point:Ta.clone(),uv:Sr.getInterpolation(Ta,Jl,Ea,Kl,np,Xf,ip,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $l(i,e,t,n,r,s){po.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Aa.x=s*po.x-r*po.y,Aa.y=r*po.x+s*po.y):Aa.copy(po),i.copy(e),i.x+=Aa.x,i.y+=Aa.y,i.applyMatrix4(a0)}var Pn=class extends Vn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=ri,u=ri,f,p){super(null,o,a,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class extends ut{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new vt,rp=new vt,jl=[],sp=new ir,km=new vt,Ca=new nt,Ra=new rr,dn=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new un(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,km)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ir),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),sp.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(sp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),Ra.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),e.ray.intersectsSphere(Ra)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,mo),rp.multiplyMatrices(n,mo),Ca.matrixWorld=rp,Ca.raycast(e,jl);for(let o=0,a=jl.length;o<a;o++){let l=jl[o];l.instanceId=s,l.object=this,t.push(l)}jl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pn(new Float32Array(r*this.count),r,this.count,Bo,qi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qf=new V,Vm=new V,Gm=new ft,er=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=qf.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gm.getNormalMatrix(e),r=this.coplanarPoint(qf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new rr,Hm=new Ge(.5,.5),Ql=new V,Eo=class{constructor(e=new er,t=new er,n=new er,r=new er,s=new er,o=new er){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],d=s[7],x=s[8],y=s[9],g=s[10],h=s[11],b=s[12],w=s[13],m=s[14],v=s[15];if(r[0].setComponents(c-o,d-u,h-x,v-b).normalize(),r[1].setComponents(c+o,d+u,h+x,v+b).normalize(),r[2].setComponents(c+a,d+f,h+y,v+w).normalize(),r[3].setComponents(c-a,d-f,h-y,v-w).normalize(),n)r[4].setComponents(l,p,g,m).normalize(),r[5].setComponents(c-l,d-p,h-g,v-m).normalize();else if(r[4].setComponents(c-l,d-p,h-g,v-m).normalize(),t===Gi)r[5].setComponents(c+l,d+p,h+g,v+m).normalize();else if(t===Na)r[5].setComponents(l,p,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Hm.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ql.x=r.normal.x>0?e.max.x:e.min.x,Ql.y=r.normal.y>0?e.max.y:e.min.y,Ql.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Co=class extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vc=new V,yc=new V,op=new vt,Ia=new Mo,ec=new rr,Yf=new V,ap=new V,_c=class extends Et{constructor(e=new ct,t=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)vc.fromBufferAttribute(t,r-1),yc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=vc.distanceTo(yc);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(r),ec.radius+=s,e.ray.intersectsSphere(ec)===!1)return;op.copy(r).invert(),Ia.copy(e.ray).applyMatrix4(op);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=d,g=x-1;y<g;y+=c){let h=u.getX(y),b=u.getX(y+1),w=tc(this,e,Ia,l,h,b,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(x-1),g=u.getX(d),h=tc(this,e,Ia,l,y,g,x-1);h&&t.push(h)}}else{let d=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let y=d,g=x-1;y<g;y+=c){let h=tc(this,e,Ia,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=tc(this,e,Ia,l,x-1,d,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function tc(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(vc.fromBufferAttribute(a,r),yc.fromBufferAttribute(a,s),t.distanceSqToSegment(vc,yc,Yf,ap)>n)return;Yf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yf);if(!(c<e.near||c>e.far))return{distance:c,point:ap.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var lp=new V,cp=new V,qa=class extends _c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)lp.fromBufferAttribute(t,r),cp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+lp.distanceTo(cp);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ro=class extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},up=new vt,ih=new Mo,nc=new rr,ic=new V,Ar=class extends Et{constructor(e=new ct,t=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(r),nc.radius+=s,e.ray.intersectsSphere(nc)===!1)return;up.copy(r).invert(),ih.copy(e.ray).applyMatrix4(up);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=p,y=d;x<y;x++){let g=c.getX(x);ic.fromBufferAttribute(f,g),fp(ic,g,l,r,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=p,y=d;x<y;x++)ic.fromBufferAttribute(f,x),fp(ic,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fp(i,e,t,n,r,s,o){let a=ih.distanceSqToPoint(i);if(a<t){let l=new V;ih.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wn=class extends Vn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bs=class extends Vn{constructor(e,t,n=ar,r,s,o,a=ri,l=ri,c,u=vo,f=1){if(u!==vo&&u!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ya=class extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var sr=class i extends ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],p=[],d=[],x=0,y=[],g=n/2,h=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(p,3)),this.setAttribute("uv",new tt(d,2));function b(){let m=new V,v=new V,_=0,A=(t-e)/n;for(let T=0;T<=s;T++){let S=[],M=T/s,C=M*(t-e)+e;for(let I=0;I<=r;I++){let E=I/r,R=E*l+a,U=Math.sin(R),O=Math.cos(R);v.x=C*U,v.y=-M*n+g,v.z=C*O,f.push(v.x,v.y,v.z),m.set(U,A,O).normalize(),p.push(m.x,m.y,m.z),d.push(E,1-M),S.push(x++)}y.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let M=y[S][T],C=y[S+1][T],I=y[S+1][T+1],E=y[S][T+1];(e>0||S!==0)&&(u.push(M,C,E),_+=3),(t>0||S!==s-1)&&(u.push(C,I,E),_+=3)}c.addGroup(h,_,0),h+=_}function w(m){let v=x,_=new Ge,A=new V,T=0,S=m===!0?e:t,M=m===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,g*M,0),p.push(0,M,0),d.push(.5,.5),x++;let C=x;for(let I=0;I<=r;I++){let R=I/r*l+a,U=Math.cos(R),O=Math.sin(R);A.x=S*O,A.y=g*M,A.z=S*U,f.push(A.x,A.y,A.z),p.push(0,M,0),_.x=U*.5+.5,_.y=O*.5*M+.5,d.push(_.x,_.y),x++}for(let I=0;I<r;I++){let E=v+I,R=C+I;m===!0?u.push(R,R+1,E):u.push(R+1,R,E),T+=3}c.addGroup(h,T,m===!0?1:2),h+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,d=(o-u)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ge:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],s=[],o=[],a=new V,l=new vt;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(mt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(mt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],d*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Za=class extends Ei{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ge){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bc=class extends Za{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,d*=u,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var rc=new V,Zf=new Sh,Jf=new Sh,Kf=new Sh,pi=class extends Ei{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(rc.subVectors(r[0],r[1]).add(r[0]),c=rc);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(rc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=rc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(u),d);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),Zf.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,x,y,g),Jf.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,x,y,g),Kf.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,x,y,g)}else this.curveType==="catmullrom"&&(Zf.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Jf.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Kf.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(Zf.calc(l),Jf.calc(l),Kf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Wm(i,e){let t=1-i;return t*t*e}function Xm(i,e){return 2*(1-i)*i*e}function qm(i,e){return i*i*e}function Da(i,e,t,n){return Wm(i,e)+Xm(i,t)+qm(i,n)}function Ym(i,e){let t=1-i;return t*t*t*e}function Zm(i,e){let t=1-i;return 3*t*t*i*e}function Jm(i,e){return 3*(1-i)*i*i*e}function Km(i,e){return i*i*i*e}function La(i,e,t,n,r){return Ym(i,e)+Zm(i,t)+Jm(i,n)+Km(i,r)}var Mc=class extends Ei{constructor(e=new Ge,t=new Ge,n=new Ge,r=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ge){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(La(e,r.x,s.x,o.x,a.x),La(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends Ei{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(La(e,r.x,s.x,o.x,a.x),La(e,r.y,s.y,o.y,a.y),La(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends Ei{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends Ei{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends Ei{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Ei{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y),Da(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(hp(a,l.x,c.x,u.x,f.x),hp(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ge().fromArray(r))}return this}},$m=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:pi,CubicBezierCurve:Mc,CubicBezierCurve3:Sc,EllipseCurve:Za,LineCurve:wc,LineCurve3:Tc,QuadraticBezierCurve:Ac,QuadraticBezierCurve3:Ja,SplineCurve:Ec});var Wi=class i extends ct{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=mt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new V,p=new Ge,d=new V,x=new V,y=new V,g=0,h=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,d.x=h*1,d.y=-g,d.z=h*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,d.x=h*1,d.y=-g,d.z=h*0,x.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(x)}for(let b=0;b<=t;b++){let w=n+b*u*r,m=Math.sin(w),v=Math.cos(w);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*m,f.y=e[_].y,f.z=e[_].x*v,o.push(f.x,f.y,f.z),p.x=b/t,p.y=_/(e.length-1),a.push(p.x,p.y);let A=l[3*_+0]*m,T=l[3*_+1],S=l[3*_+0]*v;c.push(A,T,S)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let m=w+b*e.length,v=m,_=m+e.length,A=m+e.length+1,T=m+1;s.push(v,_,T),s.push(A,T,_)}this.setIndex(s),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class i extends ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,p=t/l,d=[],x=[],y=[],g=[];for(let h=0;h<u;h++){let b=h*p-o;for(let w=0;w<c;w++){let m=w*f-s;x.push(m,-b,0),y.push(0,0,1),g.push(w/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let w=b+c*h,m=b+c*(h+1),v=b+1+c*(h+1),_=b+1+c*h;d.push(w,m,_),d.push(m,v,_)}this.setIndex(d),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(y,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ms=class i extends ct{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,p=(t-e)/r,d=new V,x=new Ge;for(let y=0;y<=r;y++){for(let g=0;g<=n;g++){let h=s+g/n*o;d.x=f*Math.cos(h),d.y=f*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}f+=p}for(let y=0;y<r;y++){let g=y*(n+1);for(let h=0;h<n;h++){let b=h+g,w=b,m=b+n+1,v=b+n+2,_=b+1;a.push(w,m,_),a.push(m,v,_)}}this.setIndex(a),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var pn=class i extends ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new V,p=new V,d=[],x=[],y=[],g=[];for(let h=0;h<=n;h++){let b=[],w=h/n,m=0;h===0&&o===0?m=.5/t:h===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let _=v/t;f.x=-e*Math.cos(r+_*s)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(r+_*s)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),g.push(_+m,1-w),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let w=u[h][b+1],m=u[h][b],v=u[h+1][b],_=u[h+1][b+1];(h!==0||o>0)&&d.push(w,m,_),(h!==n-1||l<Math.PI)&&d.push(m,v,_)}this.setIndex(d),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(y,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Dt=class i extends ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new V,f=new V,p=new V;for(let d=0;d<=n;d++)for(let x=0;x<=r;x++){let y=x/r*s,g=d/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(x/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=r;x++){let y=(r+1)*d+x-1,g=(r+1)*(d-1)+x-1,h=(r+1)*(d-1)+x,b=(r+1)*d+x;o.push(y,g,b),o.push(g,h,b)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kr=class i extends ct{constructor(e=new Ja(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Ge,u=new V,f=[],p=[],d=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(p,3)),this.setAttribute("uv",new tt(d,2));function y(){for(let w=0;w<t;w++)g(w);g(s===!1?t:0),b(),h()}function g(w){u=e.getPointAt(w/t,u);let m=o.normals[w],v=o.binormals[w];for(let _=0;_<=r;_++){let A=_/r*Math.PI*2,T=Math.sin(A),S=-Math.cos(A);l.x=S*m.x+T*v.x,l.y=S*m.y+T*v.y,l.z=S*m.z+T*v.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let w=1;w<=t;w++)for(let m=1;m<=r;m++){let v=(r+1)*(w-1)+(m-1),_=(r+1)*w+(m-1),A=(r+1)*w+m,T=(r+1)*(w-1)+m;x.push(v,_,T),x.push(_,A,T)}}function b(){for(let w=0;w<=t;w++)for(let m=0;m<=r;m++)c.x=w/t,c.y=m/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $m[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var pt=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ka=class extends Ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cc=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rc=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ss=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ic=class extends Ss{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qf,endingEnd:Qf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:s=e,a=2*t-n;break;case th:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:o=e,l=2*n-t;break;case th:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(n-t)/(r-t),y=x*x,g=y*x,h=-p*g+2*p*y-p*x,b=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*x+1,w=(-1-d)*g+(1.5+d)*y+.5*x,m=d*g-d*y;for(let v=0;v!==a;++v)s[v]=h*o[u+v]+b*o[c+v]+w*o[l+v]+m*o[f+v];return s}},Pc=class extends Ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let p=0;p!==a;++p)s[p]=o[c+p]*f+o[l+p]*u;return s}},Dc=class extends Ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sc(t,this.TimeBufferType),this.values=sc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sc(e.times,Array),values:sc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ic(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ua:t=this.InterpolantFactoryMethodDiscrete;break;case uc:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&jm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===oc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,p=f-n,d=f+n;for(let x=0;x!==n;++x){let y=t[f+x];if(y!==t[p+x]||y!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=uc;var $r=class extends mi{constructor(e,t,n){super(e,t,n)}};$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Ua;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends mi{constructor(e,t,n,r){super(e,t,n,r)}};Lc.prototype.ValueTypeName="color";var Uc=class extends mi{constructor(e,t,n,r){super(e,t,n,r)}};Uc.prototype.ValueTypeName="number";var Fc=class extends Ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Qt.slerpFlat(s,0,o,c-a,o,c,l);return s}},$a=class extends mi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends mi{constructor(e,t,n){super(e,t,n)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Ua;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends mi{constructor(e,t,n,r){super(e,t,n,r)}};Nc.prototype.ValueTypeName="vector";var ac={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Bc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},l0=new Bc,Io=class{constructor(e){this.manager=e!==void 0?e:l0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=new WeakMap,Oc=class extends Io{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ac.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=go.get(o);f===void 0&&(f=[],go.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=yo("img");function l(){u(),t&&t(this);let f=go.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}go.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),ac.remove(`image:${e}`);let p=go.get(this)||[];for(let d=0;d<p.length;d++){let x=p[d];x.onError&&x.onError(f)}go.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ac.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var ws=class extends Io{constructor(e){super(e)}load(e,t,n,r){let s=new Vn,o=new Oc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Po=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ja=class extends Po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$f=new vt,dp=new V,pp=new V,zc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(dp),pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pp),t.updateMatrixWorld(),$f.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($f,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($f)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mp=new vt,Pa=new V,jf=new V,rh=class extends zc{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Pa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pa),jf.copy(n.position),jf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jf),n.updateMatrixWorld(),r.makeTranslation(-Pa.x,-Pa.y,-Pa.z),mp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mp,n.coordinateSystem,n.reversedDepth)}},Ts=class extends Po{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},As=class extends Va{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sh=class extends zc{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends Po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var si=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var kc=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wh="\\[\\]\\.:\\/",Qm=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",eg="[^"+wh.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",Th),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),sg=new RegExp("^"+tg+ng+ig+rg+"$"),og=["material","materials","bones","map"],oh=class{constructor(e,t,n){let r=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qm,"")}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);og.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=oh;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q3=new Float32Array(1);function Ah(i,e,t,n){let r=ag(n);switch(t){case gh:return i*e;case Bo:return i*e/r.components*r.byteLength;case eu:return i*e/r.components*r.byteLength;case vh:return i*e*2/r.components*r.byteLength;case tu:return i*e*2/r.components*r.byteLength;case xh:return i*e*3/r.components*r.byteLength;case Zn:return i*e*4/r.components*r.byteLength;case nu:return i*e*4/r.components*r.byteLength;case il:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ru:case ou:return Math.max(i,16)*Math.max(e,8)/4;case iu:case su:return Math.max(i,8)*Math.max(e,8)/2;case au:case lu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _u:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Su:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wu:case Tu:case Au:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eu:case Cu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ru:case Iu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(i){switch(i){case Xi:case hh:return{byteLength:1,components:1};case Lo:case dh:case Uo:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case ar:case $c:case qi:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function D0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function hg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,x)=>d.start-x.start);let p=0;for(let d=1;d<f.length;d++){let x=f[p],y=f[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++p,f[p]=y)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){let y=f[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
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
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Eg=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ng=`#define PI 3.141592653589793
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
} // validated`,Bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e2=`#ifdef USE_GRADIENTMAP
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
}`,t2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r2=`uniform bool receiveShadow;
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
#endif`,s2=`#ifdef USE_ENVMAP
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
#endif`,o2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u2=`PhysicalMaterial material;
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
#endif`,f2=`struct PhysicalMaterial {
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
}`,h2=`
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
#endif`,d2=`#if defined( RE_IndirectDiffuse )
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
#endif`,p2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M2=`#if defined( USE_POINTS_UV )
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
#endif`,S2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C2=`#ifdef USE_MORPHTARGETS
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
#endif`,R2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F2=`#ifdef USE_NORMALMAP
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
#endif`,N2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$2=`float getShadowMask() {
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
}`,j2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q2=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,Ox=`#define TOON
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
}`,zx=`#define TOON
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
}`,kx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Hx=`uniform vec3 color;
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
}`,Wx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:dg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:xg,alphatest_pars_fragment:vg,aomap_fragment:yg,aomap_pars_fragment:_g,batching_pars_vertex:bg,batching_vertex:Mg,begin_vertex:Sg,beginnormal_vertex:wg,bsdfs:Tg,iridescence_fragment:Ag,bumpmap_pars_fragment:Eg,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Pg,color_fragment:Dg,color_pars_fragment:Lg,color_pars_vertex:Ug,color_vertex:Fg,common:Ng,cube_uv_reflection_fragment:Bg,defaultnormal_vertex:Og,displacementmap_pars_vertex:zg,displacementmap_vertex:kg,emissivemap_fragment:Vg,emissivemap_pars_fragment:Gg,colorspace_fragment:Hg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Yg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:s2,envmap_vertex:Jg,fog_vertex:Kg,fog_pars_vertex:$g,fog_fragment:jg,fog_pars_fragment:Qg,gradientmap_pars_fragment:e2,lightmap_pars_fragment:t2,lights_lambert_fragment:n2,lights_lambert_pars_fragment:i2,lights_pars_begin:r2,lights_toon_fragment:o2,lights_toon_pars_fragment:a2,lights_phong_fragment:l2,lights_phong_pars_fragment:c2,lights_physical_fragment:u2,lights_physical_pars_fragment:f2,lights_fragment_begin:h2,lights_fragment_maps:d2,lights_fragment_end:p2,logdepthbuf_fragment:m2,logdepthbuf_pars_fragment:g2,logdepthbuf_pars_vertex:x2,logdepthbuf_vertex:v2,map_fragment:y2,map_pars_fragment:_2,map_particle_fragment:b2,map_particle_pars_fragment:M2,metalnessmap_fragment:S2,metalnessmap_pars_fragment:w2,morphinstance_vertex:T2,morphcolor_vertex:A2,morphnormal_vertex:E2,morphtarget_pars_vertex:C2,morphtarget_vertex:R2,normal_fragment_begin:I2,normal_fragment_maps:P2,normal_pars_fragment:D2,normal_pars_vertex:L2,normal_vertex:U2,normalmap_pars_fragment:F2,clearcoat_normal_fragment_begin:N2,clearcoat_normal_fragment_maps:B2,clearcoat_pars_fragment:O2,iridescence_pars_fragment:z2,opaque_fragment:k2,packing:V2,premultiplied_alpha_fragment:G2,project_vertex:H2,dithering_fragment:W2,dithering_pars_fragment:X2,roughnessmap_fragment:q2,roughnessmap_pars_fragment:Y2,shadowmap_pars_fragment:Z2,shadowmap_pars_vertex:J2,shadowmap_vertex:K2,shadowmask_pars_fragment:$2,skinbase_vertex:j2,skinning_pars_vertex:Q2,skinning_vertex:ex,skinnormal_vertex:tx,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:rx,tonemapping_pars_fragment:sx,transmission_fragment:ox,transmission_pars_fragment:ax,uv_pars_fragment:lx,uv_pars_vertex:cx,uv_vertex:ux,worldpos_vertex:fx,background_vert:hx,background_frag:dx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:gx,cube_frag:xx,depth_vert:vx,depth_frag:yx,distanceRGBA_vert:_x,distanceRGBA_frag:bx,equirect_vert:Mx,equirect_frag:Sx,linedashed_vert:wx,linedashed_frag:Tx,meshbasic_vert:Ax,meshbasic_frag:Ex,meshlambert_vert:Cx,meshlambert_frag:Rx,meshmatcap_vert:Ix,meshmatcap_frag:Px,meshnormal_vert:Dx,meshnormal_frag:Lx,meshphong_vert:Ux,meshphong_frag:Fx,meshphysical_vert:Nx,meshphysical_frag:Bx,meshtoon_vert:Ox,meshtoon_frag:zx,points_vert:kx,points_frag:Vx,shadow_vert:Gx,shadow_frag:Hx,sprite_vert:Wx,sprite_frag:Xx},He={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},lr={basic:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Gn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Gn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Gn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Gn([He.points,He.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Gn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Gn([He.common,He.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Gn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Gn([He.sprite,He.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Gn([He.common,He.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Gn([He.lights,He.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};lr.physical={uniforms:Gn([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Du={r:0,b:0,g:0},Is=new Sn,qx=new vt;function Yx(i,e,t,n,r,s,o){let a=new Ye(0),l=s===!0?0:1,c,u,f=null,p=0,d=null;function x(w){let m=w.isScene===!0?w.background:null;return m&&m.isTexture&&(m=(w.backgroundBlurriness>0?t:e).get(m)),m}function y(w){let m=!1,v=x(w);v===null?h(a,l):v&&v.isColor&&(h(v,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,m){let v=x(m);v&&(v.isCubeTexture||v.mapping===tl)?(u===void 0&&(u=new nt(new an(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Rs(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Is.copy(m.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(Is)),u.material.toneMapped=Mt.getTransfer(v.colorSpace)!==Ut,(f!==v||p!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,p=v.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new nt(new Vt(2,2),new At({name:"BackgroundMaterial",uniforms:Rs(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(v.colorSpace)!==Ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,m){w.getRGB(Du,Mh(i)),n.buffers.color.setClear(Du.r,Du.g,Du.b,m,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,m=1){a.set(w),l=m,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:y,addToRenderList:g,dispose:b}}function Zx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(M,C,I,E,R){let U=!1,O=f(E,I,C);s!==O&&(s=O,c(s.object)),U=d(M,E,I,R),U&&x(M,E,I,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,m(M,C,I,E),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,C,I){let E=I.wireframe===!0,R=n[M.id];R===void 0&&(R={},n[M.id]=R);let U=R[C.id];U===void 0&&(U={},R[C.id]=U);let O=U[E];return O===void 0&&(O=p(l()),U[E]=O),O}function p(M){let C=[],I=[],E=[];for(let R=0;R<t;R++)C[R]=0,I[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:E,object:M,attributes:{},index:null}}function d(M,C,I,E){let R=s.attributes,U=C.attributes,O=0,X=I.getAttributes();for(let H in X)if(X[H].location>=0){let Y=R[H],ce=U[H];if(ce===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),Y===void 0||Y.attribute!==ce||ce&&Y.data!==ce.data)return!0;O++}return s.attributesNum!==O||s.index!==E}function x(M,C,I,E){let R={},U=C.attributes,O=0,X=I.getAttributes();for(let H in X)if(X[H].location>=0){let Y=U[H];Y===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));let ce={};ce.attribute=Y,Y&&Y.data&&(ce.data=Y.data),R[H]=ce,O++}s.attributes=R,s.attributesNum=O,s.index=E}function y(){let M=s.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function g(M){h(M,0)}function h(M,C){let I=s.newAttributes,E=s.enabledAttributes,R=s.attributeDivisors;I[M]=1,E[M]===0&&(i.enableVertexAttribArray(M),E[M]=1),R[M]!==C&&(i.vertexAttribDivisor(M,C),R[M]=C)}function b(){let M=s.newAttributes,C=s.enabledAttributes;for(let I=0,E=C.length;I<E;I++)C[I]!==M[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function w(M,C,I,E,R,U,O){O===!0?i.vertexAttribIPointer(M,C,I,R,U):i.vertexAttribPointer(M,C,I,E,R,U)}function m(M,C,I,E){y();let R=E.attributes,U=I.getAttributes(),O=C.defaultAttributeValues;for(let X in U){let H=U[X];if(H.location>=0){let me=R[X];if(me===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),me!==void 0){let Y=me.normalized,ce=me.itemSize,se=e.get(me);if(se===void 0)continue;let te=se.buffer,ge=se.type,re=se.bytesPerElement,q=ge===i.INT||ge===i.UNSIGNED_INT||me.gpuType===$c;if(me.isInterleavedBufferAttribute){let k=me.data,oe=k.stride,de=me.offset;if(k.isInstancedInterleavedBuffer){for(let Se=0;Se<H.locationSize;Se++)h(H.location+Se,k.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Se=0;Se<H.locationSize;Se++)g(H.location+Se);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Se=0;Se<H.locationSize;Se++)w(H.location+Se,ce/H.locationSize,ge,Y,oe*re,(de+ce/H.locationSize*Se)*re,q)}else{if(me.isInstancedBufferAttribute){for(let k=0;k<H.locationSize;k++)h(H.location+k,me.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let k=0;k<H.locationSize;k++)g(H.location+k);i.bindBuffer(i.ARRAY_BUFFER,te);for(let k=0;k<H.locationSize;k++)w(H.location+k,ce/H.locationSize,ge,Y,ce*re,ce/H.locationSize*k*re,q)}}else if(O!==void 0){let Y=O[X];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(H.location,Y);break;case 3:i.vertexAttrib3fv(H.location,Y);break;case 4:i.vertexAttrib4fv(H.location,Y);break;default:i.vertexAttrib1fv(H.location,Y)}}}}b()}function v(){T();for(let M in n){let C=n[M];for(let I in C){let E=C[I];for(let R in E)u(E[R].object),delete E[R];delete C[I]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let I in C){let E=C[I];for(let R in E)u(E[R].object),delete E[R];delete C[I]}delete n[M.id]}function A(M){for(let C in n){let I=n[C];if(I[M.id]===void 0)continue;let E=I[M.id];for(let R in E)u(E[R].object),delete E[R];delete I[M.id]}}function T(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function Jx(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let x=0;x<f;x++)d+=u[x];t.update(d,n,1)}function l(c,u,f,p){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],u[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*p[y];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Kx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===Uo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Xi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==qi&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:m,vertexTextures:v,maxSamples:_}}function $x(i){let e=this,t=null,n=0,r=!1,s=!1,o=new er,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||r;return r=p,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,d){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,h=i.get(f);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{let b=s?0:n,w=b*4,m=h.clippingState||null;l.value=m,m=u(x,p,w,d);for(let v=0;v!==w;++v)m[v]=t[v];h.clippingState=m,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,d,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let h=d+y*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<h)&&(g=new Float32Array(h));for(let w=0,m=d;w!==y;++w,m+=4)o.copy(f[w]).applyMatrix4(b,a),o.normal.toArray(g,m),g[m+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function jx(i){let e=new WeakMap;function t(o,a){return a===Do?o.mapping=Es:a===Jc&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Do||a===Jc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var zo=4,c0=[.125,.215,.35,.446,.526,.582],Ls=20,Eh=new As,u0=new Ye,Ch=null,Rh=0,Ih=0,Ph=!1,Ds=(1+Math.sqrt(5))/2,Oo=1/Ds,f0=[new V(-Ds,Oo,0),new V(Ds,Oo,0),new V(-Oo,0,Ds),new V(Oo,0,Ds),new V(0,Ds,-Oo),new V(0,Ds,Oo),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Qx=new V,Fu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Qx}=s;Ch=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ch,Rh,Ih),this._renderer.xr.enabled=Ph,e.scissorTest=!1,Lu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ch=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Uo,format:Zn,colorSpace:_s,depthBuffer:!1},r=h0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=h0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ev(s)),this._blurMaterial=tv(s,e,t)}return r}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,Eh)}_sceneToCubeUV(e,t,n,r,s){let l=new Rn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(u0),f.toneMapping=Cr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let y=new Tt({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),g=new nt(new an,y),h=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,h=!0):(y.color.copy(u0),h=!0);for(let w=0;w<6;w++){let m=w%3;m===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):m===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let v=this._cubeSize;Lu(r,m*v,w>2?v:0,v,v),f.setRenderTarget(r),h&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Es||e.mapping===Cs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=d0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Lu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Eh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=f0[(r-s-1)%f0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new nt(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),y=s/x,g=isFinite(s)?1+Math.floor(u*y):Ls;g>Ls&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ls}`);let h=[],b=0;for(let A=0;A<Ls;++A){let T=A/y,S=Math.exp(-T*T/2);h.push(S),A===0?b+=S:A<g&&(b+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/b;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=x,p.mipInt.value=w-n;let m=this._sizeLods[r],v=3*m*(r>w-zo?r-w+zo:0),_=4*(this._cubeSize-m);Lu(t,v,_,3*m,2*m),l.setRenderTarget(t),l.render(f,Eh)}};function ev(i){let e=[],t=[],n=[],r=i,s=i-zo+1+c0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-zo?l=c0[o-i+zo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,x=6,y=3,g=2,h=1,b=new Float32Array(y*x*d),w=new Float32Array(g*x*d),m=new Float32Array(h*x*d);for(let _=0;_<d;_++){let A=_%3*2/3-1,T=_>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];b.set(S,y*x*_),w.set(p,g*x*_);let M=[_,_,_,_,_,_];m.set(M,h*x*_)}let v=new ct;v.setAttribute("position",new ut(b,y)),v.setAttribute("uv",new ut(w,g)),v.setAttribute("faceIndex",new ut(m,h)),e.push(v),r>zo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function h0(i,e,t){let n=new Ti(i,e,t);return n.texture.mapping=tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function tv(i,e,t){let n=new Float32Array(Ls),r=new V(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function d0(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function p0(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function nv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Do||l===Jc,u=l===Es||l===Cs;if(c||u){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Fu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Fu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function iv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&_o("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function rv(i,e,t,n){let r={},s=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function c(f){let p=[],d=f.index,x=f.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let w=0,m=b.length;w<m;w+=3){let v=b[w+0],_=b[w+1],A=b[w+2];p.push(v,_,_,A,A,v)}}else if(x!==void 0){let b=x.array;y=x.version;for(let w=0,m=b.length/3-1;w<m;w+=3){let v=w+0,_=w+1,A=w+2;p.push(v,_,_,A,A,v)}}else return;let g=new(bh(p)?ka:za)(p,1);g.version=y;let h=s.get(f);h&&e.remove(h),s.set(f,g)}function u(f){let p=s.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function sv(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,s,p*o),t.update(d,n,1)}function c(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,s,p*o,x),t.update(d,n,x))}function u(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,x);let g=0;for(let h=0;h<x;h++)g+=d[h];t.update(g,n,1)}function f(p,d,x,y){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<p.length;h++)c(p[h]/o,d[h],y[h]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,y,0,x);let h=0;for(let b=0;b<x;b++)h+=d[b]*y[b];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function ov(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function av(i,e,t){let n=new WeakMap,r=new Lt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;d===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let m=a.attributes.position.count*w,v=1;m>e.maxTextureSize&&(v=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let _=new Float32Array(m*v*4*f),A=new Ba(_,m,v,f);A.type=qi,A.needsUpdate=!0;let T=w*4;for(let M=0;M<f;M++){let C=g[M],I=h[M],E=b[M],R=m*v*4*M;for(let U=0;U<C.count;U++){let O=U*T;d===!0&&(r.fromBufferAttribute(C,U),_[R+O+0]=r.x,_[R+O+1]=r.y,_[R+O+2]=r.z,_[R+O+3]=0),x===!0&&(r.fromBufferAttribute(I,U),_[R+O+4]=r.x,_[R+O+5]=r.y,_[R+O+6]=r.z,_[R+O+7]=0),y===!0&&(r.fromBufferAttribute(E,U),_[R+O+8]=r.x,_[R+O+9]=r.y,_[R+O+10]=r.z,_[R+O+11]=E.itemSize===4?r.w:1)}}p={count:f,texture:A,size:new Ge(m,v)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function lv(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var L0=new Vn,m0=new bs(1,1),U0=new Ba,F0=new mc,N0=new Ga,g0=[],x0=[],v0=new Float32Array(16),y0=new Float32Array(9),_0=new Float32Array(4);function Vo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=g0[r];if(s===void 0&&(s=new Float32Array(r),g0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nu(i,e){let t=x0[e];t===void 0&&(t=new Int32Array(e),x0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;_0.set(n),i.uniformMatrix2fv(this.addr,!1,_0),vn(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;y0.set(n),i.uniformMatrix3fv(this.addr,!1,y0),vn(t,n)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;v0.set(n),i.uniformMatrix4fv(this.addr,!1,v0),vn(t,n)}}function gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function wv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(m0.compareFunction=yh,s=m0):s=L0,t.setTexture2D(e||s,r)}function Tv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||F0,r)}function Av(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||N0,r)}function Ev(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||U0,r)}function Cv(i){switch(i){case 5126:return cv;case 35664:return uv;case 35665:return fv;case 35666:return hv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return bv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Ev}}function Rv(i,e){i.uniform1fv(this.addr,e)}function Iv(i,e){let t=Vo(e,this.size,2);i.uniform2fv(this.addr,t)}function Pv(i,e){let t=Vo(e,this.size,3);i.uniform3fv(this.addr,t)}function Dv(i,e){let t=Vo(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=Vo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Uv(i,e){let t=Vo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fv(i,e){let t=Vo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nv(i,e){i.uniform1iv(this.addr,e)}function Bv(i,e){i.uniform2iv(this.addr,e)}function Ov(i,e){i.uniform3iv(this.addr,e)}function zv(i,e){i.uniform4iv(this.addr,e)}function kv(i,e){i.uniform1uiv(this.addr,e)}function Vv(i,e){i.uniform2uiv(this.addr,e)}function Gv(i,e){i.uniform3uiv(this.addr,e)}function Hv(i,e){i.uniform4uiv(this.addr,e)}function Wv(i,e,t){let n=this.cache,r=e.length,s=Nu(t,r);xn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||L0,s[o])}function Xv(i,e,t){let n=this.cache,r=e.length,s=Nu(t,r);xn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||F0,s[o])}function qv(i,e,t){let n=this.cache,r=e.length,s=Nu(t,r);xn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||N0,s[o])}function Yv(i,e,t){let n=this.cache,r=e.length,s=Nu(t,r);xn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||U0,s[o])}function Zv(i){switch(i){case 5126:return Rv;case 35664:return Iv;case 35665:return Pv;case 35666:return Dv;case 35674:return Lv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Nv;case 35667:case 35671:return Bv;case 35668:case 35672:return Ov;case 35669:case 35673:return zv;case 5125:return kv;case 36294:return Vv;case 36295:return Gv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cv(t.type)}},Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zv(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function b0(i,e){i.seq.push(e),i.map[e.id]=e}function Jv(i,e,t){let n=i.name,r=n.length;for(Dh.lastIndex=0;;){let s=Dh.exec(n),o=Dh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){b0(t,c===void 0?new Lh(a,i,e):new Uh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Fh(a),b0(t,f)),t=f}}}var ko=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Jv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function M0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kv=37297,$v=0;function jv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var S0=new ft;function Qv(i){Mt._getMatrix(S0,Mt.workingColorSpace,i);let e=`mat3( ${S0.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Fa:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function w0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+jv(i.getShaderSource(e),a)}else return s}function ey(i,e){let t=Qv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ty(i,e){let t;switch(e){case zp:t="Linear";break;case kp:t="Reinhard";break;case Vp:t="Cineon";break;case Gp:t="ACESFilmic";break;case Wp:t="AgX";break;case Xp:t="Neutral";break;case Hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uu=new V;function ny(){Mt.getLuminanceCoefficients(Uu);let i=Uu.x.toFixed(4),e=Uu.y.toFixed(4),t=Uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(al).join(`
`)}function ry(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function al(i){return i!==""}function T0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function A0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(i){return i.replace(oy,ly)}var ay=new Map;function ly(i,e){let t=ht[e];if(t===void 0){let n=ay.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nh(t)}var cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(i){return i.replace(cy,uy)}function uy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function C0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function fy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===el?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===or&&(e="SHADOWMAP_TYPE_VSM"),e}function hy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case Cs:e="ENVMAP_TYPE_CUBE";break;case tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cs&&(e="ENVMAP_MODE_REFRACTION"),e}function py(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zc:e="ENVMAP_BLENDING_MULTIPLY";break;case Bp:e="ENVMAP_BLENDING_MIX";break;case Op:e="ENVMAP_BLENDING_ADD";break}return e}function my(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gy(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=fy(t),c=hy(t),u=dy(t),f=py(t),p=my(t),d=iy(t),x=ry(s),y=r.createProgram(),g,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(al).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(al).join(`
`),h.length>0&&(h+=`
`)):(g=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(al).join(`
`),h=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cr?"#define TONE_MAPPING":"",t.toneMapping!==Cr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Cr?ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,ey("linearToOutputTexel",t.outputColorSpace),ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(al).join(`
`)),o=Nh(o),o=T0(o,t),o=A0(o,t),a=Nh(a),a=T0(a,t),a=A0(a,t),o=E0(o),a=E0(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=b+g+o,m=b+h+a,v=M0(r,r.VERTEX_SHADER,w),_=M0(r,r.FRAGMENT_SHADER,m);r.attachShader(y,v),r.attachShader(y,_),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(C){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(y)||"",E=r.getShaderInfoLog(v)||"",R=r.getShaderInfoLog(_)||"",U=I.trim(),O=E.trim(),X=R.trim(),H=!0,me=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,v,_);else{let Y=w0(r,v,"vertex"),ce=w0(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+Y+`
`+ce)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||X==="")&&(me=!1);me&&(C.diagnostics={runnable:H,programLog:U,vertexShader:{log:O,prefix:g},fragmentShader:{log:X,prefix:h}})}r.deleteShader(v),r.deleteShader(_),T=new ko(r,y),S=sy(r,y)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(y,Kv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$v++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=_,this}var xy=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=xy++,this.code=e,this.usedTimes=0}};function vy(i,e,t,n,r,s,o){let a=new Oa,l=new Bh,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,C,I,E){let R=I.fog,U=E.geometry,O=S.isMeshStandardMaterial?I.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),H=X&&X.mapping===tl?X.image.height:null,me=x[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=Y!==void 0?Y.length:0,se=0;U.morphAttributes.position!==void 0&&(se=1),U.morphAttributes.normal!==void 0&&(se=2),U.morphAttributes.color!==void 0&&(se=3);let te,ge,re,q;if(me){let Ee=lr[me];te=Ee.vertexShader,ge=Ee.fragmentShader}else te=S.vertexShader,ge=S.fragmentShader,l.update(S),re=l.getVertexShaderID(S),q=l.getFragmentShaderID(S);let k=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),de=E.isInstancedMesh===!0,Se=E.isBatchedMesh===!0,Me=!!S.map,fe=!!S.matcap,P=!!X,ue=!!S.aoMap,pe=!!S.lightMap,Re=!!S.bumpMap,_e=!!S.normalMap,Ce=!!S.displacementMap,Pe=!!S.emissiveMap,Ie=!!S.metalnessMap,Ze=!!S.roughnessMap,je=S.anisotropy>0,z=S.clearcoat>0,D=S.dispersion>0,ie=S.iridescence>0,G=S.sheen>0,ne=S.transmission>0,K=je&&!!S.anisotropyMap,we=z&&!!S.clearcoatMap,be=z&&!!S.clearcoatNormalMap,Te=z&&!!S.clearcoatRoughnessMap,j=ie&&!!S.iridescenceMap,ee=ie&&!!S.iridescenceThicknessMap,he=G&&!!S.sheenColorMap,ze=G&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,Ue=!!S.specularColorMap,L=!!S.specularIntensityMap,F=ne&&!!S.transmissionMap,B=ne&&!!S.thicknessMap,J=!!S.gradientMap,$=!!S.alphaMap,Z=S.alphaTest>0,W=!!S.alphaHash,Q=!!S.extensions,De=Cr;S.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(De=i.toneMapping);let ve={shaderID:me,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:ge,defines:S.defines,customVertexShaderID:re,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Se,batchingColor:Se&&E._colorsTexture!==null,instancing:de,instancingColor:de&&E.instanceColor!==null,instancingMorph:de&&E.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:_s,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:fe,envMap:P,envMapMode:P&&X.mapping,envMapCubeUVHeight:H,aoMap:ue,lightMap:pe,bumpMap:Re,normalMap:_e,displacementMap:p&&Ce,emissiveMap:Pe,normalMapObjectSpace:_e&&S.normalMapType===Jp,normalMapTangentSpace:_e&&S.normalMapType===Pu,metalnessMap:Ie,roughnessMap:Ze,anisotropy:je,anisotropyMap:K,clearcoat:z,clearcoatMap:we,clearcoatNormalMap:be,clearcoatRoughnessMap:Te,dispersion:D,iridescence:ie,iridescenceMap:j,iridescenceThicknessMap:ee,sheen:G,sheenColorMap:he,sheenRoughnessMap:ze,specularMap:Oe,specularColorMap:Ue,specularIntensityMap:L,transmission:ne,transmissionMap:F,thicknessMap:B,gradientMap:J,opaque:S.transparent===!1&&S.blending===vs&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:Z,alphaHash:W,combine:S.combine,mapUv:Me&&y(S.map.channel),aoMapUv:ue&&y(S.aoMap.channel),lightMapUv:pe&&y(S.lightMap.channel),bumpMapUv:Re&&y(S.bumpMap.channel),normalMapUv:_e&&y(S.normalMap.channel),displacementMapUv:Ce&&y(S.displacementMap.channel),emissiveMapUv:Pe&&y(S.emissiveMap.channel),metalnessMapUv:Ie&&y(S.metalnessMap.channel),roughnessMapUv:Ze&&y(S.roughnessMap.channel),anisotropyMapUv:K&&y(S.anisotropyMap.channel),clearcoatMapUv:we&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:be&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:he&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&y(S.sheenRoughnessMap.channel),specularMapUv:Oe&&y(S.specularMap.channel),specularColorMapUv:Ue&&y(S.specularColorMap.channel),specularIntensityMapUv:L&&y(S.specularIntensityMap.channel),transmissionMapUv:F&&y(S.transmissionMap.channel),thicknessMapUv:B&&y(S.thicknessMap.channel),alphaMapUv:$&&y(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||je),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(Me||$),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:E.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&Mt.getTransfer(S.map.colorSpace)===Ut,decodeVideoTextureEmissive:Pe&&S.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(S.emissiveMap.colorSpace)===Ut,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ct,flipSided:S.side===Dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Q&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&S.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function h(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function m(S){let M=x[S.type],C;if(M){let I=lr[M];C=o0.clone(I.uniforms)}else C=S.uniforms;return C}function v(S,M){let C;for(let I=0,E=u.length;I<E;I++){let R=u[I];if(R.cacheKey===M){C=R,++C.usedTimes;break}}return C===void 0&&(C=new gy(i,M,S,s),u.push(C)),C}function _(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:m,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:u,dispose:T}}function yy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function _y(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function R0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function I0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,p,d,x,y,g){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:p,material:d,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},i[e]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=d,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=y,h.group=g),e++,h}function a(f,p,d,x,y,g){let h=o(f,p,d,x,y,g);d.transmission>0?n.push(h):d.transparent===!0?r.push(h):t.push(h)}function l(f,p,d,x,y,g){let h=o(f,p,d,x,y,g);d.transmission>0?n.unshift(h):d.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,p){t.length>1&&t.sort(f||_y),n.length>1&&n.sort(p||R0),r.length>1&&r.sort(p||R0)}function u(){for(let f=e,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function by(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new I0,i.set(n,[o])):r>=s.length?(o=new I0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function My(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ye};break;case"SpotLight":t={position:new V,direction:new V,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wy=0;function Ty(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ay(i){let e=new My,t=Sy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let r=new V,s=new vt,o=new vt;function a(c){let u=0,f=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,x=0,y=0,g=0,h=0,b=0,w=0,m=0,v=0,_=0,A=0;c.sort(Ty);for(let S=0,M=c.length;S<M;S++){let C=c[S],I=C.color,E=C.intensity,R=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*E,f+=I.g*E,p+=I.b*E;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],E);A++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,H=t.get(C);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=C.shadow.matrix,b++}n.directional[d]=O,d++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(I).multiplyScalar(E),O.distance=R,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[y]=O;let X=C.shadow;if(C.map&&(n.spotLightMap[v]=C.map,v++,X.updateMatrices(C),C.castShadow&&_++),n.spotLightMatrix[y]=X.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=U,m++}y++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(I).multiplyScalar(E),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=O,g++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let X=C.shadow,H=t.get(C);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=C.shadow.matrix,w++}n.point[x]=O,x++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(E),O.groundColor.copy(C.groundColor).multiplyScalar(E),n.hemi[h]=O,h++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let T=n.hash;(T.directionalLength!==d||T.pointLength!==x||T.spotLength!==y||T.rectAreaLength!==g||T.hemiLength!==h||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==m||T.numSpotMaps!==v||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=m+v-_,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,T.directionalLength=d,T.pointLength=x,T.spotLength=y,T.rectAreaLength=g,T.hemiLength=h,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=m,T.numSpotMaps=v,T.numLightProbes=A,n.version=wy++)}function l(c,u){let f=0,p=0,d=0,x=0,y=0,g=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let w=c[h];if(w.isDirectionalLight){let m=n.directional[f];m.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),f++}else if(w.isSpotLight){let m=n.spot[d];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let m=n.rectArea[x];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),m.halfWidth.set(w.width*.5,0,0),m.halfHeight.set(0,w.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let m=n.point[p];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){let m=n.hemi[y];m.direction.setFromMatrixPosition(w.matrixWorld),m.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function P0(i){let e=new Ay(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Ey(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new P0(i),e.set(r,[a])):s>=o.length?(a=new P0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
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
}`;function Iy(i,e,t){let n=new Eo,r=new Ge,s=new Ge,o=new Lt,a=new Cc({depthPacking:Zp}),l=new Rc,c={},u=t.maxTextureSize,f={[Hi]:Dn,[Dn]:Hi,[Ct]:Ct},p=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Cy,fragmentShader:Ry}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new ct;x.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let h=this.type;this.render=function(_,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Er),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let E=h!==or&&this.type===or,R=h===or&&this.type!==or;for(let U=0,O=_.length;U<O;U++){let X=_[U],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let me=H.getFrameExtents();if(r.multiply(me),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/me.x),r.x=s.x*me.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/me.y),r.y=s.y*me.y,H.mapSize.y=s.y)),H.map===null||E===!0||R===!0){let ce=this.type!==or?{minFilter:ri,magFilter:ri}:{};H.map!==null&&H.map.dispose(),H.map=new Ti(r.x,r.y,ce),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let Y=H.getViewportCount();for(let ce=0;ce<Y;ce++){let se=H.getViewport(ce);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),I.viewport(o),H.updateMatrices(X,ce),n=H.getFrustum(),m(A,T,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===or&&b(H,T),H.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,C)};function b(_,A){let T=e.update(y);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ti(r.x,r.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,T,p,y,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,T,d,y,null)}function w(_,A,T,S){let M=null,C=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=M.uuid,E=A.uuid,R=c[I];R===void 0&&(R={},c[I]=R);let U=R[E];U===void 0&&(U=M.clone(),R[E]=U,A.addEventListener("dispose",v)),M=U}if(M.visible=A.visible,M.wireframe=A.wireframe,S===or?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=i.properties.get(M);I.light=T}return M}function m(_,A,T,S,M){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===or)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let E=e.update(_),R=_.material;if(Array.isArray(R)){let U=E.groups;for(let O=0,X=U.length;O<X;O++){let H=U[O],me=R[H.materialIndex];if(me&&me.visible){let Y=w(_,me,S,M);_.onBeforeShadow(i,_,A,T,E,Y,H),i.renderBufferDirect(T,null,E,Y,_,H),_.onAfterShadow(i,_,A,T,E,Y,H)}}}else if(R.visible){let U=w(_,R,S,M);_.onBeforeShadow(i,_,A,T,E,U,null),i.renderBufferDirect(T,null,E,U,_,null),_.onAfterShadow(i,_,A,T,E,U,null)}}let I=_.children;for(let E=0,R=I.length;E<R;E++)m(I[E],A,T,S,M)}function v(_){_.target.removeEventListener("dispose",v);for(let T in c){let S=c[T],M=_.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Py={[Vc]:Gc,[Hc]:qc,[Wc]:Yc,[ys]:Xc,[Gc]:Vc,[qc]:Hc,[Yc]:Wc,[Xc]:ys};function Dy(i,e){function t(){let F=!1,B=new Lt,J=null,$=new Lt(0,0,0,0);return{setMask:function(Z){J!==Z&&!F&&(i.colorMask(Z,Z,Z,Z),J=Z)},setLocked:function(Z){F=Z},setClear:function(Z,W,Q,De,ve){ve===!0&&(Z*=De,W*=De,Q*=De),B.set(Z,W,Q,De),$.equals(B)===!1&&(i.clearColor(Z,W,Q,De),$.copy(B))},reset:function(){F=!1,J=null,$.set(-1,0,0,0)}}}function n(){let F=!1,B=!1,J=null,$=null,Z=null;return{setReversed:function(W){if(B!==W){let Q=e.get("EXT_clip_control");W?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),B=W;let De=Z;Z=null,this.setClear(De)}},getReversed:function(){return B},setTest:function(W){W?k(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(W){J!==W&&!F&&(i.depthMask(W),J=W)},setFunc:function(W){if(B&&(W=Py[W]),$!==W){switch(W){case Vc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Wc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case qc:i.depthFunc(i.GREATER);break;case Yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=W}},setLocked:function(W){F=W},setClear:function(W){Z!==W&&(B&&(W=1-W),i.clearDepth(W),Z=W)},reset:function(){F=!1,J=null,$=null,Z=null,B=!1}}}function r(){let F=!1,B=null,J=null,$=null,Z=null,W=null,Q=null,De=null,ve=null;return{setTest:function(Ee){F||(Ee?k(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ee){B!==Ee&&!F&&(i.stencilMask(Ee),B=Ee)},setFunc:function(Ee,Xe,ke){(J!==Ee||$!==Xe||Z!==ke)&&(i.stencilFunc(Ee,Xe,ke),J=Ee,$=Xe,Z=ke)},setOp:function(Ee,Xe,ke){(W!==Ee||Q!==Xe||De!==ke)&&(i.stencilOp(Ee,Xe,ke),W=Ee,Q=Xe,De=ke)},setLocked:function(Ee){F=Ee},setClear:function(Ee){ve!==Ee&&(i.clearStencil(Ee),ve=Ee)},reset:function(){F=!1,B=null,J=null,$=null,Z=null,W=null,Q=null,De=null,ve=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,d=[],x=null,y=!1,g=null,h=null,b=null,w=null,m=null,v=null,_=null,A=new Ye(0,0,0),T=0,S=!1,M=null,C=null,I=null,E=null,R=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=X>=2);let me=null,Y={},ce=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),te=new Lt().fromArray(ce),ge=new Lt().fromArray(se);function re(F,B,J,$){let Z=new Uint8Array(4),W=i.createTexture();i.bindTexture(F,W),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<J;Q++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(B+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return W}let q={};q[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(ys),Re(!1),_e(ah),k(i.CULL_FACE),ue(Er);function k(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function oe(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function de(F,B){return f[F]!==B?(i.bindFramebuffer(F,B),f[F]=B,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=B),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=B),!0):!1}function Se(F,B){let J=d,$=!1;if(F){J=p.get(B),J===void 0&&(J=[],p.set(B,J));let Z=F.textures;if(J.length!==Z.length||J[0]!==i.COLOR_ATTACHMENT0){for(let W=0,Q=Z.length;W<Q;W++)J[W]=i.COLOR_ATTACHMENT0+W;J.length=Z.length,$=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,$=!0);$&&i.drawBuffers(J)}function Me(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let fe={[Jr]:i.FUNC_ADD,[_p]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};fe[Mp]=i.MIN,fe[Sp]=i.MAX;let P={[wp]:i.ZERO,[Tp]:i.ONE,[Ap]:i.SRC_COLOR,[lc]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Cp]:i.DST_ALPHA,[Ep]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[Pp]:i.ONE_MINUS_DST_COLOR,[Rp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Up]:i.ONE_MINUS_CONSTANT_COLOR,[Fp]:i.CONSTANT_ALPHA,[Np]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(F,B,J,$,Z,W,Q,De,ve,Ee){if(F===Er){y===!0&&(oe(i.BLEND),y=!1);return}if(y===!1&&(k(i.BLEND),y=!0),F!==yp){if(F!==g||Ee!==S){if((h!==Jr||m!==Jr)&&(i.blendEquation(i.FUNC_ADD),h=Jr,m=Jr),Ee)switch(F){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,w=null,v=null,_=null,A.set(0,0,0),T=0,g=F,S=Ee}return}Z=Z||B,W=W||J,Q=Q||$,(B!==h||Z!==m)&&(i.blendEquationSeparate(fe[B],fe[Z]),h=B,m=Z),(J!==b||$!==w||W!==v||Q!==_)&&(i.blendFuncSeparate(P[J],P[$],P[W],P[Q]),b=J,w=$,v=W,_=Q),(De.equals(A)===!1||ve!==T)&&(i.blendColor(De.r,De.g,De.b,ve),A.copy(De),T=ve),g=F,S=!1}function pe(F,B){F.side===Ct?oe(i.CULL_FACE):k(i.CULL_FACE);let J=F.side===Dn;B&&(J=!J),Re(J),F.blending===vs&&F.transparent===!1?ue(Er):ue(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let $=F.stencilWrite;a.setTest($),$&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Pe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function _e(F){F!==gp?(k(i.CULL_FACE),F!==C&&(F===ah?i.cullFace(i.BACK):F===xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),C=F}function Ce(F){F!==I&&(O&&i.lineWidth(F),I=F)}function Pe(F,B,J){F?(k(i.POLYGON_OFFSET_FILL),(E!==B||R!==J)&&(i.polygonOffset(B,J),E=B,R=J)):oe(i.POLYGON_OFFSET_FILL)}function Ie(F){F?k(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function Ze(F){F===void 0&&(F=i.TEXTURE0+U-1),me!==F&&(i.activeTexture(F),me=F)}function je(F,B,J){J===void 0&&(me===null?J=i.TEXTURE0+U-1:J=me);let $=Y[J];$===void 0&&($={type:void 0,texture:void 0},Y[J]=$),($.type!==F||$.texture!==B)&&(me!==J&&(i.activeTexture(J),me=J),i.bindTexture(F,B||q[F]),$.type=F,$.texture=B)}function z(){let F=Y[me];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(F){te.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function ze(F){ge.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ge.copy(F))}function Oe(F,B){let J=c.get(B);J===void 0&&(J=new WeakMap,c.set(B,J));let $=J.get(F);$===void 0&&($=i.getUniformBlockIndex(B,F.name),J.set(F,$))}function Ue(F,B){let $=c.get(B).get(F);l.get(B)!==$&&(i.uniformBlockBinding(B,$,F.__bindingPointIndex),l.set(B,$))}function L(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},me=null,Y={},f={},p=new WeakMap,d=[],x=null,y=!1,g=null,h=null,b=null,w=null,m=null,v=null,_=null,A=new Ye(0,0,0),T=0,S=!1,M=null,C=null,I=null,E=null,R=null,te.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:k,disable:oe,bindFramebuffer:de,drawBuffers:Se,useProgram:Me,setBlending:ue,setMaterial:pe,setFlipSided:Re,setCullFace:_e,setLineWidth:Ce,setPolygonOffset:Pe,setScissorTest:Ie,activeTexture:Ze,bindTexture:je,unbindTexture:z,compressedTexImage2D:D,compressedTexImage3D:ie,texImage2D:j,texImage3D:ee,updateUBOMapping:Oe,uniformBlockBinding:Ue,texStorage2D:be,texStorage3D:Te,texSubImage2D:G,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:we,scissor:he,viewport:ze,reset:L}}function Ly(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(z,D){return d?new OffscreenCanvas(z,D):yo("canvas")}function y(z,D,ie){let G=1,ne=je(z);if((ne.width>ie||ne.height>ie)&&(G=ie/Math.max(ne.width,ne.height)),G<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let K=Math.floor(G*ne.width),we=Math.floor(G*ne.height);f===void 0&&(f=x(K,we));let be=D?x(K,we):f;return be.width=K,be.height=we,be.getContext("2d").drawImage(z,0,0,K,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+we+")."),be}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),z;return z}function g(z){return z.generateMipmaps}function h(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(z,D,ie,G,ne=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let K=D;if(D===i.RED&&(ie===i.FLOAT&&(K=i.R32F),ie===i.HALF_FLOAT&&(K=i.R16F),ie===i.UNSIGNED_BYTE&&(K=i.R8)),D===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(K=i.R8UI),ie===i.UNSIGNED_SHORT&&(K=i.R16UI),ie===i.UNSIGNED_INT&&(K=i.R32UI),ie===i.BYTE&&(K=i.R8I),ie===i.SHORT&&(K=i.R16I),ie===i.INT&&(K=i.R32I)),D===i.RG&&(ie===i.FLOAT&&(K=i.RG32F),ie===i.HALF_FLOAT&&(K=i.RG16F),ie===i.UNSIGNED_BYTE&&(K=i.RG8)),D===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(K=i.RG8UI),ie===i.UNSIGNED_SHORT&&(K=i.RG16UI),ie===i.UNSIGNED_INT&&(K=i.RG32UI),ie===i.BYTE&&(K=i.RG8I),ie===i.SHORT&&(K=i.RG16I),ie===i.INT&&(K=i.RG32I)),D===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(K=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(K=i.RGB16UI),ie===i.UNSIGNED_INT&&(K=i.RGB32UI),ie===i.BYTE&&(K=i.RGB8I),ie===i.SHORT&&(K=i.RGB16I),ie===i.INT&&(K=i.RGB32I)),D===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),ie===i.UNSIGNED_INT&&(K=i.RGBA32UI),ie===i.BYTE&&(K=i.RGBA8I),ie===i.SHORT&&(K=i.RGBA16I),ie===i.INT&&(K=i.RGBA32I)),D===i.RGB&&(ie===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),D===i.RGBA){let we=ne?Fa:Mt.getTransfer(G);ie===i.FLOAT&&(K=i.RGBA32F),ie===i.HALF_FLOAT&&(K=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(K=we===Ut?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function m(z,D){let ie;return z?D===null||D===ar||D===Fo?ie=i.DEPTH24_STENCIL8:D===qi?ie=i.DEPTH32F_STENCIL8:D===Lo&&(ie=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ar||D===Fo?ie=i.DEPTH_COMPONENT24:D===qi?ie=i.DEPTH_COMPONENT32F:D===Lo&&(ie=i.DEPTH_COMPONENT16),ie}function v(z,D){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==ri&&z.minFilter!==jt?Math.log2(Math.max(D.width,D.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?D.mipmaps.length:1}function _(z){let D=z.target;D.removeEventListener("dispose",_),T(D),D.isVideoTexture&&u.delete(D)}function A(z){let D=z.target;D.removeEventListener("dispose",A),M(D)}function T(z){let D=n.get(z);if(D.__webglInit===void 0)return;let ie=z.source,G=p.get(ie);if(G){let ne=G[D.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(z),Object.keys(G).length===0&&p.delete(ie)}n.remove(z)}function S(z){let D=n.get(z);i.deleteTexture(D.__webglTexture);let ie=z.source,G=p.get(ie);delete G[D.__cacheKey],o.memory.textures--}function M(z){let D=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(D.__webglFramebuffer[G]))for(let ne=0;ne<D.__webglFramebuffer[G].length;ne++)i.deleteFramebuffer(D.__webglFramebuffer[G][ne]);else i.deleteFramebuffer(D.__webglFramebuffer[G]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[G])}else{if(Array.isArray(D.__webglFramebuffer))for(let G=0;G<D.__webglFramebuffer.length;G++)i.deleteFramebuffer(D.__webglFramebuffer[G]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let G=0;G<D.__webglColorRenderbuffer.length;G++)D.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[G]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let ie=z.textures;for(let G=0,ne=ie.length;G<ne;G++){let K=n.get(ie[G]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(ie[G])}n.remove(z)}let C=0;function I(){C=0}function E(){let z=C;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),C+=1,z}function R(z){let D=[];return D.push(z.wrapS),D.push(z.wrapT),D.push(z.wrapR||0),D.push(z.magFilter),D.push(z.minFilter),D.push(z.anisotropy),D.push(z.internalFormat),D.push(z.format),D.push(z.type),D.push(z.generateMipmaps),D.push(z.premultiplyAlpha),D.push(z.flipY),D.push(z.unpackAlignment),D.push(z.colorSpace),D.join()}function U(z,D){let ie=n.get(z);if(z.isVideoTexture&&Ie(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ie.__version!==z.version){let G=z.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(ie,z,D);return}}else z.isExternalTexture&&(ie.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+D)}function O(z,D){let ie=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ie.__version!==z.version){q(ie,z,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+D)}function X(z,D){let ie=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ie.__version!==z.version){q(ie,z,D);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+D)}function H(z,D){let ie=n.get(z);if(z.version>0&&ie.__version!==z.version){k(ie,z,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+D)}let me={[In]:i.REPEAT,[Yr]:i.CLAMP_TO_EDGE,[nr]:i.MIRRORED_REPEAT},Y={[ri]:i.NEAREST,[qp]:i.NEAREST_MIPMAP_NEAREST,[nl]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Kc]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},ce={[Kp]:i.NEVER,[n0]:i.ALWAYS,[$p]:i.LESS,[yh]:i.LEQUAL,[jp]:i.EQUAL,[t0]:i.GEQUAL,[Qp]:i.GREATER,[e0]:i.NOTEQUAL};function se(z,D){if(D.type===qi&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===jt||D.magFilter===Kc||D.magFilter===nl||D.magFilter===Ln||D.minFilter===jt||D.minFilter===Kc||D.minFilter===nl||D.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,me[D.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,me[D.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,me[D.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Y[D.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Y[D.minFilter]),D.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,ce[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===ri||D.minFilter!==nl&&D.minFilter!==Ln||D.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function te(z,D){let ie=!1;z.__webglInit===void 0&&(z.__webglInit=!0,D.addEventListener("dispose",_));let G=D.source,ne=p.get(G);ne===void 0&&(ne={},p.set(G,ne));let K=R(D);if(K!==z.__cacheKey){ne[K]===void 0&&(ne[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),ne[K].usedTimes++;let we=ne[z.__cacheKey];we!==void 0&&(ne[z.__cacheKey].usedTimes--,we.usedTimes===0&&S(D)),z.__cacheKey=K,z.__webglTexture=ne[K].texture}return ie}function ge(z,D,ie){return Math.floor(Math.floor(z/ie)/D)}function re(z,D,ie,G){let K=z.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,ie,G,D.data);else{K.sort((ee,he)=>ee.start-he.start);let we=0;for(let ee=1;ee<K.length;ee++){let he=K[we],ze=K[ee],Oe=he.start+he.count,Ue=ge(ze.start,D.width,4),L=ge(he.start,D.width,4);ze.start<=Oe+1&&Ue===L&&ge(ze.start+ze.count-1,D.width,4)===Ue?he.count=Math.max(he.count,ze.start+ze.count-he.start):(++we,K[we]=ze)}K.length=we+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),j=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let ee=0,he=K.length;ee<he;ee++){let ze=K[ee],Oe=Math.floor(ze.start/4),Ue=Math.ceil(ze.count/4),L=Oe%D.width,F=Math.floor(Oe/D.width),B=Ue,J=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,L),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,L,F,B,J,ie,G,D.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function q(z,D,ie){let G=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(G=i.TEXTURE_3D);let ne=te(z,D),K=D.source;t.bindTexture(G,z.__webglTexture,i.TEXTURE0+ie);let we=n.get(K);if(K.version!==we.__version||ne===!0){t.activeTexture(i.TEXTURE0+ie);let be=Mt.getPrimaries(Mt.workingColorSpace),Te=D.colorSpace===Yi?null:Mt.getPrimaries(D.colorSpace),j=D.colorSpace===Yi||be===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ee=y(D.image,!1,r.maxTextureSize);ee=Ze(D,ee);let he=s.convert(D.format,D.colorSpace),ze=s.convert(D.type),Oe=w(D.internalFormat,he,ze,D.colorSpace,D.isVideoTexture);se(G,D);let Ue,L=D.mipmaps,F=D.isVideoTexture!==!0,B=we.__version===void 0||ne===!0,J=K.dataReady,$=v(D,ee);if(D.isDepthTexture)Oe=m(D.format===No,D.type),B&&(F?t.texStorage2D(i.TEXTURE_2D,1,Oe,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ee.width,ee.height,0,he,ze,null));else if(D.isDataTexture)if(L.length>0){F&&B&&t.texStorage2D(i.TEXTURE_2D,$,Oe,L[0].width,L[0].height);for(let Z=0,W=L.length;Z<W;Z++)Ue=L[Z],F?J&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ue.width,Ue.height,he,ze,Ue.data):t.texImage2D(i.TEXTURE_2D,Z,Oe,Ue.width,Ue.height,0,he,ze,Ue.data);D.generateMipmaps=!1}else F?(B&&t.texStorage2D(i.TEXTURE_2D,$,Oe,ee.width,ee.height),J&&re(D,ee,he,ze)):t.texImage2D(i.TEXTURE_2D,0,Oe,ee.width,ee.height,0,he,ze,ee.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){F&&B&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$,Oe,L[0].width,L[0].height,ee.depth);for(let Z=0,W=L.length;Z<W;Z++)if(Ue=L[Z],D.format!==Zn)if(he!==null)if(F){if(J)if(D.layerUpdates.size>0){let Q=Ah(Ue.width,Ue.height,D.format,D.type);for(let De of D.layerUpdates){let ve=Ue.data.subarray(De*Q/Ue.data.BYTES_PER_ELEMENT,(De+1)*Q/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,De,Ue.width,Ue.height,1,he,ve)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ue.width,Ue.height,ee.depth,he,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Oe,Ue.width,Ue.height,ee.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?J&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ue.width,Ue.height,ee.depth,he,ze,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Oe,Ue.width,Ue.height,ee.depth,0,he,ze,Ue.data)}else{F&&B&&t.texStorage2D(i.TEXTURE_2D,$,Oe,L[0].width,L[0].height);for(let Z=0,W=L.length;Z<W;Z++)Ue=L[Z],D.format!==Zn?he!==null?F?J&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Ue.width,Ue.height,he,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Oe,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?J&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ue.width,Ue.height,he,ze,Ue.data):t.texImage2D(i.TEXTURE_2D,Z,Oe,Ue.width,Ue.height,0,he,ze,Ue.data)}else if(D.isDataArrayTexture)if(F){if(B&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$,Oe,ee.width,ee.height,ee.depth),J)if(D.layerUpdates.size>0){let Z=Ah(ee.width,ee.height,D.format,D.type);for(let W of D.layerUpdates){let Q=ee.data.subarray(W*Z/ee.data.BYTES_PER_ELEMENT,(W+1)*Z/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,ee.width,ee.height,1,he,ze,Q)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,he,ze,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ee.width,ee.height,ee.depth,0,he,ze,ee.data);else if(D.isData3DTexture)F?(B&&t.texStorage3D(i.TEXTURE_3D,$,Oe,ee.width,ee.height,ee.depth),J&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,he,ze,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ee.width,ee.height,ee.depth,0,he,ze,ee.data);else if(D.isFramebufferTexture){if(B)if(F)t.texStorage2D(i.TEXTURE_2D,$,Oe,ee.width,ee.height);else{let Z=ee.width,W=ee.height;for(let Q=0;Q<$;Q++)t.texImage2D(i.TEXTURE_2D,Q,Oe,Z,W,0,he,ze,null),Z>>=1,W>>=1}}else if(L.length>0){if(F&&B){let Z=je(L[0]);t.texStorage2D(i.TEXTURE_2D,$,Oe,Z.width,Z.height)}for(let Z=0,W=L.length;Z<W;Z++)Ue=L[Z],F?J&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,he,ze,Ue):t.texImage2D(i.TEXTURE_2D,Z,Oe,he,ze,Ue);D.generateMipmaps=!1}else if(F){if(B){let Z=je(ee);t.texStorage2D(i.TEXTURE_2D,$,Oe,Z.width,Z.height)}J&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,ze,ee)}else t.texImage2D(i.TEXTURE_2D,0,Oe,he,ze,ee);g(D)&&h(G),we.__version=K.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function k(z,D,ie){if(D.image.length!==6)return;let G=te(z,D),ne=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+ie);let K=n.get(ne);if(ne.version!==K.__version||G===!0){t.activeTexture(i.TEXTURE0+ie);let we=Mt.getPrimaries(Mt.workingColorSpace),be=D.colorSpace===Yi?null:Mt.getPrimaries(D.colorSpace),Te=D.colorSpace===Yi||we===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let j=D.isCompressedTexture||D.image[0].isCompressedTexture,ee=D.image[0]&&D.image[0].isDataTexture,he=[];for(let W=0;W<6;W++)!j&&!ee?he[W]=y(D.image[W],!0,r.maxCubemapSize):he[W]=ee?D.image[W].image:D.image[W],he[W]=Ze(D,he[W]);let ze=he[0],Oe=s.convert(D.format,D.colorSpace),Ue=s.convert(D.type),L=w(D.internalFormat,Oe,Ue,D.colorSpace),F=D.isVideoTexture!==!0,B=K.__version===void 0||G===!0,J=ne.dataReady,$=v(D,ze);se(i.TEXTURE_CUBE_MAP,D);let Z;if(j){F&&B&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$,L,ze.width,ze.height);for(let W=0;W<6;W++){Z=he[W].mipmaps;for(let Q=0;Q<Z.length;Q++){let De=Z[Q];D.format!==Zn?Oe!==null?F?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,0,0,De.width,De.height,Oe,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,L,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,0,0,De.width,De.height,Oe,Ue,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q,L,De.width,De.height,0,Oe,Ue,De.data)}}}else{if(Z=D.mipmaps,F&&B){Z.length>0&&$++;let W=je(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$,L,W.width,W.height)}for(let W=0;W<6;W++)if(ee){F?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,he[W].width,he[W].height,Oe,Ue,he[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,L,he[W].width,he[W].height,0,Oe,Ue,he[W].data);for(let Q=0;Q<Z.length;Q++){let ve=Z[Q].image[W].image;F?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,0,0,ve.width,ve.height,Oe,Ue,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,L,ve.width,ve.height,0,Oe,Ue,ve.data)}}else{F?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Oe,Ue,he[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,L,Oe,Ue,he[W]);for(let Q=0;Q<Z.length;Q++){let De=Z[Q];F?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,0,0,Oe,Ue,De.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q+1,L,Oe,Ue,De.image[W])}}}g(D)&&h(i.TEXTURE_CUBE_MAP),K.__version=ne.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function oe(z,D,ie,G,ne,K){let we=s.convert(ie.format,ie.colorSpace),be=s.convert(ie.type),Te=w(ie.internalFormat,we,be,ie.colorSpace),j=n.get(D),ee=n.get(ie);if(ee.__renderTarget=D,!j.__hasExternalTextures){let he=Math.max(1,D.width>>K),ze=Math.max(1,D.height>>K);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,Te,he,ze,D.depth,0,we,be,null):t.texImage2D(ne,K,Te,he,ze,0,we,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Pe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,ne,ee.__webglTexture,0,Ce(D)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,ne,ee.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(z,D,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,z),D.depthBuffer){let G=D.depthTexture,ne=G&&G.isDepthTexture?G.type:null,K=m(D.stencilBuffer,ne),we=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Ce(D);Pe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,K,D.width,D.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,K,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,K,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,z)}else{let G=D.textures;for(let ne=0;ne<G.length;ne++){let K=G[ne],we=s.convert(K.format,K.colorSpace),be=s.convert(K.type),Te=w(K.internalFormat,we,be,K.colorSpace),j=Ce(D);ie&&Pe(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,Te,D.width,D.height):Pe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,Te,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Te,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(z,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(D.depthTexture);G.__renderTarget=D,(!G.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),U(D.depthTexture,0);let ne=G.__webglTexture,K=Ce(D);if(D.depthTexture.format===vo)Pe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(D.depthTexture.format===No)Pe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Me(z){let D=n.get(z),ie=z.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==z.depthTexture){let G=z.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),G){let ne=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,G.removeEventListener("dispose",ne)};G.addEventListener("dispose",ne),D.__depthDisposeCallback=ne}D.__boundDepthTexture=G}if(z.depthTexture&&!D.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");let G=z.texture.mipmaps;G&&G.length>0?Se(D.__webglFramebuffer[0],z):Se(D.__webglFramebuffer,z)}else if(ie){D.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[G]),D.__webglDepthbuffer[G]===void 0)D.__webglDepthbuffer[G]=i.createRenderbuffer(),de(D.__webglDepthbuffer[G],z,!1);else{let ne=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=D.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,K)}}else{let G=z.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),de(D.__webglDepthbuffer,z,!1);else{let ne=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(z,D,ie){let G=n.get(z);D!==void 0&&oe(G.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Me(z)}function P(z){let D=z.texture,ie=n.get(z),G=n.get(D);z.addEventListener("dispose",A);let ne=z.textures,K=z.isWebGLCubeRenderTarget===!0,we=ne.length>1;if(we||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=D.version,o.memory.textures++),K){ie.__webglFramebuffer=[];for(let be=0;be<6;be++)if(D.mipmaps&&D.mipmaps.length>0){ie.__webglFramebuffer[be]=[];for(let Te=0;Te<D.mipmaps.length;Te++)ie.__webglFramebuffer[be][Te]=i.createFramebuffer()}else ie.__webglFramebuffer[be]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){ie.__webglFramebuffer=[];for(let be=0;be<D.mipmaps.length;be++)ie.__webglFramebuffer[be]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(we)for(let be=0,Te=ne.length;be<Te;be++){let j=n.get(ne[be]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Pe(z)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let be=0;be<ne.length;be++){let Te=ne[be];ie.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[be]);let j=s.convert(Te.format,Te.colorSpace),ee=s.convert(Te.type),he=w(Te.internalFormat,j,ee,Te.colorSpace,z.isXRRenderTarget===!0),ze=Ce(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,he,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ie.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),de(ie.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),se(i.TEXTURE_CUBE_MAP,D);for(let be=0;be<6;be++)if(D.mipmaps&&D.mipmaps.length>0)for(let Te=0;Te<D.mipmaps.length;Te++)oe(ie.__webglFramebuffer[be][Te],z,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Te);else oe(ie.__webglFramebuffer[be],z,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);g(D)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let be=0,Te=ne.length;be<Te;be++){let j=ne[be],ee=n.get(j),he=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(he=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ee.__webglTexture),se(he,j),oe(ie.__webglFramebuffer,z,j,i.COLOR_ATTACHMENT0+be,he,0),g(j)&&h(he)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(be=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,G.__webglTexture),se(be,D),D.mipmaps&&D.mipmaps.length>0)for(let Te=0;Te<D.mipmaps.length;Te++)oe(ie.__webglFramebuffer[Te],z,D,i.COLOR_ATTACHMENT0,be,Te);else oe(ie.__webglFramebuffer,z,D,i.COLOR_ATTACHMENT0,be,0);g(D)&&h(be),t.unbindTexture()}z.depthBuffer&&Me(z)}function ue(z){let D=z.textures;for(let ie=0,G=D.length;ie<G;ie++){let ne=D[ie];if(g(ne)){let K=b(z),we=n.get(ne).__webglTexture;t.bindTexture(K,we),h(K),t.unbindTexture()}}}let pe=[],Re=[];function _e(z){if(z.samples>0){if(Pe(z)===!1){let D=z.textures,ie=z.width,G=z.height,ne=i.COLOR_BUFFER_BIT,K=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(z),be=D.length>1;if(be)for(let j=0;j<D.length;j++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Te=z.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let j=0;j<D.length;j++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[j]);let ee=n.get(D[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,ie,G,0,0,ie,G,ne,i.NEAREST),l===!0&&(pe.length=0,Re.length=0,pe.push(i.COLOR_ATTACHMENT0+j),z.depthBuffer&&z.resolveDepthBuffer===!1&&(pe.push(K),Re.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let j=0;j<D.length;j++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,we.__webglColorRenderbuffer[j]);let ee=n.get(D[j]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let D=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Ce(z){return Math.min(r.maxSamples,z.samples)}function Pe(z){let D=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ie(z){let D=o.render.frame;u.get(z)!==D&&(u.set(z,D),z.update())}function Ze(z,D){let ie=z.colorSpace,G=z.format,ne=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ie!==_s&&ie!==Yi&&(Mt.getTransfer(ie)===Ut?(G!==Zn||ne!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),D}function je(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=fe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Pe}function Uy(i,e){function t(n,r=Yi){let s,o=Mt.getTransfer(r);if(n===Xi)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===dh)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===$c)return i.INT;if(n===ar)return i.UNSIGNED_INT;if(n===qi)return i.FLOAT;if(n===Uo)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===xh)return i.RGB;if(n===Zn)return i.RGBA;if(n===vo)return i.DEPTH_COMPONENT;if(n===No)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===eu)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===tu)return i.RG_INTEGER;if(n===nu)return i.RGBA_INTEGER;if(n===il||n===rl||n===sl||n===ol)if(o===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===il)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===il)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ol)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===iu||n===ru||n===su||n===ou)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===iu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ru)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===su)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ou)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===au||n===lu||n===cu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===au||n===lu)return o===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uu||n===fu||n===hu||n===du||n===pu||n===mu||n===gu||n===xu||n===vu||n===yu||n===_u||n===bu||n===Mu||n===Su)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===uu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===du)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_u)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Su)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wu||n===Tu||n===Au)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===wu)return o===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Au)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eu||n===Cu||n===Ru||n===Iu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Eu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Cu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Iu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:Fy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Tr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,x=null,y=typeof XRWebGLBinding<"u",g=new zh,h={},b=t.getContextAttributes(),w=null,m=null,v=[],_=[],A=new Ge,T=null,S=new Rn;S.viewport=new Lt;let M=new Rn;M.viewport=new Lt;let C=[S,M],I=new kc,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let k=v[q];return k===void 0&&(k=new So,v[q]=k),k.getTargetRaySpace()},this.getControllerGrip=function(q){let k=v[q];return k===void 0&&(k=new So,v[q]=k),k.getGripSpace()},this.getHand=function(q){let k=v[q];return k===void 0&&(k=new So,v[q]=k),k.getHandSpace()};function U(q){let k=_.indexOf(q.inputSource);if(k===-1)return;let oe=v[k];oe!==void 0&&(oe.update(q.inputSource,q.frame,c||o),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",X);for(let q=0;q<v.length;q++){let k=_[q];k!==null&&(_[q]=null,v[q].disconnect(k))}E=null,R=null,g.reset();for(let q in h)delete h[q];e.setRenderTarget(w),d=null,p=null,f=null,r=null,m=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",O),r.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,de=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=b.stencil?No:vo,de=b.stencil?Fo:ar);let Me={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Me),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),m=new Ti(p.textureWidth,p.textureHeight,{format:Zn,type:Xi,depthTexture:new bs(p.textureWidth,p.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let oe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Ti(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(q){for(let k=0;k<q.removed.length;k++){let oe=q.removed[k],de=_.indexOf(oe);de>=0&&(_[de]=null,v[de].disconnect(oe))}for(let k=0;k<q.added.length;k++){let oe=q.added[k],de=_.indexOf(oe);if(de===-1){for(let Me=0;Me<v.length;Me++)if(Me>=_.length){_.push(oe),de=Me;break}else if(_[Me]===null){_[Me]=oe,de=Me;break}if(de===-1)break}let Se=v[de];Se&&Se.connect(oe)}}let H=new V,me=new V;function Y(q,k,oe){H.setFromMatrixPosition(k.matrixWorld),me.setFromMatrixPosition(oe.matrixWorld);let de=H.distanceTo(me),Se=k.projectionMatrix.elements,Me=oe.projectionMatrix.elements,fe=Se[14]/(Se[10]-1),P=Se[14]/(Se[10]+1),ue=(Se[9]+1)/Se[5],pe=(Se[9]-1)/Se[5],Re=(Se[8]-1)/Se[0],_e=(Me[8]+1)/Me[0],Ce=fe*Re,Pe=fe*_e,Ie=de/(-Re+_e),Ze=Ie*-Re;if(k.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ze),q.translateZ(Ie),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Se[10]===-1)q.projectionMatrix.copy(k.projectionMatrix),q.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let je=fe+Ie,z=P+Ie,D=Ce-Ze,ie=Pe+(de-Ze),G=ue*P/z*je,ne=pe*P/z*je;q.projectionMatrix.makePerspective(D,ie,G,ne,je,z),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ce(q,k){k===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(k.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let k=q.near,oe=q.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),I.near=M.near=S.near=k,I.far=M.far=S.far=oe,(E!==I.near||R!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),E=I.near,R=I.far),I.layers.mask=q.layers.mask|6,S.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;let de=q.parent,Se=I.cameras;ce(I,de);for(let Me=0;Me<Se.length;Me++)ce(Se[Me],de);Se.length===2?Y(I,S,M):I.projectionMatrix.copy(S.projectionMatrix),se(q,I,de)};function se(q,k,oe){oe===null?q.matrix.copy(k.matrixWorld):(q.matrix.copy(oe.matrixWorld),q.matrix.invert(),q.matrix.multiply(k.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(k.projectionMatrix),q.projectionMatrixInverse.copy(k.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=hc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(q){return h[q]};let te=null;function ge(q,k){if(u=k.getViewerPose(c||o),x=k,u!==null){let oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let de=!1;oe.length!==I.cameras.length&&(I.cameras.length=0,de=!0);for(let P=0;P<oe.length;P++){let ue=oe[P],pe=null;if(d!==null)pe=d.getViewport(ue);else{let _e=f.getViewSubImage(p,ue);pe=_e.viewport,P===0&&(e.setRenderTargetTextures(m,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(m))}let Re=C[P];Re===void 0&&(Re=new Rn,Re.layers.enable(P),Re.viewport=new Lt,C[P]=Re),Re.matrix.fromArray(ue.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(ue.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(pe.x,pe.y,pe.width,pe.height),P===0&&(I.matrix.copy(Re.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),de===!0&&I.cameras.push(Re)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let P=f.getDepthInformation(oe[0]);P&&P.isValid&&P.texture&&g.init(P,r.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let P=0;P<oe.length;P++){let ue=oe[P].camera;if(ue){let pe=h[ue];pe||(pe=new Ya,h[ue]=pe);let Re=f.getCameraImage(ue);pe.sourceTexture=Re}}}}for(let oe=0;oe<v.length;oe++){let de=_[oe],Se=v[oe];de!==null&&Se!==void 0&&Se.update(de,k,c||o)}te&&te(q,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),x=null}let re=new D0;re.setAnimationLoop(ge),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}},Ps=new Sn,By=new vt;function Oy(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,Mh(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,b,w,m){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(g,h):h.isMeshToonMaterial?(s(g,h),f(g,h)):h.isMeshPhongMaterial?(s(g,h),u(g,h)):h.isMeshStandardMaterial?(s(g,h),p(g,h),h.isMeshPhysicalMaterial&&d(g,h,m)):h.isMeshMatcapMaterial?(s(g,h),x(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),y(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,b,w):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Dn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Dn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let b=e.get(h),w=b.envMap,m=b.envMapRotation;w&&(g.envMap.value=w,Ps.copy(m),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),g.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(Ps)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,b,w){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*b,g.scale.value=w*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function p(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,b){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Dn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,h){h.matcap&&(g.matcap.value=h.matcap)}function y(g,h){let b=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function zy(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let m=w.program;n.uniformBlockBinding(b,m)}function c(b,w){let m=r[b.id];m===void 0&&(x(b),m=u(b),r[b.id]=m,b.addEventListener("dispose",g));let v=w.program;n.updateUBOMapping(b,v);let _=e.render.frame;s[b.id]!==_&&(p(b),s[b.id]=_)}function u(b){let w=f();b.__bindingPointIndex=w;let m=i.createBuffer(),v=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,v,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,m),m}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let w=r[b.id],m=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,A=m.length;_<A;_++){let T=Array.isArray(m[_])?m[_]:[m[_]];for(let S=0,M=T.length;S<M;S++){let C=T[S];if(d(C,_,S,v)===!0){let I=C.__offset,E=Array.isArray(C.value)?C.value:[C.value],R=0;for(let U=0;U<E.length;U++){let O=E[U],X=y(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,I+R,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,R),R+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,w,m,v){let _=b.value,A=w+"_"+m;if(v[A]===void 0)return typeof _=="number"||typeof _=="boolean"?v[A]=_:v[A]=_.clone(),!0;{let T=v[A];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return v[A]=_,!0}else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function x(b){let w=b.uniforms,m=0,v=16;for(let A=0,T=w.length;A<T;A++){let S=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,C=S.length;M<C;M++){let I=S[M],E=Array.isArray(I.value)?I.value:[I.value];for(let R=0,U=E.length;R<U;R++){let O=E[R],X=y(O),H=m%v,me=H%X.boundary,Y=H+me;m+=me,Y!==0&&v-Y<X.storage&&(m+=v-Y),I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=m,m+=X.storage}}}let _=m%v;return _>0&&(m+=v-_),b.__size=m,b.__cache={},this}function y(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function g(b){let w=b.target;w.removeEventListener("dispose",g);let m=o.indexOf(w.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function h(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var ll=class{constructor(e={}){let{canvas:t=i0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),y=new Int32Array(4),g=null,h=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,v=!1;this._outputColorSpace=Pt;let _=0,A=0,T=null,S=-1,M=null,C=new Lt,I=new Lt,E=null,R=new Ye(0),U=0,O=t.width,X=t.height,H=1,me=null,Y=null,ce=new Lt(0,0,O,X),se=new Lt(0,0,O,X),te=!1,ge=new Eo,re=!1,q=!1,k=new vt,oe=new V,de=new Lt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function fe(){return T===null?H:1}let P=n;function ue(N,ae){return t.getContext(N,ae)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",Z,!1),P===null){let ae="webgl2";if(P=ue(ae,N),P===null)throw ue(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let pe,Re,_e,Ce,Pe,Ie,Ze,je,z,D,ie,G,ne,K,we,be,Te,j,ee,he,ze,Oe,Ue,L;function F(){pe=new iv(P),pe.init(),Oe=new Uy(P,pe),Re=new Kx(P,pe,e,Oe),_e=new Dy(P,pe),Re.reversedDepthBuffer&&p&&_e.buffers.depth.setReversed(!0),Ce=new ov(P),Pe=new yy,Ie=new Ly(P,pe,_e,Pe,Re,Oe,Ce),Ze=new jx(m),je=new nv(m),z=new hg(P),Ue=new Zx(P,z),D=new rv(P,z,Ce,Ue),ie=new lv(P,D,z,Ce),ee=new av(P,Re,Ie),be=new $x(Pe),G=new vy(m,Ze,je,pe,Re,Ue,be),ne=new Oy(m,Pe),K=new by,we=new Ey(pe),j=new Yx(m,Ze,je,_e,ie,d,l),Te=new Iy(m,ie,Re),L=new zy(P,Ce,Re,_e),he=new Jx(P,pe,Ce),ze=new sv(P,pe,Ce),Ce.programs=G.programs,m.capabilities=Re,m.extensions=pe,m.properties=Pe,m.renderLists=K,m.shadowMap=Te,m.state=_e,m.info=Ce}F();let B=new kh(m,P);this.xr=B,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let N=pe.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=pe.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(N){N!==void 0&&(H=N,this.setSize(O,X,!1))},this.getSize=function(N){return N.set(O,X)},this.setSize=function(N,ae,xe=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=N,X=ae,t.width=Math.floor(N*H),t.height=Math.floor(ae*H),xe===!0&&(t.style.width=N+"px",t.style.height=ae+"px"),this.setViewport(0,0,N,ae)},this.getDrawingBufferSize=function(N){return N.set(O*H,X*H).floor()},this.setDrawingBufferSize=function(N,ae,xe){O=N,X=ae,H=xe,t.width=Math.floor(N*xe),t.height=Math.floor(ae*xe),this.setViewport(0,0,N,ae)},this.getCurrentViewport=function(N){return N.copy(C)},this.getViewport=function(N){return N.copy(ce)},this.setViewport=function(N,ae,xe,ye){N.isVector4?ce.set(N.x,N.y,N.z,N.w):ce.set(N,ae,xe,ye),_e.viewport(C.copy(ce).multiplyScalar(H).round())},this.getScissor=function(N){return N.copy(se)},this.setScissor=function(N,ae,xe,ye){N.isVector4?se.set(N.x,N.y,N.z,N.w):se.set(N,ae,xe,ye),_e.scissor(I.copy(se).multiplyScalar(H).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(N){_e.setScissorTest(te=N)},this.setOpaqueSort=function(N){me=N},this.setTransparentSort=function(N){Y=N},this.getClearColor=function(N){return N.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(N=!0,ae=!0,xe=!0){let ye=0;if(N){let le=!1;if(T!==null){let Ne=T.texture.format;le=Ne===nu||Ne===tu||Ne===eu}if(le){let Ne=T.texture.type,Ve=Ne===Xi||Ne===ar||Ne===Lo||Ne===Fo||Ne===jc||Ne===Qc,Je=j.getClearColor(),qe=j.getClearAlpha(),at=Je.r,lt=Je.g,et=Je.b;Ve?(x[0]=at,x[1]=lt,x[2]=et,x[3]=qe,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=at,y[1]=lt,y[2]=et,y[3]=qe,P.clearBufferiv(P.COLOR,0,y))}else ye|=P.COLOR_BUFFER_BIT}ae&&(ye|=P.DEPTH_BUFFER_BIT),xe&&(ye|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),j.dispose(),K.dispose(),we.dispose(),Pe.dispose(),Ze.dispose(),je.dispose(),ie.dispose(),Ue.dispose(),L.dispose(),G.dispose(),B.dispose(),B.removeEventListener("sessionstart",ke),B.removeEventListener("sessionend",Fe),We.stop()};function J(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function $(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let N=Ce.autoReset,ae=Te.enabled,xe=Te.autoUpdate,ye=Te.needsUpdate,le=Te.type;F(),Ce.autoReset=N,Te.enabled=ae,Te.autoUpdate=xe,Te.needsUpdate=ye,Te.type=le}function Z(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function W(N){let ae=N.target;ae.removeEventListener("dispose",W),Q(ae)}function Q(N){De(N),Pe.remove(N)}function De(N){let ae=Pe.get(N).programs;ae!==void 0&&(ae.forEach(function(xe){G.releaseProgram(xe)}),N.isShaderMaterial&&G.releaseShaderCache(N))}this.renderBufferDirect=function(N,ae,xe,ye,le,Ne){ae===null&&(ae=Se);let Ve=le.isMesh&&le.matrixWorld.determinant()<0,Je=Xn(N,ae,xe,ye,le);_e.setMaterial(ye,Ve);let qe=xe.index,at=1;if(ye.wireframe===!0){if(qe=D.getWireframeAttribute(xe),qe===void 0)return;at=2}let lt=xe.drawRange,et=xe.attributes.position,xt=lt.start*at,Ft=(lt.start+lt.count)*at;Ne!==null&&(xt=Math.max(xt,Ne.start*at),Ft=Math.min(Ft,(Ne.start+Ne.count)*at)),qe!==null?(xt=Math.max(xt,0),Ft=Math.min(Ft,qe.count)):et!=null&&(xt=Math.max(xt,0),Ft=Math.min(Ft,et.count));let sn=Ft-xt;if(sn<0||sn===1/0)return;Ue.setup(le,ye,Je,xe,qe);let Jt,Ot=he;if(qe!==null&&(Jt=z.get(qe),Ot=ze,Ot.setIndex(Jt)),le.isMesh)ye.wireframe===!0?(_e.setLineWidth(ye.wireframeLinewidth*fe()),Ot.setMode(P.LINES)):Ot.setMode(P.TRIANGLES);else if(le.isLine){let it=ye.linewidth;it===void 0&&(it=1),_e.setLineWidth(it*fe()),le.isLineSegments?Ot.setMode(P.LINES):le.isLineLoop?Ot.setMode(P.LINE_LOOP):Ot.setMode(P.LINE_STRIP)}else le.isPoints?Ot.setMode(P.POINTS):le.isSprite&&Ot.setMode(P.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)_o("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Ot.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let it=le._multiDrawStarts,tn=le._multiDrawCounts,wt=le._multiDrawCount,ui=qe?z.get(qe).bytesPerElement:1,Zs=Pe.get(ye).currentProgram.getUniforms();for(let fi=0;fi<wt;fi++)Zs.setValue(P,"_gl_DrawID",fi),Ot.render(it[fi]/ui,tn[fi])}else if(le.isInstancedMesh)Ot.renderInstances(xt,sn,le.count);else if(xe.isInstancedBufferGeometry){let it=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,tn=Math.min(xe.instanceCount,it);Ot.renderInstances(xt,sn,tn)}else Ot.render(xt,sn)};function ve(N,ae,xe){N.transparent===!0&&N.side===Ct&&N.forceSinglePass===!1?(N.side=Dn,N.needsUpdate=!0,Zt(N,ae,xe),N.side=Hi,N.needsUpdate=!0,Zt(N,ae,xe),N.side=Ct):Zt(N,ae,xe)}this.compile=function(N,ae,xe=null){xe===null&&(xe=N),h=we.get(xe),h.init(ae),w.push(h),xe.traverseVisible(function(le){le.isLight&&le.layers.test(ae.layers)&&(h.pushLight(le),le.castShadow&&h.pushShadow(le))}),N!==xe&&N.traverseVisible(function(le){le.isLight&&le.layers.test(ae.layers)&&(h.pushLight(le),le.castShadow&&h.pushShadow(le))}),h.setupLights();let ye=new Set;return N.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Ne=le.material;if(Ne)if(Array.isArray(Ne))for(let Ve=0;Ve<Ne.length;Ve++){let Je=Ne[Ve];ve(Je,xe,le),ye.add(Je)}else ve(Ne,xe,le),ye.add(Ne)}),h=w.pop(),ye},this.compileAsync=function(N,ae,xe=null){let ye=this.compile(N,ae,xe);return new Promise(le=>{function Ne(){if(ye.forEach(function(Ve){Pe.get(Ve).currentProgram.isReady()&&ye.delete(Ve)}),ye.size===0){le(N);return}setTimeout(Ne,10)}pe.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Ee=null;function Xe(N){Ee&&Ee(N)}function ke(){We.stop()}function Fe(){We.start()}let We=new D0;We.setAnimationLoop(Xe),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(N){Ee=N,B.setAnimationLoop(N),N===null?We.stop():We.start()},B.addEventListener("sessionstart",ke),B.addEventListener("sessionend",Fe),this.render=function(N,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(ae),ae=B.getCamera()),N.isScene===!0&&N.onBeforeRender(m,N,ae,T),h=we.get(N,w.length),h.init(ae),w.push(h),k.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),ge.setFromProjectionMatrix(k,Gi,ae.reversedDepth),q=this.localClippingEnabled,re=be.init(this.clippingPlanes,q),g=K.get(N,b.length),g.init(),b.push(g),B.enabled===!0&&B.isPresenting===!0){let Ne=m.xr.getDepthSensingMesh();Ne!==null&&rt(Ne,ae,-1/0,m.sortObjects)}rt(N,ae,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(me,Y),Me=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Me&&j.addToRenderList(g,N),this.info.render.frame++,re===!0&&be.beginShadows();let xe=h.state.shadowsArray;Te.render(xe,N,ae),re===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=g.opaque,le=g.transmissive;if(h.setupLights(),ae.isArrayCamera){let Ne=ae.cameras;if(le.length>0)for(let Ve=0,Je=Ne.length;Ve<Je;Ve++){let qe=Ne[Ve];$e(ye,le,N,qe)}Me&&j.render(N);for(let Ve=0,Je=Ne.length;Ve<Je;Ve++){let qe=Ne[Ve];st(g,N,qe,qe.viewport)}}else le.length>0&&$e(ye,le,N,ae),Me&&j.render(N),st(g,N,ae);T!==null&&A===0&&(Ie.updateMultisampleRenderTarget(T),Ie.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(m,N,ae),Ue.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(h=w[w.length-1],re===!0&&be.setGlobalState(m.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function rt(N,ae,xe,ye){if(N.visible===!1)return;if(N.layers.test(ae.layers)){if(N.isGroup)xe=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ae);else if(N.isLight)h.pushLight(N),N.castShadow&&h.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ge.intersectsSprite(N)){ye&&de.setFromMatrixPosition(N.matrixWorld).applyMatrix4(k);let Ve=ie.update(N),Je=N.material;Je.visible&&g.push(N,Ve,Je,xe,de.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ge.intersectsObject(N))){let Ve=ie.update(N),Je=N.material;if(ye&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),de.copy(N.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),de.copy(Ve.boundingSphere.center)),de.applyMatrix4(N.matrixWorld).applyMatrix4(k)),Array.isArray(Je)){let qe=Ve.groups;for(let at=0,lt=qe.length;at<lt;at++){let et=qe[at],xt=Je[et.materialIndex];xt&&xt.visible&&g.push(N,Ve,xt,xe,de.z,et)}}else Je.visible&&g.push(N,Ve,Je,xe,de.z,null)}}let Ne=N.children;for(let Ve=0,Je=Ne.length;Ve<Je;Ve++)rt(Ne[Ve],ae,xe,ye)}function st(N,ae,xe,ye){let le=N.opaque,Ne=N.transmissive,Ve=N.transparent;h.setupLightsView(xe),re===!0&&be.setGlobalState(m.clippingPlanes,xe),ye&&_e.viewport(C.copy(ye)),le.length>0&&qt(le,ae,xe),Ne.length>0&&qt(Ne,ae,xe),Ve.length>0&&qt(Ve,ae,xe),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function $e(N,ae,xe,ye){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ye.id]===void 0&&(h.state.transmissionRenderTarget[ye.id]=new Ti(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Uo:Xi,minFilter:Ln,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let Ne=h.state.transmissionRenderTarget[ye.id],Ve=ye.viewport||C;Ne.setSize(Ve.z*m.transmissionResolutionScale,Ve.w*m.transmissionResolutionScale);let Je=m.getRenderTarget(),qe=m.getActiveCubeFace(),at=m.getActiveMipmapLevel();m.setRenderTarget(Ne),m.getClearColor(R),U=m.getClearAlpha(),U<1&&m.setClearColor(16777215,.5),m.clear(),Me&&j.render(xe);let lt=m.toneMapping;m.toneMapping=Cr;let et=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),h.setupLightsView(ye),re===!0&&be.setGlobalState(m.clippingPlanes,ye),qt(N,xe,ye),Ie.updateMultisampleRenderTarget(Ne),Ie.updateRenderTargetMipmap(Ne),pe.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Ft=0,sn=ae.length;Ft<sn;Ft++){let Jt=ae[Ft],Ot=Jt.object,it=Jt.geometry,tn=Jt.material,wt=Jt.group;if(tn.side===Ct&&Ot.layers.test(ye.layers)){let ui=tn.side;tn.side=Dn,tn.needsUpdate=!0,Yt(Ot,xe,ye,it,tn,wt),tn.side=ui,tn.needsUpdate=!0,xt=!0}}xt===!0&&(Ie.updateMultisampleRenderTarget(Ne),Ie.updateRenderTargetMipmap(Ne))}m.setRenderTarget(Je,qe,at),m.setClearColor(R,U),et!==void 0&&(ye.viewport=et),m.toneMapping=lt}function qt(N,ae,xe){let ye=ae.isScene===!0?ae.overrideMaterial:null;for(let le=0,Ne=N.length;le<Ne;le++){let Ve=N[le],Je=Ve.object,qe=Ve.geometry,at=Ve.group,lt=Ve.material;lt.allowOverride===!0&&ye!==null&&(lt=ye),Je.layers.test(xe.layers)&&Yt(Je,ae,xe,qe,lt,at)}}function Yt(N,ae,xe,ye,le,Ne){N.onBeforeRender(m,ae,xe,ye,le,Ne),N.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),le.onBeforeRender(m,ae,xe,ye,N,Ne),le.transparent===!0&&le.side===Ct&&le.forceSinglePass===!1?(le.side=Dn,le.needsUpdate=!0,m.renderBufferDirect(xe,ae,ye,le,N,Ne),le.side=Hi,le.needsUpdate=!0,m.renderBufferDirect(xe,ae,ye,le,N,Ne),le.side=Ct):m.renderBufferDirect(xe,ae,ye,le,N,Ne),N.onAfterRender(m,ae,xe,ye,le,Ne)}function Zt(N,ae,xe){ae.isScene!==!0&&(ae=Se);let ye=Pe.get(N),le=h.state.lights,Ne=h.state.shadowsArray,Ve=le.state.version,Je=G.getParameters(N,le.state,Ne,ae,xe),qe=G.getProgramCacheKey(Je),at=ye.programs;ye.environment=N.isMeshStandardMaterial?ae.environment:null,ye.fog=ae.fog,ye.envMap=(N.isMeshStandardMaterial?je:Ze).get(N.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&N.envMap===null?ae.environmentRotation:N.envMapRotation,at===void 0&&(N.addEventListener("dispose",W),at=new Map,ye.programs=at);let lt=at.get(qe);if(lt!==void 0){if(ye.currentProgram===lt&&ye.lightsStateVersion===Ve)return $t(N,Je),lt}else Je.uniforms=G.getUniforms(N),N.onBeforeCompile(Je,m),lt=G.acquireProgram(Je,qe),at.set(qe,lt),ye.uniforms=Je.uniforms;let et=ye.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(et.clippingPlanes=be.uniform),$t(N,Je),ye.needsLights=Ni(N),ye.lightsStateVersion=Ve,ye.needsLights&&(et.ambientLightColor.value=le.state.ambient,et.lightProbe.value=le.state.probe,et.directionalLights.value=le.state.directional,et.directionalLightShadows.value=le.state.directionalShadow,et.spotLights.value=le.state.spot,et.spotLightShadows.value=le.state.spotShadow,et.rectAreaLights.value=le.state.rectArea,et.ltc_1.value=le.state.rectAreaLTC1,et.ltc_2.value=le.state.rectAreaLTC2,et.pointLights.value=le.state.point,et.pointLightShadows.value=le.state.pointShadow,et.hemisphereLights.value=le.state.hemi,et.directionalShadowMap.value=le.state.directionalShadowMap,et.directionalShadowMatrix.value=le.state.directionalShadowMatrix,et.spotShadowMap.value=le.state.spotShadowMap,et.spotLightMatrix.value=le.state.spotLightMatrix,et.spotLightMap.value=le.state.spotLightMap,et.pointShadowMap.value=le.state.pointShadowMap,et.pointShadowMatrix.value=le.state.pointShadowMatrix),ye.currentProgram=lt,ye.uniformsList=null,lt}function bn(N){if(N.uniformsList===null){let ae=N.currentProgram.getUniforms();N.uniformsList=ko.seqWithValue(ae.seq,N.uniforms)}return N.uniformsList}function $t(N,ae){let xe=Pe.get(N);xe.outputColorSpace=ae.outputColorSpace,xe.batching=ae.batching,xe.batchingColor=ae.batchingColor,xe.instancing=ae.instancing,xe.instancingColor=ae.instancingColor,xe.instancingMorph=ae.instancingMorph,xe.skinning=ae.skinning,xe.morphTargets=ae.morphTargets,xe.morphNormals=ae.morphNormals,xe.morphColors=ae.morphColors,xe.morphTargetsCount=ae.morphTargetsCount,xe.numClippingPlanes=ae.numClippingPlanes,xe.numIntersection=ae.numClipIntersection,xe.vertexAlphas=ae.vertexAlphas,xe.vertexTangents=ae.vertexTangents,xe.toneMapping=ae.toneMapping}function Xn(N,ae,xe,ye,le){ae.isScene!==!0&&(ae=Se),Ie.resetTextureUnits();let Ne=ae.fog,Ve=ye.isMeshStandardMaterial?ae.environment:null,Je=T===null?m.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:_s,qe=(ye.isMeshStandardMaterial?je:Ze).get(ye.envMap||Ve),at=ye.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,lt=!!xe.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),et=!!xe.morphAttributes.position,xt=!!xe.morphAttributes.normal,Ft=!!xe.morphAttributes.color,sn=Cr;ye.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(sn=m.toneMapping);let Jt=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,Ot=Jt!==void 0?Jt.length:0,it=Pe.get(ye),tn=h.state.lights;if(re===!0&&(q===!0||N!==M)){let qn=N===M&&ye.id===S;be.setState(ye,N,qn)}let wt=!1;ye.version===it.__version?(it.needsLights&&it.lightsStateVersion!==tn.state.version||it.outputColorSpace!==Je||le.isBatchedMesh&&it.batching===!1||!le.isBatchedMesh&&it.batching===!0||le.isBatchedMesh&&it.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&it.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&it.instancing===!1||!le.isInstancedMesh&&it.instancing===!0||le.isSkinnedMesh&&it.skinning===!1||!le.isSkinnedMesh&&it.skinning===!0||le.isInstancedMesh&&it.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&it.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&it.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&it.instancingMorph===!1&&le.morphTexture!==null||it.envMap!==qe||ye.fog===!0&&it.fog!==Ne||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==be.numPlanes||it.numIntersection!==be.numIntersection)||it.vertexAlphas!==at||it.vertexTangents!==lt||it.morphTargets!==et||it.morphNormals!==xt||it.morphColors!==Ft||it.toneMapping!==sn||it.morphTargetsCount!==Ot)&&(wt=!0):(wt=!0,it.__version=ye.version);let ui=it.currentProgram;wt===!0&&(ui=Zt(ye,ae,le));let Zs=!1,fi=!1,ga=!1,nn=ui.getUniforms(),_i=it.uniforms;if(_e.useProgram(ui.program)&&(Zs=!0,fi=!0,ga=!0),ye.id!==S&&(S=ye.id,fi=!0),Zs||M!==N){_e.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),nn.setValue(P,"projectionMatrix",N.projectionMatrix),nn.setValue(P,"viewMatrix",N.matrixWorldInverse);let ii=nn.map.cameraPosition;ii!==void 0&&ii.setValue(P,oe.setFromMatrixPosition(N.matrixWorld)),Re.logarithmicDepthBuffer&&nn.setValue(P,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&nn.setValue(P,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,fi=!0,ga=!0)}if(le.isSkinnedMesh){nn.setOptional(P,le,"bindMatrix"),nn.setOptional(P,le,"bindMatrixInverse");let qn=le.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),nn.setValue(P,"boneTexture",qn.boneTexture,Ie))}le.isBatchedMesh&&(nn.setOptional(P,le,"batchingTexture"),nn.setValue(P,"batchingTexture",le._matricesTexture,Ie),nn.setOptional(P,le,"batchingIdTexture"),nn.setValue(P,"batchingIdTexture",le._indirectTexture,Ie),nn.setOptional(P,le,"batchingColorTexture"),le._colorsTexture!==null&&nn.setValue(P,"batchingColorTexture",le._colorsTexture,Ie));let bi=xe.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&ee.update(le,xe,ui),(fi||it.receiveShadow!==le.receiveShadow)&&(it.receiveShadow=le.receiveShadow,nn.setValue(P,"receiveShadow",le.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(_i.envMap.value=qe,_i.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&ae.environment!==null&&(_i.envMapIntensity.value=ae.environmentIntensity),fi&&(nn.setValue(P,"toneMappingExposure",m.toneMappingExposure),it.needsLights&&ni(_i,ga),Ne&&ye.fog===!0&&ne.refreshFogUniforms(_i,Ne),ne.refreshMaterialUniforms(_i,ye,H,X,h.state.transmissionRenderTarget[N.id]),ko.upload(P,bn(it),_i,Ie)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(ko.upload(P,bn(it),_i,Ie),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&nn.setValue(P,"center",le.center),nn.setValue(P,"modelViewMatrix",le.modelViewMatrix),nn.setValue(P,"normalMatrix",le.normalMatrix),nn.setValue(P,"modelMatrix",le.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let qn=ye.uniformsGroups;for(let ii=0,xf=qn.length;ii<xf;ii++){let us=qn[ii];L.update(us,ui),L.bind(us,ui)}}return ui}function ni(N,ae){N.ambientLightColor.needsUpdate=ae,N.lightProbe.needsUpdate=ae,N.directionalLights.needsUpdate=ae,N.directionalLightShadows.needsUpdate=ae,N.pointLights.needsUpdate=ae,N.pointLightShadows.needsUpdate=ae,N.spotLights.needsUpdate=ae,N.spotLightShadows.needsUpdate=ae,N.rectAreaLights.needsUpdate=ae,N.hemisphereLights.needsUpdate=ae}function Ni(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,ae,xe){let ye=Pe.get(N);ye.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),Pe.get(N.texture).__webglTexture=ae,Pe.get(N.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:xe,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ae){let xe=Pe.get(N);xe.__webglFramebuffer=ae,xe.__useDefaultFramebuffer=ae===void 0};let ma=P.createFramebuffer();this.setRenderTarget=function(N,ae=0,xe=0){T=N,_=ae,A=xe;let ye=!0,le=null,Ne=!1,Ve=!1;if(N){let qe=Pe.get(N);if(qe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(P.FRAMEBUFFER,null),ye=!1;else if(qe.__webglFramebuffer===void 0)Ie.setupRenderTarget(N);else if(qe.__hasExternalTextures)Ie.rebindTextures(N,Pe.get(N.texture).__webglTexture,Pe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let et=N.depthTexture;if(qe.__boundDepthTexture!==et){if(et!==null&&Pe.has(et)&&(N.width!==et.image.width||N.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(N)}}let at=N.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ve=!0);let lt=Pe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(lt[ae])?le=lt[ae][xe]:le=lt[ae],Ne=!0):N.samples>0&&Ie.useMultisampledRTT(N)===!1?le=Pe.get(N).__webglMultisampledFramebuffer:Array.isArray(lt)?le=lt[xe]:le=lt,C.copy(N.viewport),I.copy(N.scissor),E=N.scissorTest}else C.copy(ce).multiplyScalar(H).floor(),I.copy(se).multiplyScalar(H).floor(),E=te;if(xe!==0&&(le=ma),_e.bindFramebuffer(P.FRAMEBUFFER,le)&&ye&&_e.drawBuffers(N,le),_e.viewport(C),_e.scissor(I),_e.setScissorTest(E),Ne){let qe=Pe.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe.__webglTexture,xe)}else if(Ve){let qe=ae;for(let at=0;at<N.textures.length;at++){let lt=Pe.get(N.textures[at]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+at,lt.__webglTexture,xe,qe)}}else if(N!==null&&xe!==0){let qe=Pe.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qe.__webglTexture,xe)}S=-1},this.readRenderTargetPixels=function(N,ae,xe,ye,le,Ne,Ve,Je=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Pe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe){_e.bindFramebuffer(P.FRAMEBUFFER,qe);try{let at=N.textures[Je],lt=at.format,et=at.type;if(!Re.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=N.width-ye&&xe>=0&&xe<=N.height-le&&(N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Je),P.readPixels(ae,xe,ye,le,Oe.convert(lt),Oe.convert(et),Ne))}finally{let at=T!==null?Pe.get(T).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(N,ae,xe,ye,le,Ne,Ve,Je=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Pe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe)if(ae>=0&&ae<=N.width-ye&&xe>=0&&xe<=N.height-le){_e.bindFramebuffer(P.FRAMEBUFFER,qe);let at=N.textures[Je],lt=at.format,et=at.type;if(!Re.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,xt),P.bufferData(P.PIXEL_PACK_BUFFER,Ne.byteLength,P.STREAM_READ),N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Je),P.readPixels(ae,xe,ye,le,Oe.convert(lt),Oe.convert(et),0);let Ft=T!==null?Pe.get(T).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,Ft);let sn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await r0(P,sn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,xt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ne),P.deleteBuffer(xt),P.deleteSync(sn),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ae=null,xe=0){let ye=Math.pow(2,-xe),le=Math.floor(N.image.width*ye),Ne=Math.floor(N.image.height*ye),Ve=ae!==null?ae.x:0,Je=ae!==null?ae.y:0;Ie.setTexture2D(N,0),P.copyTexSubImage2D(P.TEXTURE_2D,xe,0,0,Ve,Je,le,Ne),_e.unbindTexture()};let El=P.createFramebuffer(),gf=P.createFramebuffer();this.copyTextureToTexture=function(N,ae,xe=null,ye=null,le=0,Ne=null){Ne===null&&(le!==0?(_o("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ne=le,le=0):Ne=0);let Ve,Je,qe,at,lt,et,xt,Ft,sn,Jt=N.isCompressedTexture?N.mipmaps[Ne]:N.image;if(xe!==null)Ve=xe.max.x-xe.min.x,Je=xe.max.y-xe.min.y,qe=xe.isBox3?xe.max.z-xe.min.z:1,at=xe.min.x,lt=xe.min.y,et=xe.isBox3?xe.min.z:0;else{let bi=Math.pow(2,-le);Ve=Math.floor(Jt.width*bi),Je=Math.floor(Jt.height*bi),N.isDataArrayTexture?qe=Jt.depth:N.isData3DTexture?qe=Math.floor(Jt.depth*bi):qe=1,at=0,lt=0,et=0}ye!==null?(xt=ye.x,Ft=ye.y,sn=ye.z):(xt=0,Ft=0,sn=0);let Ot=Oe.convert(ae.format),it=Oe.convert(ae.type),tn;ae.isData3DTexture?(Ie.setTexture3D(ae,0),tn=P.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(Ie.setTexture2DArray(ae,0),tn=P.TEXTURE_2D_ARRAY):(Ie.setTexture2D(ae,0),tn=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,ae.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,ae.unpackAlignment);let wt=P.getParameter(P.UNPACK_ROW_LENGTH),ui=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Zs=P.getParameter(P.UNPACK_SKIP_PIXELS),fi=P.getParameter(P.UNPACK_SKIP_ROWS),ga=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Jt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Jt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,at),P.pixelStorei(P.UNPACK_SKIP_ROWS,lt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,et);let nn=N.isDataArrayTexture||N.isData3DTexture,_i=ae.isDataArrayTexture||ae.isData3DTexture;if(N.isDepthTexture){let bi=Pe.get(N),qn=Pe.get(ae),ii=Pe.get(bi.__renderTarget),xf=Pe.get(qn.__renderTarget);_e.bindFramebuffer(P.READ_FRAMEBUFFER,ii.__webglFramebuffer),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,xf.__webglFramebuffer);for(let us=0;us<qe;us++)nn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.get(N).__webglTexture,le,et+us),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.get(ae).__webglTexture,Ne,sn+us)),P.blitFramebuffer(at,lt,Ve,Je,xt,Ft,Ve,Je,P.DEPTH_BUFFER_BIT,P.NEAREST);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(le!==0||N.isRenderTargetTexture||Pe.has(N)){let bi=Pe.get(N),qn=Pe.get(ae);_e.bindFramebuffer(P.READ_FRAMEBUFFER,El),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,gf);for(let ii=0;ii<qe;ii++)nn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bi.__webglTexture,le,et+ii):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bi.__webglTexture,le),_i?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qn.__webglTexture,Ne,sn+ii):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qn.__webglTexture,Ne),le!==0?P.blitFramebuffer(at,lt,Ve,Je,xt,Ft,Ve,Je,P.COLOR_BUFFER_BIT,P.NEAREST):_i?P.copyTexSubImage3D(tn,Ne,xt,Ft,sn+ii,at,lt,Ve,Je):P.copyTexSubImage2D(tn,Ne,xt,Ft,at,lt,Ve,Je);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else _i?N.isDataTexture||N.isData3DTexture?P.texSubImage3D(tn,Ne,xt,Ft,sn,Ve,Je,qe,Ot,it,Jt.data):ae.isCompressedArrayTexture?P.compressedTexSubImage3D(tn,Ne,xt,Ft,sn,Ve,Je,qe,Ot,Jt.data):P.texSubImage3D(tn,Ne,xt,Ft,sn,Ve,Je,qe,Ot,it,Jt):N.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ne,xt,Ft,Ve,Je,Ot,it,Jt.data):N.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ne,xt,Ft,Jt.width,Jt.height,Ot,Jt.data):P.texSubImage2D(P.TEXTURE_2D,Ne,xt,Ft,Ve,Je,Ot,it,Jt);P.pixelStorei(P.UNPACK_ROW_LENGTH,wt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ui),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Zs),P.pixelStorei(P.UNPACK_SKIP_ROWS,fi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ga),Ne===0&&ae.generateMipmaps&&P.generateMipmap(tn),_e.unbindTexture()},this.initRenderTarget=function(N){Pe.get(N).__webglFramebuffer===void 0&&Ie.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ie.setTextureCube(N,0):N.isData3DTexture?Ie.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ie.setTexture2DArray(N,0):Ie.setTexture2D(N,0),_e.unbindTexture()},this.resetState=function(){_=0,A=0,T=null,_e.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Go;function ky(){if(Go)return Go;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let p=0;p<8;p++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let d=n()*6.28,x=u+n()*8;e.moveTo(l+x*Math.cos(d),c+x*Math.sin(d)),e.lineTo(l+(x+5)*Math.cos(d),c+(x+3)*Math.sin(d)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return Go=new wn(i),Go.wrapS=Go.wrapT=In,Go}var Gh=new WeakMap;function Vy(i,e,t){if(Gh.has(i))return Gh.get(i);let n=[i],r=ky();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Gh.set(i,n),n}var Ho;function Gy(i){if(Ho)return Ho.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new ct;f.setAttribute("position",new tt([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),Ho=e.finish(new pt({vertexColors:!0,side:Ct,metalness:.51,roughness:.41})),Ho.castShadow=!0,Ho.name="Torn armor",Ho.clone()}function B0(i,e,t,n,r,s){let o=[];for(let p of i.children)!p.isMesh||p.material.map||o.push({node:p,slots:Vy(p.material,p.material===r,p.material===s)});let a=Gy(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(d,x,y){let g=d<=26?3:d<=53?2:d<=80?1:0;if(g!==f){for(let h=0;h<o.length;h++)o[h].node.material=o[h].slots[g];a.visible=g>=2,f=g}if(a.visible){let h=.037*Math.sin(x*18)+.059*Math.min(1,y/37)*Math.sin(x*33);a.rotation.set(-.16+h,.24+h,g===3?.92+h:.26+h)}}}var cl=new V;function Ci(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;cl.copy(e),cl[n]=0,cl.normalize();let c=.5*o/(o+a),u=1-cl.angleTo(i)/l;return Math.sign(cl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Ri=class i extends an{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,u=new V(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,x=f.length/6,y=new V,g=.5/o;for(let h=0,b=0;h<f.length;h+=3,b+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*s,f[h+1]=u.y*Math.sign(l.y)+c.y*s,f[h+2]=u.z*Math.sign(l.z)+c.z*s,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/x)){case 0:y.set(1,0,0),d[b+0]=Ci(y,c,"z","y",s,n),d[b+1]=1-Ci(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),d[b+0]=1-Ci(y,c,"z","y",s,n),d[b+1]=1-Ci(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),d[b+0]=1-Ci(y,c,"x","z",s,e),d[b+1]=Ci(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),d[b+0]=1-Ci(y,c,"x","z",s,e),d[b+1]=1-Ci(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),d[b+0]=1-Ci(y,c,"x","y",s,e),d[b+1]=1-Ci(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),d[b+0]=Ci(y,c,"x","y",s,e),d[b+1]=1-Ci(y,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Un=9015448,Jn=4605511,$n=1777704,Kn=593168,Bu=14603185,O0=13997636,Us=16752147,qo=14825238,{sin:Qr,cos:Fs,PI:Yo}=Math,z0=Yo*2,Hy=new Tt({vertexColors:!0,toneMapped:!1}),Ou=(i,e)=>(i.castShadow=!0,i.name=e,i),Xo=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new Ri(s,o,a,1,l),e,t,n,r),gt=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),Hh=new Map;function Wo(i,e){return Hh.has(i)||Hh.set(i,e()),Hh.get(i).clone()}function Wy(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box($n,u,o-.141,c,.093,.242,.101),s.box(Un,u,o-.051,c,.117,.044,.129),s.bar(Bu,.023,[u,o,c],[u,o+.027,c],6)}s.box(Jn,a*.251,o-.024,0,.112,.055,.64),s.bar(Jn,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(Un,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}Xo(s,$n,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,Un],[.19,.048,.085,Kn],[.212,.023,.118,Jn]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*Qr(a*Yo/6),c=.181*Fs(a*Yo/6);s.bar(Un,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box($n,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(Jn,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar($n,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(Un,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return Ou(s.finish(e),"Hood cradle")}function Xy(i,e){let t=i();Xo(t,Jn,0,0,.01,.34,.308,.656,.047),Xo(t,$n,0,.013,.327,.299,.23,.074),t.box(Kn,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?qo:Un,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(Un,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(Bu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(Kn,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(Jn,0,.195,n*.046,.208,.021,.024);Xo(t,$n,0,.226,.131,.121,.114,.192),gt(t,Kn,.047,.234,.241,0,.226),gt(t,qo,.028,.241,.244,0,.226),Xo(t,$n,-.293,-.041,-.028,.224,.247,.445),t.box(Un,-.407,-.026,-.028,.016,.189,.329),t.box(Kn,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(Us,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*Qr(Yo*r);gt(t,O0,.019,.105,-.072,s,o,.019,7),gt(t,Bu,.021,.103,.116,s,o,.021,7),gt(t,qo,.019,-.072,-.128,s,o,.002,7),t.box($n,s,o,.032,.034,.044,.029)}return t.box(Kn,.169,.012,-.135,.028,.101,.174),t.box(O0,.186,.014,-.123,.009,.029,.118),gt(t,Kn,.179,-.286,-.419),gt(t,Un,.191,-.355,-.377),gt(t,Jn,.175,-.41,-.523),Ou(t.finish(e),"Heavy receiver")}function qy(i,e){let t=i();gt(t,Kn,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*Qr(n*z0/6),s=.098*Fs(n*z0/6);gt(t,Un,.035,-.494,-1.396,r,s,.035,10),gt(t,$n,.039,-1.309,-1.442,r,s,.039,10),gt(t,Un,.041,-1.428,-1.453,r,s,.041,10),gt(t,Kn,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])gt(t,$n,.164,n+.046,n-.036),gt(t,n<-1?Us:Jn,.17,n+.012,n-.019),gt(t,Un,.16,n-.036,n-.044);return Ou(t.finish(e),"Rotating barrels")}function Yy(i,e){let t=i();gt(t,$n,.252,.324,-.932),gt(t,Jn,.26,.281,-.194),gt(t,Kn,.223,.324,.339),gt(t,Un,.189,.339,.348),gt(t,$n,.166,.348,.355);for(let n=0;n<5;n++)t.box(Jn,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*Yo/4;t.box(n%2===0?7695191:Jn,-Qr(r)*.247,Fs(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(Un,.014,[-Qr(r)*.261,Fs(r)*.261,s],[-Qr(r)*.282,Fs(r)*.282,s],6)}for(let[n,r]of[[.241,Un],[.168,Us],[-.212,Kn],[-.83,Kn],[-.866,Us],[-.934,Jn]])gt(t,r,.279,n+.024,n-.024);gt(t,Un,.258,-.955,-1.006),gt(t,Kn,.224,-1.006,-1.009),gt(t,Jn,.193,-1.009,-1.011),gt(t,Kn,.169,-1.011,-1.014);for(let n of[-1,1]){t.box($n,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(Us,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);gt(t,Un,.027,.257,-.926,n*.208,.203,.027,8)}return Xo(t,Kn,0,.279,.024,.173,.146,.253),gt(t,Jn,.058,.151,.168,0,.282),gt(t,qo,.039,.168,.171,0,.282),t.box(Bu,0,.275,-.537,.057,.018,.279),Ou(t.finish(e),"Siege launcher")}function k0(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=Wo("base"+s+o,()=>Wy(i,e,a,o,r));c.position.z=l;let u=r?Wo("launcher",()=>Yy(i,e)):Wo("receiver",()=>Xy(i,e)),f=r?Wo("nose",()=>{let p=i();return gt(p,qo,.141,-1.014,-1.075,0,0,.108),gt(p,Us,.108,-1.075,-1.095,0,0,.093),gt(p,$n,.093,-1.095,-1.172,0,0,.026),p.finish(e)}):Wo("rotor",()=>qy(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var Zy=new V(0,0,-1);function V0(i,e,t,n){let r=Wo("missile",()=>{let f=e();gt(f,Jn,.136,1.09,.246),gt(f,Us,.141,.459,.366),gt(f,qo,.137,.248,0,0,0,.012);for(let y=0;y<4;y++){let g=y*Yo/2;f.box($n,-Qr(g)*.145,Fs(g)*.145,.927,.037,.228,.281,0,0,g)}let p=f.finish(t),d=e();gt(d,16741152,.124,1.084,2.42,0,0,.012),gt(d,16773038,.144,1.09,1.83,0,0,.032),p.add(d.finish(Hy));let x=n.clone();return x.position.z=1.26,x.scale.setScalar(2.8),p.add(x),p});r.name="Rocket flight";let s=new ct,o=new Float32Array(114);s.setAttribute("position",new ut(o,3).setUsage(Bt));let a=new Ar(s,new Ro({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new V,c=new V,u=new V;return{dispose(){s.dispose(),a.material.dispose()},update(f,p,d){let x=(p-f.rocketT)/.32;if(a.visible=!!f.round&&x>=0&&x<2,r.visible=a.visible&&x<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,x).applyQuaternion(d),r.quaternion.setFromUnitVectors(Zy,u.copy(c).normalize().applyQuaternion(d)),r.rotateZ(x*10)),a.material.opacity=.64*Math.min(1,2-x),a.material.size=1.17+x*.99;let y=Math.floor(Math.min(1,x)*38);s.setDrawRange(0,y);for(let g=0;g<y;g++){let h=x-g/38;u.copy(l).addScaledVector(c,g/38),u.x+=h*.42*Qr(g*5),u.y+=h*(.43+.3*Fs(g*41)),u.applyQuaternion(d).toArray(o,g*3)}s.attributes.position.needsUpdate=!0}}}var Rr=V,Zi=8947068,Ii=1250583,Zo=3290426,Xh=13155755,ul=14062910,G0=16767614,H0=.866,zu=-.756,W0=[1.66,1.74,1.58,1.66],Wh=new Map,fl,qh,X0,Yh,q0;function Jy(i,e,t){if(!Wh.has(t)){let n=i(),r=W0[t];for(let o of[-1,1]){let a=o*H0;n.box(Zo,a,r-.137,zu,.224,.068,.489),n.box(Zi,a,r-.177,zu,.209,.024,.472);for(let l of[-1,1]){let c=zu+l*.16;n.bar(Zo,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(Ii,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(Zi,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(Ii,a,r-.093,c,.211,.045,.055),n.bar(Xh,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,Wh.set(t,s)}return Wh.get(t).clone()}function Ky(i,e){if(fl)return;let t=i(),n=(f,p,d,x,y=12,g=p)=>t.bar(f,p,[0,0,d],[0,0,x],y,g);t.put(new Ri(.193,.184,.623,1,.023),Zo,0,0,-.046),t.box(Ii,0,.088,-.059,.118,.043,.532),t.box(Zi,0,.111,-.084,.07,.009,.452),t.box(Ii,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Ii,0,.011,.268,.139,.12,.045),t.box(Zi,0,.015,.292,.11,.087,.012),t.box(Ii,0,.013,.301,.073,.049,.008),t.box(ul,0,.009,.306,.05,.013,.005),t.box(Zi,.1,0,-.026,.019,.104,.238),t.box(Ii,.112,.003,-.029,.01,.081,.19),t.box(ul,.117,-.024,-.026,.006,.013,.139),t.box(Zo,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let p=f*.051-.123;t.bar(ul,.018,[-.137,.093,p],[-.068,.093,p],6),t.box(Ii,-.117,.099,p,.023,.028,.027)}for(let f of[-1,1]){for(let p of[.187,-.252])t.bar(Xh,.014,[f*.099,.025,p],[f*.108,.025,p],6);t.box(Zi,f*.098,.063,-.052,.01,.013,.52),t.box(Ii,f*.084,-.064,-.099,.037,.051,.448)}n(Zi,.083,-.348,-.407),n(Ii,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?Zi:Zo,.087,-.429-.054*f,-.46-.054*f,10);n(Zi,.087,-.866,-.93,10,.056),n(Zo,.044,-.928,-1.361),n(Xh,.049,-1.021,-1.059),n(Ii,.066,-1.34,-1.539),n(Zi,.07,-1.337,-1.374),n(ul,.071,-1.38,-1.397),n(Zi,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(Ii,0,0,-1.418-f*.033,.137,.045,.018);fl=t.finish(e),fl.castShadow=!0,fl.name="Riot pod";let r=i();r.bar(ul,.024,[0,-.059,0],[0,.051,0],8),r.bar(G0,.026,[0,-.063,0],[0,-.055,0],8),r.bar(G0,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),qh=r.finish(new pt({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let p=2.4*f,d=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[d*Math.cos(p),d*Math.sin(p),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),X0=s.finish(new Tt({vertexColors:!0,transparent:!0,blending:oi,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,p]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,p);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new wn(o);c.colorSpace=Pt,Yh=new Xa(new Ao({map:c,blending:oi,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),q0=u.finish(new Tt({vertexColors:!0,transparent:!0,blending:oi,depthWrite:!1,toneMapped:!1,side:Ct}))}function Y0(i,e,t,n,r,s){Ky(n,r);let o=gr(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?k0(n,r,t,s,a):null,u=a?V0(i,n,r,Yh):null,f=c?.muzzle||1.566;e.add(c?.base||Jy(n,r,t));let p=(c?[1]:[-1,1]).map(R=>{let U=new bt,O=c?.gun||fl.clone(),X=X0.clone(),H=Yh.clone();return c?U.position.set(0,c.y,c.z):U.position.set(R*H0,W0[t],zu),U.rotation.order="YXZ",O.scale.x=R,U.add(O),e.add(U),O.add(X,H),X.position.z=-f,H.position.z=-f-.24,X.visible=H.visible=!1,{d:R,pivot:U,gun:O,spark:X,glow:H,age:5,gain:1}}),d=Array.from({length:14},()=>({life:0,p:new Rr,v:new Rr,spin:0})),x=new dn(qh.geometry,qh.material,d.length);x.name="Spent brass",x.frustumCulled=!1,x.instanceMatrix.setUsage(Bt);let y=q0.clone(),g=new Et,h=new Rr(0,1,0);y.visible=x.visible=!1,i.add(x,y);let b=0,w=0,m=1,v=0,_=new Qt,A=new Rr,T=new Rr,S=new Rr,M=new Rr,C=new Rr,I=new Rr;function E(R,U,O){let X=R.round||0,H=X>b&&!R.out&&!R.reboot;if(X<b||R.reboot||R.out){m=1;for(let Y of d)Y.life=0;for(let Y of p)Y.age=1}b=X,m+=U,_.copy(i.quaternion).invert(),u&&(u.update(R,O,_),c.part.visible=!!R.ammo),H&&(m=0,a?S.set(R.ex,R.ey,-R.es):S.set(R.dx,1.91+R.dy,-R.beam).add(i.position),T.copy(S).sub(i.position).applyQuaternion(_).sub(e.position).applyQuaternion(g.quaternion.copy(e.quaternion).invert()));for(let Y of p){let{pivot:ce,gun:se,d:te,glow:ge,spark:re}=Y;if(Y.age+=U,H){let k=C.copy(T).sub(ce.position),oe=Math.max(3,-k.z);ce.rotation.y=Be(-Math.atan2(k.x,oe),-.2,.2),ce.rotation.x=Be(Math.atan2(k.y,oe),-.107,.158)}else if(m>.19){let k=Math.exp(-U*10);ce.rotation.y*=k,ce.rotation.x*=k}if(H&&(c||te===(X%2?1:-1))&&(Y.age=0,Y.gain=.73+Math.random()*.59,re.rotation.z=Math.random()*6.28,!a)){let k=d[w++%d.length];k.life=1,k.spin=14+Math.random()*26,k.p.set(l?.192:.15*te,.023,l?-.121:-.032).applyQuaternion(ce.quaternion).add(ce.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),k.v.set(te*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),k.v.x+=R.vx,k.v.z-=R.v*Math.cos(R.yaw),k.v.y+=R.vy,M.set(0,0,-f).applyQuaternion(ce.quaternion).add(ce.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),A.copy(S).sub(M),v=A.length(),A.normalize()}l&&(c.part.rotation.z+=U*[0,23,40,57][xa(R)]*Math.exp(-Y.age*3.5)),se.position.z=(a?.16:l?.117:.081)*Math.exp(-Y.age*(a?9:26));let q=Math.max(0,1-Y.age*(a?8:16))*Y.gain*(a?1.7:l?1.36:1);re.visible=ge.visible=q>0,q>0&&(re.scale.setScalar(q),ge.scale.setScalar(1.32*q))}let me=Be(m/.078,0,1);if(y.visible=me<1&&v>.3,y.visible){let Y=Math.min(v,.5+me*v),ce=Math.max(0,Y-Math.min(4.15,v*.32));y.position.copy(M).addScaledVector(A,(Y+ce)*.5).sub(i.position).applyQuaternion(_),y.scale.set(1,Y-ce,1),y.quaternion.setFromUnitVectors(h,I.copy(A).applyQuaternion(_))}x.count=0;for(let Y of d)if(Y.life>0){let ce=H&&Y===d[(w-1)%d.length]?0:U;if(Y.life-=ce,Y.p.addScaledVector(Y.v,ce),Y.v.multiplyScalar(Math.exp(-.44*ce)),Y.v.y-=9.81*ce,Y.p.y<=Le(Y.p.x,-Y.p.z)){Y.life=0;continue}g.position.copy(Y.p).sub(i.position).applyQuaternion(_),g.rotation.set(Y.life*Y.spin,Y.life*17,Y.life*9),g.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*Y.life))),g.updateMatrix(),x.setMatrixAt(x.count++,g.matrix)}x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}return{update:E,dispose(){x.dispose(),u?.dispose()}}}var{PI:ku,sin:hl,cos:jo,sqrt:J0,abs:$y,min:K0,max:Vu}=Math,Jo=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Qo(i,e){let t=0;for(;t<Jo.length-2&&Jo[t+1][0]<i;)t++;let n=Jo[t],r=Jo[t+1],s=Jo[t-1]||n,o=Jo[t+2]||r,a=r[0]-n[0],l=Vu(0,K0(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function Z0(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new ct;return o.setAttribute("position",new tt(n,3)),o.setAttribute("uv",new tt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function ai(i,e,t,n=0){let r=Qo(e,2),s=Qo(e,3),o=t>0?s*(1-.112*t)*J0(Vu(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?Qo(e,1)-r:.746),e]}function dl(i,e,t=0){let n=jo(e*ku/2),r=Qo(i,2);return[Math.sign(e)*Qo(i,3)*(1-.112*n)*J0(Vu(0,1-n**5)),r+(Qo(i,1)-r)*n+t,i]}function gi(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function mn(i,e,t,n,r=6){let s=new pi(n.map(o=>new V(...o)));i.put(new Kr(s,r,t,6,!1),e,0,0,0)}function Ir(i,e,t,n,r,s,o,a,l=0){i.put(new pn(1,18,10).scale(s,o,a),e,t,n,r,l)}function Ko(i,e,t,n,r,s,o,a,l=0){let c=new Dt(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var Tn=12630706,Pr=14868958,jn=921619,$o=2303272,Ji=4802631,jy=[13555164,1053466,10790828,14248740,1255760],Qy=[47103,16721184,16763648,16759884,16773071],e_=["526","71","13","27","88"];function $0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new bt,c=e(),u=e(),f=e(),p=e(),d=e(),x=e(),y=jy[i],g=Qy[i],h=i===1||i===4,b=i===1||i===3?1.37:1.327,w=(M,C,I,E,R)=>M.put(Z0(I,E,R),C,0,0,0);w(c,y,32,54,(M,C)=>dl(-1.84+3.37*C,2*M-1));function m(M,C,I){w(d,1582127,C,I,M);for(let E of[R=>M(R,0),R=>M(R,1),R=>M(0,R),R=>M(1,R)]){let R=gi(12,E);mn(f,jn,.016,R,12),mn(u,i===1?Ji:Tn,.007,R.map(([U,O,X])=>[U*1.01,O+.011,X*1.007]),12)}}for(let M of[-1,1]){let C=M>0;m((I,E)=>{let R=2*I-1,U=2*E-1,O=C?1.164+.191*U*(1-.23*R**6)-.077*R*R:-.578+.171*U*(1-.14*R**8)+.108*R*R;return dl(O,R*(C?.367:.418)*(1-.068*U**6),.014)},24,10)}for(let M=-16;M<=16;M++){let C=M/16;mn(f,jn,.009,gi(4,I=>dl(1.391-.063*C*C+.095*I,C*.37,.009)),4)}mn(u,Tn,.009,gi(14,M=>dl(-1.836+1.03*M,0,.007)),18),f.box(jn,0,.606,-.071,1.08,.347,2.95),f.box($o,0,.993,.012,1.02,.477,2.87),u.box(Ji,0,.419,-.12,.91,.053,2.86),w(c,y,20,6,(M,C)=>{let I=2*M-1;return[I*(.253+.112*C),.908-.068*C+.036*(1-I*I),-1.843+.048*I*I-.026*C]}),f.box(jn,0,.869,-1.691,.73,.154,.281),u.bar(Tn,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(jn,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(Pr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,y,18,5,(M,C)=>{let I=dl(1.53,2*M-1);return[I[0],I[1]*(1-C)+C*1.083,1.527]});let v=document.createElement("canvas");v.width=1024,v.height=512;let _=v.getContext("2d");_.fillStyle=h?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(e_[i],0,13,972);let A=new wn(v);A.colorSpace=Pt,A.anisotropy=8;let T=new pt({map:A,side:Ct,alphaTest:.47,roughness:.41,metalness:.31});for(let M of[-1,1]){if(w(c,y,40,10,(R,U)=>{let O=-1.84+3.37*R,X=K0(1,Vu(0,($y(O)-.61)/.48)),H=ai(M,O,-U*(1-.74*X));return H[0]-=M*X*U*.116,H}),f.box($o,M*.548,.773,-.126,.065,.504,2.456),mn(f,$o,.022,gi(10,R=>ai(M,-.587+1.15*R,-.97,.003)),11),mn(u,Tn,.009,gi(10,R=>ai(M,-.587+1.15*R,-.915,.003)),11),i===2||i===3||i===4)for(let R=0;R<4;R++){let U=.054*R;mn(f,jn,.021,gi(5,O=>ai(M,.409+U+(.338-U)*O,-.083-1.66*U,.024)),7),mn(u,Ji,.008,gi(5,O=>ai(M,.409+U+(.338-U)*O,-.055-1.66*U,.025)),7)}m((R,U)=>{let O=.045*(2*U-1)**6,X=-.675+.882*R+(.319*U+O)*(1-R)-O*R;return ai(M,X,.064+.768*U-.025*(2*R-1)**8*(2*U-1),.013)},16,9),m((R,U)=>{let O=.067*(2*U-1)**6,X=.276+.698*R+(.048*U+O)*(1-R)-(.212*U*U+O)*R;return ai(M,X,.069+.734*U-.07*R*R*U,.013)},16,9);let C=(R,U,O,X,H,me,Y)=>w(p,R,24,2,(ce,se)=>ai(M,U+O*ce,X+(H-X)*ce+me*(se-.5)*(.2+.8*ce),Y));C(h?12501951:jn,-.61,1.42,-.895,-.122,.29,.006),C(g,-.62,1.465,-.94,-.31,.067,.009),C(h?Ji:$o,-.448,1.221,-.944,-.458,.086,.006);let I=new nt(Z0(14,7,(R,U)=>ai(M,-.21-M*(R-.5)*.63,-.525+U*.453,.012)),T);I.receiveShadow=!0,l.add(I);for(let R of[-.66,.236])mn(f,1512730,.006,gi(9,U=>ai(M,R,-.964*U,.012)),9);mn(u,h?Ji:Tn,.009,gi(22,R=>ai(M,-1.35+2.537*R,0,.005)),22),u.bar(Pr,.018,ai(M,.067,-.102,.034),ai(M,.19,-.102,.04)),u.bar(Tn,.014,ai(M,-.51,.122),[.945*M,1.464,-.527]),Ir(u,y,.971*M,1.48,-.527,.078,.061,.043),Ir(d,7506578,.971*M,1.48,-.494,.066,.051,.012),u.bar(Tn,.043,[M*.73,.512,-.757],[M*.73,.512,.757],12);for(let R of[-1,1]){let U=(O,X)=>{let H=(O-.5)*2.52,me=.455+.523*X-.083*(2*O-1)**4;return[M*me,.665+(.646-.082*X**4-.055*(1-X)**4)*jo(H),R*(b+.628*hl(H))]};w(c,y,26,10,U),mn(u,h?Ji:Tn,.012,gi(26,O=>U(O,1)),26),w(p,jn,21,5,(O,X)=>{let H=U(O,X);return H[1]-=.021,H}),mn(u,Ji,.014,gi(18,O=>U(O,.993)).map(([O,X,H])=>[O,X-.017,H]),18),mn(f,jn,.023,gi(26,O=>U(O,.02)),26);for(let O of[0,1])mn(u,Ji,.014,gi(10,X=>U(O,X)),10);u.bar(Ji,.032,[M*.5,.785,R*b],[M*.62,R<0?1.073:1.178,R*(b+.119)])}let E=.737*M;Ir(f,jn,E,1.015,-1.718,.14,.133,.158),Ir(c,y,E,1.045,-1.802,.193,.193,.193),Ir(u,Pr,E,1.05,-1.916,.181,.181,.094,.18),Ir(d,1382174,E,1.057,-1.955,.153,.153,.071,.18),Ko(u,Tn,E,1.051,-1.98,.165,.165,.013,.18),Ko(x,16775393,E,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[E-.096,1.07,-2.028],[E+.096,1.07,-2.028]),Ir(f,jn,E,1.017,1.722,.129,.126,.154,-.45),Ir(c,y,E,1.037,1.806,.141,.182,.149,-.45),Ir(f,3671045,E,1.059,1.948,.103,.166,.046,-.45),Ko(x,16717576,E,1.077,1.987,.072,.117,.012,-.45),Ko(x,16740676,E,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let M=-2;M<=2;M++)f.bar(jn,.045,[M*.152,.727,-1.942],[M*.152,.762,-2.001],14),u.bar(Tn,.012,[M*.152,.586,-1.837],[M*.152,.586,-1.886],6);mn(u,Tn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let M of[-1,1])mn(u,Tn,.034,[[M*.413,.472,-1.314],[M*.448,.497,-1.759],[M*.474,.813,-2.01],[M*.46,1.005,-2.01]],13);f.box($o,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let M=-5;M<=5;M++)u.box(Tn,M*.047,.632,1.751,.012,.305,.042);let S=(M,C,I,E,R,U=24)=>M.bar(C,I,[0,.99,E],[0,.99,E+R],U);S(u,Ji,.284,1.47,.236),S(f,jn,.257,1.694,.018),Ko(u,Pr,0,.99,1.71,.27,.27,.014);for(let M=0;M<13;M++){let C=2*ku*M/13;u.box(M%3?10392969:Tn,.157*jo(C),.99+.157*hl(C),1.725,.19,.018,.055,.61,0,C+.165)}S(u,8749176,.094,1.705,.077),S(f,$o,.068,1.776,.011),S(u,Pr,.041,1.78,.03,8);for(let M of[-1,1]){let C=M*.389;for(let I=0;I<4;I++){let E=ku*(I+.5)/4;u.bar(Pr,.013,[M*.269*hl(E),.99+.269*jo(E),1.707],[M*.269*hl(E),.99+.269*jo(E),1.734],6)}for(let I=0;I<2;I++){let E=C+M*.038*I;mn(f,1315348,.013,[[E,.698,1.731],[M*.501,.812,1.668],[M*.509,1.036,1.535],[M*.291,1.091+.025*I,1.511]],10)}for(let I=0;I<5;I++)u.box(9997182,.077*M,.427+I*.037,1.748,.138,.012,.088);u.box(5854548,C,.731,1.595,.226,.245,.22);for(let I=0;I<6;I++)u.box(Tn,C,.624+I*.041,1.606,.262,.013,.236);f.bar(jn,.104,[C,1.034,1.564],[C,1.211,1.564],16);for(let I=0;I<16;I++){let E=I*ku/8,R=C+.102*hl(E),U=1.564+.102*jo(E);u.bar(7893092,.008,[R,1.039,U],[R,1.215,U],5)}for(let I of[1.038,1.215])u.bar(Pr,.115,[C,I,1.564],[C,I+.021,1.564],18);for(let I=0;I<2;I++){let E=M*(.427-.114*I);mn(u,I?10583896:9926753,.04,[[E,.661,1.523],[E,.48,1.715],[E*.39,.453+.083*I,1.85],[E*.37,.645+.081*I,1.861],[C,.79,1.702],[C,.917,1.65]],22)}u.bar(7563614,.098,[C,.938,1.532],[M*.377,.937,1.877],20),Ko(u,Pr,M*.377,.937,1.877,.092,.092,.012),f.bar(jn,.084,[M*.377,.937,1.86],[M*.377,.937,1.881],20),mn(u,Tn,.034,[[M*.565,.795,1.345],[M*.531,.684,1.7],[M*.391,.463,1.941],[M*.27,.441,1.958],[0,.441,1.954]],13),u.bar(Tn,.035,[M*.48,.503,1.341],[M*.34,.442,1.944]),mn(u,Pr,.028,[[M*.475,.588,1.822],[M*.362,.767,1.913],[M*.281,.79,1.925],[0,.79,1.932]],12),u.bar(Ji,.023,[M*.32,.791,1.925],[M*.359,.44,1.944]);for(let I=0;I<3;I++)u.bar(Tn,.013,[M*.44,.505+I*.11,1.681],[M*.44,.515+I*.11,1.71],6)}for(let[M,C]of[[c,i===0?s:r],[u,t],[f,n],[p,r],[d,a],[x,o]]){let I=M.finish(C);I.castShadow=M!==x&&M!==p,l.add(I)}return l}function j0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new bt,u=e(),f=e(),p=e(),d=e(),x=e(),y=[12290396,3487805,15066335,12529691,15789798][i],g=[15255444,7567745,14276816,15556155,13750474][i],h=4472891,b=9733752,w=1053207,m=461068,v=1976886,_=i===1||i===3?1.37:1.327,{cos:A,sin:T,PI:S,abs:M}=Math,C=(re,q,k)=>re+(q-re)*k,I=(re,q,k)=>re.map((oe,de)=>C(oe,q[de],k));function E(re,q,k,oe,de=7){for(let Se=1;Se<oe.length;Se++)re.bar(q,k,oe[Se-1],oe[Se],de)}function R(re,q,k,oe=!1){let de=k[0].length,Se=[];for(let fe=1;fe<k.length;fe++)for(let P=1;P<de;P++){let ue=fe*de+P,pe=ue-de;Se.push(pe-1,ue-1,ue,pe-1,ue,pe)}let Me=new ct;Me.setAttribute("position",new tt(k.flat(2),3)),Me.setIndex(oe?Se.reverse():Se),Me.computeVertexNormals(),re.put(Me,q,0,0,0)}function U(re,q,...k){let oe=new ct,de=[];for(let Se=2;Se<k.length;Se++)de.push(...k[0],...k[Se-1],...k[Se]);oe.setAttribute("position",new tt(de,3)),oe.computeVertexNormals(),re.put(oe,q,0,0,0)}function O(re,q,k,oe,de=!1){let Se=k[0].map((fe,P)=>new pi(k.map(ue=>new V(...ue[P])),!1,"catmullrom",.37)),Me=Array.from({length:oe+1},(fe,P)=>Se.map(ue=>ue.getPoint(P/oe).toArray()));return R(re,q,Me,de),Me}function X(re,q,k,oe,de,Se=14){re.bar(q,de,k,oe,Se)}function H(re,q,k,oe,de,Se,Me=8){X(re,q,[k,oe,de],[k,oe,de+Math.sign(de)*.009],Se,Me)}p.box(w,0,.696,.048,1.31,.418,3.38),p.box(2500394,0,.47,.015,1.19,.079,3.16),p.box(m,0,.975,.08,1.45,.31,1.88);let me=re=>1.984-.119*re*re,Y=re=>re<.22?.931:re<.43?.931-(re-.22)*.46:.835+(re-.43)*.24,ce=re=>1.218+.047*Math.exp(-110*(re-.71)**2)-.126*Math.max(0,re-.8)*3.8,se=e();for(let re=-15;re<=15;re++){let q=re*.059;for(let k=0;k<7;k++){let oe=.825+.051*k,de=q+.0295*(k%2);if(M(de)>.949||oe<Y(M(de))+.023||oe>ce(M(de))-.018)continue;let Se=Array.from({length:7},(Me,fe)=>{let P=(fe+.5)*S/3,ue=de+.033*A(P);return[ue,oe+.032*T(P),me(ue)-.008]});E(se,5460307,.0029,Se.slice(0,4),4)}}let te=.133;for(let re of[-1,1]){let Me=function(j,ee,he,ze,Oe,Ue){return O(j,ee,Se.slice(he,ze+1).map(L=>L.slice(Oe,Ue+1)),(ze-he)*5,re<0)},q=(j,ee,he)=>[re*j,ee,he],k=(j,ee,...he)=>U(j,ee,...he.map(([ze,Oe,Ue])=>q(ze,Oe,Ue))),oe=(j,ee,he,ze)=>O(j,ee,he.map(Oe=>Oe.map(Ue=>q(...Ue))),ze,re<0),de=(j,ee,he,...ze)=>E(j,ee,he,ze.map(Oe=>q(...Oe))),Se=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([j,ee,he,ze,Oe,Ue],L)=>{let F=L===0?.18:L===14?-.06:0,B=q(0,ee,j),J=q(he,ze,j+F*.48),$=q(Oe,Ue,j+F),Z=I(B,J,.61);Z[1]+=.008;let W=I(J,$,.43);return W[1]+=L>4&&L<12?.038:.008,[B,Z,J,W,$]});Me(u,y,0,4,0,2),Me(u,y,0,4,2,4);let fe=Me(x,v,4,7,0,4);Me(u,y,7,10,0,2);let P=Me(x,v,7,10,2,4);Me(u,y,10,14,0,4),E(f,h,.011,[...fe,...P.slice(1)].map(j=>j.at(-1))),E(f,w,.018,Se[7].slice(2)),E(f,w,.025,Se.slice(7,11).map(j=>j[2])),E(f,g,.009,Se.slice(7,11).map(j=>j[2].map((ee,he)=>he===1?ee+.019:ee)));for(let j=0;j<3;j++){let ee=1.087+j*.026,he=-1.47+j*.111;de(p,w,.014,[.111,ee,he],[.288,ee+.005,he])}k(x,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let j=0;j<8;j++){let ee=.823+j*.101,he=1.506-(ee-.823)*.259;de(f,h,.014,[.126,he,ee],[.343+j*.019,he-.01,ee+.02])}let ue=oe(u,y,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);R(u,y,ue.map(([j])=>{let ee=j[2],he=Se.findIndex(L=>L[4][2]>=ee),ze=he<0?Se.length-1:Math.max(1,he),Oe=Se[ze-1][4],Ue=Se[ze][4];return[I(Oe,Ue,(ee-Oe[2])/(Ue[2]-Oe[2])),j]}),re>0);let pe=ue.map(j=>j[2]);E(f,g,.009,pe),R(u,2499361,pe.map(([j,ee,he])=>[[j,ee,he],[j-re*.032,ee-.028,he],[j-re*.106,ee-.036,he]]),re<0);for(let j of[-1,1]){p.box(w,re*.53,.748,j*_,.16,.363,.771),de(f,h,.021,[.584,.87,j*_-.33],[.59,1.065,j*_],[.582,.87,j*_+.33]),de(f,9010019,.021,[.597,.999,j*_],[.595,1.196,j*_]);for(let ee=0;ee<3;ee++)de(f,i===2?b:14127647,.013,[.527,1.036+ee*.043,j*_],[.604,1.042+ee*.043,j*_+.059],[.665,1.05+ee*.043,j*_])}let Re=[.953,1.078,-.643],_e=[.964,1.144,.02],Ce=[.996,1.191,.677],Pe=[.885,.626,-.713],Ie=[.929,.689,.526],Ze=[.891,.572,.726],je=[.938,1.068,.24],z=[.922,.728,-.21];k(u,y,Re,_e,je,z,Pe),k(u,y,_e,Ce,je),k(u,y,Ce,Ze,Ie),k(u,2434086,Pe,z,Ie,Ze),k(u,y,Re,Pe,[.698,.615,-.729],[.679,1.101,-.714]),k(u,y,Ce,[.664,1.157,.745],[.644,.596,.698],Ze);let D=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],ie=[je,Ce,Ie,z];for(let j=0;j<4;j++)k(u,j===3?3749945:2368553,ie[j],ie[(j+1)%4],D[(j+1)%4],D[j]);k(x,m,...D);for(let j=0;j<4;j++)de(f,h,.009,[.777,.819+j*.048,.23+j*.023],[.775,.819+j*.048,.495+j*.021]);k(u,w,Pe,Ze,[.923,.45,.68],[.921,.458,-.692]),k(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),de(f,h,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(b,re*.876,.494,0,.114,.091,1.346);for(let j=0;j<8;j++)f.bar(h,.014,q(.932,.498,-.611+j*.17),q(.946,.498,-.611+j*.17),6);de(f,h,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let G=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let j=0;j<2;j++){let ee=j?i+1:0;for(let he of["012345","12","01643","01623","5612","05623"][ee]){let[ze,Oe,Ue,L]=G[he],F=(B,J)=>[.941+J*.026,.833+.179*J,-.425-re*((j-.5)*.121+(B-.5)*.078+.026*J)];de(p,i===1?16770232:m,.018,F(ze,Oe),F(Ue,L))}}let ne=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let j=0;j<3;j++){let ee=ne[j],he=ne[j+1];k(u,j===0?y:2368293,ee,he,[he[0],.668,he[2]+.063],[ee[0],.668,ee[2]+.063]),de(f,g,.008,ee,he)}let K=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];k(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),de(p,w,.024,...K);for(let j=0;j<3;j++){let ee=I(K[0],K[1],j/3+.025),he=I(K[0],K[1],(j+1)/3-.006);de(d,16774623,.013,[ee[0],ee[1],ee[2]-.032],[he[0],he[1],he[2]-.032])}de(d,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),k(u,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),k(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),de(f,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let j=0;j<4;j++)de(f,h,.012,[j*.081,.553,-1.953],[j*.081,.692,-2.046]);k(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),k(u,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let we=[];for(let j=0;j<=24;j++){let ee=j*.04,he=me(ee);we.push([q(ee,ce(ee),he-.021),q(ee,Y(ee),he-.021)])}R(x,m,we,re<0),E(f,h,.022,we.map(j=>j[1])),E(f,g,.009,we.map(j=>j[0]));let be=Array.from({length:17},(j,ee)=>q(.052*ee,1.154+.003*T(ee*.18),me(.052*ee)+.016));E(p,4196359,.029,be),E(d,16718603,.014,be.map(([j,ee,he])=>[j,ee,he+.022])),E(d,16738387,.005,be.map(([j,ee,he])=>[j,ee,he+.033]));let Te=q(.851,1.063,1.942);X(f,w,q(.851,1.063,1.84),Te,.105,28),d.put(new Dt(.073,.009,7,32),16717830,Te[0],Te[1],Te[2]+.006),f.put(new Dt(.095,.009,7,32),h,...Te),H(p,m,Te[0],Te[1],Te[2],.063,28),k(u,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),k(u,h,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),k(u,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),X(f,h,q(te,.805,1.813),q(te,.805,2.088),.104,28),X(p,m,q(te,.805,2.088),q(te,.805,2.102),.091,28),f.put(new Dt(.097,.008,7,32),b,re*te,.805,2.1),k(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),de(f,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),k(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let j of[.286,.476,.612]){let ee=1.981-j*.081;k(u,h,[j,.682,ee],[j,.417,ee-.12],[j,.408,1.486],[j,.612,1.65]),de(f,b,.011,[j,.674,ee],[j,.412,ee-.127])}for(let j=0;j<3;j++)H(f,w,re*(.079+j*.207),.687,1.999-.013*j,.012);k(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),H(f,h,re*.205,.594,1.98,.019)}let ge=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let re of[-1,1])O(u,y,ge.map(([q,k,oe,de])=>[[0,de,q],[re*(oe-.028),de-.005,q],[re*oe,de-.024,q],[re*(oe+.022),k,q]]),12,re<0),U(x,m,[0,1.581,0],[0,1.655,0],[re*.14,1.65,0],[re*.17,1.629,0],[re*.188,1.581,0]);for(let re=-4;re<=4;re++)f.box(h,re*.029,1.61,-.003,.006,.037,.018);for(let[re,q]of[[u,i===2?s:r],[f,t],[p,o],[se,n],[x,l],[d,a]]){let k=re.finish(q);k.castShadow=q!==a&&re!==se,c.add(k)}return c}var Zh=i=>[1.223,1.37,1.327,1.2295,1.327][i];function Q0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new bt,u=i===1||i===4,f=i===0,p=i===2,d=e(),x=e(),y=e(),g=e(),h=e(),b=e(),w=[5464426,1063218,16119803,13963809,14937846][i],m=[13168636,8974380,411851,15856107,35583][i],v=u?15398126:1384497,_=1250841,A=4277066,T=395531,S=12105130,M=1253930,C=Zh(i),{sin:I,cos:E,PI:R}=Math,U=(se,te,ge)=>se.map((re,q)=>re+(te[q]-re)*ge);function O(se,te,ge,...re){for(let q=1;q<re.length;q++)se.bar(te,ge,re[q-1],re[q],7)}function X(se,te,ge,re=!1){let q=[],k=ge[0].length;for(let de=1;de<ge.length;de++)for(let Se=1;Se<k;Se++){let Me=de*k+Se;q.push(Me-k-1,Me-1,Me,Me-k-1,Me,Me-k)}let oe=new ct;oe.setAttribute("position",new tt(ge.flat(2),3)),oe.setIndex(re?q.reverse():q),oe.computeVertexNormals(),se.put(oe,te,0,0,0)}function H(se,te,ge,re=!1,q=4){let k=ge[0].map((Se,Me)=>new pi(ge.map(fe=>new V(...fe[Me])),!1,"catmullrom",.42)),oe=q*(ge.length-1),de=Array.from({length:oe+1},(Se,Me)=>k.map(fe=>fe.getPoint(Me/oe).toArray()));return X(se,te,de,re),de}let me=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];g.box(_,0,.762,0,1.27,.534,3.71),g.box(3093558,0,.479,0,1.2,.072,3.25),g.box(T,0,.937,.01,1.349,.344,1.676);let Y=me[0][0],ce=me[11][0];g.box(_,0,.851,Y+.123,1.507,.45,.293),g.box(_,0,.91,ce-.117,1.484,.572,.254),g.box(A,0,.582,Y+.18,1.126,.088,.544,.18);for(let se of[-1,1]){let te=(G,ne,K)=>[G*se,ne,K],ge=(G,ne,K,...we)=>O(G,ne,K,...we.map(be=>te(...be))),re=(G,ne,K,we,be,Te)=>X(G,ne,[[te(...K),te(...we)],[te(...Te),te(...be)]],se<0),q=me.map(([G,ne,K,we,be,Te],j)=>{let ee=j===0?.031:j===11?-.043:0;return[te(0,ne,G),te(K*.59,ne*.72+we*.28+.006,G),te(K,we,G+ee*.46),te(K*.43+be*.57,we*.51+Te*.49+.015,G+ee*.76),te(be,Te,G+ee)]}),k=(G,ne,K,we,be=0,Te=4)=>H(G,ne,q.slice(K,we+1).map(j=>j.slice(be,Te+1)),se<0),oe=k(d,w,0,3),de=k(y,M,3,5),Se=k(d,u?_:w,5,8,0,2),Me=k(y,659737,5,8,2,4),fe=k(y,M,8,10,0,2);k(d,u?_:w,8,10,2,4),k(d,w,10,11),O(g,_,.013,...q[3]),O(g,_,.016,...q[5].slice(0,3)),O(g,_,.012,...q[8].slice(0,3)),O(g,_,.012,...fe.map(G=>G[2])),O(g,_,.02,...de.map(G=>G[2])),O(g,_,.02,...Se.map(G=>G[2])),O(g,_,.021,...Me[Me.length-1]),O(g,_,.016,...Me[8]),O(g,_,.016,...Me.map(G=>G[2])),O(g,A,.007,...oe.map(G=>G[2]));let P=(G,ne,K)=>X(d,w,[G,G.map(([we,be,Te])=>[we,K,ne])]);if(P(q[0],Y-.013,1.016),P(q[11],ce+.012,u?1.12:1.057),u){let G=[...de,...Se.slice(1),...fe.slice(1)].map(ne=>ne[2]);O(g,A,.025,...G),O(b,m,.008,...G.map(([ne,K,we])=>[ne+se*.012,K+.02,we])),ge(g,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),g.box(_,se*.933,1.517,-.482,.117,.062,.101)}else ge(g,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),d.put(new pn(1,12,7).scale(.1,.056,.057),p?_:w,se*.905,1.349,-.19),x.box(S,se*.91,1.35,-.143,.136,.066,.012,0,-se*.16);let ue=u?.931:.847,pe=u?1.32:1.17,_e=q.map(G=>G[4]).map(([G,ne,K])=>{let we=Math.abs(K)<.793?ue:.635;return[[G,ne,K],te(we,ne-.06,K),te(we,.675,K),te(we-.054,.548,K)]});H(d,w,_e,se<0,3);for(let G of[-1,1]){let ne=[],K=[],we=[],be=u?1.62:1.45;for(let Te=0;Te<=26;Te++){let j=be*(2*Te/26-1),ee=C*G+(.647+Math.max(0,1.327-C)*Math.max(0,G*I(j)))*I(j),he=.62+.657*E(j),ze=1.116+.046*E(j),Oe=.642+.179*E(j),Ue=.702+(u?.706:.604)*E(j);ne.push([te(Oe-.043,Ue-.046,ee),te(Oe+.015,Ue,ee),te(.946,he+.055,ee),te(ze-.027,he+.007,ee),te(ze,he-.024,ee)]),K.push([te(ze,he-.023,ee),te(ze-.007,he-.06,ee),te(ze-.066,he-.065,ee),te(.694,he-.088,ee)]),we.push(te(ze,he-.024,ee))}if(X(d,p?G<0?w:m:u?w:2106408,ne,se<0),p&&G<0){let Te=ne.slice(1,12).map((j,ee)=>{let he=U(j[3],j[4],.11),ze=U(j[2],j[3],.43+ee*.048);return[he,ze].map(([Oe,Ue,L])=>[Oe+.005*se,Ue+.006,L-.005])});X(b,m,Te,se<0)}X(d,T,K,se<0),O(g,_,.011,...we);for(let Te=3;Te<25;Te+=5){let[j,ee,he]=we[Te];x.bar(S,.009,[j-.01*se,ee,he],[j+.005*se,ee,he],6)}}let Ce=(G,ne,K=0)=>[ue+K+.025*(ne-.646),ne,G];re(d,w,Ce(-.764,.645),Ce(.763,.645),Ce(.763,pe),Ce(-.764,pe));let Pe=(G,ne,K,we,be,Te)=>{re(b,G,Ce(ne,K,.006),Ce(ne+Te,K,.006),Ce(we+Te,be,.006),Ce(we,be,.006))};if(u){for(let G=0;G<3;G++){let ne=-.353+.088*G;Pe(G===2?v:m,ne,.686,ne+.192,1.244,.057),Pe(G===0?v:m,ne+.539,.774,ne+.67,1.112,.054)}re(b,m,Ce(-.255,.757,.009),Ce(.217,.907,.009),Ce(.245,1.007,.009),Ce(-.214,.866,.009)),re(b,v,Ce(.218,1.013,.009),Ce(.742,1.187,.009),Ce(.742,1.234,.009),Ce(.216,1.068,.009)),ge(g,T,.013,Ce(-.524,1.304,.015),Ce(-.476,.671,.015),Ce(.614,.671,.015),Ce(.567,1.323,.015))}else if(p){re(b,m,Ce(-.71,.658,.01),Ce(.72,.658,.01),Ce(.72,.974,.01),Ce(-.71,.775,.01)),Pe(m,.301,.793,.609,1.169,.149),Pe(6471423,.236,.819,.526,1.169,.022),ge(g,T,.007,Ce(.59,1.17,.013),Ce(.58,.676,.013),Ce(-.517,.676,.013),Ce(-.52,1.163,.013));for(let G=0;G<2;G++){let ne=(we,be)=>Ce(-.23-se*(we+(G-.5)*.169+.024*be),1.003+be*.106,.018),K=(we,be)=>[[-we,-be*.67],[-we,be*.67],[-we*.53,be],[we*.53,be],[we,be*.67],[we,-be*.67],[we*.53,-be],[-we*.53,-be],[-we,-be*.67]].map(([Te,j])=>ne(Te,G?.395+.606*j:j));X(b,T,[K(.071,1),K(.04,G?.55:.734)].map(we=>we.map(be=>te(...be)))),G&&re(b,T,ne(.035,.171),ne(.071,.171),ne(.017,-1),ne(-.022,-1))}g.box(T,se*.486,1.715,.176,.044,.121,.16),re(b,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),re(b,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Pe(m,-.394,.659,-.067,1.172,.198),Pe(v,-.172,.659,.155,1.172,.039);for(let G=0;G<4;G++)Pe(T,-.702+G*.056,.73,-.643+G*.056,1.071,.036);ge(g,T,.01,Ce(.616,1.2,.014),Ce(.615,.67,.014),Ce(-.504,.67,.014))}g.box(_,se*(ue+.018),pe-.063,.47,.026,.034,.153),ge(g,_,.049,[ue,.58,-.708],[ue,.58,.707]),ge(x,S,.014,[ue+.04,.574,-.695],[ue+.04,.574,.695]);let Ie=Y-.047,Ze=u?1.102:1.056,je=u?.626:.884,z=u?.178:.135,ie=(u?[[.042,Ze-.055],[.124,Ze],[.323,Ze-.013],[.388,Ze-.096],[.319,je+.054],[.226,je],[.078,je+.036]]:[[.028,Ze-.023],[.088,Ze],[.281,Ze-.014],[.294,Ze-.06],[.266,je+.016],[.106,je],[.031,je+.037]]).map(([G,ne])=>te(G,ne,Ie));ie.push(ie[0]),X(d,T,[ie,ie.map(()=>te(z,(Ze+je)/2,Ie-.002))]),O(p?b:x,p?m:u?A:S,u||p?.02:.011,...ie);for(let G=0;G<7;G++){let ne=.07+G*(u?.041:.032);ge(g,u?_:A,.007,[ne,je+.036,Ie-.006],[ne,Ze-.025,Ie-.006])}if(u){ge(h,12124159,.016,[.433,1.092,Ie],[.78,1.122,Y-.017],[.88,1.165,-1.886]),ge(h,m,.008,[.462,1.063,Ie],[.781,1.09,Y-.017]),ge(g,_,.027,[.39,.668,Ie],[.725,.737,Ie],[.864,1.044,-1.928]);for(let G=0;G<3;G++)ge(g,A,.013,[.473,.766+G*.052,Ie],[.689,.824+G*.052,Ie])}else if(p){re(b,T,[.313,.917,Ie-.012],[.715,.924,Ie+.006],[.796,1.084,Ie+.052],[.34,1.047,Ie-.01]),g.box(T,se*.529,.985,Ie,.378,.118,.036);for(let K of[.428,.588])x.bar(A,.043,te(K,.997,Ie-.022),te(K,.997,Ie-.027),20),g.bar(M,.032,te(K,.997,Ie-.028),te(K,.997,Ie-.031),16),h.bar(16773066,.012,te(K,.997,Ie-.032),te(K,.997,Ie-.033),12);for(let K of[.354,.515])ge(h,16755466,.014,[K,1.005,Ie-.036],[K+.04,.956,Ie-.036],[K+.112,.961,Ie-.036],[K+.166,1.024,Ie-.036]);ge(h,16759066,.009,[.34,1.017,Ie-.036],[.569,1.027,Ie-.036],[.732,1.041,Ie-.036]);let G=[[0,Ie-.056,.83,.584],[.46,Ie-.053,.849,.584],[.74,Ie-.029,.884,.598],[.87,Ie+.008,.922,.605],[1.013,Ie+.061,.979,.639],[1.12,Ie+.134,1.015,.703]],ne=G.map(([K,we,be,Te])=>[te(K,be+.023,we+.084),te(K,be,we),te(K,be-.057,we-.016),te(K,be-.079,we+.014)]);H(d,w,ne,se<0),H(d,w,G.slice(3).map(([K,we,be,Te])=>[te(K,be-.05,we-.006),te(K,Te+.041,we-.008),te(K,Te,we-.025)]),se<0),H(g,T,G.map(([K,we,be,Te])=>[te(K,Te+.035,we+.074),te(K,Te+.031,we-.056),te(K,Te,we-.055),te(K,Te,we+.13)]),se<0),re(b,T,[.514,.6,Ie-.021],[.873,.628,Ie+.001],[.867,.865,Ie+.015],[.548,.796,Ie-.02]);for(let K=0;K<8;K++)g.box(_,se*(.589+.027*K),.713,Ie-.022,.01,.15,.012);ge(b,m,.017,[0,1.085,Y-.012],[.29,1.084,Y-.012],[.714,1.102,Y+.028],[.88,1.149,Y+.147]);for(let K of[.278,.578])x.bar(S,.017,te(K,1.161,-1.811),te(K,1.177,-1.811),14);d.box(w,se*.516,.701,Y-.057,.058,.23,.099,0,0,se*.126),d.box(w,se*.851,.718,Y-.057,.065,.246,.108,0,-se*.22,-se*.09),g.box(T,se*.245,.712,Y-.051,.489,.166,.02);for(let K=0;K<4;K++)g.box(A,se*.249,.65+.033*K,Y-.067,.391,.01,.014);ge(b,m,.024,[.713,.868,Ie-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{H(d,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([G,ne])=>{let K=Y+.317-ne;return[te(G,.903,K+.031),te(G,.88,K),te(G,.853,K+.01),te(G,.848,K+.067)]}),se<0),g.box(T,se*.525,.985,Y-.036,.395,.157,.073);for(let G of[.444,.596])g.bar(A,.067,te(G,.989,Ie),te(G,.989,Ie-.034),18),h.put(new Dt(.048,.008,5,22),16773070,se*G,.989,Ie-.037),h.bar(16774374,.022,te(G,.989,Ie-.034),te(G,.989,Ie-.039),12);h.box(16756524,se*.697,.984,Ie-.027,.025,.082,.014),ge(g,_,.024,[.133,.675,Ie],[.733,.7,Ie]);for(let G=0;G<3;G++)ge(g,A,.008,[.13,.75+G*.036,Ie],[.666,.75+G*.036,Ie])}if(p||ge(x,S,.023,[.498,.533,Y+.386],[.599,.634,Y-.044],[.764,.684,Y-.038]),u){g.box(T,se*.558,.704,2.006,.228,.109,.065);for(let G of[.684,.715])ge(x,S,.006,[.47,G,2.041],[.646,G,2.041]);h.box(11726591,se*.558,.739,2.041,.17,.008,.007)}else if(p)for(let G of[.487,.629])g.bar(T,.069,te(G,.714,1.858),te(G,.714,2.016),24),x.bar(S,.065,te(G,.714,2.015),te(G,.714,2.035),24),g.bar(T,.052,te(G,.714,2.035),te(G,.714,2.041),24);else ge(g,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),ge(x,S,.088,[.558,.714,1.931],[.558,.714,2.035]),ge(g,T,.07,[.558,.714,2.03],[.558,.714,2.041]);g.put(new Dt(.052,.014,6,14),16007439,se*.331,.55,1.974);for(let G of[.074,.224,.369])g.box(_,G*se,.528,1.819,.027,.133,.342,-.15);if(u){let G=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];ge(g,_,.066,...G),ge(h,16720392,.019,...G.map(([ne,K,we])=>[ne,K,we+.065])),ge(h,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let ne=0;ne<5;ne++)ge(g,A,.015,[.084,.792+ne*.063,2.014],[.603,.815+ne*.063,2.014]);ge(x,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),ge(g,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(p)g.box(T,se*.566,1.081,1.93,.468,.159,.037),re(b,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),ge(h,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),ge(h,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),ge(h,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),ge(d,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),ge(h,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),g.box(_,se*.422,1.707,.107,.052,.112,.094);else if(g.bar(T,.121,te(.63,1.075,1.83),te(.63,1.075,1.934),24),h.put(new Dt(.088,.019,6,24),16718089,se*.63,1.075,1.943),h.box(16760183,se*.63,1.074,1.947,.104,.017,.013),!f){for(let ne=0;ne<4;ne++)g.box(A,se*.214,.809+.046*ne,1.924,.419,.012,.021);ge(d,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(ge(g,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),g.box(_,se*.913,1.554,1.881,.032,.145,.21,-.095),ge(g,A,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){ge(g,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),ge(g,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let ne of[.189,.784])ge(g,A,.031,[.467,1.659,ne],[.467,1.795,ne]);for(let ne of[1.79,1.931])ge(g,_,.02,[.642,ne,.061],[.642,ne,.944]);for(let ne of[.061,.33,.65,.944])ge(g,_,.017,[.642,1.794,ne],[.642,1.932,ne]);g.box(6119492,.295*se,1.977,.521,.542,.342,.664),g.box(3159597,.295*se,2.086,.521,.558,.035,.688);for(let ne of[.103,.263,.423])g.box(_,ne*se,1.972,.521,.04,.367,.682);for(let ne of[.241,.74])g.box(_,.298*se,1.974,ne,.555,.37,.038);for(let ne of[.324,.63])g.box(S,.581*se,2.078,ne,.017,.074,.051)}}}if(p){g.box(T,0,1.79,.108,1.198,.114,.139);for(let se=-6;se<=6;se++)x.bar(S,.042,[se*.086,1.79,.03],[se*.086,1.79,.041],10),h.bar(14809087,.033,[se*.086,1.79,.021],[se*.086,1.79,.031],10);g.box(_,0,1.256,-.86,.667,.095,.611,.127),g.box(T,0,1.308,-1.168,.59,.065,.022),d.box(m,0,1.007,1.908,.683,.267,.058),g.box(T,0,.995,1.956,.598,.164,.034);for(let se=-1;se<=1;se++)x.box(A,0,.995+se*.041,1.978,.559,.009,.009)}if(u||(g.box(_,0,1.564,1.886,1.821,.045,.202,-.1),d.box(p?m:w,0,1.568,1.98,1.808,.042,.027),h.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let se=l(3355444,!1,1,0);se.rotation.y=-R/2,se.position.set(0,1.004,2.028),c.add(se);for(let te of[1.79,1.931])for(let ge of[.061,.944])g.bar(_,.019,[-.649,te,ge],[.649,te,ge]);g.box(_,0,1.853,.027,1.236,.098,.059);for(let te=-10;te<=10;te++)h.box(16772286,te*.054,1.858,-.004,.041,.053,.014)}for(let[se,te]of[[g,n],[d,r],[x,t],[y,a],[h,o],[b,r]]){let ge=se.finish(te);ge.castShadow=te!==o,ge.receiveShadow=te!==o,p&&(ge.scale.y=.927),c.add(ge)}return c}var{sin:Ns,cos:Gu,PI:e1,min:rS,max:cr}=Math,Hu=V,t_=new Hu(0,1,0);function n_(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(t_,n.normalize())}var t1=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function n1(i,e,t){let n=new Hu,r=new Hu,s=new Hu,o=0,a=0,l=0,c=0,u=0,f=0,p,d=0,x=0,y=0;return(g,h)=>{if(!h&&p!==void 0)return;let b=t1[g.suspension]||t1[0],w=p===void 0||g.s<p-4||g.s>p+22;w&&(o=a=l=c=u=f=y=0,d=g.v,x=g.vy);let m=Be(h,0,.075),v=Ns(g.yaw),_=Gu(g.yaw),A=Ns(g.pitch),T=Gu(g.pitch),S=Ns(g.roll),M=Gu(g.roll),C=Be((g.v-d)/Math.max(.001,m),-29,23),I=Be((g.vy-x)/cr(.001,m),-10,24);d=g.v,x=g.vy,p=g.s;let E=M*_-S*A*v,R=-S*A*_-M*v,U=S*T,O=-S*_-M*A*v,X=-M*A*_+S*v,H=M*T,me=0,Y=0,ce=0;for(let fe of e){let P=fe.d*.931,ue=fe.z;fe.baseX=g.x-ue*T*v,fe.baseS=g.s-ue*T*_;let pe=fe.baseX+P*E+t*O,Re=fe.baseS+P*R+t*X,_e=(Le(pe+.22,Re)-Le(pe-.22,Re))/.44,Ce=(Le(pe,Re+.22)-Le(pe,Re-.22))/.44;fe.radiusY=t/Math.sqrt(1+_e*_e+Ce*Ce),fe.baseX+=_e*fe.radiusY,fe.baseS+=Ce*fe.radiusY;let Pe=Le(pe+_e*fe.radiusY,Re+Ce*fe.radiusY);fe.axisY=cr(.55,H-_e*O-Ce*X),fe.axisX=U-_e*E-Ce*R,fe.ground=(Pe-g.y+fe.radiusY+ue*A-P*U-t*H)/fe.axisY,fe.bump=ue<0?b.front:b.rear,fe.contact??={x:0,s:0,y:0,gap:0,load:0};let Ie=Be(g.v/14,0,1)*(.019*Ns(Re*.438+pe*.63)+.012*Ns(Re*.882-pe*1.27)),Ze=fe.ground+Ie;ue<0?me+=Ze*.5:Y+=Ze*.5,ce+=Ze*fe.d*.25}let se=Be(1-g.air*9,0,1),ge=Be((me-Y)*.32,-.155,.155)*se+C*.00164*se,re=Be(ce*.8+g.steer*Be(g.v*.003,0,.103),-.16,.16)*se,q=Be((me+Y)*.47-I*.00275,-.071,.105)*se;!w&&g.land>y+.06&&(a-=g.land*(5.25+7*b.ride),c+=Be(me-Y,-.3,.3)*g.land*3),y=g.land;let k=Math.max(1,Math.ceil(m*180)),oe=m/k;for(let fe=0;fe<k;fe++)a+=((q-o)*b.rate-a*b.damping)*oe,o+=a*oe,c+=((ge-l)*205-c*(14+b.damping*.42))*oe,l+=c*oe,f+=((re-u)*146-f*(10+b.damping*.39))*oe,u+=f*oe;let de=-.3,Se=-.3;for(let fe of e){fe.bias=fe.d*.93*Ns(u)*Gu(l)-fe.z*Ns(l);let P=fe.ground-fe.bias-fe.bump;fe.z<0?de=cr(de,P):Se=cr(Se,P)}let Me=cr(de,Se);if(o<Me&&(o=Math.min(.33,Me),a<0)){let fe=Be((Se-de)/.14,-1,1);c+=a*fe*.56/Math.abs(e[0].z),a*=.62*Math.abs(fe)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let fe of e){let{w:P,d:ue,z:pe,lower:Re,upper:_e,spring:Ce,sleeve:Pe,blade:Ie}=fe,Ze=o+fe.bias,je=Be(fe.ground-Ze,-b.drop,fe.bump)-b.ride,z=Math.sqrt(cr(.18,.682**2+.068**2-(je-.068)**2)),D=ue*(z-.682)*fe.axisX/fe.axisY,ie=Be(fe.ground-Ze-D,-b.drop,fe.bump);w&&(fe.stroke=ie,fe.rate=0,fe.spin=0);let G=fe.stroke;for(let Oe=0;Oe<k;Oe++)if(fe.rate+=((-b.drop-fe.stroke)*404-fe.rate*b.shock)*oe,fe.stroke+=oe*fe.rate,fe.stroke<=ie){fe.stroke=ie,fe.rate=Be((ie-G)/cr(.001,m),-3,0);break}let ne=fe.stroke-b.ride,K=ue*(.931+Math.sqrt(cr(.18,.682**2+.068**2-(ne-.068)**2))-.682),we=t+Ze+fe.stroke,be=fe.contact;be.x=fe.baseX+K*E+we*O,be.s=fe.baseS+K*R+we*X,be.y=Le(be.x,be.s),be.gap=cr(0,g.y+K*U+we*H-pe*A-fe.radiusY-be.y);let Te=(fe.stroke-G)/cr(.001,m),j=1+fe.stroke*2.6+Te*.124;be.load=Be(j,.03,2.15)*Be(1-be.gap/.018,0,1),fe.spin=(fe.spin-ue*g.v*m/t)%(2*e1),P.position.set(K,we,pe),P.rotation.set(fe.spin,(ue<0?e1:0)+(pe<0?-g.steer*.37:0),ue*ne*.196,"ZYX");let ee=(Oe,Ue,L,F,B,J,$,Z=!1)=>{n.set(ue*Ue,L,F).applyMatrix4(i.matrix),r.set(K-ue*B,we+J,pe+$),n_(Oe,n,r,s,Z)};ee(Re,.159,.462,pe,.09,-.054,0),ee(_e,.291,.646,pe,.128,.083,0),Ie&&ee(Ie,.555,.497,.417,.119,-.066,.048);let he=pe<0?-1:1,ze=pe<0?1.043:1.167;ee(Ce,.596,ze,pe+he*.136,.194,-.036,he*.114),ee(Pe,.596,ze,pe+he*.136,.194,-.036,he*.114,!0)}}}function ea(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new ct,c=0;for(let u=0;u<i.length;++u){let f=i[u],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let x=0;x<d.count;++x)f.push(d.getX(x)+u);u+=i[p].attributes.position.count}l.setIndex(f)}for(let u in s){let f=i1(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][p]);let x=i1(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function i1(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new ut(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let p=0,d=u.count;p<d;p++)for(let x=0;x<t;x++){let y=u.getComponent(p,x);a.setComponent(p+f,x,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var dt=2106155,Ht=1053979,pl=10266030,es=16774607,ts=V,ml=new pt({vertexColors:!0,roughness:.58,metalness:.13}),Wu=new Tt({vertexColors:!0});function zt(){let i=[];function e(s,o,a,l,c,u=0,f=0,p=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(p),s.translate(a,l,c);let d=new Ye(o),x=new Float32Array(s.attributes.position.count*3);for(let y=0;y<x.length;y+=3)d.toArray(x,y);s.setAttribute("color",new ut(x,3)),i.push(s)}function t(s,o,a,l,c,u,f,...p){e(new an(c,u,f),s,o,a,l,...p)}function n(s,o,a,l,c=7,u=o){let f=new ts(...l).sub(new ts(...a));e(new sr(u,o,f.length(),c),s,...a.map((p,d)=>(p+l[d])/2),new Qt().setFromUnitVectors(new ts(0,1,0),f.normalize()))}function r(s=ml){let o=new nt(ea(i),s);return o.castShadow=s===ml,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Jh=new Map,Kh=new Map,o1=["07","21","46","13","88"],ur=new pt({vertexColors:!0,metalness:.72,roughness:.243}),a1=new pt({vertexColors:!0,side:Ct,roughness:.208,metalness:.28}),td=new pt({vertexColors:!0,roughness:.94});var yn=2369322,Qe=4933961,na=1184535,Wt=12105391,{PI:_t,sin:Xt,cos:An}=Math,ta={value:null};function i_(i){if(ta.value&&(!i||ta.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Xu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=nr,n.colorSpace=Yi,ta.value?.dispose(),ta.value=n}function ia(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}ur.onBeforeCompile=i=>ia(i,".95");function xl(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=ta,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===a1||i===ur||i===ml)&&ia(n,(i===ml?".39":i===ur?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var nd=xl(ml,.76),l1=xl(ur,.58),c1=xl(a1,.69),r_=xl(ur,.93),gl=xl(new pt({vertexColors:!0,side:Ct,metalness:.83,roughness:.187}),.24),s_=gl.onBeforeCompile;gl.onBeforeCompile=i=>{s_(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var ed=new pt({vertexColors:!0,metalness:.21,roughness:.24});ed.onBeforeCompile=i=>{ia(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function Bs(i,e,t){let n=e.finish(t);return n.castShadow=t!==Wu,i.add(n),n}function yt(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new ct;r.setAttribute("position",new tt(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Xu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new wn(n);return r.colorSpace=Pt,r.anisotropy=4,r}function r1(i,e,t,n,r,s,o,a=0,l=0){let c=new nt(new Vt(s,o),new pt({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>ia(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function o_(i,e){let t="#"+e.toString(16).padStart(6,"0");return Xu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,p,d,x,y,g=y)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,p),n.lineTo(f+d,p-x),n.lineTo(f+d+g,p-x),n.lineTo(f+y,p),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(o1[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(hs[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*_t),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*_t),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,p=a()*s;n.beginPath(),n.moveTo(f,p),n.lineTo(f+a()**4*133,p-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var $h,u1=td.clone();u1.onBeforeCompile=i=>{$h||($h=Xu(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(_t)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(_t/36)})),i.uniforms.tireArtwork={value:$h},i.uniforms.raidWearMap=ta,i.vertexShader=`varying vec3 vTire;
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
 `)};function a_(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(y,g)=>i.put(new Wi(g.map(([h,b])=>new Ge(b,h)),o),y,0,0,0,0,0,-_t/2),f=(y,g,h,b,w=0,m=0,v=8)=>{let _=m*An(w),A=m*Xt(w);i.bar(y,g,[h,_,A],[b,_,A],v)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let p=e?5:t?12:8,d=e?12302512:t?11118498:1579292,x=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let y=0;y<p;y++){let g=y*_t*2/p,h=An(g),b=Xt(g),w=(m,v,_)=>[v,m*h-_*b,m*b+_*h];for(let m=1;m<x.length;m++){let[v,_,A]=x[m-1],[T,S,M]=x[m];if(yt(i,d,w(v,_,-A),w(T,S,-M),w(T,S,M),w(v,_,A)),!!n)for(let C of[-1,1]){let I=[w(v,_,A*C),w(T,S,M*C),w(T,S-.008,(M+.006)*C),w(v,_-.008,(A+.006)*C)],E=[I[3],I[2],w(T,S-.039,M*C),w(v,_-.039,A*C)];yt(i,e?a:t?13420997:l,...C>0?I:I.reverse()),yt(i,l,...C>0?E:E.reverse())}}n&&e&&yt(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(f(d,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let y=e?5:6;for(let g=0;g<y;g++){let h=(g+.5)*2*_t/y;f(c,.012,.108,.128,h,.053,8),f(a,.008,.128,.139,h,.053,6)}for(let g=0;g<24;g++){let h=g*_t/12;f(c,.005,.061,.062,h,s*.785,6)}}if(!e)for(let y=0;y<(n?24:12);y++){let g=y*2*_t/(n?24:12);f(l,.008,.151,.156,g,.19,6),n&&f(a,.0055,.156,.161,g,.19,6)}}function id(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Jh.has(o))return Jh.get(o).clone();let a=new bt,l=zt(),c=zt(),u=zt(),f=r?.244:.196,p=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new Wi(p.map(v=>new Ge(...v)),e?48:24),2697001,0,0,0,0,0,-_t/2);let d=(v,_,A)=>{let T=[],S=v.length;for(let E of[0,1])for(let[R,U]of v){let O=E?.87:1.04;R=_+(R-_)*O,U=A+(U-A)*O;let X=.448-.86*Math.max(0,Math.abs(R)-.027)**2-5*Math.max(0,R-.109)**2-.041*(1-E);T.push(R,X*An(U/.44),X*Xt(U/.44))}let M=new ct,C=[];for(let E=0;E<S;E++){let R=(E+1)%S;C.push(E,R,S+R,E,S+R,S+E),E>1&&C.push(S,S+E-1,S+E)}M.setAttribute("position",new tt(T,3)),M.setIndex(C);let I=M.toNonIndexed();return I.computeVertexNormals(),I},x=d(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),y=d(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),g=d([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),h=r?e?32:23:t===1?e?28:20:e?30:21;for(let v=0;v<h;v++){let _=v*2*_t/h;for(let A of[-1,1]){let T=_+(A===1?0:_t/h),S=(M,C,I)=>{let E=new Qt().setFromEuler(new Sn(I,A<0?_t:0,0));u.put(M.clone(),C,0,0,0,E)};S(x,v%4===1?5260859:4340791,T),S(y,4209462,T+.058*A),e&&!(v%2)&&S(g,3617325,T-.035*A),(e||!(v%3))&&u.box(3552047,.153*A,.362*An(T),.362*Xt(T),.018,t===1?.092:.068,t===1?.046:.032,T)}}if(t)a_(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new Dt(.161,.009,6,36),1578777,.122,0,0,0,_t/2),c.put(new Dt(.183,.013,6,36),3486258,.138,0,0,0,_t/2),c.put(new Dt(.202,.006,6,44),Wt,.152,0,0,0,_t/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(na,.094,[.096,0,0],[.125,0,0],16),c.bar(Wt,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let _=v*_t/5;if(c.box(4472376,.124,.13*An(_),.13*Xt(_),.043,.134,.033,_),!!e){c.box(10062969,.147,.12*An(_),.12*Xt(_),.007,.111,.009,_),c.bar(na,.01,[.097,.121*An(_+.29),.121*Xt(_+.29)],[.102,.121*An(_+.29),.121*Xt(_+.29)],7);for(let A of[0,.5]){let T=_+A*_t/5;c.bar(14931911,.007,[.151,.196*An(T),.196*Xt(T)],[.164,.196*An(T),.196*Xt(T)],5)}}}if(c.put(new Dt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,_t/2),e){l.put(new Dt(.26,.006,4,36),6641740,.149,0,0,0,_t/2),l.put(new Dt(.32,.005,4,36),5984840,.155,0,0,0,_t/2);for(let v=0;v<6;v++){let _=v*_t/3;c.bar(14538185,.011,[.126,.071*An(_),.071*Xt(_)],[.151,.071*An(_),.071*Xt(_)],6)}}}let b=Bs(a,l,u1),w=u.finish(td),m=b.geometry;return b.geometry=ea([m,w.geometry]),m.dispose(),w.geometry.dispose(),Bs(a,c,ur),Jh.set(o,a),a.clone()}function s1(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[x,y,g,h,b,w]of u){let m=(M,C)=>[M*r,C,x],v=l?(x-.574)/1.153:-x-.753,_=(M,C)=>m(h+(y-h)*M,b+(g-b)*M+C),A=.27+.32*v,T=.11-.083*v,S=[m(h,b),_(A-T,.023),_(A,.028),_(A+.036,.033),_(.721,.033),m(y-.044,g+.008),m(y-.016,g-.006),m(y+.002,g-.033),m(y+.006,w+.036),m(y+.003,w),m(y-.036,w-.012),m(h-.015,w-.014)];if(f){let M=[s,dt,o===2?Qe:16378313,s,s,s,s,yn,Ht,dt,Ht,dt];for(let C=0;C<S.length;C++){let I=(C+1)%S.length;yt(i,M[C],f[C],S[C],S[I],f[I])}e.bar(Qe,.011,f[9],S[9],6),e.bar(o===2?Wt:16444624,.005,f[7],S[7],5),(l||v<.87)&&e.bar(Qe,.007,f[4],S[4],6)}else yt(i,yn,...S);if(e.bar(Wt,.01,m(y-.006,w+.032),m(y+.012,w+.032),6),v>.16&&v<.94){let[M,C,I]=S[4];e.bar(na,.016,[M,C-.004,I],[M,C+.003,I],9),e.bar(Wt,.009,[M,C+.002,I],[M,C+.009,I],6)}f=S}if(yt(i,s,...f),!l){yt(i,Ht,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let p=1.754;yt(i,dt,[r*.462,1.209,p],[r*.77,1.253,p],[r*.961,1.231,p],[r*.922,1.092,p],[r*.682,1.029,p],[r*.46,1.107,p]),t.box(Ht,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(x,y,g,h,b=.014,w=16720138)=>n.bar(w,b,[x*r,y,p+.01],[g*r,h,p+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)d(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)n.box(16756096,r*(.566+.038*x),1.171+.00355*x,p+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar(Qe,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(Qe,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function f1(i){if(Kh.has(i))return Kh.get(i).clone();let e=new bt,t=zt(),n=zt(),r=zt(),s=zt(),o=i===2?15857147:hs[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,p=a?.774:.752,d=o_(i,o);t.box(Ht,0,.56,-.127,1.13,.25,2.64),t.box(Qe,0,.424,-.12,.94,.04,2.74),t.box(yn,0,.823,.14,1.39,.446,1.53),t.box(dt,0,.965,-.713,1.32,.22,.39),t.box(na,0,.837,.985,.891,.498,.83),t.bar(Qe,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(Qe,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(Qe,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(Qe,0,.579,1.447,.53,.367,.43),t.box(na,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let v=m*p,_=m*c;s1(r,n,t,s,m,o,i,a,!1),i!==2&&s1(r,n,t,s,m,o,i,a,!0),yt(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),n.bar(Wt,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let E=0;E<3;E++){let R=m*(.056+.112*E);n.bar(Qe,.014,[R,.597,-1.85],[R,.59,-1.871],6),n.bar(pl,.01,[R,.59,-1.87],[R,.582,-1.879],6),t.bar(Ht,.02,[R,.568,-1.785],[R,.506,-1.642],7)}for(let E=0;E<7;E++)n.box(7829881,m*(.021+E*.045),.798,-1.794,.008,.226,.008);yt(r,Qe,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),yt(r,yn,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),yt(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let E=0;E<3;E++){let R=m*(.047+E*.081);n.bar(Ht,.024,[R,.541,1.811],[R,.548,1.832],8),n.bar(14538690,.012,[R,.541,1.832],[R,.545,1.838],6)}n.bar(Qe,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),n.bar(Qe,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),t.box(na,m*.217,.601,1.85,.089,.097,.072),n.bar(Wt,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),t.put(new Dt(.054,.013,6,16),i===2?15832074:14233612,m*.219,.551,1.892,.111);for(let E=0;E<3;E++)t.box(Ht,.111*m,.677+.021*E,1.809,.195,.012,.023);n.bar(Qe,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let E of[-.737,.737])n.bar(Qe,.031,[.802*m,.503,E],[.613*m,.527,E*1.103],8);t.bar(dt,.045,[v*.77,.52,-.882],[v,.53,.869]),t.bar(3618362,.036,[v,.537,-.96],[v,.538,.83]),t.bar(dt,.035,[v,1.09,-.957],[_,l,u]),t.bar(dt,.033,[_,l,u],[_,l,f]),t.bar(dt,.035,[_,l,f],[v,.78,.76]),t.bar(dt,.032,[_,l,f],[v*.84,1.11,1.415]),t.bar(dt,.026,[_,l,f],[-_,1.017,.582]),t.bar(dt,.021,[v,1.017,-.76],[v,1.15,.602]),t.bar(dt,.024,[v*.82,1.196,.66],[v*.68,1.13,1.542]),yt(r,o,[v,.583,-.711],[v,.58,.572],[v,1.204,.735],[v,1.051,-.843]),yt(r,2763564,[v,.58,-.72],[v,.58,.592],[v*.71,.43,.73],[v*.71,.43,-.53]),yt(r,dt,[v,1.06,-.83],[v,1.211,.742],[v*.82,1.113,.642],[v*.82,1.025,-.794]),yt(r,yn,[v,.59,.56],[v,1.206,.742],[v*.79,1.049,1.47]),r1(e,d,v+m*.004,.876,-.029,1.129,.469,m*_t/2);for(let E=0;E<4;E++)n.bar(pl,.012,[v,.623,E*.335-.58],[v+m*.018,.623,E*.335-.58],6);let A=(E,R)=>{let U=c+(p-c)*R,O=u+(f-u)*E;return[U*m,l-.006-(l-1.071-E*.123)*R,O+(E*.732+(1-E)*-.915-O)*R]};for(let E=1;E<8;E++)t.bar(2500136,.01,A(E/8,0),A(E/8,1),5);for(let E=1;E<5;E++)t.bar(2434087,.011,A(0,E/5),A(1,E/5),5);t.bar(dt,.025,[v,1.204,.713],[v*.896,l-.018,f]),t.bar(dt,.032,[v,1.07,-.92],[v,1.084,-.756]),t.bar(dt,.023,[v*.862,.869,1.152],[v,1.193,.591]),yt(r,yn,[v,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let E=0;E<4;E++)n.bar(Qe,.015,[m*(.776+E*.006),.919+E*.065,.638],[m*(.812+E*.021),.983+E*.065,.841],5);let T=a?.882:1.002;yt(r,o,[0,1.113,-.894],[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[0,T,-1.79]),yt(r,o,[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[.594*m,T+.055,-1.709],[.595*m,1.17,-.911]),yt(r,dt,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,T+.033,-1.71],[0,T+.022,-1.8]),yt(r,dt,[v*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[v*.91,T-.121,-1.741]),t.bar(dt,.023,[0,1.103,-.909],[v,1.132,-.9]),yt(r,yn,[v*.845,1.152,-.898],[m,1.135,-1.084],[v,.599,-.691],[v,1.05,-.84]),yt(r,yn,[v*.92,T+.036,-1.72],[m*.36,T,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let S=(E,R)=>[E*m,T+R,-1.855+.095*E];yt(r,Ht,S(.368,-.046),S(.81,.069),S(.761,-.038),S(.484,-.154)),n.bar(Qe,.015,S(.368,-.046),S(.81,.069),7),t.box(Ht,.591*m,T-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),n.bar(Qe,.018,[.396*m,T-.139,-1.825],[.793*m,T-.037,-1.786],9);for(let E=0;E<3;E++){let R=.555+E*.084;t.bar(6314326,.03,[m*R,T-.073+E*.022,-1.764],[m*R,T-.073+E*.022,-1.803+.009*E],10),s.bar(16774874,.019,[m*R,T-.072+E*.022,-1.803+.009*E],[m*R,T-.072+E*.022,-1.812+.009*E],9)}let M=Math.atan((1.113-T)/.896),C=(E,R,U)=>[m*E,1.112-(1.113-T)*R+U,-.896-.894*R];t.bar(Qe,.014,C(.572,.03,.042),C(.591,.936,.037),7);for(let E of[.13,.802])n.bar(Wt,.028,C(.498,E,.027),C(.498,E,.037),12),t.bar(Ht,.017,C(.498,E,.036),C(.498,E,.042),10);t.box(dt,...C(.372,.456,.025),.184,.029,.319,-M);for(let E=0;E<5;E++)n.box(Qe,...C(.372,.323+.066*E,.048),.16,.012,.041,-M-.358);if(s.bar(es,.011,S(.41,-.05),S(.758,.04),7),s.bar(es,.009,S(.759,.04),S(.724,-.027),7),s.bar(es,.009,S(.424,-.056),S(.489,-.124),7),yt(r,dt,C(.537,.1,.057),C(.554,.83,.055),C(.272,.96,.045)),yt(r,es,C(.497,.742,.057),C(.527,.794,.058),C(.281,.96,.047)),t.bar(Qe,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?es:Qe,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),n.bar(i===2?es:Qe,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new Dt(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),i===1)for(let E=0;E<5;E++){let R=.425+.077*E;n.bar(Qe,.014,[m*R,T-.186+.027*E,-1.846],[m*(R+.05),T+.012+.026*E,-1.838],5)}i===3&&(yt(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,T+.049,-1.71],[m*.033,T+.034,-1.791]),n.bar(Wt,.04,[v*1.11,.571,-.705],[v*1.11,.55,.753],8)),t.bar(Ht,.021,[0,1.148,-.913],[p*m,1.148,-.913]),n.bar(Qe,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),t.bar(Ht,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),t.bar(dt,.017,[v,1.22,-.638],[v*1.22,1.29,-.71]),t.box(Ht,v*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),n.box(pl,v*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),t.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),t.box(dt,.365*m,1.131,.047,.42,.423,.311),t.put(new pn(.166,16,12),m>0?Qe:yn,.345*m,1.407,.031),t.put(new pn(.168,16,3,0,_t*2,.89,.184),o,.345*m,1.407,.031),n.put(new pn(.169,16,3,0,_t*2,1.87,.087),Wt,.345*m,1.407,.031),t.box(yn,.345*m,1.329,-.088,.179,.067,.114,.14),n.put(new pn(.17,16,5,-.16,_t+.32,1.12,.67),2699835,.345*m,1.407,.031,0,_t,0);for(let E of[-1,1])t.bar(E===1?o:yn,.048,[m*.347+E*.16,1.274,.017],[m*.347+E*.137,1.141,-.382]);let I=new pi([new ts(m*.321,.773,1.633),new ts(m*.539,.811,1.691),new ts(m*.62,1.16,1.412),new ts(m*.568,1.321,1.104)]);t.put(new Kr(I,14,.017,5,!1),2632493,0,0,0);for(let E=0;E<3;E++){let R=I.getPoint(E*.27+.24),U=I.getTangent(E*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,R.clone().sub(U).toArray(),R.clone().add(U).toArray(),6)}t.bar(921876,.019,[v,1.046,-.826],[v,1.202,.737],8);for(let E of[-.64,.59]){n.box(Qe,v+m*.008,.813,E,.032,.171,.073);for(let R of[.762,.867])n.bar(Wt,.011,[v,R,E],[v+.029*m,R,E],6)}n.bar(9276035,.061,[v,1.121,.568],[v+.016*m,1.121,.568],14),t.bar(1645596,.043,[v+.016*m,1.121,.568],[v+.022*m,1.121,.568],12),n.box(8750212,v+.026*m,1.121,.568,.018,.013,.058);for(let E=0;E<6;E++){let R=E*.052;n.bar(E%2?11707281:7362629,.083,[m*(.336+R*.1),.87+R*.155,1.445+R],[m*(.338+R*.1),.873+R*.155,1.464+R],12)}for(let E=0;E<4;E++){let R=E*_t/2+.785;n.bar(15720647,.007,[m*.375+.078*An(R),.931+.077*Xt(R),1.856],[m*.377+.078*An(R),.934+.077*Xt(R),1.883],5)}n.bar(Qe,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),n.bar(Wt,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let E of[-1,1]){let R=E*(a?1.37:1.327),U=R+E*.136,O=E<0?1.043:1.167;t.bar(dt,.053,[m*.424,.666,R],[m*.538,O,U],8),n.bar(Qe,.036,[m*.53,O,U],[m*.675,O,U],9),n.bar(Wt,.022,[m*.676,O,U],[m*.703,O,U],6);for(let X of[-1,1])n.bar(Qe,.041,[m*.177,.462,R+.173*X],[m*.378,.685,R+.174*X],7)}n.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let E of[.965,1.35])t.box(dt,.558*m,E,1.114,.122,.04,.13);t.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),t.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),t.bar(dt,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),n.bar(Qe,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),n.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),n.bar(pl,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),n.put(new Dt(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),t.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let x=zt();yt(x,7574687,[-p,1.135,-.928],[p,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let y=x.finish(new pt({vertexColors:!0,side:Ct,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));y.material.forceSinglePass=!0,y.material.onBeforeCompile=m=>{ia(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(y),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(Ht,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new Dt(.156,.017,7,24),Qe,-.356,1.184,-.39,-.395),t.bar(Qe,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(yn,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])t.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),t.box(o,m*.259,.668,-1.877,.103,.037,.062),t.box(dt,m*.259,.661,-1.902,.047,.022,.031);t.box(Ht,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)n.box(Qe,0,.695+.052*m,-1.795,.671,.016,.022);t.bar(dt,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(dt,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(dt,.035,[-c,l,u],[c,l,u]),t.bar(dt,.032,[-c,l,f],[c,l,f]),t.bar(dt,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(dt,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){n.put(new Dt(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let v=0;v<8;v++){let _=v*_t/4;t.box(Qe,m*.245+.105*An(_),1.365+.105*Xt(_),.801,.131,.052,.023,0,0,_+.29)}n.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}t.box(yn,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)n.box(Qe,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)t.box(Ht,0,1.36+.051*m,.784+.005*m,.956,.018,.014);t.box(dt,0,l-.115,.701,1.285,.102,.061);for(let m of[-1,1])t.bar(dt,.026,[c*m,l,f],[.593*m,l-.106,.701]),n.bar(Qe,.016,[c*m,l,f],[.591*m,l-.233,.692]);t.box(yn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let m=-8;m<=8;m++)n.box(Qe,.065*m,l-.043,.715,.049,.014,.026);if(i===2&&t.box(dt,0,l-.209,.711,1.129,.128,.036),a)for(let m of[-1,1])s.box(16719893,.489*m,l-.11,.737,.214,.065,.021),s.box(16759393,.283*m,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,l-.121,.752,.042,.017,.009)}let g=id(o),h=a?.521:.239,b=a?1.51:1.659;g.rotation.set(h,0,_t/2),g.position.set(0,1.363,b),e.add(g);for(let m of[-1,1]){let v=i===0?14907172:i===2?15247927:o,_=(S,M,C)=>[S*m,1.363+M*An(h)-C*Xt(h),b+M*Xt(h)+C*An(h)],A=[m*.188,1.197,b-.464];for(let S of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[M,C,I]=A,[E,R,U]=S;n.box(v,M,(C+R)*.5,(I+U)*.5,.053,.012,Math.hypot(R-C,U-I)+.005,Math.atan2(C-R,U-I)),t.box(2631204,M+m*.013,(C+R)*.5,(I+U)*.5,.006,.014,Math.hypot(R-C,U-I)+.005,Math.atan2(C-R,U-I)),A=S}let T=_(.183,.183,.221);n.box(Qe,...T,.077,.028,.097,h);for(let S of[.179,.255])n.box(Wt,..._(.183,.208,S),.087,.015,.019,h);n.box(14140075,..._(.183,.215,.217),.036,.015,.057,h),n.bar(Qe,.026,[.277*m,1.151,b-.217],[.277*m,1.171,b+.221],8),n.bar(Qe,.022,[.277*m,1.171,b+.221],[m*.144,.942,1.791],8)}let w=Xu(512,214,(m,v,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,v,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+o1[i],v/2,178,459);let A=m.createLinearGradient(0,37,0,_);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),m.fillStyle=A,m.fillRect(0,0,v,_),m.fillStyle="#dfab6c80";let T=191;for(let S=0;S<1985;S++)T=T*16807%2147483647,m.fillRect(T%v,_-(T%186)**2/187,1+S%4,2);for(let S of[17,v-17])for(let M of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(S,M,8,0,2*_t),m.fill()});t.box(dt,0,.853,1.787,.495,.223,.085),r1(e,w,0,.857,1.834,.472,.197),t.box(Ht,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let m of[-1,1]){let v=[m*(c+.016),l+.049,u-.074],_=[m*(c+.016),l+.049,f+.074],A=[m*(c+.045),l+.011,u-.068],T=[m*(c+.045),l+.011,f+.068];yt(r,o,v,_,T,A),n.bar(Qe,.01,A,T,7);for(let S=0;S<4;S++){let M=u+S*(f-u)/3;n.bar(Wt,.01,[m*(c-.014),l+.049,M],[m*(c-.014),l+.055,M],6)}}for(let m of[-1,1])t.box(yn,m*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,m*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),yt(r,dt,[m*.41,l+.053,.453],[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[m*.385,l+.054,-.341]),yt(r,Qe,[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(Ht,m*.49,l-.141,.71,.262,.153,.044);t.box(Ht,0,l+.064,.161,.58,.083,.744),t.box(Ht,0,l+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)n.box(Qe,0,l+.061+m*.023,.598,.506,.011,.023,.412);t.box(dt,0,l+.104,-.285,.492,.07,.157);for(let m of[-1,1]){n.bar(Qe,.043,[m*.122,l+.124,.038],[m*.122,l+.124,-.637],10);for(let v of[-.573,-.479,-.39])n.bar(Wt,.048,[m*.122,l+.124,v],[m*.122,l+.124,v+.031],8);t.bar(Ht,.033,[m*.122,l+.124,-.635],[m*.122,l+.124,-.641],8)}t.box(Ht,0,l-.042,u-.114,1.083,.123,.127),n.bar(Qe,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let m=0;m<6;m++){let v=(m-2.5)*.176;n.box(Qe,v,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,v,l-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(i===0?16770197:es,v+_*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(Ht,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let _=0;_<4;_++){let A=(_-1.5)*.268;t.bar(Ht,.131,[A,l+.149,u+.048],[A,l+.149,u-.128],16),n.bar(es,.129,[A,l+.149,u-.129],[A,l+.149,u-.148],16),s.bar(16772036,.108,[A,l+.149,u-.148],[A,l+.149,u-.157],16)}let m=zt(),v=15199730;for(let _ of[-1,1]){yt(m,v,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),yt(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),yt(m,v,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),yt(m,Wt,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(Ht,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let A=-3;A<=3;A++){let T=.699+.043*A;s.box(16738120,_*T,1.216-.0044*A,1.795,.033,.037,.011,0,0,-_*.103)}for(let A of[1.078,1.337,1.587])n.bar(Qe,.012,[_*.937,1.196,A],[_*.991,1.196,A],6);m.bar(v,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(v,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(v,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(v,.028,[_*.684,l-.083,.71],[_*.541,1.297,1.561],10),m.bar(v,.034,[_*.692,l+.024,u],[_*.66,l+.036,f+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])m.bar(v,.021,[_*.809,.561,A*.698],[_*.798,1.071,A*.718],8)}m.bar(v,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(v,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),m.box(v,0,l+.018,.649,1.379,.061,.161),Bs(e,m,gl)}if(i===4){for(let m of[-1,1])n.bar(Qe,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),n.bar(Qe,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),t.box(yn,m*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);t.box(yn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return Bs(e,t,nd),Bs(e,n,l1),Bs(e,r,i===2?gl:c1),Bs(e,s,Wu),Kh.set(i,e),e.clone()}var jh=new Map;function l_(i,e){let t=i+(e?16777216:0);if(jh.has(t))return jh.get(t);let n=zt(),r=zt(),s=zt(),o=zt(),a=zt(),l=[],c=e?144:72,u=9;for(let x=0;x<=c;x++){let y=x/c,g=y+.036*Xt(y*_t)-.012*Xt(2*_t*y),h=y*u*2*_t;l.push(new ts(.069*An(h),.117+.737*g,.069*Xt(h)))}let f=new Ye(i).multiplyScalar(1.47);n.put(new Kr(new pi(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])n.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),n.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(Wt,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let p=(x,y,g,h)=>a.bar(h,g,[.12,x,0],[.12,x+y,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),p(.038,.293,.038,f),p(.072,.036,.041,yn),p(.131,.124,.0395,15984335),p(.173,.019,.041,Wt),p(.292,.034,.042,yn),p(.331,.014,.031,Wt),p(.345,.021,.015,i),a.bar(Wt,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(Wt,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(f,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(Wt,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(Qe,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(Wt,.026,[0,.84,.115*x],[0,.975,.012*x],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Wt,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(Qe,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(f,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar(Qe,.064,[-.056,x,0],[.056,x,0],8);let d=[r.finish(ur),s.finish(ur),n.finish(ed),a.finish(ed),o.finish(l1)];for(let x of d)x.castShadow=!0;return jh.set(t,d),d}function c_(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new sr(.282,.282,2.52,16).rotateX(_t/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new ut(f,1)),u}),o=ea(s);for(let c of s)c.dispose();let a=new At({transparent:!0,side:Hi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new nt(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function u_(){let e=new Float32Array(57),t=new Float32Array(19),n=new ct;n.setAttribute("position",new ut(e,3).setUsage(Bt)),n.setAttribute("phase",new ut(t,1).setUsage(Bt));let r=new At({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Ar(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Be((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let p=t[f]=(o*1.12+f/19)%1,d=.39+Xt(12.39*f)*(.021+p*.35);e[f*3]=d+Xt(o*3)*p*.25,e[f*3+1]=1.08+p*(1.67+.48*Xt(f*35.81)),e[f*3+2]=1.85+p*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var rd=new pt({vertexColors:!0,metalness:.4,roughness:.136,side:Ct});rd.onBeforeCompile=i=>ia(i,".65");var f_=[f1,$0,j0,Q0],Qh=new Map;function h_(i,e){if(!i)return f1(e);let t=i*5+e;if(!Qh.has(t)){let n=f_[i](e,{kit:zt,metal:ur,paint:nd,lacquer:c1,nickel:gl,rubber:td,bulb:Wu,glass:rd,tire:id});Qh.set(t,n)}return Qh.get(t).clone()}function h1(i,e=!1,t=null,n=0,r=!1){let s=Js.includes(t)?t:Js[Cl[n][i]];i_(e);let o=new bt,a=h_(n,i),l=[],c=[],u=.448,f=i===2?15857147:hs[i].color,p=n===3?Zh(i):i===1||i===3?1.37:1.327;o.add(a);let d=B0(a,n,i,zt,rd,Wu);for(let S of[-1,1]){for(let R of[-p,p]){let U=id(f,e,n,i),O=l_(s,e),[X,H,me,Y,ce]=O.slice(0,R<0?4:5).map(se=>se.clone());Y.scale.x=S,U.position.set(S*.93,u,R),U.rotation.y=S<0?_t:0,U.name=(R<0?"front":"rear")+(S<0?"-left":"-right"),me.name=U.name+"-spring",l.push({w:U,d:S,z:R,lower:X,upper:H,spring:me,sleeve:Y,blade:ce}),o.add(U,X,H,me,Y),ce&&o.add(ce)}let M=zt();M.box(6579558,0,0,0,.082,.137,1.199),M.box(11247245,.046*S,-.066,0,.048,.033,1.187);for(let R of[-1,1])for(let U of[.16,.35,.547])M.bar(Wt,.012,[.053*S,.048,R*U],[.071*S,.048,R*U],6);for(let R=-1;R<=1;R++)M.box(Qe,.035*S,0,R*.508,.054,.139,.086);M.box(n?s:f,.051*S,0,0,.027,.037,.85);let C=M.finish(r_),I=zt();C.castShadow=!0;for(let R of[-1,1])I.bar(pl,.027,[0,0,.38*R],[S,0,.38*R]);let E=I.finish(ur);C.position.set(S*.791,.633,0),E.position.set(S*.544,.635,0),E.scale.x=.25,c.push({head:C,shaft:E,d:S}),a.add(C,E)}let x=r?{update(){},dispose(){}}:Y0(o,a,n,zt,nd,i),y=c_(e,n);n===3&&i===2&&(y.position.y=.714*(.927-1)),a.add(y),y.visible=!1;let g=u_();o.add(g.points);let h=i===1||i===3?1.697:i===2?1.894:1.783,b=zt();for(let S of[-1,1])b.bar(16777215,.014,[S*.719,.629,1.59],[S*.719,1.202,1.55]),b.bar(16777215,.018,[S*.738,1.245,.709],[S*.671,h-.038,.605]),b.box(16777215,.859*S,.62,0,.011,.025,1.002);b.box(16777215,0,h-.028,.728,1.305,.033,.016);let w=b.finish(new Tt({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:oi}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let m=n1(a,l,u),v=0,_=!1,A=1.8,T=0;return{group:o,tires:l,dispose(){for(let{head:S,shaft:M}of c)S.geometry.dispose(),M.geometry.dispose();x.dispose();for(let S of[y,g.points,w])S.geometry.dispose(),S.material.dispose();o.clear()},update(S,M,C){o.position.set(S.x,S.y,-S.s),o.rotation.set(S.pitch,-S.yaw,S.roll,"YXZ"),v+=M,S.shield>1&&!S.out&&(_=!0),(!S.shield||S.out)&&(_=!1),S.ram>T+.01&&(A=S.fury?.72:1.8),T=S.ram,w.visible=!!(_||S.fury||S.hit>.28)&&!S.out,w.visible&&(w.material.color.setHex(S.hit>.28?16751927:S.fury&&(!_||Xt(v*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*Xt(v*9.5)),d(S.hp,v,S.v),g.update(S,M),m(S,M);for(let{head:I,shaft:E,d:R}of c){let U=S.dir===R&&S.ram>A-.46?2.6*Xt((A-S.ram)*6.82):0;I.position.x=R*(.791+U),E.scale.x=.251+U}if(y.visible=!!S.boost&&!S.out,y.visible){let I=y.material.uniforms;I.time.value=v,I.thrust.value=.86+.26*Be(S.v/78,0,1)+(S.nitro>0?.12:0)}x.update(S,M,C)}}}var{sin:ns,cos:Os,PI:sd,max:MS,min:d_}=Math,qu=2*sd;function p_(i){let e=zt(),t=2499110,n=16747275,r=9865850;e.put(new pn(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new Dt(.198,.023,6,16),n,0,a*.155,0,sd/2);for(let l=0;l<10;l++){let c=l*qu/10;e.box(l%2?n:13127692,.235*ns(c),.069*a,.235*Os(c),.126,.113,.039,0,c,0)}}e.put(new Dt(.248,.012,6,16),16771968,0,0,0,sd/2);let s=new pt({vertexColors:!0,roughness:.36,metalness:.32}),o=new dn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Bt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function m_(i){let e=new si().copy(new Vt(2,2)),t=2600,n=p=>{let d=new un(new Float32Array(t*4),4);return d.setUsage(Bt),e.setAttribute(p,d),d},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new At({transparent:!0,depthWrite:!1,side:Ct,vertexShader:`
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
   }`}),l=new nt(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(p,d,x,y,g,h,b,w,m){c>=t||w<.01||(r.setXYZW(c,p,d,x,b),s.setXYZW(c,y,g,h,w),o.setXYZW(c++,m.r,m.g,m.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let p of[r,s,o])p.clearUpdateRanges(),p.addUpdateRange(0,c*4),p.needsUpdate=!0;c=0}return{segment:u,flush:f}}function d1(i){let e=p_(i),t=new Et,{segment:n,flush:r}=m_(i),s=new Ye(16738568),o=new Ye(16760103),a=new Ye(8659455),l=new Ye(11953663);function c(x,y){let g=x.tx-x.ox,h=x.ty-x.oy,b=x.ts-x.os,w=x.ox+y*g,m=x.oy+y*h+20*y*(1-y),v=-x.os-y*b;t.position.set(w,m,v),t.rotation.set(13*y,7*y+x.i,9*y),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=w,A=m,T=v;for(let M=1;M<=15;M++){let C=y-M*.009;if(C<0)break;let I=x.ox+C*g,E=x.oy+C*h+20*C*(1-C),R=-x.os-C*b;if(n(_,A,T,I,E,R,.25-.009*M,1-M/16,M<5?o:s),M%2===0){let U=C*54+x.i;n(I,E,R,I+ns(U)*.2,E+.22*Os(U),R+.27,.048,1-M/16,o)}_=I,A=E,T=R}let S=1.24+2*(1-y);for(let M=0;M<=36;M++){let C=qu*(M/36+y*.19),I=x.tx+S*ns(C),E=-x.ts+S*Os(C),R=Le(I,-E)+.13;M%9>0&&n(_,A,T,I,R,E,.12,.66+.24*ns(y*35),s),_=I,A=R,T=E}}function u(x,y){let g=25*(1-(1-y)**2),h=1-y*y,b,w,m;for(let v=0;v<=88;v++){let _=qu*v/88,A=x.ox+g*ns(_),T=-x.os+g*Os(_),S=Le(A,-T)+.43+.21*Os(23*_+y*39)+.12*ns(33*_-y*27);v&&(n(b,w,m,A,S,T,.44,h,a),n(b,w+.18,m,A,S+.18,T,1.79,h*.21,l)),b=A,w=S,m=T}}function f(x,y,g){let h=Math.floor(y*21)+x.i*107;for(let b=0;b<3;b++){let w,m,v;for(let _=0;_<=10;_++){let A=h*19+_*9+b*8,T=1.37+.21*Os(A*5.54),S=_/10*2.74+b*qu/3+h,M=x.x+ns(S)*T,C=-x.s+Os(S)*T*1.46,I=x.y+1.27+.69*ns(A*4.31);_&&n(w,m,v,M,I,C,.116,g,b===2?l:a),w=M,m=I,v=C}}}function p(){e.visible=!1,e.count=0,r()}function d(x,y,g){e.count=0;for(let h of x.list){if(h.jam>0&&!h.out&&!h.reboot&&f(h,x.t,d_(1,h.jam*4)),!h.used)continue;let b=x.t-h.useT;b>=0&&b<.8&&(h.used===1&&e.count<10&&c(h,Be(b/.8,0,1)),h.used===2&&b<.6&&u(h,b/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return p(),{update:d,reset:p}}var{sin:vl,cos:od,max:p1,min:g_,exp:x_}=Math;function v_(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+p1(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*vl(c),.55*od(c)-.36+l,a+(o===12?vl(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*vl(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new ct;return r.setAttribute("position",new tt(e,3)),r.setAttribute("color",new tt(t,3)),r.computeVertexNormals(),r}function m1(i){let e=new pt({vertexColors:!0,side:Ct,metalness:.65,roughness:.38}),t=[1,2,10,14].map((p,d)=>{let x=new dn(v_(d),e,p*6);x.instanceMatrix.setUsage(Bt),x.frustumCulled=!1,x.visible=!1,x.castShadow=d<2,i.add(x);let y=Array.from({length:x.count},()=>({life:0,axis:new V,quat:new Qt,color:new Ye}));return{mesh:x,pool:y,count:p,kind:d}}),n=new Qt,r=new V(0,1,0),s=new V,o=new V,a=new Et,l=0;function c(){l=0;for(let{mesh:p,pool:d}of t){p.visible=!1,p.count=0;for(let x of d)x.life=0}}function u(p,d,x,y,g,h,b){let w=b|0,m=0,v=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,_=l++%6,A=v()*6.28;for(let{kind:T,count:S,pool:M}of t)for(let C=0;C<S;C++){let I=M[_*S+C],E=T<2,R=A+m++*2.4+v()*.35,U=(E?7+4*v():6+17*v())*g;I.x=p+od(R)*.82*g,I.z=x+vl(R)*.82*g,I.y=d+v()*.57,I.dx=U*od(R),I.dz=U*vl(R)-y*(E?.58:.2+.57*v()),I.dy=(E?7.5+v()*5:1.6+v()*17)*g,I.span=g*(T===0?1:T===1?.79+.38*v():T===2?.24+.28*v():.072+.17*v()),I.drag=E?.49:.87+v()*.68,I.spin=E?6+v()*6:10+24*v(),I.quat.setFromAxisAngle(r,R),I.axis.set(v()-.5,v()*.72-.36,v()-.5).normalize(),I.age=0,I.life=(E?5:3)+v()*1.2,I.rest=!1,I.color.setHex(T===0?6511958:m%3===0?h:[3552313,6445651,10065554,2498332][C%4])}}function f(p){for(let{kind:d,mesh:x,pool:y}of t){let g=0;for(let h of y){if(!h.life||(h.age+=p)>=h.life)continue;if(!h.rest&&p>0){let w=x_(-h.drag*p),m=(1-w)/h.drag;h.x+=h.dx*m,h.z+=h.dz*m,h.y+=h.dy*m-4.905*p*p,h.dx*=w,h.dz*=w,h.dy=h.dy*w-9.81*p,h.quat.premultiply(n.setFromAxisAngle(h.axis,h.spin*p));let v=Le(h.x,-h.z);if(h.y<v+.61*h.span){s.set(Le(h.x-.5,-h.z)-Le(h.x+.5,-h.z),1,Le(h.x,-h.z+.5)-Le(h.x,-h.z-.5)).normalize(),o.copy(r).applyQuaternion(h.quat);let _=s.dot(o),A=d===1?.205:d===0?.049:.069,T=v+h.span*(A+.38*Math.sqrt(p1(0,1-_*_)));if(h.y<=T){h.y=T;let S=h.dx*s.x+h.dy*s.y+h.dz*s.z;S<0&&(h.dx=(h.dx-1.39*S*s.x)*.56,h.dz=(h.dz-1.39*S*s.z)*.56,h.dy=(h.dy-1.39*S*s.y)*.65,h.spin*=-.52,S>-1.55&&(_<0&&o.negate(),h.quat.premultiply(n.setFromUnitVectors(o,s)),h.y=v+h.span*A,h.rest=!0))}}}let b=h.span*g_(1,3*(h.life-h.age));a.position.set(h.x,h.y,h.z),a.scale.setScalar(b),a.quaternion.copy(h.quat),a.updateMatrix(),x.setMatrixAt(g,a.matrix),x.setColorAt(g++,h.color)}x.count=g,x.visible=g>0,g&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:Dr,cos:Lr,exp:ad,min:is,max:yl,PI:ld}=Math;function y_(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,p=u|0,d=f|0,x=(p+1)%o,y=(d+1)%o;u-=p,f-=d,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*d+p]+u*l[o*d+x])+f*((1-u)*l[o*y+p]+u*l[o*y+x]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=is(255,e[o]*255),t[4*o+1]=is(255,yl(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=is(255,yl(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=is(255,yl(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new Pn(t,512,512);return s.wrapS=s.wrapT=In,s.generateMipmaps=!0,s.magFilter=jt,s.minFilter=Ln,s.needsUpdate=!0,s}function __(i){let t=new si().copy(new Vt(2,2)),n=new un(new Float32Array(640*4),4).setUsage(Bt),r=new un(new Float32Array(640*4),4).setUsage(Bt);t.setAttribute("place",n),t.setAttribute("state",r);let s=new At({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new nt(t,s),position:n,data:r,capacity:640}}function b_(){let e=new si().copy(new Vt(1,1)),t=new un(new Float32Array(1500*4),4).setUsage(Bt),n=new un(new Float32Array(1500*4),4).setUsage(Bt);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new At({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:oi,vertexShader:`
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
   }`});return{mesh:new nt(e,s),capacity:1500,start:t,velocity:n,clock:r}}function g1(i){let e=y_(),t=__(e),n=b_(),r=t.mesh,s=n.mesh,o=m1(i),a=new dn(new Vt(1,1).rotateX(-ld/2),new At({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let S of l)S.frustumCulled=!1,i.add(S);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=S=>Array.from({length:S},()=>({life:0})),u=c(t.capacity),f=c(16),p=[],d=new Ye,x=new vt,y=0,g=0,h=0,b=0,w=0,m=!1,v=0;function _(){o.reset(),y=g=h=b=w=v=0,m=!1;for(let S of[u,f])for(let M of S)M.life=0;for(let S of l)S.visible=!1}_();function A(S,M,C,I=0,E="wreck",R=1,U=6645609){let O=-C,X=E==="wreck",H=X||E==="drum",me=E==="sand",Y=E==="crash",ce=X?1:H?.66:Y?.51:.21,se=R*93211+S*91+C*357|0,te=()=>((se=Math.imul(se,1664525)+1013904223|0)>>>0)/4294967296,ge=is(72,yl(0,I));function re(q,k,oe,de,Se,Me,fe,P,ue,pe=0,Re=0){let _e=u[ue===4?480+w++%160:g++%480];_e.x=q,_e.y=k,_e.z=oe,_e.dx=de,_e.dy=Se,_e.dz=Me,_e.r=fe,_e.life=P,_e.jet=Re,_e.heat=ue,_e.t=y+pe,_e.seed=te()}if(E==="smoke"){for(let q=0;q<16;q++){let k=q*2.4,oe=q<5?.32:1.53,de=q<8?0:(q-7)*.155;re(S+Lr(k)*oe,M+te()*1.52,O+Dr(k)*oe,Lr(k)*5.3,.26+te()*.44,Dr(k)*4,2.25+te()*.83,4-de,4,de)}return}if(H){let q=Le(S,C),k=f[b++%f.length];k.x=S,k.y=q+.047,k.z=O,k.t=y,k.life=10,k.size=ce*13,k.dx=Le(S+.5,C)-Le(S-.5,C),k.dz=Le(S,C-.5)-Le(S,C+.5),o.burst(S,M,O,ge,ce,U,R);for(let oe=0;oe<17;oe++){let de=oe*2*ld/17,Se=ce*(18+te()*13);re(S,q+.3,O,Lr(de)*Se,te()*1.69,Dr(de)*Se,1.62+te()*1.59,1.24+te()*.74,-1)}for(let oe=0;oe<19;oe++){let de=oe*2.4,Se=oe>6,Me=ce*(Se?.68:.28),fe=2.2+te()*5,P=(Se?6:2)+te()*4;re(S+Lr(de)*Me,M+te()*.37,O+Dr(de)*Me,Lr(de)*P*ce,fe,Dr(de)*P*ce-ge*.26,ce*(1.83+1.36*te()),3.2+te()*1.84,(Se?.99:1.51)+te()*.54-.084*fe,te()*.131)}for(let oe=0;oe<(X?9:5);oe++){let de=oe*2.4,Se=ce*(13+te()*16),Me=7+te()*15;for(let fe=0;fe<9;fe++){let P=.5+fe*.069,ue=Se*P;re(S,M,O,Lr(de)*ue,Me*P,Dr(de)*ue-ge*.32,ce*(1.12-.085*fe+te()*.19),.81+te()*.96,.18+te()*.63,.018+te()*.016,1)}}for(let oe=0;oe<13;oe++){let de=oe*2.4;re(S+Lr(de)*ce,q+.27,O+Dr(de)*ce,Lr(de)*3,1.97+te()*2,Dr(de)*3-1,ce*(.87+.77*te()),2.2,.88+.49*te(),.125*oe)}re(S,M,O,0,1,-ge*.28,8.9*ce,.36,3)}else{for(let q=0;q<(Y?4:2);q++)re(S,M,O,(te()-.5)*6,1+te()*2,(te()-.5)*6-ge*.28,ce*(1.9+te()),.38+te()*.34,me?-.1:Y?.43:.19);me||re(S,M,O,0,0,-ge*.54,Y?1.6:.77,.104,3)}for(let q=0;q<(H?176:Y?40:me?0:10);q++){let k=te()*2*ld,oe=(H?9:3)+te()*(H?29:13),de=h++%n.capacity;n.start.setXYZW(de,S,M,O,y);let Se=H&&q%4===0;n.velocity.setXYZW(de,Lr(k)*oe*(Se?.31:1),(te()-.13)*(Se?10:H?24:10),(Dr(k)*oe-ge*.44)*(Se?.31:1),Se?1.5+te()*1.4:(H?.37:.14)+te()*(H?.93:.27)),m=!0,v=yl(v,y+(H?2.91:.42))}}function T(S,M){y+=S,n.clock.value=y;let C=M.position;p.length=0;for(let E of u){let R=y-E.t;if(!E.life||R<0||R>=E.life)continue;let U=(1-ad(-3.6*R))*.278;E.px=E.x+E.dx*U+R*R*(E.heat===4?.047:.42),E.pz=E.z+E.dz*U,E.py=E.y+E.dy*(E.heat<0||E.jet?U:R*.71+.29*U),E.jet&&(E.py+=.51*R-.24*R*R),E.distance=(C.x-E.px)**2+(C.y-E.py)**2+(C.z-E.pz)**2,p.push(E)}p.sort((E,R)=>R.distance-E.distance);let I=0;for(let E of p){let R=y-E.t,U=R/E.life,O=E.heat===3,X=E.r*(O?.82+U:.21+.66*(1-ad(-12*R))+.54*U),H=O?(1-U)**2:E.heat===4?.86*(1-U**6):.96*(1-U*U)*(E.heat<0?.79:1),me=E.heat>=3||E.heat<0?E.heat:E.heat*(1-is(1,R*(E.jet?1.71:.827)))**1.15;t.position.setXYZW(I,E.px,E.py,E.pz,X),t.data.setXYZW(I++,me,R,E.seed,H)}r.geometry.instanceCount=I,r.visible=I>0,I&&(t.position.needsUpdate=t.data.needsUpdate=!0),m&&(s.geometry.instanceCount=is(n.capacity,h),n.velocity.needsUpdate=n.start.needsUpdate=!0,m=!1),s.visible=y<v,I=0,o.update(S);for(let E of f){let R=y-E.t;if(!E.life||R>=E.life)continue;let U=E.size;x.set(U,0,0,E.x,U*E.dx,1,U*E.dz,E.y,0,0,U,E.z,0,0,0,1),a.setMatrixAt(I,x),a.setColorAt(I++,d.setRGB(ad(-R*3.4),is(1,E.life-R),0))}a.count=I,a.visible=I>0,I&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:_,burst:A,update:T}}var Hn=V,bl=1/120,ra=2567477,Pi=1053206,sa=1841945,Yu=12039341,zs=5264481,fr=16737552,cd=16772038,M_=332580,y1=[];function hd(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new Ye(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new ut(a,3)),y1.push(s)}function fn(i,e,t,n,r,s,o){hd(new pn(1,12,8).scale(r,s,o),i,e,t,n)}function hr(i,e,t,n,r,s,o,a=0){hd(new an(r,s,o).rotateZ(a),i,e,t,n)}function _n(i,e,t,n,r,s=1,o=1){hd(new sr(t,n,r,12).scale(s,1,o),i,0,e,0)}function oa(){return ea(y1.splice(0))}function S_(){_n(ra,.05,.221,.162,.48,1,.755),fn(ra,0,.211,0,.223,.139,.158),fn(Pi,0,-.185,0,.192,.146,.139),_n(sa,-.11,.187,.194,.088,1,.78),_n(zs,.276,.186,.219,.083,1,.75),_n(Pi,.343,.116,.154,.105,1,.94),hr(sa,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)hr(zs,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])fn(fr,.202*o,.256,.006,.114,.101,.127),fn(Pi,.208*o,.231,.012,.114,.085,.128),hr(fr,o*.105,.1,-.147,.056,.41,.031,-o*.257),hr(fr,o*.102,.117,.151,.053,.396,.036,-o*.275),hr(Yu,o*.106,.067,-.17,.072,.055,.014),hr(Yu,o*.145,.26,.168,.044,.038,.011),hr(Pi,o*.169,-.131,0,.065,.12,.158);hr(Yu,0,-.107,-.145,.083,.075,.025);let i=oa();fn(cd,0,.005,0,.156,.173,.17),fn(Pi,0,-.112,0,.131,.056,.148),fn(fr,0,-.081,-.046,.156,.07,.167),fn(M_,0,.012,-.066,.164,.088,.147),fn(4093333,0,.048,-.109,.138,.018,.101),fn(Pi,0,.064,-.056,.171,.028,.163),hr(Pi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])fn(Pi,o*.151,.008,-.035,.025,.044,.041),fn(Yu,o*.164,.008,-.035,.018,.025,.023),fn(fr,o*.069,.011,.071,.043,.16,.094);let e=oa();_n(ra,0,.093,.074,.304),_n(fr,.082,.099,.096,.095),_n(cd,.02,.089,.087,.021),fn(sa,0,-.15,0,.087,.086,.085);let t=oa();_n(ra,0,.081,.058,.294),_n(zs,.038,.086,.076,.149),_n(fr,-.063,.076,.073,.038),_n(Pi,-.105,.069,.071,.05),fn(Pi,0,-.196,0,.071,.096,.067),fn(fr,0,-.178,.036,.063,.066,.036),fn(Pi,0,-.197,-.053,.05,.049,.039);let n=oa();_n(ra,0,.119,.092,.43,1,1.055),_n(zs,.038,.12,.109,.143),_n(fr,-.063,.108,.105,.031),fn(sa,0,-.206,0,.1,.108,.106),fn(zs,0,-.203,-.067,.096,.107,.065);let r=oa();_n(ra,0,.093,.065,.42),_n(sa,-.061,.096,.071,.302),_n(cd,.081,.101,.099,.029),_n(fr,.042,.099,.098,.035);for(let o of[-.02,-.092])_n(zs,o,.092,.088,.023);fn(sa,0,-.215,-.053,.087,.082,.155),hr(Pi,0,-.265,-.053,.157,.046,.284),fn(zs,0,-.211,-.152,.082,.054,.069);let s=oa();return[i,e,t,n,r,s,t,n,r,s]}var Fr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],_1=[];function xi(i,e,t,n=t){_1.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)xi(i,e,new Hn(...Fr[i]).distanceTo(new Hn(...Fr[e])));for(let i=0;i<2;i++){xi(i,4,.312,.325),xi(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new Hn(s,o,a).setLength(l).add(new Hn(...Fr[r]));xi(r,Fr.length,l),Fr.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),xi(i,t+1,.235,.586),xi(i+2,t+3,.33,.849),xi(1-i,t,.398,.751),xi(i,t+2,.537,.918),xi(3-i,t+2,.36,.687),xi(4,t+1,.219,2),xi(4,t,.218,2)}xi(7,11,.211,1.19);xi(8,12,.196,1.91);var w_=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Zu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],Fn=new Hn,aa=new Hn,la=new Hn;function T_(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];Fn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(Fn),r.y-=18.8*bl*bl}for(let n=0;n<6;n++){for(let[r,s,o,a]of _1){let l=e[r],c=e[s],u=Fn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Be(u,o,a)/u-1)/(Zu[r]+Zu[s]);l.addScaledVector(Fn,f*Zu[r]),c.addScaledVector(Fn,-f*Zu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Le(o,a),c=l+w_[r]-s.y;if(c<=0)continue;la.set(l-Le(o+.08,a),.08,l-Le(o,a-.08)).normalize(),Fn.subVectors(s,t[r]);let u=Math.min(0,Fn.dot(la));s.addScaledVector(la,Math.min(c,.24)*la.y),Fn.addScaledVector(la,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(Fn).addScaledVector(la,u*.24)}}}var _l=new Hn,Ur=new Hn,Ju=new Hn,ud=new Hn,fd=new Hn,x1=new vt;function v1(i){let{p:e,group:t}=i,n=t.children;ud.lerpVectors(e[0],e[1],.5),fd.lerpVectors(e[2],e[3],.5),_l.subVectors(e[1],e[0]).normalize(),Ur.subVectors(ud,fd).normalize(),Ju.crossVectors(_l,Ur).normalize(),_l.crossVectors(Ur,Ju).normalize(),n[0].position.lerpVectors(ud,fd,.542),n[0].quaternion.setFromRotationMatrix(x1.makeBasis(_l,Ur,Ju)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Ur.subVectors(e[o],e[a]).normalize(),aa.crossVectors(Ur,Ju),aa.lengthSq()<.01&&aa.crossVectors(Ur,_l),aa.normalize(),Fn.crossVectors(aa,Ur),n[s].quaternion.setFromRotationMatrix(x1.makeBasis(aa,Ur,Fn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function b1(i){let e,t=[];function n(){e??=S_();let a=new bt;a.name="Rally driver";let l=new pt({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new nt(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:Fr.map(()=>new Hn),old:Fr.map(()=>new Hn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,p,d){let x=t.find(b=>!b.group.visible);x||(t.length<10?(x=n(),t.push(x)):x=t.reduce((b,w)=>b.age>w.age?b:w)),x.age=x.acc=0,x.group.visible=!0,x.material.opacity=1,x.material.color.setHex(d??16777215).lerp(new Ye(16777215),.81);let y=p&1?1:-1,g=new Hn((p&4?-1:1)*(5.8+p%11*.127),y*2.9,-y*4.71),h=new Hn(y*9.4+Be(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<Fr.length;b++){let w=x.p[b].fromArray(Fr[b]);Fn.crossVectors(g,w).add(h),(b===6||b===10)&&(Fn.y+=3,Fn.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(Fn.y-=1.33,Fn.z+=b===8?-2:2),w.x+=a+y*.426,w.y+=l+1.65,w.z-=c,x.old[b].copy(w).addScaledVector(Fn,-bl)}v1(x)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Be((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=bl;)T_(l),l.acc-=bl;v1(l)}}}return{launch:s,update:o,reset:r}}function M1(i){let e=g1(i),t=b1(i),n=d1(i),r=new Ts(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new Qt,u=new V;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function p(h,b,w,m,v){let _=v/(1+.05*m);_>r.intensity&&(r.position.set(h,b,-w),r.intensity=_),l=Math.max(l,Math.min(1,_/310)/(1+m*.06))}function d(h,b,w,m){for(s=h,r.intensity*=Math.exp(-m*6),l*=Math.exp(-m*6.5);a<h.spent.length;a++){let v=Bn[h.spent[a]],_=Math.hypot(v.x-b.x,v.s-b.s);if(_>112)continue;let A=Le(v.x,v.s)+.74;e.burst(v.x,A,v.s,0,"drum",v.id+207,14498067),p(v.x,A+1.1,v.s,_,224)}for(let v of h.list){let _=o[v.i]??={round:0,wreck:0,hit:0},A=w[v.i],T=Math.hypot(v.x-b.x,v.s-b.s),S=Fd[h.series||0][v.model].color;if(v.det&&(_.det||0)<v.det&&Math.hypot(v.tx-b.x,v.ts-b.s)<115&&(e.burst(v.tx,v.ty,v.ts,0,"wreck",v.i*3041+v.det,15307558),p(v.tx,v.ty+1.56,v.ts,Math.hypot(v.tx-b.x,v.ts-b.s),346)),_.det=v.det,v.exploded>(_.exploded||0)){let M=Math.hypot(v.ex-b.x,v.es-b.s);M<120&&(e.burst(v.ex,v.ey,v.es,0,"wreck",v.i*137+v.exploded,16742935),p(v.ex,v.ey+1.4,v.es,M,330))}if(_.exploded=v.exploded,v.fogT>=0&&v.fogT!==_.fog&&T<110&&h.t-v.fogT<4&&e.burst(v.fx,Le(v.fx,v.fs)+.75,v.fs,0,"smoke",v.i*471+v.use,3421751),_.fog=v.fogT,_.round<v.round&&T<100&&gr(v.model)==="rocket")p(v.rx,v.ry,v.rs,T,39);else if(_.round<v.round&&T<100){let M=v.target>=0?h.list[v.target]:null;if(M){let C=M.x+Math.sin(v.round*14)*.56,I=M.s-1.82;e.burst(C,M.y+1.07+.23*Math.sin(v.round*2),I,M.v,"hit",v.round,S)}else if(v.target===-1){let C=v.x+v.dx,I=v.s+v.beam,E=Le(C,I);v.y+1.91+v.dy<E+.25&&e.burst(C,E+.08,I,0,"sand",v.round,S)}T<18&&p(v.x+(v.round%2?1:-1)*.86,v.y+1.73,v.s+2.3,T,7)}if(_.wreck<v.wreck&&T<160&&(v.reboot||v.out)){let M=113*v.i+244*v.wreck+Math.round(v.s*3);A.update(v,0,h.t);let C=M&1?1:-1;_.toss={x:v.x,y:v.y,s:v.s,age:0,v:v.launchV*Math.cos(v.yaw),vx:v.launchX,sign:C,base:A.group.quaternion.clone()},e.burst(v.x,v.y+1,v.s,v.launchV,"wreck",M,S),t.launch(v.x,v.y,v.s,v.launchV,v.launchX,M,S),p(v.x,v.y+1.85,v.s,T,462)}else v.hit>_.hit+.22&&T<80&&!v.out&&!v.reboot&&v.event!==3&&e.burst(v.x,v.y+.7,v.s+1.17,v.v,"crash",v.i+Math.floor(h.t*16),S);_.hit=v.hit,_.wreck=v.wreck,_.round=v.round,!v.out&&!v.reboot&&(_.toss=null)}}function x(h,b,w){let m=o[h.i].toss;if(!m||m.age>=3.5)return!1;let v=m.age=Math.min(3.5,m.age+w),_=(1-Math.exp(-v*1.78))*.39,A=m.x+_*(m.vx-9*m.sign),T=m.s+_*m.v,S=Le(A,T),M=v<1.16?7.6*v*(1.16-v):v<1.66?5.7*(v-1.16)*(1.66-v):0,C=Math.PI*Math.min(1,v/.99)+.32*Math.sin((v-.99)*12)*Math.exp(-3*Math.abs(v-.99)),I=S+Math.max(0,m.y-S)*(1-Be(v*2,0,1))+M+.92+.27*Math.abs(Math.sin(C));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(v/1.45,1)*Math.PI),-m.sign*_*2,m.sign*C,"YXZ")),b.group.quaternion.copy(m.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(A,I,-T).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(A,S+.06,-T),b.shade.material.opacity=.63/(1+M),v>=1.16&&!m.contact&&(m.contact=!0,e.burst(A,S+.42,T,0,"crash",h.i,7957847)),m.cx=A,m.cy=I,m.cs=T,!0}function y(h,b,w){let m=o[h.i]?.toss;if(!m)return!1;let v=m.age,_=Be(v*1.6,0,1),A=m.cx+m.sign*(6.5+_*8.5),T=m.cs-12.8+_*17+Math.min(v,1.9)*2.6;return b.position.set(A,Math.max(Le(A,T)+1.4,m.cy+3.4),-T),w.set(m.cx+m.sign*Math.min(v*5,3.5),m.cy+.94,-m.cs-1.4),!0}function g(h,b){n.update(s,h,b),e.update(h,b),t.update(h)}return{reset:f,step:d,tumble:x,follow:y,update:g,get shake(){return l}}}function A_(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new Wi(e.map(s=>new Ge(...s)),32),n=new At({uniforms:i,vertexShader:`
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
   }`}),r=new dn(t,n,48);return r.castShadow=!0,r}function E_(i){let e=new si().copy(new Vt(1,1)),t=1392;e.setAttribute("source",new un(new Float32Array(t*4),4)),e.setAttribute("kind",new un(new Float32Array(t),1));let n=new At({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new nt(e,n);return r.renderOrder=3,r}function C_(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,p=u+1&c-1,d=f+1&c-1,x=a-u,y=l-f;return x*=x*(3-2*x),y*=y*(3-2*y),(n[f*t+u]*(1-x)+n[f*t+p]*x)*(1-y)+(n[d*t+u]*(1-x)+n[d*t+p]*x)*y}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new Pn(r,t,t);return o.wrapS=o.wrapT=In,o.generateMipmaps=!0,o.magFilter=jt,o.minFilter=Ln,o.needsUpdate=!0,o}function R_(i){let e=new At({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new dn(new Vt(4,4).rotateX(-Math.PI/2),e,48)}function S1(i){let e={clock:{value:0},noiseMap:{value:C_()}},t=A_(e),n=E_(e),r=R_(e);for(let l of[t,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,u){for(let f=0;f<u;f++){let p=l+(f===2?-.82:f===1?.91:0),d=It(p)+c*(on(p)+.5+(f===1?.37:f===2?.72:0)),x=Le(d,p),y=3.85*Math.sin(d*17.3+p*.8),g=new vt().makeRotationY(y).setPosition(d,x,-p),h=Le(d+.5,p)-Le(d-.5,p),b=Le(d,p-.5)-Le(d,p+.5),w=new vt().set(1,0,0,d,h,1,b,x+.055,0,0,1,-p,0,0,0,1);s.push({x:d,y:x,s:p,seed:y,drum:g,spill:w})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<Cn;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=Cn;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(c.s-a)<8)return;a=c.s;let f=0,p=0,{source:d,kind:x}=n.geometry.attributes;for(let y of s){let{x:g,y:h,s:b,seed:w,drum:m,spill:v}=y;if(!(b<c.s-46)){if(b>c.s+168)break;t.setMatrixAt(f,m),r.setMatrixAt(f,v),f++;for(let _=-12;_<=16;_++)d.setXYZW(p,g,h+.99,-b,w),x.setX(p++,_)}}t.count=r.count=f,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=p,d.needsUpdate=x.needsUpdate=!0}}var{sin:Br,cos:rs,PI:Li,abs:I_,max:GS,min:w1}=Math,Di={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},P_={4:Di.nitro,5:Di.repair,6:Di.shield,7:Di.fury,11:Di.bomb,12:Di.emp,13:Di.smoke},Wn=1712163,D_=2301983,L_=3222569,Nr=9407875,ks=4999235,Ml=8799273,Ku=16759316;function $u(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new wn(n);return r.colorSpace=Pt,r.anisotropy=4,r}function U_(){let i=$u((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,Li*2),e.fill())}});return i.wrapS=i.wrapT=In,new pt({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function F_(i,e){let t=zt(),{box:n,bar:r,put:s}=t;function o(f,p,d,x){n(Wn,f,p,d,x,.22,.046);for(let y=0;y<5;y++)n(Ku,f+x*(y-2)*.188,p,d+.027,x*.091,.236,.013,0,0,-.48)}function a(f,p,d,x,y,g,h=0,b=0){s(new Dt(x,y,6,24),g,f,p,d,h,b)}if(i==="tires"){for(let f=0;f<3;f++){let p=f===2?.07:f===0?-.52:.53,d=f===2?.83:.23,x=f===2?.04:-.11,y=f===2?.57:Li*.5;a(p,d,x,.374,.156,D_,y);for(let g=0;g<20;g++){let h=2*Li*g/20,b=rs(h)*.52,w=Br(h)*.52,m=new Qt().setFromEuler(new Sn(y,0,h));s(new an(.057,.111,.225),L_,p+b,d+w*rs(y),x+w*Br(y),m)}a(p,d-.102*Br(y),x+.102*rs(y),.295,.019,ks,y)}o(0,.29,.473,1.86);for(let f of[-1,1])n(Ml,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let p=f===0?-.48:.46,d=f===0?-.17:.09,x=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[p,0,d],[p,x,d],24);for(let y of[.04,x*.31,x*.68,x-.02])a(p,y,d,.42,.023,ks,Li*.5);r(16768925,.422,[p,x*.38,d],[p,x*.61,d],24),r(Wn,.083,[p+.21,x,d],[p+.21,x+.036,d],10),n(Wn,p,.49*x,d+.428,.212,.212,.02,0,0,Li*.25),n(Ku,p,.49*x,d+.442,.162,.162,.015,0,0,Li*.25),n(Wn,p,.51*x,d+.455,.042,.11,.012),n(Wn,p,.423*x,d+.455,.04,.034,.012);for(let y=0;y<12;y++)n(y%2?Ml:ks,p+.36*Br(y*.21),x*.21+.024*y,d+.415*rs(y*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(Ml,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Wn,0,.19,.04,1.78,.23,1.13),n(ks,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(Wn,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let p=0;p<4;p++){let d=p*.25-.39;r(Nr,.074,[.57*f,1.03,d],[.96*f,.69,d],8),r(ks,.077,[.96*f,.69,d],[.92*f,.41,d],8),r(Wn,.053,[.34*f,.78,d],[.34*f,1.18,d],8),r(Ml,.109,[.34*f,1.18,d],[.34*f,1.21,d],8)}for(let p=0;p<6;p++)n(p%2?Nr:Wn,.52*f,.75+p*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,p,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[f,p,.51],[f,p,.646],16),a(f,p,.655,d-.021,.018,Nr),r(Nr,d*.32,[f,p,.66],[f,p,.705],8);r(Ml,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(ks,0,2,0,.08,4.28,.083),n(Wn,0,.27,0,.18,.61,.18),n(Ku,0,.55,0,.19,.102,.19),n(Nr,0,4.17,0,1.23,.045,.075);else{let f=Di[i],p=i==="smoke"||i==="emp"||i==="bomb";if(n(Wn,0,.54,0,1.48,.94,1.11),p){n(3490643,0,.574,0,1.46,.612,1.192);for(let d of[-1,1]){r(Nr,.027,[.352*d,1.09,0],[.352*d,1.24,0]);for(let x=0;x<3;x++)n(f,.66*d,.429+x*.093,.627,.134,.05,.025,0,0,d*.25);for(let x of[.253,.848])n(f,0,x,.614*d,1.068,.039,.026)}r(Wn,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(ks,0,1.06,0,1.55,.124,1.14);for(let d of[-1,1]){n(Wn,0,.55,.586*d,.94,.538,.042),n(Wn,.767*d,.548,0,.09,.56,.68);for(let x of[-1,1])n(Wn,.65*d,.556,.5*x,.242,1.11,.24),n(Nr,.65*d,.873,.607*x,.146,.21,.054),r(Nr,.039,[d*.637,.238,.6*x],[d*.637,.238,.646*x],6);for(let x=-2;x<=2;x++)n(Nr,.627*d,1.15,x*.17,.165,.068,.112);n(Wn,0,.545+.484*d,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new ut(u,2)),l}function N_(i){let e="#"+(Di[i]??Ku).toString(16).padStart(6,"0");return $u(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*Li),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*Li),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?Li:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*Li),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function B_(i,e,t,n=!1){let r=new dn(e,t,64);return r.instanceMatrix.setUsage(Bt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function O_(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new ct;o.setAttribute("position",new ut(t,3)),o.setAttribute("color",new ut(n,3));let a=new qa(o,new Co({vertexColors:!0,transparent:!0,depthWrite:!1,blending:oi}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let d of c.list){let x=s.get(d.i)||[0,0],y=d.flash||0,g=d.hit||0;if(!c.test&&I_(d.s-u.s)<70&&(y>x[0]+.15||g>x[1]+.08)){let h=y>x[0]&&P_[d.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let w=b%2?1:-1,m=Math.random;r.push({x:d.x+w*.92,y:d.y+.47+m()*.8,z:-d.s-.53,dx:w*(1+m()*10)+d.vx,dy:1+m()*9,dz:-d.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new Ye(b%4?h:16776416)})}}s.set(d.i,[y,g])}let p=0;for(let d=0;d<r.length;d++){let x=r[d];if(x.life-=f,x.dy-=f*20,x.life<=0)continue;r[p]=x;let y=.006+.009*w1(1,x.life*5);x.x+=x.dx*f,x.y+=x.dy*f,x.z+=x.dz*f;let g=w1(1,x.life*5);t.set([x.x,x.y,x.z,x.x-x.dx*y,x.y-x.dy*y,x.z-x.dz*y],p*6),n.set([x.c.r*g*3,x.c.g*g*3,x.c.b*g*3,x.c.r*g*.1,x.c.g*g*.1,x.c.b*g*.1],p*6),p++}r.length=p,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function T1(i){let e={},t={},n=[],r=U_(),s=new Vt(1,1),o=(h,b,w=!1)=>{let m=B_(i,h,b,w);return n.push(m),m};for(let h of["tires","barrel","wreck","jump",...Object.keys(Di)])e[h]=o(F_(h,r),r,!0);for(let h of["jump","danger",...Object.keys(Di)])t[h]=o(s,new Tt({map:N_(h),alphaTest:.37,side:Ct}));let a=$u((h,b)=>{let w=h.createLinearGradient(0,0,b,0);for(let[v,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(v,"rgba(255,255,255,"+_+")");h.fillStyle=w,h.fillRect(0,0,b,b),h.globalCompositeOperation="destination-in";let m=h.createLinearGradient(0,0,0,b);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),h.fillStyle=m,h.fillRect(0,0,b,b)}),l=$u((h,b)=>{let w=h.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),h.fillStyle=w,h.fillRect(0,0,b,b)});function c(h,b){return o(s,new Tt({map:h,transparent:!0,opacity:b,blending:oi,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),p=o(s,new Tt({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new Et,x=new Ye,y=O_(i);function g(h,b,w,m,v,_=1,A=1,T=0,S=0,M){d.position.set(b,w,m),d.rotation.set(T,v,S,"YXZ"),d.scale.set(_,A,1),d.updateMatrix(),M!==void 0&&h.setColorAt(h.count,x.setHex(M)),h.setMatrixAt(h.count++,d.matrix)}return(h,b,w)=>{for(let m of n)m.count=0;if(y(h,b,w),!h.test){for(let m=b.cursor||0;m<Bn.length;m++){let{x:v,s:_,kind:A}=Bn[m],T=_-b.s;if(T>196)break;if(T<0||A==="barrel"&&h.spent.includes(m))continue;let S=Le(v,_),M=-Math.atan(Oi(_)),C=Di[A],I=-_,E=rs(M),R=Br(M),U=Math.atan(Le(v-R*.5,_+E*.5)-Le(v+R*.5,_-E*.5)),O=Math.atan(Le(v+E*.5,_+R*.5)-Le(v-E*.5,_-R*.5));g(e[A],v,S,I,M,1,1,U,O),g(p,v,S+.048,I,M,3.65,2.72,-Li*.5+U,O);let X=Math.atan2(b.x-v,T+9),H=Be((T-30)/95,0,1),me=Be(T/9,.035,1);if(C){let Y=1+.09*Br(h.t*6.3+m),ce=2.61+H*1.16,se=(1.44+H*1.5)*me;g(f,v,S+1.05+3.6*me,I,X,1.62*Y*me,7.2*me,0,0,C),g(u,v,S+ce,I,X,se*2.9*Y,se*2.9*Y,0,0,C),g(t[A],v+.15*Br(X),S+ce,I+.15*rs(X),X,se,se),g(u,v,S+.075,I,M,4.5,4,-Li*.5+U,O,C),g(t[A],v+.654*Br(M),S+.547,I+.654*rs(M),M,.522,.522)}else{let Y=(.92+1.32*H)*me;g(t.danger,v,S+1.98+H*.78,I,X,Y,Y)}}for(let[m,,v]of Si){let _=m-v*.57;if(!(_<b.s-12||_>b.s+212))for(let A of[-1,1]){let T=It(_)+A*(on(_)+.38),S=Le(T,_),M=-Math.atan(Oi(_-27))-.18*A;g(e.jump,T,S,-_,M),g(t.jump,T+.068*Br(M),S+2.82,-_+.068*rs(M),M,1.32,2.64)}}}for(let m of n)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}function z_(){let e=new Uint8Array(16384),t=2389,n=Float32Array.from(e,()=>(t=t*16807%2147483647)/2147483647),r=(a,l,c)=>n[(l&c)*128+(a&c)],s=(a,l,c)=>a+(l-a)*c*c*(3-2*c);for(let a=0;a<e.length;a++){let l=0;for(let c=0;c<5;c++){let u=16>>c,f=a%128/u,p=(a>>7)/u,d=f|0,x=p|0,y=128/u-1;l+=s(s(r(d,x,y),r(d+1,x,y),f-d),s(r(d,x+1,y),r(d+1,x+1,y),f-d),p-x)*(.51/2**c)}e[a]=255*l}let o=new Pn(e,128,128,Bo);return o.wrapS=o.wrapT=In,o.magFilter=o.minFilter=jt,o.needsUpdate=!0,o}var k_;function A1(){let i=xr().points,e=24,t=3*e,n=new si().copy(new Vt(1,1)),r=new un(new Float32Array(3*t),3),s=new un(new Float32Array(4*t),4);n.setAttribute("centerPoint",r),n.setAttribute("info",s);let o=new At({uniforms:{mist:{value:k_??=z_()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec3 centerPoint;
   attribute vec4 info;
   varying vec3 state;
   varying vec2 coord;
   uniform float hood;
   void main(){
    vec4 p=modelViewMatrix*vec4(centerPoint,1.);
    float t=info.y;
    state=vec3(t,info.z,info.w*smoothstep(.24,1.02,-p.z)*mix(1.,.9,hood));
    coord=uv-.5;
    p.xy+=position.xy*info.x;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   varying vec3 state;
   varying vec2 coord;
   uniform sampler2D mist;
   void main(){
    float age=state.x, a=state.y+age*1.15;
    vec2 u=mat2(cos(a),sin(a),-sin(a),cos(a))*coord;
    float n=texture2D(mist,u*.58+vec2(state.y,age*.26)).r;
    n+=.52*(texture2D(mist,u*1.36+vec2(.47*age,state.y*.39)).r-.5);
    float r=length(coord)+.30*(.5-n);
    float alpha=state.z*smoothstep(.0,.085,age)*(1.-smoothstep(.15,1.,age))*(1.-smoothstep(.05,.49,r));
    if(alpha<.004)discard;
    vec3 ink=mix(vec3(.017,.014,.012),vec3(.27,.235,.205),clamp(.18+.41*age+.78*(n-.5)-.55*state.z,0.,1.));
    gl_FragColor=vec4(ink,alpha);
    #include <colorspace_fragment>
   }`}),a=new nt(n,o);a.frustumCulled=!1,a.renderOrder=5,a.name="Damage vent trails";let l=[0,0,0],c=null;function u(f,p,d){let x=c===null?1:Math.max(0,f.clock-c);c=f.clock,o.uniforms.hood.value=Number(d);let y=0;for(let g=0;g<3;g++){let[h,b,w]=i[g],m=g-1,v=Math.min(1,Math.max(0,(f.damage[g]-5)/19));l[g]+=(v-l[g])*(1-Math.exp(-x*8));let _=l[g];if(!(_<.015))for(let A=0;A<e;A++){let T=(f.clock*1.38+8+A/e+g*.34)%1,S=A*4.43+g*2.4,M=Math.sin(15*T+S)*.045+Math.cos(T*6+S)*.18*T,C=T*(.55+Math.min(5.8,p.v*.114))*(.33+.67*Math.min(1,T*2.5)),I=m*(.48*C+.29*T)-p.steer*T*.6+M,E=T*(1.21+_*1.72+.28*Math.sin(S))+.065*Math.sin(S+T*9)*T;r.setXYZ(y,h+I,b+.057+E,w+.018+C),s.setXYZW(y,.14+.11*_+T*(.6+1.2*_),T,S,(.15+.56*_)*Math.sqrt(_)),y++}}a.visible=!!y&&!p.out,n.instanceCount=y,r.needsUpdate=s.needsUpdate=!0}return{attach(f,p,d){i=xr(p,d).points,c=null,l.fill(0),f.children[0].add(a)},detach(){a.removeFromParent()},update:u}}var V_=new Ri(1,1,1,1,.16),G_=new pt({roughness:.46,metalness:.32}),H_=15266556,dd=1203656,E1=9609137,ca=1055014,W_=new V(0,1,0),C1=[-1,1];function R1(){let i=new bt,e=new dn(V_,G_,38);i.name="42 \xB7 Rival",e.frustumCulled=!1,e.castShadow=!0,i.add(e);let t=new V,n=new V,r=new Et,s=new Ye,o=0;function a(f){r.updateMatrix(),e.setMatrixAt(o,r.matrix),e.setColorAt(o++,s.setHex(f))}function l(f,p,d,x,y,g,h){r.position.set(p,d,x),r.scale.set(y,g,h),r.quaternion.identity(),a(f)}function c(f,p,d,x,y,g,h,b){t.set(p,d,x),n.set(y,g,h),r.position.lerpVectors(t,n,.5),r.scale.set(b,t.distanceTo(n),b),r.quaternion.setFromUnitVectors(W_,n.sub(t).normalize()),a(f)}function u(f,p,d,x){o=0;let y=.013*Math.sin(f*23)*x,g=.204+y-.028*p;l(dd,0,g,0,.29,.135,.234),l(ca,0,g,.098,.202,.117,.111),l(H_,0,g+.11,-.019,.296,.127,.166),l(ca,0,g+.11,-.105,.26,.088,.022),l(E1,0,g+.11,.066,.18,.042,.014),c(ca,-.11,g+.09,.035,-.168,g+.25,.095,.012),l(f%1.2<.46?16729105:6366484,-.168,g+.25,.095,.036,.036,.036);for(let w of C1){l(7666943,w*.061,g+.117,-.12,.063,.035,.014);for(let m of C1){let v=Math.sin(18*f)*w*m*x,_=w*.25,A=m*.183+.051*v,T=.025+.05*Math.max(0,v);c(ca,w*.093,g,m*.057,_,g+.013,A,.051),l(dd,_,g,A,.08,.064,.075),c(E1,_,g,A,_*1.22,T,A,.042),l(ca,_*1.22,T,A,.083,.062,.09)}}let h=-.196-.16*p,b=.396-.354*p;c(dd,.136,g,0,.19,.174,-.105,.066),c(14129493,.19,.174,-.105,.04,b,h,.032),l(ca,.04,b,h,.137,.097,.099),e.count=o,e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0}return{group:i,update:u}}var ju=V,{sin:En,cos:ss,PI:Vs}=Math,I1=new ju(0,1,0),Ki=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function ua(i,e){let t=Math.abs(i),n=1.132+.049*(e+1.32)-.022*Ki((t-.25)/.31),r=Ki((.355-t)/.055)*Ki((e+1.2)/.062)*Ki((-.51-e)/.08);return n+(1.216-n)*r+.71*Math.max(0,e+.43)*Ki((.78-t)/.24)}function Qu(){let i=new bt;i.name="42";function e(P,ue=.55,pe=.34){return new pt({color:P,metalness:ue,roughness:pe})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new Tt({color:5303551}),f=new Tt({color:16121855}),p=new Tt({color:16731672}),d=new Map;function x(P,ue=0,pe=0,Re=0){let _e=new bt;return _e.position.set(ue,pe,Re),P.add(_e),_e}function y(P,ue,pe,Re,_e,Ce){let Pe=new nt(ue,pe);return Pe.position.set(Re,_e,Ce),P.add(Pe),Pe.castShadow=!pe.isMeshBasicMaterial,Pe.receiveShadow=!0,Pe}function g(P,ue){return d.has(P)||d.set(P,ue()),d.get(P)}function h(P,ue,pe,Re,_e,Ce,Pe,Ie,Ze=0){let je=Ze?g([Ce,Pe,Ie,Ze].join(),()=>new Ri(Ce,Pe,Ie,2,Ze)):g("cube",()=>new an),z=y(P,je,ue,pe,Re,_e);return Ze||z.scale.set(Ce,Pe,Ie),z}function b(P,ue,pe,Re,_e,Ce,Pe,Ie="y",Ze=16){let je=y(P,g("tube"+Ze,()=>new sr(1,1,1,Ze)),ue,pe,Re,_e);return je.scale.set(Ce,Pe,Ce),Ie==="x"&&(je.rotation.z=Vs/2),Ie==="z"&&(je.rotation.x=Vs/2),je}function w(P,ue,pe,Re,_e,Ce){let Pe=y(P,g("sphere",()=>new pn(1,18,12)),ue,pe,Re,_e);return Pe.scale.setScalar(Ce),Pe}function m(P,ue,pe){P.position.copy(ue),P.scale.y=P.position.distanceTo(pe),P.quaternion.setFromUnitVectors(I1,v.subVectors(pe,ue).normalize())}let v=new ju;function _(P,ue,pe=t){let Re=x(P);return b(Re,s,0,.5,0,ue*.65,1),b(Re,r,0,.42,0,ue,.67),b(Re,pe,0,.36,0,ue*1.08,.42),b(Re,l,0,.68,0,ue*1.09,.065),Re}let A=x(i),T=x(A),S=x(T,0,.148,-.028);b(T,r,0,-.101,0,.077,.081),b(T,s,0,-.114,0,.083,.015),h(T,o,0,0,0,.202,.185,.161,.042),h(T,t,0,.009,-.027,.211,.153,.148,.035),h(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let P=0;P<4;P++)h(T,P===3?n:u,-.029+.019*P,-.061,-.109,.011,.015,.003);h(T,r,0,.015,.081,.16,.14,.056,.012);for(let P=-2;P<=2;P++)h(T,s,0,.019+P*.018,.109,.113,.007,.013);for(let P of[-1,1])b(T,l,P*.076,.01,.084,.019,.143),b(T,o,P*.076,.054,.084,.022,.019),b(T,s,P*.112,.025,0,.039,.048,"x"),b(T,r,P*.14,.025,0,.035,.012,"x");b(T,r,0,.102,-.025,.058,.071),b(T,l,0,.105,-.025,.062,.016),h(S,r,0,.035,0,.291,.145,.143,.036),h(S,t,0,.059,.013,.31,.141,.142,.038),h(S,n,0,.108,-.041,.311,.026,.114,.012),h(S,r,0,.074,.083,.195,.052,.012,.005);for(let P=-3;P<=3;P++)h(S,P===-3?p:P===3?u:o,P*.023,.073,.09,.012,.026,.004);let M=[];for(let P of[-1,1]){let ue=x(S,P*.073,.032,-.066);b(ue,r,0,0,0,.072,.065,"z",32),b(ue,s,0,0,-.028,.065,.018,"z",32),b(ue,o,0,0,-.039,.059,.009,"z",32),b(ue,c,0,0,-.044,.053,.009,"z",32);let pe=x(ue,0,0,-.049);M.push(pe),b(pe,u,0,0,0,.034,.006,"z",32),b(pe,r,0,0,-.004,.026,.005,"z",32),b(pe,c,0,0,-.007,.018,.005,"z"),w(pe,f,-.011,.014,-.011,.008),w(pe,f,.007,-.004,-.011,.003),h(ue,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=P*.089,b(S,o,P*.155,.038,.009,.042,.025,"x"),b(S,s,P*.17,.038,.009,.028,.013,"x"),b(S,r,P*.18,.038,.009,.012,.013,"x",6)}let C=x(T,-.095,.069,.108);b(C,s,0,.034,0,.018,.042);for(let P=0;P<6;P++)b(C,r,0,.061+P*.009,0,.013,.006);b(C,s,0,.202,0,.004,.222),b(C,r,0,.313,0,.012,.031);let I=new Tt({color:16729606}),E=w(C,I,0,.34,0,.019),R=w(C,new Tt({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),U=["101101111001001","111001111100111"];function O(P,ue,pe,Re,_e){for(let Ce=0;Ce<2;Ce++)for(let Pe=0;Pe<15;Pe++)U[Ce][Pe]==="1"&&h(P,f,ue-(Ce*4+Pe%3-3)*_e,pe+(2-Math.floor(Pe/3))*_e,Re,_e*1.02,_e*1.02,.002)}h(T,n,0,.021,-.102,.113,.091,.012,.004),O(T,0,.021,-.11,.012),h(S,n,0,.114,-.1,.081,.049,.009,.004),O(S,0,.114,-.106,.008);let X=[];for(let P of[-1,1])for(let ue of[-1,1]){let pe=x(A);pe.name="Grip "+P+" "+ue,pe.rotation.y=-P*(ue<0?.54:2.43),h(pe,a,0,.011,0,.083,.022,.103,.008),h(pe,t,0,.027,0,.08,.028,.091,.009);for(let _e of[-1,1])h(pe,s,.023*_e,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(pe,r,0,.049,0,.023);let Re=x(A);b(Re,o,0,0,0,.033,.054,"x"),b(Re,s,P*.028,0,0,.022,.013,"x"),b(Re,r,P*.037,0,0,.011,.006,"x",6),X.push({s:P,front:ue,foot:pe,knee:Re,upper:_(A,.019,o),lower:_(A,.021)})}let H=.85;A.scale.setScalar(H);let me=x(i),Y=e(1645342,.025,.76),ce=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];y(me,new Wi(ce.map(([P,ue])=>new Ge(P,ue)),48),Y,0,0,0);let se=e(16777215,.02,.53),te=256,ge=512,re=new Uint8Array(te*ge*4);for(let P=0;P<ge;P++)for(let ue=0;ue<te;ue++){let pe=ue/te*Vs*2,Re=(P*te+ue)*4,_e=pe*17+.74*En(P*.021+2*pe)+.12*ss(P*.013+6*pe),Ce=9*En(_e)+5*En(_e*3+.38)+2*En(_e*6)+4*ss(pe*32+P*.014)+5*ss(pe*87+P*.07);re.set([196+Ce,135+Ce,72+Ce,255],Re)}se.map=new Pn(re,te,ge),se.map.colorSpace=Pt,se.map.magFilter=jt,se.map.minFilter=fh,se.map.generateMipmaps=!0,se.map.needsUpdate=!0;let q=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];y(me,new Wi(q.map(([P,ue])=>new Ge(P,ue)),32),se,0,0,0).rotation.x=Vs/2;let k=[];for(let P of[-1,1]){let ue=x(i),pe=x(i);b(pe,o,0,0,0,.032,.054,"x"),b(pe,l,P*.03,0,0,.024,.012,"x"),h(ue,r,0,0,0,.069,.054,.061,.014);for(let Re=-1;Re<=1;Re++)h(ue,s,-P*.014,.011,Re*.023,.056,.031,.019,.005),h(ue,o,-P*.041,-.004,Re*.023,.018,.027,.019,.005);h(ue,t,P*.029,0,0,.025,.05,.06,.009),h(ue,n,0,.034,0,.069,.02,.073,.009);for(let Re=-1;Re<=1;Re++)h(ue,t,-P*.024,.03,Re*.023,.033,.014,.019,.004),b(ue,r,P*.031,.016,.021*Re,.006,.016,"x",8);h(ue,u,P*.018,.045,0,.006,.003,.05),b(pe,n,P*.025,0,0,.034,.013,"x"),b(pe,s,P*.036,0,0,.017,.008,"x",8),k.push({hand:ue,elbow:pe,s:P,upper:_(i,.022,o),fore:_(i,.024)})}let oe=[];for(let P=0;P<18;P++){let ue=h(i,P%3?n:f,0,0,0,.003,.025,.003);ue.material=P%3?p:f,ue.castShadow=!1,oe.push(ue)}let de=new Ts(16752949,0,.73,2);de.position.set(.037,.075,-.36),i.add(de);let Se=new ju,Me=new ju;function fe(P,ue,pe,Re,_e=0,Ce){let{progress:Pe=1,dx:Ie=0,dz:Ze=0}=Ce||{},je=Math.hypot(Ie,Ze),z=Math.max(2,Math.round(je/.176)),D=Pe*z,ie=Re*Ki(Pe*8)*Ki((1-Pe)*8),G=pe?En(P*15)*Re:En(D*2*Vs)*ie,ne=je?ie*Ie/je:0;A.visible=!pe,pe?(T.position.set(.014*G,.342-.044*ue+.012*Re*ss(P*30)+.003*En(P*4),-.05*ue),T.rotation.set(-.13*ue-.08*Re,.12*G,.058*G)):(T.position.set(.019*G+.022*ne,.215-.034*ue-.018*ie+.006*ie*ss(D*4*Vs)+.003*En(P*4),-.035*ue-.015*ie),T.rotation.set(-.36-.1*ue-.1*ie,.09*G-.24*ne,.078*G-.055*ne),S.position.set(0,.123,-.067),S.rotation.set(.25-.14*ue+.038*En(P*5),.12*En(P*3.4)-.26*ne,-.06*G+.04*En(P*3)));let K=P%1.4,we=K<.14||K>.24&&K<.35||_e>0;I.color.setHex(we?16736272:7673607),R.visible=we,E.scale.setScalar(we?.021:.017),_e&&(T.position.y+=.016*_e,T.rotation.z+=.115*En(P*13)*_e,S.rotation.y+=.27*ss(P*13)*_e),C.rotation.set(.86+.31*ie+.12*En(P*17),0,.15*En(P*12));for(let Te of M)Te.position.x=.009*En(P*3.4),Te.position.y=-.005-.006*ue,Te.scale.y=1-.92*Math.pow(Math.max(0,ss(P*2.6)),170);for(let{s:Te,front:j,foot:ee,knee:he,upper:ze,lower:Oe}of X){let Ue=(Te*j>0?.5:0)+(j>0?.055:0),L=Math.floor(D-Ue),F=(D-Ue-L)/.415,B=L<=0?0:L>=z?1:Ki((L+Ue-.29)/z),J=L<0?0:L>=z-1?1:Ki((L+Ue+.71)/z),$=(B+(J-B)*Ki(F)-Ki(Pe))*i.scale.x,Z=L>=0&&L<z&&F<1?.081*En(Vs*F)**2:0,W=.264*Te+$*Ie,Q=.169*j+$*Ze,De=i.position,ve=ua(De.x+W,De.z+Q)-De.y;ee.position.set(W/H,ve/H+Z,Q/H),ee.rotation.x=j*(.052+Z*3),Se.set(.072*Te,-.076,.05*j).applyQuaternion(T.quaternion).add(T.position),he.position.lerpVectors(Se,ee.position,.53),he.position.x+=.132*Te,he.position.z+=.085*j,he.position.y+=.175+.42*Z-.022*ue-.014*ie,m(ze,Se,he.position),Me.copy(ee.position),Me.y+=.049,m(Oe,he.position,Me)}if(pe)me.position.set(.038+.087*(1-ue),.109+.286*(1-ue)+.008*G+.17*_e,-.364+.089*(1-ue)),me.rotation.set(.96-1.04*ue+.59*_e,.41,0,"YXZ");else{let Te=1-ue;me.position.set(.038+.135*Te,.109+(.201-.073*ie)*Te+.008*G+.117*_e,-.364+.048*Te),me.rotation.set((.77-.28*ie)*Te-.08+.54*_e,.41,0,"YXZ")}for(let{s:Te,elbow:j,hand:ee,upper:he,fore:ze}of k){if(Se.set(Te*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),pe||Se.multiplyScalar(H),Te===1)ee.position.set(.013,0,.215).applyQuaternion(me.quaternion).add(me.position),ee.quaternion.copy(me.quaternion),pe?j.position.set(.231,.239-.091*ue,-.039+.024*G):j.position.set(.215,.18-.039*ue-.045*ie,-.051+.02*G);else if(pe)ee.position.set(-.148,.058+.054*(1-ue)+.023*G,-.241+.048*G),ee.rotation.set(-.24+.09*G,.4,.76),j.position.set(-.235,.216-.057*ue,-.071+.025*G);else{let Ue=-.226+.076*ie,L=i.position;ee.position.set(-.12,.036+ua(L.x+-.12,L.z+Ue)-L.y+.072*ie,Ue),ee.rotation.set(-.08,.28,.15+.27*ie),j.position.set(-.192,.149-.044*ue,-.067+.018*G)}m(he,Se,j.position),m(ze,j.position,ee.position)}let be=Math.max(0,ue*10-9);de.intensity=.19*be;for(let Te=0;Te<oe.length;Te++){let j=oe[Te],ee=(P*7+.378*Te)%1,he=Te*2.4;j.visible=be>.005,j.visible&&(v.set(ss(he),.5+En(Te*21)*.4,En(he)),j.position.copy(v).multiplyScalar(ee*.19).add(Se.set(.038,.018-.049*ee*ee,-.365)),j.quaternion.setFromUnitVectors(I1,v.normalize()),j.scale.set(.003,.028,.003).multiplyScalar(be*(1-ee)))}}return fe(0,0,!1,0),{group:i,update:fe}}var{sin:pd,cos:P1,PI:D1}=Math,tf=12764614,X_=7767960,ef=1053978,md=2632238,q_=1394846,L1=i=>i>=24?4:i>=16?3:i>=8?2:i>0?1:0;function Y_(){let i=new pt({vertexColors:!0,metalness:.56,roughness:.33}),e=zt(),t=zt();e.box(md,0,-.037,0,.294,.073,.216),e.box(ef,0,-.084,0,.239,.052,.174),e.box(ef,0,.003,0,.314,.015,.235);for(let o of[-1,1]){e.box(X_,o*.15,.014,0,.016,.014,.233),e.box(md,0,.014,o*.111,.292,.014,.016),e.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let a=-1;a<=1;a++)e.box(tf,o*.087,.018,a*.07,.025,.014,.01),e.box(3618102,o*.12,.014,a*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)e.box(5985360,0,.014,o*.021,.134,.01,.009);e.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),e.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let n=e.finish(i);t.put(new Ri(.304,.016,.225,1,.007),10794178,0,.031,0),t.box(ef,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)t.box(4016470,0,.046,o*.032,.174,.006,.027,.33),t.box(tf,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){t.box(q_,o*.114,.04,0,.031,.003,.208);for(let a of[-.084,.084]){let l=o*.127;t.bar(md,.014,[l,.04,a],[l,.043,a],12),t.bar(tf,.009,[l,.043,a],[l,.05,a],6),t.bar(ef,.004,[l,.05,a],[l,.0505,a],6)}for(let a=-1;a<=1;a++)t.box(16687665,o*.114,.043,.018*a,.028,.002,.008,0,-.36*o)}let r=t.finish(i);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let a=r.clone();a.geometry=r.geometry.clone();let{position:l,color:c}=a.geometry.attributes;for(let u=0;u<l.count;u++){let f=l.getX(u),p=l.getZ(u),d=Be((f-p*.63-.015)/.19,0,1),x=Be((-.04-f-p*.37)/.12,0,1),y=1-o*(.22+.47*d+.2*x);l.setXYZ(u,f-o*.045*d,l.getY(u)+o*(.132*d-.016*x),p+.014*o*d),c.setXYZ(u,c.getX(u)*y,c.getY(u)*y*y,c.getZ(u)*y*y)}a.geometry.computeVertexNormals(),s.push(a)}return{skins:s,coreMesh:n}}var Z_;function U1(i){let{skins:e,coreMesh:t}=Z_??=Y_(),n=[],r=new Qt,s=new Qt,o=new V,a=new V,l=new an(.116,.006,.011),c=new Ms(.193,.199,40).rotateX(-D1/2),u=new an(.026,.011,.187),f=new an(.056,.023,.103),p=new pt({color:tf,metalness:.65,roughness:.31});for(let h=0;h<3;h++)for(let b of[!1,!0]){let w=h-1,m=new bt,v=e[0].clone();m.name=(b?"Tail guard ":"Hood armor ")+h;let _=new Tt({color:5701083}),A=new nt(l,_);A.position.set(0,.025,.111);let T=b?null:new nt(c,_);T&&(T.position.y=.088,m.add(T)),m.add(t.clone(),v,A);let S=[-1,1].map(C=>{let I=new nt(u,p);return I.position.set(.11*C,.032,0),I.rotation.y=.22*C,m.add(I),I});i.add(m);let M=[];for(let C=0;C<4;C++){let I=C?new nt(f,p):e[3].clone();I.visible=!1,I.scale.copy(m.scale),i.add(I),M.push({mesh:I,velocity:new V,origin:new V,born:-10})}n.push({i:h,rear:b,anchor:m,lid:v,led:A,halo:T,clamps:S,signal:_,debris:M,side:w||(b?1:-1),prior:null,change:-10,repair:!1})}function d(h,b,w,m){let{anchor:v,side:_,rear:A,debris:T}=h;for(let S=m?0:1;S<T.length;S++){let M=T[S];M.born=w,M.origin.copy(v.position).applyQuaternion(r).add(o),M.velocity.set(_*(A?1.74:3.14)*(1+.53*S),A?5.2+S*.84:8.5+S*.76,(A?5:3)+S*.7),M.velocity.applyQuaternion(r),M.velocity.x+=b.vx+pd(b.yaw)*b.v*.69,M.velocity.y+=b.vy,M.velocity.z-=P1(b.yaw)*b.v*.69}}function x(h,b){let w=h.clock;o.set(b.x,b.y,-b.s),r.setFromEuler(y.set(b.pitch,-b.yaw,b.roll,"YXZ")),s.copy(r).invert();for(let m of n){let{i:v,side:_,rear:A,anchor:T,lid:S,led:M,halo:C,signal:I,prior:E}=m,R=h.damage[v],U=L1(R);E!==null&&R!==E&&(m.change=w,m.repair=R<E,R>E&&L1(E)<U&&U>=2&&d(m,b,w,U===4)),m.prior=R;let O=w-m.change,X=Be(1-O/.21,0,1),H=U===3;if(S.visible=U!==4,S.visible){S.geometry=e[U].geometry;let ce=H?(.064+.044*Math.min(1,b.v/40))*pd(w*32+v):0;S.rotation.z=_*(ce+U*.014+X*.081*P1(O*52)),S.rotation.x=H?-.101+ce:0,S.position.y=(H?.025:U*.003)+X*.018,S.scale.x=_}let me=Be(1-(R-24)/(v===1?12:8),0,1);for(let ce of m.clamps)ce.visible=U===4&&me>0,ce.visible&&(ce.scale.z=me,ce.position.z=.093*(1-me),ce.position.y=.032+X*.016);let Y=h.active&&h.panel===v;C&&(C.visible=Y,C.scale.setScalar(1+X*.075)),M.position.y=U===4?.025:.054,I.color.setHex(X>.4?m.repair?9109423:16775340:Y?16755481:U>1?16728085:U?16757832:5629183),U>1&&!Y&&I.color.multiplyScalar(.66+.34*pd(14*w));for(let ce=0;ce<m.debris.length;ce++){let{mesh:se,origin:te,velocity:ge,born:re}=m.debris[ce],q=w-re;if(se.visible=q>=0&&q<1.72,!!se.visible){if(a.copy(te).addScaledVector(ge,q),a.y-=7.2*q*q,a.y<Le(a.x,-a.z)){se.visible=!1;continue}se.position.copy(a).sub(o).applyQuaternion(s),se.rotation.set(T.rotation.x+q*(10+3*ce),_*q*5,q*_*(8+ce))}}}}let y=new Sn;function g(h=3,b=2){let{points:w,size:m,angle:v,tail:_}=xr(h,b),[A,T,S,M,C,I,E]=_;for(let{i:R,rear:U,anchor:O,debris:X}of n){let H=R-1;U?(O.position.set(H*A,H?T:M,H?S:C),O.rotation.set(D1/2,H*.085,0,"YXZ"),O.scale.set(H?I:I*1.116,1.3,H?E:E*1.19)):(O.position.set(...w[R]),O.rotation.x=(H?-.088:-.173)-v,O.scale.setScalar(m));for(let me of X)me.mesh.scale.copy(O.scale)}for(let R of n){R.prior=null,R.change=-10;for(let U of R.debris)U.mesh.visible=!1,U.born=-10}}return{reset:g,update:x}}function J_(i,e=3,t=2){let n=i.children[0],r=n.getObjectByName("Hood cradle");if(!r)return;let s=n.getObjectByName(t===2?"Siege launcher":"Heavy receiver");if(!s)return;let o=s.parent,a=xr(e,t).roof;return r.userData.pivotY??=o.position.y,r.position.set(0,a-r.userData.pivotY,.62),o.position.set(0,a,.62),s}function F1(i=Qu){let e=new bt,t=i(),n=U1(e),r=new bt;e.name="Repair deck",r.add(t.group),e.add(r);let s=[[-.13,-.34],...On.map(([d,x])=>[d-.038,x+.36])],o,a,l,c;function u(d,x=3,y=2){o=J_(d,x,y),a=xr(x,y),l=x===3&&y===2,c=x===0,s[0][1]=l?-.34:x===3&&(y===0||y===3)?-.56:-.79,r.position.set(...a.offset),r.rotation.x=-a.angle,r.scale.setScalar(a.size),n.reset(x,y),d.children[0].add(e),e.visible=!1}function f(d,x,y=!0){if(o&&(o.visible=!0),e.visible=y&&!x.out&&!x.reboot,!e.visible||(t.group.visible=d.active&&!x.done,n.update(d,x),!t.group.visible))return;let{panel:g,elapsed:h,travel:b,hit:w,from:m}=d,[v,_]=s[m+1],[A,T]=s[g+1],S=A-v,M=T-_,C=b*b*(3-2*b),I=v+S*C,E=_+M*C;t.group.position.set(I,ua(I,E),E),t.update(h,w,!1,b<1?1:0,0,{progress:b,dx:S,dz:M})}function p(d,x,y,g){o&&(o.visible=!1);let h=Be((1.32-y)/.9,0,1),b=1-Be(g/.72,0,1),w=t.group.position.x*(.06+.94*h)+.1*(1-h);d.position.set(w,1.78+.04*b,-.25-(l?.18:.045)*b),r.localToWorld(d.position);let m=a.angle+(c?.074:0);x.set(w,1.78+.04*b-2.74+.64*b+a.angle*3.4,-10.25-(l?.18:.045)*b),r.localToWorld(x),c&&(e.worldToLocal(d.position),d.position.z=-.68,e.localToWorld(d.position)),d.fov=69+20*h+5*b+m*24}return{attach:u,detach(){o&&(o.visible=!0),o=null,e.removeFromParent()},update:f,view:p}}var{min:K_,max:da,abs:vi,sin:ln,cos:ji,PI:rf}=Math,Ui=i=>(i=Be(i,0,1),i*i*(3-2*i)),fa=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function $_(){let e=fa(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=Ui(o-c),p=Ui(a-u),d=l-1,x=c&d,y=c+1&d,g=(u&d)*32,h=(u+1&d)*32;return(n[g+x]*(1-f)+n[g+y]*f)*(1-p)+(n[h+x]*(1-f)+n[h+y]*f)*p}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),p=(o*22+a*4)*rf*2/512+c*14+u*1.3+f*.62,d=(o*19+a*7)*rf*2/512+c*11+u*2.2,x=p+.31*ji(p)+.33*ln(d-p);t[l]=e()*255,t[l+1]=Be(125+ln(x)*83+ji(2*x+.7)*25+ln(d)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new Pn(t,512,512,Zn);return s.wrapT=s.wrapS=In,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=jt,s.minFilter=Ln,s.needsUpdate=!0,s}var j_=[.963,.963,1.036,.906,.897];function Q_(i){let e=1.42*ln(.039*i)+.47*ln(.102*i);return[-2.65+e+.84*ln(.061*i),2.65+e-.76*ln(.084*i),-6.02+1.82*ln(.026*i+.9)+.63*ln(.124*i+.21),6.13+1.78*ln(.043*i+2.45)+.74*ji(.112*i),3.6*ln(.031*i+.17)+.56*ji(.106*i)]}function e3(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Be(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),p=4*((a-1&r)*e+l),d=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(d,p,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(d,p,3,.72)}let o=new Pn(n,e,e,Zn);return o.wrapS=o.wrapT=In,o.anisotropy=4,o.minFilter=Ln,o.magFilter=jt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function t3(i){let e=new pt({roughness:.97,vertexColors:!0}),t={value:0},n=e3(i),r=new ws().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=nr,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function N1(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,p,d=1){let x=i.length/3,y=n.get(p);return y||(y=new Ye(p),n.set(p,y)),i.push(c,u,f),e.push(y.r*d,y.g*d,y.b*d),x}function s(c,u,f,p){t.push(c,u,f,c,f,p)}function o(c,u,f,p,d,x=1,y=1){s(r(...c,d,x),r(...u,d,x),r(...f,d,y),r(...p,d,y))}function a(c,u,f,p,d,x,y){let g=c-p/2,h=c+p/2,b=f-x/2,w=f+x/2,m=u+d;o([g,u,w],[h,u,w],[h,m,w],[g,m,w],y,.77),o([h,u,w],[h,u,b],[h,m,b],[h,m,w],y,.77),o([h,u,b],[g,u,b],[g,m,b],[h,m,b],y,.77),o([g,u,b],[g,u,w],[g,m,w],[g,m,b],y,.77),o([g,m,w],[h,m,w],[h,m,b],[g,m,b],y)}function l(c){let u=new ct;u.setAttribute("position",new tt(i,3)),u.setAttribute("color",new tt(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new nt(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var pr=[0];for(let i=1;i<=40;i++)pr.push(i*.3);for(let i=1;i<=7;i++)pr.push(12+i*6/7);for(let i=1;i<=72;i++)pr.push(18+i*1.75);for(let i=1;i<=31;i++)pr.push(144+i*2.4);for(let i=1;i<=6;i++)pr.push(218.4+i*3.6);for(let i=1;i<=12;i++)pr.push(240+8*2**i);pr.unshift(...pr.slice(1).reverse().map(i=>-i));function*n3(i,e,t){let n=pr.length,r=e/2,s=new ct,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),u=new Float32Array(o),f=new Float32Array(o*3),p=new Uint16Array(r*(n-1)*6),d=0;for(let g=0;g<=r;g++){g%10===0&&(yield);let h=i+g*2,b=It(h),w=on(h),m=Bi(h),v=Q_(h),_=h<500?46:1e3*Math.round(h/1e3),A=vi(h-_)<2.5&&_<=Cn;for(let T=0;T<n;T++){let S=pr[T],M=vi(S),C=b+S,I=Le(C,h);if(M<w){let U=0;for(let O=0;O<5;O++){let X=vi(vi(S-v[O])-j_[O]);U=da(U,Ui(1-X/.48)*(O<2?1:.66))}I-=.019*U*Ui(w-M)}let E=g*n+T;for(let U=0;U<4;U++)c[E*4+U]=v[U];u[E]=v[4],a[3*E]=C,a[3*E+1]=I,a[3*E+2]=-h,l[2*E]=S,l[2*E+1]=w;let R=.962+(1-Ui((M-156)/84))*(.052*ji(C*.19+h*.1)+.079*ln(I*.32+C*.04));if(M>16&&M<178&&m<.95){let U=0;for(let O of[7,17,29]){let X=C+O*.786,H=h+O*.618,me=Le(X,H)-I;U=da(U,Ui((me/O-.411)/.215))}R*=1-.44*U*Ui((M-16)/12)*Ui((178-M)/60)}if(A){let U=vi(C-It(_))-on(_)-1.38;R*=1-.64*Ui(1-Math.hypot(U*.57,(h-_)*.48))}if(f[3*E]=(.887-.076*m)*R,f[3*E+1]=(.484+.226*m)*R,f[3*E+2]=(.219+.328*m)*R,g&&T){let U=E-n-1,O=E-n,X=E-1,H=!1;if(M>13&&M<240){let me=a[U*3+1]+I,Y=a[O*3+1]+a[X*3+1];if(vi(me-Y)>.01){let ce=2*Le((C+a[U*3])*.5,h-1);H=vi(me-ce)>vi(Y-ce)}}H?(p[d++]=U,p[d++]=O,p[d++]=X,p[d++]=O,p[d++]=E,p[d++]=X):(p[d++]=U,p[d++]=O,p[d++]=E,p[d++]=U,p[d++]=E,p[d++]=X)}}}yield,s.setAttribute("position",new ut(a,3)),s.setAttribute("uv",new ut(l,2)),s.setAttribute("color",new ut(f,3)),s.setAttribute("grooves",new ut(c,4)),s.setAttribute("skid",new ut(u,1)),s.setIndex(new ut(p,1)),s.computeVertexNormals();for(let g of[0,r]){let h=i+g*2;for(let b=0;b<n;b++){let w=g*n+b,m=a[w*3],v=Le(m-.65,h)-Le(m+.65,h),_=Le(m,h+.65)-Le(m,h-.65),A=1/Math.hypot(v,1.3,_);s.attributes.normal.setXYZ(w,A*v,A*1.3,A*_)}}let x=s.attributes.normal.array;for(let g=0;g<x.length;g+=3){let h=.69*x[g]+.48*x[g+1]-.54*x[g+2],b=Ui((.43-h)/.48);f[g]*=1-.42*b,f[g+1]*=1-.43*b,f[g+2]*=1-.21*b}let y=new nt(s,t);return y.receiveShadow=!0,y}function i3(i){let e=new Ka({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function r3(i,e,t,n,r,s){let a=e()*6,l=[],c=.32+.54*e(),u=.83+.68*e(),f=e()*.42;for(let h=0;h<34;h++){let b=a+2*rf*(h+.34*e())/34,w=e()**4,m=.93+.078*ln(5*b)+.058*ji(7*b)+e()*.1-.17*w,v=.012*ln(b*3)+.03*e()-.08*w-f*Ui((.46+ln(b))*.9);l.push([ji(b)*m,ln(b)*m*u,v,.91+.15*e()-.51*w])}let p=.43+.19*e(),d=fa(t*713+n*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[p-.11,.9,10703669],[p-.05,.8,8404528],[p,.81,11757121],[p+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],y;for(let h=0;h<x.length;h++){let[b,w,m]=x[h],v=[],_=h>=2&&h<=6?d:e;for(let A=0;A<34;A++){let[T,S,M,C]=l[A],I=w*(1+da(0,b)*(c-.66))*(.96+.08*_())*s,E=r*(b+da(0,b)**2*M)+.34*(d()-.5);v.push(i.pt(t+T*I,E,n+S*I,m,C*(.84+d()*.32)))}if(h)for(let A=0;A<34;A++){let T=(A+1)%34;i.quad(y[T],y[A],v[A],v[T])}y=v}let g=i.pt(t,r*(.998-f*.2),n,13074515);for(let h=0;h<34;h++)i.tri(y[h],g,y[(h+1)%34])}function B1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let p=0;p<5;p++){let d=l+p*2*rf/5,x=s*(.69+e()*.52),y=ji(d)*x,g=ln(d)*x,h=i.pt(t+y,n-.31*s,r+g,o,.39);p||(f=h),i.pt(t+.61*y,n+c*(.56+.43*e()),r+.61*g,o,.97+e()*.23)}for(let p=0;p<5;p++){let d=f+p*2,x=f+(p+1)%5*2;i.quad(x,d,d+1,x+1),i.tri(x+1,d+1,u)}}function s3(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=ji(a)*c,p=ln(a)*c,d=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+p*.16,d,.3),i.pt(t+f*.16+u,n-.09,r+p*.16+u,d,.42),i.pt(t+f+.18*l,n+l,r+p,d,1.55))}}var $i=1384744,ha=16774104,dr=16733964,nf=6709849;function o3(i,e,t){let n=It(e)+t*(on(e)+.3),r=Le(n,e),s=-e,o=(Oi(e+16)-Oi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,ha),i.post(n,r+.79,s,.118,.31,.103,dr),i.post(n,r+.68,s,.111,.11,.105,$i),vi(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,nf);let a=Math.atan(Oi(e-16))+.22*t,l=(c,u,f=0)=>[n+c*ji(a)-f*ln(a),r+u,s+c*ln(a)+f*ji(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),ha),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),$i);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,$i);let a=(u,f)=>{let p=Be((u-3.52)*1.42,0,1),d=Be((u-1.21)/3,0,1);return[n+t*(f?.85-p*p*.8:.018),r+u,s+.11*ln(4*d+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[$i,ha,$i,dr,ha,dr,dr,dr,dr,dr];for(let u=1;u<l.length;u++){let f=l[u-1],p=l[u];i.panel(a(f,0),a(f,1),a(p,1),a(p,0),c[u-1])}}}function a3(i,e,t){let n=It(e),r=Le(n,e),s=on(e)+1.38,o=da(r,Le(n-s,e),Le(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=Le(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,$i),i.post(u,f-.94,a,1.39,1.19,1.19,$i),i.post(u,f-.94,a,1.13,1.38,.86,nf),i.post(u,f+.44,a,1.11,.84,.85,dr);for(let p=0;p<3;p++){let d=f+1.54+p*.66;i.panel([u-.51,d,a+.41],[u+.51,d+.41,a+.41],[u+.51,d+.72,a+.41],[u-.51,d+.31,a+.41],ha)}for(let p of[-1,1])i.post(u+p*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let p of[-1,1]){let d=u+c*p*1.39;i.post(d,Le(d,e)-.7,a,.056,o-Le(d,e)+3.4,.056,nf),i.post(d,Le(d,e)-.7,a,.161,.884,.161,$i),i.panel([d,o+1.41,a],[d+c*1.53,o+1.16,a-.43],[d+c*1.53,o+2.11,a-.43],[d,o+2.7,a],p>0?dr:$i)}}i.post(n,o,a,2*s+1.05,1.91,1.04,$i),i.post(n,o-.11,a,2*s+1.05,.12,1.04,dr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,nf),i.post(n,o-.17,a,2*s+.25,.07,.77,$i);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,ha);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===Cn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new wn(c);f.colorSpace=Pt,f.anisotropy=4,t.set(e,new Tt({map:f}))}let l=new nt(new Vt(K_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function gd(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],p;for(let d=0;d<=o;d++){let x=e+d*s,y=on(x)+r+.48*ln(d*.87),g=It(x)+t*y,h=-x,b=Le(g,x),w=d===u||d===o,m=.92-.36*n()-(w?.83:0),v=t*(.21*n()+(w?.57:0)),_=f.map(([A,T])=>[g+v*T-t*(A+.08),b+m+T,h+.18*T]);if(w||(i.post(g,b-.81,h,.143,m+1.23,.171,a),i.post(g,b+m+.306,h,.167,.095,.197,c),i.post(g-t*.134,b+m-.034,h,.142,.068,.072,2696997)),d&&d!==u+1){let A=n()>.5;for(let T=1;T<_.length;T++){let S=T===9||T===4?a:A&&T>5?c:l;i.panel(p[T-1],_[T-1],_[T],p[T],S,.64+.31*n(),.75+.33*n())}}p=_}}function l3(i){let e=new pt({vertexColors:!0,roughness:.92,side:Ct});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*c3(i,e,t,n,r){let s=N1(),o=fa(38708+i),a=!1,l=N1(),c=fa(i+9476),u=fa(8517+i),f=[],p=Bi(i),d=i<2e3||i>5900&&i<8100,x=fa(11689+i*23);i>=0&&i<Cn&&p<.65&&(i===0?(gd(l,19,1,x),gd(l,74,-1,x)):x()<(d?.67:.32)&&gd(l,i+7+x()*67,x()>.5?1:-1,x));for(let y of[-1,1]){for(let g=0;g<e;g+=12){let h=i+g;h>=0&&h<=Cn&&vi(h-46)>4&&vi(h-1e3*Math.round(h/1e3))>3&&o3(l,h,y)}if(yield,p<.5&&o()<(d?.81:.24)){let g=i+o()*e,h=It(g)+y*(d?164+o()*51:184+o()*65),b=d?41+o()*44:22+o()*26,w=d?2+Math.floor(o()*3):2;for(let m=0;m<w;m++){let v=h+y*o()*25,_=-g+o()*90-45,A=m===0?34+o()*19:14+o()*19;r3(s,o,v,_,b*(1-m*.17)+o()*3,A),a=!0}}for(let g=0;g<48;g++){g%16===0&&(yield);let h=i+c()*e,b=on(h)+.78+c()**2*19,w=It(h)+b*y,m=.11+c()**2*(b<on(h)+4?.29:.76);if(g%3===0&&p<.8){let v=2+c()*3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;s3(l,c,A,Le(A,T)-.045,-T,.15+c()*.77)}}else if(p<.5||c()>.57){let v=1+c()*2.3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;B1(l,c,A,Le(A,T)-m*.21,-T,m,c()>.42?10049332:12748883),m*=.47}}}}if(p<.7)for(let y=0;y<28;y++){y===14&&(yield);let g=i+u()*e,h=(u()>.5?-1:1)*(on(g)-1.73+u()*5.26),b=.047+u()**2*.102,w=5+u()*12;for(let m=0;m<w;m++){let v=g+(u()-.5)*4.3,_=It(v)+h+u()+u()-1,A=b*(.21+.81*u()**2);B1(l,u,_,Le(_,v)-A*.34,-v,A,u()>.41?9133888:11501914)}}for(let y=Math.ceil(i/1e3)*1e3;y<i+e;y+=1e3)y>=0&&y<=Cn&&f.push(a3(l,y===0?46:y,n));if(yield,a){let y=s.finish(r);y.castShadow=y.receiveShadow=!1,f.push(y),yield}return f.push(l.finish(t)),f}function O1(i){let e=$_(),t=t3(e),n=i3(e),r=l3(e),s=120,o=new Map,a=new Map,l=new Map;function*c(u){let f=u*s,p=yield*n3(f,s,t),d=yield*c3(f,s,r,a,n);return[p,...d]}return(u,f=It(u))=>{let p=Math.floor(u/s);for(let[y,g]of o)if(y<p-1||y>p+5){for(let h of g)i.remove(h),h.geometry.dispose();o.delete(y)}for(let y of l.keys())(y<p-1||y>p+5)&&l.delete(y);for(let y=p-1;y<=p+5;y++)if(!o.has(y)){l.has(y)||l.set(y,c(y));let g=l.get(y),h=g.next();if(y<=p+2)for(;!h.done;)h=g.next();if(h.done&&(o.set(y,h.value),i.add(...h.value),l.delete(y)),y>p+2)break}let d=f-It(u),x=Math.sign(d)*da(0,vi(d)-20)*Ui((vi(d)-20)/20);for(let y of o.values())for(let g of y)g.material===n&&(g.position.x=x)}}var{min:Sl,max:u3,abs:xd,sin:sf,cos:f3,hypot:h3,random:li}=Math;function d3(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),p=l-u,d=c-f;p=p*p*(3-2*p),d=d*d*(3-2*d);let x=u&255,y=u+1&255,g=(f&255)*256,h=(f+1&255)*256;return(s[g+x]*(1-p)+s[g+y]*p)*(1-d)+(s[h+x]*(1-p)+s[h+y]*p)*d}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,p=0,d=.77,x=2*u+o(u*3,f*3)*.62,y=2*f+o(f*3,u*3)*.62;for(let b=0;b<6;b++){p+=d*(o(x+23,y+16)-.5),d*=.57;let w=x;x=x*1.61-y*1.23,y=w*1.23+y*1.61}let g=u*u+f*f,h=u3(0,1-g);t[l*256+c]=Be((h+p*.92-.19)*h*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Be(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Be(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new Pn(e,256,256);return a.magFilter=jt,a.minFilter=Ln,a.generateMipmaps=!0,a.needsUpdate=!0,a}function z1(i,e,t){let n=t?9e3:1900,r=t?new ct:new si,s=t?ut:un,o=new s(new Float32Array(n*4),4).setUsage(Bt),a=new s(new Float32Array(n*4),4).setUsage(Bt),l=new s(new Float32Array(n*4),4).setUsage(Bt);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new ut(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new tt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new At({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new Ar(r,c):new nt(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,p=0;return{add(d,x,y,g,h,b,w,m,v,_,A){let T=f++%n;o.setXYZW(T,d,x,-y,e.clock.value-A),a.setXYZW(T,g,h,b,w),l.setXYZW(T,t?li()**.68:li(),m,v,_),p++},update(){if(!p)return;let d=Sl(n,f);t?r.setDrawRange(0,d):r.instanceCount=d;for(let x of[o,a,l])x.needsUpdate=!0;p=0},clear(){f=p=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function p3(i,e){let n=new ct,r=new Uint16Array(2200*6),s=new ut(new Float32Array(2200*12),3).setUsage(Bt),o=new ut(new Float32Array(2200*16),4).setUsage(Bt);for(let p=0;p<2200;p++){let d=p*4;r.set([d,d+1,d+2,d+2,d+1,d+3],p*6)}n.setIndex(new ut(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new At({transparent:!0,uniforms:e,depthWrite:!1,side:Ct,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new nt(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(p,d,x,y){let g=d.x+x*.302*d.cy,h=d.s-x*.302*d.sy;s.setXYZ(p,g,Le(g,h)+.023,-h),o.setXYZW(p,x,d.travel,e.clock.value,y)}return{add(p,d,x){let y=c++%2200*4;f(y,p,-1,x),f(y+1,p,1,x),f(y+2,d,-1,x),f(y+3,d,1,x),u=!0},update(){u&&(n.setDrawRange(0,Sl(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function k1(i){let e={cloud:{value:d3()},clock:{value:0},px:{value:720},pace:{value:new V},sun:{value:new V(42,29,-33).normalize()}},t=z1(i,e,!1),n=z1(i,e,!0),r=p3(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,p,d,x,y=f.i===0){if(p<=0)return;let g=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let h=sf(f.yaw),b=f3(f.yaw),w=f.model===1||f.model===3?1.37:1.327;y&&e.pace.value.set(f.vx,f.vy,-f.v*b);let m=Be((xd(f.x-It(f.s))-on(f.s)+2)/4,0,1),v=Be((f.vx-f.v*h)/6,-1,1),_=Be(xd(v)+xd(f.steer)*.42,0,1.35),T=Be(f.v/46,0,1.19)*(.86+m*.64+f.boost*.33+_*.44)*(1-Bi(f.s)*.66);for(let S=0;S<4;S++){let M=x?.[S],C=f.i*4+S,I=M?.d??(S<2?-1:1),E=M?.z??(S%2?w:-w),R=E>0,U=M?.contact,O=U?.x??f.x+I*.93*b-E*h,X=U?.s??f.s-E*b-I*.93*h,H=U?.y??Le(O,X),me=U?.load??1;if((U?U.gap>.052||me<=0:f.y-E*sf(f.pitch)+I*.93*sf(f.roll)-H>.237)||f.v<1.6&&!g){s[C]=null;continue}let ce=s[C],se=ce?h3(X-ce.s,O-ce.x):0;(se>9||ce&&X<ce.s)&&(ce=null);let te=ce?ce.travel+se:0,ge=(g||!ce&&(f.land>.135||me>1.48))&&e.clock.value-(a[C]??-1)>.16;ge&&(a[C]=e.clock.value);let re=s[C]={x:O,s:X,sy:h,cy:b,travel:te,y:H},q=Be(.42+.58*me+.21*I*v,.33,1.38);ce&&se>.002&&r.add(ce,re,(R?.84:.34)*(.78+m*.29+_*.21)*q);let k=(ce?se:Sl(f.v*p,.6))*q,oe=Sl(1.65,(R?1:.56)*T*q),de=Math.floor(li()+k*(y?7.6:d?2.9:1.17)*(R?1:.42)+(ge?y?18:d?9:4:0)),Se=d?Math.floor(li()+k*(y?68:7)*(R?1:.24)*(1+_*.33)+(ge?y?138:39:0)):0;for(let Me=0;Me<de+Se;Me++){let fe=Me>=de,P=fe||li()<(y?.71:R?.52:.37),ue=ce&&!ge?li():0,pe=(li()-.5)*.36,Re=O+(ce?(ce.x-O)*ue:0)+pe*b,_e=X+(ce?(ce.s-X)*ue:0)-pe*h,Ce=H+(ce?(ce.y-H)*ue:0),Pe=li(),Ie=(ge?1.85:.5+oe)*(.32+.68*Pe),Ze=P?(.17+.38*Pe)*f.v:0,je=(I*(R?3.2:3.85)+(li()-.5)*4.2+v*2.9)*Ie,z=(R?li()*6:li()*4-6)*Ie-Ze,D=je*b-z*h,ie=je*h+z*b,G=(fe?5.14:P?4.2:3.25)*Ie+Ze*sf(f.pitch),ne=fe?.23+.39*Pe:P?.29+.31*Pe:1.28+li()*.84,K=fe?.007+.025*li()**3:(P?.62:1.27)*(.64+li()*.66)*(ge?1.38:1),we=fe?.91:(P?.81:y?.263:.323)*Sl(1.2,oe+.14)*(d?1:1.18);(fe?n:t).add(Re,Ce+.095,_e,D,G,ie,ne,K,we,+P,(ge?0:ue-1)*p)}}}return{emit:u,clear:c,update(f,p){l||(l=i.children.find(d=>d.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=p,t.update(),n.update(),r.update()}}}var{PI:vd,sin:os,cos:wl,abs:pa,random:m3,max:mr,min:Gs}=Math,V1=V;function g3(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new wn(t);return n.colorSpace=Pt,n}function x3(i){let e=new ws().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new wn(s);c.mapping=Do,c.colorSpace=Pt,i.environmentIntensity=.24,i.environment=c});e.colorSpace=Pt,e.wrapS=nr;let t=new At({side:Dn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new nt(new pn(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function v3(i){let e=new bs(1,1,ar),t=new Ti(1,1,{depthTexture:e,samples:0,colorSpace:Pt}),n=new wo,r=new As(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Ge},focal:{value:0},motion:{value:0},seed:{value:0}},o=new At({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new nt(new Vt(2,2),o)),(a,l,c,u)=>{let{width:f,height:p}=i.domElement,d=f*p>36e5?0:Gs(2,i.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(f,p),s.px.value.set(1/f,1/p),s.focal.value=.5*p*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function G1(i,e,t=null){let n=new wo,r=new Rn(63,1,.14,1500),s=x3(n),o=O1(n),a=T1(n),l=k1(n),c=S1(n);n.fog=new Ha(16766629,.00345);let u=new Qa(16771271,3.2);n.add(u,u.target,new ja(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=el,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let f=g3(64,R=>{let U=R.createRadialGradient(32,32,1,32,32,32);U.addColorStop(0,"#fff"),U.addColorStop(.55,"#ffffffb0"),U.addColorStop(1,"#ffffff00"),R.fillStyle=U,R.fillRect(0,0,64,64)}),p=new dn(new Vt(1,1).rotateX(-vd/2),new Tt({map:f,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),d=new Et;p.frustumCulled=!1,p.instanceMatrix.setUsage(Bt),p.renderOrder=-1,n.add(p);let x=v3(e),y=M1(n),g=[],h=0,b=0,w=0,m=0,v=1,_=[],A=!1,T=0,S;function M(R,U=0,O=!1){v=1,m=0,T=0,O!==A&&(A=O,u.shadow.mapSize.setScalar(Gs(e.capabilities.maxTextureSize,O?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null);for(let X of _)X.bay.detach(),X.steam.detach();for(let X of g)n.remove(X.group,X.shade),X.shade.geometry.dispose(),X.shade.material.dispose(),X.dispose?.();if(y.reset(),l.clear(),w=b=h=0,g=R.list.map(X=>{let H=h1(X.model,X.i===U,X.i===U?X.shockColor:null,R.series||0,!!t&&X.i===U);return H.shade=new nt(new Vt(3.8,5.85,5,8).rotateX(-vd/2),new Tt({color:4661526,map:f,depthWrite:!1,transparent:!0})),n.add(H.group,H.shade),H}),R.service){let X=1;for(let H of R.list){if(!(R.services?.[H.i]??(H.i===U?R.service:null)))continue;let Y=g[H.i],ce=H.i===U?0:X++,se=_[ce]??={bay:F1(ce?R1:void 0),steam:A1()};se.bay.attach(Y.group,R.series,H.model),se.steam.attach(Y.group,R.series,H.model),Y.crew=se}S=_[0].bay}}let C=new V1,I=new V1;function E(R,U,O,X,H=null){let me=innerWidth,Y=innerHeight,ce=Gs(3840/me,2160/Y,(e.capabilities.maxTextureSize||4096)/mr(me,Y)),se=A||H?.capture?ce:Gs(mr(1,devicePixelRatio),ce)*v;(e.domElement.width!==Math.floor(me*se)||e.domElement.height!==Math.floor(Y*se))&&e.setDrawingBufferSize(me,Y,se),o(U.s,U.x),t||a(R,U,O),c(R,U,O);let te=U.y,ge=U.s,re=U.x;u.position.set(re+42,te+29,-ge-33),u.target.position.set(re,te,-ge),y.step(R,U,g,O),p.count=0;for(let Me of R.list){let fe=g[Me.i];if(fe.group.visible=fe.shade.visible=!Me.out&&pa(Me.s-ge)<290&&pa(Me.x-re)<290&&(!Me.done||Me===U),Me.reboot||Me.out){fe.group.visible=fe.shade.visible=!1,y.tumble(Me,fe,O);continue}if(!fe.group.visible)continue;if(fe.update(Me,O,R.t),fe.crew){let _e=R.services?.[Me.i]??R.service,Ce=Me===U||(Me.x-re)**2+(Me.s-ge)**2<1764;fe.crew.bay.update(_e,Me,Ce),fe.crew.steam.update(_e,Me,Me===U&&!H&&X===0&&_e.active)}let P=Le(Me.x,Me.s),ue=fe.shade.geometry.attributes.position,pe=os(Me.yaw),Re=wl(Me.yaw);for(let _e=0;_e<ue.count;_e++){let Ce=ue.getX(_e),Pe=ue.getZ(_e);ue.setY(_e,Le(Me.x+Ce*Re-Pe*pe,Me.s-Ce*pe-Pe*Re)-P)}if(ue.needsUpdate=!0,fe.shade.position.set(Me.x,P+.048,-Me.s),fe.shade.rotation.y=-Me.yaw,fe.shade.material.opacity=.73/(1+mr(0,Me.y-P)*2.5),pa(Me.s-ge)<50)for(let _e of fe.tires){let Ce=_e.contact;if(!Ce||Ce.gap>.22)continue;let Pe=Math.sqrt(1-Ce.gap/.22)*(.86+.14*Gs(Ce.load,1.6));d.position.set(Ce.x,Ce.y+.035,-Ce.s);let Ie=Math.atan2(Le(Ce.x,Ce.s+.38)-Le(Ce.x,Ce.s-.38),.76),Ze=Math.atan2(Le(Ce.x+.27,Ce.s)-Le(Ce.x-.27,Ce.s),.54);d.rotation.set(Ie,-Me.yaw-(_e.z<0?Me.steer*.37:0),Ze,"XZY"),d.scale.set(.69*Pe,1,.91*Pe),d.updateMatrix(),p.setMatrixAt(p.count++,d.matrix)}pa(Me.s-ge)<130&&pa(Me.x-re)<130&&l.emit(Me,O,pa(Me.s-ge)<24,fe.tires,Me===U)}p.instanceMatrix.needsUpdate=!0,l.update(O,Y*se*.89);let q=1-Math.exp(-O*7);w+=(U.yaw*.78+Math.atan2(U.vx,Math.max(U.v,4))*.13-w)*q;let k=Be((U.v-10)/55,0,1);h+=(U.boost-h)*q;let oe=X===1?13.1:X===4?7.35+.49*k+.4*h:10.36+.48*k+.29*h,de=X===1?6.07:X===4?2.83+.25*k:3.98+.32*k,Se=.091*y.shake+.049*U.hit+.034*U.land;if(H){let Me=H.angle-U.yaw,fe=H.dist*Math.cos(H.elev),P=re+fe*os(Me),ue=ge-fe*wl(Me);r.position.set(P,mr(te+1.05+H.dist*os(H.elev),Le(P,ue)+.22),-ue),H.crew&&R.services[U.i].active?C.set(re+Math.sin(U.yaw)*1.24,te+1.27,-ge-Math.cos(U.yaw)*1.24):C.set(re,te+1.03,-ge)}else if(X===2)r.position.set(re+8.93,te+1.33,-ge+3.2+2.8*os(R.t*1.12)),r.position.y=mr(r.position.y,Le(r.position.x,-r.position.z)+.32),C.set(re,te+1.03,-ge+.55);else if(X===3){let Me=Be(R.t/5.8,0,1),fe=12+os(vd*Me)*4;r.position.set(re-fe,mr(Le(re-fe,ge+18-35*Me)+1.5,te+1.45),-ge-18+35*Me),C.set(re,te+1.02,-ge-.47)}else{let Me=re-oe*os(w),fe=ge-oe*wl(w),P=mr(te+de+.16*h,Le(Me,fe)+1.34);for(let pe=2;pe<6;pe++){let Re=pe/6,_e=Le(re+Re*(Me-re),ge+Re*(fe-ge));P=mr(P,te+1+(_e+.48-te-1)/Re)}r.position.set(Me,P,-fe);let ue=Le(re+os(w)*14,ge+14*wl(w))-Le(re,ge);b+=(Be(ue*.52,-1.12,1.07)-b)*q,C.set(re+os(w)*11,te+1.28+b-mr(0,P-te-de-.16*h)*11/oe,-ge-11*wl(w))}H||y.follow(U,r,C),H||(r.position.y+=Se*(m3()-.5)*4),r.fov=H?34:X===3?23:X===2?40:(X===1?64:X===4?54:58)+k*8.5+h*5.5,!H&&X===0&&R.service?.active&&!U.out&&!U.done&&!U.reboot&&S.view(r,C,me/Y,R.service.elapsed),t&&(r.aspect=me/Y,t.view(r,C,g[0].group,O)),r.aspect=me/Y,r.updateProjectionMatrix(),r.lookAt(C),!H&&!t&&r.rotateZ(-U.steer*.022),s.position.copy(r.position),y.update(O,r),H||v>.72?x(n,r,H||X===2||X===3?0:k*k*.009+h*.024,R.t):e.render(n,r),!A&&!H&&O>.001&&(m=m*.95+Gs(.08,O)*.05,T++,T>42&&m>.031&&v>.53&&(v=mr(.53,v*.84),T=0,m=.019),T>220&&m<.018&&v<1&&(v=Gs(1,v/.84),T=0,m=.021))}return{quality:!0,reset:M,replay(){w=b=h=0,y.reset(),l.clear()},draw:E,project(R){return I.set(R.x,R.y+3,-R.s).project(r),I.z<1&&I.z>0?[(I.x+1)*innerWidth/2,(1-I.y)*innerHeight/2]:null}}}function H1(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=On.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),p=Math.sin(e.pitch);function d(b,w){b-=e.x,w-=e.z;let m=u*b+c*w,v=c*b-u*w+.065,_=.51+e.bob,A=v*f+_*p;return[o*.5*A+l*m,a*.5*A+l*(_*f-v*p),0,A]}let x=d(-1.215,-2.16),y=(b,w)=>d(b-1.215,w-2.16).map((m,v)=>m-x[v]),g=[...y(.0025,0),...y(0,.0025),0,0,1,0,...x];t.style.transform="matrix3d("+g.join(",")+")",e.marks=On.map(([b,w],m)=>{r[m].className=e.fix[m]===3?"fixed":m===e.target?"hot":"";let[v,_,,A]=d(b,w);return[100*v/A/o,100*_/A/a,A<.01?2:.5]});let h=Math.round(e.hit*11);return n.style.backgroundPosition=h%3*50+"% "+Math.floor(h/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}var{abs:Hs,cos:of,sin:en,min:Qn,max:ei,PI:Or,random:Fi,floor:Nn}=Math,Ke="#10171d",rn="#37404a",St="#a6b0ac",ti="#fff4d4",as="#ff4917",W1=hs.map(i=>"#"+i.color.toString(16).padStart(6,"0")),ci=i=>{let e=en(i*834.127)*6173.54;return e-Nn(e)},X1=["07","21","46","13","88"];function q1(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=L=>"#"+(L.shockColor??Js[Cl[n][L.model]]).toString(16).padStart(6,"0");function o(L,F){let B=F?1.06:1.23;l.drawImage(t,480*(n-1),280*(L.model+(F?5:0)),480,280,-2.4*B,-2.65*B,4.8*B,2.8*B)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1});i.replaceChildren(a);let c,u,f,p,d,x,y,g=0,h=!1,b,w,m,v=(L,F,B,J,$)=>{l.fillStyle=L,l.fillRect(F,B,J,$)};function _(L,...F){l.beginPath(),l.moveTo(F[0],F[1]);for(let B=2;B<F.length;B+=2)l.lineTo(F[B],F[B+1]);l.closePath(),l.fillStyle=L,l.fill()}function A(L,F,...B){l.beginPath(),l.moveTo(B[0],B[1]);for(let J=2;J<B.length;J+=2)l.lineTo(B[J],B[J+1]);l.lineWidth=F,l.strokeStyle=L,l.stroke()}function T(L,F,B,J,$=J){l.fillStyle=L,l.beginPath(),l.ellipse(F,B,J,$,0,0,2*Or),l.fill()}function S(L,F,B,J,$){l.save(),l.translate(F,B),l.scale(J/64,J/64),l.fillStyle=$,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(L,0,0),l.restore()}function M(L,F,...B){let J=l.createLinearGradient(0,L,0,F);return B.forEach(($,Z)=>J.addColorStop(Z/(B.length-1),$)),J}function C(){let L=document.createElement("canvas");L.width=L.height=96;let F=L.getContext("2d");for(let B=0;B<44;B++){let J=27+Fi()*42,$=27+Fi()*42,Z=6+Fi()*21,W=F.createRadialGradient(J,$,0,J,$,Z);W.addColorStop(0,"#ffedc048"),W.addColorStop(.6,"#ffcf8a20"),W.addColorStop(1,"#ee994400"),F.fillStyle=W,F.fillRect(J-Z,$-Z,Z*2,Z*2)}return L}let I=C(),E=new Image;E.src="sky.webp";let R=new Image,U;R.onload=()=>{let L=document.createElement("canvas");L.width=L.height=512;let F=L.getContext("2d");F.drawImage(R,0,0,512,512);let B=F.getImageData(0,0,512,512);for(let J=0;J<B.data.length;J+=4){let $=127+(B.data[J+1]-174)*2;B.data[J]=B.data[J+1]=B.data[J+2]=$}F.putImageData(B,0,0),U=l.createPattern(L,"repeat")},R.src="sand.webp";function O(){if(v(M(-u*.07,y+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,c,u),E.naturalWidth){let L=ei(c*1.62,u*2.9),F=L*E.naturalHeight/E.naturalWidth,B=h?.1+.04*en(b.s*.007):Be(.08+g*.32,-.46,.46);l.drawImage(E,(c-L)*(.5+B),y-.844*F,L,F)}for(let L=0;L<3;L++){l.beginPath(),l.moveTo(0,u);for(let F=0;F<c+32;F+=32){let B=F/u+g*.83+(h?b.s*.007:b.x*.003);l.lineTo(F,y+u*(.024*L+.023+.023*en(B*6+L*5)+.013*en(B*17+1.3*L)))}l.lineTo(c,u),l.fillStyle=["#da985e","#c18149","#e6a35c"][L],l.fill()}v(M(y-.13*u,y+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*u,c,.23*u)}function X(L,F,B){if(h)return[c*.51+(B-b.s)*w,m+(b.y-F)*w,w];let J=B-d;if(J<=.28)return null;let $=f/J;return[c*.5+(L-p)*$-f*g,y+(x-F)*$,$]}function H(L){return!b||L.s<b.s-2||L.s>b.s+240?null:X(L.x,L.y+2.91,L.s)?.slice(0,2)||null}function me(L){let F=It(L),B=on(L);for(let J of[-1,1]){let $=F+J*B,[Z,W,Q]=X($,Le($,L),L);Z<-Q||Z>c+Q||(v(Ke,Z-.072*Q,W-1.8*Q,.144*Q,1.8*Q),v(ti,Z-.085*Q,W-1.56*Q,.17*Q,.38*Q),v(as,Z-.085*Q,W-1.84*Q,.17*Q,.31*Q),L%48===0&&(v(Ke,Z-.04*Q,W-4.9*Q,.08*Q,3.46*Q),_(as,Z,W-4.9*Q,Z+J*Q,W-4.75*Q,Z+J*Q,W-2.5*Q,Z,W-2.72*Q),_(ti,Z,W-4.26*Q,Z+J*Q,W-4.11*Q,Z+J*Q,W-3.46*Q,Z,W-3.61*Q)))}}function Y(L){let F=It(L),B=on(L)+1,[J,$,Z]=X(F,Le(F,L),L);l.save(),l.translate(J,$),l.scale(Z,Z),v(Ke,-B-.48,-9.8,B*2+.96,2.19),v(as,-B-.48,-7.76,B*2+.96,.18);for(let W of[-1,1]){v(Ke,W*B-.48,-9.8,.96,11);for(let Q=0;Q<5;Q++)v(as,W*B-.48,-7+Q*1.54,.96,.66);for(let Q=0;Q<7;Q++)for(let De=0;De<4;De++)(Q+De)%2&&v(ti,W*(B-.5*Q)-.25,-9.8+De*.51,.51,.51)}S(L===46?"DUST  RIOT":L===Cn?"FINISH":L/1e3+" KM",0,-8.12,1.71,ti),l.restore()}let ce=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],se=!1;function te(L){let F=It(L),B=on(L),J=[],$=Hs(b.x-F);for(let Z of ce){let W=Hs(Z)<=16?Z*B/16:Z+Math.sign(Z)*(B-16),Q=F+(Hs(Z)===450?Math.sign(Z)*ei(450,$+460):W);J.push(X(Q,Le(Q,L),L))}if(se){let Z=J[22],W=J[0],Q=[];for(let De of[-1,1]){let ve=[J[11+De*5]];for(let Ee=14;Ee<=246;Ee+=8){let Xe=F+De*Ee;ve.push(X(Xe,Le(Xe,L),L))}ve.push(De<0?W:Z),Q.push(ve)}J.bands=Q}return J}function ge(L,F,B,J,$,Z){let[W,Q,De]=L[B],[ve,Ee,Xe]=F[B];_(Z,W+De*J,Q,W+De*(J+$),Q,ve+Xe*(J+$),Ee+.65,ve+Xe*J,Ee+.65)}function re(L,F,B){let J=Bi(L),$=It(L),Z=Le($,L+1)-Le($,L),W=Be((L-b.s)/270,0,.79);for(let Q of F.bands?[-1,0,1]:[-1]){let De=Q<0?F:F.bands[Q],ve=Q<0?B:B.bands[Q];for(let Ee=Q<0&&F.bands?6:0;Ee<(Q<0&&F.bands?16:De.length-1);Ee++){let[Xe,ke]=De[Ee],[Fe,We]=De[Ee+1],[rt,st]=ve[Ee],[$e,qt]=ve[Ee+1];if(ei(Xe,Fe,rt,$e)<0||Qn(Xe,Fe,rt,$e)>c||Qn(ke,We,st,qt)>u)continue;let Yt=Q<0&&Ee>=6&&Ee<16,Zt=Fe===Xe?0:(We-ke)/(Fe-Xe),bn=Be(Z*-.54+Zt*.31+(Yt?-.135:.003)+.032*en(Ee*.83+L*.034)+.03*ci(L),-.3,.17),$t="rgb("+Nn(236+bn*121+J*3)+","+Nn(166+bn*144+J*51+W*24)+","+Nn(93+bn*106+J*84+W*40)+")";_($t,Xe-.75,ke-.35,Fe+.75,We-.35,$e+.75,qt+1,rt-.75,st+1)}}if(U&&L-b.s<28&&F[11][1]<u&&B[11][1]>0){let Q=(F[11][2]+B[11][2])*.5,De=ei(.2,B[11][1]-F[11][1]);l.save(),l.beginPath();for(let[Fe,We]of F)l.lineTo(Fe,We);for(let Fe=B.length-1;Fe>=0;Fe--)l.lineTo(B[Fe][0],B[Fe][1]);l.clip(),l.globalCompositeOperation="overlay",l.globalAlpha=.52*(1-Be((L-b.s)/28,0,1));let ve=c*.5-f*g-p%7*Q,Ee=B[11][1]+L%7*De,Xe=Q*7/512,ke=De*7/512;l.translate(ve,Ee),l.scale(Xe,ke),v(U,-ve/Xe,-Ee/ke,c/Xe,u/ke),l.restore()}if(L-b.s<95){for(let Q of[8,11,14])for(let De of[-1,1]){let ve=1.02*De+en(L*.023+Q*.61)*.54;ge(F,B,Q,ve,.42,"#64371f37"),ge(F,B,Q,ve+.42,.081,"#ffe4a33f")}for(let Q=0;Q<(L-b.s<25?18:2);Q++){let De=7+Nn(ci(L*3+Q)*9),[ve,Ee,Xe]=F[De],ke=ci(L+11*Q)*3-.6;v(Q%2?"#793c2833":"#ffe1a659",ve+ke*Xe,Ee,.11*Xe+.1,.022*Xe+.35)}}if(L%5===0){let Q=ci(L+3)>.5?1:-1,De=$+Q*(on(L)+1+ci(L+2)*18),[ve,Ee,Xe]=X(De,Le(De,L),L),ke=Xe*(.22+ci(L)*1.25);ve>-ke&&ve<c+ke&&(T("#9f542a8c",ve-ke*.5,Ee,ke*1.29,ke*.18),_("#794736",ve-ke,Ee,ve-.5*ke,Ee-ke*.71,ve+ke*.4,Ee-ke*.82,ve+ke,Ee-.11*ke,ve+.47*ke,Ee+ke*.09),_("#c77d4f",ve-.5*ke,Ee-ke*.71,ve+.41*ke,Ee-ke*.83,ve+ke,Ee-.1*ke,ve-.03*ke,Ee-.29*ke))}L%16===0&&me(L),(L===46||L>0&&L<=Cn&&L%1e3===0)&&Y(L)}let q=[],k=[],oe=0;function de(L){for(let F of L.list){let B=q[F.i]??={};F.round>0&&B.round!==F.round&&(B.fired=L.t),B.round=F.round,B.age=F.round&&!F.reboot&&!F.out?ei(0,L.t-B.fired):1/0}}function Se(L,F,B,J){if(!e||F<8)return;let $=gr(L.model),Z=$==="rocket",W=$==="twin",Q=q[L.i].age,De=xa(L),ve=L.ammo?De===3?"#ffe955":De===2?"#ff9222":"#a2edff":as,Ee=!Z&&Q<.068?X(L.x+L.dx,L.y+1.91+L.dy,L.s+L.beam):null;for(let Xe of W&&!h?[-1,1]:[0]){let ke=!Xe||Xe===(L.round%2?1:-1),Fe=ke?ei(0,1-Q/.103):0,We=h?1.04:B*.76+Xe*.99,rt=h?[-1.68,-1.56,-1.47,-1.48][n]:J+(W?.1:0);if(l.save(),l.translate(We,rt),h){if(A(Ke,.09,-.19,.32,.03,-.06,.49,.22),A(St,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Fe*.12,0),Z){v(Ke,-.21,-.227,1.4,.455),v(M(-.21,.2,St,rn,Ke),-.18,-.21,1.42,.42);for(let st of[-.19,.16,.83,1.16])v(Ke,st,-.25,.11,.5);for(let st=0;st<3;st++)A("#ff9c22",.05,.39+st*.14,.081,.5+st*.14,-.081);v(St,1.2,-.24,.09,.48)}else{let st=W?.12:.19;v(Ke,-.22,-st,.71,st*2),v(St,-.19,-st,.67,.036),v(Ke,.46,-st*.42,.94,st*.84),v(St,.59,-st*.36,.8,.025);for(let $e=0;$e<5;$e++)v(rn,.52+.086*$e,-st*.65,.05,st*1.3);v(rn,1.29,-st*.6,.19,st*1.2);for(let $e=0;$e<4;$e++)v("#c7934e",-.15+$e*.069,-st*.6,.042,st)}v(ve,.19,-.054,.057,.07),l.translate(Z?1.31:1.49,0)}else{let st=W?-.57*Xe:0;for(let $e of[-1,1])A(Ke,.074,$e*.063,0,st+$e*.086,.68),A(St,.021,$e*.063,0,st+$e*.086,.68);if(l.translate(0,Fe*.082),Z){v(Ke,-.32,-.28,.64,.42),T(Ke,0,-.31,.24,.2),T(St,0,-.31,.203,.17),T(Ke,0,-.31,.165,.136),T(rn,0,-.11,.35,.31),T(St,0,-.11,.29,.265),T(Ke,0,-.11,.26,.233),T("#452621",0,-.11,.21,.179);for(let $e=0;$e<8;$e++)T("#f6bd60",of($e*Or/4)*.309,-.11+en($e*Or/4)*.273,.02);v(ve,-.1,.071,.2,.039)}else{let $e=W?.124:.22;if(v(Ke,-.084,-.38,.168,.39),v(rn,-.11,-.43,.22,.118),v(St,-.108,-.43,.216,.025),v(Ke,-$e,-.24,2*$e,.41),v(rn,-$e+.02,-.215,2*$e-.04,.33),v(St,-$e+.03,-.195,2*$e-.06,.03),v(ve,-$e*.54,-.098,$e*1.08,.046),!W)for(let qt=0;qt<4;qt++)v("#ddb45d",$e+.01,-.15+qt*.065,.101,.046)}l.translate(0,Z?-.51:-.435)}if(ke&&Q<.068){if(Ee){let $e=l.getTransform(),qt=a.width/c;l.save(),l.setTransform(qt,0,0,qt,0,0),A("#ff7829c2",W?3:5,$e.e/qt,$e.f/qt,Ee[0],Ee[1]),A("#fff9be",W?1:2,$e.e/qt,$e.f/qt,Ee[0],Ee[1]),l.restore()}let st=(Z?.44:W?.19:.28)*(.66+Fe*.42);T("#ff862886",0,0,st*1.32),T("#ffe05a",0,0,st*.75),T(ti,0,0,st*.46)}if(!Z&&ke&&Q<.28){let st=Q,$e=Xe||1;l.translate($e*(.22+3*st)*(h?-1:1),.4-3*st+9*st*st),l.rotate(st*29),v("#f1b954",-.069,-.027,.138,.054),v(ti,-.06,-.021,.1,.012)}l.restore()}}function Me(L,F){let B=ve=>X(L.rx+(L.ex-L.rx)*ve,L.ry+(L.ey-L.ry)*ve,L.rs+(L.es-L.rs)*ve),J=B(F),$=B(ei(0,F-.07));if(!J||!$)return;let[Z,W,Q]=J;if(Z<-3*Q||Z>c+3*Q||W<-3*Q||W>u+3*Q)return;l.save();for(let ve=10;ve>0;ve--){if(F<ve*.025)continue;let Ee=B(F-ve*.025);if(!Ee||Ee[2]>u*.32)continue;let Xe=Ee[2]*(.21+ve*.065);l.globalAlpha=(11-ve)*.066,l.drawImage(I,Ee[0]-Xe,Ee[1]-Xe,2*Xe,2*Xe)}l.globalAlpha=1,A("#ff622baf",ei(2,Q*.18),$[0],$[1],Z,W),A("#fff496",ei(1,Q*.077),$[0],$[1],Z,W),l.translate(Z,W),l.rotate(Math.atan2(W-$[1],Z-$[0]));let De=ei(Q,10);l.scale(De,De),_(Ke,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),v(St,-.21,-.08,.33,.057),T("#ff782195",-.2,0,.25),T(ti,-.2,0,.105),l.restore()}function fe(L,F){for(;oe<L.spent.length;){let B=Bn[L.spent[oe++]];k.push({x:B.x,s:B.s,y:Le(B.x,B.s),t:0})}for(let B of L.list){let J=q[B.i]??={};if(B.round&&B.rocketT>=0&&B.exploded!==B.round){let $=(L.t-B.rocketT)/.32;$>=0&&$<=1&&Me(B,$)}if(B.exploded&&B.exploded!==J.exploded&&k.push({x:B.ex,y:B.ey,s:B.es,t:0}),J.exploded=B.exploded,B.wreck&&J.wreck!==B.wreck&&k.push({x:B.x,s:B.s,y:B.y,t:0,driver:!0}),B.det&&J.det!==B.det&&k.push({x:B.tx,s:B.ts,y:B.ty,t:0}),B.use&&J.use!==B.use&&B.used!==1&&k.push({x:B.ox,s:B.os,y:B.oy,t:0,kind:B.used}),B.used===1&&L.t-B.useT<.8){let $=Be((L.t-B.useT)/.8,0,1),Z=X(B.ox+$*(B.tx-B.ox),B.oy+$*(B.ty-B.oy)+20*$*(1-$),B.os+$*(B.ts-B.os));Z&&(T(Ke,Z[0],Z[1],Z[2]*.24),T("#ff7821",Z[0],Z[1],Z[2]*.17))}J.wreck=B.wreck,J.det=B.det,J.use=B.use}for(let B=k.length-1;B>=0;B--){let J=k[B],$=J.t+=F,Z=J.kind===3?4:J.kind===2?.65:2.2;if($>Z){k.splice(B,1);continue}let W=X(J.x,J.y,J.s);if(!W)continue;let[Q,De,ve]=W;if(!(Q<-6*ve||Q>c+6*ve||ve>u*.5)){if(l.save(),l.translate(Q,De),l.scale(ve,ve),l.globalAlpha=Be((Z-$)*1.7,0,1),J.kind===2)l.beginPath(),l.ellipse(0,0,22*$,4*$,0,0,Or*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let Ee=0;Ee<16;Ee++){let Xe=(1+ci(23*Ee))*Qn(1,.2+4*$),ke=of(Ee*2.4)*Xe*1.2,Fe=-Xe*(1+.6*en(Ee))-$*2,We=l.createRadialGradient(ke,Fe,0,ke,Fe,Xe*1.8);!J.kind&&$<.5+.18*ci(Ee)?(We.addColorStop(0,"#fffadc"),We.addColorStop(.38,"#ffb911"),We.addColorStop(.72,"#fc4300bd")):(We.addColorStop(0,"#26242bd9"),We.addColorStop(.51,"#504b49b3")),We.addColorStop(1,"#52453700"),T(We,ke,Fe,Xe*1.8)}if(J.driver){l.translate(6*$,-1.3-ei(0,$*(10-6*$))),l.rotate($*6),A(Ke,.36,0,-.3,0,.37),T(St,0,-.57,.22);for(let Ee of[-1,1])A(Ke,.145,0,-.21,Ee*.52,-.36,Ee*.73,.06),A(rn,.18,0,.27,Ee*.32,.61,Ee*.46,1.02)}}l.restore()}}}let P=[[-.66,-1.045],[0,-.962],[.66,-1.045]],ue=[[0,-1.77],...P.map(([L,F])=>[L+.42,F-.101])],pe=L=>L<=0?0:L>=1?1:L*L*(3-2*L),Re;function _e(){let L=document.createElement("canvas");L.width=L.height=80;let F=L.getContext("2d");for(let B=0;B<23;B++){let J=19+ci(B+631)*42,$=19+ci(B+622)*42,Z=9+ci(B+618)*10,W=F.createRadialGradient(J,$,0,J,$,Z);W.addColorStop(0,$<35?"#534e47ae":"#151418d4"),W.addColorStop(.58,"#27242675"),W.addColorStop(1,"#211d1f00"),F.fillStyle=W,F.fillRect(J-Z,$-Z,Z*2,Z*2)}return L}function Ce(L){let F=L>1?.065:0,B=M(-.14,.145,...L>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);_(B,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-F,-.16,.126,-.237,.126,-.29,.067),A("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let J=-1;J<=1;J++){let $=.066*J;A(Ke,.043,-.159,$-.014,.141,$-.014),A(St,.011,-.135,$+.01,.153,$+.01)}for(let J of[-1,1]){v(L>1?"#71351a":"#0a3583",.206*J-.024,-.101,.048,.202);for(let $ of[-.075,.075])T(ti,.206*J,$,.015)}L&&(T("#20141180",-.127,.007,.074,.063),A("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),A(ti,.012,-.2,-.13,-.098,-.03,-.138,.025))}let Pe=[[.72,.81,-.25],[.65,.76,-.49],[.78,.84,-.53],[[.72,.76,-.65],[.84,.88,-.11],[1,1,0],[.81,.84,-.22],[.84,.88,-.11]]],Ie=[.72,.76,-.145],Ze=(L,F)=>L.services?.[F.i]??(F===b?L.service:null),je=[];function z(L){for(let F of L.list){let B=Ze(L,F);if(!B||F.out||F.reboot){je[F.i]=null;continue}let J=je[F.i];(!J||J.job!==B)&&(J=je[F.i]={job:B,panels:B.damage.map($=>({previous:$,lost:-10,fixed:-10}))});for(let $=0;$<3;$++){let Z=J.panels[$],W=B.damage[$];W>=24&&Z.previous<24&&(Z.lost=B.clock),W<Z.previous&&(Z.fixed=B.clock),Z.previous=W}}}function D(L,F,B){let{clock:J,damage:$}=L,[Z,W,Q]=h?Ie:n===3?Pe[3][F.model]:Pe[n],De=F!==b&&B*Z<17;l.save(),l.translate(0,Q),l.scale(Z,W);for(let ve=0;ve<3;ve++){let[Ee,Xe]=P[ve],ke=$[ve],Fe=je[F.i].panels[ve],We=ve===0?-1:1,rt=ke>=24?4:ke>=16?3:ke>=8?2:ke?1:0,st=J-Fe.fixed,$e=J-Fe.lost;l.save(),l.translate(Ee,Xe),l.lineJoin="round";let qt=L.active&&L.panel===ve;if(v("#07101b",-.311,-.153,.622,.306),qt||st<.29){let Yt=st<.29?"#78ffbf":"#ffbd40";for(let Zt of[-1,1])A(Yt,.034,Zt*.2,-.16,Zt*.315,-.16,Zt*.315,.16,Zt*.2,.16)}if(De){if(rt<4&&v(rt>1?rn:St,-.27,rt===3?-.26:-.11,.54,.22),rt>=2){Re??=_e();let Yt=(J+5+ve*.31+F.i*.17)%1;l.globalAlpha=.3+.16*(rt-2),l.drawImage(Re,-.5+We*Yt*.3,-.85-Yt*.64,1,1)}l.restore();continue}if(rt>=2){for(let Yt=-2;Yt<=2;Yt++)v(rn,.084*Yt-.024,-.126,.048,.248);A("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),A("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),T("#ff5c1488",0,0,.126+.03*en(J*19),.084)}if(rt<4){l.save();let Yt=rt===3;l.translate(0,(Yt?-.144:rt===2?-.042:0)-.09*ei(0,1-st/.18)**2),l.rotate(We*(Yt?.46+.082*en(J*27):rt===2?.108:0)),Ce(rt),l.restore()}if(rt>=2){Re??=_e();let Yt=.64+Qn(1,F.v/67)*.52;for(let Zt=0;Zt<9;Zt++){let bn=(J*Yt+8+Zt/9+ve*.31+F.i*.17)%1,$t=.32+bn*(.67+.21*rt),Xn=(h?-.81-Qn(2,F.v*.037):ve===1?-.33:We*.5)*bn;l.save(),l.globalAlpha=(.176*(rt-1)+.08)*(1-bn)**1.12,l.translate(We*.196+Xn+bn*.13*en(Zt*32+J*6),-.055-bn*(.91+rt*.32)),l.rotate(Zt*5.1+bn*.8),l.drawImage(Re,-$t/2,-$t/2,$t,$t),l.restore()}}if($e>=0&&$e<.84){l.save(),l.globalAlpha=Qn(1,(.84-$e)*6),l.translate(We*$e*(ve===1?1.75:2.7),$e*(6.3*$e-3.8)),l.rotate($e*12*We);let Yt=1+$e*1.6;l.scale(Yt,Yt*of($e*16)),Ce(3),l.restore();for(let Zt=0;Zt<4;Zt++){let bn=$e*(Zt+1)*1.65;T(St,We*bn*.8,$e*$e*7-bn,.028)}}l.restore()}L.active&&!F.done&&ie(L),l.restore()}function ie({elapsed:L,travel:F,panel:B,hit:J,from:$}){let[Z,W]=ue[$+1],[Q,De]=ue[B+1],ve=pe(F),Ee=Q-Z,Xe=De-W,ke=$===-1?5:3,Fe=F*ke,We=en(Fe*2*Or)*.024,rt="#144dcc",st="#eff7ff";l.save(),l.translate(Z+Ee*ve,W+Xe*ve),l.scale(.85,1),l.lineJoin=l.lineCap="round",T("#07102488",0,0,.44,.105);for(let $t of[-1,1])for(let Xn of[-1,1]){let ni=$t*Xn>0?.5:0,Ni=Nn(Fe-ni),ma=(Fe-ni-Ni)/.43,El=Ni<=0?0:Ni===ke?1:pe((Ni+ni-.29)/ke),gf=Ni<0?0:Ni>=ke-1?1:pe((Ni+ni+.71)/ke),N=El+(gf-El)*pe(ma)-ve,ae=Ni>=0&&Ni<ke&&ma<1?.085*en(Or*ma)**2:0,xe=Qn(Xn*(.36+.061*$t)+N*Ee,(1.31-Z-Ee*ve)/.85),ye=.096*$t+N*Xe-ae,le=Xn*.386+N*Ee*.4,Ne=-.21+$t*.069-ae*.55+J*.029,Ve=[We,-.136,le,Ne,xe,ye];A(Ke,.085,...Ve),A($t<0?rn:St,.044,...Ve),A($t<0?St:st,.042,le,Ne,le*.5+xe*.5,(Ne+ye)*.5),T(rn,le,Ne,.052),T(st,le,Ne,.027),T(Ke,xe,ye,.068,.033),T(St,xe,ye-.018,.053,.02)}let $e=.048*J+.008*en(L*12),qt=.268+.042*en(L*16),Yt=L%1.4;A(Ke,.022,.117,-.2,qt,-.63+$e);let Zt=Yt<.14||Yt>.24&&Yt<.35;Zt&&T("#ff520063",qt,-.63+$e,.094),T(Zt?"#ff4d08":"#611d11",qt,-.63+$e,.041),Zt&&T("#fff6ad",qt,-.64+$e,.022),l.save(),l.translate(We,$e),l.rotate(We*3),v(Ke,-.142,-.27,.284,.208),v(rt,-.116,-.246,.232,.153),S("42",0,-.112,.142,st);let bn=M(-.467,-.23,st,"#b9d3ec","#44546b");A(Ke,.25,-.114,-.341,.114,-.341),A(bn,.21,-.114,-.35,.114,-.35),A(rt,.053,-.163,-.433,.163,-.433);for(let $t of[-1,1]){let Xn=$t*.098,ni=-.323;T(Ke,Xn,ni,.099),T("#56f1ff",Xn,ni,.066),T("#041023",Xn,ni,.042),T(st,Xn-.022,ni-.019,.017)}if(l.restore(),A(Ke,.077,.13,-.18,.26,-.13,.172,.082),A(st,.041,.13,-.18,.26,-.13,.172,.082),T(rt,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*J),l.rotate(.97-1.24*J),A("#663712",.06,.05,0,-.307,0),A("#ecbe7e",.038,.05,0,-.307,0),A("#10121a",.175,-.307,-.05,-.307,.05),A("#363b48",.139,-.307,-.051,-.307,.051),T("#171822",-.307,-.091,.082,.041),T(rt,0,0,.065),T(st,0,-.023,.039,.023),l.restore(),J>.88){for(let $t=0;$t<7;$t++){let Xn=$t*.94,ni=.11+.11*ci($t+Nn(L*24));A($t%2?ti:"#ff9c19",.025,-.5,.1,-.5+ni*of(Xn),.1+ni*en(Xn))}T("#fff6c0",-.5,.1,.066)}l.restore()}function G(L,F){let[B,J,$]=X(L.x,L.y,L.s),Z=W1[L.model],W=Le(L.x,L.s),Q=X(L.x,W,L.s);if(B<-4*$||B>c+4*$||J<0||J>u+4*$)return;l.save(),l.translate(...Q.slice(0,2)),l.scale($,$),l.globalAlpha=Be(.71-(L.y-W)*.11,.1,.7),T("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(B,J),l.scale($,$);let De=Be(L.roll,-.28,.28),ve=L.model===2?.21:L.model===1||L.model===3?-.12:0,Ee=Be((L.vx/ei(8,L.v)-g)*.58,-.33,.33),Xe=.27*L.land*en(L.land*14)+.025*en(L.s*1.9)-Qn(.13,L.air*.7);for(let Fe of[-1,1]){l.save(),l.translate(Fe*1.24,-.53-De*Fe),l.rotate(-De*.55),v(Ke,-.34,-.45,.68,.96),v(rn,-.24,-.47,.49,.95);for(let We=0;We<10;We++){let rt=-.46+(L.s*.78+We*.1)%.98;_("#1a1a1e",-.35,rt,0,rt+.06,.35,rt,.35,rt+.064,0,rt+.117,-.35,rt+.064),A("#5f554a",.012,-.3,rt,0,rt+.06,.3,rt)}v("#c8995d6b",.26,-.41,.035,.82),l.restore(),A(Ke,.083,Fe*.35,-.45,Fe*1.29,-.51-De*Fe,Fe*.67,-1.05),A(St,.033,Fe*.35,-.47,Fe*1.29,-.53-De*Fe),A(Ke,.118,Fe*1.2,-.58-De*Fe,Fe*.76,-1.25+Xe);for(let We=0;We<7;We++){let rt=We/7;A(We%3?s(L):St,.044,Fe*(1.14-.44*rt),-.58-De*Fe*(1-rt)-rt*(.65-Xe),Fe*(1.25-.44*rt),-.65-De*Fe*(1-rt)-rt*(.65-Xe))}}if(l.translate(0,Xe),l.rotate(-De),n&&r){Se(L,$,Ee,n===1?-2.49:n===2?-2.02:L.model===0?-2.67:-2.31),o(L,!1),F&&D(F,L,$);for(let Fe of[-1,1]){let We=Fe*(n===1?.46:n===2?.164:.68);if(L.boost&&(_("#51e9ff",We-.09,-.81,We,.04+en(L.s)*.08,We+.09,-.81),_(ti,We-.05,-.81,We,-.32,We+.05,-.81)),L.ram>1.34&&L.dir===Fe){let rt=Fe*(1+2.6*en((1.8-L.ram)*6.82));v(rn,0,-.89,rt,.16),v(Z,rt-.19,-1.1,.38,.62)}}l.restore();return}let ke=-1.88-ve;Se(L,$,Ee,ke-.07),v(Ke,-.88,-1.17,1.76,.74),_(Z,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),_("#112934",-.83,-1.27,Ee-.69,ke,Ee+.69,ke,.83,-1.27),_("#275063",Ee-.67,ke,Ee+.4,ke,-.78,-1.28);for(let Fe of[-1,1])if(A(Ke,.1,.86*Fe,-1.13,Ee+Fe*.68,ke),A(Ke,.065,-.66*Fe,-1.25,Ee+Fe*.62,ke),A(St,.019,.89*Fe,-1.21,Ee+.71*Fe,ke),v(Ke,Fe*.83-.2,-1.15,.4,.22),v("#ff2312",Fe*.83-.16,-1.11,.32,.105),v("#ffc477",Fe*.83-.14,-1.1,.25,.026),T(St,Fe*.6,-.71,.133),T(Ke,Fe*.6,-.71,.097),L.boost&&(_("#51e9ff",Fe*.69,-.7,Fe*.6,-.12+en(L.s)*.08,Fe*.49,-.7),_(ti,Fe*.65,-.7,Fe*.6,-.32,Fe*.55,-.7)),L.ram>1.34&&L.dir===Fe){let We=Fe*(1+2.6*en((1.8-L.ram)*6.82));v(rn,0,-.89,We,.16),v(Z,We-.19,-1.1,.38,.62)}v(Ke,-.54,-1.23,1.08,.39);for(let Fe=-4;Fe<=4;Fe++)v(St,Fe*.107-.014,-1.17,.029,.27);if(v(rn,-.84,-.61,1.68,.102),v(St,-.84,-.62,1.68,.028),v(Ke,Ee-.82,ke-.12,1.64,.17),v(Z,Ee-.8,ke-.099,1.6,.084),[1,3,4].includes(L.model)){for(let Fe of[-1,1])v(Fe===1?rn:Ke,Fe*.72,-1.64,.084,.33);v(Ke,-1.18,-1.76,2.36,.17),v(Z,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),S(X1[L.model],0,-1.33,.33,ti),A(St,.018,-.86,-1.37,-.22,-1.37),A("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Fe of[-1,1]){A(Ke,.032,Fe*.49,-.48,Fe*.79,-.78,Fe*1.11,-.78),A(St,.025,Fe*.53,-.48,Fe*.83,-.78),v("#e13a09",Fe*.84-.15,-1.04,.29,.032),v(rn,Ee+Fe*.72-.06,ke-.17,.12,.088);for(let We=0;We<4;We++)T(St,Fe*(.31+.08*We),-.53,.017)}if(A(Ke,.022,.82,-1.29,.97,-2.72),_(as,.97,-2.72,1.51+en(L.s*.54)*.07,-2.49,.94,-2.38),L.model===0||L.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let Fe=M(-.5,.46,"#4f4842","#18181c","#352f2b");T(Fe,0,0,.49);for(let We=0;We<24;We++)l.rotate(Or/12),v(We%2?"#242429":"#393736",-.047,-.507,.093,.075);T(rn,0,0,.31),T(Ke,0,0,.253);for(let We=0;We<8;We++)l.rotate(Or/4),A(St,.023,0,0,0,.227);T("#676157",0,0,.112),T(Ke,0,0,.059);for(let We of[-1,1])A("#a0804e",.04,-.42,We*.41,.42,-We*.41);l.restore()}L.hit>.29&&(l.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),F&&(l.globalAlpha=1,D(F,L,$)),l.restore()}function ne(L,F){let[B,J,$]=X(L.x,L.y,L.s),Z=W1[L.model];l.save(),l.translate(B,J),l.scale($,$),l.rotate(-L.pitch);let W=.42*L.land*en(L.land*14);for(let Q of[-1,1]){let De=1.45*Q;A(Ke,.12,De,-.58,Q*.62,-1.29+W);for(let ve=0;ve<7;ve++)A(ve%3?s(L):St,.06,De-Q*(ve*.11),-.66-ve*(.1-W/7),De-Q*(ve*.11+.11),-.51-ve*(.1-W/7))}l.save(),l.translate(0,W),n&&r?o(L,!0):(_(Ke,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),_("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),A(Ke,.07,-.59,-1.96,.24,-1.34),_(Z,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),_(Ke,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),A(St,.06,-.91,-.69,.83,-.69),v(Z,-.86,-2.09,1.38,.092),v(ti,1.93,-1.2,.209,.122),v(as,-1.91,-1.28,.14,.12),A(Ke,.026,-1.41,-1.14,-1.55,-2.93),_(as,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),S(X1[L.model],-.21,-.94,.41,ti)),Se(L,$,0,0),F&&!L.out&&!L.reboot&&D(F,L,$),l.restore();for(let Q of[-1,1]){l.save(),l.translate(Q*1.45,-.56+Qn(.1,L.air)),l.rotate(L.s*1.7),T(Ke,0,0,.58),T(rn,0,0,.47),T(Ke,0,0,.41),T(Z,0,0,.32),T(Ke,0,0,.27);for(let De=0;De<18;De++)l.rotate(Or/9),v("#363338",-.079,-.61,.164,.08),De%2===0&&A(St,.028,0,0,0,.26);T(Z,0,0,.088),l.restore()}l.restore()}let K=[],we=[];function be(L,F){let B=L.land>.19&&L.land>(we[L.i]||0)+.035;if(we[L.i]=L.land,!F||L.v<2||L.air>.06)return;let J=Hs(L.s-b.s)<16,$=(1-Bi(L.s)*.52)*(.23+L.v/43+Hs(L.steer)*.6),Z=B?J?95:13:Nn(Fi()+F*(J?122:25)*$);for(let W=0;W<Z;W++){let Q=Fi()>.5?1:-1,De=J&&Fi()<.69,ve=(B?8.8:4.2*$)*Fi(),Ee=L.x+Q*1.23,Xe=L.s-1.38+Fi()*.39;K.push({x:Ee,s:Xe,y:Le(Ee,Xe)+.15,vx:L.vx*.37+Q*(1+ve),vy:ve*(De?1:.38),vs:h?L.v*(B?.54:.34)-Fi()*5:-Fi()*3,t:0,r:De?.014+Fi()*.045:.72+Fi()*.66,grit:De})}}function Te(L){let F=[];for(let B of K){if(B.t+=L,B.t>1.24||B.s<b.s-36||B.grit&&B.y<Le(B.x,B.s))continue;B.x+=B.vx*L,B.y+=B.vy*L,B.s+=B.vs*L,B.vy-=L*(B.grit?9.81:1.25);let J=X(B.x,B.y,B.s);if(!J||B.s>b.s+164)continue;F.push(B);let[$,Z,W]=J,Q=W*(B.r+(B.grit?0:B.t*2.51));Z-Q>u||$+Q<0||$-Q>c||(B.grit?(l.globalAlpha=.8*(1-B.t/1.24),T("#8a441e",$,Z,Qn(2.2,Q*.47),Qn(1.5,Q*.3))):(l.globalAlpha=(1-B.t/1.24)**2*(h?.57:.42),l.drawImage(I,$-Q,Z-Q,2*Q,2*Q)))}K=F,l.globalAlpha=1}function j(L,F){let B=ei(0,L.y-Le(L.x,L.s));w=Qn(c/10.6,u/(7.25+.8*B)),m=u*(.68-.36*Be(B/8,0,1)),y=u*.49-B*w*.29,O();let J=c/w;for(let $=Nn(L.s-J);$<=L.s+J;$++){let Z=X(L.x,Le(L.x,$),$),W=X(L.x,Le(L.x,$+1),$+1),Q=(Z[1]-W[1])/w,De=Be(Q*1.9,-.75,.75);_("rgb("+Nn(232+22*De)+","+Nn(156+38*De)+","+Nn(75+31*De)+")",Z[0]-.6,Z[1],W[0]+.6,W[1],W[0]+.6,u,Z[0]-.6,u),A("#ffdb8d",2,Z[0],Z[1],W[0],W[1]);for(let ve=1;ve<16;ve++){let Ee=ci($+ve*2.16);v(ve%2?"#893d272c":"#ffcd7888",Z[0]+Ee*w,Z[1]+(W[1]-Z[1])*Ee+ci($*ve*.06)*u*.44,w*.062,1.6)}}if(U){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let $=w*8/512,Z=L.s%8*w;l.translate(-Z,m),l.scale($,$*.43),v(U,Z/$,0,c/$,(u-m)/($*.43)),l.restore()}T("#59311d6e",c*.51,m+B*w,w*2.4,w*.092),ne(L,F)}function ee(L){let F=X(L.x,Le(L.x,L.s),L.s);if(!F)return;let[B,J,$]=F;if(B<-$*3||B>c+$*3||J<-$*4)return;let Z={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[L.kind],W=Be((L.s-b.s)*.014,1,2.5);if(l.save(),l.translate(B,J),l.scale($,$),T("#491c1088",0,.04,1.45,.22),Z){v(Z+"33",-.49,-6,.98,5),v(Ke,-.8,-1.35,1.6,1.35);for(let Q of[-1,1])v(rn,Q*.66-.07,-1.33,.14,1.28),v(Z,Q*.49-.035,-1.27,.07,1.16);v(Z,-.81,-1.3,1.62,.14),T(Ke,0,-2.4*W,.75*W),T(Z,0,-2.4*W,.68*W),S({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[L.kind],0,-2.09*W,.87*W,Ke)}else{if(L.kind==="tires")for(let Q=0;Q<3;Q++)v(Q===1?"#38373a":Ke,-.85,-.36*(Q+1),1.7,.33),T(rn,0,-.36*(Q+1),.85,.079);else if(L.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),T(rn,0,-1.24,.56,.1);for(let Q of[.3,.93])v(St,-.58,-Q,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(rn,-.66,-1.22,1,.42);for(let Q=-3;Q<=3;Q++)v(St,Q*.19,-.87,.06,.74)}_("#ffc756",0,-2.83*W,.73*W,-1.53*W,-.73*W,-1.53*W),S("!",0,-1.71*W,.91*W,Ke)}l.restore()}function he(L){for(let F of[-1,1]){let B=It(L.s)+F*on(L.s),J=X(B,Le(B,L.s),L.s);if(!J)continue;let[$,Z,W]=J;v(Ke,$-.12*W,Z-4*W,.24*W,4*W),v("#ffbb26",$-.65*W,Z-4*W,1.3*W,2.3*W);for(let Q of[3.8,3])A(Ke,W*.24,$-.54*W,Z-(Q-.52)*W,$,Z-Q*W),A(Ke,W*.24,$,Z-Q*W,$+.54*W,Z-(Q-.52)*W)}}function ze(L,F,B){let J=B===3?18:B===1?13.8:B===4?7.8:10.25,$=B===3?2.68:B===1?6.18:B===4?3.13:4.15;f=B===3?Qn(c*1.66,u*2.18):Qn(c*.89,u*.93)*(1-F.v*.00155-F.boost*.041),p=F.x-J*g,d=F.s-J;let Z=Be(F.pitch,-.25,.24)*.56;x=ei(F.y+$-Z*J,Le(p,d)+1.6),y=u*(B===3?.75:.787)-(x-F.y)*f/J,O();let W=L.list.filter(ve=>!ve.out&&!ve.reboot&&ve.s>d+2.4&&ve.s<b.s+278&&(!ve.done||ve===F)).sort((ve,Ee)=>ve.s-Ee.s);if(!L.test){for(let ve=F.cursor;ve<Bn.length&&Bn[ve].s-F.s<210;ve++)L.spent.includes(ve)||W.push(Bn[ve]);for(let[ve,,Ee]of Si){let Xe=ve-Ee*.57;Xe>F.s-5&&Xe<F.s+212&&W.push({kind:"jump",s:Xe})}W.sort((ve,Ee)=>ve.s-Ee.s)}se=Hs(F.x-It(F.s))>12;let Q=Nn(F.s+280),De=te(Q);for(let ve=Q-1;ve>d+.29;ve--){let Ee=ve-F.s,Xe=Ee>130?8:Ee>60?4:Ee>24?2:1;if(ve%Xe&&ve!==46)continue;let ke=te(ve);for(re(ve,De,ke),De=ke;W.length&&W[W.length-1].s>=ve;){let Fe=W.pop();Fe.kind==="jump"?he(Fe):Fe.kind?ee(Fe):G(Fe,Ze(L,Fe))}}}function Oe(L,F,B,J){n=L.series||0,c=innerWidth,u=innerHeight;let $=Qn(devicePixelRatio,1.6,2048/c);(a.width!==Nn(c*$)||a.height!==Nn(u*$))&&(a.width=Nn(c*$),a.height=Nn(u*$)),l.setTransform($,0,0,$,0,0),b=F,h=J===2,g+=(Math.tan(F.yaw*.89)-g)*(1-Math.exp(-B*7.2)),f=u*.91,l.save(),e&&de(L),(L.services||L.service)&&z(L),h?j(F,Ze(L,F)):ze(L,F,J);for(let W of L.list)!W.out&&!W.reboot&&(!h||W===F)&&Hs(W.s-F.s)<125&&be(W,B);Te(B),e&&fe(L,B);let Z=l.createRadialGradient(c*.5,u*.48,u*.25,c*.5,u*.48,Math.hypot(c,u)*.55);Z.addColorStop(0,"#06101d00"),Z.addColorStop(1,"#07101c55"),v(Z,0,0,c,u),l.restore()}function Ue(){je.length=0,q.length=k.length=oe=0,g=0,K=[],we=[],b=null}return{draw:Oe,project:H,reset:Ue}}var yd={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function Y1(i,e){let t=q1(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let g of Object.keys(yd)){let h=s[g]=new Image;h.src=g+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(g){if(!l.length)for(let I=0;I<8;I++){let E=new Image;E.src="crawl-"+I+".webp?v=17",l.push(E)}let h=r.idx,b=r.time%1.4,w=b<.14||b>.24&&b<.35,m=0;r.deployed&&(r.done&&r.cheer>.05?m=89+Math.floor(r.time*11)%7:r.done?m=95:r.moving?m=o[h]+Math.floor(r.travel*(a[h]-o[h])):m=a[h]+(r.hit>.02?1+Math.round(r.hit*6):w?0:1)),l[Math.floor(m/12)]?.naturalWidth||(m=c);let v=l[Math.floor(m/12)];if(!v?.naturalWidth)return;c=m;let _=innerWidth,A=innerHeight,T=Math.min(Math.max(A,_*9/16),_*1.22),S=T*16/9,M=(_-S)*.5,C=A-T+Math.sin(g.s*.47)*A*.003;n.save(),n.setTransform(n.canvas.width/_,0,0,n.canvas.height/A,0,0),n.drawImage(v,m%3*864,Math.floor(m%12/3)*486,864,486,M,C,S,T),n.restore()}let f=H1(i,r),p=e.sim.list.slice(1),d=null,x=1;function y(g,h,b){let w=r.mode==="eyes",m=r.mode==="drive";if(t.draw({...g,test:!0,list:m?g.list:p},h,b,m?0:4),f()){d=null;return}if(r.crew){r.marks=[],d=null,u(h);return}if(m){r.marks=[],d=null;return}let v=(w?"visor":"unit")+r.idx,_=s[v],A=innerWidth,T=innerHeight,S=Math.max(T,A*9/16),M=S*16/9,C=(A-M)*.5-(w?r.turn*A*.1:0),I=(T-S)*.5+Math.sin(h.s*.47)*T*.003+(w?r.look*T*.9:0);if(r.marks=yd[v].map(([R,U,O])=>[(C+M*R*.01)*100/A,(I+S*U*.01)*100/T,O]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/A,0,0,n.canvas.height/T,0,0),!_.naturalWidth){n.fillStyle="#101820",n.fillRect(A*.34,T*.4,A*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",A/2,T*.4+29),n.restore();return}let E=Math.round(r.hit*5);d!==v&&(x=0,d=v),x=Math.min(1,x+b*9),n.drawImage(_,E%2*800,Math.floor(E/2)*450,800,450,C,I+T*(1-x)*.028,M,S);for(let[R,[U,O]]of r.marks.entries())r.fix[R]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(U*A/100,O*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",U*A/100,O*T/100+6));n.restore()}return{draw:y,replay:t.reset,reset:t.reset}}function Z1(i){let e,t,n,r,s,o=!1,a=0,l=1;function c(w){o=!!w,t&&!i&&t.gain.setTargetAtTime(o?0:.69,e.currentTime,.012)}function u(){!i||!i.bus||(e=i.ctx,t=i.bus,s=i.noise)}function f(){if(i){u();return}let w=globalThis.AudioContext||globalThis.webkitAudioContext;if(w){if(!e)try{e=new w({latencyHint:"interactive"});let m=e.createDynamicsCompressor();m.threshold.value=-13,m.knee.value=7,m.ratio.value=7,m.attack.value=.002,m.release.value=.095,t=e.createGain(),t.gain.value=0,t.connect(m).connect(e.destination);let v=(A,T)=>{let S=e.createBuffer(1,Math.round(A*e.sampleRate),e.sampleRate),M=S.getChannelData(0);for(let C=0;C<M.length;C++)M[C]=T(C/M.length);return S};s=v(2,()=>2*Math.random()-1);let _=(A,T)=>{let S=e.createBufferSource(),M=e.createBiquadFilter(),C=e.createGain();return C.gain.value=0,M.frequency.value=T,S.buffer=A,S.loop=!0,S.connect(M).connect(C).connect(t),S.start(),{gain:C.gain,rate:S.playbackRate,cut:M.frequency}};n=_(v(.32,A=>{let T=2*Math.PI*32*A+.105*Math.sin(A*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),r=_(s,830),c(o)}catch{e?.close().catch(()=>{}),e=t=null;return}e.state!=="running"&&e.resume().catch(()=>{})}}function p(w,m,v,_,A,T=0,S=0){if(!e||o||e.state!=="running")return;let M=e.currentTime+S,C=w==="bandpass",I=C?e.createBufferSource():e.createOscillator(),E=C?e.createBiquadFilter():I;C&&(I.buffer=s,I.connect(E)),E.type=w,E.frequency.setValueAtTime(m,M),E.frequency.exponentialRampToValueAtTime(v,M+A);let R=e.createGain(),U=e.createStereoPanner();U.pan.value=T,R.gain.setValueAtTime(0,M),R.gain.linearRampToValueAtTime(_,M+.002),R.gain.exponentialRampToValueAtTime(1e-4,M+A),E.connect(R).connect(U).connect(t),C?I.start(M,Math.random()):I.start(M),I.stop(M+A+.005)}function d(w,m,v,_,A=0,T=0,S=.084){if(!e||o||e.state!=="running")return;let M=e.currentTime+T,C=.965+Math.random()*.07,I=e.createGain(),E=e.createStereoPanner();I.connect(E).connect(t),E.pan.value=A,I.gain.setValueAtTime(1e-4,M),I.gain.linearRampToValueAtTime(S,M+.014),I.gain.exponentialRampToValueAtTime(S*.44,M+_*.68),I.gain.exponentialRampToValueAtTime(1e-4,M+_);for(let R of[1,2.06]){let U=e.createOscillator(),O=e.createGain();O.gain.value=R===1?1:.19,U.type=R===1?"sine":"triangle";let X=U.frequency;X.setValueAtTime(w*R*C,M),X.exponentialRampToValueAtTime(m*R*C,M+.38*_),X.exponentialRampToValueAtTime(v*R*C,M+_),U.connect(O).connect(I),U.start(M),U.stop(M+_+.01)}}function x(w){w==="out"?(p("bandpass",2200,420,.45,.13),d(490,1520,1190,.19,-.14,.042),d(1270,813,1880,.24,.15,.23)):w==="home"?d(1520,760,280,.35,.2):d(570,1040,640,.12,-.22,0,.054)}function y(w=0,m=0){if(!e||e.state!=="running")return;let v=e.currentTime,_=Math.min(1,Math.abs(w)/54);if(!i){let A=.54+1.29*_+.014*Math.sin(21*v)+.009*Math.sin(13*v);n.rate.setTargetAtTime(A,v,.06),n.cut.setTargetAtTime(205+_*610,v,.08),n.gain.setTargetAtTime(.069+.066*_,v,.05),r.cut.setTargetAtTime(460+_*1250,v,.12),r.gain.setTargetAtTime(.019+.245*_,v,.1)}if(m>.025&&v>=a){a=v+.28-.12*m,l*=-1;let A=.32*l,T=.38+.62*m;l>0&&d(620,920+Math.random()*440,490,.142,A,.014,.031*T),p("triangle",380+42*l,1130,.034*T,.175,A),p("bandpass",1220,3300,.094*T,.136,A),p("sine",413,191,.078*T,.088,A,.098),p("bandpass",3800,1840,.17*T,.074,A,.098)}}function g(){let w=.95+.1*Math.random();p("sine",157*w,47,.56,.174),p("bandpass",954,260,.48,.135),p("bandpass",2580,1080,.18,.068,.15);for(let[m,v,_,A]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])p("sine",m*w,m*w*.987,v,_,A);p("bandpass",3900,1560,.094,.079,-.22,.045),d(340,665,420,.1,.16,.073,.037)}function h(w){u();let m=(w-1)*.54;p("bandpass",4600,420,.51,.29,m),p("sawtooth",166,48,.078,.19,m,.024);for(let[v,_]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])p("sine",v,v*.82,.063,.23,m,_),p("bandpass",v*2,v,.21,.09,m,_)}function b(){d(890,1320,880,.112,-.17,.08),d(1080,1980,1680,.218,.15,.19)}return{start:f,update:y,hammer:g,success:b,mute:c,call:x,shear:h}}var{sin:J1,cos:_3}=Math;function K1(i){let e=new bt,[t,n]=On[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,p,d,x,y,g){let h=new nt(new an(f,p,d),new pt({color:u,metalness:.62,roughness:.38}));return h.position.set(x,y,g),h.castShadow=h.receiveShadow=!0,e.add(h),h}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new Tt({color:16740373,transparent:!0,depthWrite:!1}),l=new nt(new Ms(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,p){l.visible=p&&f<3,l.scale.setScalar(1+.056*J1(u*7)),a.color.setHex(f===3?5701083:p?16757270:16726018),a.opacity=p?.88+.12*_3(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((d,x)=>{d.rotation.y=J1(x*4)*(3-f)*.067,d.position.y=.047+.007*(3-f)})}}}var{sin:zr,cos:$1,atan:_d,hypot:b3,exp:af,max:bd,min:Md}=Math,yi=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Sd=V;function j1(i){let e=Nd([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=Qu(),r=On.map((Y,ce)=>K1(ce)),s=new bt;s.add(n.group,...r.map(Y=>Y.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,p=0,d=0,x=0,y=-1,g=0,h=0,b=0,w=!1,m=-1,v=0,_=0,A=0,T=0,S=0,M=Od(o,t,i),C=[0,2,1];function I(Y=!0){_=0,a=e.t=0,l=c=-10,y=-1,u=f=h=g=S=b=0,w=!1,M.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:Y,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),A=-.11,T=-.675,t.s=38,t.hp=19,t.v=25,E(0)}function E(Y){Y<0||Y>2||(_=0,y=-1,o.idx=Y,d=A,x=T,p=a,f=.32+b3(On[Y][0]-.11-A,On[Y][1]+.36-T)*.71,g=a+f,o.turn=o.look=0)}function R(Y){if(Y==="demo"){I(!0);return}if(Y==="restart"){I(!1);return}if(Y==="standby"){I(!1),o.crew=!0,o.loop=1,u=0;return}if(Y==="deploy"){if((o.demo||o.done)&&R("standby"),o.crew&&o.deployed){o.deployed=!1,_=0,y=-1,u=0,i.call?.("home");return}o.pilot&&(M.stop(),w=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,m=-1,o.look=o.turn=0,u=1,A=-.13,T=-.34,n.group.rotation.y=0,E(o.fix.findIndex(se=>se<3)),f=1.52,g=a+f,v=a,i.call?.("out");return}if(o.crew&&Y!=="pilot"&&Y!=="drive")return;if(Y==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,M.init(),o.x=A,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&I(!1),o.pilot||M.init(),_=0,y=-1,u=1,M.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){Y==="drive"?(M.stop(),o.mode="drive",n.group.visible=!1):Y==="camera"?o.mode="eyes":Y==="center"?M.center():Y==="strike"&&o.mode==="eyes"&&M.strike();return}if(Y==="strike"||Y==="repair"){if(o.demo&&o.done&&I(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let se=o.fix.findIndex(te=>te<3);if(se<0)return;E(se)}_=Md(3-o.fix[o.idx],Y==="repair"?3:_+1);return}if(Y==="drive"){o.crew&&(o.pilot=!0,M.init(),M.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,_=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let ce=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}ce&&Y!=="camera"&&(o.mode="eyes"),Y==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(Y==="left"||Y==="right")&&E((o.idx+(Y==="left"?2:1))%3),typeof Y=="number"&&o.idx!==Y&&E(Y)}I();function U(Y,ce={}){a+=Y,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?I(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=yi((a-4.15)/.6)*(1-yi((a-5.25)/.6)),(S===0&&a>5.72||S===1&&a>8.64)&&(S++,E(C[S]))):b=0;let se=o.mode==="drive",te=0;if(o.pilot)se||(te=M.walk(Y,ce,a,n));else{let k=o.crew&&o.deployed;k&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(E(o.fix.findIndex(Pe=>Pe<3)),f=1.06,g=a+f,i.call?.("move")),o.look+=((o.crew?0:ce.look||b||0)-o.look)*(1-af(-Y*9)),o.turn+=((o.crew?0:ce.turn||0)-o.turn)*(1-af(-Y*8)),u=Be(u+(se?-Y:Y)*1.38,0,1);let oe=On[o.idx],de=Be((a-p)/f,0,1),Se=yi(de);A=d+(oe[0]-.038-d)*Se,T=x+(oe[1]+.36-x)*Se;let Me=(!o.crew||k)&&!se&&Se===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,fe=k?a>g+.24:o.demo?a>1.79&&a>g+.24:ce.hit||_>0;Me||(y=-1),Me&&fe&&a-l>(k?.62:.354)&&o.fix[o.idx]<3&&y<0&&(y=a),y>=0&&a-y>=.127&&(y=-1,c=l=a,i.hammer(),_=bd(0,_-1),o.fix[o.idx]++,t.hp=Md(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(w=!0,m=a));let P=y>=0?.88*yi((a-y)/.127):1-yi((a-c)/.276);o.busy=_>0||y>=0,o.hit=P,o.done=w,o.moving=Se<1||u<1,o.label=oe[2],te=o.moving?1:0;let ue=yi(u),pe=-.31+(T+.31)*ue,Re=o.mode==="eyes"&&u>.8,_e=.102*(1-yi((Math.abs(A)-.26)/.13))*(1-yi((-pe-1.03)/.22)),Ce=Re?1.133+.063*(pe+1.5)+_e+.012*te*zr(24*a):ua(A*ue,pe);n.group.position.set(A*ue,Ce,pe),o.travel=de,o.cheer=k&&o.done?yi((a-m-.28)*3)*(1-yi((a-m-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!k&&(te=0),n.group.visible=u>.015&&(!o.crew||k),n.group.scale.setScalar(bd(.01,ue)),n.update(a,P,Re,te,o.cheer,{progress:de,dx:oe[0]-.038-d,dz:oe[1]+.36-x})}r.forEach((k,oe)=>k.update(a,o.fix[oe],oe===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,se&&!o.demo?(h=Be(h+(ce.steer||0)*Y*7,-6.3,6.3),t.v=Be(t.v+(ce.gas?10:ce.brake?-14:0)*Y,12,39)):(h*=af(-Y*1.5),t.v+=(25+2*zr(a*.85)-t.v)*(1-af(-Y*1.5))),t.s+=Y*t.v,o.distance=Md(900,t.s-38);let ge=a%36,re=[h,-4.8,4.8,-4.4],q=[0,-35+ge*6,46-ge*4,28+ge*2];for(let k of e.list){let oe=k.i;k.s=t.s+q[oe],oe&&(k.v=t.v+[0,6,-4,2][oe]),k.x=It(k.s)+re[oe]+(oe?.36*zr(a+oe):0),k.y=Le(k.x,k.s),k.yaw=_d(Oi(k.s))+(oe||!se?0:(ce.steer||0)*.113),k.pitch=_d((Le(k.x,k.s+1)-Le(k.x,k.s-1))*.5),k.roll=_d((Le(k.x+.9,k.s)-Le(k.x-.9,k.s))*.556),k.vx=k.v*zr(k.yaw),k.steer=Be(Oi(k.s+6)-Oi(k.s-6),-.5,.5)}i.update(t.v,te*(se?0:1))}let O=new Sd,X=new Sd,H=new Sd;function me(Y,ce,se){let te=se.children[0];if(s.parent!==te&&te.add(s),te.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let re=n.group.position;if(o.pilot){let q=zr(o.yaw),k=$1(o.yaw),oe=$1(o.pitch);O.set(re.x-.065*q,re.y+.51,re.z+.065*k),X.set(O.x+q*oe,O.y-zr(o.pitch),O.z-k*oe)}else O.set(re.x,re.y+.51+.004*zr(a*19),re.z+.065),X.set(re.x+.032+.6*o.turn,re.y+.113+.455*o.look,re.z-.382);Y.fov=70,Y.near=.026}else if(o.crew){let re=o.deployed?yi((a-v)/1.37):0,q=n.group.position,k=bd(0,.94-Y.aspect)*1.85,oe=q.x*re,de=-1.06+(q.z+1.1)*re;O.set(oe-1.43+.38*re+.15*zr(a*.71),2.39-.37*re+k*.39,de-3.18+1.4*re-k),X.set(oe*.89,1.43+re*.023,de-.062),Y.fov=35+k*7,Y.near=.056}else if(o.mode==="drive")O.set(0,3.54,7.4),X.set(0,1.16,-7.8),Y.fov=57,Y.near=.14;else{let re=o.demo?1-yi((a-.22)/2.04)+yi((a-12.1)/2.6):.105,q=zr(a*.43)*.27;O.set(-1.71-1.7*re+q,2.03+.58*re,-3.33-2.72*re),X.set(-.075,1.395-.32*re,-1.03+.96*re),Y.fov=37,Y.near=.074}Y.position.copy(te.localToWorld(O)),ce.copy(te.localToWorld(X)),Y.lookAt(ce),Y.updateProjectionMatrix(),Y.updateMatrixWorld(),o.marks=r.map(({part:re})=>(H.set(0,.104,0),re.localToWorld(H).project(Y),[(1+H.x)*50,(1-H.y)*50,H.z]))}return{sim:e,p:t,state:o,view:me,update:U,act:R,bot:n}}var ot=i=>document.getElementById(i),df=[...document.querySelectorAll(".mark")],Q1=[...document.querySelectorAll(".panelButton")],Tl=new Set,Ws=i=>Tl.has(i),mf=Z1(),kt=j1(mf),Ae=kt.state,cf=["Left intake","Nose plate","Right intake"],ls=!1,Td=!1,Ad=!1,qs=!1,cs=!1,uf=new URLSearchParams(location.search),M3=Ed(),Qi=Cd(ot,Ae,Al,uf),Ys,ff,pf=!1,wd=0,hf=0,Rt=(i,e)=>{ot(i).textContent!==String(e)&&(ot(i).textContent=e)};function Al(){if(!Td){Td=!0,ls=!0;try{mf.start()}catch{ls=!1}Rt("sound",ls?"Sound on":"Sound off")}}function Xs(){pf||(pf=!0,Ys=Y1(ot("road"),kt),Ys.reset(),ff?.dispose(),ot("quality").hidden=!0,Rt("renderer","Lite"))}function S3(){if(new URLSearchParams(location.search).has("lite"))return Xs();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return Xs();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return Xs();i.addEventListener("webglcontextlost",Xs),ff=new ll({canvas:i,context:e,antialias:!1,alpha:!1}),ff.setSize(innerWidth,innerHeight,!1),Ys=G1(ot("road"),ff,kt),Ys.reset(kt.sim)}catch{Xs()}}function cn(i){Al(),cs=!1,Ae.crew&&i==="reset"?kt.act("standby"):Ae.crew&&i==="cycle"?kt.act("drive"):Ae.pilot&&i==="reset"?(kt.act("restart"),kt.act("pilot")):Ae.pilot&&typeof i=="number"?kt.act("strike"):i==="try"||i==="reset"?(kt.act("restart"),kt.act("camera"),i==="try"&&kt.act("repair")):i==="cycle"?kt.act(Ae.mode==="drive"?"camera":"drive"):typeof i=="number"?(Ae.mode==="drive"&&kt.act("camera"),kt.act(i),kt.act("repair")):kt.act(i),Rt("status",i==="demo"?"Replaying demo":i==="cycle"&&Ae.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+cf[Ae.idx]:"Switching view")}ot("sound").onclick=()=>{if(!Td){Al();return}ls=!ls,mf.mute(!ls),Rt("sound",ls?"Sound on":"Sound off")};ot("deploy").onclick=()=>cn("deploy");ot("pilot").onclick=()=>cn("pilot");ot("replay").onclick=()=>cn("demo");ot("reset").onclick=()=>cn("reset");ot("eye").onclick=()=>cn("camera");ot("exit").onclick=()=>cn("cycle");ot("look").onclick=()=>{if(Ae.pilot)return cn("center");Al(),cs=!cs};var em=-1/0;ot("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Ae.pilot||Ae.mode!=="eyes"||Ae.done||(i.preventDefault(),em=performance.now(),cn("strike"))};ot("primary").onclick=i=>{i.detail&&performance.now()-em<650||(Ae.crew?cn(Ae.done?"standby":"deploy"):Ae.pilot?cn(Ae.mode==="drive"?"pilot":Ae.done?"drive":"strike"):Ae.demo||Ae.mode==="drive"&&Ae.done?cn("try"):Ae.mode==="drive"?cn("camera"):Ae.done?cn("drive"):cn("repair"))};for(let i of[df,Q1])i.forEach((e,t)=>e.onclick=()=>cn(t));ot("road").onclick=i=>{if(Ae.pilot||Ae.crew)return;if(Ae.demo){cn("try");return}if(Ae.mode==="drive"||Ae.done)return;if(cs){cs=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=Ae.idx;for(let[s,[o,a,l]]of(Ae.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?cn(r):cn("strike")};var lf={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!lf[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(Tl.add(e),Al(),Ae.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&cn(t);return}if(Ae.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&cn(t);return}Ae.mode==="drive"&&["left","right"].includes(lf[e])||lf[e]&&cn(lf[e])}});addEventListener("keyup",i=>Tl.delete(i.code));addEventListener("blur",()=>{Tl.clear(),Qi.reset()});document.addEventListener("visibilitychange",()=>{Ad=document.hidden,mf.mute(Ad||!ls),Tl.clear(),Qi.reset(),hf=0});function w3(){let i;try{i=navigator.getGamepads?.()}catch{}let e=M3(i,Ae,cn),t=Qi.axes;qs=e.connected;let n=(l,c)=>Number(Ws(l))-Number(Ws(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:Ws("Space")||e.hit,look:Ws("KeyW")||Ws("ArrowUp")||e.up||cs?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||Ws("ArrowUp")||e.gas,brake:s>.23||Ws("ArrowDown")||e.brake}}function T3(i){let e=Qi.enabled;Rt("mode",i?"Manual drive":"Autodrive  /  "+(qs?"Pad online":e?"Touch":"Manual bot")),Rt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=Ae.target>=0,n=i?"You have the wheel":Ae.done?"Armor restored":Ae.notice>0?Ae.feedback:Ae.label+"  \xB7  "+(t?Ae.fix[Ae.idx]+"/3  \xB7  In reach":Ae.pitch<=.32?"Look down":Ae.range<.45?"Step closer":"Follow the orange dots");Rt("status",n),Rt("help",i?e?"Move stick up for gas, down to brake":qs?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Ae.done?"Take the wheel or reset to practice again":e?(Qi.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":qs?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),Rt("primary",i?"Pilot 42":Ae.done?"Drive":"Hammer"),ot("primary").disabled=!1,ot("primary").classList.toggle("armed",t&&!Ae.done&&!i),ot("primary").classList.toggle("swing",Ae.hit>.48),ot("eye").hidden=ot("stations").hidden=!0,ot("look").hidden=i,ot("exit").hidden=i||Ae.done,Rt("look","Center");let r=ot("pointer").style;r.left=50+Ae.x*53+"%",r.top=50+Ae.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Ae.yaw+"rad)",On.forEach(([s,o],a)=>{let l=ot("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Ae.fix[a]===3?"fixed":a===Ae.target?"hot":""}),ot("scope").hidden=i}function A3(){ot("scope").hidden=ot("stations").hidden=ot("eye").hidden=ot("look").hidden=!0,ot("exit").hidden=ot("reset").hidden=!1,ot("primary").disabled=!1;for(let i of df)i.hidden=!0;Rt("primary",Ae.done?"Reset track":Ae.deployed?"Recall 42":"Deploy 42"),Rt("exit","Drive"),Rt("view","42   /   Exterior"),Rt("mode","Autodrive  /  "+(Ae.deployed?Ae.done?"All clear":"Repairing":"Standby")),Rt("status",Ae.done?"42  /  Armor restored":Ae.deployed?Ae.label+"  \xB7  "+(Ae.moving?"Crawling":Ae.fix[Ae.idx]===3?"Repaired":Ae.fix[Ae.idx]+" / 3 hits"):"42 ready  /  "+(3-Ae.fix.filter(i=>i===3).length)+" panels left"),Rt("help",Ae.done?"Drive or reset the repair loop":qs?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function E3(){let i=Ae.mode==="drive",e=Ae.mode==="eyes",t=Ae.fix.filter(r=>r===3).length;if(Qi.refresh(),document.body.classList.toggle("crew",Ae.crew),ot("deploy").hidden=Ae.crew||Ae.done&&Ae.pilot,Rt("pilot","Pilot 42"),Rt("reset","Reset"),ot("pilot").hidden=Ae.pilot,ot("layout").hidden=!(Ae.pilot&&Qi.enabled),ot("quality").href=Ae.pilot?"?lite=1&pilot=1"+(Qi.enabled?"&layout="+Qi.layout:""):Ae.crew?"?lite=1&crew=1":"?lite=1",Rt("hp",kt.p.hp),Rt("repaired",t+" / 3 repaired"),ot("bar").firstElementChild.style.cssText="width:"+kt.p.hp+"%;background:"+(Ae.done?"var(--mint)":"var(--orange)"),Rt("mph",Math.round(kt.p.v*2.237)),Rt("lap","Loop "+String(Ae.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Ae.distance)+" / 900 m"),Ae.crew){A3();return}if(Ae.pilot){ot("reset").hidden=!1,Rt("exit","Drive");for(let r of df)r.hidden=!0;T3(i);return}ot("scope").hidden=!0;let n=Ae.fix[Ae.idx]<3?Ae.idx:Ae.fix.findIndex(r=>r<3);Rt("mode",Ae.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),Rt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),Rt("status",Ae.done?"Armor restored":i?"You have the wheel":Ae.look>.55?"Road ahead":Ae.label+"   /   "+(Ae.moving?"Moving":Ae.fix[Ae.idx]===3?"Repaired":Ae.fix[Ae.idx]+" of 3 strikes")),Rt("help",Ae.demo?"Click Start repair to fix the first panel.":i?qs?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Ae.done?"All panels repaired. Take the wheel or reset.":qs?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),Rt("primary",Ae.demo||i&&Ae.done?"Start repair":i?"Pilot 42":Ae.done?"Drive":Ae.busy?"Repairing\u2026":"Repair "+cf[n]),ot("primary").disabled=!!(Ae.busy&&!Ae.demo&&!i&&!Ae.done),ot("eye").hidden=i||Ae.demo,ot("look").hidden=!e||Ae.demo,ot("exit").hidden=i||Ae.done||Ae.demo,ot("reset").hidden=Ae.demo,ot("stations").hidden=Ae.demo||i||Ae.done,Rt("look",cs?"Look down":"Look up"),Rt("eye",e?"Exterior":"Bot view"),Rt("exit","Drive"),ot("primary").classList.remove("armed","swing"),Q1.forEach((r,s)=>{r.textContent=cf[s]+"  "+(Ae.fix[s]===3?"\u2713":Ae.fix[s]+"/3"),r.className="panelButton "+(Ae.fix[s]===3?"fixed":s===Ae.idx?"active":""),r.disabled=Ae.fix[s]===3}),df.forEach((r,s)=>{let[o,a,l]=Ae.marks?.[s]||[0,0,2];r.hidden=i||Ae.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Ae.fix[s]===3||Ae.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Ae.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Ae.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+cf[s]))})}function tm(i){let e=hf?(i-hf)*.001:.016;if(hf=i,!Ad){pf||(wd=e>.18?wd+1:0,(wd>=3||e>1.5)&&Xs());let t=w3(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);kt.update(r,t),n-=r,(Ae.wrapped||Ae.time<.07)&&(cs=!1,Ys.replay())}while(n>1e-5);try{Ys.draw(kt.sim,kt.p,Math.min(e,.064),0)}catch(r){if(pf)throw r;Xs(),Ys.draw(kt.sim,kt.p,.016,0)}E3(),ot("load").hidden=!0}requestAnimationFrame(tm)}uf.has("pilot")||uf.has("layout")?kt.act("pilot"):uf.has("crew")&&kt.act("standby");ot("load").querySelector("a").href=Ae.pilot?"?lite=1&pilot=1"+(Qi.enabled?"&layout="+Qi.layout:""):Ae.crew?"?lite=1&crew=1":"?lite=1";S3();requestAnimationFrame(tm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
