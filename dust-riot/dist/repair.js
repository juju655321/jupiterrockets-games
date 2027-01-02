(()=>{function Ip(){let i=[],t,e=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(d=>d?.connected),a=o.find(d=>/8bitdo|pro 2/i.test(d.id))||o[0],l=a&&a.index+" "+a.id;t!==l&&(i=[]),t=l;let c=Array.from(a?.buttons||[],d=>d.pressed||d.value>.52),u=d=>c[d]&&!i[d],f=e(a?.axes[0]),p=e(a?.axes[1]),h=e(a?.axes[2]),g=e(a?.axes[3]),v=c[14]?-1:c[15]?1:f,x=c[12]?-1:c[13]?1:p;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=v<-.65,c[18]=v>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:v,dy:x,pan:h,tilt:g,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function Pp(i,t,e,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let x of u)x();a=null}for(let[x,d,_]of[["walk","dx","dy"],["aim","pan","tilt"]]){let b=function(){y=null,c[d]=c[_]=0,m.style.transform=""},A=function(T){if(y!==T.pointerId)return;let w=M.getBoundingClientRect(),S=w.width*.36,C=T.clientX-w.left-w.width/2,P=T.clientY-w.top-w.height/2,E=S/Math.max(S,Math.hypot(C,P));c[d]=C*E/S,c[_]=P*E/S,m.style.transform="translate("+C*E+"px,"+P*E+"px)"},M=i(x),m=M.firstElementChild,y;u.push(b),M.onpointerdown=T=>{y==null&&(T.preventDefault(),e(),y=T.pointerId,M.setPointerCapture?.(y),A(T))},M.onpointermove=A,M.onpointerup=M.onpointercancel=M.onlostpointercapture=T=>{T.pointerId===y&&b()}}let p=i("road");p.onpointerdown=x=>{!t.pilot||t.mode==="drive"||a||o==="twin"&&l||(e(),a={id:x.pointerId,x:x.clientX,y:x.clientY},p.setPointerCapture?.(x.pointerId))},p.onpointermove=x=>{if(a?.id!==x.pointerId)return;let d=2.65/Math.min(innerWidth,innerHeight);t.yaw+=(x.clientX-a.x)*d,t.pitch=Math.min(1.36,Math.max(-.26,t.pitch+(x.clientY-a.y)*d)),a.x=x.clientX,a.y=x.clientY},p.onpointerup=p.onpointercancel=p.onlostpointercapture=x=>{a?.id===x.pointerId&&(a=null)};function h(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],h();try{localStorage.setItem("dust.repair.layout",o)}catch{}},h();let g="";function v(){let x=t.pilot?t.mode:"guided";g!==x&&(f(),g=x,s.classList.toggle("manual",t.pilot),s.classList.toggle("driving",x==="drive"),s.classList.toggle("phone",!!(l&&t.pilot)),i("walk").lastElementChild.textContent=x==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:v,reset:f,enabled:l,get layout(){return o}}}function pi(i,t){return 7+3.55*Math.sin(i*.013-t*.74+.6*Math.sin(i*.021+t*.22))+1.36*Math.sin(i*.047+t*1.09+1.1)+.64*Math.cos(i*.103-t*1.63)+.37*Math.sin(i*.28+t*1.52)}var yo=(i,t)=>-.055*pi(i,t),dc=`
 float swash(float s,float t){
  return 7.+3.55*sin(s*.013-t*.74+.6*sin(s*.021+t*.22))+
   1.36*sin(s*.047+t*1.09+1.1)+.64*cos(s*.103-t*1.63)+.37*sin(s*.28+t*1.52);
 }
 float waterY(float s,float t){return -.055*swash(s,t);}
`;function zg(i){let t=[347,1644,2303,3444,4754,5328,6388,7691,8526,9422,10770,11431],e=[];function n(r,s,o,a=!1){e.push({s:r,d:i?-1:s,n:o,hostile:a,seed:r*13+(s>0?1:0)})}n(22,-1,5),i||n(35,1,5),n(78,1,4),n(185,-1,5);for(let r=0;r<12;r++){let s=r*1e3,o=r%2?-1:1;r&&n(s+112,o,4);let a=r%3!==1;n(a?t[r]-3:s+321+r*79%127,-o,4+r%3,a),n(a?s+630+r*47%125:t[r]-3,o,3+r%4,!a),n(s+978,-o,6),i||n(s+965,o,4)}return e.sort((r,s)=>r.s-s.s)}var Is=[!1,!0].map(i=>{let t=zg(i),e=[];for(let n of t){let{s:r,d:s,n:o,seed:a}=n;for(let l=0;l<o;l++)e.push({type:0,s:r+l*1.65,d:s,q:1.95+.45*Math.sin(l*17+a),seed:a+l,hostile:n.hostile&&!l});e.push({type:1,s:r-2.6,d:s,q:2.9,seed:a}),o>4&&e.push({type:1,s:r+o*1.65+1,d:s,q:2.75,seed:a+3}),e.push({type:3,s:r-.97,d:s,q:1.21,seed:a,hostile:n.hostile})}for(let n=0;n<147;n++){let r=62+n*81+n*17%31;t.some(s=>r>=s.s-8&&r<=s.s+16)||Math.abs(r-1e3*Math.round(r/1e3))<9||e.push({type:2,s:r,d:i||n%2?-1:1,q:1.72+n*23%14*.37,seed:n})}return{camps:t,pieces:e.sort((n,r)=>n.s-r.s),ambushes:t.filter(n=>n.hostile)}});var Og=["twin","heavy","rocket","twin","heavy"],Ar=i=>Og[i]||"twin";var Dp=i=>Ar(i.model)==="rocket"?1:36;function Ga(i){return Ar(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var kg=.127;var h5=.62+kg;var Up=[.521,.772,1.877,.688,1.892,1.33,.68],Vg=[.353,.624,1.952,.63,1.963,1.01,.79],Gg=[.545,1.012,1.95,.842,1.952,1.4,.65],Hg=[.521,.958,2.062,.937,2.065,1.39,.91],Fp=[.57,.816,1.963,.665,1.982,1.61,.79];function is(i,t,e,n,r,s){let o=Math.cos(n),a=Math.sin(n),l=t-i*(o*1.123-a*1.48),c=e+i*(a*1.123+o*1.48),u=[0,t-i*(.021*o+.279*a),e+i*(.021*a-.279*o)],f=[[-.448*i,t,e],u,[.448*i,t,e]];return{size:i,offset:[0,l,c],angle:n,points:f,roof:r,tail:s}}var Wg=is(.78,1.109,-1.421,.061,2.36,Up),Xg=is(.78,1.041,-1.421,.199,2.21,Up),qg=is(.69,1.354,-1.423,.222,2.48,Vg),Yg=is(.815,1.115,-1.501,.143,2.1,Gg),Lp=is(.86,1.326,-1.506,.088,2.273,Hg),Zg=is(.93,1.217,-1.48,.021,2.168,Fp),Jg=is(.93,1.217,-1.48,.021,2.168,[.595,.88,2.28,.683,2.322,1.12,.695]),$g=is(1,1.123,-1.48,0,2.1,Fp);function Er(i=3,t=2){return i===0?t===1||t===3?Xg:Wg:i===1?qg:i===2?Yg:[Jg,Lp,$g,Zg,Lp][t]}var pc=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var Kg=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Np(i){return[i,...Kg.map(([t,e,n,r,s])=>i.map((o,a)=>({...o,name:t[a],color:e[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var _o=[16735235,40959,16759809,16716581,13511935,63642];var Ls=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],zp=Np(Ls),bn=12e3;var{sin:dn,cos:Ps,abs:Wa,atan:N5,exp:B5,max:jg,min:Xa}=Math,Nt=(i,t,e)=>jg(t,Xa(i,e));function rs(i){return i=Nt(i,0,1),i*i*(3-2*i)}var Pi=i=>rs(Xa((i-3920)/260,(6110-i)/260)),Ze=i=>9.64+.55*dn(i/131)+.32*dn(i/64)+Pi(i)*1.2-.79*rs(Xa((i-6e3)/250,(8050-i)/240)),Ds=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],gc=new Float32Array(bn+1);function Bp(i){if(!i||i===Ds.length-1)return 0;let[t,e]=Ds[i],[n,r]=Ds[i-1],[s,o]=Ds[i+1],a=(e-r)/(t-n),l=(o-e)/(s-t);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Ds.length;i++){let[t,e]=Ds[i-1],[n,r]=Ds[i],s=n-t,o=Bp(i-1)*s,a=Bp(i)*s;for(let l=t;l<=n;l++){let c=(l-t)/s;gc[l]=e+(r-e)*rs(c)+c*(1-c)*(o*(1-c)-a*c)}}function fe(i){if(i<=0||i>=bn)return 0;let t=Math.floor(i);return gc[t]+(i-t)*(gc[t+1]-gc[t])}var Yi=i=>(fe(i+2)-fe(i-2))*.25,Ii=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],mc=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],Gn=[];function Ri(i,t,e){Gn.push({s:i,x:fe(i)+t,kind:e})}Ri(65,-2.65,"nitro");Ri(65,2.65,"shield");for(let i=0;i<Ii.length;i++){let[t]=Ii[i],e=i%2?1:-1,n=Ii[i+1]?.[0]??bn,r=n-t,s=i===0?-2.65:i%4===2?0:e*2.45;if(Ri(t+25,s,mc[i%3]),i%4===2&&Ri(t+25,-4.3*e,"tires"),r>235){let o=t+Math.floor(r*.52),a=e*(i%3===0?3.1:1.8);Ri(o,-a,mc[(i+1)%3]),Ri(o,a,mc[3+[2,3,1,0,1,3][i%6]])}i+1<Ii.length&&r>270&&Ri(n-76,-e*(i%4===1?.25:2.8),mc[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let t=94+191*i;Gn.every(e=>Wa(e.s-t)>14)&&Ii.every(e=>Wa(e[0]-t)>22)&&Ri(t,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let t=42+i*171;for(let e of[0,23,-23,45,-45]){let n=t+e;if(!(Gn.some(r=>Wa(r.s-n)<14)||Ii.some(r=>n>=r[0]-13&&n<r[0]+48))){Ri(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Ri(87,-1.2,"fury");Ri(245,0,"fury");var Ha=Gn.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,t)=>i-t);for(let i=1;i<Ha.length;i++){let t=Math.round((Ha[i]+Ha[i-1])/2);if(!(Ha[i]-Ha[i-1]<500))for(let e of[0,-40,40,-80,80,-120,120]){let n=t+e;if(!(Gn.some(r=>Wa(r.s-n)<18)||Ii.some(r=>n>=r[0]-15&&n<r[0]+70))){Ri(n,0,"fury");break}}}Gn.sort((i,t)=>i.s-t.s).forEach((i,t)=>{i.id=t});var xc=new Float32Array(bn+1);for(let[i,t,e]of Ii)for(let n=-e;n<=e;n++)xc[i+n]=t*.5*(1+Ps(n*Math.PI/e));function Qg(i){let t=Math.floor(i);return(i>0&&i<bn?xc[t]+(i-t)*(xc[t+1]-xc[t]):0)+(1-Pi(i))*(3.5*dn(i*.011)+1.3*dn(i*.023)+.28*dn(i*.047))+.19*dn(i*.031)}var uh=!1;function t2(i,t){uh=i.beach=!!t,i.throws=[],i.launched=0;for(let e of i.list)e.y=Ct(e.x,e.s);return i}function Ct(i,t){let e=i-fe(t),n=Wa(e);if(uh){if(e>=0)return-Xa(.99,e*.055);let g=rs((n-18)/66);return Xa(42,n)*.055+rs(n/12)*(.07*dn(t*.29+i*.43)+.05*dn(t*.087-i*.63))+g*(14+5*dn(i*.103+t*.037)+7*Ps(t*.057-i*.046)+1.8*dn(i*.53+t*.07))}if(n>=240)return 0;let r=1-Pi(t),s=0;if(n<84){s=Qg(t)+r*(e*.019*dn(t*.026)+.067*dn(t*.095+i*.22)+.028*Ps(t*.159-i*.16));let g=rs((n-Ze(t)+1.1)/51);if(g&&(s+=g*(13+8*dn(t/48+i/26)+3*dn(i/11+t/17)+6*Ps(t/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*t+.44*dn(.024*t-.013*i)+.15*dn(.038*i+.017*t)-1.22,a=.021*i-.028*t+.29*Ps(t*.052+i*.017),l=.058*i-.019*t+.81*dn(.018*i+.027*t),c=dn(o+.24*Ps(2*o)+.065*dn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=dn(l*.73+dn(o)*1.23),p=1.1-1.09*Math.sqrt(f*f+.018),h=1.7+(.09+.91*r)*(u*(16.8+6.5*Ps(a))+5.2*dn(a*.73)+2.3*dn(.041*i+.023*t)+p*(2.3+2.8*u));return n<84?s+rs((n-20)/64)*(h-s):h*(1-rs((n-120)/120))}var e2=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function n2(i,t={},e=!1){let n=t.model??i%5,r=e?48:Math.floor(i/2)*7,s=e?0:i%2?2.65:-2.65;return{i,name:t.name||e2[i],model:n,bot:!t.name,x:s,s:r,y:Ct(s,r),v:e?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:Dp({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Op(i=[],t=!1){uh=!1;let e=t?1:Nt(i.length,2,10),n=Array.from({length:e},(r,s)=>n2(s,i[s],t));return e===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),t2({t:t?0:-3.2,test:t,list:n,spent:[]},!1)}var{sin:hh,cos:i2,hypot:dh,abs:kp,min:qa,max:mh}=Math,Hn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],ph=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function r2(i,t){let e=ph.findIndex(l=>l[0]>=t),[n,r]=ph[e-1],[s,o]=ph[e],a=Nt((.39-kp(i))*10,0,1)*Nt(qa(-.42-t,t+1.24)*6,0,1);return r+(t-n)/(s-n)*(o-r)+.102*a+.1*mh(0,1-kp(t-.11)*6)}function Vp(i,t,e){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=qa(2,r+1))}function c(u,f,p,h){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Nt(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let g=hh(i.yaw),v=i2(i.yaw),x=f.dx||0,d=f.dy||0,_=.78*u/mh(1,dh(x,d)),M=Nt(i.z+_*(g*x+v*d),-1.66,1.52),m=.58-.16*Nt(qa(M+.44,1.53-M)*3,0,1),y=Nt(i.x+_*(v*x-g*d),-m,m),b=qa(1,dh(y-i.x,M-i.z)/_);i.x=y,i.z=M,i.moving=b>.03,i.notice-=u;let A=y+g*.364+v*.038,T=M-v*.364+g*.038,w=1/0;for(let[S,[C,P]]of Hn.entries()){let E=dh(C-A,P-T);i.fix[S]<3&&E<w&&(w=E,i.idx=S)}return i.target=w<=.198&&i.pitch>.32?i.idx:-1,i.label=Hn[i.idx][2],i.range=w,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(e.hammer(),i.notice=.48,i.target>=0?(t.hp=qa(100,t.hp+9),i.fix[i.idx]++,i.done=t.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(e.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:mh(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*b*hh(24*p)+.003*hh(p*19),h.group.position.set(y,r2(y,M)+i.bob,M),h.group.rotation.y=-i.yaw,h.group.scale.setScalar(1),h.group.visible=!0,h.update(p,i.hit,!0,b),b}return{init:o,stop:a,center:s,strike:l,walk:c}}var _0=0,jh=1,b0=2;var El=1,M0=2,gr=3,Qi=0,An=1,Me=2,Or=0,Os=1,ci=2,Qh=3,td=4,w0=5,hs=100,S0=101,T0=102,A0=103,E0=104,C0=200,R0=201,I0=202,P0=203,Zc=204,Jc=205,D0=206,L0=207,U0=208,F0=209,N0=210,B0=211,z0=212,O0=213,k0=214,Ef=0,Cf=1,Rf=2,ks=3,If=4,Pf=5,Df=6,Lf=7,Uf=0,V0=1,G0=2,kr=0,H0=1,W0=2,X0=3,q0=4,Y0=5,Z0=6,J0=7;var ed=300,Js=301,$s=302,ta=303,Ff=304,Cl=306,tn=1e3,us=1001,dr=1002,ai=1003,$0=1004;var Rl=1005;var Be=1006,Nf=1007;var nn=1008,nd=1008,tr=1009,id=1010,rd=1011,ea=1012,Bf=1013,xr=1014,er=1015,na=1016,zf=1017,Of=1018,ia=1020,sd=35902,od=35899,ad=1021,ld=1022,ei=1023,ko=1026,ra=1027,Ni=1028,kf=1029,Il=1030,Vf=1031;var Gf=1033,Pl=33776,Dl=33777,Ll=33778,Ul=33779,Hf=35840,Wf=35841,Xf=35842,qf=35843,Yf=36196,Zf=37492,Jf=37496,$f=37808,Kf=37809,jf=37810,Qf=37811,tu=37812,eu=37813,nu=37814,iu=37815,ru=37816,su=37817,ou=37818,au=37819,lu=37820,cu=37821,fu=36492,uu=36494,hu=36495,du=36283,pu=36284,mu=36285,gu=36286;var ll=2300,$c=2301,qc=2302,Wh=2400,Xh=2401,qh=2402;var K0=3200,j0=3201;var xu=0,Q0=1,nr="",Ye="srgb",Vs="srgb-linear",cl="linear",$e="srgb";var zs=7680;var Yh=519,t1=512,e1=513,n1=514,cd=515,i1=516,r1=517,s1=518,o1=519,Kc=35044,ve=35048;var fd="300 es",ji=2e3,fl=2001;var Nr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gp=1234567,rl=Math.PI/180,Vo=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[t&255]+Wn[t>>8&255]+"-"+Wn[t>>16&15|64]+Wn[t>>24&255]+"-"+Wn[e&63|128]+Wn[e>>8&255]+"-"+Wn[e>>16&255]+Wn[e>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function ud(i,t){return(i%t+t)%t}function s2(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function o2(i,t,e){return i!==t?(e-i)/(t-i):0}function sl(i,t,e){return(1-e)*i+e*t}function a2(i,t,e,n){return sl(i,t,1-Math.exp(-e*n))}function l2(i,t=1){return t-Math.abs(ud(i,t*2)-t)}function c2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function f2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function u2(i,t){return i+Math.floor(Math.random()*(t-i+1))}function h2(i,t){return i+Math.random()*(t-i)}function d2(i){return i*(.5-Math.random())}function p2(i){i!==void 0&&(Gp=i);let t=Gp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function m2(i){return i*rl}function g2(i){return i*Vo}function x2(i){return(i&i-1)===0&&i!==0}function v2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function y2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _2(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),p=o((t-n)/2),h=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*u,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fi={DEG2RAD:rl,RAD2DEG:Vo,generateUUID:Ur,clamp:Te,euclideanModulo:ud,mapLinear:s2,inverseLerp:o2,lerp:sl,damp:a2,pingpong:l2,smoothstep:c2,smootherstep:f2,randInt:u2,randFloat:h2,randFloatSpread:d2,seededRandom:p2,degToRad:m2,radToDeg:g2,isPowerOfTwo:x2,ceilPowerOfTwo:v2,floorPowerOfTwo:y2,setQuaternionFromProperEuler:_2,normalize:Je,denormalize:Ki},Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],p=s[o+0],h=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==p||c!==h||u!==g){let x=1-a,d=l*p+c*h+u*g+f*v,_=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let y=Math.sqrt(M),b=Math.atan2(y,d*_);x=Math.sin(x*b)/y,a=Math.sin(a*b)/y}let m=a*_;if(l=l*x+p*m,c=c*x+h*m,u=u*x+g*m,f=f*x+v*m,x===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],p=s[o+1],h=s[o+2],g=s[o+3];return t[e]=a*g+u*f+l*h-c*p,t[e+1]=l*g+u*p+c*f-a*h,t[e+2]=c*g+u*h+a*p-l*f,t[e+3]=u*g-a*f-l*p-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),p=l(n/2),h=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"YZX":this._x=p*u*f+c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f-p*h*g;break;case"XZY":this._x=p*u*f-c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*r+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gh=new W,Hp=new un,xe=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],h=n[5],g=n[8],v=r[0],x=r[3],d=r[6],_=r[1],M=r[4],m=r[7],y=r[2],b=r[5],A=r[8];return s[0]=o*v+a*_+l*y,s[3]=o*x+a*M+l*b,s[6]=o*d+a*m+l*A,s[1]=c*v+u*_+f*y,s[4]=c*x+u*M+f*b,s[7]=c*d+u*m+f*A,s[2]=p*v+h*_+g*y,s[5]=p*x+h*M+g*b,s[8]=p*d+h*m+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*l-u*s,h=c*s-o*l,g=e*f+n*p+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(r*c-u*n)*v,t[2]=(a*n-r*o)*v,t[3]=p*v,t[4]=(u*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=h*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xh.makeScale(t,e)),this}rotate(t){return this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xh=new xe;function hd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function a1(){let i=Go("canvas");return i.style.display="block",i}var Wp={};function Ho(i){i in Wp||(Wp[i]=!0,console.warn(i))}function l1(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Xp=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qp=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b2(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===$e&&(r.r=Fr(r.r),r.g=Fr(r.g),r.b=Fr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$e&&(r.r=Oo(r.r),r.g=Oo(r.g),r.b=Oo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?cl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:cl,toXYZ:Xp,fromXYZ:qp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:$e,toXYZ:Xp,fromXYZ:qp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var ke=b2();function Fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bo,jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bo===void 0&&(bo=Go("canvas")),bo.width=t.width,bo.height=t.height;let r=bo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=bo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fr(e[n]/255)*255):e[n]=Fr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},M2=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(vh(r[o].image)):s.push(vh(r[o]))}else s=vh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w2=0,yh=new W,qn=class i extends Nr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=us,r=us,s=Be,o=nn,a=ei,l=tr,c=i.DEFAULT_ANISOTROPY,u=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=Ur(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tn:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case dr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tn:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case dr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=ed;qn.DEFAULT_ANISOTROPY=1;var Fe=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],h=l[5],g=l[9],v=l[2],x=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+x)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,m=(h+1)/2,y=(d+1)/2,b=(u+p)/4,A=(f+v)/4,T=(g+x)/4;return M>m&&M>y?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=b/n,s=A/n):m>y?m<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),n=b/r,s=T/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=A/s,r=T/s),this.set(n,r,s,e),this}let _=Math.sqrt((x-g)*(x-g)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(x-g)/_,this.y=(f-v)/_,this.z=(p-u)/_,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends Nr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new qn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Wo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ul=class extends qn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tf=class extends qn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(s,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yc.copy(n.boundingBox)),yc.applyMatrix4(t.matrixWorld),this.union(yc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ya),_c.subVectors(this.max,Ya),Mo.subVectors(t.a,Ya),wo.subVectors(t.b,Ya),So.subVectors(t.c,Ya),ss.subVectors(wo,Mo),os.subVectors(So,wo),Us.subVectors(Mo,So);let e=[0,-ss.z,ss.y,0,-os.z,os.y,0,-Us.z,Us.y,ss.z,0,-ss.x,os.z,0,-os.x,Us.z,0,-Us.x,-ss.y,ss.x,0,-os.y,os.x,0,-Us.y,Us.x,0];return!_h(e,Mo,wo,So,_c)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,Mo,wo,So,_c))?!1:(bc.crossVectors(ss,os),e=[bc.x,bc.y,bc.z],_h(e,Mo,wo,So,_c))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cr=[new W,new W,new W,new W,new W,new W,new W,new W],Zi=new W,yc=new pr,Mo=new W,wo=new W,So=new W,ss=new W,os=new W,Us=new W,Ya=new W,_c=new W,bc=new W,Fs=new W;function _h(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Fs.fromArray(i,s);let a=r.x*Math.abs(Fs.x)+r.y*Math.abs(Fs.y)+r.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),u=n.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var S2=new pr,Za=new W,bh=new W,mr=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):S2.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Za.subVectors(t,this.center);let e=Za.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Za,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Za.copy(t.center).add(bh)),this.expandByPoint(Za.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rr=new W,Mh=new W,Mc=new W,as=new W,wh=new W,wc=new W,Sh=new W,Xo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rr.copy(this.origin).addScaledVector(this.direction,e),Rr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Mh.copy(t).add(e).multiplyScalar(.5),Mc.copy(e).sub(t).normalize(),as.copy(this.origin).sub(Mh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Mc),a=as.dot(this.direction),l=-as.dot(Mc),c=as.lengthSq(),u=Math.abs(1-o*o),f,p,h,g;if(u>0)if(f=o*l-a,p=o*a-l,g=s*u,f>=0)if(p>=-g)if(p<=g){let v=1/u;f*=v,p*=v,h=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-s,-l),s),h=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Mh).addScaledVector(Mc,p),h}intersectSphere(t,e){Rr.subVectors(t.center,this.origin);let n=Rr.dot(this.direction),r=Rr.dot(Rr)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),u>=0?(s=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Rr)!==null}intersectTriangle(t,e,n,r,s){wh.subVectors(e,t),wc.subVectors(n,t),Sh.crossVectors(wh,wc);let o=this.direction.dot(Sh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,t);let l=a*this.direction.dot(wc.crossVectors(as,wc));if(l<0)return null;let c=a*this.direction.dot(wh.cross(as));if(c<0||l+c>o)return null;let u=-a*as.dot(Sh);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class i{constructor(t,e,n,r,s,o,a,l,c,u,f,p,h,g,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,f,p,h,g,v,x)}set(t,e,n,r,s,o,a,l,c,u,f,p,h,g,v,x){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=v,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/To.setFromMatrixColumn(t,0).length(),s=1/To.setFromMatrixColumn(t,1).length(),o=1/To.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let p=o*u,h=o*f,g=a*u,v=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+h*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,h=l*f,g=c*u,v=c*f;e[0]=p+v*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,h=l*f,g=c*u,v=c*f;e[0]=p-v*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,h=o*f,g=a*u,v=a*f;e[0]=l*u,e[4]=g*c-h,e[8]=p*c+v,e[1]=l*f,e[5]=v*c+p,e[9]=h*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,h=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-p*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+g,e[10]=p-v*f}else if(t.order==="XZY"){let p=o*l,h=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+v,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(T2,t,A2)}lookAt(t,e,n){let r=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),ls.crossVectors(n,mi),ls.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),ls.crossVectors(n,mi)),ls.normalize(),Sc.crossVectors(mi,ls),r[0]=ls.x,r[4]=Sc.x,r[8]=mi.x,r[1]=ls.y,r[5]=Sc.y,r[9]=mi.y,r[2]=ls.z,r[6]=Sc.z,r[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],h=n[13],g=n[2],v=n[6],x=n[10],d=n[14],_=n[3],M=n[7],m=n[11],y=n[15],b=r[0],A=r[4],T=r[8],w=r[12],S=r[1],C=r[5],P=r[9],E=r[13],R=r[2],N=r[6],I=r[10],O=r[14],F=r[3],G=r[7],V=r[11],H=r[15];return s[0]=o*b+a*S+l*R+c*F,s[4]=o*A+a*C+l*N+c*G,s[8]=o*T+a*P+l*I+c*V,s[12]=o*w+a*E+l*O+c*H,s[1]=u*b+f*S+p*R+h*F,s[5]=u*A+f*C+p*N+h*G,s[9]=u*T+f*P+p*I+h*V,s[13]=u*w+f*E+p*O+h*H,s[2]=g*b+v*S+x*R+d*F,s[6]=g*A+v*C+x*N+d*G,s[10]=g*T+v*P+x*I+d*V,s[14]=g*w+v*E+x*O+d*H,s[3]=_*b+M*S+m*R+y*F,s[7]=_*A+M*C+m*N+y*G,s[11]=_*T+M*P+m*I+y*V,s[15]=_*w+M*E+m*O+y*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],h=t[14],g=t[3],v=t[7],x=t[11],d=t[15];return g*(+s*l*f-r*c*f-s*a*p+n*c*p+r*a*h-n*l*h)+v*(+e*l*h-e*c*p+s*o*p-r*o*h+r*c*u-s*l*u)+x*(+e*c*f-e*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+d*(-r*a*u-e*l*f+e*a*p+r*o*f-n*o*p+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],h=t[11],g=t[12],v=t[13],x=t[14],d=t[15],_=f*x*c-v*p*c+v*l*h-a*x*h-f*l*d+a*p*d,M=g*p*c-u*x*c-g*l*h+o*x*h+u*l*d-o*p*d,m=u*v*c-g*f*c+g*a*h-o*v*h-u*a*d+o*f*d,y=g*f*l-u*v*l-g*a*p+o*v*p+u*a*x-o*f*x,b=e*_+n*M+r*m+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return t[0]=_*A,t[1]=(v*p*s-f*x*s-v*r*h+n*x*h+f*r*d-n*p*d)*A,t[2]=(a*x*s-v*l*s+v*r*c-n*x*c-a*r*d+n*l*d)*A,t[3]=(f*l*s-a*p*s-f*r*c+n*p*c+a*r*h-n*l*h)*A,t[4]=M*A,t[5]=(u*x*s-g*p*s+g*r*h-e*x*h-u*r*d+e*p*d)*A,t[6]=(g*l*s-o*x*s-g*r*c+e*x*c+o*r*d-e*l*d)*A,t[7]=(o*p*s-u*l*s+u*r*c-e*p*c-o*r*h+e*l*h)*A,t[8]=m*A,t[9]=(g*f*s-u*v*s-g*n*h+e*v*h+u*n*d-e*f*d)*A,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*d+e*a*d)*A,t[11]=(u*a*s-o*f*s-u*n*c+e*f*c+o*n*h-e*a*h)*A,t[12]=y*A,t[13]=(u*v*r-g*f*r+g*n*p-e*v*p-u*n*x+e*f*x)*A,t[14]=(g*a*r-o*v*r-g*n*l+e*v*l+o*n*x-e*a*x)*A,t[15]=(o*f*r-u*a*r+u*n*l-e*f*l-o*n*p+e*a*p)*A,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,p=s*c,h=s*u,g=s*f,v=o*u,x=o*f,d=a*f,_=l*c,M=l*u,m=l*f,y=n.x,b=n.y,A=n.z;return r[0]=(1-(v+d))*y,r[1]=(h+m)*y,r[2]=(g-M)*y,r[3]=0,r[4]=(h-m)*b,r[5]=(1-(p+d))*b,r[6]=(x+_)*b,r[7]=0,r[8]=(g+M)*A,r[9]=(x-_)*A,r[10]=(1-(p+v))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=To.set(r[0],r[1],r[2]).length(),o=To.set(r[4],r[5],r[6]).length(),a=To.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ji.copy(this);let c=1/s,u=1/o,f=1/a;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=f,Ji.elements[9]*=f,Ji.elements[10]*=f,e.setFromRotationMatrix(Ji),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=ji,l=!1){let c=this.elements,u=2*s/(e-t),f=2*s/(n-r),p=(e+t)/(e-t),h=(n+r)/(n-r),g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===ji)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===fl)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=ji,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-r),p=-(e+t)/(e-t),h=-(n+r)/(n-r),g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===ji)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===fl)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},To=new W,Ji=new we,T2=new W(0,0,0),A2=new W(1,1,1),ls=new W,Sc=new W,mi=new W,Yp=new we,Zp=new un,Ln=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zp.setFromEuler(this),this.setFromQuaternion(Zp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var hl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},E2=0,Jp=new W,Ao=new un,Ir=new we,Tc=new W,Ja=new W,C2=new W,R2=new un,$p=new W(1,0,0),Kp=new W(0,1,0),jp=new W(0,0,1),Qp={type:"added"},I2={type:"removed"},Eo={type:"childadded",child:null},Th={type:"childremoved",child:null},Ve=class i extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E2++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Ln,n=new un,r=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new we},normalMatrix:{value:new xe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.premultiply(Ao),this}rotateX(t){return this.rotateOnAxis($p,t)}rotateY(t){return this.rotateOnAxis(Kp,t)}rotateZ(t){return this.rotateOnAxis(jp,t)}translateOnAxis(t,e){return Jp.copy(t).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($p,t)}translateY(t){return this.translateOnAxis(Kp,t)}translateZ(t){return this.translateOnAxis(jp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ir.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tc.copy(t):Tc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ir.lookAt(Ja,Tc,this.up):Ir.lookAt(Tc,Ja,this.up),this.quaternion.setFromRotationMatrix(Ir),r&&(Ir.extractRotation(r.matrixWorld),Ao.setFromRotationMatrix(Ir),this.quaternion.premultiply(Ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qp),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I2),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ir.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ir.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ir),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qp),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,t,C2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,R2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Ve.DEFAULT_UP=new W(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=new W,Pr=new W,Ah=new W,Dr=new W,Co=new W,Ro=new W,t0=new W,Eh=new W,Ch=new W,Rh=new W,Ih=new Fe,Ph=new Fe,Dh=new Fe,Lr=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),$i.subVectors(t,e),r.cross($i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){$i.subVectors(r,e),Pr.subVectors(n,e),Ah.subVectors(t,e);let o=$i.dot($i),a=$i.dot(Pr),l=$i.dot(Ah),c=Pr.dot(Pr),u=Pr.dot(Ah),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,h=(c*l-a*u)*p,g=(o*u-a*l)*p;return s.set(1-h-g,g,h)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Dr.x),l.addScaledVector(o,Dr.y),l.addScaledVector(a,Dr.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ih.setScalar(0),Ph.setScalar(0),Dh.setScalar(0),Ih.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Dh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ih,s.x),o.addScaledVector(Ph,s.y),o.addScaledVector(Dh,s.z),o}static isFrontFacing(t,e,n,r){return $i.subVectors(n,e),Pr.subVectors(t,e),$i.cross(Pr).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),$i.cross(Pr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Co.subVectors(r,n),Ro.subVectors(s,n),Eh.subVectors(t,n);let l=Co.dot(Eh),c=Ro.dot(Eh);if(l<=0&&c<=0)return e.copy(n);Ch.subVectors(t,r);let u=Co.dot(Ch),f=Ro.dot(Ch);if(u>=0&&f<=u)return e.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Co,o);Rh.subVectors(t,s);let h=Co.dot(Rh),g=Ro.dot(Rh);if(g>=0&&h<=g)return e.copy(s);let v=h*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ro,a);let x=u*g-h*f;if(x<=0&&f-u>=0&&h-g>=0)return t0.subVectors(s,r),a=(f-u)/(f-u+(h-g)),e.copy(r).addScaledVector(t0,a);let d=1/(x+v+p);return o=v*d,a=p*d,e.copy(n).addScaledVector(Co,o).addScaledVector(Ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},c1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ke.workingColorSpace){if(t=ud(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Lh(o,s,t+1/3),this.g=Lh(o,s,t),this.b=Lh(o,s,t-1/3)}return ke.colorSpaceToWorking(this,r),this}setStyle(t,e=Ye){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=c1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}copyLinearToSRGB(t){return this.r=Oo(t.r),this.g=Oo(t.g),this.b=Oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ke.workingToColorSpace(Xn.copy(this),t),Math.round(Te(Xn.r*255,0,255))*65536+Math.round(Te(Xn.g*255,0,255))*256+Math.round(Te(Xn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Xn.copy(this),e);let n=Xn.r,r=Xn.g,s=Xn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Xn.copy(this),e),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=Ye){ke.workingToColorSpace(Xn.copy(this),t);let e=Xn.r,n=Xn.g,r=Xn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(Ac);let n=sl(cs.h,Ac.h,e),r=sl(cs.s,Ac.s,e),s=sl(cs.l,Ac.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new ie;ie.NAMES=c1;var P2=0,Ui=class extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Os,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zc&&(n.blendSrc=this.blendSrc),this.blendDst!==Jc&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ze=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Mn=new W,Ec=new Xt,D2=0,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=er,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ec.fromBufferAttribute(this,e),Ec.applyMatrix3(t),this.setXY(e,Ec.x,Ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),r=Je(r,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kc&&(t.usage=this.usage),t}};var dl=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pl=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},L2=0,Di=new we,Uh=new Ve,Io=new W,gi=new pr,$a=new pr,Dn=new W,ue=class i extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hd(t)?pl:dl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new xe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,n){return Di.makeTranslation(t,e,n),this.applyMatrix4(Di),this}scale(t,e,n){return Di.makeScale(t,e,n),this.applyMatrix4(Di),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];$a.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(gi.min,$a.min),gi.expandByPoint(Dn),Dn.addVectors(gi.max,$a.max),gi.expandByPoint(Dn)):(gi.expandByPoint($a.min),gi.expandByPoint($a.max))}gi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Dn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Dn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Dn.fromBufferAttribute(a,c),l&&(Io.fromBufferAttribute(t,c),Dn.add(Io)),r=Math.max(r,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new W,l[T]=new W;let c=new W,u=new W,f=new W,p=new Xt,h=new Xt,g=new Xt,v=new W,x=new W;function d(T,w,S){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,S),p.fromBufferAttribute(s,T),h.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),u.sub(c),f.sub(c),h.sub(p),g.sub(p);let C=1/(h.x*g.y-g.x*h.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(C),x.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(C),a[T].add(v),a[w].add(v),a[S].add(v),l[T].add(x),l[w].add(x),l[S].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,w=_.length;T<w;++T){let S=_[T],C=S.start,P=S.count;for(let E=C,R=C+P;E<R;E+=3)d(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let M=new W,m=new W,y=new W,b=new W;function A(T){y.fromBufferAttribute(r,T),b.copy(y);let w=a[T];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),m.crossVectors(b,w);let C=m.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,C)}for(let T=0,w=_.length;T<w;++T){let S=_[T],C=S.start,P=S.count;for(let E=C,R=C+P;E<R;E+=3)A(t.getX(E+0)),A(t.getX(E+1)),A(t.getX(E+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(t)for(let p=0,h=t.count;p<h;p+=3){let g=t.getX(p+0),v=t.getX(p+1),x=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,h=e.count;p<h;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),h=0,g=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let d=0;d<u;d++)p[g++]=c[h++]}return new ge(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],h=t(p,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},e0=new we,Ns=new Xo,Cc=new mr,n0=new W,Rc=new W,Ic=new W,Pc=new W,Fh=new W,Dc=new W,i0=new W,Lc=new W,ee=class extends Ve{constructor(t=new ue,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Dc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Fh.fromBufferAttribute(f,t),o?Dc.addScaledVector(Fh,u):Dc.addScaledVector(Fh.sub(e),u))}e.add(Dc)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(s),Ns.copy(t.ray).recast(t.near),!(Cc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Cc,n0)===null||Ns.origin.distanceToSquared(n0)>(t.far-t.near)**2))&&(e0.copy(s).invert(),Ns.copy(t.ray).applyMatrix4(e0),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let x=p[g],d=o[x.materialIndex],_=Math.max(x.start,h.start),M=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let m=_,y=M;m<y;m+=3){let b=a.getX(m),A=a.getX(m+1),T=a.getX(m+2);r=Uc(this,d,t,n,c,u,f,b,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let x=g,d=v;x<d;x+=3){let _=a.getX(x),M=a.getX(x+1),m=a.getX(x+2);r=Uc(this,o,t,n,c,u,f,_,M,m),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let x=p[g],d=o[x.materialIndex],_=Math.max(x.start,h.start),M=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let m=_,y=M;m<y;m+=3){let b=m,A=m+1,T=m+2;r=Uc(this,d,t,n,c,u,f,b,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let x=g,d=v;x<d;x+=3){let _=x,M=x+1,m=x+2;r=Uc(this,o,t,n,c,u,f,_,M,m),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function U2(i,t,e,n,r,s,o,a){let l;if(t.side===An?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===Qi,a),l===null)return null;Lc.copy(a),Lc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lc);return c<e.near||c>e.far?null:{distance:c,point:Lc.clone(),object:i}}function Uc(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,Rc),i.getVertexPosition(l,Ic),i.getVertexPosition(c,Pc);let u=U2(i,t,e,n,Rc,Ic,Pc,i0);if(u){let f=new W;Lr.getBarycoord(i0,Rc,Ic,Pc,f),r&&(u.uv=Lr.getInterpolatedAttribute(r,a,l,c,f,new Xt)),s&&(u.uv1=Lr.getInterpolatedAttribute(s,a,l,c,f,new Xt)),o&&(u.normal=Lr.getInterpolatedAttribute(o,a,l,c,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new W,materialIndex:0};Lr.getNormal(Rc,Ic,Pc,p.normal),u.face=p,u.barycoord=f}return u}var gn=class i extends ue{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,h=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function g(v,x,d,_,M,m,y,b,A,T,w){let S=m/A,C=y/T,P=m/2,E=y/2,R=b/2,N=A+1,I=T+1,O=0,F=0,G=new W;for(let V=0;V<I;V++){let H=V*C-E;for(let J=0;J<N;J++){let Q=J*S-P;G[v]=Q*_,G[x]=H*M,G[d]=R,c.push(G.x,G.y,G.z),G[v]=0,G[x]=0,G[d]=b>0?1:-1,u.push(G.x,G.y,G.z),f.push(J/A),f.push(1-V/T),O+=1}}for(let V=0;V<T;V++)for(let H=0;H<A;H++){let J=p+H+N*V,Q=p+H+N*(V+1),st=p+(H+1)+N*(V+1),tt=p+(H+1)+N*V;l.push(J,Q,tt),l.push(Q,st,tt),F+=6}a.addGroup(h,F,w),h+=F,p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Yn(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let r in n)t[r]=n[r]}return t}function F2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var f1={clone:Ks,merge:Yn},N2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N2,this.fragmentShader=B2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=F2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ml=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new W,r0=new Xt,s0=new Xt,zn=class extends ml{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,r0,s0),e.subVectors(s0,r0)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rl*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Po=-90,Do=1,ef=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zn(Po,Do,t,e);r.layers=this.layers,this.add(r);let s=new zn(Po,Do,t,e);s.layers=this.layers,this.add(s);let o=new zn(Po,Do,t,e);o.layers=this.layers,this.add(o);let a=new zn(Po,Do,t,e);a.layers=this.layers,this.add(a);let l=new zn(Po,Do,t,e);l.layers=this.layers,this.add(l);let c=new zn(Po,Do,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ji)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,p,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gl=class extends qn{constructor(t=[],e=Js,n,r,s,o,a,l,c,u){super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nf=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new gl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gn(5,5,5),s=new me({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Or});s.uniforms.tEquirect.value=e;let o=new ee(r,s),a=e.minFilter;return e.minFilter===nn&&(e.minFilter=Be),new ef(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Ee=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},z2={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),d=this._getHandJoint(c,v);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&p>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yo=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kc,this.updateRanges=[],this.version=0,this.uuid=Ur()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ur()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ur()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ti=new W,Zo=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ki(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),r=Je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),r=Je(r,this.array),s=Je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jo=class extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lo,Ka=new W,Uo=new W,Fo=new W,No=new Xt,ja=new Xt,u1=new we,Fc=new W,Qa=new W,Nc=new W,o0=new Xt,Nh=new Xt,a0=new Xt,yl=class extends Ve{constructor(t=new Jo){if(super(),this.isSprite=!0,this.type="Sprite",Lo===void 0){Lo=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vl(e,5);Lo.setIndex([0,1,2,0,2,3]),Lo.setAttribute("position",new Zo(n,3,0,!1)),Lo.setAttribute("uv",new Zo(n,2,3,!1))}this.geometry=Lo,this.material=t,this.center=new Xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Uo.setFromMatrixScale(this.matrixWorld),u1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Uo.multiplyScalar(-Fo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Bc(Fc.set(-.5,-.5,0),Fo,o,Uo,r,s),Bc(Qa.set(.5,-.5,0),Fo,o,Uo,r,s),Bc(Nc.set(.5,.5,0),Fo,o,Uo,r,s),o0.set(0,0),Nh.set(1,0),a0.set(1,1);let a=t.ray.intersectTriangle(Fc,Qa,Nc,!1,Ka);if(a===null&&(Bc(Qa.set(-.5,.5,0),Fo,o,Uo,r,s),Nh.set(0,1),a=t.ray.intersectTriangle(Fc,Nc,Qa,!1,Ka),a===null))return;let l=t.ray.origin.distanceTo(Ka);l<t.near||l>t.far||e.push({distance:l,point:Ka.clone(),uv:Lr.getInterpolation(Ka,Fc,Qa,Nc,o0,Nh,a0,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Bc(i,t,e,n,r,s){No.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(ja.x=s*No.x-r*No.y,ja.y=r*No.x+s*No.y):ja.copy(No),i.copy(t),i.x+=ja.x,i.y+=ja.y,i.applyMatrix4(u1)}var en=class extends qn{constructor(t=null,e=1,n=1,r,s,o,a,l,c=ai,u=ai,f,p){super(null,o,a,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oe=class extends ge{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bo=new we,l0=new we,zc=[],c0=new pr,O2=new we,tl=new ee,el=new mr,xn=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,O2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bo),c0.copy(t.boundingBox).applyMatrix4(Bo),this.boundingBox.union(c0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bo),el.copy(t.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(el)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(tl.geometry=this.geometry,tl.material=this.material,tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(n),t.ray.intersectsSphere(el)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Bo),l0.multiplyMatrices(n,Bo),tl.matrixWorld=l0,tl.raycast(t,zc);for(let o=0,a=zc.length;o<a;o++){let l=zc[o];l.instanceId=s,l.object=this,e.push(l)}zc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new en(new Float32Array(r*this.count),r,this.count,Ni,er));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bh=new W,k2=new W,V2=new xe,hr=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Bh.subVectors(n,e).cross(k2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||V2.getNormalMatrix(t),r=this.coplanarPoint(Bh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new mr,G2=new Xt(.5,.5),Oc=new W,$o=class{constructor(t=new hr,e=new hr,n=new hr,r=new hr,s=new hr,o=new hr){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ji,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],h=s[7],g=s[8],v=s[9],x=s[10],d=s[11],_=s[12],M=s[13],m=s[14],y=s[15];if(r[0].setComponents(c-o,h-u,d-g,y-_).normalize(),r[1].setComponents(c+o,h+u,d+g,y+_).normalize(),r[2].setComponents(c+a,h+f,d+v,y+M).normalize(),r[3].setComponents(c-a,h-f,d-v,y-M).normalize(),n)r[4].setComponents(l,p,x,m).normalize(),r[5].setComponents(c-l,h-p,d-x,y-m).normalize();else if(r[4].setComponents(c-l,h-p,d-x,y-m).normalize(),e===ji)r[5].setComponents(c+l,h+p,d+x,y+m).normalize();else if(e===fl)r[5].setComponents(l,p,x,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=G2.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Oc.x=r.normal.x>0?t.max.x:t.min.x,Oc.y=r.normal.y>0?t.max.y:t.min.y,Oc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ds=class extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},rf=new W,sf=new W,f0=new we,nl=new Xo,kc=new mr,zh=new W,u0=new W,of=class extends Ve{constructor(t=new ue,e=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)rf.fromBufferAttribute(e,r-1),sf.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=rf.distanceTo(sf);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(r),kc.radius+=s,t.ray.intersectsSphere(kc)===!1)return;f0.copy(r).invert(),nl.copy(t.ray).applyMatrix4(f0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=h,x=g-1;v<x;v+=c){let d=u.getX(v),_=u.getX(v+1),M=Vc(this,t,nl,l,d,_,v);M&&e.push(M)}if(this.isLineLoop){let v=u.getX(g-1),x=u.getX(h),d=Vc(this,t,nl,l,v,x,g-1);d&&e.push(d)}}else{let h=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=h,x=g-1;v<x;v+=c){let d=Vc(this,t,nl,l,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){let v=Vc(this,t,nl,l,g-1,h,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Vc(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(rf.fromBufferAttribute(a,r),sf.fromBufferAttribute(a,s),e.distanceSqToSegment(rf,sf,zh,u0)>n)return;zh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zh);if(!(c<t.near||c>t.far))return{distance:c,point:u0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var h0=new W,d0=new W,Gs=class extends of{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)h0.fromBufferAttribute(e,r),d0.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+h0.distanceTo(d0);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ko=class extends Ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},p0=new we,Zh=new Xo,Gc=new mr,Hc=new W,Br=class extends Ve{constructor(t=new ue,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(r),Gc.radius+=s,t.ray.intersectsSphere(Gc)===!1)return;p0.copy(r).invert(),Zh.copy(t.ray).applyMatrix4(p0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=p,v=h;g<v;g++){let x=c.getX(g);Hc.fromBufferAttribute(f,x),m0(Hc,x,l,r,t,e,this)}}else{let p=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=p,v=h;g<v;g++)Hc.fromBufferAttribute(f,g),m0(Hc,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function m0(i,t,e,n,r,s,o){let a=Zh.distanceSqToPoint(i);if(a<e){let l=new W;Zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Un=class extends qn{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hs=class extends qn{constructor(t,e,n=xr,r,s,o,a=ai,l=ai,c,u=ko,f=1){if(u!==ko&&u!==ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_l=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var bl=class i extends ue{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new W,u=new Xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let h=n+f/e*r;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class i extends ue{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],p=[],h=[],g=0,v=[],x=n/2,d=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(p,3)),this.setAttribute("uv",new oe(h,2));function _(){let m=new W,y=new W,b=0,A=(e-t)/n;for(let T=0;T<=s;T++){let w=[],S=T/s,C=S*(e-t)+t;for(let P=0;P<=r;P++){let E=P/r,R=E*l+a,N=Math.sin(R),I=Math.cos(R);y.x=C*N,y.y=-S*n+x,y.z=C*I,f.push(y.x,y.y,y.z),m.set(N,A,I).normalize(),p.push(m.x,m.y,m.z),h.push(E,1-S),w.push(g++)}v.push(w)}for(let T=0;T<r;T++)for(let w=0;w<s;w++){let S=v[w][T],C=v[w+1][T],P=v[w+1][T+1],E=v[w][T+1];(t>0||w!==0)&&(u.push(S,C,E),b+=3),(e>0||w!==s-1)&&(u.push(C,P,E),b+=3)}c.addGroup(d,b,0),d+=b}function M(m){let y=g,b=new Xt,A=new W,T=0,w=m===!0?t:e,S=m===!0?1:-1;for(let P=1;P<=r;P++)f.push(0,x*S,0),p.push(0,S,0),h.push(.5,.5),g++;let C=g;for(let P=0;P<=r;P++){let R=P/r*l+a,N=Math.cos(R),I=Math.sin(R);A.x=w*I,A.y=x*S,A.z=w*N,f.push(A.x,A.y,A.z),p.push(0,S,0),b.x=N*.5+.5,b.y=I*.5*S+.5,h.push(b.x,b.y),g++}for(let P=0;P<r;P++){let E=y+P,R=C+P;m===!0?u.push(R,R+1,E):u.push(R+1,R,E),T+=3}c.addGroup(d,T,m===!0?1:2),d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,h=(o-u)/p;return(r+h)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new Xt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,r=[],s=[],o=[],a=new W,l=new we;for(let h=0;h<=t;h++){let g=h/t;r[h]=this.getTangentAt(g,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Te(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(e===!0){let h=Math.acos(Te(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ml=class extends Fi{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Xt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,h=c-this.aY;l=p*u-h*f+this.aX,c=p*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},af=class extends Ml{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,h*=u,r(o,a,p,h)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Wc=new W,Oh=new pd,kh=new pd,Vh=new pd,xi=class extends Fi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new W){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Wc.subVectors(r[0],r[1]).add(r[0]),c=Wc);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Wc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Wc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(p),h),x=Math.pow(p.distanceToSquared(u),h);v<1e-4&&(v=1),g<1e-4&&(g=v),x<1e-4&&(x=v),Oh.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,v,x),kh.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,v,x),Vh.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,v,x)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),kh.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Vh.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(Oh.calc(l),kh.calc(l),Vh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new W().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function g0(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function H2(i,t){let e=1-i;return e*e*t}function W2(i,t){return 2*(1-i)*i*t}function X2(i,t){return i*i*t}function ol(i,t,e,n){return H2(i,t)+W2(i,e)+X2(i,n)}function q2(i,t){let e=1-i;return e*e*e*t}function Y2(i,t){let e=1-i;return 3*e*e*i*t}function Z2(i,t){return 3*(1-i)*i*i*t}function J2(i,t){return i*i*i*t}function al(i,t,e,n,r){return q2(i,t)+Y2(i,e)+Z2(i,n)+J2(i,r)}var lf=class extends Fi{constructor(t=new Xt,e=new Xt,n=new Xt,r=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Xt){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(al(t,r.x,s.x,o.x,a.x),al(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cf=class extends Fi{constructor(t=new W,e=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new W){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(al(t,r.x,s.x,o.x,a.x),al(t,r.y,s.y,o.y,a.y),al(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ff=class extends Fi{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uf=class extends Fi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hf=class extends Fi{constructor(t=new Xt,e=new Xt,n=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Xt){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ol(t,r.x,s.x,o.x),ol(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends Fi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ol(t,r.x,s.x,o.x),ol(t,r.y,s.y,o.y),ol(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},df=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(g0(a,l.x,c.x,u.x,f.x),g0(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Xt().fromArray(r))}return this}},$2=Object.freeze({__proto__:null,ArcCurve:af,CatmullRomCurve3:xi,CubicBezierCurve:lf,CubicBezierCurve3:cf,EllipseCurve:Ml,LineCurve:ff,LineCurve3:uf,QuadraticBezierCurve:hf,QuadraticBezierCurve3:wl,SplineCurve:df});var vi=class i extends ue{constructor(t=[new Xt(0,-.5),new Xt(.5,0),new Xt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Te(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,f=new W,p=new Xt,h=new W,g=new W,v=new W,x=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:x=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,h.x=d*1,h.y=-x,h.z=d*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:x=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,h.x=d*1,h.y=-x,h.z=d*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(g)}for(let _=0;_<=e;_++){let M=n+_*u*r,m=Math.sin(M),y=Math.cos(M);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*m,f.y=t[b].y,f.z=t[b].x*y,o.push(f.x,f.y,f.z),p.x=_/e,p.y=b/(t.length-1),a.push(p.x,p.y);let A=l[3*b+0]*m,T=l[3*b+1],w=l[3*b+0]*y;c.push(A,T,w)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let m=M+_*t.length,y=m,b=m+t.length,A=m+t.length+1,T=m+1;s.push(y,b,T),s.push(A,T,b)}this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ie=class i extends ue{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=t/a,p=e/l,h=[],g=[],v=[],x=[];for(let d=0;d<u;d++){let _=d*p-o;for(let M=0;M<c;M++){let m=M*f-s;g.push(m,-_,0),v.push(0,0,1),x.push(M/a),x.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let M=_+c*d,m=_+c*(d+1),y=_+1+c*(d+1),b=_+1+c*d;h.push(M,m,b),h.push(m,y,b)}this.setIndex(h),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ws=class i extends ue{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=t,p=(e-t)/r,h=new W,g=new Xt;for(let v=0;v<=r;v++){for(let x=0;x<=n;x++){let d=s+x/n*o;h.x=f*Math.cos(d),h.y=f*Math.sin(d),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}f+=p}for(let v=0;v<r;v++){let x=v*(n+1);for(let d=0;d<n;d++){let _=d+x,M=_,m=_+n+1,y=_+n+2,b=_+1;a.push(M,m,b),a.push(m,y,b)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wn=class i extends ue{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new W,p=new W,h=[],g=[],v=[],x=[];for(let d=0;d<=n;d++){let _=[],M=d/n,m=0;d===0&&o===0?m=.5/e:d===n&&l===Math.PI&&(m=-.5/e);for(let y=0;y<=e;y++){let b=y/e;f.x=-t*Math.cos(r+b*s)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(r+b*s)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),x.push(b+m,1-M),_.push(c++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let M=u[d][_+1],m=u[d][_],y=u[d+1][_],b=u[d+1][_+1];(d!==0||o>0)&&h.push(M,m,b),(d!==n-1||l<Math.PI)&&h.push(m,y,b)}this.setIndex(h),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var We=class i extends ue{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new W,f=new W,p=new W;for(let h=0;h<=n;h++)for(let g=0;g<=r;g++){let v=g/r*s,x=h/n*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(v),f.y=(t+e*Math.cos(x))*Math.sin(v),f.z=e*Math.sin(x),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=r;g++){let v=(r+1)*h+g-1,x=(r+1)*(h-1)+g-1,d=(r+1)*(h-1)+g,_=(r+1)*h+g;o.push(v,x,_),o.push(x,d,_)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ps=class i extends ue{constructor(t=new wl(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new Xt,u=new W,f=[],p=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(p,3)),this.setAttribute("uv",new oe(h,2));function v(){for(let M=0;M<e;M++)x(M);x(s===!1?e:0),_(),d()}function x(M){u=t.getPointAt(M/e,u);let m=o.normals[M],y=o.binormals[M];for(let b=0;b<=r;b++){let A=b/r*Math.PI*2,T=Math.sin(A),w=-Math.cos(A);l.x=w*m.x+T*y.x,l.y=w*m.y+T*y.y,l.z=w*m.z+T*y.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=e;M++)for(let m=1;m<=r;m++){let y=(r+1)*(M-1)+(m-1),b=(r+1)*M+(m-1),A=(r+1)*M+m,T=(r+1)*(M-1)+m;g.push(y,b,T),g.push(b,A,T)}}function _(){for(let M=0;M<=e;M++)for(let m=0;m<=r;m++)c.x=M/e,c.y=m/r,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new $2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ye=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zr=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pf=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mf=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function K2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gf=class extends Xs{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:s=t,a=2*e-n;break;case qh:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:o=t,l=2*n-e;break;case qh:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(n-e)/(r-e),v=g*g,x=v*g,d=-p*x+2*p*v-p*g,_=(1+p)*x+(-1.5-2*p)*v+(-.5+p)*g+1,M=(-1-h)*x+(1.5+h)*v+.5*g,m=h*x-h*v;for(let y=0;y!==a;++y)s[y]=d*o[u+y]+_*o[c+y]+M*o[l+y]+m*o[f+y];return s}},xf=class extends Xs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(r-e),f=1-u;for(let p=0;p!==a;++p)s[p]=o[c+p]*f+o[l+p]*u;return s}},vf=class extends Xs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},yi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xc(e,this.TimeBufferType),this.values=Xc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xc(t.times,Array),values:Xc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ll:e=this.InterpolantFactoryMethodDiscrete;break;case $c:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ll;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&K2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*n,p=f-n,h=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[p+g]||v!==e[h+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let h=0;h!==n;++h)e[p+h]=e[f+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=$c;var ms=class extends yi{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ll;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}};yf.prototype.ValueTypeName="color";var _f=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}};_f.prototype.ValueTypeName="number";var bf=class extends Xs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)un.slerpFlat(s,0,o,c-a,o,c,l);return s}},Sl=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new bf(this.times,this.values,this.getValueSize(),t)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends yi{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ll;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mf=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}};Mf.prototype.ValueTypeName="vector";var Yc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},wf=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},h1=new wf,jo=class{constructor(t){this.manager=t!==void 0?t:h1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=new WeakMap,Sf=class extends jo{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Yc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=zo.get(o);f===void 0&&(f=[],zo.set(o,f)),f.push({onLoad:e,onError:r})}return o}let a=Go("img");function l(){u(),e&&e(this);let f=zo.get(this)||[];for(let p=0;p<f.length;p++){let h=f[p];h.onLoad&&h.onLoad(this)}zo.delete(this),s.manager.itemEnd(t)}function c(f){u(),r&&r(f),Yc.remove(`image:${t}`);let p=zo.get(this)||[];for(let h=0;h<p.length;h++){let g=p[h];g.onError&&g.onError(f)}zo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yc.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var qs=class extends jo{constructor(t){super(t)}load(t,e,n,r){let s=new qn,o=new Sf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Qo=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Tl=class extends Qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gh=new we,x0=new W,v0=new W,Tf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=tr,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;x0.setFromMatrixPosition(t.matrixWorld),e.position.copy(x0),v0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(v0),e.updateMatrixWorld(),Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var y0=new we,il=new W,Hh=new W,Jh=class extends Tf{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),il.setFromMatrixPosition(t.matrixWorld),n.position.copy(il),Hh.copy(n.position),Hh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hh),n.updateMatrixWorld(),r.makeTranslation(-il.x,-il.y,-il.z),y0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(y0,n.coordinateSystem,n.reversedDepth)}},Ys=class extends Qo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Zs=class extends ml{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$h=class extends Tf{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Al=class extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var on=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Af=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var md="\\[\\]\\.:\\/",j2=new RegExp("["+md+"]","g"),gd="[^"+md+"]",Q2="[^"+md.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",gd),ex=/(WCOD+)?/.source.replace("WCOD",Q2),nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gd),ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gd),rx=new RegExp("^"+tx+ex+nx+ix+"$"),sx=["material","materials","bones","map"],Kh=class{constructor(t,e,n){let r=n||cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},cn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j2,"")}static parseTrackName(t){let e=rx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);sx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Kh;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V5=new Float32Array(1);function xd(i,t,e,n){let r=ox(n);switch(e){case ad:return i*t;case Ni:return i*t/r.components*r.byteLength;case kf:return i*t/r.components*r.byteLength;case Il:return i*t*2/r.components*r.byteLength;case Vf:return i*t*2/r.components*r.byteLength;case ld:return i*t*3/r.components*r.byteLength;case ei:return i*t*4/r.components*r.byteLength;case Gf:return i*t*4/r.components*r.byteLength;case Pl:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wf:case qf:return Math.max(i,16)*Math.max(t,8)/4;case Hf:case Xf:return Math.max(i,8)*Math.max(t,8)/2;case Yf:case Zf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $f:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kf:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case iu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case su:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ou:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fu:case uu:case hu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case du:case pu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mu:case gu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ox(i){switch(i){case tr:case id:return{byteLength:1,components:1};case ea:case rd:case na:return{byteLength:2,components:1};case zf:case Of:return{byteLength:2,components:4};case xr:case Bf:case er:return{byteLength:4,components:1};case sd:case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function N1(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ux(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<f.length;h++){let g=f[p],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let h=0,g=f.length;h<g;h++){let v=f[h];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_x=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ax=`#ifdef USE_BUMPMAP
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Nx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iv=`uniform bool receiveShadow;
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
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cv=`PhysicalMaterial material;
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
#endif`,fv=`struct PhysicalMaterial {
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
}`,uv=`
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,dv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,Mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uv=`#ifdef USE_NORMALMAP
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
#endif`,Fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t3=`#ifdef USE_SKINNING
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
#endif`,e3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s3=`#ifdef USE_TRANSMISSION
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
#endif`,o3=`#ifdef USE_TRANSMISSION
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
#endif`,a3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h3=`uniform sampler2D t2D;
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
}`,d3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x3=`#include <common>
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
}`,v3=`#if DEPTH_PACKING == 3200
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
}`,y3=`#define DISTANCE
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
}`,_3=`#define DISTANCE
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
}`,b3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w3=`uniform float scale;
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
}`,S3=`uniform vec3 diffuse;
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
}`,T3=`#include <common>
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
}`,A3=`uniform vec3 diffuse;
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
}`,E3=`#define LAMBERT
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
}`,C3=`#define LAMBERT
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
}`,R3=`#define MATCAP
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
}`,I3=`#define MATCAP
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
}`,P3=`#define NORMAL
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
}`,D3=`#define NORMAL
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
}`,L3=`#define PHONG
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
}`,U3=`#define PHONG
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
}`,F3=`#define STANDARD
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
}`,N3=`#define STANDARD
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
}`,B3=`#define TOON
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
}`,z3=`#define TOON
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
}`,O3=`uniform float size;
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
}`,k3=`uniform vec3 diffuse;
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
}`,V3=`#include <common>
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
}`,G3=`uniform vec3 color;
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
}`,H3=`uniform float rotation;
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
}`,W3=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:hx,alphahash_pars_fragment:dx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:xx,aomap_fragment:vx,aomap_pars_fragment:yx,batching_pars_vertex:_x,batching_vertex:bx,begin_vertex:Mx,beginnormal_vertex:wx,bsdfs:Sx,iridescence_fragment:Tx,bumpmap_pars_fragment:Ax,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Rx,clipping_planes_vertex:Ix,color_fragment:Px,color_pars_fragment:Dx,color_pars_vertex:Lx,color_vertex:Ux,common:Fx,cube_uv_reflection_fragment:Nx,defaultnormal_vertex:Bx,displacementmap_pars_vertex:zx,displacementmap_vertex:Ox,emissivemap_fragment:kx,emissivemap_pars_fragment:Vx,colorspace_fragment:Gx,colorspace_pars_fragment:Hx,envmap_fragment:Wx,envmap_common_pars_fragment:Xx,envmap_pars_fragment:qx,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:rv,envmap_vertex:Zx,fog_vertex:Jx,fog_pars_vertex:$x,fog_fragment:Kx,fog_pars_fragment:jx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:tv,lights_lambert_fragment:ev,lights_lambert_pars_fragment:nv,lights_pars_begin:iv,lights_toon_fragment:sv,lights_toon_pars_fragment:ov,lights_phong_fragment:av,lights_phong_pars_fragment:lv,lights_physical_fragment:cv,lights_physical_pars_fragment:fv,lights_fragment_begin:uv,lights_fragment_maps:hv,lights_fragment_end:dv,logdepthbuf_fragment:pv,logdepthbuf_pars_fragment:mv,logdepthbuf_pars_vertex:gv,logdepthbuf_vertex:xv,map_fragment:vv,map_pars_fragment:yv,map_particle_fragment:_v,map_particle_pars_fragment:bv,metalnessmap_fragment:Mv,metalnessmap_pars_fragment:wv,morphinstance_vertex:Sv,morphcolor_vertex:Tv,morphnormal_vertex:Av,morphtarget_pars_vertex:Ev,morphtarget_vertex:Cv,normal_fragment_begin:Rv,normal_fragment_maps:Iv,normal_pars_fragment:Pv,normal_pars_vertex:Dv,normal_vertex:Lv,normalmap_pars_fragment:Uv,clearcoat_normal_fragment_begin:Fv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Bv,iridescence_pars_fragment:zv,opaque_fragment:Ov,packing:kv,premultiplied_alpha_fragment:Vv,project_vertex:Gv,dithering_fragment:Hv,dithering_pars_fragment:Wv,roughnessmap_fragment:Xv,roughnessmap_pars_fragment:qv,shadowmap_pars_fragment:Yv,shadowmap_pars_vertex:Zv,shadowmap_vertex:Jv,shadowmask_pars_fragment:$v,skinbase_vertex:Kv,skinning_pars_vertex:jv,skinning_vertex:Qv,skinnormal_vertex:t3,specularmap_fragment:e3,specularmap_pars_fragment:n3,tonemapping_fragment:i3,tonemapping_pars_fragment:r3,transmission_fragment:s3,transmission_pars_fragment:o3,uv_pars_fragment:a3,uv_pars_vertex:l3,uv_vertex:c3,worldpos_vertex:f3,background_vert:u3,background_frag:h3,backgroundCube_vert:d3,backgroundCube_frag:p3,cube_vert:m3,cube_frag:g3,depth_vert:x3,depth_frag:v3,distanceRGBA_vert:y3,distanceRGBA_frag:_3,equirect_vert:b3,equirect_frag:M3,linedashed_vert:w3,linedashed_frag:S3,meshbasic_vert:T3,meshbasic_frag:A3,meshlambert_vert:E3,meshlambert_frag:C3,meshmatcap_vert:R3,meshmatcap_frag:I3,meshnormal_vert:P3,meshnormal_frag:D3,meshphong_vert:L3,meshphong_frag:U3,meshphysical_vert:F3,meshphysical_frag:N3,meshtoon_vert:B3,meshtoon_frag:z3,points_vert:O3,points_frag:k3,shadow_vert:V3,shadow_frag:G3,sprite_vert:H3,sprite_frag:W3},Jt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},vr={basic:{uniforms:Yn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Yn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Yn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Yn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Yn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Yn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Yn([Jt.points,Jt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Yn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Yn([Jt.common,Jt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Yn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Yn([Jt.sprite,Jt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:Yn([Jt.common,Jt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:Yn([Jt.lights,Jt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};vr.physical={uniforms:Yn([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var vu={r:0,b:0,g:0},js=new Ln,X3=new we;function q3(i,t,e,n,r,s,o){let a=new ie(0),l=s===!0?0:1,c,u,f=null,p=0,h=null;function g(M){let m=M.isScene===!0?M.background:null;return m&&m.isTexture&&(m=(M.backgroundBlurriness>0?e:t).get(m)),m}function v(M){let m=!1,y=g(M);y===null?d(a,l):y&&y.isColor&&(d(y,1),m=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,m){let y=g(m);y&&(y.isCubeTexture||y.mapping===Cl)?(u===void 0&&(u=new ee(new gn(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:Ks(vr.backgroundCube.uniforms),vertexShader:vr.backgroundCube.vertexShader,fragmentShader:vr.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),js.copy(m.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(X3.makeRotationFromEuler(js)),u.material.toneMapped=ke.getTransfer(y.colorSpace)!==$e,(f!==y||p!==y.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,p=y.version,h=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ee(new Ie(2,2),new me({name:"BackgroundMaterial",uniforms:Ks(vr.background.uniforms),vertexShader:vr.background.vertexShader,fragmentShader:vr.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ke.getTransfer(y.colorSpace)!==$e,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,m){M.getRGB(vu,dd(i)),n.buffers.color.setClear(vu.r,vu.g,vu.b,m,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,m=1){a.set(M),l=m,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:v,addToRenderList:x,dispose:_}}function Y3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(S,C,P,E,R){let N=!1,I=f(E,P,C);s!==I&&(s=I,c(s.object)),N=h(S,E,P,R),N&&g(S,E,P,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,m(S,C,P,E),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,C,P){let E=P.wireframe===!0,R=n[S.id];R===void 0&&(R={},n[S.id]=R);let N=R[C.id];N===void 0&&(N={},R[C.id]=N);let I=N[E];return I===void 0&&(I=p(l()),N[E]=I),I}function p(S){let C=[],P=[],E=[];for(let R=0;R<e;R++)C[R]=0,P[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:E,object:S,attributes:{},index:null}}function h(S,C,P,E){let R=s.attributes,N=C.attributes,I=0,O=P.getAttributes();for(let F in O)if(O[F].location>=0){let V=R[F],H=N[F];if(H===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),V===void 0||V.attribute!==H||H&&V.data!==H.data)return!0;I++}return s.attributesNum!==I||s.index!==E}function g(S,C,P,E){let R={},N=C.attributes,I=0,O=P.getAttributes();for(let F in O)if(O[F].location>=0){let V=N[F];V===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(V=S.instanceColor));let H={};H.attribute=V,V&&V.data&&(H.data=V.data),R[F]=H,I++}s.attributes=R,s.attributesNum=I,s.index=E}function v(){let S=s.newAttributes;for(let C=0,P=S.length;C<P;C++)S[C]=0}function x(S){d(S,0)}function d(S,C){let P=s.newAttributes,E=s.enabledAttributes,R=s.attributeDivisors;P[S]=1,E[S]===0&&(i.enableVertexAttribArray(S),E[S]=1),R[S]!==C&&(i.vertexAttribDivisor(S,C),R[S]=C)}function _(){let S=s.newAttributes,C=s.enabledAttributes;for(let P=0,E=C.length;P<E;P++)C[P]!==S[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function M(S,C,P,E,R,N,I){I===!0?i.vertexAttribIPointer(S,C,P,R,N):i.vertexAttribPointer(S,C,P,E,R,N)}function m(S,C,P,E){v();let R=E.attributes,N=P.getAttributes(),I=C.defaultAttributeValues;for(let O in N){let F=N[O];if(F.location>=0){let G=R[O];if(G===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){let V=G.normalized,H=G.itemSize,J=t.get(G);if(J===void 0)continue;let Q=J.buffer,st=J.type,tt=J.bytesPerElement,X=st===i.INT||st===i.UNSIGNED_INT||G.gpuType===Bf;if(G.isInterleavedBufferAttribute){let k=G.data,lt=k.stride,mt=G.offset;if(k.isInstancedInterleavedBuffer){for(let wt=0;wt<F.locationSize;wt++)d(F.location+wt,k.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let wt=0;wt<F.locationSize;wt++)x(F.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let wt=0;wt<F.locationSize;wt++)M(F.location+wt,H/F.locationSize,st,V,lt*tt,(mt+H/F.locationSize*wt)*tt,X)}else{if(G.isInstancedBufferAttribute){for(let k=0;k<F.locationSize;k++)d(F.location+k,G.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let k=0;k<F.locationSize;k++)x(F.location+k);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let k=0;k<F.locationSize;k++)M(F.location+k,H/F.locationSize,st,V,H*tt,H/F.locationSize*k*tt,X)}}else if(I!==void 0){let V=I[O];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(F.location,V);break;case 3:i.vertexAttrib3fv(F.location,V);break;case 4:i.vertexAttrib4fv(F.location,V);break;default:i.vertexAttrib1fv(F.location,V)}}}}_()}function y(){T();for(let S in n){let C=n[S];for(let P in C){let E=C[P];for(let R in E)u(E[R].object),delete E[R];delete C[P]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let P in C){let E=C[P];for(let R in E)u(E[R].object),delete E[R];delete C[P]}delete n[S.id]}function A(S){for(let C in n){let P=n[C];if(P[S.id]===void 0)continue;let E=P[S.id];for(let R in E)u(E[R].object),delete E[R];delete P[S.id]}}function T(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:x,disableUnusedAttributes:_}}function Z3(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,n,1)}function l(c,u,f,p){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*p[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function J3(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==ei&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===na&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==tr&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==er&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:m,vertexTextures:y,maxSamples:b}}function $3(i){let t=this,e=null,n=0,r=!1,s=!1,o=new hr,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||n!==0||r;return r=p,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,h){let g=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,d=i.get(f);if(!r||g===null||g.length===0||s&&!x)s?u(null):c();else{let _=s?0:n,M=_*4,m=d.clippingState||null;l.value=m,m=u(g,p,M,h);for(let y=0;y!==M;++y)m[y]=e[y];d.clippingState=m,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,h,g){let v=f!==null?f.length:0,x=null;if(v!==0){if(x=l.value,g!==!0||x===null){let d=h+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<d)&&(x=new Float32Array(d));for(let M=0,m=h;M!==v;++M,m+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(x,m),x[m+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}function K3(i){let t=new WeakMap;function e(o,a){return a===ta?o.mapping=Js:a===Ff&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ta||a===Ff)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new nf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var oa=4,d1=[.125,.215,.35,.446,.526,.582],eo=20,vd=new Zs,p1=new ie,yd=null,_d=0,bd=0,Md=!1,to=(1+Math.sqrt(5))/2,sa=1/to,m1=[new W(-to,sa,0),new W(to,sa,0),new W(-sa,0,to),new W(sa,0,to),new W(0,to,-sa),new W(0,to,sa),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],j3=new W,bu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=j3}=s;yd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yd,_d,bd),this._renderer.xr.enabled=Md,t.scissorTest=!1,yu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:na,format:ei,colorSpace:Vs,depthBuffer:!1},r=g1(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=g1(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q3(s)),this._blurMaterial=ty(s,t,e)}return r}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,vd)}_sceneToCubeUV(t,e,n,r,s){let l=new zn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor(p1),f.toneMapping=kr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new ze({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),x=new ee(new gn,v),d=!1,_=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,d=!0):(v.color.copy(p1),d=!0);for(let M=0;M<6;M++){let m=M%3;m===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):m===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));let y=this._cubeSize;yu(r,m*y,M>2?y:0,y,y),f.setRenderTarget(r),d&&f.render(x,l),f.render(t,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=h,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Js||t.mapping===$s;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=v1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;yu(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,vd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=m1[(r-s-1)%m1.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ee(this._lodPlanes[r],c),p=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*eo-1),v=s/g,x=isFinite(s)?1+Math.floor(u*v):eo;x>eo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${eo}`);let d=[],_=0;for(let A=0;A<eo;++A){let T=A/v,w=Math.exp(-T*T/2);d.push(w),A===0?_+=w:A<x&&(_+=2*w)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let m=this._sizeLods[r],y=3*m*(r>M-oa?r-M+oa:0),b=4*(this._cubeSize-m);yu(e,y,b,3*m,2*m),l.setRenderTarget(e),l.render(f,vd)}};function Q3(i){let t=[],e=[],n=[],r=i,s=i-oa+1+d1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-oa?l=d1[o-i+oa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,x=2,d=1,_=new Float32Array(v*g*h),M=new Float32Array(x*g*h),m=new Float32Array(d*g*h);for(let b=0;b<h;b++){let A=b%3*2/3-1,T=b>2?0:-1,w=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];_.set(w,v*g*b),M.set(p,x*g*b);let S=[b,b,b,b,b,b];m.set(S,d*g*b)}let y=new ue;y.setAttribute("position",new ge(_,v)),y.setAttribute("uv",new ge(M,x)),y.setAttribute("faceIndex",new ge(m,d)),t.push(y),r>oa&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function g1(i,t,e){let n=new Li(i,t,e);return n.texture.mapping=Cl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yu(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function ty(i,t,e){let n=new Float32Array(eo),r=new W(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:eo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function x1(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function v1(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function Dd(){return`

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
	`}function ey(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ta||l===Ff,u=l===Js||l===$s;if(c||u){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new bu(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(e===null&&(e=new bu(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ny(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ho("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function iy(i,t,e,n){let r={},s=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let h=s.get(p);h&&(t.remove(h),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let h in p)t.update(p[h],i.ARRAY_BUFFER)}function c(f){let p=[],h=f.index,g=f.attributes.position,v=0;if(h!==null){let _=h.array;v=h.version;for(let M=0,m=_.length;M<m;M+=3){let y=_[M+0],b=_[M+1],A=_[M+2];p.push(y,b,b,A,A,y)}}else if(g!==void 0){let _=g.array;v=g.version;for(let M=0,m=_.length/3-1;M<m;M+=3){let y=M+0,b=M+1,A=M+2;p.push(y,b,b,A,A,y)}}else return;let x=new(hd(p)?pl:dl)(p,1);x.version=v;let d=s.get(f);d&&t.remove(d),s.set(f,x)}function u(f){let p=s.get(f);if(p){let h=f.index;h!==null&&p.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function ry(i,t,e){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,h){i.drawElements(n,h,s,p*o),e.update(h,n,1)}function c(p,h,g){g!==0&&(i.drawElementsInstanced(n,h,s,p*o,g),e.update(h,n,g))}function u(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,p,0,g);let x=0;for(let d=0;d<g;d++)x+=h[d];e.update(x,n,1)}function f(p,h,g,v){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<p.length;d++)c(p[d]/o,h[d],v[d]);else{x.multiDrawElementsInstancedWEBGL(n,h,0,s,p,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=h[_]*v[_];e.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function sy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function oy(i,t,e){let n=new WeakMap,r=new Fe;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;h===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let m=a.attributes.position.count*M,y=1;m>t.maxTextureSize&&(y=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let b=new Float32Array(m*y*4*f),A=new ul(b,m,y,f);A.type=er,A.needsUpdate=!0;let T=M*4;for(let S=0;S<f;S++){let C=x[S],P=d[S],E=_[S],R=m*y*4*S;for(let N=0;N<C.count;N++){let I=N*T;h===!0&&(r.fromBufferAttribute(C,N),b[R+I+0]=r.x,b[R+I+1]=r.y,b[R+I+2]=r.z,b[R+I+3]=0),g===!0&&(r.fromBufferAttribute(P,N),b[R+I+4]=r.x,b[R+I+5]=r.y,b[R+I+6]=r.z,b[R+I+7]=0),v===!0&&(r.fromBufferAttribute(E,N),b[R+I+8]=r.x,b[R+I+9]=r.y,b[R+I+10]=r.z,b[R+I+11]=E.itemSize===4?r.w:1)}}p={count:f,texture:A,size:new Xt(m,y)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function ay(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var B1=new qn,y1=new Hs(1,1),z1=new ul,O1=new tf,k1=new gl,_1=[],b1=[],M1=new Float32Array(16),w1=new Float32Array(9),S1=new Float32Array(4);function la(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=_1[r];if(s===void 0&&(s=new Float32Array(r),_1[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function En(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mu(i,t){let e=b1[t];e===void 0&&(e=new Int32Array(t),b1[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(En(e,n))return;S1.set(n),i.uniformMatrix2fv(this.addr,!1,S1),Cn(e,n)}}function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(En(e,n))return;w1.set(n),i.uniformMatrix3fv(this.addr,!1,w1),Cn(e,n)}}function py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(En(e,n))return;M1.set(n),i.uniformMatrix4fv(this.addr,!1,M1),Cn(e,n)}}function my(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function yy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function wy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(y1.compareFunction=cd,s=y1):s=B1,e.setTexture2D(t||s,r)}function Sy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||O1,r)}function Ty(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||k1,r)}function Ay(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||z1,r)}function Ey(i){switch(i){case 5126:return ly;case 35664:return cy;case 35665:return fy;case 35666:return uy;case 35674:return hy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return vy;case 5125:return yy;case 36294:return _y;case 36295:return by;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}function Cy(i,t){i.uniform1fv(this.addr,t)}function Ry(i,t){let e=la(t,this.size,2);i.uniform2fv(this.addr,e)}function Iy(i,t){let e=la(t,this.size,3);i.uniform3fv(this.addr,e)}function Py(i,t){let e=la(t,this.size,4);i.uniform4fv(this.addr,e)}function Dy(i,t){let e=la(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ly(i,t){let e=la(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Uy(i,t){let e=la(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fy(i,t){i.uniform1iv(this.addr,t)}function Ny(i,t){i.uniform2iv(this.addr,t)}function By(i,t){i.uniform3iv(this.addr,t)}function zy(i,t){i.uniform4iv(this.addr,t)}function Oy(i,t){i.uniform1uiv(this.addr,t)}function ky(i,t){i.uniform2uiv(this.addr,t)}function Vy(i,t){i.uniform3uiv(this.addr,t)}function Gy(i,t){i.uniform4uiv(this.addr,t)}function Hy(i,t,e){let n=this.cache,r=t.length,s=Mu(e,r);En(n,s)||(i.uniform1iv(this.addr,s),Cn(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||B1,s[o])}function Wy(i,t,e){let n=this.cache,r=t.length,s=Mu(e,r);En(n,s)||(i.uniform1iv(this.addr,s),Cn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||O1,s[o])}function Xy(i,t,e){let n=this.cache,r=t.length,s=Mu(e,r);En(n,s)||(i.uniform1iv(this.addr,s),Cn(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||k1,s[o])}function qy(i,t,e){let n=this.cache,r=t.length,s=Mu(e,r);En(n,s)||(i.uniform1iv(this.addr,s),Cn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||z1,s[o])}function Yy(i){switch(i){case 5126:return Cy;case 35664:return Ry;case 35665:return Iy;case 35666:return Py;case 35674:return Dy;case 35675:return Ly;case 35676:return Uy;case 5124:case 35670:return Fy;case 35667:case 35671:return Ny;case 35668:case 35672:return By;case 35669:case 35673:return zy;case 5125:return Oy;case 36294:return ky;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}var Sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ey(e.type)}},Td=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yy(e.type)}},Ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},wd=/(\w+)(\])?(\[|\.)?/g;function T1(i,t){i.seq.push(t),i.map[t.id]=t}function Zy(i,t,e){let n=i.name,r=n.length;for(wd.lastIndex=0;;){let s=wd.exec(n),o=wd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){T1(e,c===void 0?new Sd(a,i,t):new Td(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ad(a),T1(e,f)),e=f}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Zy(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function A1(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jy=37297,$y=0;function Ky(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var E1=new xe;function jy(i){ke._getMatrix(E1,ke.workingColorSpace,i);let t=`mat3( ${E1.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(i)){case cl:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function C1(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Ky(i.getShaderSource(t),a)}else return s}function Qy(i,t){let e=jy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t_(i,t){let e;switch(t){case H0:e="Linear";break;case W0:e="Reinhard";break;case X0:e="Cineon";break;case q0:e="ACESFilmic";break;case Z0:e="AgX";break;case J0:e="Neutral";break;case Y0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _u=new W;function e_(){ke.getLuminanceCoefficients(_u);let i=_u.x.toFixed(4),t=_u.y.toFixed(4),e=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function i_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fl(i){return i!==""}function R1(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function I1(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(i){return i.replace(s_,a_)}var o_=new Map;function a_(i,t){let e=Se[t];if(e===void 0){let n=o_.get(t);if(n!==void 0)e=Se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ed(e)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P1(i){return i.replace(l_,c_)}function c_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function D1(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function f_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===El?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===M0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gr&&(t="SHADOWMAP_TYPE_VSM"),t}function u_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case $s:t="ENVMAP_TYPE_CUBE";break;case Cl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$s&&(t="ENVMAP_MODE_REFRACTION"),t}function d_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uf:t="ENVMAP_BLENDING_MULTIPLY";break;case V0:t="ENVMAP_BLENDING_MIX";break;case G0:t="ENVMAP_BLENDING_ADD";break}return t}function p_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function m_(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=f_(e),c=u_(e),u=h_(e),f=d_(e),p=p_(e),h=n_(e),g=i_(s),v=r.createProgram(),x,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fl).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fl).join(`
`),d.length>0&&(d+=`
`)):(x=[D1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),d=[D1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kr?"#define TONE_MAPPING":"",e.toneMapping!==kr?Se.tonemapping_pars_fragment:"",e.toneMapping!==kr?t_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,Qy("linearToOutputTexel",e.outputColorSpace),e_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fl).join(`
`)),o=Ed(o),o=R1(o,e),o=I1(o,e),a=Ed(a),a=R1(a,e),a=I1(a,e),o=P1(o),a=P1(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=_+x+o,m=_+d+a,y=A1(r,r.VERTEX_SHADER,M),b=A1(r,r.FRAGMENT_SHADER,m);r.attachShader(v,y),r.attachShader(v,b),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(v)||"",E=r.getShaderInfoLog(y)||"",R=r.getShaderInfoLog(b)||"",N=P.trim(),I=E.trim(),O=R.trim(),F=!0,G=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,b);else{let V=C1(r,y,"vertex"),H=C1(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+V+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||O==="")&&(G=!1);G&&(C.diagnostics={runnable:F,programLog:N,vertexShader:{log:I,prefix:x},fragmentShader:{log:O,prefix:d}})}r.deleteShader(y),r.deleteShader(b),T=new aa(r,v),w=r_(r,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,Jy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$y++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=b,this}var g_=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rd(t),e.set(t,n)),n}},Rd=class{constructor(t){this.id=g_++,this.code=t,this.usedTimes=0}};function x_(i,t,e,n,r,s,o){let a=new hl,l=new Cd,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,S,C,P,E){let R=P.fog,N=E.geometry,I=w.isMeshStandardMaterial?P.environment:null,O=(w.isMeshStandardMaterial?e:t).get(w.envMap||I),F=O&&O.mapping===Cl?O.image.height:null,G=g[w.type];w.precision!==null&&(h=r.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,H=V!==void 0?V.length:0,J=0;N.morphAttributes.position!==void 0&&(J=1),N.morphAttributes.normal!==void 0&&(J=2),N.morphAttributes.color!==void 0&&(J=3);let Q,st,tt,X;if(G){let He=vr[G];Q=He.vertexShader,st=He.fragmentShader}else Q=w.vertexShader,st=w.fragmentShader,l.update(w),tt=l.getVertexShaderID(w),X=l.getFragmentShaderID(w);let k=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),mt=E.isInstancedMesh===!0,wt=E.isBatchedMesh===!0,Ft=!!w.map,ut=!!w.matcap,L=!!O,ct=!!w.aoMap,bt=!!w.lightMap,It=!!w.bumpMap,yt=!!w.normalMap,Ut=!!w.displacementMap,Dt=!!w.emissiveMap,Pt=!!w.metalnessMap,Qt=!!w.roughnessMap,re=w.anisotropy>0,z=w.clearcoat>0,U=w.dispersion>0,it=w.iridescence>0,q=w.sheen>0,ot=w.transmission>0,et=re&&!!w.anisotropyMap,_t=z&&!!w.clearcoatMap,pt=z&&!!w.clearcoatNormalMap,At=z&&!!w.clearcoatRoughnessMap,nt=it&&!!w.iridescenceMap,at=it&&!!w.iridescenceThicknessMap,Mt=q&&!!w.sheenColorMap,qt=q&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,Bt=!!w.specularColorMap,Kt=!!w.specularIntensityMap,rt=ot&&!!w.transmissionMap,Vt=ot&&!!w.thicknessMap,Ht=!!w.gradientMap,$t=!!w.alphaMap,zt=w.alphaTest>0,Lt=!!w.alphaHash,se=!!w.extensions,de=kr;w.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(de=i.toneMapping);let qe={shaderID:G,shaderType:w.type,shaderName:w.name,vertexShader:Q,fragmentShader:st,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:wt,batchingColor:wt&&E._colorsTexture!==null,instancing:mt,instancingColor:mt&&E.instanceColor!==null,instancingMorph:mt&&E.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Vs,alphaToCoverage:!!w.alphaToCoverage,map:Ft,matcap:ut,envMap:L,envMapMode:L&&O.mapping,envMapCubeUVHeight:F,aoMap:ct,lightMap:bt,bumpMap:It,normalMap:yt,displacementMap:p&&Ut,emissiveMap:Dt,normalMapObjectSpace:yt&&w.normalMapType===Q0,normalMapTangentSpace:yt&&w.normalMapType===xu,metalnessMap:Pt,roughnessMap:Qt,anisotropy:re,anisotropyMap:et,clearcoat:z,clearcoatMap:_t,clearcoatNormalMap:pt,clearcoatRoughnessMap:At,dispersion:U,iridescence:it,iridescenceMap:nt,iridescenceThicknessMap:at,sheen:q,sheenColorMap:Mt,sheenRoughnessMap:qt,specularMap:Wt,specularColorMap:Bt,specularIntensityMap:Kt,transmission:ot,transmissionMap:rt,thicknessMap:Vt,gradientMap:Ht,opaque:w.transparent===!1&&w.blending===Os&&w.alphaToCoverage===!1,alphaMap:$t,alphaTest:zt,alphaHash:Lt,combine:w.combine,mapUv:Ft&&v(w.map.channel),aoMapUv:ct&&v(w.aoMap.channel),lightMapUv:bt&&v(w.lightMap.channel),bumpMapUv:It&&v(w.bumpMap.channel),normalMapUv:yt&&v(w.normalMap.channel),displacementMapUv:Ut&&v(w.displacementMap.channel),emissiveMapUv:Dt&&v(w.emissiveMap.channel),metalnessMapUv:Pt&&v(w.metalnessMap.channel),roughnessMapUv:Qt&&v(w.roughnessMap.channel),anisotropyMapUv:et&&v(w.anisotropyMap.channel),clearcoatMapUv:_t&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:pt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:at&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:qt&&v(w.sheenRoughnessMap.channel),specularMapUv:Wt&&v(w.specularMap.channel),specularColorMapUv:Bt&&v(w.specularColorMap.channel),specularIntensityMapUv:Kt&&v(w.specularIntensityMap.channel),transmissionMapUv:rt&&v(w.transmissionMap.channel),thicknessMapUv:Vt&&v(w.thicknessMap.channel),alphaMapUv:$t&&v(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(yt||re),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(Ft||$t),fog:!!R,useFog:w.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:E.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ft&&w.map.isVideoTexture===!0&&ke.getTransfer(w.map.colorSpace)===$e,decodeVideoTextureEmissive:Dt&&w.emissiveMap.isVideoTexture===!0&&ke.getTransfer(w.emissiveMap.colorSpace)===$e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Me,flipSided:w.side===An,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:se&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&w.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)S.push(C),S.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(S,w),M(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function m(w){let S=g[w.type],C;if(S){let P=vr[S];C=f1.clone(P.uniforms)}else C=w.uniforms;return C}function y(w,S){let C;for(let P=0,E=u.length;P<E;P++){let R=u[P];if(R.cacheKey===S){C=R,++C.usedTimes;break}}return C===void 0&&(C=new m_(i,S,w,s),u.push(C)),C}function b(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function T(){l.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:m,acquireProgram:y,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:T}}function v_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function L1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function U1(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,p,h,g,v,x){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:x},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=x),t++,d}function a(f,p,h,g,v,x){let d=o(f,p,h,g,v,x);h.transmission>0?n.push(d):h.transparent===!0?r.push(d):e.push(d)}function l(f,p,h,g,v,x){let d=o(f,p,h,g,v,x);h.transmission>0?n.unshift(d):h.transparent===!0?r.unshift(d):e.unshift(d)}function c(f,p){e.length>1&&e.sort(f||y_),n.length>1&&n.sort(p||L1),r.length>1&&r.sort(p||L1)}function u(){for(let f=t,p=i.length;f<p;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function __(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new U1,i.set(n,[o])):r>=s.length?(o=new U1,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new ie};break;case"SpotLight":e={position:new W,direction:new W,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function M_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w_=0;function S_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T_(i){let t=new b_,e=M_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let r=new W,s=new we,o=new we;function a(c){let u=0,f=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let h=0,g=0,v=0,x=0,d=0,_=0,M=0,m=0,y=0,b=0,A=0;c.sort(S_);for(let w=0,S=c.length;w<S;w++){let C=c[w],P=C.color,E=C.intensity,R=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=P.r*E,f+=P.g*E,p+=P.b*E;else if(C.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(C.sh.coefficients[I],E);A++}else if(C.isDirectionalLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,F=e.get(C);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[h]=F,n.directionalShadowMap[h]=N,n.directionalShadowMatrix[h]=C.shadow.matrix,_++}n.directional[h]=I,h++}else if(C.isSpotLight){let I=t.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(P).multiplyScalar(E),I.distance=R,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,n.spot[v]=I;let O=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,O.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[v]=O.matrix,C.castShadow){let F=e.get(C);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=N,m++}v++}else if(C.isRectAreaLight){let I=t.get(C);I.color.copy(P).multiplyScalar(E),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=I,x++}else if(C.isPointLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){let O=C.shadow,F=e.get(C);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=I,g++}else if(C.isHemisphereLight){let I=t.get(C);I.skyColor.copy(C.color).multiplyScalar(E),I.groundColor.copy(C.groundColor).multiplyScalar(E),n.hemi[d]=I,d++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let T=n.hash;(T.directionalLength!==h||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==x||T.hemiLength!==d||T.numDirectionalShadows!==_||T.numPointShadows!==M||T.numSpotShadows!==m||T.numSpotMaps!==y||T.numLightProbes!==A)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=x,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=m+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,T.directionalLength=h,T.pointLength=g,T.spotLength=v,T.rectAreaLength=x,T.hemiLength=d,T.numDirectionalShadows=_,T.numPointShadows=M,T.numSpotShadows=m,T.numSpotMaps=y,T.numLightProbes=A,n.version=w_++)}function l(c,u){let f=0,p=0,h=0,g=0,v=0,x=u.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let M=c[d];if(M.isDirectionalLight){let m=n.directional[f];m.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(x),f++}else if(M.isSpotLight){let m=n.spot[h];m.position.setFromMatrixPosition(M.matrixWorld),m.position.applyMatrix4(x),m.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(x),h++}else if(M.isRectAreaLight){let m=n.rectArea[g];m.position.setFromMatrixPosition(M.matrixWorld),m.position.applyMatrix4(x),o.identity(),s.copy(M.matrixWorld),s.premultiply(x),o.extractRotation(s),m.halfWidth.set(M.width*.5,0,0),m.halfHeight.set(0,M.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let m=n.point[p];m.position.setFromMatrixPosition(M.matrixWorld),m.position.applyMatrix4(x),p++}else if(M.isHemisphereLight){let m=n.hemi[v];m.direction.setFromMatrixPosition(M.matrixWorld),m.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:n}}function F1(i){let t=new T_(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function A_(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new F1(i),t.set(r,[a])):s>=o.length?(a=new F1(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function R_(i,t,e){let n=new $o,r=new Xt,s=new Xt,o=new Fe,a=new pf({depthPacking:j0}),l=new mf,c={},u=e.maxTextureSize,f={[Qi]:An,[An]:Qi,[Me]:Me},p=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:E_,fragmentShader:C_}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new ue;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ee(g,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let d=this.type;this.render=function(b,A,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Or),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let E=d!==gr&&this.type===gr,R=d===gr&&this.type!==gr;for(let N=0,I=b.length;N<I;N++){let O=b[N],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let G=F.getFrameExtents();if(r.multiply(G),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,F.mapSize.y=s.y)),F.map===null||E===!0||R===!0){let H=this.type!==gr?{minFilter:ai,magFilter:ai}:{};F.map!==null&&F.map.dispose(),F.map=new Li(r.x,r.y,H),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let V=F.getViewportCount();for(let H=0;H<V;H++){let J=F.getViewport(H);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),P.viewport(o),F.updateMatrices(O,H),n=F.getFrustum(),m(A,T,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===gr&&_(F,T),F.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(w,S,C)};function _(b,A){let T=t.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Li(r.x,r.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,T,p,v,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,T,h,v,null)}function M(b,A,T,w){let S=null,C=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=S.uuid,E=A.uuid,R=c[P];R===void 0&&(R={},c[P]=R);let N=R[E];N===void 0&&(N=S.clone(),R[E]=N,A.addEventListener("dispose",y)),S=N}if(S.visible=A.visible,S.wireframe=A.wireframe,w===gr?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=i.properties.get(S);P.light=T}return S}function m(b,A,T,w,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===gr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let E=t.update(b),R=b.material;if(Array.isArray(R)){let N=E.groups;for(let I=0,O=N.length;I<O;I++){let F=N[I],G=R[F.materialIndex];if(G&&G.visible){let V=M(b,G,w,S);b.onBeforeShadow(i,b,A,T,E,V,F),i.renderBufferDirect(T,null,E,V,b,F),b.onAfterShadow(i,b,A,T,E,V,F)}}}else if(R.visible){let N=M(b,R,w,S);b.onBeforeShadow(i,b,A,T,E,N,null),i.renderBufferDirect(T,null,E,N,b,null),b.onAfterShadow(i,b,A,T,E,N,null)}}let P=b.children;for(let E=0,R=P.length;E<R;E++)m(P[E],A,T,w,S)}function y(b){b.target.removeEventListener("dispose",y);for(let T in c){let w=c[T],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var I_={[Ef]:Cf,[Rf]:Df,[If]:Lf,[ks]:Pf,[Cf]:Ef,[Df]:Rf,[Lf]:If,[Pf]:ks};function P_(i,t){function e(){let rt=!1,Vt=new Fe,Ht=null,$t=new Fe(0,0,0,0);return{setMask:function(zt){Ht!==zt&&!rt&&(i.colorMask(zt,zt,zt,zt),Ht=zt)},setLocked:function(zt){rt=zt},setClear:function(zt,Lt,se,de,qe){qe===!0&&(zt*=de,Lt*=de,se*=de),Vt.set(zt,Lt,se,de),$t.equals(Vt)===!1&&(i.clearColor(zt,Lt,se,de),$t.copy(Vt))},reset:function(){rt=!1,Ht=null,$t.set(-1,0,0,0)}}}function n(){let rt=!1,Vt=!1,Ht=null,$t=null,zt=null;return{setReversed:function(Lt){if(Vt!==Lt){let se=t.get("EXT_clip_control");Lt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),Vt=Lt;let de=zt;zt=null,this.setClear(de)}},getReversed:function(){return Vt},setTest:function(Lt){Lt?k(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Lt){Ht!==Lt&&!rt&&(i.depthMask(Lt),Ht=Lt)},setFunc:function(Lt){if(Vt&&(Lt=I_[Lt]),$t!==Lt){switch(Lt){case Ef:i.depthFunc(i.NEVER);break;case Cf:i.depthFunc(i.ALWAYS);break;case Rf:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case If:i.depthFunc(i.EQUAL);break;case Pf:i.depthFunc(i.GEQUAL);break;case Df:i.depthFunc(i.GREATER);break;case Lf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$t=Lt}},setLocked:function(Lt){rt=Lt},setClear:function(Lt){zt!==Lt&&(Vt&&(Lt=1-Lt),i.clearDepth(Lt),zt=Lt)},reset:function(){rt=!1,Ht=null,$t=null,zt=null,Vt=!1}}}function r(){let rt=!1,Vt=null,Ht=null,$t=null,zt=null,Lt=null,se=null,de=null,qe=null;return{setTest:function(He){rt||(He?k(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(He){Vt!==He&&!rt&&(i.stencilMask(He),Vt=He)},setFunc:function(He,Wi,Ai){(Ht!==He||$t!==Wi||zt!==Ai)&&(i.stencilFunc(He,Wi,Ai),Ht=He,$t=Wi,zt=Ai)},setOp:function(He,Wi,Ai){(Lt!==He||se!==Wi||de!==Ai)&&(i.stencilOp(He,Wi,Ai),Lt=He,se=Wi,de=Ai)},setLocked:function(He){rt=He},setClear:function(He){qe!==He&&(i.clearStencil(He),qe=He)},reset:function(){rt=!1,Vt=null,Ht=null,$t=null,zt=null,Lt=null,se=null,de=null,qe=null}}}let s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,h=[],g=null,v=!1,x=null,d=null,_=null,M=null,m=null,y=null,b=null,A=new ie(0,0,0),T=0,w=!1,S=null,C=null,P=null,E=null,R=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,O=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),I=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),I=O>=2);let G=null,V={},H=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),Q=new Fe().fromArray(H),st=new Fe().fromArray(J);function tt(rt,Vt,Ht,$t){let zt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(rt,Lt),i.texParameteri(rt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(rt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<Ht;se++)rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?i.texImage3D(Vt,0,i.RGBA,1,1,$t,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Vt+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Lt}let X={};X[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(ks),It(!1),yt(jh),k(i.CULL_FACE),ct(Or);function k(rt){u[rt]!==!0&&(i.enable(rt),u[rt]=!0)}function lt(rt){u[rt]!==!1&&(i.disable(rt),u[rt]=!1)}function mt(rt,Vt){return f[rt]!==Vt?(i.bindFramebuffer(rt,Vt),f[rt]=Vt,rt===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Vt),rt===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Vt),!0):!1}function wt(rt,Vt){let Ht=h,$t=!1;if(rt){Ht=p.get(Vt),Ht===void 0&&(Ht=[],p.set(Vt,Ht));let zt=rt.textures;if(Ht.length!==zt.length||Ht[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,se=zt.length;Lt<se;Lt++)Ht[Lt]=i.COLOR_ATTACHMENT0+Lt;Ht.length=zt.length,$t=!0}}else Ht[0]!==i.BACK&&(Ht[0]=i.BACK,$t=!0);$t&&i.drawBuffers(Ht)}function Ft(rt){return g!==rt?(i.useProgram(rt),g=rt,!0):!1}let ut={[hs]:i.FUNC_ADD,[S0]:i.FUNC_SUBTRACT,[T0]:i.FUNC_REVERSE_SUBTRACT};ut[A0]=i.MIN,ut[E0]=i.MAX;let L={[C0]:i.ZERO,[R0]:i.ONE,[I0]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[N0]:i.SRC_ALPHA_SATURATE,[U0]:i.DST_COLOR,[D0]:i.DST_ALPHA,[P0]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[F0]:i.ONE_MINUS_DST_COLOR,[L0]:i.ONE_MINUS_DST_ALPHA,[B0]:i.CONSTANT_COLOR,[z0]:i.ONE_MINUS_CONSTANT_COLOR,[O0]:i.CONSTANT_ALPHA,[k0]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(rt,Vt,Ht,$t,zt,Lt,se,de,qe,He){if(rt===Or){v===!0&&(lt(i.BLEND),v=!1);return}if(v===!1&&(k(i.BLEND),v=!0),rt!==w0){if(rt!==x||He!==w){if((d!==hs||m!==hs)&&(i.blendEquation(i.FUNC_ADD),d=hs,m=hs),He)switch(rt){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",rt);break}else switch(rt){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",rt);break}_=null,M=null,y=null,b=null,A.set(0,0,0),T=0,x=rt,w=He}return}zt=zt||Vt,Lt=Lt||Ht,se=se||$t,(Vt!==d||zt!==m)&&(i.blendEquationSeparate(ut[Vt],ut[zt]),d=Vt,m=zt),(Ht!==_||$t!==M||Lt!==y||se!==b)&&(i.blendFuncSeparate(L[Ht],L[$t],L[Lt],L[se]),_=Ht,M=$t,y=Lt,b=se),(de.equals(A)===!1||qe!==T)&&(i.blendColor(de.r,de.g,de.b,qe),A.copy(de),T=qe),x=rt,w=!1}function bt(rt,Vt){rt.side===Me?lt(i.CULL_FACE):k(i.CULL_FACE);let Ht=rt.side===An;Vt&&(Ht=!Ht),It(Ht),rt.blending===Os&&rt.transparent===!1?ct(Or):ct(rt.blending,rt.blendEquation,rt.blendSrc,rt.blendDst,rt.blendEquationAlpha,rt.blendSrcAlpha,rt.blendDstAlpha,rt.blendColor,rt.blendAlpha,rt.premultipliedAlpha),o.setFunc(rt.depthFunc),o.setTest(rt.depthTest),o.setMask(rt.depthWrite),s.setMask(rt.colorWrite);let $t=rt.stencilWrite;a.setTest($t),$t&&(a.setMask(rt.stencilWriteMask),a.setFunc(rt.stencilFunc,rt.stencilRef,rt.stencilFuncMask),a.setOp(rt.stencilFail,rt.stencilZFail,rt.stencilZPass)),Dt(rt.polygonOffset,rt.polygonOffsetFactor,rt.polygonOffsetUnits),rt.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(rt){S!==rt&&(rt?i.frontFace(i.CW):i.frontFace(i.CCW),S=rt)}function yt(rt){rt!==_0?(k(i.CULL_FACE),rt!==C&&(rt===jh?i.cullFace(i.BACK):rt===b0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),C=rt}function Ut(rt){rt!==P&&(I&&i.lineWidth(rt),P=rt)}function Dt(rt,Vt,Ht){rt?(k(i.POLYGON_OFFSET_FILL),(E!==Vt||R!==Ht)&&(i.polygonOffset(Vt,Ht),E=Vt,R=Ht)):lt(i.POLYGON_OFFSET_FILL)}function Pt(rt){rt?k(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Qt(rt){rt===void 0&&(rt=i.TEXTURE0+N-1),G!==rt&&(i.activeTexture(rt),G=rt)}function re(rt,Vt,Ht){Ht===void 0&&(G===null?Ht=i.TEXTURE0+N-1:Ht=G);let $t=V[Ht];$t===void 0&&($t={type:void 0,texture:void 0},V[Ht]=$t),($t.type!==rt||$t.texture!==Vt)&&(G!==Ht&&(i.activeTexture(Ht),G=Ht),i.bindTexture(rt,Vt||X[rt]),$t.type=rt,$t.texture=Vt)}function z(){let rt=V[G];rt!==void 0&&rt.type!==void 0&&(i.bindTexture(rt.type,null),rt.type=void 0,rt.texture=void 0)}function U(){try{i.compressedTexImage2D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function q(){try{i.texSubImage2D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function ot(){try{i.texSubImage3D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function pt(){try{i.texStorage2D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function At(){try{i.texStorage3D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function nt(){try{i.texImage2D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function at(){try{i.texImage3D(...arguments)}catch(rt){console.error("THREE.WebGLState:",rt)}}function Mt(rt){Q.equals(rt)===!1&&(i.scissor(rt.x,rt.y,rt.z,rt.w),Q.copy(rt))}function qt(rt){st.equals(rt)===!1&&(i.viewport(rt.x,rt.y,rt.z,rt.w),st.copy(rt))}function Wt(rt,Vt){let Ht=c.get(Vt);Ht===void 0&&(Ht=new WeakMap,c.set(Vt,Ht));let $t=Ht.get(rt);$t===void 0&&($t=i.getUniformBlockIndex(Vt,rt.name),Ht.set(rt,$t))}function Bt(rt,Vt){let $t=c.get(Vt).get(rt);l.get(Vt)!==$t&&(i.uniformBlockBinding(Vt,$t,rt.__bindingPointIndex),l.set(Vt,$t))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,V={},f={},p=new WeakMap,h=[],g=null,v=!1,x=null,d=null,_=null,M=null,m=null,y=null,b=null,A=new ie(0,0,0),T=0,w=!1,S=null,C=null,P=null,E=null,R=null,Q.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:k,disable:lt,bindFramebuffer:mt,drawBuffers:wt,useProgram:Ft,setBlending:ct,setMaterial:bt,setFlipSided:It,setCullFace:yt,setLineWidth:Ut,setPolygonOffset:Dt,setScissorTest:Pt,activeTexture:Qt,bindTexture:re,unbindTexture:z,compressedTexImage2D:U,compressedTexImage3D:it,texImage2D:nt,texImage3D:at,updateUBOMapping:Wt,uniformBlockBinding:Bt,texStorage2D:pt,texStorage3D:At,texSubImage2D:q,texSubImage3D:ot,compressedTexSubImage2D:et,compressedTexSubImage3D:_t,scissor:Mt,viewport:qt,reset:Kt}}function D_(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,u=new WeakMap,f,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,U){return h?new OffscreenCanvas(z,U):Go("canvas")}function v(z,U,it){let q=1,ot=re(z);if((ot.width>it||ot.height>it)&&(q=it/Math.max(ot.width,ot.height)),q<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let et=Math.floor(q*ot.width),_t=Math.floor(q*ot.height);f===void 0&&(f=g(et,_t));let pt=U?g(et,_t):f;return pt.width=et,pt.height=_t,pt.getContext("2d").drawImage(z,0,0,et,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+et+"x"+_t+")."),pt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),z;return z}function x(z){return z.generateMipmaps}function d(z){i.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(z,U,it,q,ot=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let et=U;if(U===i.RED&&(it===i.FLOAT&&(et=i.R32F),it===i.HALF_FLOAT&&(et=i.R16F),it===i.UNSIGNED_BYTE&&(et=i.R8)),U===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(et=i.R8UI),it===i.UNSIGNED_SHORT&&(et=i.R16UI),it===i.UNSIGNED_INT&&(et=i.R32UI),it===i.BYTE&&(et=i.R8I),it===i.SHORT&&(et=i.R16I),it===i.INT&&(et=i.R32I)),U===i.RG&&(it===i.FLOAT&&(et=i.RG32F),it===i.HALF_FLOAT&&(et=i.RG16F),it===i.UNSIGNED_BYTE&&(et=i.RG8)),U===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(et=i.RG8UI),it===i.UNSIGNED_SHORT&&(et=i.RG16UI),it===i.UNSIGNED_INT&&(et=i.RG32UI),it===i.BYTE&&(et=i.RG8I),it===i.SHORT&&(et=i.RG16I),it===i.INT&&(et=i.RG32I)),U===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(et=i.RGB8UI),it===i.UNSIGNED_SHORT&&(et=i.RGB16UI),it===i.UNSIGNED_INT&&(et=i.RGB32UI),it===i.BYTE&&(et=i.RGB8I),it===i.SHORT&&(et=i.RGB16I),it===i.INT&&(et=i.RGB32I)),U===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),it===i.UNSIGNED_INT&&(et=i.RGBA32UI),it===i.BYTE&&(et=i.RGBA8I),it===i.SHORT&&(et=i.RGBA16I),it===i.INT&&(et=i.RGBA32I)),U===i.RGB&&(it===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),U===i.RGBA){let _t=ot?cl:ke.getTransfer(q);it===i.FLOAT&&(et=i.RGBA32F),it===i.HALF_FLOAT&&(et=i.RGBA16F),it===i.UNSIGNED_BYTE&&(et=_t===$e?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function m(z,U){let it;return z?U===null||U===xr||U===ia?it=i.DEPTH24_STENCIL8:U===er?it=i.DEPTH32F_STENCIL8:U===ea&&(it=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===xr||U===ia?it=i.DEPTH_COMPONENT24:U===er?it=i.DEPTH_COMPONENT32F:U===ea&&(it=i.DEPTH_COMPONENT16),it}function y(z,U){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==ai&&z.minFilter!==Be?Math.log2(Math.max(U.width,U.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?U.mipmaps.length:1}function b(z){let U=z.target;U.removeEventListener("dispose",b),T(U),U.isVideoTexture&&u.delete(U)}function A(z){let U=z.target;U.removeEventListener("dispose",A),S(U)}function T(z){let U=n.get(z);if(U.__webglInit===void 0)return;let it=z.source,q=p.get(it);if(q){let ot=q[U.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&w(z),Object.keys(q).length===0&&p.delete(it)}n.remove(z)}function w(z){let U=n.get(z);i.deleteTexture(U.__webglTexture);let it=z.source,q=p.get(it);delete q[U.__cacheKey],o.memory.textures--}function S(z){let U=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(U.__webglFramebuffer[q]))for(let ot=0;ot<U.__webglFramebuffer[q].length;ot++)i.deleteFramebuffer(U.__webglFramebuffer[q][ot]);else i.deleteFramebuffer(U.__webglFramebuffer[q]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[q])}else{if(Array.isArray(U.__webglFramebuffer))for(let q=0;q<U.__webglFramebuffer.length;q++)i.deleteFramebuffer(U.__webglFramebuffer[q]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let q=0;q<U.__webglColorRenderbuffer.length;q++)U.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[q]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let it=z.textures;for(let q=0,ot=it.length;q<ot;q++){let et=n.get(it[q]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(it[q])}n.remove(z)}let C=0;function P(){C=0}function E(){let z=C;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),C+=1,z}function R(z){let U=[];return U.push(z.wrapS),U.push(z.wrapT),U.push(z.wrapR||0),U.push(z.magFilter),U.push(z.minFilter),U.push(z.anisotropy),U.push(z.internalFormat),U.push(z.format),U.push(z.type),U.push(z.generateMipmaps),U.push(z.premultiplyAlpha),U.push(z.flipY),U.push(z.unpackAlignment),U.push(z.colorSpace),U.join()}function N(z,U){let it=n.get(z);if(z.isVideoTexture&&Pt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&it.__version!==z.version){let q=z.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(it,z,U);return}}else z.isExternalTexture&&(it.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+U)}function I(z,U){let it=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&it.__version!==z.version){X(it,z,U);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+U)}function O(z,U){let it=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&it.__version!==z.version){X(it,z,U);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+U)}function F(z,U){let it=n.get(z);if(z.version>0&&it.__version!==z.version){k(it,z,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+U)}let G={[tn]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[dr]:i.MIRRORED_REPEAT},V={[ai]:i.NEAREST,[$0]:i.NEAREST_MIPMAP_NEAREST,[Rl]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[Nf]:i.LINEAR_MIPMAP_NEAREST,[nn]:i.LINEAR_MIPMAP_LINEAR},H={[t1]:i.NEVER,[o1]:i.ALWAYS,[e1]:i.LESS,[cd]:i.LEQUAL,[n1]:i.EQUAL,[s1]:i.GEQUAL,[i1]:i.GREATER,[r1]:i.NOTEQUAL};function J(z,U){if(U.type===er&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===Be||U.magFilter===Nf||U.magFilter===Rl||U.magFilter===nn||U.minFilter===Be||U.minFilter===Nf||U.minFilter===Rl||U.minFilter===nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,G[U.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,G[U.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,G[U.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,V[U.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,V[U.minFilter]),U.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,H[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===ai||U.minFilter!==Rl&&U.minFilter!==nn||U.type===er&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,r.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function Q(z,U){let it=!1;z.__webglInit===void 0&&(z.__webglInit=!0,U.addEventListener("dispose",b));let q=U.source,ot=p.get(q);ot===void 0&&(ot={},p.set(q,ot));let et=R(U);if(et!==z.__cacheKey){ot[et]===void 0&&(ot[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),ot[et].usedTimes++;let _t=ot[z.__cacheKey];_t!==void 0&&(ot[z.__cacheKey].usedTimes--,_t.usedTimes===0&&w(U)),z.__cacheKey=et,z.__webglTexture=ot[et].texture}return it}function st(z,U,it){return Math.floor(Math.floor(z/it)/U)}function tt(z,U,it,q){let et=z.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,it,q,U.data);else{et.sort((at,Mt)=>at.start-Mt.start);let _t=0;for(let at=1;at<et.length;at++){let Mt=et[_t],qt=et[at],Wt=Mt.start+Mt.count,Bt=st(qt.start,U.width,4),Kt=st(Mt.start,U.width,4);qt.start<=Wt+1&&Bt===Kt&&st(qt.start+qt.count-1,U.width,4)===Bt?Mt.count=Math.max(Mt.count,qt.start+qt.count-Mt.start):(++_t,et[_t]=qt)}et.length=_t+1;let pt=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let at=0,Mt=et.length;at<Mt;at++){let qt=et[at],Wt=Math.floor(qt.start/4),Bt=Math.ceil(qt.count/4),Kt=Wt%U.width,rt=Math.floor(Wt/U.width),Vt=Bt,Ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(i.TEXTURE_2D,0,Kt,rt,Vt,Ht,it,q,U.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function X(z,U,it){let q=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(q=i.TEXTURE_3D);let ot=Q(z,U),et=U.source;e.bindTexture(q,z.__webglTexture,i.TEXTURE0+it);let _t=n.get(et);if(et.version!==_t.__version||ot===!0){e.activeTexture(i.TEXTURE0+it);let pt=ke.getPrimaries(ke.workingColorSpace),At=U.colorSpace===nr?null:ke.getPrimaries(U.colorSpace),nt=U.colorSpace===nr||pt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let at=v(U.image,!1,r.maxTextureSize);at=Qt(U,at);let Mt=s.convert(U.format,U.colorSpace),qt=s.convert(U.type),Wt=M(U.internalFormat,Mt,qt,U.colorSpace,U.isVideoTexture);J(q,U);let Bt,Kt=U.mipmaps,rt=U.isVideoTexture!==!0,Vt=_t.__version===void 0||ot===!0,Ht=et.dataReady,$t=y(U,at);if(U.isDepthTexture)Wt=m(U.format===ra,U.type),Vt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,Wt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Wt,at.width,at.height,0,Mt,qt,null));else if(U.isDataTexture)if(Kt.length>0){rt&&Vt&&e.texStorage2D(i.TEXTURE_2D,$t,Wt,Kt[0].width,Kt[0].height);for(let zt=0,Lt=Kt.length;zt<Lt;zt++)Bt=Kt[zt],rt?Ht&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Bt.width,Bt.height,Mt,qt,Bt.data):e.texImage2D(i.TEXTURE_2D,zt,Wt,Bt.width,Bt.height,0,Mt,qt,Bt.data);U.generateMipmaps=!1}else rt?(Vt&&e.texStorage2D(i.TEXTURE_2D,$t,Wt,at.width,at.height),Ht&&tt(U,at,Mt,qt)):e.texImage2D(i.TEXTURE_2D,0,Wt,at.width,at.height,0,Mt,qt,at.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){rt&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,Wt,Kt[0].width,Kt[0].height,at.depth);for(let zt=0,Lt=Kt.length;zt<Lt;zt++)if(Bt=Kt[zt],U.format!==ei)if(Mt!==null)if(rt){if(Ht)if(U.layerUpdates.size>0){let se=xd(Bt.width,Bt.height,U.format,U.type);for(let de of U.layerUpdates){let qe=Bt.data.subarray(de*se/Bt.data.BYTES_PER_ELEMENT,(de+1)*se/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,de,Bt.width,Bt.height,1,Mt,qe)}U.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Bt.width,Bt.height,at.depth,Mt,Bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,zt,Wt,Bt.width,Bt.height,at.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Bt.width,Bt.height,at.depth,Mt,qt,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,zt,Wt,Bt.width,Bt.height,at.depth,0,Mt,qt,Bt.data)}else{rt&&Vt&&e.texStorage2D(i.TEXTURE_2D,$t,Wt,Kt[0].width,Kt[0].height);for(let zt=0,Lt=Kt.length;zt<Lt;zt++)Bt=Kt[zt],U.format!==ei?Mt!==null?rt?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,zt,0,0,Bt.width,Bt.height,Mt,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,zt,Wt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Ht&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Bt.width,Bt.height,Mt,qt,Bt.data):e.texImage2D(i.TEXTURE_2D,zt,Wt,Bt.width,Bt.height,0,Mt,qt,Bt.data)}else if(U.isDataArrayTexture)if(rt){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,Wt,at.width,at.height,at.depth),Ht)if(U.layerUpdates.size>0){let zt=xd(at.width,at.height,U.format,U.type);for(let Lt of U.layerUpdates){let se=at.data.subarray(Lt*zt/at.data.BYTES_PER_ELEMENT,(Lt+1)*zt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,at.width,at.height,1,Mt,qt,se)}U.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,qt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,at.width,at.height,at.depth,0,Mt,qt,at.data);else if(U.isData3DTexture)rt?(Vt&&e.texStorage3D(i.TEXTURE_3D,$t,Wt,at.width,at.height,at.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,qt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,at.width,at.height,at.depth,0,Mt,qt,at.data);else if(U.isFramebufferTexture){if(Vt)if(rt)e.texStorage2D(i.TEXTURE_2D,$t,Wt,at.width,at.height);else{let zt=at.width,Lt=at.height;for(let se=0;se<$t;se++)e.texImage2D(i.TEXTURE_2D,se,Wt,zt,Lt,0,Mt,qt,null),zt>>=1,Lt>>=1}}else if(Kt.length>0){if(rt&&Vt){let zt=re(Kt[0]);e.texStorage2D(i.TEXTURE_2D,$t,Wt,zt.width,zt.height)}for(let zt=0,Lt=Kt.length;zt<Lt;zt++)Bt=Kt[zt],rt?Ht&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Mt,qt,Bt):e.texImage2D(i.TEXTURE_2D,zt,Wt,Mt,qt,Bt);U.generateMipmaps=!1}else if(rt){if(Vt){let zt=re(at);e.texStorage2D(i.TEXTURE_2D,$t,Wt,zt.width,zt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,qt,at)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Mt,qt,at);x(U)&&d(q),_t.__version=et.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function k(z,U,it){if(U.image.length!==6)return;let q=Q(z,U),ot=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+it);let et=n.get(ot);if(ot.version!==et.__version||q===!0){e.activeTexture(i.TEXTURE0+it);let _t=ke.getPrimaries(ke.workingColorSpace),pt=U.colorSpace===nr?null:ke.getPrimaries(U.colorSpace),At=U.colorSpace===nr||_t===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let nt=U.isCompressedTexture||U.image[0].isCompressedTexture,at=U.image[0]&&U.image[0].isDataTexture,Mt=[];for(let Lt=0;Lt<6;Lt++)!nt&&!at?Mt[Lt]=v(U.image[Lt],!0,r.maxCubemapSize):Mt[Lt]=at?U.image[Lt].image:U.image[Lt],Mt[Lt]=Qt(U,Mt[Lt]);let qt=Mt[0],Wt=s.convert(U.format,U.colorSpace),Bt=s.convert(U.type),Kt=M(U.internalFormat,Wt,Bt,U.colorSpace),rt=U.isVideoTexture!==!0,Vt=et.__version===void 0||q===!0,Ht=ot.dataReady,$t=y(U,qt);J(i.TEXTURE_CUBE_MAP,U);let zt;if(nt){rt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Kt,qt.width,qt.height);for(let Lt=0;Lt<6;Lt++){zt=Mt[Lt].mipmaps;for(let se=0;se<zt.length;se++){let de=zt[se];U.format!==ei?Wt!==null?rt?Ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se,0,0,de.width,de.height,Wt,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se,Kt,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se,0,0,de.width,de.height,Wt,Bt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se,Kt,de.width,de.height,0,Wt,Bt,de.data)}}}else{if(zt=U.mipmaps,rt&&Vt){zt.length>0&&$t++;let Lt=re(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Kt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(at){rt?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Mt[Lt].width,Mt[Lt].height,Wt,Bt,Mt[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Kt,Mt[Lt].width,Mt[Lt].height,0,Wt,Bt,Mt[Lt].data);for(let se=0;se<zt.length;se++){let qe=zt[se].image[Lt].image;rt?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se+1,0,0,qe.width,qe.height,Wt,Bt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se+1,Kt,qe.width,qe.height,0,Wt,Bt,qe.data)}}else{rt?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Wt,Bt,Mt[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Kt,Wt,Bt,Mt[Lt]);for(let se=0;se<zt.length;se++){let de=zt[se];rt?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se+1,0,0,Wt,Bt,de.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se+1,Kt,Wt,Bt,de.image[Lt])}}}x(U)&&d(i.TEXTURE_CUBE_MAP),et.__version=ot.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function lt(z,U,it,q,ot,et){let _t=s.convert(it.format,it.colorSpace),pt=s.convert(it.type),At=M(it.internalFormat,_t,pt,it.colorSpace),nt=n.get(U),at=n.get(it);if(at.__renderTarget=U,!nt.__hasExternalTextures){let Mt=Math.max(1,U.width>>et),qt=Math.max(1,U.height>>et);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,et,At,Mt,qt,U.depth,0,_t,pt,null):e.texImage2D(ot,et,At,Mt,qt,0,_t,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),Dt(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ot,at.__webglTexture,0,Ut(U)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ot,at.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(z,U,it){if(i.bindRenderbuffer(i.RENDERBUFFER,z),U.depthBuffer){let q=U.depthTexture,ot=q&&q.isDepthTexture?q.type:null,et=m(U.stencilBuffer,ot),_t=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Ut(U);Dt(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,et,U.width,U.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,et,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,et,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,z)}else{let q=U.textures;for(let ot=0;ot<q.length;ot++){let et=q[ot],_t=s.convert(et.format,et.colorSpace),pt=s.convert(et.type),At=M(et.internalFormat,_t,pt,et.colorSpace),nt=Ut(U);it&&Dt(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,At,U.width,U.height):Dt(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,At,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,At,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(z,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(U.depthTexture);q.__renderTarget=U,(!q.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),N(U.depthTexture,0);let ot=q.__webglTexture,et=Ut(U);if(U.depthTexture.format===ko)Dt(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(U.depthTexture.format===ra)Dt(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Ft(z){let U=n.get(z),it=z.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==z.depthTexture){let q=z.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),q){let ot=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,q.removeEventListener("dispose",ot)};q.addEventListener("dispose",ot),U.__depthDisposeCallback=ot}U.__boundDepthTexture=q}if(z.depthTexture&&!U.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");let q=z.texture.mipmaps;q&&q.length>0?wt(U.__webglFramebuffer[0],z):wt(U.__webglFramebuffer,z)}else if(it){U.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[q]),U.__webglDepthbuffer[q]===void 0)U.__webglDepthbuffer[q]=i.createRenderbuffer(),mt(U.__webglDepthbuffer[q],z,!1);else{let ot=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=U.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,et)}}else{let q=z.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),mt(U.__webglDepthbuffer,z,!1);else{let ot=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(z,U,it){let q=n.get(z);U!==void 0&&lt(q.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Ft(z)}function L(z){let U=z.texture,it=n.get(z),q=n.get(U);z.addEventListener("dispose",A);let ot=z.textures,et=z.isWebGLCubeRenderTarget===!0,_t=ot.length>1;if(_t||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=U.version,o.memory.textures++),et){it.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(U.mipmaps&&U.mipmaps.length>0){it.__webglFramebuffer[pt]=[];for(let At=0;At<U.mipmaps.length;At++)it.__webglFramebuffer[pt][At]=i.createFramebuffer()}else it.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){it.__webglFramebuffer=[];for(let pt=0;pt<U.mipmaps.length;pt++)it.__webglFramebuffer[pt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(_t)for(let pt=0,At=ot.length;pt<At;pt++){let nt=n.get(ot[pt]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Dt(z)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let pt=0;pt<ot.length;pt++){let At=ot[pt];it.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[pt]);let nt=s.convert(At.format,At.colorSpace),at=s.convert(At.type),Mt=M(At.internalFormat,nt,at,At.colorSpace,z.isXRRenderTarget===!0),qt=Ut(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Mt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,it.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(it.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),J(i.TEXTURE_CUBE_MAP,U);for(let pt=0;pt<6;pt++)if(U.mipmaps&&U.mipmaps.length>0)for(let At=0;At<U.mipmaps.length;At++)lt(it.__webglFramebuffer[pt][At],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At);else lt(it.__webglFramebuffer[pt],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);x(U)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let pt=0,At=ot.length;pt<At;pt++){let nt=ot[pt],at=n.get(nt),Mt=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Mt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,at.__webglTexture),J(Mt,nt),lt(it.__webglFramebuffer,z,nt,i.COLOR_ATTACHMENT0+pt,Mt,0),x(nt)&&d(Mt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,q.__webglTexture),J(pt,U),U.mipmaps&&U.mipmaps.length>0)for(let At=0;At<U.mipmaps.length;At++)lt(it.__webglFramebuffer[At],z,U,i.COLOR_ATTACHMENT0,pt,At);else lt(it.__webglFramebuffer,z,U,i.COLOR_ATTACHMENT0,pt,0);x(U)&&d(pt),e.unbindTexture()}z.depthBuffer&&Ft(z)}function ct(z){let U=z.textures;for(let it=0,q=U.length;it<q;it++){let ot=U[it];if(x(ot)){let et=_(z),_t=n.get(ot).__webglTexture;e.bindTexture(et,_t),d(et),e.unbindTexture()}}}let bt=[],It=[];function yt(z){if(z.samples>0){if(Dt(z)===!1){let U=z.textures,it=z.width,q=z.height,ot=i.COLOR_BUFFER_BIT,et=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(z),pt=U.length>1;if(pt)for(let nt=0;nt<U.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let At=z.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let nt=0;nt<U.length;nt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[nt]);let at=n.get(U[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,it,q,0,0,it,q,ot,i.NEAREST),l===!0&&(bt.length=0,It.length=0,bt.push(i.COLOR_ATTACHMENT0+nt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(bt.push(et),It.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,It)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let nt=0;nt<U.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[nt]);let at=n.get(U[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let U=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Ut(z){return Math.min(r.maxSamples,z.samples)}function Dt(z){let U=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Pt(z){let U=o.render.frame;u.get(z)!==U&&(u.set(z,U),z.update())}function Qt(z,U){let it=z.colorSpace,q=z.format,ot=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||it!==Vs&&it!==nr&&(ke.getTransfer(it)===$e?(q!==ei||ot!==tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),U}function re(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=P,this.setTexture2D=N,this.setTexture2DArray=I,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=ut,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Dt}function L_(i,t){function e(n,r=nr){let s,o=ke.getTransfer(r);if(n===tr)return i.UNSIGNED_BYTE;if(n===zf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Of)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===id)return i.BYTE;if(n===rd)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Bf)return i.INT;if(n===xr)return i.UNSIGNED_INT;if(n===er)return i.FLOAT;if(n===na)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===ld)return i.RGB;if(n===ei)return i.RGBA;if(n===ko)return i.DEPTH_COMPONENT;if(n===ra)return i.DEPTH_STENCIL;if(n===Ni)return i.RED;if(n===kf)return i.RED_INTEGER;if(n===Il)return i.RG;if(n===Vf)return i.RG_INTEGER;if(n===Gf)return i.RGBA_INTEGER;if(n===Pl||n===Dl||n===Ll||n===Ul)if(o===$e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ll)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hf||n===Wf||n===Xf||n===qf)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Hf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yf||n===Zf||n===Jf)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Yf||n===Zf)return o===$e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Jf)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$f||n===Kf||n===jf||n===Qf||n===tu||n===eu||n===nu||n===iu||n===ru||n===su||n===ou||n===au||n===lu||n===cu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$f)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kf)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jf)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qf)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tu)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eu)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nu)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===iu)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ru)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===su)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ou)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===au)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lu)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cu)return o===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fu||n===uu||n===hu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===fu)return o===$e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===du||n===pu||n===mu||n===gu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===du)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ia?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,Id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _l(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:U_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends Nr{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,h=null,g=null,v=typeof XRWebGLBinding<"u",x=new Id,d={},_=e.getContextAttributes(),M=null,m=null,y=[],b=[],A=new Xt,T=null,w=new zn;w.viewport=new Fe;let S=new zn;S.viewport=new Fe;let C=[w,S],P=new Af,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let k=y[X];return k===void 0&&(k=new qo,y[X]=k),k.getTargetRaySpace()},this.getControllerGrip=function(X){let k=y[X];return k===void 0&&(k=new qo,y[X]=k),k.getGripSpace()},this.getHand=function(X){let k=y[X];return k===void 0&&(k=new qo,y[X]=k),k.getHandSpace()};function N(X){let k=b.indexOf(X.inputSource);if(k===-1)return;let lt=y[k];lt!==void 0&&(lt.update(X.inputSource,X.frame,c||o),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",O);for(let X=0;X<y.length;X++){let k=b[X];k!==null&&(b[X]=null,y[X].disconnect(k))}E=null,R=null,x.reset();for(let X in d)delete d[X];t.setRenderTarget(M),h=null,p=null,f=null,r=null,m=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",I),r.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,mt=null,wt=null;_.depth&&(wt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=_.stencil?ra:ko,mt=_.stencil?ia:xr);let Ft={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Ft),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),m=new Li(p.textureWidth,p.textureHeight,{format:ei,type:tr,depthTexture:new Hs(p.textureWidth,p.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,lt),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),m=new Li(h.framebufferWidth,h.framebufferHeight,{format:ei,type:tr,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),tt.setContext(r),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(X){for(let k=0;k<X.removed.length;k++){let lt=X.removed[k],mt=b.indexOf(lt);mt>=0&&(b[mt]=null,y[mt].disconnect(lt))}for(let k=0;k<X.added.length;k++){let lt=X.added[k],mt=b.indexOf(lt);if(mt===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=b.length){b.push(lt),mt=Ft;break}else if(b[Ft]===null){b[Ft]=lt,mt=Ft;break}if(mt===-1)break}let wt=y[mt];wt&&wt.connect(lt)}}let F=new W,G=new W;function V(X,k,lt){F.setFromMatrixPosition(k.matrixWorld),G.setFromMatrixPosition(lt.matrixWorld);let mt=F.distanceTo(G),wt=k.projectionMatrix.elements,Ft=lt.projectionMatrix.elements,ut=wt[14]/(wt[10]-1),L=wt[14]/(wt[10]+1),ct=(wt[9]+1)/wt[5],bt=(wt[9]-1)/wt[5],It=(wt[8]-1)/wt[0],yt=(Ft[8]+1)/Ft[0],Ut=ut*It,Dt=ut*yt,Pt=mt/(-It+yt),Qt=Pt*-It;if(k.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Qt),X.translateZ(Pt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),wt[10]===-1)X.projectionMatrix.copy(k.projectionMatrix),X.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let re=ut+Pt,z=L+Pt,U=Ut-Qt,it=Dt+(mt-Qt),q=ct*L/z*re,ot=bt*L/z*re;X.projectionMatrix.makePerspective(U,it,q,ot,re,z),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function H(X,k){k===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(k.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let k=X.near,lt=X.far;x.texture!==null&&(x.depthNear>0&&(k=x.depthNear),x.depthFar>0&&(lt=x.depthFar)),P.near=S.near=w.near=k,P.far=S.far=w.far=lt,(E!==P.near||R!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,R=P.far),P.layers.mask=X.layers.mask|6,w.layers.mask=P.layers.mask&3,S.layers.mask=P.layers.mask&5;let mt=X.parent,wt=P.cameras;H(P,mt);for(let Ft=0;Ft<wt.length;Ft++)H(wt[Ft],mt);wt.length===2?V(P,w,S):P.projectionMatrix.copy(w.projectionMatrix),J(X,P,mt)};function J(X,k,lt){lt===null?X.matrix.copy(k.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(k.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(k.projectionMatrix),X.projectionMatrixInverse.copy(k.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Vo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(X){return d[X]};let Q=null;function st(X,k){if(u=k.getViewerPose(c||o),g=k,u!==null){let lt=u.views;h!==null&&(t.setRenderTargetFramebuffer(m,h.framebuffer),t.setRenderTarget(m));let mt=!1;lt.length!==P.cameras.length&&(P.cameras.length=0,mt=!0);for(let L=0;L<lt.length;L++){let ct=lt[L],bt=null;if(h!==null)bt=h.getViewport(ct);else{let yt=f.getViewSubImage(p,ct);bt=yt.viewport,L===0&&(t.setRenderTargetTextures(m,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(m))}let It=C[L];It===void 0&&(It=new zn,It.layers.enable(L),It.viewport=new Fe,C[L]=It),It.matrix.fromArray(ct.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(ct.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(bt.x,bt.y,bt.width,bt.height),L===0&&(P.matrix.copy(It.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),mt===!0&&P.cameras.push(It)}let wt=r.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let L=f.getDepthInformation(lt[0]);L&&L.isValid&&L.texture&&x.init(L,r.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let L=0;L<lt.length;L++){let ct=lt[L].camera;if(ct){let bt=d[ct];bt||(bt=new _l,d[ct]=bt);let It=f.getCameraImage(ct);bt.sourceTexture=It}}}}for(let lt=0;lt<y.length;lt++){let mt=b[lt],wt=y[lt];mt!==null&&wt!==void 0&&wt.update(mt,k,c||o)}Q&&Q(X,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let tt=new N1;tt.setAnimationLoop(st),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}},Qs=new Ln,N_=new we;function B_(i,t){function e(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,dd(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function r(x,d,_,M,m){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(x,d):d.isMeshToonMaterial?(s(x,d),f(x,d)):d.isMeshPhongMaterial?(s(x,d),u(x,d)):d.isMeshStandardMaterial?(s(x,d),p(x,d),d.isMeshPhysicalMaterial&&h(x,d,m)):d.isMeshMatcapMaterial?(s(x,d),g(x,d)):d.isMeshDepthMaterial?s(x,d):d.isMeshDistanceMaterial?(s(x,d),v(x,d)):d.isMeshNormalMaterial?s(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&a(x,d)):d.isPointsMaterial?l(x,d,_,M):d.isSpriteMaterial?c(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,e(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===An&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,e(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===An&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,e(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,e(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let _=t.get(d),M=_.envMap,m=_.envMapRotation;M&&(x.envMap.value=M,Qs.copy(m),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),x.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(Qs)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform))}function a(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function l(x,d,_,M){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*_,x.scale.value=M*.5,d.map&&(x.map.value=d.map,e(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function c(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function f(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function p(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function h(x,d,_){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===An&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,d){d.matcap&&(x.matcap.value=d.matcap)}function v(x,d){let _=t.get(d).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function z_(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let m=M.program;n.uniformBlockBinding(_,m)}function c(_,M){let m=r[_.id];m===void 0&&(g(_),m=u(_),r[_.id]=m,_.addEventListener("dispose",x));let y=M.program;n.updateUBOMapping(_,y);let b=t.render.frame;s[_.id]!==b&&(p(_),s[_.id]=b)}function u(_){let M=f();_.__bindingPointIndex=M;let m=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,m),m}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let M=r[_.id],m=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,A=m.length;b<A;b++){let T=Array.isArray(m[b])?m[b]:[m[b]];for(let w=0,S=T.length;w<S;w++){let C=T[w];if(h(C,b,w,y)===!0){let P=C.__offset,E=Array.isArray(C.value)?C.value:[C.value],R=0;for(let N=0;N<E.length;N++){let I=E[N],O=v(I);typeof I=="number"||typeof I=="boolean"?(C.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,P+R,C.__data)):I.isMatrix3?(C.__data[0]=I.elements[0],C.__data[1]=I.elements[1],C.__data[2]=I.elements[2],C.__data[3]=0,C.__data[4]=I.elements[3],C.__data[5]=I.elements[4],C.__data[6]=I.elements[5],C.__data[7]=0,C.__data[8]=I.elements[6],C.__data[9]=I.elements[7],C.__data[10]=I.elements[8],C.__data[11]=0):(I.toArray(C.__data,R),R+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,m,y){let b=_.value,A=M+"_"+m;if(y[A]===void 0)return typeof b=="number"||typeof b=="boolean"?y[A]=b:y[A]=b.clone(),!0;{let T=y[A];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return y[A]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(_){let M=_.uniforms,m=0,y=16;for(let A=0,T=M.length;A<T;A++){let w=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,C=w.length;S<C;S++){let P=w[S],E=Array.isArray(P.value)?P.value:[P.value];for(let R=0,N=E.length;R<N;R++){let I=E[R],O=v(I),F=m%y,G=F%O.boundary,V=F+G;m+=G,V!==0&&y-V<O.storage&&(m+=y-V),P.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=m,m+=O.storage}}}let b=m%y;return b>0&&(m+=y-b),_.__size=m,_.__cache={},this}function v(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function x(_){let M=_.target;M.removeEventListener("dispose",x);let m=o.indexOf(M.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var Nl=class{constructor(t={}){let{canvas:e=a1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),v=new Int32Array(4),x=null,d=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,y=!1;this._outputColorSpace=Ye;let b=0,A=0,T=null,w=-1,S=null,C=new Fe,P=new Fe,E=null,R=new ie(0),N=0,I=e.width,O=e.height,F=1,G=null,V=null,H=new Fe(0,0,I,O),J=new Fe(0,0,I,O),Q=!1,st=new $o,tt=!1,X=!1,k=new we,lt=new W,mt=new Fe,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function ut(){return T===null?F:1}let L=n;function ct(D,$){return e.getContext(D,$)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",zt,!1),L===null){let $="webgl2";if(L=ct($,D),L===null)throw ct($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let bt,It,yt,Ut,Dt,Pt,Qt,re,z,U,it,q,ot,et,_t,pt,At,nt,at,Mt,qt,Wt,Bt,Kt;function rt(){bt=new ny(L),bt.init(),Wt=new L_(L,bt),It=new J3(L,bt,t,Wt),yt=new P_(L,bt),It.reversedDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),Ut=new sy(L),Dt=new v_,Pt=new D_(L,bt,yt,Dt,It,Wt,Ut),Qt=new K3(m),re=new ey(m),z=new ux(L),Bt=new Y3(L,z),U=new iy(L,z,Ut,Bt),it=new ay(L,U,z,Ut),at=new oy(L,It,Pt),pt=new $3(Dt),q=new x_(m,Qt,re,bt,It,Bt,pt),ot=new B_(m,Dt),et=new __,_t=new A_(bt),nt=new q3(m,Qt,re,yt,it,h,l),At=new R_(m,it,It),Kt=new z_(L,Ut,It,yt),Mt=new Z3(L,bt,Ut),qt=new ry(L,bt,Ut),Ut.programs=q.programs,m.capabilities=It,m.extensions=bt,m.properties=Dt,m.renderLists=et,m.shadowMap=At,m.state=yt,m.info=Ut}rt();let Vt=new Pd(m,L);this.xr=Vt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let D=bt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=bt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(I,O,!1))},this.getSize=function(D){return D.set(I,O)},this.setSize=function(D,$,Y=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,O=$,e.width=Math.floor(D*F),e.height=Math.floor($*F),Y===!0&&(e.style.width=D+"px",e.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(I*F,O*F).floor()},this.setDrawingBufferSize=function(D,$,Y){I=D,O=$,F=Y,e.width=Math.floor(D*Y),e.height=Math.floor($*Y),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(C)},this.getViewport=function(D){return D.copy(H)},this.setViewport=function(D,$,Y,Z){D.isVector4?H.set(D.x,D.y,D.z,D.w):H.set(D,$,Y,Z),yt.viewport(C.copy(H).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy(J)},this.setScissor=function(D,$,Y,Z){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,$,Y,Z),yt.scissor(P.copy(J).multiplyScalar(F).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(D){yt.setScissorTest(Q=D)},this.setOpaqueSort=function(D){G=D},this.setTransparentSort=function(D){V=D},this.getClearColor=function(D){return D.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,Y=!0){let Z=0;if(D){let j=!1;if(T!==null){let gt=T.texture.format;j=gt===Gf||gt===Vf||gt===kf}if(j){let gt=T.texture.type,Tt=gt===tr||gt===xr||gt===ea||gt===ia||gt===zf||gt===Of,Ot=nt.getClearColor(),kt=nt.getClearAlpha(),Yt=Ot.r,te=Ot.g,Zt=Ot.b;Tt?(g[0]=Yt,g[1]=te,g[2]=Zt,g[3]=kt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Yt,v[1]=te,v[2]=Zt,v[3]=kt,L.clearBufferiv(L.COLOR,0,v))}else Z|=L.COLOR_BUFFER_BIT}$&&(Z|=L.DEPTH_BUFFER_BIT),Y&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),nt.dispose(),et.dispose(),_t.dispose(),Dt.dispose(),Qt.dispose(),re.dispose(),it.dispose(),Bt.dispose(),Kt.dispose(),q.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",Ai),Vt.removeEventListener("sessionend",fc),ur.stop()};function Ht(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function $t(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let D=Ut.autoReset,$=At.enabled,Y=At.autoUpdate,Z=At.needsUpdate,j=At.type;rt(),Ut.autoReset=D,At.enabled=$,At.autoUpdate=Y,At.needsUpdate=Z,At.type=j}function zt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Lt(D){let $=D.target;$.removeEventListener("dispose",Lt),se($)}function se(D){de(D),Dt.remove(D)}function de(D){let $=Dt.get(D).programs;$!==void 0&&($.forEach(function(Y){q.releaseProgram(Y)}),D.isShaderMaterial&&q.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,Y,Z,j,gt){$===null&&($=wt);let Tt=j.isMesh&&j.matrixWorld.determinant()<0,Ot=xt(D,$,Y,Z,j);yt.setMaterial(Z,Tt);let kt=Y.index,Yt=1;if(Z.wireframe===!0){if(kt=U.getWireframeAttribute(Y),kt===void 0)return;Yt=2}let te=Y.drawRange,Zt=Y.attributes.position,ae=te.start*Yt,pe=(te.start+te.count)*Yt;gt!==null&&(ae=Math.max(ae,gt.start*Yt),pe=Math.min(pe,(gt.start+gt.count)*Yt)),kt!==null?(ae=Math.max(ae,0),pe=Math.min(pe,kt.count)):Zt!=null&&(ae=Math.max(ae,0),pe=Math.min(pe,Zt.count));let _e=pe-ae;if(_e<0||_e===1/0)return;Bt.setup(j,Z,Ot,Y,kt);let Ae,Ne=Mt;if(kt!==null&&(Ae=z.get(kt),Ne=qt,Ne.setIndex(Ae)),j.isMesh)Z.wireframe===!0?(yt.setLineWidth(Z.wireframeLinewidth*ut()),Ne.setMode(L.LINES)):Ne.setMode(L.TRIANGLES);else if(j.isLine){let ce=Z.linewidth;ce===void 0&&(ce=1),yt.setLineWidth(ce*ut()),j.isLineSegments?Ne.setMode(L.LINES):j.isLineLoop?Ne.setMode(L.LINE_LOOP):Ne.setMode(L.LINE_STRIP)}else j.isPoints?Ne.setMode(L.POINTS):j.isSprite&&Ne.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ce=j._multiDrawStarts,Qe=j._multiDrawCounts,Ue=j._multiDrawCount,Pn=kt?z.get(kt).bytesPerElement:1,Xi=Dt.get(Z).currentProgram.getUniforms();for(let Tn=0;Tn<Ue;Tn++)Xi.setValue(L,"_gl_DrawID",Tn),Ne.render(ce[Tn]/Pn,Qe[Tn])}else if(j.isInstancedMesh)Ne.renderInstances(ae,_e,j.count);else if(Y.isInstancedBufferGeometry){let ce=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Qe=Math.min(Y.instanceCount,ce);Ne.renderInstances(ae,_e,Qe)}else Ne.render(ae,_e)};function qe(D,$,Y){D.transparent===!0&&D.side===Me&&D.forceSinglePass===!1?(D.side=An,D.needsUpdate=!0,K(D,$,Y),D.side=Qi,D.needsUpdate=!0,K(D,$,Y),D.side=Me):K(D,$,Y)}this.compile=function(D,$,Y=null){Y===null&&(Y=D),d=_t.get(Y),d.init($),M.push(d),Y.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),D!==Y&&D.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();let Z=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let gt=j.material;if(gt)if(Array.isArray(gt))for(let Tt=0;Tt<gt.length;Tt++){let Ot=gt[Tt];qe(Ot,Y,j),Z.add(Ot)}else qe(gt,Y,j),Z.add(gt)}),d=M.pop(),Z},this.compileAsync=function(D,$,Y=null){let Z=this.compile(D,$,Y);return new Promise(j=>{function gt(){if(Z.forEach(function(Tt){Dt.get(Tt).currentProgram.isReady()&&Z.delete(Tt)}),Z.size===0){j(D);return}setTimeout(gt,10)}bt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let He=null;function Wi(D){He&&He(D)}function Ai(){ur.stop()}function fc(){ur.start()}let ur=new N1;ur.setAnimationLoop(Wi),typeof self<"u"&&ur.setContext(self),this.setAnimationLoop=function(D){He=D,Vt.setAnimationLoop(D),D===null?ur.stop():ur.start()},Vt.addEventListener("sessionstart",Ai),Vt.addEventListener("sessionend",fc),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera($),$=Vt.getCamera()),D.isScene===!0&&D.onBeforeRender(m,D,$,T),d=_t.get(D,M.length),d.init($),M.push(d),k.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),st.setFromProjectionMatrix(k,ji,$.reversedDepth),X=this.localClippingEnabled,tt=pt.init(this.clippingPlanes,X),x=et.get(D,_.length),x.init(),_.push(x),Vt.enabled===!0&&Vt.isPresenting===!0){let gt=m.xr.getDepthSensingMesh();gt!==null&&Va(gt,$,-1/0,m.sortObjects)}Va(D,$,0,m.sortObjects),x.finish(),m.sortObjects===!0&&x.sort(G,V),Ft=Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1,Ft&&nt.addToRenderList(x,D),this.info.render.frame++,tt===!0&&pt.beginShadows();let Y=d.state.shadowsArray;At.render(Y,D,$),tt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=x.opaque,j=x.transmissive;if(d.setupLights(),$.isArrayCamera){let gt=$.cameras;if(j.length>0)for(let Tt=0,Ot=gt.length;Tt<Ot;Tt++){let kt=gt[Tt];hc(Z,j,D,kt)}Ft&&nt.render(D);for(let Tt=0,Ot=gt.length;Tt<Ot;Tt++){let kt=gt[Tt];uc(x,D,kt,kt.viewport)}}else j.length>0&&hc(Z,j,D,$),Ft&&nt.render(D),uc(x,D,$);T!==null&&A===0&&(Pt.updateMultisampleRenderTarget(T),Pt.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(m,D,$),Bt.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],tt===!0&&pt.setGlobalState(m.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function Va(D,$,Y,Z){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)Y=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)d.pushLight(D),D.castShadow&&d.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||st.intersectsSprite(D)){Z&&mt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(k);let Tt=it.update(D),Ot=D.material;Ot.visible&&x.push(D,Tt,Ot,Y,mt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||st.intersectsObject(D))){let Tt=it.update(D),Ot=D.material;if(Z&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),mt.copy(D.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),mt.copy(Tt.boundingSphere.center)),mt.applyMatrix4(D.matrixWorld).applyMatrix4(k)),Array.isArray(Ot)){let kt=Tt.groups;for(let Yt=0,te=kt.length;Yt<te;Yt++){let Zt=kt[Yt],ae=Ot[Zt.materialIndex];ae&&ae.visible&&x.push(D,Tt,ae,Y,mt.z,Zt)}}else Ot.visible&&x.push(D,Tt,Ot,Y,mt.z,null)}}let gt=D.children;for(let Tt=0,Ot=gt.length;Tt<Ot;Tt++)Va(gt[Tt],$,Y,Z)}function uc(D,$,Y,Z){let j=D.opaque,gt=D.transmissive,Tt=D.transparent;d.setupLightsView(Y),tt===!0&&pt.setGlobalState(m.clippingPlanes,Y),Z&&yt.viewport(C.copy(Z)),j.length>0&&B(j,$,Y),gt.length>0&&B(gt,$,Y),Tt.length>0&&B(Tt,$,Y),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function hc(D,$,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new Li(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?na:tr,minFilter:nn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let gt=d.state.transmissionRenderTarget[Z.id],Tt=Z.viewport||C;gt.setSize(Tt.z*m.transmissionResolutionScale,Tt.w*m.transmissionResolutionScale);let Ot=m.getRenderTarget(),kt=m.getActiveCubeFace(),Yt=m.getActiveMipmapLevel();m.setRenderTarget(gt),m.getClearColor(R),N=m.getClearAlpha(),N<1&&m.setClearColor(16777215,.5),m.clear(),Ft&&nt.render(Y);let te=m.toneMapping;m.toneMapping=kr;let Zt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),tt===!0&&pt.setGlobalState(m.clippingPlanes,Z),B(D,Y,Z),Pt.updateMultisampleRenderTarget(gt),Pt.updateRenderTargetMipmap(gt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let pe=0,_e=$.length;pe<_e;pe++){let Ae=$[pe],Ne=Ae.object,ce=Ae.geometry,Qe=Ae.material,Ue=Ae.group;if(Qe.side===Me&&Ne.layers.test(Z.layers)){let Pn=Qe.side;Qe.side=An,Qe.needsUpdate=!0,ft(Ne,Y,Z,ce,Qe,Ue),Qe.side=Pn,Qe.needsUpdate=!0,ae=!0}}ae===!0&&(Pt.updateMultisampleRenderTarget(gt),Pt.updateRenderTargetMipmap(gt))}m.setRenderTarget(Ot,kt,Yt),m.setClearColor(R,N),Zt!==void 0&&(Z.viewport=Zt),m.toneMapping=te}function B(D,$,Y){let Z=$.isScene===!0?$.overrideMaterial:null;for(let j=0,gt=D.length;j<gt;j++){let Tt=D[j],Ot=Tt.object,kt=Tt.geometry,Yt=Tt.group,te=Tt.material;te.allowOverride===!0&&Z!==null&&(te=Z),Ot.layers.test(Y.layers)&&ft(Ot,$,Y,kt,te,Yt)}}function ft(D,$,Y,Z,j,gt){D.onBeforeRender(m,$,Y,Z,j,gt),D.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(m,$,Y,Z,D,gt),j.transparent===!0&&j.side===Me&&j.forceSinglePass===!1?(j.side=An,j.needsUpdate=!0,m.renderBufferDirect(Y,$,Z,j,D,gt),j.side=Qi,j.needsUpdate=!0,m.renderBufferDirect(Y,$,Z,j,D,gt),j.side=Me):m.renderBufferDirect(Y,$,Z,j,D,gt),D.onAfterRender(m,$,Y,Z,j,gt)}function K(D,$,Y){$.isScene!==!0&&($=wt);let Z=Dt.get(D),j=d.state.lights,gt=d.state.shadowsArray,Tt=j.state.version,Ot=q.getParameters(D,j.state,gt,$,Y),kt=q.getProgramCacheKey(Ot),Yt=Z.programs;Z.environment=D.isMeshStandardMaterial?$.environment:null,Z.fog=$.fog,Z.envMap=(D.isMeshStandardMaterial?re:Qt).get(D.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Yt===void 0&&(D.addEventListener("dispose",Lt),Yt=new Map,Z.programs=Yt);let te=Yt.get(kt);if(te!==void 0){if(Z.currentProgram===te&&Z.lightsStateVersion===Tt)return ht(D,Ot),te}else Ot.uniforms=q.getUniforms(D),D.onBeforeCompile(Ot,m),te=q.acquireProgram(Ot,kt),Yt.set(kt,te),Z.uniforms=Ot.uniforms;let Zt=Z.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Zt.clippingPlanes=pt.uniform),ht(D,Ot),Z.needsLights=dt(D),Z.lightsStateVersion=Tt,Z.needsLights&&(Zt.ambientLightColor.value=j.state.ambient,Zt.lightProbe.value=j.state.probe,Zt.directionalLights.value=j.state.directional,Zt.directionalLightShadows.value=j.state.directionalShadow,Zt.spotLights.value=j.state.spot,Zt.spotLightShadows.value=j.state.spotShadow,Zt.rectAreaLights.value=j.state.rectArea,Zt.ltc_1.value=j.state.rectAreaLTC1,Zt.ltc_2.value=j.state.rectAreaLTC2,Zt.pointLights.value=j.state.point,Zt.pointLightShadows.value=j.state.pointShadow,Zt.hemisphereLights.value=j.state.hemi,Zt.directionalShadowMap.value=j.state.directionalShadowMap,Zt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Zt.spotShadowMap.value=j.state.spotShadowMap,Zt.spotLightMatrix.value=j.state.spotLightMatrix,Zt.spotLightMap.value=j.state.spotLightMap,Zt.pointShadowMap.value=j.state.pointShadowMap,Zt.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.currentProgram=te,Z.uniformsList=null,te}function vt(D){if(D.uniformsList===null){let $=D.currentProgram.getUniforms();D.uniformsList=aa.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function ht(D,$){let Y=Dt.get(D);Y.outputColorSpace=$.outputColorSpace,Y.batching=$.batching,Y.batchingColor=$.batchingColor,Y.instancing=$.instancing,Y.instancingColor=$.instancingColor,Y.instancingMorph=$.instancingMorph,Y.skinning=$.skinning,Y.morphTargets=$.morphTargets,Y.morphNormals=$.morphNormals,Y.morphColors=$.morphColors,Y.morphTargetsCount=$.morphTargetsCount,Y.numClippingPlanes=$.numClippingPlanes,Y.numIntersection=$.numClipIntersection,Y.vertexAlphas=$.vertexAlphas,Y.vertexTangents=$.vertexTangents,Y.toneMapping=$.toneMapping}function xt(D,$,Y,Z,j){$.isScene!==!0&&($=wt),Pt.resetTextureUnits();let gt=$.fog,Tt=Z.isMeshStandardMaterial?$.environment:null,Ot=T===null?m.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Vs,kt=(Z.isMeshStandardMaterial?re:Qt).get(Z.envMap||Tt),Yt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,te=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Zt=!!Y.morphAttributes.position,ae=!!Y.morphAttributes.normal,pe=!!Y.morphAttributes.color,_e=kr;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(_e=m.toneMapping);let Ae=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ne=Ae!==void 0?Ae.length:0,ce=Dt.get(Z),Qe=d.state.lights;if(tt===!0&&(X===!0||D!==S)){let Qn=D===S&&Z.id===w;pt.setState(Z,D,Qn)}let Ue=!1;Z.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==Qe.state.version||ce.outputColorSpace!==Ot||j.isBatchedMesh&&ce.batching===!1||!j.isBatchedMesh&&ce.batching===!0||j.isBatchedMesh&&ce.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&ce.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&ce.instancing===!1||!j.isInstancedMesh&&ce.instancing===!0||j.isSkinnedMesh&&ce.skinning===!1||!j.isSkinnedMesh&&ce.skinning===!0||j.isInstancedMesh&&ce.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ce.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ce.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ce.instancingMorph===!1&&j.morphTexture!==null||ce.envMap!==kt||Z.fog===!0&&ce.fog!==gt||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==pt.numPlanes||ce.numIntersection!==pt.numIntersection)||ce.vertexAlphas!==Yt||ce.vertexTangents!==te||ce.morphTargets!==Zt||ce.morphNormals!==ae||ce.morphColors!==pe||ce.toneMapping!==_e||ce.morphTargetsCount!==Ne)&&(Ue=!0):(Ue=!0,ce.__version=Z.version);let Pn=ce.currentProgram;Ue===!0&&(Pn=K(Z,$,j));let Xi=!1,Tn=!1,qi=!1,sn=Pn.getUniforms(),Ei=ce.uniforms;if(yt.useProgram(Pn.program)&&(Xi=!0,Tn=!0,qi=!0),Z.id!==w&&(w=Z.id,Tn=!0),Xi||S!==D){yt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),sn.setValue(L,"projectionMatrix",D.projectionMatrix),sn.setValue(L,"viewMatrix",D.matrixWorldInverse);let oi=sn.map.cameraPosition;oi!==void 0&&oi.setValue(L,lt.setFromMatrixPosition(D.matrixWorld)),It.logarithmicDepthBuffer&&sn.setValue(L,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&sn.setValue(L,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,Tn=!0,qi=!0)}if(j.isSkinnedMesh){sn.setOptional(L,j,"bindMatrix"),sn.setOptional(L,j,"bindMatrixInverse");let Qn=j.skeleton;Qn&&(Qn.boneTexture===null&&Qn.computeBoneTexture(),sn.setValue(L,"boneTexture",Qn.boneTexture,Pt))}j.isBatchedMesh&&(sn.setOptional(L,j,"batchingTexture"),sn.setValue(L,"batchingTexture",j._matricesTexture,Pt),sn.setOptional(L,j,"batchingIdTexture"),sn.setValue(L,"batchingIdTexture",j._indirectTexture,Pt),sn.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&sn.setValue(L,"batchingColorTexture",j._colorsTexture,Pt));let Ci=Y.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&at.update(j,Y,Pn),(Tn||ce.receiveShadow!==j.receiveShadow)&&(ce.receiveShadow=j.receiveShadow,sn.setValue(L,"receiveShadow",j.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Ei.envMap.value=kt,Ei.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&$.environment!==null&&(Ei.envMapIntensity.value=$.environmentIntensity),Tn&&(sn.setValue(L,"toneMappingExposure",m.toneMappingExposure),ce.needsLights&&St(Ei,qi),gt&&Z.fog===!0&&ot.refreshFogUniforms(Ei,gt),ot.refreshMaterialUniforms(Ei,Z,F,O,d.state.transmissionRenderTarget[D.id]),aa.upload(L,vt(ce),Ei,Pt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(aa.upload(L,vt(ce),Ei,Pt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&sn.setValue(L,"center",j.center),sn.setValue(L,"modelViewMatrix",j.modelViewMatrix),sn.setValue(L,"normalMatrix",j.normalMatrix),sn.setValue(L,"modelMatrix",j.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Qn=Z.uniformsGroups;for(let oi=0,fh=Qn.length;oi<fh;oi++){let Rs=Qn[oi];Kt.update(Rs,Pn),Kt.bind(Rs,Pn)}}return Pn}function St(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function dt(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,$,Y){let Z=Dt.get(D);Z.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Dt.get(D.texture).__webglTexture=$,Dt.get(D.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){let Y=Dt.get(D);Y.__webglFramebuffer=$,Y.__useDefaultFramebuffer=$===void 0};let jt=L.createFramebuffer();this.setRenderTarget=function(D,$=0,Y=0){T=D,b=$,A=Y;let Z=!0,j=null,gt=!1,Tt=!1;if(D){let kt=Dt.get(D);if(kt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(kt.__webglFramebuffer===void 0)Pt.setupRenderTarget(D);else if(kt.__hasExternalTextures)Pt.rebindTextures(D,Dt.get(D.texture).__webglTexture,Dt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Zt=D.depthTexture;if(kt.__boundDepthTexture!==Zt){if(Zt!==null&&Dt.has(Zt)&&(D.width!==Zt.image.width||D.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(D)}}let Yt=D.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Tt=!0);let te=Dt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(te[$])?j=te[$][Y]:j=te[$],gt=!0):D.samples>0&&Pt.useMultisampledRTT(D)===!1?j=Dt.get(D).__webglMultisampledFramebuffer:Array.isArray(te)?j=te[Y]:j=te,C.copy(D.viewport),P.copy(D.scissor),E=D.scissorTest}else C.copy(H).multiplyScalar(F).floor(),P.copy(J).multiplyScalar(F).floor(),E=Q;if(Y!==0&&(j=jt),yt.bindFramebuffer(L.FRAMEBUFFER,j)&&Z&&yt.drawBuffers(D,j),yt.viewport(C),yt.scissor(P),yt.setScissorTest(E),gt){let kt=Dt.get(D.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,kt.__webglTexture,Y)}else if(Tt){let kt=$;for(let Yt=0;Yt<D.textures.length;Yt++){let te=Dt.get(D.textures[Yt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Yt,te.__webglTexture,Y,kt)}}else if(D!==null&&Y!==0){let kt=Dt.get(D.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,kt.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(D,$,Y,Z,j,gt,Tt,Ot=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Tt!==void 0&&(kt=kt[Tt]),kt){yt.bindFramebuffer(L.FRAMEBUFFER,kt);try{let Yt=D.textures[Ot],te=Yt.format,Zt=Yt.type;if(!It.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-Z&&Y>=0&&Y<=D.height-j&&(D.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ot),L.readPixels($,Y,Z,j,Wt.convert(te),Wt.convert(Zt),gt))}finally{let Yt=T!==null?Dt.get(T).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(D,$,Y,Z,j,gt,Tt,Ot=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Tt!==void 0&&(kt=kt[Tt]),kt)if($>=0&&$<=D.width-Z&&Y>=0&&Y<=D.height-j){yt.bindFramebuffer(L.FRAMEBUFFER,kt);let Yt=D.textures[Ot],te=Yt.format,Zt=Yt.type;if(!It.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.bufferData(L.PIXEL_PACK_BUFFER,gt.byteLength,L.STREAM_READ),D.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ot),L.readPixels($,Y,Z,j,Wt.convert(te),Wt.convert(Zt),0);let pe=T!==null?Dt.get(T).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,pe);let _e=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await l1(L,_e,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,gt),L.deleteBuffer(ae),L.deleteSync(_e),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,Y=0){let Z=Math.pow(2,-Y),j=Math.floor(D.image.width*Z),gt=Math.floor(D.image.height*Z),Tt=$!==null?$.x:0,Ot=$!==null?$.y:0;Pt.setTexture2D(D,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,Tt,Ot,j,gt),yt.unbindTexture()};let Gt=L.createFramebuffer(),Et=L.createFramebuffer();this.copyTextureToTexture=function(D,$,Y=null,Z=null,j=0,gt=null){gt===null&&(j!==0?(Ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=j,j=0):gt=0);let Tt,Ot,kt,Yt,te,Zt,ae,pe,_e,Ae=D.isCompressedTexture?D.mipmaps[gt]:D.image;if(Y!==null)Tt=Y.max.x-Y.min.x,Ot=Y.max.y-Y.min.y,kt=Y.isBox3?Y.max.z-Y.min.z:1,Yt=Y.min.x,te=Y.min.y,Zt=Y.isBox3?Y.min.z:0;else{let Ci=Math.pow(2,-j);Tt=Math.floor(Ae.width*Ci),Ot=Math.floor(Ae.height*Ci),D.isDataArrayTexture?kt=Ae.depth:D.isData3DTexture?kt=Math.floor(Ae.depth*Ci):kt=1,Yt=0,te=0,Zt=0}Z!==null?(ae=Z.x,pe=Z.y,_e=Z.z):(ae=0,pe=0,_e=0);let Ne=Wt.convert($.format),ce=Wt.convert($.type),Qe;$.isData3DTexture?(Pt.setTexture3D($,0),Qe=L.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Pt.setTexture2DArray($,0),Qe=L.TEXTURE_2D_ARRAY):(Pt.setTexture2D($,0),Qe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let Ue=L.getParameter(L.UNPACK_ROW_LENGTH),Pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Xi=L.getParameter(L.UNPACK_SKIP_PIXELS),Tn=L.getParameter(L.UNPACK_SKIP_ROWS),qi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ae.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Yt),L.pixelStorei(L.UNPACK_SKIP_ROWS,te),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Zt);let sn=D.isDataArrayTexture||D.isData3DTexture,Ei=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){let Ci=Dt.get(D),Qn=Dt.get($),oi=Dt.get(Ci.__renderTarget),fh=Dt.get(Qn.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,oi.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,fh.__webglFramebuffer);for(let Rs=0;Rs<kt;Rs++)sn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get(D).__webglTexture,j,Zt+Rs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get($).__webglTexture,gt,_e+Rs)),L.blitFramebuffer(Yt,te,Tt,Ot,ae,pe,Tt,Ot,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(j!==0||D.isRenderTargetTexture||Dt.has(D)){let Ci=Dt.get(D),Qn=Dt.get($);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Gt),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Et);for(let oi=0;oi<kt;oi++)sn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ci.__webglTexture,j,Zt+oi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ci.__webglTexture,j),Ei?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qn.__webglTexture,gt,_e+oi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qn.__webglTexture,gt),j!==0?L.blitFramebuffer(Yt,te,Tt,Ot,ae,pe,Tt,Ot,L.COLOR_BUFFER_BIT,L.NEAREST):Ei?L.copyTexSubImage3D(Qe,gt,ae,pe,_e+oi,Yt,te,Tt,Ot):L.copyTexSubImage2D(Qe,gt,ae,pe,Yt,te,Tt,Ot);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ei?D.isDataTexture||D.isData3DTexture?L.texSubImage3D(Qe,gt,ae,pe,_e,Tt,Ot,kt,Ne,ce,Ae.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(Qe,gt,ae,pe,_e,Tt,Ot,kt,Ne,Ae.data):L.texSubImage3D(Qe,gt,ae,pe,_e,Tt,Ot,kt,Ne,ce,Ae):D.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,gt,ae,pe,Tt,Ot,Ne,ce,Ae.data):D.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,gt,ae,pe,Ae.width,Ae.height,Ne,Ae.data):L.texSubImage2D(L.TEXTURE_2D,gt,ae,pe,Tt,Ot,Ne,ce,Ae);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ue),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Tn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qi),gt===0&&$.generateMipmaps&&L.generateMipmap(Qe),yt.unbindTexture()},this.initRenderTarget=function(D){Dt.get(D).__webglFramebuffer===void 0&&Pt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Pt.setTextureCube(D,0):D.isData3DTexture?Pt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Pt.setTexture2DArray(D,0):Pt.setTexture2D(D,0),yt.unbindTexture()},this.resetState=function(){b=0,A=0,T=null,yt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};function V1(){return{moonlit:{value:!1},inverseView:{value:new xe},aspectRay:{value:new Xt},embers:{value:Array.from({length:10},()=>new Fe)},countFires:{value:0}}}var ca=new W;function G1(i,t,e,n){if(i.moonlit.value=!!e.night,!e.night)return;i.inverseView.value.setFromMatrix4(t.matrixWorld);let r=t.projectionMatrix.elements;i.aspectRay.value.set(1/r[0],1/r[5]);let s=0;for(let o of n){if(s>=i.embers.value.length)break;if(ca.set(o.x,o.y+1.43,-o.s).applyMatrix4(t.matrixWorldInverse),ca.z>9||ca.lengthSq()>2809)continue;let a=e.t+o.seed;i.embers.value[s++].set(ca.x,ca.y,ca.z,(1+.12*Math.sin(a*17)+.08*Math.sin(a*27))*o.power)}i.countFires.value=s}var H1=`
uniform bool moonlit;
uniform mat3 inverseView;
uniform vec2 aspectRay;
uniform vec4 embers[10];
uniform int countFires;
float skyHash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
vec3 moonSky(vec3 dir){
 float alt=max(dir.y,0.);
 vec3 sky=mix(vec3(.003,.006,.024),vec3(.062,.121,.221),exp(-alt*8.));
 vec2 xy=vec2(atan(dir.x,-dir.z),asin(clamp(dir.y,-1.,1.)));
 vec2 cells=xy*128.;
 float h=skyHash(floor(cells));
 vec2 offset=fract(cells)-vec2(.14+.7*fract(h*92.),.12+.76*fract(h*37.));
 float star=exp(-dot(offset,offset)*46.)*smoothstep(.93,1.,h);
 sky+=vec3(.54,.75,1.)*star*smoothstep(.025,.24,alt);
 vec3 disc=normalize(vec3(-.205,.206,-1.));
 float r=length(dir-disc);
 sky+=vec3(.36,.57,.84)*(.53*exp(-r*39.)+.116*exp(-r*7.));
 sky=mix(sky,vec3(.80,.91,1.),1.-smoothstep(.031,.034,r));
 return sky;
}
vec3 nightLight(vec3 base,float z){
 vec3 ray=vec3((coord*2.-1.)*aspectRay,-1.);
 vec3 hit=ray*z;
 float lum=dot(base,vec3(.299,.587,.114));
 vec3 blue=mix(base,vec3(lum),.73)*vec3(.056,.118,.234);
 blue+=pow(max(lum,0.),4.)*vec3(.050,.08,.13);
 float red=smoothstep(.46,.88,base.r)*smoothstep(.28,.58,base.r-base.g);
 float neon=smoothstep(.44,.95,base.b)*smoothstep(.23,.65,base.b-base.r);
 vec3 color=blue+base*(red*.66+neon*.54);
 color=mix(color,vec3(.018,.044,.095),smoothstep(42.,335.,z)*.87);
 if(z>1000.)color=moonSky(normalize(inverseView*ray));
 vec3 warm=vec3(0.);
 vec3 rd=normalize(ray);
 for(int j=0;j<10;j++){
  if(j>=countFires)break;
  vec4 fire=embers[j];
  vec3 toLight=fire.xyz-hit;
  float q=dot(toLight,toLight);
  float fade=fire.w*(1.-smoothstep(37.,53.,length(fire.xyz)));
  float pool=(1.-smoothstep(6.,74.,q))*3.3/(q+1.);
  float t=dot(fire.xyz,rd);
  vec3 off=fire.xyz-t*rd;
  float spread=dot(off,off);
  float seen=smoothstep(-1.1,.02,length(hit)-t)*step(.3,t);
  float halo=seen*(.29*exp(-spread*.62)+.055*exp(-spread*.15));
  float core=seen*(1.-smoothstep(.14,1.55,spread))*smoothstep(.62,.99,base.r);
  warm+=fade*(vec3(1.,.248,.036)*(pool*(.12+lum)+halo)+core*vec3(1.,.59,.13));
 }
 return color+warm;
}
`;var Ld=[[.64,.952,-1.827],[.737,1.069,-2.033],[.612,.881,-1.987],[.523,.99,-2.12]],O_=[.64,.832,-1.827],k_=[.665,1.113,-2.12],V_=[.53,.924,-2.118];function Ud(i,t){return i===0&&(t===1||t===3)?O_:i===3?t===2?V_:t===1||t===4?k_:Ld[3]:Ld[i]||Ld[0]}function Fd(i,t,e=Ct){let n=i.y-e(i.x,-i.z);for(let r=1;r<=16;r++){let s=i.y+t.y*r+.055*r-e(i.x+t.x*r,-i.z-t.z*r);if(s<0)return Math.min(16,r+1+Math.max(0,n)/(Math.max(0,n)-s));n=s}return 16}function W1(i,t,e){let n=new on,r=new li(1,1,1,12,1,!1);n.setIndex(r.index),n.setAttribute("position",r.attributes.position);let s=()=>new Oe(new Float32Array(80),4).setUsage(ve),o=s(),a=s();n.setAttribute("origin",o),n.setAttribute("beam",a);let l={surface:{value:t},noiseMap:{value:e},project:{value:new we},scale:{value:new Xt},wind:{value:0}},c=new me({uniforms:l,transparent:!0,depthWrite:!1,depthTest:!1,side:An,vertexShader:`
   uniform mat4 project;
   attribute vec4 origin,beam;
   varying vec4 lamp,axis;
   varying vec3 viewPoint;
   void main(){
    lamp=origin;axis=beam;
    vec3 side=normalize(cross(beam.xyz,vec3(0.,1.,0.)));
    vec3 up=cross(side,beam.xyz);
    float s=mix(-.48,beam.w+.25,position.y+.5);
    viewPoint=origin.xyz+beam.xyz*s+(.52+.175*s)*(side*position.x+up*position.z);
    gl_Position=project*vec4(viewPoint,1.);
   }`,fragmentShader:`
   uniform sampler2D surface,noiseMap;
   uniform vec2 scale;
   uniform float wind;
   varying vec4 lamp,axis;
   varying vec3 viewPoint;
   void main(){
    vec2 uv=gl_FragCoord.xy*scale;
    vec3 ray=normalize(viewPoint);
    float stopAt=210./(1500.-1499.86*texture2D(surface,uv).r)/(-ray.z);
    float cosA=dot(ray,axis.xyz);
    float along=dot(lamp.xyz,axis.xyz);
    float toward=dot(lamp.xyz,ray);
    float crossA=max(.0001,1.-cosA*cosA);
    // Closest point on the optical axis, limited to the beam segment.
    float peak=clamp((cosA*toward-along)/crossA,0.,axis.w);
    float mid=toward+peak*cosA;
    float span=min(axis.w,(.25+.17*peak)/sqrt(crossA));
    float lo=max(0.,mid-span),hi=min(stopAt,mid+span);
    float integral=0.;
    if(hi>lo){
     for(int i=0;i<7;i++){
      float t=mix(lo,hi,(float(i)+.5)/7.);
      vec3 v=ray*t-lamp.xyz;
      float s=dot(v,axis.xyz);
      vec3 delta=v-s*axis.xyz;
      float width=.132+.111*max(s,0.);
      float d2=dot(delta,delta)/(width*width);
      float edge=smoothstep(-.04,.15,s)*(1.-smoothstep(axis.w*.49,axis.w,s));
      integral+=edge*(exp(-d2*2.7)+.18*exp(-d2*.82))/(width*(1.+.19*max(0.,s)));
     }
     integral*=min(.42,(hi-lo)/7.);
    }
    // Light on the surface itself and scattering close to the lens.
    vec3 hit=stopAt*ray-lamp.xyz;
    float s=dot(hit,axis.xyz);
    vec3 off=hit-s*axis.xyz;
    float spill=exp(-dot(off,off)/pow(.17+.137*max(s,0.),2.))*smoothstep(.08,.4,s)*(1.-smoothstep(4.,axis.w,s));
    float face=smoothstep(-.12,.86,-cosA);
    vec3 miss=ray*toward-lamp.xyz;
    float r=length(miss);
    float hot=face*smoothstep(-.10,.02,stopAt-toward)*(1.-smoothstep(.075,.153,r)+.72*exp(-r*r*16.));
    float noise=texture2D(noiseMap,uv*vec2(1.4,1.)-vec2(wind*.38,.06*wind)).r;
    float mist=integral*(.62+.47*noise)*(.64+.43*face);
    float a=lamp.w*(1.-exp(-mist-1.32*spill-4.*hot));
    gl_FragColor=vec4(mix(vec3(1.,.867,.59),vec3(1.,1.,.965),clamp(hot+mist*.56,0.,1.)),a);
    #include <colorspace_fragment>
   }`}),u=new ee(n,c);u.name="Headlight shafts",u.frustumCulled=!1,u.visible=!1,u.renderOrder=1,i.add(u);let f=new W,p=new W;return(h,g,v,x,d,_)=>{if(u.visible=!1,!g||g.strength<=0)return;l.project.value.copy(h.projectionMatrix),l.scale.value.set(1/d,1/_),l.wind.value=g.direction*g.age;let M=0;for(let m of v.list){let y=x[m.i];if(!y?.group.visible||m.out||m.reboot||m.done)continue;let b=y.shell.matrixWorld,[A,T,w]=Ud(v.series,m.model);for(let S of[-1,1]){f.set(A*S,T,w).applyMatrix4(b);let C=h.position.distanceTo(f);if(C>47)continue;p.set(S*.116,-.077,-1).transformDirection(b);let P=Fd(f,p);if(f.applyMatrix4(h.matrixWorldInverse),p.transformDirection(h.matrixWorldInverse),f.z>1&&f.z+P*p.z>3)continue;let E=(1-fi.smoothstep(C,12,47))*Math.sqrt(g.strength);o.setXYZW(M,f.x,f.y,f.z,E),a.setXYZW(M++,p.x,p.y,p.z,P)}}n.instanceCount=M,u.visible=M>0,M&&(o.needsUpdate=a.needsUpdate=!0)}}var X1=[[.852,-2.026],[.891,-2.155],[.763,-2.151],[.823,-2.267]],G_=[.73,-2.026],wu=(i,t)=>!i&&(t===1||t===3)?G_:X1[i]||X1[0];var q1=[[.72,1.17,1.775],[.737,1.077,1.993],[.851,1.063,1.954],[.63,1.075,1.952]],H_=[.69,1.258,2.055],W_=[.68,1.012,1.961];function X_(i,t){if(i===3){if(t===1||t===4)return H_;if(t===2)return W_}return q1[i]||q1[0]}function Y1(i,t){let e=new on,n=new Ie(2,2);e.setIndex(n.index),e.setAttribute("position",n.attributes.position);let r=new Oe(new Float32Array(160),4).setUsage(ve),s=new Oe(new Float32Array(160),4).setUsage(ve);e.setAttribute("lamp",r),e.setAttribute("styleData",s);let o=new me({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{surface:{value:t}},vertexShader:`
   attribute vec4 lamp,styleData;
   varying vec2 local;
   varying vec4 source,style;
   void main(){
    source=lamp;style=styleData;
    local=position.xy;
    gl_Position=vec4(lamp.xy+local*style.xy,0.,1.);
   }`,fragmentShader:`
   uniform sampler2D surface;
   varying vec2 local;
   varying vec4 source,style;
   float eyeDepth(vec2 ndc){
    return 210./(1500.-1499.86*texture2D(surface,ndc*.5+.5).r);
   }
   void main(){
    float visibility=smoothstep(-.24,-.06,eyeDepth(source.xy)-source.z);
    visibility*=smoothstep(-.62,-.10,eyeDepth(source.xy+local*style.xy)-source.z);
    float r=length(local);
    float lampDist=length(local*vec2(1.,style.z));
    float core=1.-smoothstep(.070,.136,lampDist);
    float heat=1.-smoothstep(.005,.068,lampDist);
    float bloom=.72*exp(-r*r*14.)+.29*exp(-r*r*3.9);
    float glint=.22*exp(-abs(local.y)*37.-abs(local.x)*3.);
    float alpha=clamp((bloom+glint)*style.w+core,0.,1.)*source.w*visibility;
    vec3 red=mix(vec3(.94,.0007,.0003),vec3(1.,.008,.002),core);
    vec3 bulb=red+heat*vec3(0.,.23,.091);
    if(style.z<0.)bulb=mix(vec3(1.,.26,.018),vec3(1.,.92,.64),core);
    gl_FragColor=vec4(bulb,alpha);
    #include <colorspace_fragment>
   }`}),a=new ee(e,o);a.frustumCulled=!1,a.name="Storm tail lamps",a.visible=!1,i.add(a);let l=new W,c=new W,u=new we;return(f,p,h,g,v,x,d)=>{if(a.visible=!1,!p||p.strength<=0)return;let _=0,M=.5*d*f.projectionMatrix.elements[5];for(let m of h.list){let y=v[m.i];if(m===g&&!h.night||!y?.group.visible||m.out||m.reboot||m.done)continue;let b=y.shell;if(c.copy(f.position).applyMatrix4(u.copy(b.matrixWorld).invert()),h.night&&c.z<-2.35){let C=fi.smoothstep(-c.z/c.length(),.33,.84);if(!C)continue;let[P,E]=wu(h.series,m.model);for(let R of[-.366,-.122,.122,.366]){l.set(R,P+(Math.abs(R)<.2?.033:0),E-.034).applyMatrix4(b.matrixWorld).applyMatrix4(f.matrixWorldInverse);let N=-l.z;if(N<.5||N>42||(l.applyMatrix4(f.projectionMatrix),Math.abs(l.x)>1||Math.abs(l.y)>1))continue;let I=.58*M/N;r.setXYZW(_,l.x,l.y,N,C*(1-fi.smoothstep(N,18,42))),s.setXYZW(_++,2*I/x,2*I/d,-1,.38)}continue}let A=fi.smoothstep(c.z/Math.max(.01,c.length()),.21,.76);if(A<=0||c.z<2.1)continue;let[T,w,S]=X_(h.series,m.model);for(let C of[-1,1]){l.set(C*T,w,S).applyMatrix4(b.matrixWorld).applyMatrix4(f.matrixWorldInverse);let P=-l.z;if(P<1||P>66||(l.applyMatrix4(f.projectionMatrix),Math.abs(l.x)>1||Math.abs(l.y)>1))continue;let E=(m===g?.8:1)*A*(1-fi.smoothstep(P,26,66))*Math.min(1,p.strength*1.35),R=Math.max(10,(m===g?.63:.98)*M/P);r.setXYZW(_,l.x,l.y,P,E),s.setXYZW(_++,2*R/x,2*R/d,h.series===1?.78:1.06,.53+.47*p.strength)}}e.instanceCount=_,a.visible=_>0,_&&(r.needsUpdate=s.needsUpdate=!0)}}var Su=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Tu(i){if(!i||i.beach||i.test||i.t<22)return null;let t=Math.floor((i.t-22)/51),e=i.t-22-t*51-t%3*3;if(!(e>=0&&e<7.6))return null;let n=t%2?-1:1,r=Su(e/2.55)*Su((7.6-e)/2.35);return{age:e,direction:n,strength:r,wind:r*(.86+.09*Math.sin(e*4)+.05*Math.sin(e*12))}}var fa;function Au(){if(fa)return fa;let i=256;fa=new Uint8Array(i*i);let t=113,e=Float32Array.from(fa,()=>((t=Math.imul(t,1664525)+1013904223)>>>0)/4294967296);for(let n=0;n<i;n++)for(let r=0;r<i;r++){let s=0;for(let o=4,a=.56;o<=256;o*=2,a*=.52){let l=r*o/i,c=n*o/i,u=Math.floor(l),f=Math.floor(c),p=Su(l-u),h=Su(c-f),g=u,v=(u+1)%o,x=f*i,d=(f+1)%o*i;s+=a*((e[x+g]*(1-p)+e[x+v]*p)*(1-h)+(e[d+g]*(1-p)+e[d+v]*p)*h-.5)}fa[n*i+r]=Math.round(255*Math.max(0,Math.min(1,.5+1.32*s)))}return fa}function Z1(){let i=new en(Au(),256,256,Ni);return i.wrapS=i.wrapT=tn,i.magFilter=Be,i.minFilter=nn,i.generateMipmaps=!0,i.needsUpdate=!0,i}var J1=`
uniform vec4 bank;
uniform sampler2D sandField;
float cloud(vec2 q){return texture2D(sandField,q).r;}
vec3 sandstorm(vec3 color,float z){
 float age=bank.x;
 vec2 p=vec2((coord.x-.5)*bank.y,coord.y-.5);
 float d=max(z-bank.z,0.);
 float farDust=1.-exp(-d*.068);
 vec2 uv=vec2(p.x*.84-age*.19,p.y*.95+.03*age);
 uv.x+=.045*farDust;
 float curl=cloud(uv+vec2(.2,-age*.08));
 vec2 whorl=uv+vec2(curl*.17,curl*.22-.082*age);
 float roll=cloud(whorl);
 float ridges=cloud(whorl*2.31-vec2(age*.30,0.));
 float wisps=cloud(vec2(p.x*.67-age*.56,p.y*2.7+roll*.39+age*.11));
 float fine=cloud(p*vec2(3.,7.)-vec2(age*2.,.12*age));
 float dust=roll*.46+ridges*.25+wisps*.22+fine*.07;
 float edge=age-1.53-p.x*.99+farDust*.7-abs(p.y-.04)*.68+(dust-.5)*1.35;
 float front=smoothstep(-.69,.61,edge)*(1.-smoothstep(5.24,6.83,edge-.76*farDust));
 float a=front*min(1.,bank.w*3.3);
 float depth=.09+.095*wisps+.038*farDust+min(d*(.198+.59*smoothstep(.70,1.,bank.w)*smoothstep(1.,4.,d)),6.2);
 float extinction=1.-exp(-depth*mix(.61,1.56,dust));
 float glow=smoothstep(-.35,.55,p.y)*.39+.12*coord.x;
 float light=clamp(glow+.79*dust+.36*(roll-cloud(whorl+vec2(-.031,.041)))-.06,0.,1.);
 vec3 suspended=mix(vec3(.185,.062,.019),vec3(.94,.605,.315),light);
 if(moonlit){
  suspended=mix(vec3(.009,.018,.046),vec3(.093,.158,.25),light);
  extinction*=1.-.62*smoothstep(.1,.74,color.r-color.b);
 }
 vec3 result=mix(color,suspended,extinction*a);
 float streak=cloud(vec2(p.x*2.7-age*4.1,p.y*83.+.43*sin(p.x*2.)+.55*age));
 return mix(result,vec3(1.,.74,.39),a*(moonlit?.24:1.)*(.022*fine+.24*smoothstep(.74,.99,streak)));
}
`;var{abs:$1,cos:Nd,sin:Vr,floor:K1,max:q_}=Math,Eu=i=>{let t=Nt(i,0,1);return t*t*(3-2*t)};function Cu(i,t,e,n){let r=q_(0,K1((i-36)/62));for(let s=r;s<=r+3;s++){let o=28+s*62+9*Vr(s*14.8),a=o-i;if(a>146||a<-24)continue;let l=Eu((146-a)/52)*Eu((a+24)/14),c=e||Vr(.58*s+1)>0?1:-1,u=c*(9.8+2.2*Nd(s*7.42)),f=t*u+1.25*Vr(t*1.83+s)+s*13.17;for(let p=0;p<20;p++){let h=39.3*s+p*12.83,g=p<2?"brush":p<4?"can":p<9?"tape":"dust",v=p>=14,x=-10+f*(v?1.56:g==="tape"?1.17:1)+p*20.14+4.6*Vr(h+1),d=x-48*K1((x+24)/48),_=o+9*Vr(h*7.35)+1.15*Vr(h+t*2.14),M=e?pi(_,t):26,m=l*Eu((23-$1(d))/6)*Eu((M-d)/(g==="dust"?5:1.5));if(m<=.002)continue;let y=fe(_)+d,b=Ct(y,_),A=$1(Vr(h+x*.74)),T=h-x*1.83;if(g==="dust"){let w=v?.29:.5;n(g,y,b+(v?.1:.42+.41*A),_,m*w,h,(v?12:9.6)+2*Vr(h+t),v?.46:2.5+1.1*A,h+t*c*.68)}else if(g==="brush"){let w=.51+.13*Nd(h*5.1);n(g,y,b+w*.91+A*A*.28,_,m,T,w,w,b)}else g==="can"?n(g,y,b+.14+.32*A,_,m,T*2.72,.14,.3,b):n(g,y,b+.14+(1.35+.42*Vr(h))*A*A,_,m,T*.48,.33+.12*Nd(h),.074,b)}}}function Y_(){let i=[],t=[],e=137,n=()=>((e=Math.imul(e,1664525)+1013904223>>>0)>>>0)/4294967296,r=()=>new W(n()-.5,n()-.5,n()-.5).normalize();function s(a,l,c,u){let f=a.clone().addScaledVector(l,u);i.push(...a.toArray(),...f.toArray());let p=(1.05-c*.17)*(.54+n()*.58);if(t.push(.26*p,.104*p,.028*p,.51*p,.26*p,.072*p),c>0)for(let h=0;h<2;h++)s(f,l.clone().addScaledVector(r(),.84).normalize(),c-1,u*(.61+n()*.28))}for(let a=0;a<26;a++)s(new W,r(),4,.29+n()*.1);let o=new ue;return o.setAttribute("position",new oe(i,3)),o.setAttribute("color",new oe(t,3)),o}function Z_(i,t){let e=new on,n=new Ie;e.setIndex(n.index),e.setAttribute("position",n.attributes.position);let r=()=>new Oe(new Float32Array(176),4).setUsage(ve),s=r(),o=r();e.setAttribute("center",s),e.setAttribute("shape",o);let a=new me({uniforms:{mist:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec4 center,shape;
   varying vec2 coord;
   varying vec2 tint;
   void main(){
    vec4 mv=viewMatrix*vec4(center.xyz,1.);
    coord=position.xy;
    tint=vec2(center.w*smoothstep(2.,7.,-mv.z),shape.w);
    mv.xy+=coord*shape.xy;
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   uniform sampler2D mist;
   varying vec2 coord,tint;
   void main(){
    float c=cos(tint.y),s=sin(tint.y);
    vec2 uv=vec2(.5)+mat2(c,s,-s,c)*coord;
    vec4 p=texture2D(mist,clamp(uv,0.,1.));
    float fleck=texture2D(mist,.5+.46*sin(uv*5.+p.xy*.8)).b;
    vec3 sand=mix(vec3(.31,.121,.043),vec3(1.,.84,.63),clamp(.65+coord.y*1.6+.42*(p.r-.5),0.,1.));
    gl_FragColor=vec4(sand,tint.x*sqrt(p.a)*(.91+.18*fleck));
    #include <colorspace_fragment>
   }`}),l=new ee(e,a);return l.frustumCulled=!1,l.renderOrder=2,l.name="Windblown sand",i.add(l),{add(c,u,f,p,h,g,v){let x=e.instanceCount++;s.setXYZW(x,c,u,-f,p),o.setXYZW(x,h,g,0,v)},reset(){e.instanceCount=0},flush(){l.visible=!!e.instanceCount,s.needsUpdate=o.needsUpdate=!0}}}function j1(i,t){let e=Z_(i,t),n=Y_(),r=[],s=new Ve;function o(g,v,x,d){let _=new xn(g,v,x);return _.name=d,_.frustumCulled=!1,_.instanceMatrix.setUsage(ve),i.add(_),_}let a=o(new li(.94,.94,1,8),new ye({metalness:.57,roughness:.42}),8,"Rolling scrap"),l=o(new Ie,new zr({side:Me}),20,"Torn pennants"),c=o(new bl(1,12).rotateX(-Math.PI/2),new ze({color:4399892,transparent:!0,opacity:.27,depthWrite:!1}),16,"Brush shadows"),u=new ie,f=0;function p(g,v,x,d,_,M,m,y,b,A){s.position.set(v,x,-d),s.rotation.set(_,M,m),s.scale.set(y,b,A),s.updateMatrix(),g.setMatrixAt(g.count++,s.matrix)}function h(g,v,x,d,_,M,m,y,b){if(g==="dust"){e.add(v,x,d,_,m,y,b);return}if(g==="brush"){if(f>=r.length){let T=new Gs(n,new ds({vertexColors:!0,transparent:!0,depthWrite:!1}));T.name="Tumbleweed",i.add(T),r.push(T)}let A=r[f++];A.visible=!0,A.position.set(v,x,-d),A.material.opacity=_,A.rotation.set(.18*Math.cos(M),.33*Math.sin(M*.34),M,"ZXY"),A.scale.set(m,m*.94,m)}else if(g==="can")a.setColorAt(a.count,u.set(a.count%2?11355424:11380117)),p(a,v,x,d,M,.4,M*.72,m*_,y*_,m*_);else{l.setColorAt(l.count,u.set(l.count%3?4271908:15629857)),p(l,v,x,d,M*1.5,Math.sin(M),.55*Math.cos(M),m*_,y*_,1);return}p(c,v,b+.046,d,0,0,0,m*.86*_,1,m*.62*_)}return(g,v,x)=>{f=c.count=l.count=a.count=0,e.reset(),Cu(g,v,x,h);for(let d=f;d<r.length;d++)r[d].visible=!1;for(let d of[c,a,l])d.visible=d.count>0,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);e.flush()}}var Bl=i=>[1.223,1.37,1.327,1.2295,1.327][i];function Q1(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new Ee,u=i===1||i===4,f=i===0,p=i===2,h=t(),g=t(),v=t(),x=t(),d=t(),_=t(),M=[5464426,1063218,16119803,13963809,14937846][i],m=[13168636,8974380,411851,15856107,35583][i],y=u?15398126:1384497,b=1250841,A=4277066,T=395531,w=12105130,S=1253930,C=Bl(i),{sin:P,cos:E,PI:R}=Math,N=(J,Q,st)=>J.map((tt,X)=>tt+(Q[X]-tt)*st);function I(J,Q,st,...tt){for(let X=1;X<tt.length;X++)J.bar(Q,st,tt[X-1],tt[X],7)}function O(J,Q,st,tt=!1){let X=[],k=st[0].length;for(let mt=1;mt<st.length;mt++)for(let wt=1;wt<k;wt++){let Ft=mt*k+wt;X.push(Ft-k-1,Ft-1,Ft,Ft-k-1,Ft,Ft-k)}let lt=new ue;lt.setAttribute("position",new oe(st.flat(2),3)),lt.setIndex(tt?X.reverse():X),lt.computeVertexNormals(),J.put(lt,Q,0,0,0)}function F(J,Q,st,tt=!1,X=4){let k=st[0].map((wt,Ft)=>new xi(st.map(ut=>new W(...ut[Ft])),!1,"catmullrom",.42)),lt=X*(st.length-1),mt=Array.from({length:lt+1},(wt,Ft)=>k.map(ut=>ut.getPoint(Ft/lt).toArray()));return O(J,Q,mt,tt),mt}let G=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];x.box(b,0,.762,0,1.27,.534,3.71),x.box(3093558,0,.479,0,1.2,.072,3.25),x.box(T,0,.937,.01,1.349,.344,1.676);let V=G[0][0],H=G[11][0];x.box(b,0,.851,V+.123,1.507,.45,.293),x.box(b,0,.91,H-.117,1.484,.572,.254),x.box(A,0,.582,V+.18,1.126,.088,.544,.18);for(let J of[-1,1]){let Q=(q,ot,et)=>[q*J,ot,et],st=(q,ot,et,..._t)=>I(q,ot,et,..._t.map(pt=>Q(...pt))),tt=(q,ot,et,_t,pt,At)=>O(q,ot,[[Q(...et),Q(..._t)],[Q(...At),Q(...pt)]],J<0),X=G.map(([q,ot,et,_t,pt,At],nt)=>{let at=nt===0?.031:nt===11?-.043:0;return[Q(0,ot,q),Q(et*.59,ot*.72+_t*.28+.006,q),Q(et,_t,q+at*.46),Q(et*.43+pt*.57,_t*.51+At*.49+.015,q+at*.76),Q(pt,At,q+at)]}),k=(q,ot,et,_t,pt=0,At=4)=>F(q,ot,X.slice(et,_t+1).map(nt=>nt.slice(pt,At+1)),J<0),lt=k(h,M,0,3),mt=k(v,S,3,5),wt=k(h,u?b:M,5,8,0,2),Ft=k(v,659737,5,8,2,4),ut=k(v,S,8,10,0,2);k(h,u?b:M,8,10,2,4),k(h,M,10,11),I(x,b,.013,...X[3]),I(x,b,.016,...X[5].slice(0,3)),I(x,b,.012,...X[8].slice(0,3)),I(x,b,.012,...ut.map(q=>q[2])),I(x,b,.02,...mt.map(q=>q[2])),I(x,b,.02,...wt.map(q=>q[2])),I(x,b,.021,...Ft[Ft.length-1]),I(x,b,.016,...Ft[8]),I(x,b,.016,...Ft.map(q=>q[2])),I(x,A,.007,...lt.map(q=>q[2]));let L=(q,ot,et)=>O(h,M,[q,q.map(([_t,pt,At])=>[_t,et,ot])]);if(L(X[0],V-.013,1.016),L(X[11],H+.012,u?1.12:1.057),u){let q=[...mt,...wt.slice(1),...ut.slice(1)].map(ot=>ot[2]);I(x,A,.025,...q),I(_,m,.008,...q.map(([ot,et,_t])=>[ot+J*.012,et+.02,_t])),st(x,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),x.box(b,J*.933,1.517,-.482,.117,.062,.101)}else st(x,b,.025,[.727,1.268,-.126],[.883,1.339,-.182]),h.put(new wn(1,12,7).scale(.1,.056,.057),p?b:M,J*.905,1.349,-.19),g.box(w,J*.91,1.35,-.143,.136,.066,.012,0,-J*.16);let ct=u?.931:.847,bt=u?1.32:1.17,yt=X.map(q=>q[4]).map(([q,ot,et])=>{let _t=Math.abs(et)<.793?ct:.635;return[[q,ot,et],Q(_t,ot-.06,et),Q(_t,.675,et),Q(_t-.054,.548,et)]});F(h,M,yt,J<0,3);for(let q of[-1,1]){let ot=[],et=[],_t=[],pt=u?1.62:1.45;for(let At=0;At<=26;At++){let nt=pt*(2*At/26-1),at=C*q+(.647+Math.max(0,1.327-C)*Math.max(0,q*P(nt)))*P(nt),Mt=.62+.657*E(nt),qt=1.116+.046*E(nt),Wt=.642+.179*E(nt),Bt=.702+(u?.706:.604)*E(nt);ot.push([Q(Wt-.043,Bt-.046,at),Q(Wt+.015,Bt,at),Q(.946,Mt+.055,at),Q(qt-.027,Mt+.007,at),Q(qt,Mt-.024,at)]),et.push([Q(qt,Mt-.023,at),Q(qt-.007,Mt-.06,at),Q(qt-.066,Mt-.065,at),Q(.694,Mt-.088,at)]),_t.push(Q(qt,Mt-.024,at))}if(O(h,p?q<0?M:m:u?M:2106408,ot,J<0),p&&q<0){let At=ot.slice(1,12).map((nt,at)=>{let Mt=N(nt[3],nt[4],.11),qt=N(nt[2],nt[3],.43+at*.048);return[Mt,qt].map(([Wt,Bt,Kt])=>[Wt+.005*J,Bt+.006,Kt-.005])});O(_,m,At,J<0)}O(h,T,et,J<0),I(x,b,.011,..._t);for(let At=3;At<25;At+=5){let[nt,at,Mt]=_t[At];g.bar(w,.009,[nt-.01*J,at,Mt],[nt+.005*J,at,Mt],6)}}let Ut=(q,ot,et=0)=>[ct+et+.025*(ot-.646),ot,q];tt(h,M,Ut(-.764,.645),Ut(.763,.645),Ut(.763,bt),Ut(-.764,bt));let Dt=(q,ot,et,_t,pt,At)=>{tt(_,q,Ut(ot,et,.006),Ut(ot+At,et,.006),Ut(_t+At,pt,.006),Ut(_t,pt,.006))};if(u){for(let q=0;q<3;q++){let ot=-.353+.088*q;Dt(q===2?y:m,ot,.686,ot+.192,1.244,.057),Dt(q===0?y:m,ot+.539,.774,ot+.67,1.112,.054)}tt(_,m,Ut(-.255,.757,.009),Ut(.217,.907,.009),Ut(.245,1.007,.009),Ut(-.214,.866,.009)),tt(_,y,Ut(.218,1.013,.009),Ut(.742,1.187,.009),Ut(.742,1.234,.009),Ut(.216,1.068,.009)),st(x,T,.013,Ut(-.524,1.304,.015),Ut(-.476,.671,.015),Ut(.614,.671,.015),Ut(.567,1.323,.015))}else if(p){tt(_,m,Ut(-.71,.658,.01),Ut(.72,.658,.01),Ut(.72,.974,.01),Ut(-.71,.775,.01)),Dt(m,.301,.793,.609,1.169,.149),Dt(6471423,.236,.819,.526,1.169,.022),st(x,T,.007,Ut(.59,1.17,.013),Ut(.58,.676,.013),Ut(-.517,.676,.013),Ut(-.52,1.163,.013));for(let q=0;q<2;q++){let ot=(_t,pt)=>Ut(-.23-J*(_t+(q-.5)*.169+.024*pt),1.003+pt*.106,.018),et=(_t,pt)=>[[-_t,-pt*.67],[-_t,pt*.67],[-_t*.53,pt],[_t*.53,pt],[_t,pt*.67],[_t,-pt*.67],[_t*.53,-pt],[-_t*.53,-pt],[-_t,-pt*.67]].map(([At,nt])=>ot(At,q?.395+.606*nt:nt));O(_,T,[et(.071,1),et(.04,q?.55:.734)].map(_t=>_t.map(pt=>Q(...pt)))),q&&tt(_,T,ot(.035,.171),ot(.071,.171),ot(.017,-1),ot(-.022,-1))}x.box(T,J*.486,1.715,.176,.044,.121,.16),tt(_,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),tt(_,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Dt(m,-.394,.659,-.067,1.172,.198),Dt(y,-.172,.659,.155,1.172,.039);for(let q=0;q<4;q++)Dt(T,-.702+q*.056,.73,-.643+q*.056,1.071,.036);st(x,T,.01,Ut(.616,1.2,.014),Ut(.615,.67,.014),Ut(-.504,.67,.014))}x.box(b,J*(ct+.018),bt-.063,.47,.026,.034,.153),st(x,b,.049,[ct,.58,-.708],[ct,.58,.707]),st(g,w,.014,[ct+.04,.574,-.695],[ct+.04,.574,.695]);let Pt=V-.047,Qt=u?1.102:1.056,re=u?.626:.884,z=u?.178:.135,it=(u?[[.042,Qt-.055],[.124,Qt],[.323,Qt-.013],[.388,Qt-.096],[.319,re+.054],[.226,re],[.078,re+.036]]:[[.028,Qt-.023],[.088,Qt],[.281,Qt-.014],[.294,Qt-.06],[.266,re+.016],[.106,re],[.031,re+.037]]).map(([q,ot])=>Q(q,ot,Pt));it.push(it[0]),O(h,T,[it,it.map(()=>Q(z,(Qt+re)/2,Pt-.002))]),I(p?_:g,p?m:u?A:w,u||p?.02:.011,...it);for(let q=0;q<7;q++){let ot=.07+q*(u?.041:.032);st(x,u?b:A,.007,[ot,re+.036,Pt-.006],[ot,Qt-.025,Pt-.006])}if(u){st(d,12124159,.016,[.433,1.092,Pt],[.78,1.122,V-.017],[.88,1.165,-1.886]),st(d,m,.008,[.462,1.063,Pt],[.781,1.09,V-.017]),st(x,b,.027,[.39,.668,Pt],[.725,.737,Pt],[.864,1.044,-1.928]);for(let q=0;q<3;q++)st(x,A,.013,[.473,.766+q*.052,Pt],[.689,.824+q*.052,Pt])}else if(p){tt(_,T,[.313,.917,Pt-.012],[.715,.924,Pt+.006],[.796,1.084,Pt+.052],[.34,1.047,Pt-.01]),x.box(T,J*.529,.985,Pt,.378,.118,.036);for(let et of[.428,.588])g.bar(A,.043,Q(et,.997,Pt-.022),Q(et,.997,Pt-.027),20),x.bar(S,.032,Q(et,.997,Pt-.028),Q(et,.997,Pt-.031),16),d.bar(16773066,.012,Q(et,.997,Pt-.032),Q(et,.997,Pt-.033),12);for(let et of[.354,.515])st(d,16755466,.014,[et,1.005,Pt-.036],[et+.04,.956,Pt-.036],[et+.112,.961,Pt-.036],[et+.166,1.024,Pt-.036]);st(d,16759066,.009,[.34,1.017,Pt-.036],[.569,1.027,Pt-.036],[.732,1.041,Pt-.036]);let q=[[0,Pt-.056,.83,.584],[.46,Pt-.053,.849,.584],[.74,Pt-.029,.884,.598],[.87,Pt+.008,.922,.605],[1.013,Pt+.061,.979,.639],[1.12,Pt+.134,1.015,.703]],ot=q.map(([et,_t,pt,At])=>[Q(et,pt+.023,_t+.084),Q(et,pt,_t),Q(et,pt-.057,_t-.016),Q(et,pt-.079,_t+.014)]);F(h,M,ot,J<0),F(h,M,q.slice(3).map(([et,_t,pt,At])=>[Q(et,pt-.05,_t-.006),Q(et,At+.041,_t-.008),Q(et,At,_t-.025)]),J<0),F(x,T,q.map(([et,_t,pt,At])=>[Q(et,At+.035,_t+.074),Q(et,At+.031,_t-.056),Q(et,At,_t-.055),Q(et,At,_t+.13)]),J<0),tt(_,T,[.514,.6,Pt-.021],[.873,.628,Pt+.001],[.867,.865,Pt+.015],[.548,.796,Pt-.02]);for(let et=0;et<8;et++)x.box(b,J*(.589+.027*et),.713,Pt-.022,.01,.15,.012);st(_,m,.017,[0,1.085,V-.012],[.29,1.084,V-.012],[.714,1.102,V+.028],[.88,1.149,V+.147]);for(let et of[.278,.578])g.bar(w,.017,Q(et,1.161,-1.811),Q(et,1.177,-1.811),14);h.box(M,J*.516,.701,V-.057,.058,.23,.099,0,0,J*.126),h.box(M,J*.851,.718,V-.057,.065,.246,.108,0,-J*.22,-J*.09),x.box(T,J*.245,.712,V-.051,.489,.166,.02);for(let et=0;et<4;et++)x.box(A,J*.249,.65+.033*et,V-.067,.391,.01,.014);st(_,m,.024,[.713,.868,Pt-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{F(h,M,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([q,ot])=>{let et=V+.317-ot;return[Q(q,.903,et+.031),Q(q,.88,et),Q(q,.853,et+.01),Q(q,.848,et+.067)]}),J<0),x.box(T,J*.525,.985,V-.036,.395,.157,.073);for(let q of[.444,.596])x.bar(A,.067,Q(q,.989,Pt),Q(q,.989,Pt-.034),18),d.put(new We(.048,.008,5,22),16773070,J*q,.989,Pt-.037),d.bar(16774374,.022,Q(q,.989,Pt-.034),Q(q,.989,Pt-.039),12);d.box(16756524,J*.697,.984,Pt-.027,.025,.082,.014),st(x,b,.024,[.133,.675,Pt],[.733,.7,Pt]);for(let q=0;q<3;q++)st(x,A,.008,[.13,.75+q*.036,Pt],[.666,.75+q*.036,Pt])}if(p||st(g,w,.023,[.498,.533,V+.386],[.599,.634,V-.044],[.764,.684,V-.038]),u){x.box(T,J*.558,.704,2.006,.228,.109,.065);for(let q of[.684,.715])st(g,w,.006,[.47,q,2.041],[.646,q,2.041]);d.box(11726591,J*.558,.739,2.041,.17,.008,.007)}else if(p)for(let q of[.487,.629])x.bar(T,.069,Q(q,.714,1.858),Q(q,.714,2.016),24),g.bar(w,.065,Q(q,.714,2.015),Q(q,.714,2.035),24),x.bar(T,.052,Q(q,.714,2.035),Q(q,.714,2.041),24);else st(x,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),st(g,w,.088,[.558,.714,1.931],[.558,.714,2.035]),st(x,T,.07,[.558,.714,2.03],[.558,.714,2.041]);x.put(new We(.052,.014,6,14),16007439,J*.331,.55,1.974);for(let q of[.074,.224,.369])x.box(b,q*J,.528,1.819,.027,.133,.342,-.15);if(u){let q=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];st(x,b,.066,...q),st(d,16720392,.019,...q.map(([ot,et,_t])=>[ot,et,_t+.065])),st(d,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let ot=0;ot<5;ot++)st(x,A,.015,[.084,.792+ot*.063,2.014],[.603,.815+ot*.063,2.014]);st(g,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),st(x,b,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(p)x.box(T,J*.566,1.081,1.93,.468,.159,.037),tt(_,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),st(d,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),st(d,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),st(d,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),st(h,M,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),st(d,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),x.box(b,J*.422,1.707,.107,.052,.112,.094);else if(x.bar(T,.121,Q(.63,1.075,1.83),Q(.63,1.075,1.934),24),d.put(new We(.088,.019,6,24),16718089,J*.63,1.075,1.943),d.box(16760183,J*.63,1.074,1.947,.104,.017,.013),!f){for(let ot=0;ot<4;ot++)x.box(A,J*.214,.809+.046*ot,1.924,.419,.012,.021);st(h,M,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(st(x,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),x.box(b,J*.913,1.554,1.881,.032,.145,.21,-.095),st(x,A,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){st(x,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),st(x,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let ot of[.189,.784])st(x,A,.031,[.467,1.659,ot],[.467,1.795,ot]);for(let ot of[1.79,1.931])st(x,b,.02,[.642,ot,.061],[.642,ot,.944]);for(let ot of[.061,.33,.65,.944])st(x,b,.017,[.642,1.794,ot],[.642,1.932,ot]);x.box(6119492,.295*J,1.977,.521,.542,.342,.664),x.box(3159597,.295*J,2.086,.521,.558,.035,.688);for(let ot of[.103,.263,.423])x.box(b,ot*J,1.972,.521,.04,.367,.682);for(let ot of[.241,.74])x.box(b,.298*J,1.974,ot,.555,.37,.038);for(let ot of[.324,.63])x.box(w,.581*J,2.078,ot,.017,.074,.051)}}}if(p){x.box(T,0,1.79,.108,1.198,.114,.139);for(let J=-6;J<=6;J++)g.bar(w,.042,[J*.086,1.79,.03],[J*.086,1.79,.041],10),d.bar(14809087,.033,[J*.086,1.79,.021],[J*.086,1.79,.031],10);x.box(b,0,1.256,-.86,.667,.095,.611,.127),x.box(T,0,1.308,-1.168,.59,.065,.022),h.box(m,0,1.007,1.908,.683,.267,.058),x.box(T,0,.995,1.956,.598,.164,.034);for(let J=-1;J<=1;J++)g.box(A,0,.995+J*.041,1.978,.559,.009,.009)}if(u||(x.box(b,0,1.564,1.886,1.821,.045,.202,-.1),h.box(p?m:M,0,1.568,1.98,1.808,.042,.027),d.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let J=l(3355444,!1,1,0);J.rotation.y=-R/2,J.position.set(0,1.004,2.028),c.add(J);for(let Q of[1.79,1.931])for(let st of[.061,.944])x.bar(b,.019,[-.649,Q,st],[.649,Q,st]);x.box(b,0,1.853,.027,1.236,.098,.059);for(let Q=-10;Q<=10;Q++)d.box(16772286,Q*.054,1.858,-.004,.041,.053,.014)}for(let[J,Q]of[[x,n],[h,r],[g,e],[v,a],[d,o],[_,r]]){let st=J.finish(Q);st.castShadow=Q!==o,st.receiveShadow=Q!==o,p&&(st.scale.y=.927),c.add(st)}return c}var{sin:no,cos:J_,max:$_,min:tm,abs:em}=Math,zl=i=>(i=Nt(i,0,1),i*i*(3-2*i));function Bd(i,t,e,n,r){let s=.382*n+1.87*e+.064*t+1.05*no(.094*t-.36*e),o=.64*n+2.46*e-.145*t+.5*no(.053*t+.4*e),a=.182*i+.053*t+1.32*e,l=.29*(no(s)+.32*no(2*s-1.35))+.128*no(o)+.23*no(a),c=yo(t,e);return c+(-.38-c)*zl((r-.1)/25.9)+.024+zl((r-.05)/11.95)*$_(l,-r*.041)}function ua(i,t,e){let n=[];if(!i.beach||i.t<0)return n;for(let r of i.list){let s=r.i,o=t.i===s,a=r.v;if(r.out||r.done||r.reboot||a<1.4||r.air>0||r.y-Ct(r.x,r.s)>.18||!o&&(em(t.s-r.s)>72||em(t.x-r.x)>56))continue;let l=e?.[s]?.tires,c=no(r.yaw),u=J_(r.yaw),f=i.series===3?Bl(r.model):r.model===1||r.model===3?1.37:1.327;for(let p=0;p<4;p++){let h=p%2===0,g=p<2?-1:1,v=h?f:-f,x=l?.[p]?.contact;if(x&&x.gap>.12)continue;let d=x?.x??r.x+g*.93*u+v*c,_=x?.s??r.s-g*.93*c+v*u,M=d-fe(_),m=M-pi(_,i.t);if(m<=0)continue;let y=Bd(d,_,i.t,M,m),b=Nt((r.vx-a*c)*g*.025,-.17,.17),A=tm(1.15,a/42),T=tm(1.25,A*(.18+.82*zl(m/3.1))*zl(m/.42)*(1+b)*(1-zl((x?.gap||0)/.12)));n.push({i:s,k:p,x:d,s:_,y,dx:c,ds:u,side:g,front:h,reach:m,power:T,speed:a,local:o})}}return n}function K_(){let t=new Uint8Array(32768),e=242;for(let r=0;r<t.length;r++)t[r]=(e=Math.imul(e,1664525)+1013904223>>>0)>>>24;let n=new en(t,128,128,Il);return n.wrapS=n.wrapT=tn,n.generateMipmaps=!0,n.magFilter=Be,n.minFilter=nn,n.needsUpdate=!0,n}var j_=`
attribute vec4 center;
attribute vec4 heading;
uniform float clock;
varying vec3 film;
varying vec3 worldPos;
varying float force;
void main(){
 float u=position.x,h=position.y;
 float power=center.w;
 vec2 dir=heading.xy;
 vec2 outward=vec2(dir.y,-dir.x)*heading.z;
 // Water is pushed ahead of the patch, then escapes around the shoulder.
 // Broaden the outer half of the fan and trail it backwards at speed.
 float a=mix(-.44,1.37,u);
 float outer=max(a,0.);
 float band=smoothstep(0.,.27,u)*(1.-smoothstep(.58,1.,u));
 float surge=clock*9.+heading.w+outer*6.;
 float folds=.65*sin(19.*u-2.3*surge)+.39*sin(42.*u+.91*surge)+.23*sin(86.*u+3.2*surge);
 float flare=power*h*h;
 float lateral=a*(.67+.24*power)+flare*(.23+.62*outer+.053*folds);
 float ahead=.40-.83*outer*outer-1.45*pow(max(0.,-a),2.);
 ahead+=(.31-.84*outer)*flare+.07*folds*h+power*.08;
 float ridge=.34+.52*smoothstep(-.07,.65,a);
 float lip=power*band*ridge*(1.+folds*.24);
 float y=lip*(1.54*h-.54*h*h)-.049-.16*outer*flare*h;
 worldPos=center.xyz+vec3(dir.x*ahead+outward.x*lateral,y,-dir.y*ahead-outward.y*lateral);
 film=vec3(u,h,band);
 force=power;
 gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
}
`,Q_=`
uniform sampler2D grains;
uniform float clock;
varying vec3 film;
varying vec3 worldPos;
varying float force;
void main(){
 vec3 view=normalize(cameraPosition-worldPos);
 vec3 normal=normalize(cross(dFdx(worldPos),dFdy(worldPos)));
 vec2 uv=film.xy*vec2(.136,.062)-clock*vec2(.14,.27);
 vec2 swell=texture2D(grains,uv*.42).rg;
 vec2 air=texture2D(grains,uv+.031*swell).rg;
 vec2 fizz=texture2D(grains,uv*4.9+.13*air).rg;
 float turbulence=dot(vec3(swell.x,air.x,fizz.y),vec3(.39,.38,.23));
 float h=film.y;
 float edge=h+1.35*(.5-turbulence)+.46*(.5-fizz.x);
 float alpha=film.z*(1.-smoothstep(.58,1.09,edge))*smoothstep(0.,.54,force);
 alpha*=smoothstep(0.,.19,h)*(1.-smoothstep(.71,1.,h));
 float holes=.44*air.x+.56*fizz.y;
 alpha*=smoothstep(.05+.36*h,.39+.32*h,holes);
 normal=normalize(normal+.61*(vec3(fizz.xy,air.y)-.5));
 float glint=pow(max(0.,1.-abs(dot(normal,view))),2.);
 float froth=smoothstep(.13,.72,h+.7*(air.y-.4)+.3*(swell.y-.4));
 vec3 water=mix(vec3(.036,.285,.292),vec3(.24,.59,.62),turbulence+glint*.32);
 vec3 milk=vec3(.84,.964,.96)*(.50+.46*fizz.x+.26*air.y);
 vec3 color=mix(water,milk,froth)+glint*.19;
 gl_FragColor=vec4(color,alpha*(.53+.37*froth));
 #include <colorspace_fragment>
}
`;function nm(i){let t;return(e,n)=>{if(!e.length){t&&(t.visible=!1);return}if(!t){let a=new Ie(1,1,64,12).translate(.5,.5,0),l=new on;l.setIndex(a.index),l.setAttribute("position",a.attributes.position);for(let u of["center","heading"])l.setAttribute(u,new Oe(new Float32Array(80),4).setUsage(ve));let c=new me({uniforms:{clock:{value:n},grains:{value:K_()}},vertexShader:j_,fragmentShader:Q_,transparent:!0,depthWrite:!1,side:Me});c.forceSinglePass=!0,t=new ee(l,c),t.frustumCulled=!1,t.renderOrder=3,t.name="Breaking tire sheets",i.add(t)}t.material.uniforms.clock.value=n;let{center:r,heading:s}=t.geometry.attributes,o=0;for(let a of e)!a.front||a.power<.03||o>=20||(r.setXYZW(o,a.x,a.y,-a.s,a.power),s.setXYZW(o++,a.dx,a.ds,a.side,a.i*17.7+a.k*3.7));t.visible=o>0,t.geometry.instanceCount=o,o&&(r.needsUpdate=s.needsUpdate=!0)}}var tb=[16733472,16760107,2342074,13445445,13813921,7768388],eb=[3156521,2106411,6700328,3288116,2368549],nb=[9195576,14655082,6502700,11694413,10444094],Gr=9012608,Hr=1381658,Ol=15851441;function im(i,t,e,n,r,s,o=null){let a=Math.imul(s+37,2654435761),l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;l(),l(),l();let c=I=>I[Math.floor(l()*I.length)],u=c(tb),f=c(eb),p=c([3554118,4932408,2170659]),h=c(nb),g=l()<.44?h:f,v=.94+l()*.14,x=Math.cos(r)*v,d=Math.sin(r)*v,_=(I,O,F,G,V=1)=>i.pt(t+x*I+d*F,e+O*v,n+x*F-d*I,G,V),M=(I,O,F,G,V)=>i.quad(_(...I,V),_(...O,V),_(...F,V),_(...G,V));function m(I,O,F,G,V=6){let H=O[0]-I[0],J=O[1]-I[1],Q=O[2]-I[2],st=Math.hypot(H,J),tt=Math.hypot(st,Q),X=st?J/st:1,k=st?-H/st:0,lt=k*Q/tt,mt=-X*Q/tt,wt=st/tt,Ft;for(let[ut,L,ct=L,bt=1]of G){let It=[];for(let yt=0;yt<V;yt++){let Ut=(yt+.5)*Math.PI*2/V,Dt=L*Math.cos(Ut),Pt=ct*Math.sin(Ut);It.push(_(I[0]+H*ut+X*Dt+lt*Pt,I[1]+J*ut+k*Dt+mt*Pt,I[2]+Q*ut+wt*Pt,F,bt))}if(Ft)for(let yt=0;yt<V;yt++){let Ut=(yt+1)%V;i.quad(Ft[yt],It[yt],It[Ut],Ft[Ut])}else for(let yt=1;yt<V-1;yt++)i.tri(It[0],It[yt],It[yt+1]);Ft=It}for(let ut=1;ut<V-1;ut++)i.tri(Ft[0],Ft[ut+1],Ft[ut])}let y=(I,O,F,G,V,H,J,Q=6)=>m([I,O,F],[I,O+H,F],J,[[0,G,V,.65],[1,G,V]],Q),b=(I,O,F,G,V,H)=>m(I,O,H,[[F,G],[F+V,G]],5),A=l()>.5?1:-1,T=A*l()*.09,w=.19+l()*.16,S=(l()-.5)*.27,C=Math.floor(l()*6);for(let I of[-1,1]){let O=I*w,F=I*S,G=[O,.115,F],V=[O*.77,.53,F*.63+.082],H=[I*.108,.99,0];y(O,-.04,F+.049,.106,.171,.18,Hr),m(G,V,Hr,[[0,.083],[.52,.102],[.87,.092]]),b(G,V,.63,.113,.084,I===A?u:Gr),m(V,H,p,[[-.16,.089],[.22,.115],[.77,.14],[1,.113]]),y(V[0],.456,V[2]+.08,.091,.049,.15,I===A?Gr:f,5),I===A&&y(H[0]+I*.135,.728,.01,.065,.105,.154,f,4)}m([0,.89,0],[T,1.61,.07],f,[[0,.186,.134,.6],[.34,.195,.132],[.76,.286,.173],[.89,.283,.16],[1,.127,.105]],8),y(T*.2,1.014,.014,.237,.168,.09,Hr,8),y(T*.2,1.024,.175,.082,.03,.062,Gr,4),M([-.145,1.116,.176],[-.087,1.116,.18],[T*.6+.051,1.325,.219],[T*.6-.012,1.325,.218],10120776),M([T*.6-.012,1.325,.218],[T*.6+.051,1.325,.219],[T+.178,1.526,.212],[T+.116,1.526,.23],10120776),M([T-.186,1.391,.183],[T-.084,1.398,.228],[T-.101,1.503,.215],[T-.206,1.5,.174],u),M([T-.129,1.41,.222],[T-.101,1.415,.23],[T-.138,1.488,.21],[T-.166,1.49,.201],Ol);for(let I of[-1,1]){let O=I===A||C===1||C===4,F=[T+I*.244,1.487,.054],G=O?[T+I*(.502+l()*.056),1.618+l()*.146,.119]:[T+I*.416,1.203,.067],V=O?[G[0]+I*(l()*.33-.19),G[1]+.318,.141+l()*.14]:C===0||C===3?[T+I*.206,1.081,.173]:[G[0]+I*.062,.904,.234],H=i;o&&I===A&&(o.pivot=[t+x*F[0]+d*F[2],e+F[1]*v,n+x*F[2]-d*F[0]],i=o),m(F,G,g,[[-.08,.091],[.42,.104],[1.1,.072]]),m(G,V,Hr,[[-.08,.072],[.26,.091],[.89,.058]]),b(G,V,.64,.081,.114,I===A?u:Gr),y(V[0],V[1]-.08,V[2],.083,.086,.167,f),y(V[0],V[1]+.009,V[2]+.047,.079,.044,.046,Gr,4),y(V[0]-I*.07,V[1]-.033,V[2]+.026,.037,.046,.078,Hr,5),i=H;let J=F[0]+I*.036;if(m([J,1.467,.06],[J,1.635,.06],I===A?Gr:Hr,[[0,.147,.158,.44],[.76,.135,.147],[1,.081,.086]]),I===A)for(let Q of[-1,1]){let st=J+I*.057,tt=.06+Q*.068;i.tri(_(st-.035,1.599,tt-.03,Ol),_(st+.035,1.599,tt+.03,Ol),_(st+I*.078,1.763,tt,Gr))}}let R=T;y(R,1.556,.084,.166,.156,.106,u,8),M([R,1.556,-.035],[R,1.657,-.05],[R-.206,1.626,-.357],[R-.172,1.562,-.387],u),M([R-.172,1.562,-.387],[R-.206,1.626,-.357],[R-.243,1.552,-.576],[R-.215,1.528,-.52],u);let N=c([u,Hr,Gr,Ol]);m([R,1.624,.102],[R,1.952,.102],N,[[0,.097,.116,.7],[.38,.156,.167],[.76,.15,.168],[.94,.102,.118],[1,.052,.075]],8),y(R,1.752,.16,.159,.152,.087,Hr,8);for(let I of[-1,1]){let O=R+I*.012,F=R+I*.123;M([O,1.774,.306],[F,1.779,.253],[F,1.823,.258],[O,1.823,.309],4762299),M([O,1.813,.308],[F,1.814,.259],[F,1.826,.264],[O,1.826,.31],Ol)}y(R,1.65,.226,.099,.081,.11,Hr);for(let I=-1;I<=1;I++)y(R+.034*I,1.678,.301,.012,.01,.063,Gr,4);if(s%3===1)for(let I=0;I<4;I++){let O=-.027+I*.071;m([R,1.893,O],[R,2.059-.024*I,O-.044],u,[[0,.04,.055],[1,.012,.031]],4)}}var{sin:kl,cos:Vl,PI:zd}=Math,vn=3487290,xs=1250329,ui=7632503,Wr=13556449,io=9652264,Od=4467235,om=15390628,ib=16749609,Ru=[12993057,4489088,15049511,8923431,6911571,12235684],rm=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];function sm(i){let t=Math.hypot(...i);return i.map(e=>e/t)}function am(i,t,e,n,r,s=0){let o=Vl(r),a=kl(r),l=(_,M)=>Ct(t+o*_+a*M,-n+a*_-o*M),c=_=>Math.max(-.55,Math.min(.55,_)),u=c((l(0,1)-l(0,-1))*.5),f=c(l(.5,0)-l(-.5,0));function p([_,M,m]){let y=_+M*s;return[t+o*y+a*m,e+M+f*y+u*m,n-a*y+o*m]}function h(_,M,m,y,b,A=.74,T=1){i.panel(p(_),p(M),p(m),p(y),b,A,T)}function g(_,M,m,y,b,A,T,w=0){let S=(G,V,H)=>[_+G*y*.5+w*V*.5,M+V*b*.5,m+H*A*.5],C=S(-1,-1,1),P=S(1,-1,1),E=S(1,-1,-1),R=S(-1,-1,-1),N=S(-1,1,1),I=S(1,1,1),O=S(1,1,-1),F=S(-1,1,-1);h(C,P,I,N,T),h(P,E,O,I,T),h(E,R,F,O,T),h(R,C,N,F,T),h(N,I,O,F,T,1.19,1.19),h(R,E,P,C,T,.43,.43)}function v(_,M,m,y){let b=sm(M),A=sm(rm(b,Math.abs(b[1])>.9?[1,0,0]:[0,1,0])),T=rm(b,A),w=m.map(([C,P,E,R=1])=>{let N=[];for(let I=0;I<y;I++){let O=I*2*zd/y,F=_.map((G,V)=>G+b[V]*C+P*(A[V]*Vl(O)+T[V]*kl(O)));N.push(i.pt(...p(F),E,R))}return N});function S(C,P){for(let E=0;E<y;E++){let R=(E+1)%y;i.quad(C[E],C[R],P[R],P[E])}}for(let C=1;C<w.length;C++)S(w[C-1],w[C]);return{seal(){for(let C=1;C<y-1;C++){let P=w[0],E=w.at(-1);i.tri(P[0],P[C+1],P[C]),i.tri(E[0],E[C],E[C+1])}},close(){S(w.at(-1),w[0])}}}function x(_,M,m,y,b=4,A=!1){let T=M.map((S,C)=>S-_[C]),w=v(_,T,[[0,m,y,.77],[Math.hypot(...T),m,y,1.12]],b);A&&w.seal()}function d(_,M,m,y,b=12){v(_,M,[[-y,m*.51,ui],[-y,m*.85,xs],[-y*.66,m,vn,.65],[y*.66,m,vn,.66],[y,m*.85,xs],[y,m*.51,ui]],b).close()}return{bar:x,box:g,plate:h,lathe:v,tire:d}}function lm(i,t,e,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=am(i,t,e-.032,n,r,s%2?.115:-.12),f=Ru[s%Ru.length],p=s%3===1?Wr:ui,h=s%3*.09;for(let g of[-1,1]){let v=g===1?1.06:-.92,x=g===1?.424:.463,d=g===1?.119:.176;u([0,x,v],[1,0,0],x,d),o([-.222,x,v],[.222,x,v],.093,ui,7,!0);for(let _=0;_<3;_++){let M=_*zd/3,m=kl(M)*x*.55,y=Vl(M)*x*.55;o([0,x-m,v-y],[0,x+m,v+y],.027,Wr)}for(let _=0;_<12;_++){let M=_*zd/6,m=(y,b)=>[y*d,x+kl(M+b)*x*1.014,v+Vl(M+b)*x*1.014];l(m(-.68,-.13),m(.68,-.03),m(.68,.14),m(-.68,.04),4801600)}for(let _=0;_<4;_++){let M=.83+_*.37,m=(y,b)=>[y*d*1.1,x+kl(M+b)*(x+.052),v+Vl(M+b)*(x+.052)];l(m(-1,0),m(1,0),m(1,.37),m(-1,.37),g===1?vn:f)}}for(let g of[-1,1]){let v=g*.164;o([g*.18,.46,-.92],[v,.36,.31],.048,vn),o([g*.18,.46,-.92],[v,.82,-.41],.044,Wr),o([v,.36,.31],[v,1.04,.55],.057,vn),o([v,1.04,.55],[v,.82,-.41],.047,f),o([v,.82,-.41],[v,.36,-.16],.036,vn),o([v,.421,1.06],[v,.83,.812],.061,f,6),o([v,.83,.812],[v,1.25,.56],.039,p,6),o([v,1.25,.56],[.42*g,1.48+h,.36],.031,Wr),o([.42*g,1.48+h,.36],[.605*g,1.46+h,.275],.04,xs,5,!0),o([.42*g,1.48+h,.36],[.49*g,1.64+h,.39],.016,Wr),a(.49*g,1.65+h,.39,.133,.075,.036,ui);let x=[g*.25,.53,.13],d=[g*.286,.32,-.25];o(x,d,.066,io,6);let _=[g*.292,.57+h,-1.26];o(d,_,.068,ui,7),c(_,[0,.25+h,-1],[[-.51,.09,vn],[-.09,.107,vn],[-.03,.107,Wr],[0,.091,Wr],[.001,.073,xs],[-.1,.065,xs]],7),a(g*.275,.305,-.01,.21,.053,.123,vn)}o([-.36,.36,-.22],[-.48,-.04,-.44],.027,ui),a(0,.41,-.03,.43,.32,.52,vn);for(let g of[-1,1]){o([0,.42,0],[0,.765,.243*g],.153,xs,6,!0);for(let v=0;v<4;v++){let x=.555+.058*v,d=g*(.096+.047*v),_=v===3?Wr:ui;l([-.185,x,d+.094],[.185,x,d+.094],[.185,x,d-.094],[-.185,x,d-.094],_);for(let M of[-.185,.185])l([M,x-.019,d-.094],[M,x-.019,d+.094],[M,x,d+.094],[M,x,d-.094],_)}}if(o([-.25,.439,-.06],[.25,.439,-.06],.154,ui,8,!0),a(0,.847,-.482,.406,.115,.556,Od),o([-.192,.849,-.72],[.192,.849,-.72],.096,xs,5,!0),c([0,.996,0],[0,.16,1],[[-.28,.075,vn],[-.04,.215,f],[.29,.237,f],[.49,.12,f]],8).seal(),a(0,1.24,.199,.075,.037,.32,om),o([-.22,1.198,.575],[.22,1.198,.575],.047,vn),c([0,1.139,.72],[0,0,1],[[-.09,.095,vn],[.096,.166,vn],[.119,.166,Wr],[.127,.128,16760649,2],[.151,.076,16773057,4]],9).seal(),a(0,.962,-1.125,.196,.077,.085,14956055),s%2)for(let g of[-1,1])a(g*.283,.755,-.782,.184,.24,.369,Od),a(g*.283,.815,-.782,.201,.066,.391,vn),a(g*.383,.771,-.782,.012,.072,.059,ib)}function cm(i,t,e,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=am(i,t,e,n,r),f=s+1^298223,p=()=>((f=Math.imul(f,1664525)+1013904223|0)>>>0)/4294967296,h=Ru[s%Ru.length];if(s%3===0){a(0,.194,0,2.96,.38,1.24,io),a(-.944,.48,0,1.16,.245,1.3,h,-.11),a(1.057,.445,0,.78,.221,1.32,vn,.065),a(.25,1.035,0,1.26,.084,1.1,h);for(let g of[-1,1])o([-.89,.53,g*.618],[-.335,1.026,g*.526],.068,vn),o([1.023,.523,g*.614],[.807,1.025,g*.526],.077,io),o([.32,.28,g*.573],[.314,1.035,g*.526],.047,vn),o([-.98,.518,g*.616],[1.19,.525,g*.616],.037,ui),u([-1,.17,g*.64],[0,0,1],.358,.117,9);o([-1.6,.228,-.76],[-1.57,.312,.752],.086,ui),u([1.078,.108,.857],[0,1,.163],.365,.112,9)}else if(s%3===1){for(let g=0;g<3;g++){let v=g===0?h:io,x=g===2?[.936,.129,.18]:[p()*.47-.16,1,p()*.31-.13];c(g===2?[.293,.22,.26]:[-1+g*.807,-.148,-.123],x,[[0,.315,vn],[.252,.31,v],[.281,.334,ui],[.329,.31,v],[.604,.299,v],[.671,.331,om],[.834,.292,v],[.92,.315,vn]],9).seal()}for(let g=0;g<4;g++)a(-.973,.033,.485+g*.156,1.215,.122,.127,Od);u([.21,.122,-.678],[0,1,.31],.413,.121,10)}else{a(-.235,.378,.056,1.641,.78,.552,vn,.21);for(let g=0;g<12;g++)a(-.91+.124*g,.416,.35,.057,.625,.077,g%3?ui:io,.16);a(-.132,.851,.101,1.751,.195,.711,h);for(let g of[-1,1])o([-.137+g*.598,.815,.415],[-.137+g*.598,.815,.482],.144,xs,8,!0),o([1+g*.167,.275,.12],[1+g*.25,1.328+.317*g,-.13],.077,io,6);u([1.05,.134,.213],[0,1,.316],.436,.146,10),u([1.097,.406,.057],[0,1,.212],.419,.129,10)}for(let g=0;g<8;g++){let v=p()*2.9-1.45,x=(g%2?1:-1)*(.6+p()*.51),d=.12+p()*.27;l([v,-.073,x],[v+.28,-.05,x+.18],[v+.381,d,x+.044],[v-.12,d*.47,x-.18],g%2?ui:io),g%3===0&&o([v-.26,.02,x+.135],[v+.181,d,x-.073],.04,vn)}}var{min:rb,max:ro,abs:bi,sin:pn,cos:rr,PI:Du}=Math,_i=i=>(i=Nt(i,0,1),i*i*(3-2*i)),da=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function sb(){let t=da(45),e=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},t);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=_i(o-c),p=_i(a-u),h=l-1,g=c&h,v=c+1&h,x=(u&h)*32,d=(u+1&h)*32;return(n[x+g]*(1-f)+n[x+v]*f)*(1-p)+(n[d+g]*(1-f)+n[d+v]*f)*p}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),p=(o*22+a*4)*Du*2/512+c*14+u*1.3+f*.62,h=(o*19+a*7)*Du*2/512+c*11+u*2.2,g=p+.31*rr(p)+.33*pn(h-p);e[l]=t()*255,e[l+1]=Nt(125+pn(g)*83+rr(2*g+.7)*25+pn(h)*27,0,255),e[l+2]=(c*.57+u*.31+f*.12)*255,e[l+3]=183}for(let o=0;o<3100;o++){let a=t()*512|0,l=t()*512|0,c=.7+3.4*t()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(e[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*t())}let s=new en(e,512,512,ei);return s.wrapT=s.wrapS=tn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Be,s.minFilter=nn,s.needsUpdate=!0,s}var ob=[.963,.963,1.036,.906,.897];function ab(i){let t=1.42*pn(.039*i)+.47*pn(.102*i);return[-2.65+t+.84*pn(.061*i),2.65+t-.76*pn(.084*i),-6.02+1.82*pn(.026*i+.9)+.63*pn(.124*i+.21),6.13+1.78*pn(.043*i+2.45)+.74*rr(.112*i),3.6*pn(.031*i+.17)+.56*rr(.106*i)]}function lb(i){let{width:t,data:e}=i.image,n=new Uint8Array(t*t*4),r=t-1,s=(a,l,c,u)=>Nt(128+(e[a+c]-e[l+c])*u,0,255);for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=4*(a*t+l),u=4*(a*t+(l-1&r)),f=4*(a*t+(l+1&r)),p=4*((a-1&r)*t+l),h=4*((a+1&r)*t+l);n[c]=s(f,u,1,1.43),n[c+1]=s(h,p,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(h,p,3,.72)}let o=new en(n,t,t,ei);return o.wrapS=o.wrapT=tn,o.anisotropy=4,o.minFilter=nn,o.magFilter=Be,o.generateMipmaps=!0,o.needsUpdate=!0,o}function cb(i,t){let e=new ye({roughness:.97,vertexColors:!0}),n={value:0},r=lb(i),s=new qs().load("sand.webp",()=>{n.value=1});return s.wrapT=s.wrapS=dr,s.anisotropy=8,e.onBeforeCompile=o=>{o.uniforms.driftAtlas={value:i},o.uniforms.sandPhoto={value:s},o.uniforms.driftSlopes={value:r},o.uniforms.photoReady=n,o.uniforms.coast=t,o.vertexShader=`
   ${dc}
   uniform vec2 coast;
   varying float vToSurf;
   attribute vec4 grooves;
   attribute float skid;
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
  `+o.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vDrift=vec4(position.x,-position.z,uv);
   vGrooves=grooves;
   vSkid=skid;
   vToSurf=coast.x>.5?swash(-position.z,coast.y)-uv.x:100.;
  `),o.fragmentShader=`
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
   uniform sampler2D driftAtlas,sandPhoto,driftSlopes;
   uniform float photoReady;
   uniform vec2 coast;
   varying float vToSurf;
   // Each pair contributes a cut, an upturned edge and a signed distance
   // from the nearest tyre centre. Width varies with churn and speed.
   vec3 sandTrack(float d,float width,float wear,float widthAA){
    float off=abs(d)-width;
    float cut=1.-smoothstep(.083,.24+widthAA,abs(off));
    float lip=1.-smoothstep(.018,.14+widthAA,abs(abs(off)-.235));
    return vec3(cut*wear,lip*wear,off);
   }
  `+o.fragmentShader.replace("#include <color_fragment>",`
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
   // Compact damp sand stains the high-tide line. A much narrower
   // reflecting film tracks the current swash all the way around corners.
   float strand=coast.x*smoothstep(-6.,1.,q+2.2*loose+3.2*cloud+.45*rough);
   float film=1.-smoothstep(.12,3.9,vToSurf+1.13*loose+.41*rough);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.91,1.14,1.46),coast.x);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.53,.535,.56),strand)*(1.-.24*film);
   // Heights in metres. Layer broad corrugations, ridges and wind-carved
   // crests, retaining fine sand and gravel relief only under the camera.
   float relief=.043*banks+.036*road*(.52*threads+.22*broken)-.046*cut+.022*lip+.006*tread;
   relief+=.006*rough+.008*(rip.b-.5);
   relief*=1.-smoothstep(44.,105.,viewDist);
   relief*=1.-.48*strand-.45*film;
  `).replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor,.49+.18*rough,strand);
   roughnessFactor=mix(roughnessFactor,.152+.07*rough,film);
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
   normal=normalize(normal-(slopeView-dot(normal,slopeView)*normal)*(1.-.49*strand-.42*film));
   if(strand>0.){
    vec3 ray=normalize(vViewPosition);
    float grazing=pow(1.-clamp(dot(normal,ray),0.,1.),4.);
    vec3 skyRay=reflect(-ray,normal);
    float sparkle=pow(max(0.,dot(skyRay,mat3(viewMatrix)*vec3(.692,.478,-.544))),126.);
    totalEmissiveRadiance+=vec3(.34,.57,.78)*grazing*(.06*strand+.47*film)
                      +vec3(1.,.83,.57)*sparkle*(.045*strand+.74*film);
   }
  `)},e}function Gl(){let i=[],t=[],e=[],n=new Map;function r(c,u,f,p,h=1){let g=i.length/3,v=n.get(p);return v||(v=new ie(p),n.set(p,v)),i.push(c,u,f),t.push(v.r*h,v.g*h,v.b*h),g}function s(c,u,f,p){e.push(c,u,f,c,f,p)}function o(c,u,f,p,h,g=1,v=1){s(r(...c,h,g),r(...u,h,g),r(...f,h,v),r(...p,h,v))}function a(c,u,f,p,h,g,v){let x=c-p/2,d=c+p/2,_=f-g/2,M=f+g/2,m=u+h;o([x,u,M],[d,u,M],[d,m,M],[x,m,M],v,.77),o([d,u,M],[d,u,_],[d,m,_],[d,m,M],v,.77),o([d,u,_],[x,u,_],[x,m,_],[d,m,_],v,.77),o([x,u,_],[x,u,M],[x,m,M],[x,m,_],v,.77),o([x,m,M],[d,m,M],[d,m,_],[x,m,_],v)}function l(c){let u=new ue;u.setAttribute("position",new oe(i,3)),u.setAttribute("color",new oe(t,3)),u.setIndex(e),u.computeVertexNormals();let f=new ee(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>e.push(c,u,f)}}var _r=[0];for(let i=1;i<=40;i++)_r.push(i*.3);for(let i=1;i<=7;i++)_r.push(12+i*6/7);for(let i=1;i<=72;i++)_r.push(18+i*1.75);for(let i=1;i<=31;i++)_r.push(144+i*2.4);for(let i=1;i<=6;i++)_r.push(218.4+i*3.6);for(let i=1;i<=12;i++)_r.push(240+8*2**i);_r.unshift(..._r.slice(1).reverse().map(i=>-i));var fb=_r.filter(i=>i<48);function*ub(i,t,e,n){let r=n?fb:_r,s=r.length,o=t/2,a=new ue,l=s*(o+1),c=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*4),p=new Float32Array(l),h=new Float32Array(l*3),g=new Uint16Array(o*(s-1)*6),v=0;for(let _=0;_<=o;_++){_%10===0&&(yield);let M=i+_*2,m=fe(M),y=Ze(M),b=n?0:Pi(M),A=ab(M),T=M<500?46:1e3*Math.round(M/1e3),w=bi(M-T)<2.5&&T<=bn;for(let S=0;S<s;S++){let C=r[S],P=bi(C),E=m+C,R=Ct(E,M);if(n&&C>16&&(R-=2.3*_i((C-16)/13)),P<y){let O=0;for(let F=0;F<5;F++){let G=bi(bi(C-A[F])-ob[F]);O=ro(O,_i(1-G/.48)*(F<2?1:.66))}R-=.019*O*_i(y-P)}let N=_*s+S;for(let O=0;O<4;O++)f[N*4+O]=A[O];p[N]=A[4],c[3*N]=E,c[3*N+1]=R,c[3*N+2]=-M,u[2*N]=C,u[2*N+1]=y;let I=.962+(1-_i((P-156)/84))*(.052*rr(E*.19+M*.1)+.079*pn(R*.32+E*.04));if(P>16&&P<178&&b<.95){let O=0;for(let F of[7,17,29]){let G=E+F*.786,V=M+F*.618,H=Ct(G,V)-R;O=ro(O,_i((H/F-.411)/.215))}I*=1-.44*O*_i((P-16)/12)*_i((178-P)/60)}if(w){let O=bi(E-fe(T))-Ze(T)-1.38;I*=1-.64*_i(1-Math.hypot(O*.57,(M-T)*.48))}if(h[3*N]=(.887-.076*b)*I,h[3*N+1]=(.484+.226*b)*I,h[3*N+2]=(.219+.328*b)*I,_&&S){let O=N-s-1,F=N-s,G=N-1,V=!1;if(P>13&&P<240){let H=c[O*3+1]+R,J=c[F*3+1]+c[G*3+1];if(bi(H-J)>.01){let Q=2*Ct((E+c[O*3])*.5,M-1);V=bi(H-Q)>bi(J-Q)}}V?(g[v++]=O,g[v++]=F,g[v++]=G,g[v++]=F,g[v++]=N,g[v++]=G):(g[v++]=O,g[v++]=F,g[v++]=N,g[v++]=O,g[v++]=N,g[v++]=G)}}}yield,a.setAttribute("position",new ge(c,3)),a.setAttribute("uv",new ge(u,2)),a.setAttribute("color",new ge(h,3)),a.setAttribute("grooves",new ge(f,4)),a.setAttribute("skid",new ge(p,1)),a.setIndex(new ge(g,1)),a.computeVertexNormals();for(let _ of[0,o]){let M=i+_*2;for(let m=0;m<s;m++){let y=_*s+m,b=c[y*3],A=Ct(b-.65,M)-Ct(b+.65,M),T=Ct(b,M+.65)-Ct(b,M-.65),w=1/Math.hypot(A,1.3,T);a.attributes.normal.setXYZ(y,w*A,w*1.3,w*T)}}let x=a.attributes.normal.array;for(let _=0;_<x.length;_+=3){let M=.69*x[_]+.48*x[_+1]-.54*x[_+2],m=_i((.43-M)/.48);h[_]*=1-.42*m,h[_+1]*=1-.43*m,h[_+2]*=1-.21*m}let d=new ee(a,e);return d.receiveShadow=!0,d}function hb(i,t){let e=new zr({vertexColors:!0});return e.onBeforeCompile=n=>{n.uniforms.scree={value:i},n.uniforms.coast=t,n.vertexShader=`varying vec3 vButte;
`+n.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vButte=position;
  `),n.fragmentShader=`varying vec3 vButte;uniform vec2 coast;uniform sampler2D scree;
`+n.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float horizonFade=smoothstep(520.,760.,length(vViewPosition));
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   if(horizonFade>stipple)discard;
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
   hazeColor=mix(hazeColor,mix(vec3(.81,.85,.846),vec3(.58,.694,.766),smoothstep(8.,138.,vButte.y)),coast.x);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeColor,rHaze*(1.-.17*coast.x));
  `)},e}function Iu(i,t,e,n,r,s,o=!1){let l=t()*6,c=[],u=.32+.54*t(),f=.83+.68*t(),p=t()*.42;for(let _=0;_<34;_++){let M=l+2*Du*(_+.34*t())/34,m=t()**4,y=.93+.078*pn(5*M)+.058*rr(7*M)+t()*.1-.17*m,b=.012*pn(M*3)+.03*t()-.08*m-p*_i((.46+pn(M))*.9);c.push([rr(M)*y,pn(M)*y*f,b,.91+.15*t()-.51*m])}let h=.43+.19*t(),g=da(e*713+n*831|0),v=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[h-.11,.9,10703669],[h-.05,.8,8404528],[h,.81,11757121],[h+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],x;for(let _=0;_<v.length;_++){let[M,m,y]=v[_],b=[],A=_>=2&&_<=6?g:t;for(let T=0;T<34;T++){let[w,S,C,P]=c[T],E=m*(1+ro(0,M)*(u-.66))*(.96+.08*A())*s,R=r*(M+ro(0,M)**2*C)+.34*(g()-.5);if(o){let N=ro(0,M),I=E*(1-.91*N*N),O=[5786692,7496530,7694164,7496272,6509893,8943465][_%6];b.push(i.pt(e+w*I-N*r*.08,R,n+S*I+N*r*.12,O,P*(.84+g()*.32)))}else b.push(i.pt(e+w*E,R,n+S*E,y,P*(.84+g()*.32)))}if(_)for(let T=0;T<34;T++){let w=(T+1)%34;i.quad(x[w],x[T],b[T],b[w])}x=b}let d=o?i.pt(e-r*.08,r,n+r*.12,8877153):i.pt(e,r*(.998-p*.2),n,13074515);for(let _=0;_<34;_++)i.tri(x[_],d,x[(_+1)%34])}function fm(i,t,e,n,r,s,o){let l=t()*6,c=s*(.5+t()*.78),u=i.pt(e,n+c,r,o),f;for(let p=0;p<5;p++){let h=l+p*2*Du/5,g=s*(.69+t()*.52),v=rr(h)*g,x=pn(h)*g,d=i.pt(e+v,n-.31*s,r+x,o,.39);p||(f=d),i.pt(e+.61*v,n+c*(.56+.43*t()),r+.61*x,o,.97+t()*.23)}for(let p=0;p<5;p++){let h=f+p*2,g=f+(p+1)%5*2;i.quad(g,h,h+1,g+1),i.tri(g+1,h+1,u)}}function db(i,t,e,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*t()),c=s*(.05+.84*t()),u=s*(.035+t()*.07),f=rr(a)*c,p=pn(a)*c,h=o%3?12162891:8943681;i.tri(i.pt(e+f*.16-u,n-.09,r+p*.16,h,.3),i.pt(e+f*.16+u,n-.09,r+p*.16+u,h,.42),i.pt(e+f+.18*l,n+l,r+p,h,1.55))}}var ir=1384744,ha=16774104,yr=16733964,Pu=6709849;function pb(i,t,e){let n=fe(t)+e*(Ze(t)+.3),r=Ct(n,t),s=-t,o=(Yi(t+16)-Yi(t-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,ha),i.post(n,r+.79,s,.118,.31,.103,yr),i.post(n,r+.68,s,.111,.11,.105,ir),bi(o)>.0052&&Math.sign(o)===-e){i.post(n,r+.82,s,.084,1.14,.08,Pu);let a=Math.atan(Yi(t-16))+.22*e,l=(c,u,f=0)=>[n+c*rr(a)-f*pn(a),r+u,s+c*pn(a)+f*rr(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),ha),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),ir);for(let c of[-.52,.52]){let u=c+e*.49,f=c+e*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-e*.57,1.71,.023),l(u-e*.57,1.71,.023),16763941),i.panel(l(u-e*.57,1.71,.023),l(f-e*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(t%60===0){i.post(n,r+.75,s,.056,3.52,.056,ir);let a=(u,f)=>{let p=Nt((u-3.52)*1.42,0,1),h=Nt((u-1.21)/3,0,1);return[n+e*(f?.85-p*p*.8:.018),r+u,s+.11*pn(4*h+t)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[ir,ha,ir,yr,ha,yr,yr,yr,yr,yr];for(let u=1;u<l.length;u++){let f=l[u-1],p=l[u];i.panel(a(f,0),a(f,1),a(p,1),a(p,0),c[u-1])}}}function mb(i,t,e){let n=fe(t),r=Ct(n,t),s=Ze(t)+1.38,o=ro(r,Ct(n-s,t),Ct(n+s,t))+7.35,a=-t;for(let c of[-1,1]){let u=n+c*s,f=Ct(u,t)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,ir),i.post(u,f-.94,a,1.39,1.19,1.19,ir),i.post(u,f-.94,a,1.13,1.38,.86,Pu),i.post(u,f+.44,a,1.11,.84,.85,yr);for(let p=0;p<3;p++){let h=f+1.54+p*.66;i.panel([u-.51,h,a+.41],[u+.51,h+.41,a+.41],[u+.51,h+.72,a+.41],[u-.51,h+.31,a+.41],ha)}for(let p of[-1,1])i.post(u+p*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let p of[-1,1]){let h=u+c*p*1.39;i.post(h,Ct(h,t)-.7,a,.056,o-Ct(h,t)+3.4,.056,Pu),i.post(h,Ct(h,t)-.7,a,.161,.884,.161,ir),i.panel([h,o+1.41,a],[h+c*1.53,o+1.16,a-.43],[h+c*1.53,o+2.11,a-.43],[h,o+2.7,a],p>0?yr:ir)}}i.post(n,o,a,2*s+1.05,1.91,1.04,ir),i.post(n,o-.11,a,2*s+1.05,.12,1.04,yr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,Pu),i.post(n,o-.17,a,2*s+.25,.07,.77,ir);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,ha);if(!e.has(t)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(t===46?"DUST RIOT   /   START":t===bn?"FINISH":t/1e3+" KM    /    DUST RIOT",512,62,950);let f=new Un(c);f.colorSpace=Ye,f.anisotropy=4,e.set(t,new ze({map:f}))}let l=new ee(new Ie(rb(13.5,2*s-5.3),1.69),e.get(t));return l.position.set(n,o+.945,a+.556),l}function kd(i,t,e,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],p;for(let h=0;h<=o;h++){let g=t+h*s,v=Ze(g)+r+.48*pn(h*.87),x=fe(g)+e*v,d=-g,_=Ct(x,g),M=h===u||h===o,m=.92-.36*n()-(M?.83:0),y=e*(.21*n()+(M?.57:0)),b=f.map(([A,T])=>[x+y*T-e*(A+.08),_+m+T,d+.18*T]);if(M||(i.post(x,_-.81,d,.143,m+1.23,.171,a),i.post(x,_+m+.306,d,.167,.095,.197,c),i.post(x-e*.134,_+m-.034,d,.142,.068,.072,2696997)),h&&h!==u+1){let A=n()>.5;for(let T=1;T<b.length;T++){let w=T===9||T===4?a:A&&T>5?c:l;i.panel(p[T-1],b[T-1],b[T],p[T],w,.64+.31*n(),.75+.33*n())}}p=b}}function gb(i){let t=new ye({vertexColors:!0,roughness:.92,side:Me});return t.onBeforeCompile=e=>{e.uniforms.wearAtlas={value:i},e.vertexShader=`varying vec3 vSurface;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vSurface=position;
  `),e.fragmentShader=`varying vec3 vSurface;uniform sampler2D wearAtlas;
`+e.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 local=vec2(vSurface.x*.76+vSurface.z*.63,vSurface.y-.12*vSurface.z);
   vec4 corrosion=texture2D(wearAtlas,local*vec2(.42,.13));
   vec4 grit=texture2D(wearAtlas,local*vec2(2.9,2.38));
   float gritAmount=.64*corrosion.b+.28*grit.b+.08*grit.r;
   float metal=1.-smoothstep(.017,.115,abs(diffuseColor.r-diffuseColor.g));
   float rust=smoothstep(.58,.71,gritAmount)*metal;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.055,.016),rust*.82);
   diffuseColor.rgb*=.47+.93*gritAmount+.11*grit.r;
  `)},t}function xb(i,t,e,n){let r=Gl(),s=da(38708+i),o=n?0:Pi(i),a=i<2e3||i>5900&&i<8100,l=!1;if(n){let u=i+t*s(),f=fe(u)-205-77*s(),p=84+81*s()+43*pn(u/211);Iu(r,s,f,-u,p,69+s()*33,!0),Iu(r,s,f+61,-u-43,43+s()*45,36+s()*19,!0),s()<.74&&Iu(r,s,fe(u)-117-s()*24,-u+26,23+s()*38,19+s()*14),l=!0}else for(let u of[-1,1])if(o<.5&&s()<(a?.81:.24)){let f=i+s()*t,p=fe(f)+u*(a?164+s()*51:184+s()*65),h=a?41+s()*44:22+s()*26,g=a?2+Math.floor(s()*3):2;for(let v=0;v<g;v++){let x=p+u*s()*25,d=-f+s()*90-45,_=v===0?34+s()*19:14+s()*19;Iu(r,s,x,d,h*(1-v*.17)+s()*3,_),l=!0}}if(!l)return null;let c=r.finish(e);return c.castShadow=c.receiveShadow=!1,c.name="Skyline "+i,c}function*vb(i,t,e,n,r){let s=Gl(),o=da(i+9476),a=da(8517+i),l=[],c=r?0:Pi(i),u=i<2e3||i>5900&&i<8100,f=da(11689+i*23);i>=0&&i<bn&&c<.65&&(i===0?(r||kd(s,19,1,f),kd(s,74,-1,f)):f()<(u?.67:.32)&&kd(s,i+7+f()*67,!r&&f()>.5?1:-1,f));for(let p of r?[-1]:[-1,1]){for(let h=0;h<t;h+=12){let g=i+h;g>=0&&g<=bn&&bi(g-46)>4&&bi(g-1e3*Math.round(g/1e3))>3&&pb(s,g,p)}yield;for(let h=0;h<48;h++){h%16===0&&(yield);let g=i+o()*t,v=Ze(g)+.78+o()**2*19,x=fe(g)+v*p,d=.11+o()**2*(v<Ze(g)+4?.29:.76);if(h%3===0&&c<.8){let _=2+o()*3;for(let M=0;M<_;M++){let m=x+o()-.5,y=g+o()-.5;db(s,o,m,Ct(m,y)-.045,-y,.15+o()*.77)}}else if(c<.5||o()>.57){let _=1+o()*2.3;for(let M=0;M<_;M++){let m=x+o()-.5,y=g+o()-.5;fm(s,o,m,Ct(m,y)-d*.21,-y,d,o()>.42?10049332:12748883),d*=.47}}}}if(c<.7)for(let p=0;p<28;p++){p===14&&(yield);let h=i+a()*t,g=(r||a()>.5?-1:1)*(Ze(h)-1.73+a()*5.26),v=.047+a()**2*.102,x=5+a()*12;for(let d=0;d<x;d++){let _=h+(a()-.5)*4.3,M=fe(_)+g+a()+a()-1,m=v*(.21+.81*a()**2);fm(s,a,M,Ct(M,_)-m*.34,-_,m,a()>.41?9133888:11501914)}}for(let p=Math.ceil(i/1e3)*1e3;p<i+t;p+=1e3)p>=0&&p<=bn&&l.push(mb(s,p===0?46:p,n));return yield,l.push(s.finish(e)),l}function um(i){let t={value:new Xt},e=sb(),n=cb(e,t),r=hb(e,t),s=gb(e),o=120,a=new Map,l=new Map,c=new Map,u=new Map,f=!1;function*p(g,v){let x=g*o,d=yield*ub(x,o,n,v),_=yield*vb(x,o,s,l,v);return[d,..._]}function h(g){g&&(i.remove(g),g.geometry.dispose())}return(g,v=fe(g),x=!1,d=0)=>{let _=Math.floor(g/o),M=f!==x;f=x,t.value.set(x?1:0,d);for(let[T,w]of a)if(M||T<_-3||T>_+6){for(let S of w)h(S);a.delete(T)}for(let T of u.keys())(M||T<_-3||T>_+6)&&u.delete(T);for(let[T,w]of c)(M||T<_-4||T>_+9)&&(h(w),c.delete(T));let m=v-fe(g),y=Math.sign(m)*ro(0,bi(m)-20)*_i((bi(m)-20)/20);for(let T=_-4;T<=_+9;T++){if(!c.has(T)){let S=xb(T*o,o,r,x);c.set(T,S),S&&i.add(S)}let w=c.get(T);w&&(w.position.x=y)}let b=0,A;for(let T=_-3;T<=_+6;T++)if(!a.has(T)){u.has(T)||u.set(T,p(T,x));let w=u.get(T),S;do{if(T>_+3){if(b||(A=performance.now()+2),b>=2&&performance.now()>=A)return;b++}S=w.next()}while(!S.done);a.set(T,S.value),i.add(...S.value),u.delete(T)}}}function hm(i){let t=new zr({vertexColors:!0,side:Me});t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`
   #include <fog_fragment>
   #ifdef USE_FOG
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   if(smoothstep(158.,258.,vFogDepth)>stipple)discard;
   #endif
  `)};let e=new Map,n;function r(s){let o=Gl(),a=[];for(let{s:c,d:u,type:f,q:p,seed:h,hostile:g}of s){let v=fe(c)+u*(Ze(c)+p),x=Ct(v,c),d=-c;if(f===3){let _=g?16724241:2630438;o.post(v,x-.23,d,.077,4.24,.077,6246982);for(let M=0;M<5;M++){let m=b=>[v+.37*u*b,x+3.99-.048*b,d+.16*Math.sin(b*1.5)],y=b=>{let A=m(b);return A[1]-=.99-.12*b+b%2*.16,A};o.panel(y(M),y(M+1),m(M+1),m(M),M===1?16376747:_,.55,1.22)}for(let M=0;M<3;M++)o.post(v,x+M*.32,d,.14,.17,.14,_)}else if(f)f===1?lm(o,v,x,d,-u*1.14,h):cm(o,v,x,d,h*2.39,h);else{let _=g?Gl():null;if(im(o,v,x,d,-u*(.71+.27*Math.sin(h)),h,_),_){let M=_.finish(t);M.position.fromArray(_.pivot),M.geometry.translate(-M.position.x,-M.position.y,-M.position.z),M.userData={d:u,s:c},a.push(M)}}}let l=o.finish(t);for(let c of a)l.add(c);return i.add(l),l}return(s,o,a)=>{let l=Math.floor(s/60);for(let[c,u]of e)(c<l-1||c>l+6||n!==o)&&(u&&(i.remove(u),u.traverse(f=>f.geometry.dispose())),e.delete(c));n=o;for(let c=l-1;c<=l+6;c++){if(!e.has(c)){let f=Is[+o].pieces.filter(p=>Math.floor(p.s/60)===c);e.set(c,f.length?r(f):null)}let u=e.get(c);if(u){u.visible=c*60<=s+260,u.castShadow=c*60<s+68;for(let f of u.children){let p=a.throws?.find(v=>v.s===f.userData.s+3),h=p?a.t-p.at:0,g=Math.sin(Math.min(1,Math.max(0,h)/.68)**.65*Math.PI);f.rotation.z=f.userData.d*g*1.48,f.rotation.x=.45*g}}}}}function pa(i,t){let e=Is[+!!i.beach].ambushes[t.id],n=fe(e.s)+e.d*(Ze(e.s)+1.95+.45*Math.sin(e.seed)),r=Ct(n,e.s)+1.92,s=i.t-t.at,o=Nt(s/1.35,0,1),a=t.x,l=Ct(a,t.s)+.06,c=-t.s;return{age:s,u:o,x:n+(a-n)*o,y:r+(l-r)*o+19*o*(1-o),z:-e.s+(c+e.s)*o,tx:a,ty:l,tz:c}}var{cos:Vd,sin:Hl,PI:yb,max:hT,min:_b}=Math,dm=1.35,pm=2.6;function bb(i){let t=new Ie(2*pm,2*pm,14,14),e=t.attributes.position;t.rotateX(-yb/2);let n={value:0},r=new me({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{age:n},vertexShader:`
   varying vec2 q;
   void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
   uniform float age;
   varying vec2 q;
   void main(){
    float d=length(q);
    if(d>1.)discard;
    float pulse=.5+.5*cos(19.*age);
    float rim=smoothstep(.87,.925,d);
    float fizz=sin(q.x*27.+q.y*19.)*.06+sin(q.y*36.+sin(q.x*15.))*.07;
    if(age<1.35){
     float ticks=step(.39,fract(atan(q.y,q.x)*2.546+age*.43));
     float countdown=1.-smoothstep(.021,.056,abs(d-(1.-age/1.35)));
     float light=max(countdown,rim*ticks);
     gl_FragColor=vec4(mix(vec3(1.,.031,.002),vec3(1.,.73,.095),light),max(.16+.19*pulse,max(rim,countdown)));
    }else{
     float burn=age-1.35;
     float edge=d+fizz;
     float flame=smoothstep(.34,.71,edge)*(.67+.33*sin(22.*burn+q.x*13.));
     gl_FragColor=vec4(mix(vec3(.055,.016,.004),vec3(1.,.17,.002),flame),
       (1.-smoothstep(.72,1.,edge))*(1.-smoothstep(2.5,3.,burn))*.82);
    }
    #include <colorspace_fragment>
   }`}),s=new ee(t,r);s.renderOrder=2,i.add(s);let o,a,l;return{marker:s,update({tx:c,ty:u,tz:f,age:p}){if(s.visible=!0,c!==o||f!==a||u!==l){s.position.set(c,u,f);for(let h=0;h<e.count;h++)e.setY(h,Ct(c+e.getX(h),-f-e.getZ(h))-u+.09);e.needsUpdate=!0,t.computeBoundingSphere(),o=c,a=f,l=u}n.value=p}}}function Mb(i){let t=[[0,-.29],[.116,-.29],[.139,-.254],[.139,-.186],[.139,.016],[.139,.072],[.055,.135],[.055,.283],[.067,.3],[.034,.321],[.028,.416],[0,.42]],e=new vi(t.map(s=>new Xt(...s)),12),n=[];for(let s=0;s<e.attributes.position.count;s++){let o=s%t.length,a=new ie(o>=9?16755252:o===4||o===3?16761945:o===8?13996355:3232314);n.push(a.r,a.g,a.b)}e.setAttribute("color",new oe(n,3));let r=new ee(e,new ye({vertexColors:!0,roughness:.21,metalness:.26}));return i.add(r),r}function wb(i){let t=new on().copy(new Ie(2,2)),e=f=>{let p=new Oe(new Float32Array(768),4).setUsage(ve);return t.setAttribute(f,p),p},n=e("place"),r=e("fx"),s=new Uint8Array(16384),o=12;for(let f=0;f<s.length;f++)s[f]=(o=Math.imul(o,1664525)+1013904223>>>0)>>>24;let a=new en(s,128,128,Ni);a.generateMipmaps=!0,a.magFilter=Be,a.minFilter=nn,a.wrapS=a.wrapT=tn,a.needsUpdate=!0;let l=new me({uniforms:{tile:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec4 place,fx;
   varying vec2 q;
   varying vec4 data;
   void main(){
    vec4 eye=viewMatrix*vec4(place.xyz,1.);
    q=position.xy;data=fx;
    data.w*=smoothstep(.65,2.6,-eye.z);
    eye.xy+=place.w*q*vec2(1.,fx.x>1.5?1.67:1.);
    gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`
   uniform sampler2D tile;
   varying vec2 q;
   varying vec4 data;
   void main(){
    if(dot(q,q)>1.)discard;
    vec2 p=q*vec2(.029,.017)+vec2(data.y,data.y-data.z*.085);
    float curl=texture2D(tile,p).r-.5;
    float rough=texture2D(tile,p*3.7+curl*.011).r-.5;
    float noise=.47*curl+.26*rough+.115*(texture2D(tile,p*11.).r-.5);
    float r=length(q);
    if(data.x<.5){
     float shade=.44+.22*q.y+.3*noise;
     gl_FragColor=vec4(mix(vec3(.008,.007,.009),vec3(.27,.196,.143),shade*shade),
       data.w*(1.-smoothstep(.21,.91,r+noise)));
    }else{
     float edge=r+noise;
     if(data.x>1.5)edge+=.30*q.y+abs(q.x)*.32+curl*q.y*.2;
     vec3 color=mix(vec3(1.,.055,.001),vec3(1.,.55,.019),1.-smoothstep(.08,.72,edge));
     color=mix(color,vec3(1.,.99,.71),1.-smoothstep(.07,.42,edge));
     gl_FragColor=vec4(color,data.w*max(.28*(1.-r),1.-smoothstep(.33,.85,edge))*(1.-smoothstep(.75,1.,r)));
    }
    #include <colorspace_fragment>
   }`}),c=new ee(t,l);c.renderOrder=5,c.frustumCulled=!1,i.add(c);let u=0;return{add(f,p,h,g,v,x,d,_){u>=192||_<=0||(n.setXYZW(u,f,p,h,g),r.setXYZW(u++,v,x,d,_))},flush(){c.visible=u>0,t.instanceCount=u,u&&(n.needsUpdate=r.needsUpdate=!0),u=0}}}function mm(i){let t=new Ee,e=[];t.name="Roadside ambush",t.visible=!1,i.add(t);let n;return(r,s,o)=>{if(t.visible=!1,!r.throws?.length)return;let a=0;for(let l of r.throws){if(a>=3||l.s-s.s>150||l.s-s.s<-34)continue;let c=pa(r,l);if(c.age<0||c.age>=dm+3)continue;t.visible=!0,n??=wb(t);let u=e[a]??={ring:bb(t),object:Mb(t)};a++,u.ring.update(c);let{x:f,y:p,z:h,tx:g,ty:v,tz:x,age:d}=c,_=d-dm,M=u.object;if(M.visible=_<0,_<0){M.position.set(f,p,h),M.rotation.set(d*5.2,l.id*.52,d*6.17);let m=M.localToWorld(new W(0,.403,0));for(let y=11;y>0;y--){let b=y*.028;if(b>d)continue;let A=pa(r,{...l,at:l.at+b});n.add(A.x,A.y+b*1.47,A.z,.13+.034*y,0,y*.22,d,.53*(1-y/12)),n.add(A.x,A.y+b,A.z,.39-y*.021,1,y*.11,d,1-y/12)}n.add(m.x,m.y+.124,m.z,.39,2,l.id,d,1),n.add(f,p,h,.89,1,.13,d,.24)}else{let m=_b(1,(3-_)*2.4);for(let y=0;y<12;y++){let b=(_*.69+y/12)%1;b>_*.69||n.add(g+b*b*2.1+Hl(43*y)*.75,v+.51+5.6*b,x+Vd(11*y)*.72,1.12+b*1.39,0,y*.37,_,.75*(1-b)*m)}for(let y=0;y<15;y++){let b=y*2.4,A=Math.sqrt(y/15)*2.33,T=g+A*Hl(b),w=x+A*Vd(b),S=(1.31-A*.22+.16*Hl(y+18*_)+.13*Hl(y*13+7*_))*m;n.add(T,Ct(T,-w)+S*.58,w,S,2,y*.31,_,.99)}for(let y=0;y<20;y++){let b=(_+y*.05)%1,A=y*2.4;b>_||n.add(g+Hl(A)*(1+b)+b,v+.37+b*2.79,x+Vd(A)*(1+b),.043,1,y,_,(1-b)*m)}_<.32&&n.add(g,v+.68,x,1.62+_*6,1,0,_,1-_/.32)}}for(let l=a;l<e.length;l++)e[l].ring.marker.visible=e[l].object.visible=!1;n?.flush()}}function Sb(){let e=new Uint8Array(262144),n=new Float32Array(256*256),r=1681,s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,o=Float32Array.from({length:256*256},s);function a(c,u,f){let p=c|0,h=u|0,g=c-p,v=u-h,x=g*g*(3-2*g),d=v*v*(3-2*v),_=p&f,M=p+1&f,m=(h&f)*256,y=(h+1&f)*256;return(o[m+_]*(1-x)+o[m+M]*x)*(1-d)+(o[y+_]*(1-x)+o[y+M]*x)*d}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=u+c*256,p=a(u/32,c/32,7),h=a(u/16,c/16,15),g=a(u/8,c/8,31),v=a(u/4,c/4,63),x=a(u/2,c/2,127);n[f]=p+.58*h+.31*g+.155*v+.072*x+.033*o[f],e[f*4+2]=255*(.35*p+.26*h+.19*g+.11*v+.06*x+.03*o[f]);let d=u/8+.53*h,_=c/8+.47*p,M=8,m=8;for(let y=(_|0)-1;y<=(_|0)+1;y++)for(let b=(d|0)-1;b<=(d|0)+1;b++){let A=(b&31)+(y&31)*32,T=d-b-o[A],w=_-y-o[A+1324],S=T*T+w*w;S<M?(m=M,M=S):S<m&&(m=S)}e[f*4+3]=255*Math.max(0,1-(Math.sqrt(m)-Math.sqrt(M))*4.7)}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=(u+c*256)*4;e[f]=fi.clamp(128+345*(n[(u+1&255)+c*256]-n[(u-1&255)+c*256]),0,255),e[f+1]=fi.clamp(128+345*(n[u+(c+1&255)*256]-n[u+(c-1&255)*256]),0,255)}let l=new en(e,256,256);return l.generateMipmaps=!0,l.minFilter=nn,l.magFilter=Be,l.wrapS=l.wrapT=tn,l.needsUpdate=!0,l}function Tb(){let i=[-1.25,-.5,0,.25],t=[-1.25,-.5,-.125],e=[];for(let f=0;f<16;f+=.125)t.push(f);for(let f=.5;f<16;f+=.5)i.push(f);for(let f=16;f<34;f++)i.push(f),t.push(f);for(let f=34;f<94;f+=2.5)i.push(f),t.push(f);let n=[94,102,110,118,126,134,142,150,158,172,186,208,246,320,450,660,920,1200,1600];i.push(...n),t.push(...n);for(let f=-1600;f<-128;f+=128)e.push(f);for(let f=-128;f<-32;f+=4)e.push(f);for(let f=-32;f<-9;f++)e.push(f);for(let f=-9;f<15;f+=.125)e.push(f);for(let f=15;f<96;f++)e.push(f);for(let f=96;f<224;f+=2)e.push(f);for(let f=224;f<480;f+=8)e.push(f);e.push(480,520,576,640,768,960,1200,1600);let r=new ue,s=[],o=[0],a=e.map(f=>f>=-9&&f<=15?t:i);for(let f of a)o.push(o.at(-1)+f.length);let l=new Float32Array(o.at(-1)*3);for(let f=0;f<e.length;f++){let p=a[f],h=o[f];for(let _=0;_<p.length;_++)l[3*(h+_)]=p[_];if(!f)continue;let g=a[f-1],v=o[f-1],x=0,d=0;for(;x<g.length-1||d<p.length-1;)(g[x+1]??1/0)<=(p[d+1]??1/0)?(s.push(v+x,v+x+1,h+d),x++):(s.push(v+x,h+d+1,h+d),d++)}let c=new ge(l,3).setUsage(ve);r.setAttribute("position",c),r.setIndex(s);let u;return{geo:r,move(f){let p=Math.floor(f/8)*8;if(p!==u){u=p;for(let h=0;h<e.length;h++){let g=p+e[h],v=fe(g);for(let x=o[h];x<o[h+1];x++)l[3*x+1]=v,l[3*x+2]=g}c.needsUpdate=!0}}}}var Ab=`
uniform float seconds;
varying vec3 vSea;
varying vec3 vSurf;
varying vec4 vBow;
uniform vec4 wheel[4];
uniform vec2 heading[4];
uniform int wetCount;
${dc}
// Swept U-shaped pressure wave. The front is rounded, with a spreading
// outer arm, a narrow inner arm, and a trough in the displaced water.
// Return height and carry the slope to the fragment shader for smooth
// reflections even when the pressure front is moving across grid cells.
float pushWater(vec2 delta,vec2 drive,float side,float power,float t){
 float along=dot(delta,drive);
 if(along>1.55||along< -6.2)return 0.;
 vec2 outwards=vec2(drive.y,-drive.x)*side;
 float lateral=dot(delta,outwards);
 if(lateral< -1.25||lateral>4.4)return 0.;
 float tail=max(0.,-along-.20),nose=max(0.,along+.20);
 float distanceToAxle=max(.001,length(vec2(nose,lateral)));
 float outside=smoothstep(-.65,.12,lateral);
 float slope=mix(.045,.39,outside);
 float wakeLife=1.-smoothstep(.05,mix(1.6,5.9,outside),tail);
 float amplitude=power*wakeLife*mix(.46,1.,outside);
 float kink=.036*sin(8.*along+t*11.+side)+.021*sin(17.*lateral+t*7.);
 float rho=distanceToAxle-(.81+tail*slope+kink);
 float width=.285+.082*tail;
 float u=rho/width;
 float rim=exp2(-1.35*u*u);
 float hollow=exp2(-6.2*(rho+.48)*(rho+.48));
 float height=amplitude*(.37*rim-.104*hollow);
 vec2 outwardSlope=drive*(nose/distanceToAxle+(along<-.2?slope:0.))+outwards*lateral/distanceToAxle;
 float derivative=amplitude*(-.692*rim*u/width+.894*hollow*(rho+.48));
 vBow.xy+=outwardSlope*derivative;
 vBow.z=max(vBow.z,amplitude*rim);
 vBow.w=max(vBow.w,amplitude*hollow);
 return height;
}
void main(){
 float s=position.z,t=seconds;
 float edge=swash(s,t);
 float dist=position.x;
 float q=dist+edge;
 float offshore=smoothstep(25.,205.,q);
 float x=mix(position.y+q,dist+7.,offshore);
 // Breakers travel inland. Each component has its own heading and frequency.
 // Shoreward shoaling steepens the crest but attenuates its height in the wash.
 float reach=1.-smoothstep(88.,212.,abs(s+cameraPosition.z));
 float w=mix(q,x,offshore);
 float u=.382*w+1.87*t+.064*s+1.05*sin(.094*s-.36*t);
 float v=.64*w+2.46*t-.145*s+.5*sin(.053*s+.4*t);
 float h=.182*x+.053*s+1.32*t;
 float crest=sin(u)+.32*sin(2.*u-1.35);
 float swell=.29*crest+.128*sin(v)+.23*sin(h);
 float surf=smoothstep(.05,12.,dist)*(1.-smoothstep(92.,156.,dist))*reach;
 float level=mix(waterY(s,t),-.38,smoothstep(.1,26.,dist));
 float y=level+.024+surf*max(swell,-dist*.041);
 vBow=vec4(0.);
 if(dist>-.5&&dist<21.&&wetCount>0){
  float lift=0.;
  for(int i=0;i<4;i++){
   if(i>=wetCount)break;
   vec2 delta=vec2(x,s)-wheel[i].xy;
   if(dot(delta,delta)<56.)lift+=pushWater(delta,heading[i],wheel[i].z,wheel[i].w,t);
  }
  y+=max(lift,-max(.0,y+.055*q-.012));
 }
 vSea=vec3(x,y,-s);
 vSurf=vec3(dist,surf*crest,surf*sin(v));
 gl_Position=projectionMatrix*viewMatrix*vec4(vSea,1.);
}
`,Eb=`
uniform sampler2D chop;
uniform float seconds;
varying vec3 vSea;
varying vec3 vSurf;
varying vec4 vBow;
void main(){
 vec3 eye=cameraPosition-vSea;
 float range=length(eye);
 vec3 V=eye/range;
 float t=seconds;
 vec2 uv=vec2(vSurf.x,-vSea.z);
 vec4 wind=texture2D(chop,uv*vec2(.053,.034)+t*vec2(.126,-.011));
 vec2 warp=.31*(wind.rg-.5);
 vec4 roll=texture2D(chop,uv*vec2(.173,.119)+t*vec2(.205,.027)+warp*.17);
 vec4 micro=texture2D(chop,vec2(uv.x*.68+.31*uv.y,uv.y*.52-uv.x*.34)+warp*.21+vec2(.36,.041)*t);
 float edge=vSurf.x+.46*(wind.b-.5)+.32*(roll.b-.5)+.115*(micro.b-.5);
 vec3 normal=normalize(cross(dFdx(vSea),dFdy(vSea)));
 if(edge<-.13)discard;
 if(normal.y<0.)normal=-normal;
 float bend=clamp(length(vBow.xy)*2.45+vBow.z+vBow.w,0.,1.);
 normal=normalize(mix(normal,normalize(vec3(-vBow.x,1.,vBow.y)),bend*.84));
 float fade=1.-smoothstep(40.,164.,range);
 vec2 ripple=(wind.rg-.5)*.32+(roll.rg-.5)*.185+(micro.rg-.5)*.125;
 normal=normalize(mix(vec3(0.,1.,0.),normal,.67)+vec3(ripple.x,0.,-ripple.y)*(.24+.76*fade));
 vec3 R=reflect(-V,normal);
 vec3 sun=normalize(vec3(42.,29.,-33.));
 float angle=clamp(dot(V,normal),0.,1.);
 float fresnel=.022+.82*pow(1.-angle,5.);
 // Beer attenuation of refracted sand gives way to aquamarine and deep water.
 float thickness=max(0.,edge*.055)/max(.48,angle);
 vec3 bottom=vec3(.58,.375,.192)*(.64+.65*roll.b+.22*micro.r);
 vec3 volume=mix(vec3(.028,.334,.345),vec3(.009,.085,.155),smoothstep(.42,4.3,thickness));
 volume*=.83+.12*wind.b+.21*max(0.,vSurf.y)+.18*max(0.,dot(normal,sun));
 vec3 body=mix(volume,bottom,exp(-thickness*vec3(4.6,2.36,1.83)));
 vec3 sky=mix(vec3(.70,.758,.78),vec3(.089,.31,.55),smoothstep(-.04,.52,R.y));
 float glint=clamp(dot(R,sun),0.,1.);
 vec3 water=mix(body,sky,fresnel)+vec3(1.,.88,.67)*(.29*pow(glint,30.)+3.2*pow(glint,388.));
 // An aerated advancing edge, receding lace and discontinuous whitecaps.
 float rim=1.-smoothstep(.055,.52,abs(edge-.11));
 float wash=1.-smoothstep(.05,3.6,edge);
 float breaker=smoothstep(.69,1.26,vSurf.y+.24*vSurf.z+.46*(wind.b-.5));
 float density=.49*wind.b+.34*roll.b+.17*micro.b;
 float froth=clamp(.83*rim+.57*wash+.84*breaker,0.,1.);
 float coverage=smoothstep(.56,.88,froth+1.36*(density-.45)+.28*roll.a+.19*micro.a);
 float foam=clamp(coverage+froth*.24+.42*rim,0.,1.)*smoothstep(-.13,.02,edge);
 vec3 white=vec3(.864,.944,.924)*(.68+.22*micro.b+.18*roll.a+.16*max(0.,dot(normal,sun)));
 // Turquoise moving shoulder and aeration on the highest ridge. Darken
 // the trough behind the tire so it remains visible through shore foam.
 float lip=smoothstep(.045,.75,vBow.z);
 float bubbles=smoothstep(.24,.72,vBow.z+.64*(density-.47)+.18*roll.a);
 foam=max(foam*(1.-.76*clamp(vBow.w,0.,1.)),bubbles*.92);
 water=mix(water,vec3(.052,.455,.477),.46*lip);
 water*=1.-.47*clamp(vBow.w,0.,1.);
 water=mix(water,white,foam);
 float haze=1.-exp(-range*range*.000009);
 gl_FragColor=vec4(mix(water,vec3(.598,.731,.782),haze),1.);
 #include <colorspace_fragment>
}
`;function gm(i){let t,e,n=Array.from({length:4},()=>new Fe),r=Array.from({length:4},()=>new Xt);return(s,o,a,l=[])=>{if(!a){t&&(t.visible=!1);return}if(!t){e=Tb();let u=new me({vertexShader:Ab,fragmentShader:Eb,side:Me,uniforms:{chop:{value:Sb()},seconds:{value:0},wheel:{value:n},heading:{value:r},wetCount:{value:0}}});t=new ee(e.geo,u),t.name="Tidal shelf",t.frustumCulled=!1,i.add(t)}t.visible=!0,e.move(s),t.material.uniforms.seconds.value=o;let c=0;for(let u=0;u<2;u++)for(let f of l){if(c===4)break;if(!f.front||!!f.local!=(u===0)||f.power<=0)continue;let p=f.power*fi.smoothstep(f.reach,0,.39)*(1-fi.smoothstep(f.reach,12.5,16))*(1-fi.smoothstep(Math.abs(f.s-s),4,7));p<=0||(n[c].set(f.x,f.s,f.side,p),r[c].set(f.dx,f.ds),c++)}t.material.uniforms.wetCount.value=c}}var{min:Gd,max:xm,floor:Cb}=Math;function Rb(){let t=new Uint8Array(4096),e=245;for(let r=0;r<t.length;r++)t[r]=(e=Math.imul(e,1664525)+1013904223>>>0)>>>24;let n=new en(t,64,64,Ni);return n.wrapS=n.wrapT=tn,n.generateMipmaps=!0,n.magFilter=Be,n.minFilter=nn,n.needsUpdate=!0,n}function vm(i){let t;return(e,n,r,s,o)=>{!t&&s&&(t=Ib(i)),t?.(e,n,r,s,o)}}function Ib(i){let t=[192,192,640,2560],e=[0,192,384,1024],n=3584,r=new Uint32Array(8),s=729,o=()=>((s=Math.imul(s,1664525)+1013904223>>>0)>>>0)/4294967296,a=new on;a.setAttribute("position",new oe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);function l(b){let A=new Oe(new Float32Array(n*4),4).setUsage(ve);return a.setAttribute(b,A),A}let c=l("spawn"),u=l("flow"),f=l("style"),p={clock:{value:0},noiseMap:{value:Rb()}},h=new me({transparent:!0,depthWrite:!1,side:Me,uniforms:p,vertexShader:`
   attribute vec4 spawn,flow,style;
   uniform float clock;
   varying vec4 tint;
   varying vec2 q;
   varying vec3 typeAgeSeed;
   void main(){
    float t=clock-spawn.w,kind=style.x,seed=style.w;
    if(t<0.||t>=flow.w||style.z<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    float age=t/flow.w;
    vec3 p=spawn.xyz;
    vec2 corner=position.xy;
    float radius=style.y;
    float fade=(1.-age)*(1.+.6*age);
    vec3 color=mix(vec3(.37,.61,.62),vec3(.94,.99,1.),seed);
    if(kind<.5){
     // World-space foam stays behind at the wheel's point of contact.
     vec2 axis=vec2(sin(flow.y),-cos(flow.y));
     p.xz+=vec2(flow.x,flow.z)*t*(1.-age*.44);
     p.xz+=axis*corner.y*(radius+t*.52)+vec2(-axis.y,axis.x)*corner.x*(.31+age*.93);
     corner=vec2(0.);
     color=mix(vec3(.38,.73,.70),vec3(.92,.99,.97),.42+.57*seed);
    }else if(kind<1.5){
     p+=flow.xyz*(1.-exp(-3.4*t))*.294;
     p.y+=t*.21;
     corner*=radius+t*1.14;
     fade*=smoothstep(0.,.08,t);
    }else{
     // Smaller drops decelerate faster in the slipstream. Narrow the
     // highlight near touchdown so flecks sink into the wake.
     float drag=mix(.84,2.65,seed);
     p.xz+=flow.xz*(1.-exp(-drag*t))/drag;
     p.y+=t*(flow.y-4.905*t);
     fade*=smoothstep(-.04,.085,p.y-spawn.y);
    }
    vec4 eye=viewMatrix*vec4(p,1.);
    if(kind>1.5){
     vec2 velocity=(mat3(viewMatrix)*(flow.xyz-vec3(0.,9.81*t,0.))).xy;
     vec2 axis=normalize(velocity+vec2(.0001));
     // Short shutter for droplets. Their aspect is bounded even at
     // nitrous speed, so highlights never become long white dashes.
     float width=radius;
     float span=radius*(1.35+.47*seed+age*.85);
     if(kind>2.5){
      width=max(radius,.0007*(-eye.z));
      span=width*(1.+min(.29,length(velocity)*.012));
      float glint=smoothstep(.78,.99,sin(seed*87.2+age*9.8));
      color=mix(vec3(.25,.48,.56),vec3(.88,.97,1.),seed)+vec3(.58,.54,.44)*glint;
      fade*=min(1.,radius/width)*(.68+.32*glint);
     }else{
      width*=.83+.82*age;
     }
     corner=axis*position.y*span+vec2(-axis.y,axis.x)*position.x*width;
    }
    eye.xy+=corner;
    fade*=smoothstep(1.3,4.6,-eye.z)*(1.-smoothstep(40.,84.,-eye.z));
    tint=vec4(color,style.z*fade);
    q=position.xy;typeAgeSeed=vec3(kind,age,seed);
    gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`
   uniform sampler2D noiseMap;
   varying vec4 tint;
   varying vec2 q;
   varying vec3 typeAgeSeed;
   void main(){
    float radius=dot(q,q),kind=typeAgeSeed.x;
    if(radius>1.||tint.a<.007)discard;
    float alpha=tint.a;
    if(kind>2.5){
     alpha*=(1.-smoothstep(.32,1.,radius))*(.72+.28*smoothstep(-.6,.8,q.y));
    }else{
     float age=typeAgeSeed.y;
     vec2 uv=q*vec2(.067,.108)+typeAgeSeed.z+vec2(.028,.054)*age;
     float n=texture2D(noiseMap,uv).r;
     float f=.44*n+.32*texture2D(noiseMap,uv*3.2+.11*n).r+.24*texture2D(noiseMap,uv*9.4).r;
     float rough=radius+(.5-f)*1.37;
     alpha*=1.-smoothstep(.035,1.,rough);
     if(kind<.5){
      // Patchy, spreading foam breaks up as the track gets older.
      alpha*=smoothstep(.29+age*.34,.69+age*.20,f+.07*radius);
     }else if(kind<1.5){
      alpha*=.22+.78*f;
     }else{
      // Holes tear out of thicker fragments before they hit the water.
      alpha*=smoothstep(.26+.22*age,.65+.11*age,f);
     }
    }
    gl_FragColor=vec4(tint.rgb,alpha);
    #include <colorspace_fragment>
   }`});h.forceSinglePass=!0,a.instanceCount=n;let g=new ee(a,h);g.name="Tire spray and foam",g.frustumCulled=!1,g.visible=!1,g.renderOrder=4,i.add(g);let v=null,x=-1/0,d=!1,_=new Uint8Array(40),M=new Uint8Array(40);function m(){s=729,u.array.fill(0),_.fill(0),r.fill(0),g.visible=!1,x=-1/0}function y(b,A,T,w,S,C,P,E,R,N,I,O){let F=t[A]>>2,G=b?e[A]+r[A]++%(F*3):e[A]+F*3+r[A+4]++%F;c.setXYZW(G,T,w,-S,C),u.setXYZW(G,P,E,R,N),f.setXYZW(G,A,I,O,o()),d=!0,x=xm(x,C+N)}return(b,A,T,w,S)=>{let C=b.t;if(!w||C<0){v!==null&&m(),v=null;return}v!==null&&(C<v||C-v>.45)&&m();let P=Gd(.1,xm(0,v===null?T:C-v));if(v=C,p.clock.value=C,d=!1,C<x)for(let E=0;E<t[0];E++){let R=E*4;if(u.array[R+3]<=0||C-c.array[R+3]>=u.array[R+3])continue;let N=C-c.array[R+3],I=N*(1-.44*N/u.array[R+3]),O=-c.array[R+2]-u.array[R+2]*I,F=c.array[R]+u.array[R]*I,G=F-fe(O),V=G-pi(O,C);c.array[R+1]=Bd(F,O,C,G,V)+.032,V<-.2&&(u.array[R+3]=0),d=!0}if(P>0){M.fill(0);for(let R of S??ua(b,A)){let{x:N,y:I,s:O,dx:F,ds:G,side:V,front:H,power:J,speed:Q,local:st,i:tt,k:X}=R,k=4*tt+X,lt=!_[k];M[k]=1;let mt=Q*P,wt=st?1:.18,Ft=Nt(J+(lt?.16:0),.05,1.25),ut=Ft*(H?1.15:.78),L=Gd(100,Cb(o()+wt*((H?28:21)*mt*Ft+(lt?21:0))));for(let ct=0;ct<L;ct++){let bt=lt?0:o()*P,It=o()<.19,yt=o(),Ut=o(),Dt=(1.1+4.8*yt)*ut*(It?.83:1),Pt=(2.9+Ut*6.5)*(1-.21*yt)*V*ut,Qt=H&&o()<.45,re=Q*(Qt?.56+.35*o():H?.23+.37*o():.14+.24*o()),z=re*F+Pt*G,U=-re*G+Pt*F,it=Qt?o():0,q=V*(.07+.18*o()+it*Ft*.74),ot=(Qt?.63-.65*it*it:H?.27:-.12)+o()*.17-Q*bt,et=N+G*q+F*ot,_t=O-F*q+G*ot,pt=o(),At=It?.068+pt*.114:.003+pt*pt*.012;y(st,It?2:3,et,I+.045+o()*.068+(Qt?Ft*(.22+.36*it):0),_t,C-bt,z,Dt,U,Gd(.39+o()*.34,.07+Dt*.197),At,It?.42+o()*.26:.55+o()*.39)}if(o()<mt*1.9*wt||lt){let ct=V*ut*(2+3*o()),bt=Q*.16;y(st,1,N,I+.08,O,C,ct*G+F*bt,1+ut*2.3,ct*F-G*bt,.57+o()*.32,.18+o()*.24,.18*Ft)}if(!H&&(o()<mt*1.5*wt||lt)){let ct=V*Ft*(1.2+1.52*o());y(st,0,N,I+.032,O,C,G*ct,Math.atan2(F,G),F*ct,1.02,.87+o()*.49,.74*Ft)}}let E=_;_=M,M=E}g.visible=C<x,d&&(c.needsUpdate=u.needsUpdate=f.needsUpdate=!0)}}function Lu(){let i=0,t=0,e=0,n=0,r=[1,.84,.7,.59,.53];function s(){i=t=e=n=0}function o(a){if(!(a>.001))return r[i];if(e+=Math.min(.1,a),t++,t>=8){let l=e/t;l>.031?(i=Math.min(r.length-1,i+(l>.06?2:1)),n=0):(n=l<.019?n+e:0,n>4&&(i=Math.max(0,i-1),n=0)),t=e=0}return r[i]}return{reset:s,sample:o}}var ma;function Pb(){if(ma)return ma;let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=794,n=()=>(e=e*16807%2147483647)/2147483647;t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=t.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),t.fillStyle=f,t.fillRect(l-u*5,c-u*5,u*10,u*10),t.strokeStyle="#00c400",t.lineWidth=2,t.beginPath(),t.arc(l,c,u*1.15,1.13,2.97),t.stroke();for(let p=0;p<8;p++){t.strokeStyle="#00a300",t.lineWidth=n()*2+.8,t.beginPath();let h=n()*6.28,g=u+n()*8;t.moveTo(l+g*Math.cos(h),c+g*Math.sin(h)),t.lineTo(l+(g+5)*Math.cos(h),c+(g+3)*Math.sin(h)),t.stroke()}}if(r%2)for(let a=0;a<8;a++){t.strokeStyle="#005e00",t.lineWidth=n()*3+.65,t.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;t.moveTo(l,c),t.lineTo(l+u*.3,c-7),t.lineTo(l+u,c-u*.23-1),t.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;t.beginPath(),t.moveTo(o,a),t.strokeStyle="#0000a7",t.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,t.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));t.stroke()}for(let l=0;l<5;l++)t.beginPath(),t.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),t.stroke()}return ma=new Un(i),ma.wrapS=ma.wrapT=tn,ma}var Hd=new WeakMap;function Db(i,t,e){if(Hd.has(i))return Hd.get(i);let n=[i],r=Pb();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+t+"-"+e,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
    ${t?"outgoingLight+=vec3(.72,.8,.82)*scar.b*max(0.,stage-1.)*reach;":""}
    ${e?"if(stage>1.5 && pHit.x<-.045 && pHit.z>.48)outgoingLight=vec3(.026,.004,.002);":""}
    #include <opaque_fragment>
   `)},n.push(o)}return Hd.set(i,n),n}var ga;function Lb(i){if(ga)return ga.clone();let t=i(),e=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new ue;f.setAttribute("position",new oe([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),t.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:e);o<4&&t.bar(e,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&t.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return t.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),ga=t.finish(new ye({vertexColors:!0,side:Me,metalness:.51,roughness:.41})),ga.castShadow=!0,ga.name="Torn armor",ga.clone()}function ym(i,t,e,n,r,s){let o=[];for(let p of i.children)!p.isMesh||p.material.map||o.push({node:p,slots:Db(p.material,p.material===r,p.material===s)});let a=Lb(n),[l,c,u]=t===1?[-.304,.776,1.927]:t===2?[-.31,.736,1.942]:t===3?[e===0?-.565:-.375,.83,e===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(h,g,v){let x=h<=26?3:h<=53?2:h<=80?1:0;if(x!==f){for(let d=0;d<o.length;d++)o[d].node.material=o[d].slots[x];a.visible=x>=2,f=x}if(a.visible){let d=.037*Math.sin(g*18)+.059*Math.min(1,v/37)*Math.sin(g*33);a.rotation.set(-.16+d,.24+d,x===3?.92+d:.26+d)}}}var Wl=new W;function Bi(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Wl.copy(t),Wl[n]=0,Wl.normalize();let c=.5*o/(o+a),u=1-Wl.angleTo(i)/l;return Math.sign(Wl[e])===1?u*c:a/(o+a)+c+c*(1-u)}var zi=class i extends gn{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,u=new W(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,p=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,v=new W,x=.5/o;for(let d=0,_=0;d<f.length;d+=3,_+=2)switch(l.fromArray(f,d),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[d+0]=u.x*Math.sign(l.x)+c.x*s,f[d+1]=u.y*Math.sign(l.y)+c.y*s,f[d+2]=u.z*Math.sign(l.z)+c.z*s,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/g)){case 0:v.set(1,0,0),h[_+0]=Bi(v,c,"z","y",s,n),h[_+1]=1-Bi(v,c,"y","z",s,e);break;case 1:v.set(-1,0,0),h[_+0]=1-Bi(v,c,"z","y",s,n),h[_+1]=1-Bi(v,c,"y","z",s,e);break;case 2:v.set(0,1,0),h[_+0]=1-Bi(v,c,"x","z",s,t),h[_+1]=Bi(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),h[_+0]=1-Bi(v,c,"x","z",s,t),h[_+1]=1-Bi(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),h[_+0]=1-Bi(v,c,"x","y",s,t),h[_+1]=1-Bi(v,c,"y","x",s,e);break;case 5:v.set(0,0,-1),h[_+0]=Bi(v,c,"x","y",s,t),h[_+1]=1-Bi(v,c,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var On=9015448,ni=4605511,ri=1777704,ii=593168,Uu=14603185,_m=13997636,so=16752147,ya=14825238,{sin:vs,cos:oo,PI:_a}=Math,bm=_a*2,Ub=new ze({vertexColors:!0,toneMapped:!1}),Fu=(i,t)=>(i.castShadow=!0,i.name=t,i),va=(i,t,e,n,r,s,o,a,l=.024)=>i.put(new zi(s,o,a,1,l),t,e,n,r),Ce=(i,t,e,n,r,s=0,o=0,a=e,l=16)=>i.bar(t,e,[s,o,n],[s,o,r],l,a),Wd=new Map;function xa(i,t){return Wd.has(i)||Wd.set(i,t()),Wd.get(i).clone()}function Fb(i,t,e,n,r){let s=i(),o=e-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(ri,u,o-.141,c,.093,.242,.101),s.box(On,u,o-.051,c,.117,.044,.129),s.bar(Uu,.023,[u,o,c],[u,o+.027,c],6)}s.box(ni,a*.251,o-.024,0,.112,.055,.64),s.bar(ni,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(On,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}va(s,ri,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,On],[.19,.048,.085,ii],[.212,.023,.118,ni]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*vs(a*_a/6),c=.181*oo(a*_a/6);s.bar(On,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(ri,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(ni,.056,[a*.147,o+.155,0],[l,e,0],8),s.bar(ri,.086,[l*.96,e,0],[l+a*.045,e,0],12),s.bar(On,.05,[l+a*.046,e,0],[l+a*.066,e,0],8)}return Fu(s.finish(t),"Hood cradle")}function Nb(i,t){let e=i();va(e,ni,0,0,.01,.34,.308,.656,.047),va(e,ri,0,.013,.327,.299,.23,.074),e.box(ii,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)e.box(n===0?ya:On,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){e.box(On,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])e.bar(Uu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}e.box(ii,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)e.box(ni,0,.195,n*.046,.208,.021,.024);va(e,ri,0,.226,.131,.121,.114,.192),Ce(e,ii,.047,.234,.241,0,.226),Ce(e,ya,.028,.241,.244,0,.226),va(e,ri,-.293,-.041,-.028,.224,.247,.445),e.box(On,-.407,-.026,-.028,.016,.189,.329),e.box(ii,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)e.box(so,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*vs(_a*r);Ce(e,_m,.019,.105,-.072,s,o,.019,7),Ce(e,Uu,.021,.103,.116,s,o,.021,7),Ce(e,ya,.019,-.072,-.128,s,o,.002,7),e.box(ri,s,o,.032,.034,.044,.029)}return e.box(ii,.169,.012,-.135,.028,.101,.174),e.box(_m,.186,.014,-.123,.009,.029,.118),Ce(e,ii,.179,-.286,-.419),Ce(e,On,.191,-.355,-.377),Ce(e,ni,.175,-.41,-.523),Fu(e.finish(t),"Heavy receiver")}function Bb(i,t){let e=i();Ce(e,ii,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*vs(n*bm/6),s=.098*oo(n*bm/6);Ce(e,On,.035,-.494,-1.396,r,s,.035,10),Ce(e,ri,.039,-1.309,-1.442,r,s,.039,10),Ce(e,On,.041,-1.428,-1.453,r,s,.041,10),Ce(e,ii,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])Ce(e,ri,.164,n+.046,n-.036),Ce(e,n<-1?so:ni,.17,n+.012,n-.019),Ce(e,On,.16,n-.036,n-.044);return Fu(e.finish(t),"Rotating barrels")}function zb(i,t){let e=i();Ce(e,ri,.252,.324,-.932),Ce(e,ni,.26,.281,-.194),Ce(e,ii,.223,.324,.339),Ce(e,On,.189,.339,.348),Ce(e,ri,.166,.348,.355);for(let n=0;n<5;n++)e.box(ni,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*_a/4;e.box(n%2===0?7695191:ni,-vs(r)*.247,oo(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])e.bar(On,.014,[-vs(r)*.261,oo(r)*.261,s],[-vs(r)*.282,oo(r)*.282,s],6)}for(let[n,r]of[[.241,On],[.168,so],[-.212,ii],[-.83,ii],[-.866,so],[-.934,ni]])Ce(e,r,.279,n+.024,n-.024);Ce(e,On,.258,-.955,-1.006),Ce(e,ii,.224,-1.006,-1.009),Ce(e,ni,.193,-1.009,-1.011),Ce(e,ii,.169,-1.011,-1.014);for(let n of[-1,1]){e.box(ri,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)e.box(so,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);Ce(e,On,.027,.257,-.926,n*.208,.203,.027,8)}return va(e,ii,0,.279,.024,.173,.146,.253),Ce(e,ni,.058,.151,.168,0,.282),Ce(e,ya,.039,.168,.171,0,.282),e.box(Uu,0,.275,-.537,.057,.018,.279),Fu(e.finish(t),"Siege launcher")}function Mm(i,t,e,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][e],o=r?.409:.348,a=s+o,l=-1.29,c=xa("base"+s+o,()=>Fb(i,t,a,o,r));c.position.z=l;let u=r?xa("launcher",()=>zb(i,t)):xa("receiver",()=>Nb(i,t)),f=r?xa("nose",()=>{let p=i();return Ce(p,ya,.141,-1.014,-1.075,0,0,.108),Ce(p,so,.108,-1.075,-1.095,0,0,.093),Ce(p,ri,.093,-1.095,-1.172,0,0,.026),p.finish(t)}):xa("rotor",()=>Bb(i,t));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var Ob=new W(0,0,-1);function wm(i,t,e,n){let r=xa("missile",()=>{let f=t();Ce(f,ni,.136,1.09,.246),Ce(f,so,.141,.459,.366),Ce(f,ya,.137,.248,0,0,0,.012);for(let v=0;v<4;v++){let x=v*_a/2;f.box(ri,-vs(x)*.145,oo(x)*.145,.927,.037,.228,.281,0,0,x)}let p=f.finish(e),h=t();Ce(h,16741152,.124,1.084,2.42,0,0,.012),Ce(h,16773038,.144,1.09,1.83,0,0,.032),p.add(h.finish(Ub));let g=n.clone();return g.position.z=1.26,g.scale.setScalar(2.8),p.add(g),p});r.name="Rocket flight";let s=new ue,o=new Float32Array(114);s.setAttribute("position",new ge(o,3).setUsage(ve));let a=new Br(s,new Ko({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new W,c=new W,u=new W;return{dispose(){s.dispose(),a.material.dispose()},update(f,p,h){let g=(p-f.rocketT)/.32;if(a.visible=!!f.round&&g>=0&&g<2,r.visible=a.visible&&g<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,g).applyQuaternion(h),r.quaternion.setFromUnitVectors(Ob,u.copy(c).normalize().applyQuaternion(h)),r.rotateZ(g*10)),a.material.opacity=.64*Math.min(1,2-g),a.material.size=1.17+g*.99;let v=Math.floor(Math.min(1,g)*38);s.setDrawRange(0,v);for(let x=0;x<v;x++){let d=g-x/38;u.copy(l).addScaledVector(c,x/38),u.x+=d*.42*vs(x*5),u.y+=d*(.43+.3*oo(x*41)),u.applyQuaternion(h).toArray(o,x*3)}s.attributes.position.needsUpdate=!0}}}var Xr=W,sr=8947068,Oi=1250583,ba=3290426,qd=13155755,Xl=14062910,Sm=16767614,Tm=.866,Nu=-.756,Am=[1.66,1.74,1.58,1.66],Xd=new Map,ql,Yd,Em,Zd,Cm;function kb(i,t,e){if(!Xd.has(e)){let n=i(),r=Am[e];for(let o of[-1,1]){let a=o*Tm;n.box(ba,a,r-.137,Nu,.224,.068,.489),n.box(sr,a,r-.177,Nu,.209,.024,.472);for(let l of[-1,1]){let c=Nu+l*.16;n.bar(ba,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(Oi,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(sr,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(Oi,a,r-.093,c,.211,.045,.055),n.bar(qd,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(t);s.castShadow=!0,Xd.set(e,s)}return Xd.get(e).clone()}function Vb(i,t){if(ql)return;let e=i(),n=(f,p,h,g,v=12,x=p)=>e.bar(f,p,[0,0,h],[0,0,g],v,x);e.put(new zi(.193,.184,.623,1,.023),ba,0,0,-.046),e.box(Oi,0,.088,-.059,.118,.043,.532),e.box(sr,0,.111,-.084,.07,.009,.452),e.box(Oi,0,.112,.098,.111,.083,.138),e.box(12721162,0,.122,.169,.073,.021,.012),e.box(Oi,0,.011,.268,.139,.12,.045),e.box(sr,0,.015,.292,.11,.087,.012),e.box(Oi,0,.013,.301,.073,.049,.008),e.box(Xl,0,.009,.306,.05,.013,.005),e.box(sr,.1,0,-.026,.019,.104,.238),e.box(Oi,.112,.003,-.029,.01,.081,.19),e.box(Xl,.117,-.024,-.026,.006,.013,.139),e.box(ba,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let p=f*.051-.123;e.bar(Xl,.018,[-.137,.093,p],[-.068,.093,p],6),e.box(Oi,-.117,.099,p,.023,.028,.027)}for(let f of[-1,1]){for(let p of[.187,-.252])e.bar(qd,.014,[f*.099,.025,p],[f*.108,.025,p],6);e.box(sr,f*.098,.063,-.052,.01,.013,.52),e.box(Oi,f*.084,-.064,-.099,.037,.051,.448)}n(sr,.083,-.348,-.407),n(Oi,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?sr:ba,.087,-.429-.054*f,-.46-.054*f,10);n(sr,.087,-.866,-.93,10,.056),n(ba,.044,-.928,-1.361),n(qd,.049,-1.021,-1.059),n(Oi,.066,-1.34,-1.539),n(sr,.07,-1.337,-1.374),n(Xl,.071,-1.38,-1.397),n(sr,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)e.box(Oi,0,0,-1.418-f*.033,.137,.045,.018);ql=e.finish(t),ql.castShadow=!0,ql.name="Riot pod";let r=i();r.bar(Xl,.024,[0,-.059,0],[0,.051,0],8),r.bar(Sm,.026,[0,-.063,0],[0,-.055,0],8),r.bar(Sm,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Yd=r.finish(new ye({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let p=2.4*f,h=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[h*Math.cos(p),h*Math.sin(p),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),Em=s.finish(new ze({vertexColors:!0,transparent:!0,blending:ci,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,p]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,p);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new Un(o);c.colorSpace=Ye,Zd=new yl(new Jo({map:c,blending:ci,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),Cm=u.finish(new ze({vertexColors:!0,transparent:!0,blending:ci,depthWrite:!1,toneMapped:!1,side:Me}))}function Rm(i,t,e,n,r,s){Vb(n,r);let o=Ar(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?Mm(n,r,e,s,a):null,u=a?wm(i,n,r,Zd):null,f=c?.muzzle||1.566;t.add(c?.base||kb(n,r,e));let p=(c?[1]:[-1,1]).map(R=>{let N=new Ee,I=c?.gun||ql.clone(),O=Em.clone(),F=Zd.clone();return c?N.position.set(0,c.y,c.z):N.position.set(R*Tm,Am[e],Nu),N.rotation.order="YXZ",I.scale.x=R,N.add(I),t.add(N),I.add(O,F),O.position.z=-f,F.position.z=-f-.24,O.visible=F.visible=!1,{d:R,pivot:N,gun:I,spark:O,glow:F,age:5,gain:1}}),h=Array.from({length:14},()=>({life:0,p:new Xr,v:new Xr,spin:0})),g=new xn(Yd.geometry,Yd.material,h.length);g.name="Spent brass",g.frustumCulled=!1,g.instanceMatrix.setUsage(ve);let v=Cm.clone(),x=new Ve,d=new Xr(0,1,0);v.visible=g.visible=!1,i.add(g,v);let _=0,M=0,m=1,y=0,b=new un,A=new Xr,T=new Xr,w=new Xr,S=new Xr,C=new Xr,P=new Xr;function E(R,N,I){let O=R.round||0,F=O>_&&!R.out&&!R.reboot;if(O<_||R.reboot||R.out){m=1;for(let V of h)V.life=0;for(let V of p)V.age=1}_=O,m+=N,b.copy(i.quaternion).invert(),u&&(u.update(R,I,b),c.part.visible=!!R.ammo),F&&(m=0,a?w.set(R.ex,R.ey,-R.es):w.set(R.dx,1.91+R.dy,-R.beam).add(i.position),T.copy(w).sub(i.position).applyQuaternion(b).sub(t.position).applyQuaternion(x.quaternion.copy(t.quaternion).invert()));for(let V of p){let{pivot:H,gun:J,d:Q,glow:st,spark:tt}=V;if(V.age+=N,F){let k=C.copy(T).sub(H.position),lt=Math.max(3,-k.z);H.rotation.y=Nt(-Math.atan2(k.x,lt),-.2,.2),H.rotation.x=Nt(Math.atan2(k.y,lt),-.107,.158)}else if(m>.19){let k=Math.exp(-N*10);H.rotation.y*=k,H.rotation.x*=k}if(F&&(c||Q===(O%2?1:-1))&&(V.age=0,V.gain=.73+Math.random()*.59,tt.rotation.z=Math.random()*6.28,!a)){let k=h[M++%h.length];k.life=1,k.spin=14+Math.random()*26,k.p.set(l?.192:.15*Q,.023,l?-.121:-.032).applyQuaternion(H.quaternion).add(H.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(i.quaternion).add(i.position),k.v.set(Q*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),k.v.x+=R.vx,k.v.z-=R.v*Math.cos(R.yaw),k.v.y+=R.vy,S.set(0,0,-f).applyQuaternion(H.quaternion).add(H.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(i.quaternion).add(i.position),A.copy(w).sub(S),y=A.length(),A.normalize()}l&&(c.part.rotation.z+=N*[0,23,40,57][Ga(R)]*Math.exp(-V.age*3.5)),J.position.z=(a?.16:l?.117:.081)*Math.exp(-V.age*(a?9:26));let X=Math.max(0,1-V.age*(a?8:16))*V.gain*(a?1.7:l?1.36:1);tt.visible=st.visible=X>0,X>0&&(tt.scale.setScalar(X),st.scale.setScalar(1.32*X))}let G=Nt(m/.078,0,1);if(v.visible=G<1&&y>.3,v.visible){let V=Math.min(y,.5+G*y),H=Math.max(0,V-Math.min(4.15,y*.32));v.position.copy(S).addScaledVector(A,(V+H)*.5).sub(i.position).applyQuaternion(b),v.scale.set(1,V-H,1),v.quaternion.setFromUnitVectors(d,P.copy(A).applyQuaternion(b))}g.count=0;for(let V of h)if(V.life>0){let H=F&&V===h[(M-1)%h.length]?0:N;if(V.life-=H,V.p.addScaledVector(V.v,H),V.v.multiplyScalar(Math.exp(-.44*H)),V.v.y-=9.81*H,V.p.y<=Ct(V.p.x,-V.p.z)){V.life=0;continue}x.position.copy(V.p).sub(i.position).applyQuaternion(b),x.rotation.set(V.life*V.spin,V.life*17,V.life*9),x.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*V.life))),x.updateMatrix(),g.setMatrixAt(g.count++,x.matrix)}g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0)}return{update:E,dispose(){g.dispose(),u?.dispose()}}}var{PI:Bu,sin:Yl,cos:Ta,sqrt:Pm,abs:Gb,min:Dm,max:zu}=Math,Ma=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Aa(i,t){let e=0;for(;e<Ma.length-2&&Ma[e+1][0]<i;)e++;let n=Ma[e],r=Ma[e+1],s=Ma[e-1]||n,o=Ma[e+2]||r,a=r[0]-n[0],l=zu(0,Dm(1,(i-n[0])/a)),c=(r[t]-s[t])/(r[0]-s[0]),u=(o[t]-n[t])/(o[0]-n[0]);return n[t]+(r[t]-n[t])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function Im(i,t,e){let n=[],r=[],s=[];for(let a=0;a<=t;a++)for(let l=0;l<=i;l++){n.push(...e(l/i,a/t)),s.push(l/i,a/t);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new ue;return o.setAttribute("position",new oe(n,3)),o.setAttribute("uv",new oe(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function hi(i,t,e,n=0){let r=Aa(t,2),s=Aa(t,3),o=e>0?s*(1-.112*e)*Pm(zu(0,1-e**5)):s*(1+.13*e**3);return[i*(o+n),r+e*(e>0?Aa(t,1)-r:.746),t]}function Zl(i,t,e=0){let n=Ta(t*Bu/2),r=Aa(i,2);return[Math.sign(t)*Aa(i,3)*(1-.112*n)*Pm(zu(0,1-n**5)),r+(Aa(i,1)-r)*n+e,i]}function Mi(i,t){return Array.from({length:i+1},(e,n)=>t(n/i))}function Sn(i,t,e,n,r=6){let s=new xi(n.map(o=>new W(...o)));i.put(new ps(s,r,e,6,!1),t,0,0,0)}function qr(i,t,e,n,r,s,o,a,l=0){i.put(new wn(1,18,10).scale(s,o,a),t,e,n,r,l)}function wa(i,t,e,n,r,s,o,a,l=0){let c=new We(s,a,6,32).scale(1,o/s,1);i.put(c,t,e,n,r,l)}var Fn=12630706,Yr=14868958,si=921619,Sa=2303272,or=4802631,Hb=[13555164,1053466,10790828,14248740,1255760],Wb=[47103,16721184,16763648,16759884,16773071],Xb=["526","71","13","27","88"];function Lm(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new Ee,c=t(),u=t(),f=t(),p=t(),h=t(),g=t(),v=Hb[i],x=Wb[i],d=i===1||i===4,_=i===1||i===3?1.37:1.327,M=(S,C,P,E,R)=>S.put(Im(P,E,R),C,0,0,0);M(c,v,32,54,(S,C)=>Zl(-1.84+3.37*C,2*S-1));function m(S,C,P){M(h,1582127,C,P,S);for(let E of[R=>S(R,0),R=>S(R,1),R=>S(0,R),R=>S(1,R)]){let R=Mi(12,E);Sn(f,si,.016,R,12),Sn(u,i===1?or:Fn,.007,R.map(([N,I,O])=>[N*1.01,I+.011,O*1.007]),12)}}for(let S of[-1,1]){let C=S>0;m((P,E)=>{let R=2*P-1,N=2*E-1,I=C?1.164+.191*N*(1-.23*R**6)-.077*R*R:-.578+.171*N*(1-.14*R**8)+.108*R*R;return Zl(I,R*(C?.367:.418)*(1-.068*N**6),.014)},24,10)}for(let S=-16;S<=16;S++){let C=S/16;Sn(f,si,.009,Mi(4,P=>Zl(1.391-.063*C*C+.095*P,C*.37,.009)),4)}Sn(u,Fn,.009,Mi(14,S=>Zl(-1.836+1.03*S,0,.007)),18),f.box(si,0,.606,-.071,1.08,.347,2.95),f.box(Sa,0,.993,.012,1.02,.477,2.87),u.box(or,0,.419,-.12,.91,.053,2.86),M(c,v,20,6,(S,C)=>{let P=2*S-1;return[P*(.253+.112*C),.908-.068*C+.036*(1-P*P),-1.843+.048*P*P-.026*C]}),f.box(si,0,.869,-1.691,.73,.154,.281),u.bar(Fn,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(si,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(Yr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),M(c,v,18,5,(S,C)=>{let P=Zl(1.53,2*S-1);return[P[0],P[1]*(1-C)+C*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let b=y.getContext("2d");b.fillStyle=d?"#f7ebd5":"#10151b",b.translate(519,256),b.transform(1,-.035,-.09,1,0,0),b.textAlign="center",b.textBaseline="middle",b.font="900 484px Title, sans-serif",b.fillText(Xb[i],0,13,972);let A=new Un(y);A.colorSpace=Ye,A.anisotropy=8;let T=new ye({map:A,side:Me,alphaTest:.47,roughness:.41,metalness:.31});for(let S of[-1,1]){if(M(c,v,40,10,(R,N)=>{let I=-1.84+3.37*R,O=Dm(1,zu(0,(Gb(I)-.61)/.48)),F=hi(S,I,-N*(1-.74*O));return F[0]-=S*O*N*.116,F}),f.box(Sa,S*.548,.773,-.126,.065,.504,2.456),Sn(f,Sa,.022,Mi(10,R=>hi(S,-.587+1.15*R,-.97,.003)),11),Sn(u,Fn,.009,Mi(10,R=>hi(S,-.587+1.15*R,-.915,.003)),11),i===2||i===3||i===4)for(let R=0;R<4;R++){let N=.054*R;Sn(f,si,.021,Mi(5,I=>hi(S,.409+N+(.338-N)*I,-.083-1.66*N,.024)),7),Sn(u,or,.008,Mi(5,I=>hi(S,.409+N+(.338-N)*I,-.055-1.66*N,.025)),7)}m((R,N)=>{let I=.045*(2*N-1)**6,O=-.675+.882*R+(.319*N+I)*(1-R)-I*R;return hi(S,O,.064+.768*N-.025*(2*R-1)**8*(2*N-1),.013)},16,9),m((R,N)=>{let I=.067*(2*N-1)**6,O=.276+.698*R+(.048*N+I)*(1-R)-(.212*N*N+I)*R;return hi(S,O,.069+.734*N-.07*R*R*N,.013)},16,9);let C=(R,N,I,O,F,G,V)=>M(p,R,24,2,(H,J)=>hi(S,N+I*H,O+(F-O)*H+G*(J-.5)*(.2+.8*H),V));C(d?12501951:si,-.61,1.42,-.895,-.122,.29,.006),C(x,-.62,1.465,-.94,-.31,.067,.009),C(d?or:Sa,-.448,1.221,-.944,-.458,.086,.006);let P=new ee(Im(14,7,(R,N)=>hi(S,-.21-S*(R-.5)*.63,-.525+N*.453,.012)),T);P.receiveShadow=!0,l.add(P);for(let R of[-.66,.236])Sn(f,1512730,.006,Mi(9,N=>hi(S,R,-.964*N,.012)),9);Sn(u,d?or:Fn,.009,Mi(22,R=>hi(S,-1.35+2.537*R,0,.005)),22),u.bar(Yr,.018,hi(S,.067,-.102,.034),hi(S,.19,-.102,.04)),u.bar(Fn,.014,hi(S,-.51,.122),[.945*S,1.464,-.527]),qr(u,v,.971*S,1.48,-.527,.078,.061,.043),qr(h,7506578,.971*S,1.48,-.494,.066,.051,.012),u.bar(Fn,.043,[S*.73,.512,-.757],[S*.73,.512,.757],12);for(let R of[-1,1]){let N=(I,O)=>{let F=(I-.5)*2.52,G=.455+.523*O-.083*(2*I-1)**4;return[S*G,.665+(.646-.082*O**4-.055*(1-O)**4)*Ta(F),R*(_+.628*Yl(F))]};M(c,v,26,10,N),Sn(u,d?or:Fn,.012,Mi(26,I=>N(I,1)),26),M(p,si,21,5,(I,O)=>{let F=N(I,O);return F[1]-=.021,F}),Sn(u,or,.014,Mi(18,I=>N(I,.993)).map(([I,O,F])=>[I,O-.017,F]),18),Sn(f,si,.023,Mi(26,I=>N(I,.02)),26);for(let I of[0,1])Sn(u,or,.014,Mi(10,O=>N(I,O)),10);u.bar(or,.032,[S*.5,.785,R*_],[S*.62,R<0?1.073:1.178,R*(_+.119)])}let E=.737*S;qr(f,si,E,1.015,-1.718,.14,.133,.158),qr(c,v,E,1.045,-1.802,.193,.193,.193),qr(u,Yr,E,1.05,-1.916,.181,.181,.094,.18),qr(h,1382174,E,1.057,-1.955,.153,.153,.071,.18),wa(u,Fn,E,1.051,-1.98,.165,.165,.013,.18),wa(g,16775393,E,1.064,-2.001,.122,.122,.012,.18),g.bar(16775919,.009,[E-.096,1.07,-2.028],[E+.096,1.07,-2.028]),qr(f,si,E,1.017,1.722,.129,.126,.154,-.45),qr(c,v,E,1.037,1.806,.141,.182,.149,-.45),qr(f,3671045,E,1.059,1.948,.103,.166,.046,-.45),wa(g,16717576,E,1.077,1.987,.072,.117,.012,-.45),wa(g,16740676,E,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let S=-2;S<=2;S++)f.bar(si,.045,[S*.152,.727,-1.942],[S*.152,.762,-2.001],14),u.bar(Fn,.012,[S*.152,.586,-1.837],[S*.152,.586,-1.886],6);Sn(u,Fn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let S of[-1,1])Sn(u,Fn,.034,[[S*.413,.472,-1.314],[S*.448,.497,-1.759],[S*.474,.813,-2.01],[S*.46,1.005,-2.01]],13);f.box(Sa,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let S=-5;S<=5;S++)u.box(Fn,S*.047,.632,1.751,.012,.305,.042);let w=(S,C,P,E,R,N=24)=>S.bar(C,P,[0,.99,E],[0,.99,E+R],N);w(u,or,.284,1.47,.236),w(f,si,.257,1.694,.018),wa(u,Yr,0,.99,1.71,.27,.27,.014);for(let S=0;S<13;S++){let C=2*Bu*S/13;u.box(S%3?10392969:Fn,.157*Ta(C),.99+.157*Yl(C),1.725,.19,.018,.055,.61,0,C+.165)}w(u,8749176,.094,1.705,.077),w(f,Sa,.068,1.776,.011),w(u,Yr,.041,1.78,.03,8);for(let S of[-1,1]){let C=S*.389;for(let P=0;P<4;P++){let E=Bu*(P+.5)/4;u.bar(Yr,.013,[S*.269*Yl(E),.99+.269*Ta(E),1.707],[S*.269*Yl(E),.99+.269*Ta(E),1.734],6)}for(let P=0;P<2;P++){let E=C+S*.038*P;Sn(f,1315348,.013,[[E,.698,1.731],[S*.501,.812,1.668],[S*.509,1.036,1.535],[S*.291,1.091+.025*P,1.511]],10)}for(let P=0;P<5;P++)u.box(9997182,.077*S,.427+P*.037,1.748,.138,.012,.088);u.box(5854548,C,.731,1.595,.226,.245,.22);for(let P=0;P<6;P++)u.box(Fn,C,.624+P*.041,1.606,.262,.013,.236);f.bar(si,.104,[C,1.034,1.564],[C,1.211,1.564],16);for(let P=0;P<16;P++){let E=P*Bu/8,R=C+.102*Yl(E),N=1.564+.102*Ta(E);u.bar(7893092,.008,[R,1.039,N],[R,1.215,N],5)}for(let P of[1.038,1.215])u.bar(Yr,.115,[C,P,1.564],[C,P+.021,1.564],18);for(let P=0;P<2;P++){let E=S*(.427-.114*P);Sn(u,P?10583896:9926753,.04,[[E,.661,1.523],[E,.48,1.715],[E*.39,.453+.083*P,1.85],[E*.37,.645+.081*P,1.861],[C,.79,1.702],[C,.917,1.65]],22)}u.bar(7563614,.098,[C,.938,1.532],[S*.377,.937,1.877],20),wa(u,Yr,S*.377,.937,1.877,.092,.092,.012),f.bar(si,.084,[S*.377,.937,1.86],[S*.377,.937,1.881],20),Sn(u,Fn,.034,[[S*.565,.795,1.345],[S*.531,.684,1.7],[S*.391,.463,1.941],[S*.27,.441,1.958],[0,.441,1.954]],13),u.bar(Fn,.035,[S*.48,.503,1.341],[S*.34,.442,1.944]),Sn(u,Yr,.028,[[S*.475,.588,1.822],[S*.362,.767,1.913],[S*.281,.79,1.925],[0,.79,1.932]],12),u.bar(or,.023,[S*.32,.791,1.925],[S*.359,.44,1.944]);for(let P=0;P<3;P++)u.bar(Fn,.013,[S*.44,.505+P*.11,1.681],[S*.44,.515+P*.11,1.71],6)}for(let[S,C]of[[c,i===0?s:r],[u,e],[f,n],[p,r],[h,a],[g,o]]){let P=S.finish(C);P.castShadow=S!==g&&S!==p,l.add(P)}return l}function Um(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new Ee,u=t(),f=t(),p=t(),h=t(),g=t(),v=[12290396,3487805,15066335,12529691,15789798][i],x=[15255444,7567745,14276816,15556155,13750474][i],d=4472891,_=9733752,M=1053207,m=461068,y=1976886,b=i===1||i===3?1.37:1.327,{cos:A,sin:T,PI:w,abs:S}=Math,C=(tt,X,k)=>tt+(X-tt)*k,P=(tt,X,k)=>tt.map((lt,mt)=>C(lt,X[mt],k));function E(tt,X,k,lt,mt=7){for(let wt=1;wt<lt.length;wt++)tt.bar(X,k,lt[wt-1],lt[wt],mt)}function R(tt,X,k,lt=!1){let mt=k[0].length,wt=[];for(let ut=1;ut<k.length;ut++)for(let L=1;L<mt;L++){let ct=ut*mt+L,bt=ct-mt;wt.push(bt-1,ct-1,ct,bt-1,ct,bt)}let Ft=new ue;Ft.setAttribute("position",new oe(k.flat(2),3)),Ft.setIndex(lt?wt.reverse():wt),Ft.computeVertexNormals(),tt.put(Ft,X,0,0,0)}function N(tt,X,...k){let lt=new ue,mt=[];for(let wt=2;wt<k.length;wt++)mt.push(...k[0],...k[wt-1],...k[wt]);lt.setAttribute("position",new oe(mt,3)),lt.computeVertexNormals(),tt.put(lt,X,0,0,0)}function I(tt,X,k,lt,mt=!1){let wt=k[0].map((ut,L)=>new xi(k.map(ct=>new W(...ct[L])),!1,"catmullrom",.37)),Ft=Array.from({length:lt+1},(ut,L)=>wt.map(ct=>ct.getPoint(L/lt).toArray()));return R(tt,X,Ft,mt),Ft}function O(tt,X,k,lt,mt,wt=14){tt.bar(X,mt,k,lt,wt)}function F(tt,X,k,lt,mt,wt,Ft=8){O(tt,X,[k,lt,mt],[k,lt,mt+Math.sign(mt)*.009],wt,Ft)}p.box(M,0,.696,.048,1.31,.418,3.38),p.box(2500394,0,.47,.015,1.19,.079,3.16),p.box(m,0,.975,.08,1.45,.31,1.88);let G=tt=>1.984-.119*tt*tt,V=tt=>tt<.22?.931:tt<.43?.931-(tt-.22)*.46:.835+(tt-.43)*.24,H=tt=>1.218+.047*Math.exp(-110*(tt-.71)**2)-.126*Math.max(0,tt-.8)*3.8,J=t();for(let tt=-15;tt<=15;tt++){let X=tt*.059;for(let k=0;k<7;k++){let lt=.825+.051*k,mt=X+.0295*(k%2);if(S(mt)>.949||lt<V(S(mt))+.023||lt>H(S(mt))-.018)continue;let wt=Array.from({length:7},(Ft,ut)=>{let L=(ut+.5)*w/3,ct=mt+.033*A(L);return[ct,lt+.032*T(L),G(ct)-.008]});E(J,5460307,.0029,wt.slice(0,4),4)}}let Q=.133;for(let tt of[-1,1]){let Ft=function(nt,at,Mt,qt,Wt,Bt){return I(nt,at,wt.slice(Mt,qt+1).map(Kt=>Kt.slice(Wt,Bt+1)),(qt-Mt)*5,tt<0)},X=(nt,at,Mt)=>[tt*nt,at,Mt],k=(nt,at,...Mt)=>N(nt,at,...Mt.map(([qt,Wt,Bt])=>X(qt,Wt,Bt))),lt=(nt,at,Mt,qt)=>I(nt,at,Mt.map(Wt=>Wt.map(Bt=>X(...Bt))),qt,tt<0),mt=(nt,at,Mt,...qt)=>E(nt,at,Mt,qt.map(Wt=>X(...Wt))),wt=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([nt,at,Mt,qt,Wt,Bt],Kt)=>{let rt=Kt===0?.18:Kt===14?-.06:0,Vt=X(0,at,nt),Ht=X(Mt,qt,nt+rt*.48),$t=X(Wt,Bt,nt+rt),zt=P(Vt,Ht,.61);zt[1]+=.008;let Lt=P(Ht,$t,.43);return Lt[1]+=Kt>4&&Kt<12?.038:.008,[Vt,zt,Ht,Lt,$t]});Ft(u,v,0,4,0,2),Ft(u,v,0,4,2,4);let ut=Ft(g,y,4,7,0,4);Ft(u,v,7,10,0,2);let L=Ft(g,y,7,10,2,4);Ft(u,v,10,14,0,4),E(f,d,.011,[...ut,...L.slice(1)].map(nt=>nt.at(-1))),E(f,M,.018,wt[7].slice(2)),E(f,M,.025,wt.slice(7,11).map(nt=>nt[2])),E(f,x,.009,wt.slice(7,11).map(nt=>nt[2].map((at,Mt)=>Mt===1?at+.019:at)));for(let nt=0;nt<3;nt++){let at=1.087+nt*.026,Mt=-1.47+nt*.111;mt(p,M,.014,[.111,at,Mt],[.288,at+.005,Mt])}k(g,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let nt=0;nt<8;nt++){let at=.823+nt*.101,Mt=1.506-(at-.823)*.259;mt(f,d,.014,[.126,Mt,at],[.343+nt*.019,Mt-.01,at+.02])}let ct=lt(u,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-b],[.914,1.299,-b],[1.116,1.244,-b]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,b],[.957,1.354,b],[1.128,1.255,b]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);R(u,v,ct.map(([nt])=>{let at=nt[2],Mt=wt.findIndex(Kt=>Kt[4][2]>=at),qt=Mt<0?wt.length-1:Math.max(1,Mt),Wt=wt[qt-1][4],Bt=wt[qt][4];return[P(Wt,Bt,(at-Wt[2])/(Bt[2]-Wt[2])),nt]}),tt>0);let bt=ct.map(nt=>nt[2]);E(f,x,.009,bt),R(u,2499361,bt.map(([nt,at,Mt])=>[[nt,at,Mt],[nt-tt*.032,at-.028,Mt],[nt-tt*.106,at-.036,Mt]]),tt<0);for(let nt of[-1,1]){p.box(M,tt*.53,.748,nt*b,.16,.363,.771),mt(f,d,.021,[.584,.87,nt*b-.33],[.59,1.065,nt*b],[.582,.87,nt*b+.33]),mt(f,9010019,.021,[.597,.999,nt*b],[.595,1.196,nt*b]);for(let at=0;at<3;at++)mt(f,i===2?_:14127647,.013,[.527,1.036+at*.043,nt*b],[.604,1.042+at*.043,nt*b+.059],[.665,1.05+at*.043,nt*b])}let It=[.953,1.078,-.643],yt=[.964,1.144,.02],Ut=[.996,1.191,.677],Dt=[.885,.626,-.713],Pt=[.929,.689,.526],Qt=[.891,.572,.726],re=[.938,1.068,.24],z=[.922,.728,-.21];k(u,v,It,yt,re,z,Dt),k(u,v,yt,Ut,re),k(u,v,Ut,Qt,Pt),k(u,2434086,Dt,z,Pt,Qt),k(u,v,It,Dt,[.698,.615,-.729],[.679,1.101,-.714]),k(u,v,Ut,[.664,1.157,.745],[.644,.596,.698],Qt);let U=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],it=[re,Ut,Pt,z];for(let nt=0;nt<4;nt++)k(u,nt===3?3749945:2368553,it[nt],it[(nt+1)%4],U[(nt+1)%4],U[nt]);k(g,m,...U);for(let nt=0;nt<4;nt++)mt(f,d,.009,[.777,.819+nt*.048,.23+nt*.023],[.775,.819+nt*.048,.495+nt*.021]);k(u,M,Dt,Qt,[.923,.45,.68],[.921,.458,-.692]),k(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),mt(f,d,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(_,tt*.876,.494,0,.114,.091,1.346);for(let nt=0;nt<8;nt++)f.bar(d,.014,X(.932,.498,-.611+nt*.17),X(.946,.498,-.611+nt*.17),6);mt(f,d,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let q=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let nt=0;nt<2;nt++){let at=nt?i+1:0;for(let Mt of["012345","12","01643","01623","5612","05623"][at]){let[qt,Wt,Bt,Kt]=q[Mt],rt=(Vt,Ht)=>[.941+Ht*.026,.833+.179*Ht,-.425-tt*((nt-.5)*.121+(Vt-.5)*.078+.026*Ht)];mt(p,i===1?16770232:m,.018,rt(qt,Wt),rt(Bt,Kt))}}let ot=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let nt=0;nt<3;nt++){let at=ot[nt],Mt=ot[nt+1];k(u,nt===0?v:2368293,at,Mt,[Mt[0],.668,Mt[2]+.063],[at[0],.668,at[2]+.063]),mt(f,x,.008,at,Mt)}let et=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];k(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),mt(p,M,.024,...et);for(let nt=0;nt<3;nt++){let at=P(et[0],et[1],nt/3+.025),Mt=P(et[0],et[1],(nt+1)/3-.006);mt(h,16774623,.013,[at[0],at[1],at[2]-.032],[Mt[0],Mt[1],Mt[2]-.032])}mt(h,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),k(u,M,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),k(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),mt(f,_,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let nt=0;nt<4;nt++)mt(f,d,.012,[nt*.081,.553,-1.953],[nt*.081,.692,-2.046]);k(u,_,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),k(u,M,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let _t=[];for(let nt=0;nt<=24;nt++){let at=nt*.04,Mt=G(at);_t.push([X(at,H(at),Mt-.021),X(at,V(at),Mt-.021)])}R(g,m,_t,tt<0),E(f,d,.022,_t.map(nt=>nt[1])),E(f,x,.009,_t.map(nt=>nt[0]));let pt=Array.from({length:17},(nt,at)=>X(.052*at,1.154+.003*T(at*.18),G(.052*at)+.016));E(p,4196359,.029,pt),E(h,16718603,.014,pt.map(([nt,at,Mt])=>[nt,at,Mt+.022])),E(h,16738387,.005,pt.map(([nt,at,Mt])=>[nt,at,Mt+.033]));let At=X(.851,1.063,1.942);O(f,M,X(.851,1.063,1.84),At,.105,28),h.put(new We(.073,.009,7,32),16717830,At[0],At[1],At[2]+.006),f.put(new We(.095,.009,7,32),d,...At),F(p,m,At[0],At[1],At[2],.063,28),k(u,M,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),k(u,d,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),k(u,M,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),O(f,d,X(Q,.805,1.813),X(Q,.805,2.088),.104,28),O(p,m,X(Q,.805,2.088),X(Q,.805,2.102),.091,28),f.put(new We(.097,.008,7,32),_,tt*Q,.805,2.1),k(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),mt(f,_,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),k(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let nt of[.286,.476,.612]){let at=1.981-nt*.081;k(u,d,[nt,.682,at],[nt,.417,at-.12],[nt,.408,1.486],[nt,.612,1.65]),mt(f,_,.011,[nt,.674,at],[nt,.412,at-.127])}for(let nt=0;nt<3;nt++)F(f,M,tt*(.079+nt*.207),.687,1.999-.013*nt,.012);k(u,_,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),F(f,d,tt*.205,.594,1.98,.019)}let st=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let tt of[-1,1])I(u,v,st.map(([X,k,lt,mt])=>[[0,mt,X],[tt*(lt-.028),mt-.005,X],[tt*lt,mt-.024,X],[tt*(lt+.022),k,X]]),12,tt<0),N(g,m,[0,1.581,0],[0,1.655,0],[tt*.14,1.65,0],[tt*.17,1.629,0],[tt*.188,1.581,0]);for(let tt=-4;tt<=4;tt++)f.box(d,tt*.029,1.61,-.003,.006,.037,.018);for(let[tt,X]of[[u,i===2?s:r],[f,e],[p,o],[J,n],[g,l],[h,a]]){let k=tt.finish(X);k.castShadow=X!==a&&tt!==J,c.add(k)}return c}var{sin:ao,cos:Ou,PI:Fm,min:NT,max:br}=Math,ku=W,qb=new ku(0,1,0);function Yb(i,t,e,n,r=!1){i.position.copy(t),n.subVectors(e,t),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(qb,n.normalize())}var Nm=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function Bm(i,t,e){let n=new ku,r=new ku,s=new ku,o=0,a=0,l=0,c=0,u=0,f=0,p,h=0,g=0,v=0;return(x,d)=>{if(!d&&p!==void 0)return;let _=Nm[x.suspension]||Nm[0],M=p===void 0||x.s<p-4||x.s>p+22;M&&(o=a=l=c=u=f=v=0,h=x.v,g=x.vy);let m=Nt(d,0,.075),y=ao(x.yaw),b=Ou(x.yaw),A=ao(x.pitch),T=Ou(x.pitch),w=ao(x.roll),S=Ou(x.roll),C=Nt((x.v-h)/Math.max(.001,m),-29,23),P=Nt((x.vy-g)/br(.001,m),-10,24);h=x.v,g=x.vy,p=x.s;let E=S*b-w*A*y,R=-w*A*b-S*y,N=w*T,I=-w*b-S*A*y,O=-S*A*b+w*y,F=S*T,G=0,V=0,H=0;for(let ut of t){let L=ut.d*.931,ct=ut.z;ut.baseX=x.x-ct*T*y,ut.baseS=x.s-ct*T*b;let bt=ut.baseX+L*E+e*I,It=ut.baseS+L*R+e*O,yt=(Ct(bt+.22,It)-Ct(bt-.22,It))/.44,Ut=(Ct(bt,It+.22)-Ct(bt,It-.22))/.44;ut.radiusY=e/Math.sqrt(1+yt*yt+Ut*Ut),ut.baseX+=yt*ut.radiusY,ut.baseS+=Ut*ut.radiusY;let Dt=Ct(bt+yt*ut.radiusY,It+Ut*ut.radiusY);ut.axisY=br(.55,F-yt*I-Ut*O),ut.axisX=N-yt*E-Ut*R,ut.ground=(Dt-x.y+ut.radiusY+ct*A-L*N-e*F)/ut.axisY,ut.bump=ct<0?_.front:_.rear,ut.contact??={x:0,s:0,y:0,gap:0,load:0};let Pt=Nt(x.v/14,0,1)*(.019*ao(It*.438+bt*.63)+.012*ao(It*.882-bt*1.27)),Qt=ut.ground+Pt;ct<0?G+=Qt*.5:V+=Qt*.5,H+=Qt*ut.d*.25}let J=Nt(1-x.air*9,0,1),st=Nt((G-V)*.32,-.155,.155)*J+C*.00164*J,tt=Nt(H*.8+x.steer*Nt(x.v*.003,0,.103),-.16,.16)*J,X=Nt((G+V)*.47-P*.00275,-.071,.105)*J;!M&&x.land>v+.06&&(a-=x.land*(5.25+7*_.ride),c+=Nt(G-V,-.3,.3)*x.land*3),v=x.land;let k=Math.max(1,Math.ceil(m*180)),lt=m/k;for(let ut=0;ut<k;ut++)a+=((X-o)*_.rate-a*_.damping)*lt,o+=a*lt,c+=((st-l)*205-c*(14+_.damping*.42))*lt,l+=c*lt,f+=((tt-u)*146-f*(10+_.damping*.39))*lt,u+=f*lt;let mt=-.3,wt=-.3;for(let ut of t){ut.bias=ut.d*.93*ao(u)*Ou(l)-ut.z*ao(l);let L=ut.ground-ut.bias-ut.bump;ut.z<0?mt=br(mt,L):wt=br(wt,L)}let Ft=br(mt,wt);if(o<Ft&&(o=Math.min(.33,Ft),a<0)){let ut=Nt((wt-mt)/.14,-1,1);c+=a*ut*.56/Math.abs(t[0].z),a*=.62*Math.abs(ut)-.13}i.position.y=o+_.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let ut of t){let{w:L,d:ct,z:bt,lower:It,upper:yt,spring:Ut,sleeve:Dt,blade:Pt}=ut,Qt=o+ut.bias,re=Nt(ut.ground-Qt,-_.drop,ut.bump)-_.ride,z=Math.sqrt(br(.18,.682**2+.068**2-(re-.068)**2)),U=ct*(z-.682)*ut.axisX/ut.axisY,it=Nt(ut.ground-Qt-U,-_.drop,ut.bump);M&&(ut.stroke=it,ut.rate=0,ut.spin=0);let q=ut.stroke;for(let Wt=0;Wt<k;Wt++)if(ut.rate+=((-_.drop-ut.stroke)*404-ut.rate*_.shock)*lt,ut.stroke+=lt*ut.rate,ut.stroke<=it){ut.stroke=it,ut.rate=Nt((it-q)/br(.001,m),-3,0);break}let ot=ut.stroke-_.ride,et=ct*(.931+Math.sqrt(br(.18,.682**2+.068**2-(ot-.068)**2))-.682),_t=e+Qt+ut.stroke,pt=ut.contact;pt.x=ut.baseX+et*E+_t*I,pt.s=ut.baseS+et*R+_t*O,pt.y=Ct(pt.x,pt.s),pt.gap=br(0,x.y+et*N+_t*F-bt*A-ut.radiusY-pt.y);let At=(ut.stroke-q)/br(.001,m),nt=1+ut.stroke*2.6+At*.124;pt.load=Nt(nt,.03,2.15)*Nt(1-pt.gap/.018,0,1),ut.spin=(ut.spin-ct*x.v*m/e)%(2*Fm),L.position.set(et,_t,bt),L.rotation.set(ut.spin,(ct<0?Fm:0)+(bt<0?-x.steer*.37:0),ct*ot*.196,"ZYX");let at=(Wt,Bt,Kt,rt,Vt,Ht,$t,zt=!1)=>{n.set(ct*Bt,Kt,rt).applyMatrix4(i.matrix),r.set(et-ct*Vt,_t+Ht,bt+$t),Yb(Wt,n,r,s,zt)};at(It,.159,.462,bt,.09,-.054,0),at(yt,.291,.646,bt,.128,.083,0),Pt&&at(Pt,.555,.497,.417,.119,-.066,.048);let Mt=bt<0?-1:1,qt=bt<0?1.043:1.167;at(Ut,.596,qt,bt+Mt*.136,.194,-.036,Mt*.114),at(Dt,.596,qt,bt+Mt*.136,.194,-.036,Mt*.114,!0)}}}function Ea(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new ue,c=0;for(let u=0;u<i.length;++u){let f=i[u],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,f=[];for(let p=0;p<i.length;++p){let h=i[p].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=i[p].attributes.position.count}l.setIndex(f)}for(let u in s){let f=zm(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){let h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][p]);let g=zm(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function zm(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new ge(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let p=0,h=u.count;p<h;p++)for(let g=0;g<e;g++){let v=u.getComponent(p,g);a.setComponent(p+f,g,v)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}var be=2106155,je=1053979,Ca=10266030,ys=16774607,_s=W,Jl=new ye({vertexColors:!0,roughness:.58,metalness:.13}),Kl=new ze({vertexColors:!0});function Ke(){let i=[];function t(s,o,a,l,c,u=0,f=0,p=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(p),s.translate(a,l,c);let h=new ie(o),g=new Float32Array(s.attributes.position.count*3);for(let v=0;v<g.length;v+=3)h.toArray(g,v);s.setAttribute("color",new ge(g,3)),i.push(s)}function e(s,o,a,l,c,u,f,...p){t(new gn(c,u,f),s,o,a,l,...p)}function n(s,o,a,l,c=7,u=o){let f=new _s(...l).sub(new _s(...a));t(new li(u,o,f.length(),c),s,...a.map((p,h)=>(p+l[h])/2),new un().setFromUnitVectors(new _s(0,1,0),f.normalize()))}function r(s=Jl){let o=new ee(Ea(i),s);return o.castShadow=s===Jl,o.receiveShadow=!0,i=[],o}return{put:t,box:e,bar:n,finish:r}}var Jd=new Map,$d=new Map,Vm=["07","21","46","13","88"],ar=new ye({vertexColors:!0,metalness:.72,roughness:.243}),Gm=new ye({vertexColors:!0,side:Me,roughness:.208,metalness:.28}),np=new ye({vertexColors:!0,roughness:.94});var Rn=2369322,le=4933961,Ia=1184535,an=12105391,{PI:Le,sin:ln,cos:Nn}=Math,Ra={value:null};function Zb(i){if(Ra.value&&(!i||Ra.value.image.width===4096))return;let t=721,e=()=>(t=t*16807%2147483647)/2147483647,n=Vu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=e()*s,c=e()*o,u=(e()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=e()*s,c=e()*o,u=(.62+e()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=e()*s,c=e()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=e()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+e()**3*84+4,c+e()*13-6),r.stroke()}});n.wrapS=n.wrapT=dr,n.colorSpace=nr,Ra.value?.dispose(),Ra.value=n}function Pa(i,t){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
   outgoingLight+=skyRaid*levelRaid*(1.-roughnessFactor*.79)*(${t});
   #include <opaque_fragment>
 `)}ar.onBeforeCompile=i=>Pa(i,".95");function jl(i,t){let e=i.clone();return e.customProgramCacheKey=()=>"raid-v4-"+t,e.onBeforeCompile=n=>{n.uniforms.raidWearMap=Ra,n.vertexShader=`varying vec3 vRaidPos;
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
    float patina=(.027+grit.r*.43+grit.g*.63)*${t.toFixed(2)};
    patina*=.17+.65*(1.-smoothstep(.53,1.59,vRaidPos.y));
    diffuseColor.rgb*=1.-grit.g*.21;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.344,.177,.076),min(.55,patina));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.54,.44),grit.b*.67);
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+patina*.49-grit.b*.24,.13,.97);
  `),(i===Gm||i===ar||i===Jl)&&Pa(n,(i===Jl?".39":i===ar?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},e}var ip=jl(Jl,.76),Hm=jl(ar,.58),Wm=jl(Gm,.69),Jb=jl(ar,.93),$l=jl(new ye({vertexColors:!0,side:Me,metalness:.83,roughness:.187}),.24),$b=$l.onBeforeCompile;$l.onBeforeCompile=i=>{$b(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var ep=new ye({vertexColors:!0,metalness:.21,roughness:.24});ep.onBeforeCompile=i=>{Pa(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function Zr(i,t,e){let n=t.finish(e);return n.castShadow=e!==Kl,i.add(n),n}function De(i,t,...e){let n=[];for(let s=2;s<e.length;s++)n.push(...e[0],...e[s-1],...e[s]);let r=new ue;r.setAttribute("position",new oe(n,3)),r.computeVertexNormals(),i.put(r,t,0,0,0)}function Vu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new Un(n);return r.colorSpace=Ye,r.anisotropy=4,r}function Om(i,t,e,n,r,s,o,a=0,l=0){let c=new ee(new Ie(s,o),new ye({map:t,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Pa(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(e,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function Kb(i,t){let e="#"+t.toString(16).padStart(6,"0");return Vu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,p,h,g,v,x=v)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,p),n.lineTo(f+h,p-g),n.lineTo(f+h+x,p-g),n.lineTo(f+v,p),n.fill()};n.fillStyle=e,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(Vm[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Ls[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*Le),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*Le),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,p=a()*s;n.beginPath(),n.moveTo(f,p),n.lineTo(f+a()**4*133,p-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var Kd,Xm=np.clone();Xm.onBeforeCompile=i=>{Kd||(Kd=Vu(1024,1024,(t,e)=>{t.fillStyle="#000",t.fillRect(0,0,e,e),t.translate(512,512),t.fillStyle="#e5dbbf",t.textAlign="center",t.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){t.save(),t.rotate(-.064*(n.length-1));for(let r of n)t.fillText(r,0,-335),t.rotate(.128);t.restore(),t.rotate(Le)}for(let n=0;n<72;n++)t.fillStyle=n%6===0?"#75604e":"#362f29",t.fillRect(-4,-458,8,36),t.rotate(Le/36)})),i.uniforms.tireArtwork={value:Kd},i.uniforms.raidWearMap=Ra,i.vertexShader=`varying vec3 vTire;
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
 `)};function jb(i,t,e,n){let r=t?.252:.21,s=t?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(v,x)=>i.put(new vi(x.map(([d,_])=>new Xt(_,d)),o),v,0,0,0,0,0,-Le/2),f=(v,x,d,_,M=0,m=0,y=8)=>{let b=m*Nn(M),A=m*ln(M);i.bar(v,x,[d,b,A],[_,b,A],y)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let p=t?5:e?12:8,h=t?12302512:e?11118498:1579292,g=t?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:e?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<p;v++){let x=v*Le*2/p,d=Nn(x),_=ln(x),M=(m,y,b)=>[y,m*d-b*_,m*_+b*d];for(let m=1;m<g.length;m++){let[y,b,A]=g[m-1],[T,w,S]=g[m];if(De(i,h,M(y,b,-A),M(T,w,-S),M(T,w,S),M(y,b,A)),!!n)for(let C of[-1,1]){let P=[M(y,b,A*C),M(T,w,S*C),M(T,w-.008,(S+.006)*C),M(y,b-.008,(A+.006)*C)],E=[P[3],P[2],M(T,w-.039,S*C),M(y,b-.039,A*C)];De(i,t?a:e?13420997:l,...C>0?P:P.reverse()),De(i,l,...C>0?E:E.reverse())}}n&&t&&De(i,l,M(.094,.114,-.005),M(.18,.146,-.004),M(.219,.147,0),M(.18,.146,.004),M(.094,.114,.005))}if(f(h,t?.067:.085,.064,e?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(e?a:c,.031,.14,.148,0,0,n?20:10),n){let v=t?5:6;for(let x=0;x<v;x++){let d=(x+.5)*2*Le/v;f(c,.012,.108,.128,d,.053,8),f(a,.008,.128,.139,d,.053,6)}for(let x=0;x<24;x++){let d=x*Le/12;f(c,.005,.061,.062,d,s*.785,6)}}if(!t)for(let v=0;v<(n?24:12);v++){let x=v*2*Le/(n?24:12);f(l,.008,.151,.156,x,.19,6),n&&f(a,.0055,.156,.161,x,.19,6)}}function rp(i,t=!0,e=0,n=0){let r=e===2,s=e===1&&n===2,o=e?"race-"+e+"-"+s+"-"+t:i+(t?16777216:0);if(Jd.has(o))return Jd.get(o).clone();let a=new Ee,l=Ke(),c=Ke(),u=Ke(),f=r?.244:.196,p=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new vi(p.map(y=>new Xt(...y)),t?48:24),2697001,0,0,0,0,0,-Le/2);let h=(y,b,A)=>{let T=[],w=y.length;for(let E of[0,1])for(let[R,N]of y){let I=E?.87:1.04;R=b+(R-b)*I,N=A+(N-A)*I;let O=.448-.86*Math.max(0,Math.abs(R)-.027)**2-5*Math.max(0,R-.109)**2-.041*(1-E);T.push(R,O*Nn(N/.44),O*ln(N/.44))}let S=new ue,C=[];for(let E=0;E<w;E++){let R=(E+1)%w;C.push(E,R,w+R,E,w+R,w+E),E>1&&C.push(w,w+E-1,w+E)}S.setAttribute("position",new oe(T,3)),S.setIndex(C);let P=S.toNonIndexed();return P.computeVertexNormals(),P},g=h(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=h(e===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),x=h([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),d=r?t?32:23:e===1?t?28:20:t?30:21;for(let y=0;y<d;y++){let b=y*2*Le/d;for(let A of[-1,1]){let T=b+(A===1?0:Le/d),w=(S,C,P)=>{let E=new un().setFromEuler(new Ln(P,A<0?Le:0,0));u.put(S.clone(),C,0,0,0,E)};w(g,y%4===1?5260859:4340791,T),w(v,4209462,T+.058*A),t&&!(y%2)&&w(x,3617325,T-.035*A),(t||!(y%3))&&u.box(3552047,.153*A,.362*Nn(T),.362*ln(T),.018,e===1?.092:.068,e===1?.046:.032,T)}}if(e)jb(c,r,s,t);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),t&&(c.put(new We(.161,.009,6,36),1578777,.122,0,0,0,Le/2),c.put(new We(.183,.013,6,36),3486258,.138,0,0,0,Le/2),c.put(new We(.202,.006,6,44),an,.152,0,0,0,Le/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(Ia,.094,[.096,0,0],[.125,0,0],16),c.bar(an,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let b=y*Le/5;if(c.box(4472376,.124,.13*Nn(b),.13*ln(b),.043,.134,.033,b),!!t){c.box(10062969,.147,.12*Nn(b),.12*ln(b),.007,.111,.009,b),c.bar(Ia,.01,[.097,.121*Nn(b+.29),.121*ln(b+.29)],[.102,.121*Nn(b+.29),.121*ln(b+.29)],7);for(let A of[0,.5]){let T=b+A*Le/5;c.bar(14931911,.007,[.151,.196*Nn(T),.196*ln(T)],[.164,.196*Nn(T),.196*ln(T)],5)}}}if(c.put(new We(.191,.02,t?6:4,t?36:20),i,.14,0,0,0,Le/2),t){l.put(new We(.26,.006,4,36),6641740,.149,0,0,0,Le/2),l.put(new We(.32,.005,4,36),5984840,.155,0,0,0,Le/2);for(let y=0;y<6;y++){let b=y*Le/3;c.bar(14538185,.011,[.126,.071*Nn(b),.071*ln(b)],[.151,.071*Nn(b),.071*ln(b)],6)}}}let _=Zr(a,l,Xm),M=u.finish(np),m=_.geometry;return _.geometry=Ea([m,M.geometry]),m.dispose(),M.geometry.dispose(),Zr(a,c,ar),Jd.set(o,a),a.clone()}function km(i,t,e,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[g,v,x,d,_,M]of u){let m=(S,C)=>[S*r,C,g],y=l?(g-.574)/1.153:-g-.753,b=(S,C)=>m(d+(v-d)*S,_+(x-_)*S+C),A=.27+.32*y,T=.11-.083*y,w=[m(d,_),b(A-T,.023),b(A,.028),b(A+.036,.033),b(.721,.033),m(v-.044,x+.008),m(v-.016,x-.006),m(v+.002,x-.033),m(v+.006,M+.036),m(v+.003,M),m(v-.036,M-.012),m(d-.015,M-.014)];if(f){let S=[s,be,o===2?le:16378313,s,s,s,s,Rn,je,be,je,be];for(let C=0;C<w.length;C++){let P=(C+1)%w.length;De(i,S[C],f[C],w[C],w[P],f[P])}t.bar(le,.011,f[9],w[9],6),t.bar(o===2?an:16444624,.005,f[7],w[7],5),(l||y<.87)&&t.bar(le,.007,f[4],w[4],6)}else De(i,Rn,...w);if(t.bar(an,.01,m(v-.006,M+.032),m(v+.012,M+.032),6),y>.16&&y<.94){let[S,C,P]=w[4];t.bar(Ia,.016,[S,C-.004,P],[S,C+.003,P],9),t.bar(an,.009,[S,C+.002,P],[S,C+.009,P],6)}f=w}if(De(i,s,...f),!l){De(i,je,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let p=1.754;De(i,be,[r*.462,1.209,p],[r*.77,1.253,p],[r*.961,1.231,p],[r*.922,1.092,p],[r*.682,1.029,p],[r*.46,1.107,p]),e.box(je,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let h=(g,v,x,d,_=.014,M=16720138)=>n.bar(M,_,[g*r,v,p+.01],[x*r,d,p+.01],7);if(h(.542,1.169,.898,1.202,.019),h(.898,1.202,.881,1.129,.018),a)h(.881,1.128,.716,1.077);else for(let g=0;g<4;g++)h(.65+.054*g,1.106+.005*g,.69+.054*g,1.11+.005*g,.011);for(let g=0;g<9;g++)n.box(16756096,r*(.566+.038*g),1.171+.00355*g,p+.03,.028,.009,.006,0,0,r*.096);h(.929,1.203,.912,1.149,.009,16747560),t.bar(le,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),t.bar(le,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function qm(i){if($d.has(i))return $d.get(i).clone();let t=new Ee,e=Ke(),n=Ke(),r=Ke(),s=Ke(),o=i===2?15857147:Ls[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,p=a?.774:.752,h=Kb(i,o);e.box(je,0,.56,-.127,1.13,.25,2.64),e.box(le,0,.424,-.12,.94,.04,2.74),e.box(Rn,0,.823,.14,1.39,.446,1.53),e.box(be,0,.965,-.713,1.32,.22,.39),e.box(Ia,0,.837,.985,.891,.498,.83),e.bar(le,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(le,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(le,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(le,0,.579,1.447,.53,.367,.43),e.box(Ia,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let y=m*p,b=m*c;km(r,n,e,s,m,o,i,a,!1),i!==2&&km(r,n,e,s,m,o,i,a,!0),De(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),n.bar(an,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let E=0;E<3;E++){let R=m*(.056+.112*E);n.bar(le,.014,[R,.597,-1.85],[R,.59,-1.871],6),n.bar(Ca,.01,[R,.59,-1.87],[R,.582,-1.879],6),e.bar(je,.02,[R,.568,-1.785],[R,.506,-1.642],7)}for(let E=0;E<7;E++)n.box(7829881,m*(.021+E*.045),.798,-1.794,.008,.226,.008);De(r,le,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),De(r,Rn,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),De(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let E=0;E<3;E++){let R=m*(.047+E*.081);n.bar(je,.024,[R,.541,1.811],[R,.548,1.832],8),n.bar(14538690,.012,[R,.541,1.832],[R,.545,1.838],6)}n.bar(le,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),n.bar(le,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),e.box(Ia,m*.217,.601,1.85,.089,.097,.072),n.bar(an,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),e.put(new We(.054,.013,6,16),i===2?15832074:14233612,m*.219,.551,1.892,.111);for(let E=0;E<3;E++)e.box(je,.111*m,.677+.021*E,1.809,.195,.012,.023);n.bar(le,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let E of[-.737,.737])n.bar(le,.031,[.802*m,.503,E],[.613*m,.527,E*1.103],8);e.bar(be,.045,[y*.77,.52,-.882],[y,.53,.869]),e.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),e.bar(be,.035,[y,1.09,-.957],[b,l,u]),e.bar(be,.033,[b,l,u],[b,l,f]),e.bar(be,.035,[b,l,f],[y,.78,.76]),e.bar(be,.032,[b,l,f],[y*.84,1.11,1.415]),e.bar(be,.026,[b,l,f],[-b,1.017,.582]),e.bar(be,.021,[y,1.017,-.76],[y,1.15,.602]),e.bar(be,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),De(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),De(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),De(r,be,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),De(r,Rn,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),Om(t,h,y+m*.004,.876,-.029,1.129,.469,m*Le/2);for(let E=0;E<4;E++)n.bar(Ca,.012,[y,.623,E*.335-.58],[y+m*.018,.623,E*.335-.58],6);let A=(E,R)=>{let N=c+(p-c)*R,I=u+(f-u)*E;return[N*m,l-.006-(l-1.071-E*.123)*R,I+(E*.732+(1-E)*-.915-I)*R]};for(let E=1;E<8;E++)e.bar(2500136,.01,A(E/8,0),A(E/8,1),5);for(let E=1;E<5;E++)e.bar(2434087,.011,A(0,E/5),A(1,E/5),5);e.bar(be,.025,[y,1.204,.713],[y*.896,l-.018,f]),e.bar(be,.032,[y,1.07,-.92],[y,1.084,-.756]),e.bar(be,.023,[y*.862,.869,1.152],[y,1.193,.591]),De(r,Rn,[y,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let E=0;E<4;E++)n.bar(le,.015,[m*(.776+E*.006),.919+E*.065,.638],[m*(.812+E*.021),.983+E*.065,.841],5);let T=a?.882:1.002;De(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[0,T,-1.79]),De(r,o,[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[.594*m,T+.055,-1.709],[.595*m,1.17,-.911]),De(r,be,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,T+.033,-1.71],[0,T+.022,-1.8]),De(r,be,[y*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[y*.91,T-.121,-1.741]),e.bar(be,.023,[0,1.103,-.909],[y,1.132,-.9]),De(r,Rn,[y*.845,1.152,-.898],[m,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),De(r,Rn,[y*.92,T+.036,-1.72],[m*.36,T,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let w=(E,R)=>[E*m,T+R,-1.855+.095*E];De(r,je,w(.368,-.046),w(.81,.069),w(.761,-.038),w(.484,-.154)),n.bar(le,.015,w(.368,-.046),w(.81,.069),7),e.box(je,.591*m,T-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),n.bar(le,.018,[.396*m,T-.139,-1.825],[.793*m,T-.037,-1.786],9);for(let E=0;E<3;E++){let R=.555+E*.084;e.bar(6314326,.03,[m*R,T-.073+E*.022,-1.764],[m*R,T-.073+E*.022,-1.803+.009*E],10),s.bar(16774874,.019,[m*R,T-.072+E*.022,-1.803+.009*E],[m*R,T-.072+E*.022,-1.812+.009*E],9)}let S=Math.atan((1.113-T)/.896),C=(E,R,N)=>[m*E,1.112-(1.113-T)*R+N,-.896-.894*R];e.bar(le,.014,C(.572,.03,.042),C(.591,.936,.037),7);for(let E of[.13,.802])n.bar(an,.028,C(.498,E,.027),C(.498,E,.037),12),e.bar(je,.017,C(.498,E,.036),C(.498,E,.042),10);e.box(be,...C(.372,.456,.025),.184,.029,.319,-S);for(let E=0;E<5;E++)n.box(le,...C(.372,.323+.066*E,.048),.16,.012,.041,-S-.358);if(s.bar(ys,.011,w(.41,-.05),w(.758,.04),7),s.bar(ys,.009,w(.759,.04),w(.724,-.027),7),s.bar(ys,.009,w(.424,-.056),w(.489,-.124),7),De(r,be,C(.537,.1,.057),C(.554,.83,.055),C(.272,.96,.045)),De(r,ys,C(.497,.742,.057),C(.527,.794,.058),C(.281,.96,.047)),e.bar(le,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?ys:le,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),n.bar(i===2?ys:le,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),e.put(new We(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),i===1)for(let E=0;E<5;E++){let R=.425+.077*E;n.bar(le,.014,[m*R,T-.186+.027*E,-1.846],[m*(R+.05),T+.012+.026*E,-1.838],5)}i===3&&(De(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,T+.049,-1.71],[m*.033,T+.034,-1.791]),n.bar(an,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),e.bar(je,.021,[0,1.148,-.913],[p*m,1.148,-.913]),n.bar(le,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),e.bar(je,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),e.bar(be,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),e.box(je,y*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),n.box(Ca,y*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),e.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),e.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),e.box(be,.365*m,1.131,.047,.42,.423,.311),e.put(new wn(.166,16,12),m>0?le:Rn,.345*m,1.407,.031),e.put(new wn(.168,16,3,0,Le*2,.89,.184),o,.345*m,1.407,.031),n.put(new wn(.169,16,3,0,Le*2,1.87,.087),an,.345*m,1.407,.031),e.box(Rn,.345*m,1.329,-.088,.179,.067,.114,.14),n.put(new wn(.17,16,5,-.16,Le+.32,1.12,.67),2699835,.345*m,1.407,.031,0,Le,0);for(let E of[-1,1])e.bar(E===1?o:Rn,.048,[m*.347+E*.16,1.274,.017],[m*.347+E*.137,1.141,-.382]);let P=new xi([new _s(m*.321,.773,1.633),new _s(m*.539,.811,1.691),new _s(m*.62,1.16,1.412),new _s(m*.568,1.321,1.104)]);e.put(new ps(P,14,.017,5,!1),2632493,0,0,0);for(let E=0;E<3;E++){let R=P.getPoint(E*.27+.24),N=P.getTangent(E*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,R.clone().sub(N).toArray(),R.clone().add(N).toArray(),6)}e.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let E of[-.64,.59]){n.box(le,y+m*.008,.813,E,.032,.171,.073);for(let R of[.762,.867])n.bar(an,.011,[y,R,E],[y+.029*m,R,E],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*m,1.121,.568],14),e.bar(1645596,.043,[y+.016*m,1.121,.568],[y+.022*m,1.121,.568],12),n.box(8750212,y+.026*m,1.121,.568,.018,.013,.058);for(let E=0;E<6;E++){let R=E*.052;n.bar(E%2?11707281:7362629,.083,[m*(.336+R*.1),.87+R*.155,1.445+R],[m*(.338+R*.1),.873+R*.155,1.464+R],12)}for(let E=0;E<4;E++){let R=E*Le/2+.785;n.bar(15720647,.007,[m*.375+.078*Nn(R),.931+.077*ln(R),1.856],[m*.377+.078*Nn(R),.934+.077*ln(R),1.883],5)}n.bar(le,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),n.bar(an,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let E of[-1,1]){let R=E*(a?1.37:1.327),N=R+E*.136,I=E<0?1.043:1.167;e.bar(be,.053,[m*.424,.666,R],[m*.538,I,N],8),n.bar(le,.036,[m*.53,I,N],[m*.675,I,N],9),n.bar(an,.022,[m*.676,I,N],[m*.703,I,N],6);for(let O of[-1,1])n.bar(le,.041,[m*.177,.462,R+.173*O],[m*.378,.685,R+.174*O],7)}n.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let E of[.965,1.35])e.box(be,.558*m,E,1.114,.122,.04,.13);e.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),e.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),e.bar(be,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),n.bar(le,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),n.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),n.bar(Ca,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),n.put(new We(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),e.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let g=Ke();De(g,7574687,[-p,1.135,-.928],[p,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let v=g.finish(new ye({vertexColors:!0,side:Me,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=m=>{Pa(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},t.add(v),e.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),e.bar(je,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),e.put(new We(.156,.017,7,24),le,-.356,1.184,-.39,-.395),e.bar(le,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),e.box(Rn,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])e.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),e.box(o,m*.259,.668,-1.877,.103,.037,.062),e.box(be,m*.259,.661,-1.902,.047,.022,.031);e.box(je,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)n.box(le,0,.695+.052*m,-1.795,.671,.016,.022);e.bar(be,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),e.bar(be,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),e.bar(be,.035,[-c,l,u],[c,l,u]),e.bar(be,.032,[-c,l,f],[c,l,f]),e.bar(be,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),e.bar(be,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){n.put(new We(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let y=0;y<8;y++){let b=y*Le/4;e.box(le,m*.245+.105*Nn(b),1.365+.105*ln(b),.801,.131,.052,.023,0,0,b+.29)}n.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}e.box(Rn,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)n.box(le,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)e.box(je,0,1.36+.051*m,.784+.005*m,.956,.018,.014);e.box(be,0,l-.115,.701,1.285,.102,.061);for(let m of[-1,1])e.bar(be,.026,[c*m,l,f],[.593*m,l-.106,.701]),n.bar(le,.016,[c*m,l,f],[.591*m,l-.233,.692]);e.box(Rn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let m=-8;m<=8;m++)n.box(le,.065*m,l-.043,.715,.049,.014,.026);if(i===2&&e.box(be,0,l-.209,.711,1.129,.128,.036),a)for(let m of[-1,1])s.box(16719893,.489*m,l-.11,.737,.214,.065,.021),s.box(16759393,.283*m,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,l-.121,.752,.042,.017,.009)}let x=rp(o),d=a?.521:.239,_=a?1.51:1.659;x.rotation.set(d,0,Le/2),x.position.set(0,1.363,_),t.add(x);for(let m of[-1,1]){let y=i===0?14907172:i===2?15247927:o,b=(w,S,C)=>[w*m,1.363+S*Nn(d)-C*ln(d),_+S*ln(d)+C*Nn(d)],A=[m*.188,1.197,_-.464];for(let w of[b(.185,.118,-.422),b(.185,.168,-.352),b(.185,.168,.351),b(.185,.089,.414),b(.185,-.106,.415),[.185*m,.956,1.806]]){let[S,C,P]=A,[E,R,N]=w;n.box(y,S,(C+R)*.5,(P+N)*.5,.053,.012,Math.hypot(R-C,N-P)+.005,Math.atan2(C-R,N-P)),e.box(2631204,S+m*.013,(C+R)*.5,(P+N)*.5,.006,.014,Math.hypot(R-C,N-P)+.005,Math.atan2(C-R,N-P)),A=w}let T=b(.183,.183,.221);n.box(le,...T,.077,.028,.097,d);for(let w of[.179,.255])n.box(an,...b(.183,.208,w),.087,.015,.019,d);n.box(14140075,...b(.183,.215,.217),.036,.015,.057,d),n.bar(le,.026,[.277*m,1.151,_-.217],[.277*m,1.171,_+.221],8),n.bar(le,.022,[.277*m,1.171,_+.221],[m*.144,.942,1.791],8)}let M=Vu(512,214,(m,y,b)=>{m.fillStyle="#191c1c",m.fillRect(0,0,y,b),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+Vm[i],y/2,178,459);let A=m.createLinearGradient(0,37,0,b);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),m.fillStyle=A,m.fillRect(0,0,y,b),m.fillStyle="#dfab6c80";let T=191;for(let w=0;w<1985;w++)T=T*16807%2147483647,m.fillRect(T%y,b-(T%186)**2/187,1+w%4,2);for(let w of[17,y-17])for(let S of[17,b-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(w,S,8,0,2*Le),m.fill()});e.box(be,0,.853,1.787,.495,.223,.085),Om(t,M,0,.857,1.834,.472,.197),e.box(je,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),e.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let m of[-1,1]){let y=[m*(c+.016),l+.049,u-.074],b=[m*(c+.016),l+.049,f+.074],A=[m*(c+.045),l+.011,u-.068],T=[m*(c+.045),l+.011,f+.068];De(r,o,y,b,T,A),n.bar(le,.01,A,T,7);for(let w=0;w<4;w++){let S=u+w*(f-u)/3;n.bar(an,.01,[m*(c-.014),l+.049,S],[m*(c-.014),l+.055,S],6)}}for(let m of[-1,1])e.box(Rn,m*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),e.box(16181710,m*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),De(r,be,[m*.41,l+.053,.453],[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[m*.385,l+.054,-.341]),De(r,le,[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),e.box(je,m*.49,l-.141,.71,.262,.153,.044);e.box(je,0,l+.064,.161,.58,.083,.744),e.box(je,0,l+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)n.box(le,0,l+.061+m*.023,.598,.506,.011,.023,.412);e.box(be,0,l+.104,-.285,.492,.07,.157);for(let m of[-1,1]){n.bar(le,.043,[m*.122,l+.124,.038],[m*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(an,.048,[m*.122,l+.124,y],[m*.122,l+.124,y+.031],8);e.bar(je,.033,[m*.122,l+.124,-.635],[m*.122,l+.124,-.641],8)}e.box(je,0,l-.042,u-.114,1.083,.123,.127),n.bar(le,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let m=0;m<6;m++){let y=(m-2.5)*.176;n.box(le,y,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,u-.188,.14,.071,.012);for(let b=-1;b<=1;b++)s.box(i===0?16770197:ys,y+b*.044,l-.042,u-.198,.033,.048,.011)}if(e.bar(je,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let b=0;b<4;b++){let A=(b-1.5)*.268;e.bar(je,.131,[A,l+.149,u+.048],[A,l+.149,u-.128],16),n.bar(ys,.129,[A,l+.149,u-.129],[A,l+.149,u-.148],16),s.bar(16772036,.108,[A,l+.149,u-.148],[A,l+.149,u-.157],16)}let m=Ke(),y=15199730;for(let b of[-1,1]){De(m,y,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.965,1.22,1.667],[b*.752,1.34,1.601],[b*.481,1.315,1.63]),De(m,12306386,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.811,1.38,.796],[b*.693,1.43,1.01],[b*.752,1.34,1.601]),De(m,y,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.823,1.147,.826],[b*.9,1.081,1.533],[b*.882,1.075,1.718]),De(m,an,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.763,1.022,1.65],[b*.524,1.047,1.691]),e.box(je,b*.699,1.216,1.748,.353,.115,.053,0,0,-b*.103),s.box(12000013,b*.699,1.216,1.778,.32,.062,.025,0,0,-b*.103);for(let A=-3;A<=3;A++){let T=.699+.043*A;s.box(16738120,b*T,1.216-.0044*A,1.795,.033,.037,.011,0,0,-b*.103)}for(let A of[1.078,1.337,1.587])n.bar(le,.012,[b*.937,1.196,A],[b*.991,1.196,A],6);m.bar(y,.035,[b*.476,1.16,1.787],[b*.33,.641,1.798],10),m.bar(y,.037,[b*.332,.628,1.811],[b*.493,.717,1.794],10),m.bar(y,.033,[b*.49,.714,1.793],[b*.78,1.112,1.717],10),m.bar(y,.028,[b*.684,l-.083,.71],[b*.541,1.297,1.561],10),m.bar(y,.034,[b*.692,l+.024,u],[b*.66,l+.036,f+.11],10),e.box(16757248,b*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])m.bar(y,.021,[b*.809,.561,A*.698],[b*.798,1.071,A*.718],8)}m.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),m.box(y,0,l+.018,.649,1.379,.061,.161),Zr(t,m,$l)}if(i===4){for(let m of[-1,1])n.bar(le,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),n.bar(le,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),e.box(Rn,m*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);e.box(Rn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return Zr(t,e,ip),Zr(t,n,Hm),Zr(t,r,i===2?$l:Wm),Zr(t,s,Kl),$d.set(i,t),t.clone()}var jd=new Map;function Qb(i,t){let e=i+(t?16777216:0);if(jd.has(e))return jd.get(e);let n=Ke(),r=Ke(),s=Ke(),o=Ke(),a=Ke(),l=[],c=t?144:72,u=9;for(let g=0;g<=c;g++){let v=g/c,x=v+.036*ln(v*Le)-.012*ln(2*Le*v),d=v*u*2*Le;l.push(new _s(.069*Nn(d),.117+.737*x,.069*ln(d)))}let f=new ie(i).multiplyScalar(1.47);n.put(new ps(new xi(l),c,.0165,t?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let g of[.075,.846])n.bar(2631722,.088,[0,g,0],[0,g+.047,0],10),n.bar(16768170,.089,[0,g+.015,0],[0,g+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let g of[.059,.274,.321])a.bar(3882049,.055,[0,g,0],[0,g+.019,0],10);a.bar(an,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let p=(g,v,x,d)=>a.bar(d,x,[.12,g,0],[.12,g+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),p(.038,.293,.038,f),p(.072,.036,.041,Rn),p(.131,.124,.0395,15984335),p(.173,.019,.041,an),p(.292,.034,.042,Rn),p(.331,.014,.031,an),p(.345,.021,.015,i),a.bar(an,.014,[0,.033,0],[.12,.033,0],8);for(let g of[-1,1])r.bar(8618627,.036,[0,0,g*.184],[0,1,0],7),r.bar(an,.039,[0,0,g*.184],[0,.135,g*.159],7),s.bar(10197134,.027,[0,0,g*.156],[0,1,0],7),s.bar(f,.034,[0,.72,g*.044],[0,.91,g*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let g=0;g<5;g++)r.bar(2630954,.069,[0,.515+g*.061,0],[0,.569+g*.061,0],8,.045);r.bar(an,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(le,.042,[0,.84,-.128],[0,.84,.128],8);for(let g of[-1,1])r.bar(an,.026,[0,.84,.115*g],[0,.975,.012*g],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(an,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(le,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let g of[-1,1])o.box(f,.036*g,.59,0,.004,.46,.036);for(let g of[-1,1])o.box(8815225,0,.502,.052*g,.093,.876,.014);for(let g of[.045,.944])o.bar(le,.064,[-.056,g,0],[.056,g,0],8);let h=[r.finish(ar),s.finish(ar),n.finish(ep),a.finish(ep),o.finish(Hm)];for(let g of h)g.castShadow=!0;return jd.set(e,h),h}function t4(i,t){let[e,n,r]=t===2?[.133,.805,2.105]:t===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new li(.282,.282,2.52,16).rotateX(Le/2).translate(c*e,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new ge(f,1)),u}),o=Ea(s);for(let c of s)c.dispose();let a=new me({transparent:!0,side:Qi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
   attribute float sideSign;
   varying vec4 jet;
   varying vec3 ray;
   void main(){
    float d=sideSign;
    jet=vec4(position-vec3(${e}*d,${n},${r}),d);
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
   }`}),l=new ee(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function e4(){let t=new Float32Array(57),e=new Float32Array(19),n=new ue;n.setAttribute("position",new ge(t,3).setUsage(ve)),n.setAttribute("phase",new ge(e,1).setUsage(ve));let r=new me({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Br(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Nt((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let p=e[f]=(o*1.12+f/19)%1,h=.39+ln(12.39*f)*(.021+p*.35);t[f*3]=h+ln(o*3)*p*.25,t[f*3+1]=1.08+p*(1.67+.48*ln(f*35.81)),t[f*3+2]=1.85+p*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var sp=new ye({vertexColors:!0,metalness:.4,roughness:.136,side:Me});sp.onBeforeCompile=i=>Pa(i,".65");var Qd=new Map;function n4(i,t){let n=!i&&(t===1||t===3)?-1:i;if(!Qd.has(n)){let r=Ke(),s=Ke(),o=new Ee;o.name="Four-pod rally rail";let[a,l]=wu(i,t);r.box(be,0,a-.118,l+.051,.979,.054,.073);for(let c of[-1,1]){r.bar(le,.029,[c*.399,a-.118,l+.051],[c*.33,a-.21,l+.44],10);for(let u of[0,1]){let f=c*(.122+.244*u),p=a+.033*(1-u);r.box(je,f,p-.098,l+.043,.075,.097,.069),r.bar(je,.078,[f,p,l+.142],[f,p,l],24,.117),r.bar(Ca,.115,[f,p,l],[f,p,l-.018],24),r.bar(be,.105,[f,p,l-.018],[f,p,l-.027],24),s.put(new We(.09,.012,5,28),16747544,f,p,l-.029),s.bar(16775379,.067,[f,p,l-.026],[f,p,l-.034],20);for(let h of[-1,1])r.box(le,f+h*.071,p,l-.042,.008,.112,.011)}}Zr(o,r,ar),Zr(o,s,Kl),Qd.set(n,o)}return Qd.get(n).clone()}var i4=[qm,Lm,Um,Q1],tp=new Map;function r4(i,t){if(!i)return qm(t);let e=i*5+t;if(!tp.has(e)){let n=i4[i](t,{kit:Ke,metal:ar,paint:ip,lacquer:Wm,nickel:$l,rubber:np,bulb:Kl,glass:sp,tire:rp});tp.set(e,n)}return tp.get(e).clone()}function Ym(i,t=!1,e=null,n=0,r=!1){let s=_o.includes(e)?e:_o[pc[n][i]];Zb(t);let o=new Ee,a=r4(n,i),l=[],c=[],u=.448,f=i===2?15857147:Ls[i].color,p=n===3?Bl(i):i===1||i===3?1.37:1.327;o.add(a);let h=ym(a,n,i,Ke,sp,Kl);a.add(n4(n,i));for(let w of[-1,1]){for(let R of[-p,p]){let N=rp(f,t,n,i),I=Qb(s,t),[O,F,G,V,H]=I.slice(0,R<0?4:5).map(J=>J.clone());V.scale.x=w,N.position.set(w*.93,u,R),N.rotation.y=w<0?Le:0,N.name=(R<0?"front":"rear")+(w<0?"-left":"-right"),G.name=N.name+"-spring",l.push({w:N,d:w,z:R,lower:O,upper:F,spring:G,sleeve:V,blade:H}),o.add(N,O,F,G,V),H&&o.add(H)}let S=Ke();S.box(6579558,0,0,0,.082,.137,1.199),S.box(11247245,.046*w,-.066,0,.048,.033,1.187);for(let R of[-1,1])for(let N of[.16,.35,.547])S.bar(an,.012,[.053*w,.048,R*N],[.071*w,.048,R*N],6);for(let R=-1;R<=1;R++)S.box(le,.035*w,0,R*.508,.054,.139,.086);S.box(n?s:f,.051*w,0,0,.027,.037,.85);let C=S.finish(Jb),P=Ke();C.castShadow=!0;for(let R of[-1,1])P.bar(Ca,.027,[0,0,.38*R],[w,0,.38*R]);let E=P.finish(ar);C.position.set(w*.791,.633,0),E.position.set(w*.544,.635,0),E.scale.x=.25,c.push({head:C,shaft:E,d:w}),a.add(C,E)}let g=r?{update(){},dispose(){}}:Rm(o,a,n,Ke,ip,i),v=t4(t,n);n===3&&i===2&&(v.position.y=.714*(.927-1)),a.add(v),v.visible=!1;let x=e4();o.add(x.points);let d=i===1||i===3?1.697:i===2?1.894:1.783,_=Ke();for(let w of[-1,1])_.bar(16777215,.014,[w*.719,.629,1.59],[w*.719,1.202,1.55]),_.bar(16777215,.018,[w*.738,1.245,.709],[w*.671,d-.038,.605]),_.box(16777215,.859*w,.62,0,.011,.025,1.002);_.box(16777215,0,d-.028,.728,1.305,.033,.016);let M=_.finish(new ze({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:ci}));n===2&&M.scale.set(1.1,.88,1.12),M.visible=!1,a.add(M);let m=Bm(a,l,u),y=0,b=!1,A=1.8,T=0;return{group:o,shell:a,tires:l,dispose(){for(let{head:w,shaft:S}of c)w.geometry.dispose(),S.geometry.dispose();g.dispose();for(let w of[v,x.points,M])w.geometry.dispose(),w.material.dispose();o.clear()},update(w,S,C){o.position.set(w.x,w.y,-w.s),o.rotation.set(w.pitch,-w.yaw,w.roll,"YXZ"),y+=S,w.shield>1&&!w.out&&(b=!0),(!w.shield||w.out)&&(b=!1),w.ram>T+.01&&(A=w.fury?.72:1.8),T=w.ram,M.visible=!!(b||w.fury||w.hit>.28)&&!w.out,M.visible&&(M.material.color.setHex(w.hit>.28?16751927:w.fury&&(!b||ln(y*5)>0)?16724e3:2018047),M.material.opacity=.76+.21*ln(y*9.5)),h(w.hp,y,w.v),x.update(w,S),m(w,S);for(let{head:P,shaft:E,d:R}of c){let N=w.dir===R&&w.ram>A-.46?2.6*ln((A-w.ram)*6.82):0;P.position.x=R*(.791+N),E.scale.x=.251+N}if(v.visible=!!w.boost&&!w.out,v.visible){let P=v.material.uniforms;P.time.value=y,P.thrust.value=.86+.26*Nt(w.v/78,0,1)+(w.nitro>0?.12:0)}g.update(w,S,C)}}}var{sin:bs,cos:lo,PI:op,max:e6,min:s4}=Math,Gu=2*op;function o4(i){let t=Ke(),e=2499110,n=16747275,r=9865850;t.put(new wn(.249,16,12),e,0,0,0);for(let a of[-1,1]){t.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),t.bar(e,.103,[0,.223*a,0],[0,.26*a,0],10),t.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),t.put(new We(.198,.023,6,16),n,0,a*.155,0,op/2);for(let l=0;l<10;l++){let c=l*Gu/10;t.box(l%2?n:13127692,.235*bs(c),.069*a,.235*lo(c),.126,.113,.039,0,c,0)}}t.put(new We(.248,.012,6,16),16771968,0,0,0,op/2);let s=new ye({vertexColors:!0,roughness:.36,metalness:.32}),o=new xn(t.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(ve),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function a4(i){let t=new on().copy(new Ie(2,2)),e=2600,n=p=>{let h=new Oe(new Float32Array(e*4),4);return h.setUsage(ve),t.setAttribute(p,h),h},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new me({transparent:!0,depthWrite:!1,side:Me,vertexShader:`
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
   }`}),l=new ee(t,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(p,h,g,v,x,d,_,M,m){c>=e||M<.01||(r.setXYZW(c,p,h,g,_),s.setXYZW(c,v,x,d,M),o.setXYZW(c++,m.r,m.g,m.b,1))}function f(){if(l.visible=c>0,t.instanceCount=c,c)for(let p of[r,s,o])p.clearUpdateRanges(),p.addUpdateRange(0,c*4),p.needsUpdate=!0;c=0}return{segment:u,flush:f}}function Zm(i){let t=o4(i),e=new Ve,{segment:n,flush:r}=a4(i),s=new ie(16738568),o=new ie(16760103),a=new ie(8659455),l=new ie(11953663);function c(g,v){let x=g.tx-g.ox,d=g.ty-g.oy,_=g.ts-g.os,M=g.ox+v*x,m=g.oy+v*d+20*v*(1-v),y=-g.os-v*_;e.position.set(M,m,y),e.rotation.set(13*v,7*v+g.i,9*v),e.updateMatrix(),t.setMatrixAt(t.count++,e.matrix);let b=M,A=m,T=y;for(let S=1;S<=15;S++){let C=v-S*.009;if(C<0)break;let P=g.ox+C*x,E=g.oy+C*d+20*C*(1-C),R=-g.os-C*_;if(n(b,A,T,P,E,R,.25-.009*S,1-S/16,S<5?o:s),S%2===0){let N=C*54+g.i;n(P,E,R,P+bs(N)*.2,E+.22*lo(N),R+.27,.048,1-S/16,o)}b=P,A=E,T=R}let w=1.24+2*(1-v);for(let S=0;S<=36;S++){let C=Gu*(S/36+v*.19),P=g.tx+w*bs(C),E=-g.ts+w*lo(C),R=Ct(P,-E)+.13;S%9>0&&n(b,A,T,P,R,E,.12,.66+.24*bs(v*35),s),b=P,A=R,T=E}}function u(g,v){let x=25*(1-(1-v)**2),d=1-v*v,_,M,m;for(let y=0;y<=88;y++){let b=Gu*y/88,A=g.ox+x*bs(b),T=-g.os+x*lo(b),w=Ct(A,-T)+.43+.21*lo(23*b+v*39)+.12*bs(33*b-v*27);y&&(n(_,M,m,A,w,T,.44,d,a),n(_,M+.18,m,A,w+.18,T,1.79,d*.21,l)),_=A,M=w,m=T}}function f(g,v,x){let d=Math.floor(v*21)+g.i*107;for(let _=0;_<3;_++){let M,m,y;for(let b=0;b<=10;b++){let A=d*19+b*9+_*8,T=1.37+.21*lo(A*5.54),w=b/10*2.74+_*Gu/3+d,S=g.x+bs(w)*T,C=-g.s+lo(w)*T*1.46,P=g.y+1.27+.69*bs(A*4.31);b&&n(M,m,y,S,P,C,.116,x,_===2?l:a),M=S,m=P,y=C}}}function p(){t.visible=!1,t.count=0,r()}function h(g,v,x){t.count=0;for(let d of g.list){if(d.jam>0&&!d.out&&!d.reboot&&f(d,g.t,s4(1,d.jam*4)),!d.used)continue;let _=g.t-d.useT;_>=0&&_<.8&&(d.used===1&&t.count<10&&c(d,Nt(_/.8,0,1)),d.used===2&&_<.6&&u(d,_/.6))}t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0),r()}return p(),{update:h,reset:p}}var{sin:Ql,cos:ap,max:Jm,min:l4,exp:c4}=Math;function f4(i){let t=[],e=[];function n(s,o,a,l,c){t.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)e.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+Jm(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*Ql(c),.55*ap(c)-.36+l,a+(o===12?Ql(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*Ql(a*.92);t.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)e.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new ue;return r.setAttribute("position",new oe(t,3)),r.setAttribute("color",new oe(e,3)),r.computeVertexNormals(),r}function $m(i){let t=new ye({vertexColors:!0,side:Me,metalness:.65,roughness:.38}),e=[1,2,10,14].map((p,h)=>{let g=new xn(f4(h),t,p*6);g.instanceMatrix.setUsage(ve),g.frustumCulled=!1,g.visible=!1,g.castShadow=h<2,i.add(g);let v=Array.from({length:g.count},()=>({life:0,axis:new W,quat:new un,color:new ie}));return{mesh:g,pool:v,count:p,kind:h}}),n=new un,r=new W(0,1,0),s=new W,o=new W,a=new Ve,l=0;function c(){l=0;for(let{mesh:p,pool:h}of e){p.visible=!1,p.count=0;for(let g of h)g.life=0}}function u(p,h,g,v,x,d,_){let M=_|0,m=0,y=()=>((M=Math.imul(M,1664525)+1013904223|0)>>>0)/4294967296,b=l++%6,A=y()*6.28;for(let{kind:T,count:w,pool:S}of e)for(let C=0;C<w;C++){let P=S[b*w+C],E=T<2,R=A+m++*2.4+y()*.35,N=(E?7+4*y():6+17*y())*x;P.x=p+ap(R)*.82*x,P.z=g+Ql(R)*.82*x,P.y=h+y()*.57,P.dx=N*ap(R),P.dz=N*Ql(R)-v*(E?.58:.2+.57*y()),P.dy=(E?7.5+y()*5:1.6+y()*17)*x,P.span=x*(T===0?1:T===1?.79+.38*y():T===2?.24+.28*y():.072+.17*y()),P.drag=E?.49:.87+y()*.68,P.spin=E?6+y()*6:10+24*y(),P.quat.setFromAxisAngle(r,R),P.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),P.age=0,P.life=(E?5:3)+y()*1.2,P.rest=!1,P.color.setHex(T===0?6511958:m%3===0?d:[3552313,6445651,10065554,2498332][C%4])}}function f(p){for(let{kind:h,mesh:g,pool:v}of e){let x=0;for(let d of v){if(!d.life||(d.age+=p)>=d.life)continue;if(!d.rest&&p>0){let M=c4(-d.drag*p),m=(1-M)/d.drag;d.x+=d.dx*m,d.z+=d.dz*m,d.y+=d.dy*m-4.905*p*p,d.dx*=M,d.dz*=M,d.dy=d.dy*M-9.81*p,d.quat.premultiply(n.setFromAxisAngle(d.axis,d.spin*p));let y=Ct(d.x,-d.z);if(d.y<y+.61*d.span){s.set(Ct(d.x-.5,-d.z)-Ct(d.x+.5,-d.z),1,Ct(d.x,-d.z+.5)-Ct(d.x,-d.z-.5)).normalize(),o.copy(r).applyQuaternion(d.quat);let b=s.dot(o),A=h===1?.205:h===0?.049:.069,T=y+d.span*(A+.38*Math.sqrt(Jm(0,1-b*b)));if(d.y<=T){d.y=T;let w=d.dx*s.x+d.dy*s.y+d.dz*s.z;w<0&&(d.dx=(d.dx-1.39*w*s.x)*.56,d.dz=(d.dz-1.39*w*s.z)*.56,d.dy=(d.dy-1.39*w*s.y)*.65,d.spin*=-.52,w>-1.55&&(b<0&&o.negate(),d.quat.premultiply(n.setFromUnitVectors(o,s)),d.y=y+d.span*A,d.rest=!0))}}}let _=d.span*l4(1,3*(d.life-d.age));a.position.set(d.x,d.y,d.z),a.scale.setScalar(_),a.quaternion.copy(d.quat),a.updateMatrix(),g.setMatrixAt(x,a.matrix),g.setColorAt(x++,d.color)}g.count=x,g.visible=x>0,x&&(g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:Jr,cos:$r,exp:lp,min:Ms,max:tc,PI:cp}=Math;function u4(){let t=new Float32Array(262144),e=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,p=u|0,h=f|0,g=(p+1)%o,v=(h+1)%o;u-=p,f-=h,u=u*u*(3-2*u),f=f*f*(3-2*f),t[c]+=a*((1-f)*((1-u)*l[o*h+p]+u*l[o*h+g])+f*((1-u)*l[o*v+p]+u*l[o*v+g]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;e[4*o]=Ms(255,t[o]*255),e[4*o+1]=Ms(255,tc(0,128+1190*(t[l+(a+512-1)%512]-t[l+(a+1)%512]))),e[4*o+2]=Ms(255,tc(0,128+1190*(t[o-512&c]-t[o+512&c]))),e[4*o+3]=Ms(255,tc(0,128+430*(t[o-512*6&c]-t[o+512*6&c])))}let s=new en(e,512,512);return s.wrapS=s.wrapT=tn,s.generateMipmaps=!0,s.magFilter=Be,s.minFilter=nn,s.needsUpdate=!0,s}function h4(i){let e=new on().copy(new Ie(2,2)),n=new Oe(new Float32Array(640*4),4).setUsage(ve),r=new Oe(new Float32Array(640*4),4).setUsage(ve);e.setAttribute("place",n),e.setAttribute("state",r);let s=new me({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new ee(e,s),position:n,data:r,capacity:640}}function d4(){let t=new on().copy(new Ie(1,1)),e=new Oe(new Float32Array(1500*4),4).setUsage(ve),n=new Oe(new Float32Array(1500*4),4).setUsage(ve);t.setAttribute("start",e),t.setAttribute("velocity",n);let r={value:0},s=new me({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:ci,vertexShader:`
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
   }`});return{mesh:new ee(t,s),capacity:1500,start:e,velocity:n,clock:r}}function Km(i){let t=u4(),e=h4(t),n=d4(),r=e.mesh,s=n.mesh,o=$m(i),a=new xn(new Ie(1,1).rotateX(-cp/2),new me({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:t}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let w of l)w.frustumCulled=!1,i.add(w);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=w=>Array.from({length:w},()=>({life:0})),u=c(e.capacity),f=c(16),p=[],h=new ie,g=new we,v=0,x=0,d=0,_=0,M=0,m=!1,y=0;function b(){o.reset(),v=x=d=_=M=y=0,m=!1;for(let w of[u,f])for(let S of w)S.life=0;for(let w of l)w.visible=!1}b();function A(w,S,C,P=0,E="wreck",R=1,N=6645609){let I=-C,O=E==="wreck",F=O||E==="drum",G=E==="sand",V=E==="crash",H=O?1:F?.66:V?.51:.21,J=R*93211+w*91+C*357|0,Q=()=>((J=Math.imul(J,1664525)+1013904223|0)>>>0)/4294967296,st=Ms(72,tc(0,P));function tt(X,k,lt,mt,wt,Ft,ut,L,ct,bt=0,It=0){let yt=u[ct===4?480+M++%160:x++%480];yt.x=X,yt.y=k,yt.z=lt,yt.dx=mt,yt.dy=wt,yt.dz=Ft,yt.r=ut,yt.life=L,yt.jet=It,yt.heat=ct,yt.t=v+bt,yt.seed=Q()}if(E==="smoke"){for(let X=0;X<16;X++){let k=X*2.4,lt=X<5?.32:1.53,mt=X<8?0:(X-7)*.155;tt(w+$r(k)*lt,S+Q()*1.52,I+Jr(k)*lt,$r(k)*5.3,.26+Q()*.44,Jr(k)*4,2.25+Q()*.83,4-mt,4,mt)}return}if(F){let X=Ct(w,C),k=f[_++%f.length];k.x=w,k.y=X+.047,k.z=I,k.t=v,k.life=10,k.size=H*13,k.dx=Ct(w+.5,C)-Ct(w-.5,C),k.dz=Ct(w,C-.5)-Ct(w,C+.5),o.burst(w,S,I,st,H,N,R);for(let lt=0;lt<17;lt++){let mt=lt*2*cp/17,wt=H*(18+Q()*13);tt(w,X+.3,I,$r(mt)*wt,Q()*1.69,Jr(mt)*wt,1.62+Q()*1.59,1.24+Q()*.74,-1)}for(let lt=0;lt<19;lt++){let mt=lt*2.4,wt=lt>6,Ft=H*(wt?.68:.28),ut=2.2+Q()*5,L=(wt?6:2)+Q()*4;tt(w+$r(mt)*Ft,S+Q()*.37,I+Jr(mt)*Ft,$r(mt)*L*H,ut,Jr(mt)*L*H-st*.26,H*(1.83+1.36*Q()),3.2+Q()*1.84,(wt?.99:1.51)+Q()*.54-.084*ut,Q()*.131)}for(let lt=0;lt<(O?9:5);lt++){let mt=lt*2.4,wt=H*(13+Q()*16),Ft=7+Q()*15;for(let ut=0;ut<9;ut++){let L=.5+ut*.069,ct=wt*L;tt(w,S,I,$r(mt)*ct,Ft*L,Jr(mt)*ct-st*.32,H*(1.12-.085*ut+Q()*.19),.81+Q()*.96,.18+Q()*.63,.018+Q()*.016,1)}}for(let lt=0;lt<13;lt++){let mt=lt*2.4;tt(w+$r(mt)*H,X+.27,I+Jr(mt)*H,$r(mt)*3,1.97+Q()*2,Jr(mt)*3-1,H*(.87+.77*Q()),2.2,.88+.49*Q(),.125*lt)}tt(w,S,I,0,1,-st*.28,8.9*H,.36,3)}else{for(let X=0;X<(V?4:2);X++)tt(w,S,I,(Q()-.5)*6,1+Q()*2,(Q()-.5)*6-st*.28,H*(1.9+Q()),.38+Q()*.34,G?-.1:V?.43:.19);G||tt(w,S,I,0,0,-st*.54,V?1.6:.77,.104,3)}for(let X=0;X<(F?176:V?40:G?0:10);X++){let k=Q()*2*cp,lt=(F?9:3)+Q()*(F?29:13),mt=d++%n.capacity;n.start.setXYZW(mt,w,S,I,v);let wt=F&&X%4===0;n.velocity.setXYZW(mt,$r(k)*lt*(wt?.31:1),(Q()-.13)*(wt?10:F?24:10),(Jr(k)*lt-st*.44)*(wt?.31:1),wt?1.5+Q()*1.4:(F?.37:.14)+Q()*(F?.93:.27)),m=!0,y=tc(y,v+(F?2.91:.42))}}function T(w,S){v+=w,n.clock.value=v;let C=S.position;p.length=0;for(let E of u){let R=v-E.t;if(!E.life||R<0||R>=E.life)continue;let N=(1-lp(-3.6*R))*.278;E.px=E.x+E.dx*N+R*R*(E.heat===4?.047:.42),E.pz=E.z+E.dz*N,E.py=E.y+E.dy*(E.heat<0||E.jet?N:R*.71+.29*N),E.jet&&(E.py+=.51*R-.24*R*R),E.distance=(C.x-E.px)**2+(C.y-E.py)**2+(C.z-E.pz)**2,p.push(E)}p.sort((E,R)=>R.distance-E.distance);let P=0;for(let E of p){let R=v-E.t,N=R/E.life,I=E.heat===3,O=E.r*(I?.82+N:.21+.66*(1-lp(-12*R))+.54*N),F=I?(1-N)**2:E.heat===4?.86*(1-N**6):.96*(1-N*N)*(E.heat<0?.79:1),G=E.heat>=3||E.heat<0?E.heat:E.heat*(1-Ms(1,R*(E.jet?1.71:.827)))**1.15;e.position.setXYZW(P,E.px,E.py,E.pz,O),e.data.setXYZW(P++,G,R,E.seed,F)}r.geometry.instanceCount=P,r.visible=P>0,P&&(e.position.needsUpdate=e.data.needsUpdate=!0),m&&(s.geometry.instanceCount=Ms(n.capacity,d),n.velocity.needsUpdate=n.start.needsUpdate=!0,m=!1),s.visible=v<y,P=0,o.update(w);for(let E of f){let R=v-E.t;if(!E.life||R>=E.life)continue;let N=E.size;g.set(N,0,0,E.x,N*E.dx,1,N*E.dz,E.y,0,0,N,E.z,0,0,0,1),a.setMatrixAt(P,g),a.setColorAt(P++,h.setRGB(lp(-R*3.4),Ms(1,E.life-R),0))}a.count=P,a.visible=P>0,P&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:b,burst:A,update:T}}var Zn=W,nc=1/120,Da=2567477,ki=1053206,La=1841945,Hu=12039341,co=5264481,Mr=16737552,fp=16772038,p4=332580,tg=[];function dp(i,t,e,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(e,n,r);let o=new ie(t),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new ge(a,3)),tg.push(s)}function _n(i,t,e,n,r,s,o){dp(new wn(1,12,8).scale(r,s,o),i,t,e,n)}function wr(i,t,e,n,r,s,o,a=0){dp(new gn(r,s,o).rotateZ(a),i,t,e,n)}function In(i,t,e,n,r,s=1,o=1){dp(new li(e,n,r,12).scale(s,1,o),i,0,t,0)}function Ua(){return Ea(tg.splice(0))}function m4(){In(Da,.05,.221,.162,.48,1,.755),_n(Da,0,.211,0,.223,.139,.158),_n(ki,0,-.185,0,.192,.146,.139),In(La,-.11,.187,.194,.088,1,.78),In(co,.276,.186,.219,.083,1,.75),In(ki,.343,.116,.154,.105,1,.94),wr(La,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)wr(co,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])_n(Mr,.202*o,.256,.006,.114,.101,.127),_n(ki,.208*o,.231,.012,.114,.085,.128),wr(Mr,o*.105,.1,-.147,.056,.41,.031,-o*.257),wr(Mr,o*.102,.117,.151,.053,.396,.036,-o*.275),wr(Hu,o*.106,.067,-.17,.072,.055,.014),wr(Hu,o*.145,.26,.168,.044,.038,.011),wr(ki,o*.169,-.131,0,.065,.12,.158);wr(Hu,0,-.107,-.145,.083,.075,.025);let i=Ua();_n(fp,0,.005,0,.156,.173,.17),_n(ki,0,-.112,0,.131,.056,.148),_n(Mr,0,-.081,-.046,.156,.07,.167),_n(p4,0,.012,-.066,.164,.088,.147),_n(4093333,0,.048,-.109,.138,.018,.101),_n(ki,0,.064,-.056,.171,.028,.163),wr(ki,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])_n(ki,o*.151,.008,-.035,.025,.044,.041),_n(Hu,o*.164,.008,-.035,.018,.025,.023),_n(Mr,o*.069,.011,.071,.043,.16,.094);let t=Ua();In(Da,0,.093,.074,.304),In(Mr,.082,.099,.096,.095),In(fp,.02,.089,.087,.021),_n(La,0,-.15,0,.087,.086,.085);let e=Ua();In(Da,0,.081,.058,.294),In(co,.038,.086,.076,.149),In(Mr,-.063,.076,.073,.038),In(ki,-.105,.069,.071,.05),_n(ki,0,-.196,0,.071,.096,.067),_n(Mr,0,-.178,.036,.063,.066,.036),_n(ki,0,-.197,-.053,.05,.049,.039);let n=Ua();In(Da,0,.119,.092,.43,1,1.055),In(co,.038,.12,.109,.143),In(Mr,-.063,.108,.105,.031),_n(La,0,-.206,0,.1,.108,.106),_n(co,0,-.203,-.067,.096,.107,.065);let r=Ua();In(Da,0,.093,.065,.42),In(La,-.061,.096,.071,.302),In(fp,.081,.101,.099,.029),In(Mr,.042,.099,.098,.035);for(let o of[-.02,-.092])In(co,o,.092,.088,.023);_n(La,0,-.215,-.053,.087,.082,.155),wr(ki,0,-.265,-.053,.157,.046,.284),_n(co,0,-.211,-.152,.082,.054,.069);let s=Ua();return[i,t,e,n,r,s,e,n,r,s]}var jr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],eg=[];function wi(i,t,e,n=e){eg.push([i,t,e,n])}for(let i=0;i<4;i++)for(let t=i+1;t<4;t++)wi(i,t,new Zn(...jr[i]).distanceTo(new Zn(...jr[t])));for(let i=0;i<2;i++){wi(i,4,.312,.325),wi(i+2,4,.681,.725);let t=2*i-1,e=5+i*4,n=(r,s,o,a,l)=>{let c=new Zn(s,o,a).setLength(l).add(new Zn(...jr[r]));wi(r,jr.length,l),jr.push(c.toArray())};n(i,t*.89,i?.41:-.25,-.27,.309),n(e,t*.56,.73,-.55,.285),n(i+2,t*.41,-.69,-.84,.437),n(e+2,t*.18,-.94,.39,.421),wi(i,e+1,.235,.586),wi(i+2,e+3,.33,.849),wi(1-i,e,.398,.751),wi(i,e+2,.537,.918),wi(3-i,e+2,.36,.687),wi(4,e+1,.219,2),wi(4,e,.218,2)}wi(7,11,.211,1.19);wi(8,12,.196,1.91);var g4=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Wu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],kn=new Zn,Fa=new Zn,Na=new Zn;function x4(i){let{p:t,old:e}=i;for(let n=0;n<t.length;n++){let r=t[n];kn.subVectors(r,e[n]).multiplyScalar(n>=5?.9969:.9979),e[n].copy(r),r.add(kn),r.y-=18.8*nc*nc}for(let n=0;n<6;n++){for(let[r,s,o,a]of eg){let l=t[r],c=t[s],u=kn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Nt(u,o,a)/u-1)/(Wu[r]+Wu[s]);l.addScaledVector(kn,f*Wu[r]),c.addScaledVector(kn,-f*Wu[s])}if(n%2!==0)for(let r=0;r<t.length;r++){let s=t[r],o=s.x,a=-s.z,l=Ct(o,a),c=l+g4[r]-s.y;if(c<=0)continue;Na.set(l-Ct(o+.08,a),.08,l-Ct(o,a-.08)).normalize(),kn.subVectors(s,e[r]);let u=Math.min(0,kn.dot(Na));s.addScaledVector(Na,Math.min(c,.24)*Na.y),kn.addScaledVector(Na,-u).multiplyScalar(Math.max(0,.986+u*6.1)),e[r].copy(s).sub(kn).addScaledVector(Na,u*.24)}}}var ec=new Zn,Kr=new Zn,Xu=new Zn,up=new Zn,hp=new Zn,jm=new we;function Qm(i){let{p:t,group:e}=i,n=e.children;up.lerpVectors(t[0],t[1],.5),hp.lerpVectors(t[2],t[3],.5),ec.subVectors(t[1],t[0]).normalize(),Kr.subVectors(up,hp).normalize(),Xu.crossVectors(ec,Kr).normalize(),ec.crossVectors(Kr,Xu).normalize(),n[0].position.lerpVectors(up,hp,.542),n[0].quaternion.setFromRotationMatrix(jm.makeBasis(ec,Kr,Xu)),n[1].position.copy(t[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Kr.subVectors(t[o],t[a]).normalize(),Fa.crossVectors(Kr,Xu),Fa.lengthSq()<.01&&Fa.crossVectors(Kr,ec),Fa.normalize(),kn.crossVectors(Fa,Kr),n[s].quaternion.setFromRotationMatrix(jm.makeBasis(Fa,Kr,kn)),n[s].position.lerpVectors(t[o],t[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function ng(i){let t,e=[];function n(){t??=m4();let a=new Ee;a.name="Rally driver";let l=new ye({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of t){let u=new ee(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:jr.map(()=>new Zn),old:jr.map(()=>new Zn)}}function r(){for(let a of e)a.group.visible=!1}function s(a,l,c,u,f,p,h){let g=e.find(_=>!_.group.visible);g||(e.length<10?(g=n(),e.push(g)):g=e.reduce((_,M)=>_.age>M.age?_:M)),g.age=g.acc=0,g.group.visible=!0,g.material.opacity=1,g.material.color.setHex(h??16777215).lerp(new ie(16777215),.81);let v=p&1?1:-1,x=new Zn((p&4?-1:1)*(5.8+p%11*.127),v*2.9,-v*4.71),d=new Zn(v*9.4+Nt(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let _=0;_<jr.length;_++){let M=g.p[_].fromArray(jr[_]);kn.crossVectors(x,M).add(d),(_===6||_===10)&&(kn.y+=3,kn.x+=(_===6?-1:1)*1.48),(_===8||_===12)&&(kn.y-=1.33,kn.z+=_===8?-2:2),M.x+=a+v*.426,M.y+=l+1.65,M.z-=c,g.old[_].copy(M).addScaledVector(kn,-nc)}Qm(g)}function o(a){if(!(a<=0)){for(let l of e)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Nt((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=nc;)x4(l),l.acc-=nc;Qm(l)}}}return{launch:s,update:o,reset:r}}function ig(i){let t=Km(i),e=ng(i),n=Zm(i),r=new Ys(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new un,u=new W;function f(){o=[],a=0,l=0,r.intensity=0,t.reset(),e.reset(),n.reset()}function p(d,_,M,m,y){let b=y/(1+.05*m);b>r.intensity&&(r.position.set(d,_,-M),r.intensity=b),l=Math.max(l,Math.min(1,b/310)/(1+m*.06))}function h(d,_,M,m){for(s=d,r.intensity*=Math.exp(-m*6),l*=Math.exp(-m*6.5);a<d.spent.length;a++){let y=Gn[d.spent[a]],b=Math.hypot(y.x-_.x,y.s-_.s);if(b>112)continue;let A=Ct(y.x,y.s)+.74;t.burst(y.x,A,y.s,0,"drum",y.id+207,14498067),p(y.x,A+1.1,y.s,b,224)}for(let y of d.list){let b=o[y.i]??={round:0,wreck:0,hit:0},A=M[y.i],T=Math.hypot(y.x-_.x,y.s-_.s),w=zp[d.series||0][y.model].color;if(y.det&&(b.det||0)<y.det&&Math.hypot(y.tx-_.x,y.ts-_.s)<115&&(t.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),p(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-_.x,y.ts-_.s),346)),b.det=y.det,y.exploded>(b.exploded||0)){let S=Math.hypot(y.ex-_.x,y.es-_.s);S<120&&(t.burst(y.ex,y.ey,y.es,0,"wreck",y.i*137+y.exploded,16742935),p(y.ex,y.ey+1.4,y.es,S,330))}if(b.exploded=y.exploded,y.fogT>=0&&y.fogT!==b.fog&&T<110&&d.t-y.fogT<4&&t.burst(y.fx,Ct(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),b.fog=y.fogT,b.round<y.round&&T<100&&Ar(y.model)==="rocket")p(y.rx,y.ry,y.rs,T,39);else if(b.round<y.round&&T<100){let S=y.target>=0?d.list[y.target]:null;if(S){let C=S.x+Math.sin(y.round*14)*.56,P=S.s-1.82;t.burst(C,S.y+1.07+.23*Math.sin(y.round*2),P,S.v,"hit",y.round,w)}else if(y.target===-1){let C=y.x+y.dx,P=y.s+y.beam,E=Ct(C,P);y.y+1.91+y.dy<E+.25&&t.burst(C,E+.08,P,0,"sand",y.round,w)}T<18&&p(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,T,7)}if(b.wreck<y.wreck&&T<160&&(y.reboot||y.out)){let S=113*y.i+244*y.wreck+Math.round(y.s*3);A.update(y,0,d.t);let C=S&1?1:-1;b.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:C,base:A.group.quaternion.clone()},t.burst(y.x,y.y+1,y.s,y.launchV,"wreck",S,w),e.launch(y.x,y.y,y.s,y.launchV,y.launchX,S,w),p(y.x,y.y+1.85,y.s,T,462)}else y.hit>b.hit+.22&&T<80&&!y.out&&!y.reboot&&y.event!==3&&t.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(d.t*16),w);b.hit=y.hit,b.wreck=y.wreck,b.round=y.round,!y.out&&!y.reboot&&(b.toss=null)}}function g(d,_,M){let m=o[d.i].toss;if(!m||m.age>=3.5)return!1;let y=m.age=Math.min(3.5,m.age+M),b=(1-Math.exp(-y*1.78))*.39,A=m.x+b*(m.vx-9*m.sign),T=m.s+b*m.v,w=Ct(A,T),S=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,C=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),P=w+Math.max(0,m.y-w)*(1-Nt(y*2,0,1))+S+.92+.27*Math.abs(Math.sin(C));return c.setFromEuler(_.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-m.sign*b*2,m.sign*C,"YXZ")),_.group.quaternion.copy(m.base).multiply(c),u.set(0,.92,0).applyQuaternion(_.group.quaternion),_.group.position.set(A,P,-T).sub(u),_.group.visible=_.shade.visible=!0,_.shade.position.set(A,w+.06,-T),_.shade.material.opacity=.63/(1+S),y>=1.16&&!m.contact&&(m.contact=!0,t.burst(A,w+.42,T,0,"crash",d.i,7957847)),m.cx=A,m.cy=P,m.cs=T,!0}function v(d,_,M){let m=o[d.i]?.toss;if(!m)return!1;let y=m.age,b=Nt(y*1.6,0,1),A=m.cx+m.sign*(6.5+b*8.5),T=m.cs-12.8+b*17+Math.min(y,1.9)*2.6;return _.position.set(A,Math.max(Ct(A,T)+1.4,m.cy+3.4),-T),M.set(m.cx+m.sign*Math.min(y*5,3.5),m.cy+.94,-m.cs-1.4),!0}function x(d,_){n.update(s,d,_),t.update(d,_),e.update(d)}return{reset:f,step:h,tumble:g,follow:v,update:x,get shake(){return l}}}function qu(i){let t=[];for(let e=0,n=12;n<i;e++,n+=18+Math.round(3*Math.cos(e*1.39)))Math.abs(n-Math.round(n/1e3)*1e3)<10||(t.push([n,e%2?-1:1,e%4===0?2:1]),e%5===1&&t.push([n,e%2?1:-1,1]));for(let e=1e3;e<=i;e+=1e3)for(let n of[-1,1])t.push([e-4,n,2]);return t.sort((e,n)=>e[0]-n[0])}function v4(i){let t=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])t.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);t.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let e=new vi(t.map(s=>new Xt(...s)),32),n=new me({uniforms:i,vertexShader:`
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
   }`}),r=new xn(e,n,48);return r.castShadow=!0,r}function y4(i){let t=new on().copy(new Ie(1,1)),e=1392;t.setAttribute("source",new Oe(new Float32Array(e*4),4)),t.setAttribute("kind",new Oe(new Float32Array(e),1));let n=new me({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new ee(t,n);return r.renderOrder=3,r}function _4(){let i=2156,t=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,e=256,n=Float32Array.from({length:e*e},t),r=new Uint8Array(e*e*4);function s(a,l,c){a*=c/e,l*=c/e;let u=a|0,f=l|0,p=u+1&c-1,h=f+1&c-1,g=a-u,v=l-f;return g*=g*(3-2*g),v*=v*(3-2*v),(n[f*e+u]*(1-g)+n[f*e+p]*g)*(1-v)+(n[h*e+u]*(1-g)+n[h*e+p]*g)*v}for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=(a*e+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*t(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new en(r,e,e);return o.wrapS=o.wrapT=tn,o.generateMipmaps=!0,o.magFilter=Be,o.minFilter=nn,o.needsUpdate=!0,o}function b4(i){let t=new me({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new xn(new Ie(4,4).rotateX(-Math.PI/2),t,48)}function rg(i){let t={clock:{value:0},noiseMap:{value:_4()}},e=v4(t),n=y4(t),r=b4(t);for(let f of[e,n,r])f.frustumCulled=!1,i.add(f);let s=[],o=[],a,l,c=-1/0;function u(f,p,h){if(!(a&&p>0))for(let g=0;g<h;g++){let v=f+(g===2?-.82:g===1?.91:0),x=fe(v)+p*(Ze(v)+.5+(g===1?.37:g===2?.72:0)),d=Ct(x,v),_=3.85*Math.sin(x*17.3+v*.8),M=new we().makeRotationY(_).setPosition(x,d,-v),m=Ct(x+.5,v)-Ct(x-.5,v),y=Ct(x,v-.5)-Ct(x,v+.5),b=new we().set(1,0,0,x,m,1,y,d+.055,0,0,1,-v,0,0,0,1);s.push({x,y:d,s:v,seed:_,drum:M,spill:b,power:l&&g===0?h>1?1.34:1:0})}}return(f,p,h)=>{if(a!==!!f.beach||l!==!!f.night){if(l=!!f.night,a=!!f.beach,c=-1/0,s.length=0,l)for(let _ of qu(bn))u(..._);else{for(let _ of[6,28,43,57.5,102,125,173])u(_,-1,_===6||_===102?3:2);for(let _ of[14.25,32,42,80,124,185])u(_,1,_===14.25?3:2);for(let _=298;_<bn;_+=Math.round(145+55*Math.sin(_*8)))Math.abs(_-Math.round(_/1e3)*1e3)>25&&u(_,_%2?1:-1,_%3===1?3:2);for(let _=1e3;_<=bn;_+=1e3)for(let M of[-1,1])u(_-4,M,2)}s.sort((_,M)=>_.s-M.s)}if(h>0&&(t.clock.value+=h),Math.abs(p.s-c)<8)return o;c=p.s,o.length=0;let g=0,v=0,{source:x,kind:d}=n.geometry.attributes;for(let _ of s){let{x:M,y:m,s:y,seed:b,drum:A,spill:T}=_;if(!(y<p.s-46)){if(y>p.s+168)break;_.power&&o.push(_),e.setMatrixAt(g,A),r.setMatrixAt(g,T),g++;for(let w=-12;w<=16;w++)x.setXYZW(v,M,m+.99,-y,b),d.setX(v++,w)}}return e.count=r.count=g,e.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=v,x.needsUpdate=d.needsUpdate=!0,o}}var{sin:ts,cos:ws,PI:Gi,abs:M4,max:w6,min:sg}=Math,Vi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},w4={4:Vi.nitro,5:Vi.repair,6:Vi.shield,7:Vi.fury,11:Vi.bomb,12:Vi.emp,13:Vi.smoke},Jn=1712163,S4=2301983,T4=3222569,Qr=9407875,fo=4999235,ic=8799273,Yu=16759316;function Zu(i,t=256,e=t){let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let r=new Un(n);return r.colorSpace=Ye,r.anisotropy=4,r}function A4(){let i=Zu((t,e)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;t.fillStyle="#f4f1e8",t.fillRect(0,0,e,e);for(let s=0;s<1300;s++){let o=r()*e,a=r()*e;t.fillStyle=s%2?"#52332063":"#ffefc48c",t.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(t.fillStyle="#5a311825",t.beginPath(),t.arc(o,a,2+r()*15,0,Gi*2),t.fill())}});return i.wrapS=i.wrapT=tn,new ye({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function E4(i,t){let e=Ke(),{box:n,bar:r,put:s}=e;function o(f,p,h,g){n(Jn,f,p,h,g,.22,.046);for(let v=0;v<5;v++)n(Yu,f+g*(v-2)*.188,p,h+.027,g*.091,.236,.013,0,0,-.48)}function a(f,p,h,g,v,x,d=0,_=0){s(new We(g,v,6,24),x,f,p,h,d,_)}if(i==="tires"){for(let f=0;f<3;f++){let p=f===2?.07:f===0?-.52:.53,h=f===2?.83:.23,g=f===2?.04:-.11,v=f===2?.57:Gi*.5;a(p,h,g,.374,.156,S4,v);for(let x=0;x<20;x++){let d=2*Gi*x/20,_=ws(d)*.52,M=ts(d)*.52,m=new un().setFromEuler(new Ln(v,0,d));s(new gn(.057,.111,.225),T4,p+_,h+M*ws(v),g+M*ts(v),m)}a(p,h-.102*ts(v),g+.102*ws(v),.295,.019,fo,v)}o(0,.29,.473,1.86);for(let f of[-1,1])n(ic,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let p=f===0?-.48:.46,h=f===0?-.17:.09,g=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[p,0,h],[p,g,h],24);for(let v of[.04,g*.31,g*.68,g-.02])a(p,v,h,.42,.023,fo,Gi*.5);r(16768925,.422,[p,g*.38,h],[p,g*.61,h],24),r(Jn,.083,[p+.21,g,h],[p+.21,g+.036,h],10),n(Jn,p,.49*g,h+.428,.212,.212,.02,0,0,Gi*.25),n(Yu,p,.49*g,h+.442,.162,.162,.015,0,0,Gi*.25),n(Jn,p,.51*g,h+.455,.042,.11,.012),n(Jn,p,.423*g,h+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?ic:fo,p+.36*ts(v*.21),g*.21+.024*v,h+.415*ws(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(ic,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Jn,0,.19,.04,1.78,.23,1.13),n(fo,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(Jn,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let p=0;p<4;p++){let h=p*.25-.39;r(Qr,.074,[.57*f,1.03,h],[.96*f,.69,h],8),r(fo,.077,[.96*f,.69,h],[.92*f,.41,h],8),r(Jn,.053,[.34*f,.78,h],[.34*f,1.18,h],8),r(ic,.109,[.34*f,1.18,h],[.34*f,1.21,h],8)}for(let p=0;p<6;p++)n(p%2?Qr:Jn,.52*f,.75+p*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,p,h]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,h,[f,p,.51],[f,p,.646],16),a(f,p,.655,h-.021,.018,Qr),r(Qr,h*.32,[f,p,.66],[f,p,.705],8);r(ic,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(fo,0,2,0,.08,4.28,.083),n(Jn,0,.27,0,.18,.61,.18),n(Yu,0,.55,0,.19,.102,.19),n(Qr,0,4.17,0,1.23,.045,.075);else{let f=Vi[i],p=i==="smoke"||i==="emp"||i==="bomb";if(n(Jn,0,.54,0,1.48,.94,1.11),p){n(3490643,0,.574,0,1.46,.612,1.192);for(let h of[-1,1]){r(Qr,.027,[.352*h,1.09,0],[.352*h,1.24,0]);for(let g=0;g<3;g++)n(f,.66*h,.429+g*.093,.627,.134,.05,.025,0,0,h*.25);for(let g of[.253,.848])n(f,0,g,.614*h,1.068,.039,.026)}r(Jn,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(fo,0,1.06,0,1.55,.124,1.14);for(let h of[-1,1]){n(Jn,0,.55,.586*h,.94,.538,.042),n(Jn,.767*h,.548,0,.09,.56,.68);for(let g of[-1,1])n(Jn,.65*h,.556,.5*g,.242,1.11,.24),n(Qr,.65*h,.873,.607*g,.146,.21,.054),r(Qr,.039,[h*.637,.238,.6*g],[h*.637,.238,.646*g],6);for(let g=-2;g<=2;g++)n(Qr,.627*h,1.15,g*.17,.165,.068,.112);n(Jn,0,.545+.484*h,0,1.625,.128,1.235)}}let l=e.finish(t).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new ge(u,2)),l}function C4(i){let t="#"+(Vi[i]??Yu).toString(16).padStart(6,"0");return Zu(e=>{function n(s,o){e.fillStyle=o,e.beginPath(),s.forEach(([a,l],c)=>c?e.lineTo(a,l):e.moveTo(a,l)),e.closePath(),e.fill()}if(i==="jump"){e.fillStyle="#141b21",e.fillRect(1,1,254,510),e.fillStyle=t,e.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");e.fillStyle="#10191f",e.textAlign="center",e.font="94px Head, sans-serif",e.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],t),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),e.fillStyle="#181719",e.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,t],[98,"#071019"]])e.fillStyle=o,e.beginPath(),e.arc(128,128,s,0,2*Gi),e.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(e.fillStyle=r,e.fillRect(107,58,42,140),e.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],t)),i==="bomb"){let s=(o,a,l,c)=>{e.fillStyle=c,e.beginPath(),e.arc(o,a,l,0,2*Gi),e.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,t),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],t)}if(i==="emp"){e.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?Gi:0;e.beginPath(),e.arc(128,128,o,a-.69,a+.69),e.strokeStyle=o===53?t:r,e.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){e.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])e.beginPath(),e.arc(s,o,a,0,2*Gi),e.fill();n([[57,163],[183,163],[167,176],[76,176]],t),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);e.fillStyle=t,e.fillRect(90,170,20,25),e.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function R4(i,t,e,n=!1){let r=new xn(t,e,64);return r.instanceMatrix.setUsage(ve),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function I4(i){let e=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new ue;o.setAttribute("position",new ge(e,3)),o.setAttribute("color",new ge(n,3));let a=new Gs(o,new ds({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ci}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let h of c.list){let g=s.get(h.i)||[0,0],v=h.flash||0,x=h.hit||0;if(!c.test&&M4(h.s-u.s)<70&&(v>g[0]+.15||x>g[1]+.08)){let d=v>g[0]&&w4[h.event]||16747044;for(let _=0;_<42&&r.length<210;_++){let M=_%2?1:-1,m=Math.random;r.push({x:h.x+M*.92,y:h.y+.47+m()*.8,z:-h.s-.53,dx:M*(1+m()*10)+h.vx,dy:1+m()*9,dz:-h.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new ie(_%4?d:16776416)})}}s.set(h.i,[v,x])}let p=0;for(let h=0;h<r.length;h++){let g=r[h];if(g.life-=f,g.dy-=f*20,g.life<=0)continue;r[p]=g;let v=.006+.009*sg(1,g.life*5);g.x+=g.dx*f,g.y+=g.dy*f,g.z+=g.dz*f;let x=sg(1,g.life*5);e.set([g.x,g.y,g.z,g.x-g.dx*v,g.y-g.dy*v,g.z-g.dz*v],p*6),n.set([g.c.r*x*3,g.c.g*x*3,g.c.b*x*3,g.c.r*x*.1,g.c.g*x*.1,g.c.b*x*.1],p*6),p++}r.length=p,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function og(i){let t={},e={},n=[],r=A4(),s=new Ie(1,1),o=(d,_,M=!1)=>{let m=R4(i,d,_,M);return n.push(m),m};for(let d of["tires","barrel","wreck","jump",...Object.keys(Vi)])t[d]=o(E4(d,r),r,!0);for(let d of["jump","danger",...Object.keys(Vi)])e[d]=o(s,new ze({map:C4(d),alphaTest:.37,side:Me}));let a=Zu((d,_)=>{let M=d.createLinearGradient(0,0,_,0);for(let[y,b]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])M.addColorStop(y,"rgba(255,255,255,"+b+")");d.fillStyle=M,d.fillRect(0,0,_,_),d.globalCompositeOperation="destination-in";let m=d.createLinearGradient(0,0,0,_);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),d.fillStyle=m,d.fillRect(0,0,_,_)}),l=Zu((d,_)=>{let M=d.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);M.addColorStop(0,"#fff"),M.addColorStop(.39,"#ffffff6b"),M.addColorStop(.65,"#ffffff21"),M.addColorStop(1,"#ffffff00"),d.fillStyle=M,d.fillRect(0,0,_,_)});function c(d,_){return o(s,new ze({map:d,transparent:!0,opacity:_,blending:ci,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),p=o(s,new ze({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),h=new Ve,g=new ie,v=I4(i);function x(d,_,M,m,y,b=1,A=1,T=0,w=0,S){h.position.set(_,M,m),h.rotation.set(T,y,w,"YXZ"),h.scale.set(b,A,1),h.updateMatrix(),S!==void 0&&d.setColorAt(d.count,g.setHex(S)),d.setMatrixAt(d.count++,h.matrix)}return(d,_,M)=>{for(let m of n)m.count=0;if(v(d,_,M),!d.test){for(let m=_.cursor||0;m<Gn.length;m++){let{x:y,s:b,kind:A}=Gn[m],T=b-_.s;if(T>196)break;if(T<0||A==="barrel"&&d.spent.includes(m))continue;let w=Ct(y,b),S=-Math.atan(Yi(b)),C=Vi[A],P=-b,E=ws(S),R=ts(S),N=Math.atan(Ct(y-R*.5,b+E*.5)-Ct(y+R*.5,b-E*.5)),I=Math.atan(Ct(y+E*.5,b+R*.5)-Ct(y-E*.5,b-R*.5));x(t[A],y,w,P,S,1,1,N,I),x(p,y,w+.048,P,S,3.65,2.72,-Gi*.5+N,I);let O=Math.atan2(_.x-y,T+9),F=Nt((T-30)/95,0,1),G=Nt(T/9,.035,1);if(C){let V=1+.09*ts(d.t*6.3+m),H=2.61+F*1.16,J=(1.44+F*1.5)*G;x(f,y,w+1.05+3.6*G,P,O,1.62*V*G,7.2*G,0,0,C),x(u,y,w+H,P,O,J*2.9*V,J*2.9*V,0,0,C),x(e[A],y+.15*ts(O),w+H,P+.15*ws(O),O,J,J),x(u,y,w+.075,P,S,4.5,4,-Gi*.5+N,I,C),x(e[A],y+.654*ts(S),w+.547,P+.654*ws(S),S,.522,.522)}else{let V=(.92+1.32*F)*G;x(e.danger,y,w+1.98+F*.78,P,O,V,V)}}if(!d.beach)for(let[m,,y]of Ii){let b=m-y*.57;if(!(b<_.s-12||b>_.s+212))for(let A of[-1,1]){let T=fe(b)+A*(Ze(b)+.38),w=Ct(T,b),S=-Math.atan(Yi(b-27))-.18*A;x(t.jump,T,w,-b,S),x(e.jump,T+.068*ts(S),w+2.82,-b+.068*ws(S),S,1.32,2.64)}}}for(let m of n)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}function P4(){let t=new Uint8Array(16384),e=2389,n=Float32Array.from(t,()=>(e=e*16807%2147483647)/2147483647),r=(a,l,c)=>n[(l&c)*128+(a&c)],s=(a,l,c)=>a+(l-a)*c*c*(3-2*c);for(let a=0;a<t.length;a++){let l=0;for(let c=0;c<5;c++){let u=16>>c,f=a%128/u,p=(a>>7)/u,h=f|0,g=p|0,v=128/u-1;l+=s(s(r(h,g,v),r(h+1,g,v),f-h),s(r(h,g+1,v),r(h+1,g+1,v),f-h),p-g)*(.51/2**c)}t[a]=255*l}let o=new en(t,128,128,Ni);return o.wrapS=o.wrapT=tn,o.magFilter=o.minFilter=Be,o.needsUpdate=!0,o}var D4;function ag(){let i=Er().points,t=24,e=3*t,n=new on().copy(new Ie(1,1)),r=new Oe(new Float32Array(3*e),3),s=new Oe(new Float32Array(4*e),4);n.setAttribute("centerPoint",r),n.setAttribute("info",s);let o=new me({uniforms:{mist:{value:D4??=P4()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new ee(n,o);a.frustumCulled=!1,a.renderOrder=5,a.name="Damage vent trails";let l=[0,0,0],c=null;function u(f,p,h){let g=c===null?1:Math.max(0,f.clock-c);c=f.clock,o.uniforms.hood.value=Number(h);let v=0;for(let x=0;x<3;x++){let[d,_,M]=i[x],m=x-1,y=Math.min(1,Math.max(0,(f.damage[x]-5)/19));l[x]+=(y-l[x])*(1-Math.exp(-g*8));let b=l[x];if(!(b<.015))for(let A=0;A<t;A++){let T=(f.clock*1.38+8+A/t+x*.34)%1,w=A*4.43+x*2.4,S=Math.sin(15*T+w)*.045+Math.cos(T*6+w)*.18*T,C=T*(.55+Math.min(5.8,p.v*.114))*(.33+.67*Math.min(1,T*2.5)),P=m*(.48*C+.29*T)-p.steer*T*.6+S,E=T*(1.21+b*1.72+.28*Math.sin(w))+.065*Math.sin(w+T*9)*T;r.setXYZ(v,d+P,_+.057+E,M+.018+C),s.setXYZW(v,.14+.11*b+T*(.6+1.2*b),T,w,(.15+.56*b)*Math.sqrt(b)),v++}}a.visible=!!v&&!p.out,n.instanceCount=v,r.needsUpdate=s.needsUpdate=!0}return{attach(f,p,h){i=Er(p,h).points,c=null,l.fill(0),f.children[0].add(a)},detach(){a.removeFromParent()},update:u}}var L4=new zi(1,1,1,1,.16),U4=new ye({roughness:.46,metalness:.32}),F4=15266556,pp=1203656,lg=9609137,Ba=1055014,N4=new W(0,1,0),cg=[-1,1];function fg(){let i=new Ee,t=new xn(L4,U4,38);i.name="42 \xB7 Rival",t.frustumCulled=!1,t.castShadow=!0,i.add(t);let e=new W,n=new W,r=new Ve,s=new ie,o=0;function a(f){r.updateMatrix(),t.setMatrixAt(o,r.matrix),t.setColorAt(o++,s.setHex(f))}function l(f,p,h,g,v,x,d){r.position.set(p,h,g),r.scale.set(v,x,d),r.quaternion.identity(),a(f)}function c(f,p,h,g,v,x,d,_){e.set(p,h,g),n.set(v,x,d),r.position.lerpVectors(e,n,.5),r.scale.set(_,e.distanceTo(n),_),r.quaternion.setFromUnitVectors(N4,n.sub(e).normalize()),a(f)}function u(f,p,h,g){o=0;let v=.013*Math.sin(f*23)*g,x=.204+v-.028*p;l(pp,0,x,0,.29,.135,.234),l(Ba,0,x,.098,.202,.117,.111),l(F4,0,x+.11,-.019,.296,.127,.166),l(Ba,0,x+.11,-.105,.26,.088,.022),l(lg,0,x+.11,.066,.18,.042,.014),c(Ba,-.11,x+.09,.035,-.168,x+.25,.095,.012),l(f%1.2<.46?16729105:6366484,-.168,x+.25,.095,.036,.036,.036);for(let M of cg){l(7666943,M*.061,x+.117,-.12,.063,.035,.014);for(let m of cg){let y=Math.sin(18*f)*M*m*g,b=M*.25,A=m*.183+.051*y,T=.025+.05*Math.max(0,y);c(Ba,M*.093,x,m*.057,b,x+.013,A,.051),l(pp,b,x,A,.08,.064,.075),c(lg,b,x,A,b*1.22,T,A,.042),l(Ba,b*1.22,T,A,.083,.062,.09)}}let d=-.196-.16*p,_=.396-.354*p;c(pp,.136,x,0,.19,.174,-.105,.066),c(14129493,.19,.174,-.105,.04,_,d,.032),l(Ba,.04,_,d,.137,.097,.099),t.count=o,t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}return{group:i,update:u}}var Ju=W,{sin:Bn,cos:Ss,PI:uo}=Math,ug=new Ju(0,1,0),lr=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function za(i,t){let e=Math.abs(i),n=1.132+.049*(t+1.32)-.022*lr((e-.25)/.31),r=lr((.355-e)/.055)*lr((t+1.2)/.062)*lr((-.51-t)/.08);return n+(1.216-n)*r+.71*Math.max(0,t+.43)*lr((.78-e)/.24)}function $u(){let i=new Ee;i.name="42";function t(L,ct=.55,bt=.34){return new ye({color:L,metalness:ct,roughness:bt})}let e=t(15332351,.31,.22),n=t(1066686,.47,.23),r=t(1317408,.54,.31),s=t(11648193,.77,.23),o=t(4476241,.64,.38),a=t(1578772,.12,.78),l=t(12611900,.63,.28),c=t(466741,.39,.12),u=new ze({color:5303551}),f=new ze({color:16121855}),p=new ze({color:16731672}),h=new Map;function g(L,ct=0,bt=0,It=0){let yt=new Ee;return yt.position.set(ct,bt,It),L.add(yt),yt}function v(L,ct,bt,It,yt,Ut){let Dt=new ee(ct,bt);return Dt.position.set(It,yt,Ut),L.add(Dt),Dt.castShadow=!bt.isMeshBasicMaterial,Dt.receiveShadow=!0,Dt}function x(L,ct){return h.has(L)||h.set(L,ct()),h.get(L)}function d(L,ct,bt,It,yt,Ut,Dt,Pt,Qt=0){let re=Qt?x([Ut,Dt,Pt,Qt].join(),()=>new zi(Ut,Dt,Pt,2,Qt)):x("cube",()=>new gn),z=v(L,re,ct,bt,It,yt);return Qt||z.scale.set(Ut,Dt,Pt),z}function _(L,ct,bt,It,yt,Ut,Dt,Pt="y",Qt=16){let re=v(L,x("tube"+Qt,()=>new li(1,1,1,Qt)),ct,bt,It,yt);return re.scale.set(Ut,Dt,Ut),Pt==="x"&&(re.rotation.z=uo/2),Pt==="z"&&(re.rotation.x=uo/2),re}function M(L,ct,bt,It,yt,Ut){let Dt=v(L,x("sphere",()=>new wn(1,18,12)),ct,bt,It,yt);return Dt.scale.setScalar(Ut),Dt}function m(L,ct,bt){L.position.copy(ct),L.scale.y=L.position.distanceTo(bt),L.quaternion.setFromUnitVectors(ug,y.subVectors(bt,ct).normalize())}let y=new Ju;function b(L,ct,bt=e){let It=g(L);return _(It,s,0,.5,0,ct*.65,1),_(It,r,0,.42,0,ct,.67),_(It,bt,0,.36,0,ct*1.08,.42),_(It,l,0,.68,0,ct*1.09,.065),It}let A=g(i),T=g(A),w=g(T,0,.148,-.028);_(T,r,0,-.101,0,.077,.081),_(T,s,0,-.114,0,.083,.015),d(T,o,0,0,0,.202,.185,.161,.042),d(T,e,0,.009,-.027,.211,.153,.148,.035),d(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let L=0;L<4;L++)d(T,L===3?n:u,-.029+.019*L,-.061,-.109,.011,.015,.003);d(T,r,0,.015,.081,.16,.14,.056,.012);for(let L=-2;L<=2;L++)d(T,s,0,.019+L*.018,.109,.113,.007,.013);for(let L of[-1,1])_(T,l,L*.076,.01,.084,.019,.143),_(T,o,L*.076,.054,.084,.022,.019),_(T,s,L*.112,.025,0,.039,.048,"x"),_(T,r,L*.14,.025,0,.035,.012,"x");_(T,r,0,.102,-.025,.058,.071),_(T,l,0,.105,-.025,.062,.016),d(w,r,0,.035,0,.291,.145,.143,.036),d(w,e,0,.059,.013,.31,.141,.142,.038),d(w,n,0,.108,-.041,.311,.026,.114,.012),d(w,r,0,.074,.083,.195,.052,.012,.005);for(let L=-3;L<=3;L++)d(w,L===-3?p:L===3?u:o,L*.023,.073,.09,.012,.026,.004);let S=[];for(let L of[-1,1]){let ct=g(w,L*.073,.032,-.066);_(ct,r,0,0,0,.072,.065,"z",32),_(ct,s,0,0,-.028,.065,.018,"z",32),_(ct,o,0,0,-.039,.059,.009,"z",32),_(ct,c,0,0,-.044,.053,.009,"z",32);let bt=g(ct,0,0,-.049);S.push(bt),_(bt,u,0,0,0,.034,.006,"z",32),_(bt,r,0,0,-.004,.026,.005,"z",32),_(bt,c,0,0,-.007,.018,.005,"z"),M(bt,f,-.011,.014,-.011,.008),M(bt,f,.007,-.004,-.011,.003),d(ct,e,0,.063,-.025,.134,.018,.07,.008).rotation.z=L*.089,_(w,o,L*.155,.038,.009,.042,.025,"x"),_(w,s,L*.17,.038,.009,.028,.013,"x"),_(w,r,L*.18,.038,.009,.012,.013,"x",6)}let C=g(T,-.095,.069,.108);_(C,s,0,.034,0,.018,.042);for(let L=0;L<6;L++)_(C,r,0,.061+L*.009,0,.013,.006);_(C,s,0,.202,0,.004,.222),_(C,r,0,.313,0,.012,.031);let P=new ze({color:16729606}),E=M(C,P,0,.34,0,.019),R=M(C,new ze({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),N=["101101111001001","111001111100111"];function I(L,ct,bt,It,yt){for(let Ut=0;Ut<2;Ut++)for(let Dt=0;Dt<15;Dt++)N[Ut][Dt]==="1"&&d(L,f,ct-(Ut*4+Dt%3-3)*yt,bt+(2-Math.floor(Dt/3))*yt,It,yt*1.02,yt*1.02,.002)}d(T,n,0,.021,-.102,.113,.091,.012,.004),I(T,0,.021,-.11,.012),d(w,n,0,.114,-.1,.081,.049,.009,.004),I(w,0,.114,-.106,.008);let O=[];for(let L of[-1,1])for(let ct of[-1,1]){let bt=g(A);bt.name="Grip "+L+" "+ct,bt.rotation.y=-L*(ct<0?.54:2.43),d(bt,a,0,.011,0,.083,.022,.103,.008),d(bt,e,0,.027,0,.08,.028,.091,.009);for(let yt of[-1,1])d(bt,s,.023*yt,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;M(bt,r,0,.049,0,.023);let It=g(A);_(It,o,0,0,0,.033,.054,"x"),_(It,s,L*.028,0,0,.022,.013,"x"),_(It,r,L*.037,0,0,.011,.006,"x",6),O.push({s:L,front:ct,foot:bt,knee:It,upper:b(A,.019,o),lower:b(A,.021)})}let F=.85;A.scale.setScalar(F);let G=g(i),V=t(1645342,.025,.76),H=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];v(G,new vi(H.map(([L,ct])=>new Xt(L,ct)),48),V,0,0,0);let J=t(16777215,.02,.53),Q=256,st=512,tt=new Uint8Array(Q*st*4);for(let L=0;L<st;L++)for(let ct=0;ct<Q;ct++){let bt=ct/Q*uo*2,It=(L*Q+ct)*4,yt=bt*17+.74*Bn(L*.021+2*bt)+.12*Ss(L*.013+6*bt),Ut=9*Bn(yt)+5*Bn(yt*3+.38)+2*Bn(yt*6)+4*Ss(bt*32+L*.014)+5*Ss(bt*87+L*.07);tt.set([196+Ut,135+Ut,72+Ut,255],It)}J.map=new en(tt,Q,st),J.map.colorSpace=Ye,J.map.magFilter=Be,J.map.minFilter=nd,J.map.generateMipmaps=!0,J.map.needsUpdate=!0;let X=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];v(G,new vi(X.map(([L,ct])=>new Xt(L,ct)),32),J,0,0,0).rotation.x=uo/2;let k=[];for(let L of[-1,1]){let ct=g(i),bt=g(i);_(bt,o,0,0,0,.032,.054,"x"),_(bt,l,L*.03,0,0,.024,.012,"x"),d(ct,r,0,0,0,.069,.054,.061,.014);for(let It=-1;It<=1;It++)d(ct,s,-L*.014,.011,It*.023,.056,.031,.019,.005),d(ct,o,-L*.041,-.004,It*.023,.018,.027,.019,.005);d(ct,e,L*.029,0,0,.025,.05,.06,.009),d(ct,n,0,.034,0,.069,.02,.073,.009);for(let It=-1;It<=1;It++)d(ct,e,-L*.024,.03,It*.023,.033,.014,.019,.004),_(ct,r,L*.031,.016,.021*It,.006,.016,"x",8);d(ct,u,L*.018,.045,0,.006,.003,.05),_(bt,n,L*.025,0,0,.034,.013,"x"),_(bt,s,L*.036,0,0,.017,.008,"x",8),k.push({hand:ct,elbow:bt,s:L,upper:b(i,.022,o),fore:b(i,.024)})}let lt=[];for(let L=0;L<18;L++){let ct=d(i,L%3?n:f,0,0,0,.003,.025,.003);ct.material=L%3?p:f,ct.castShadow=!1,lt.push(ct)}let mt=new Ys(16752949,0,.73,2);mt.position.set(.037,.075,-.36),i.add(mt);let wt=new Ju,Ft=new Ju;function ut(L,ct,bt,It,yt=0,Ut){let{progress:Dt=1,dx:Pt=0,dz:Qt=0}=Ut||{},re=Math.hypot(Pt,Qt),z=Math.max(2,Math.round(re/.176)),U=Dt*z,it=It*lr(Dt*8)*lr((1-Dt)*8),q=bt?Bn(L*15)*It:Bn(U*2*uo)*it,ot=re?it*Pt/re:0;A.visible=!bt,bt?(T.position.set(.014*q,.342-.044*ct+.012*It*Ss(L*30)+.003*Bn(L*4),-.05*ct),T.rotation.set(-.13*ct-.08*It,.12*q,.058*q)):(T.position.set(.019*q+.022*ot,.215-.034*ct-.018*it+.006*it*Ss(U*4*uo)+.003*Bn(L*4),-.035*ct-.015*it),T.rotation.set(-.36-.1*ct-.1*it,.09*q-.24*ot,.078*q-.055*ot),w.position.set(0,.123,-.067),w.rotation.set(.25-.14*ct+.038*Bn(L*5),.12*Bn(L*3.4)-.26*ot,-.06*q+.04*Bn(L*3)));let et=L%1.4,_t=et<.14||et>.24&&et<.35||yt>0;P.color.setHex(_t?16736272:7673607),R.visible=_t,E.scale.setScalar(_t?.021:.017),yt&&(T.position.y+=.016*yt,T.rotation.z+=.115*Bn(L*13)*yt,w.rotation.y+=.27*Ss(L*13)*yt),C.rotation.set(.86+.31*it+.12*Bn(L*17),0,.15*Bn(L*12));for(let At of S)At.position.x=.009*Bn(L*3.4),At.position.y=-.005-.006*ct,At.scale.y=1-.92*Math.pow(Math.max(0,Ss(L*2.6)),170);for(let{s:At,front:nt,foot:at,knee:Mt,upper:qt,lower:Wt}of O){let Bt=(At*nt>0?.5:0)+(nt>0?.055:0),Kt=Math.floor(U-Bt),rt=(U-Bt-Kt)/.415,Vt=Kt<=0?0:Kt>=z?1:lr((Kt+Bt-.29)/z),Ht=Kt<0?0:Kt>=z-1?1:lr((Kt+Bt+.71)/z),$t=(Vt+(Ht-Vt)*lr(rt)-lr(Dt))*i.scale.x,zt=Kt>=0&&Kt<z&&rt<1?.081*Bn(uo*rt)**2:0,Lt=.264*At+$t*Pt,se=.169*nt+$t*Qt,de=i.position,qe=za(de.x+Lt,de.z+se)-de.y;at.position.set(Lt/F,qe/F+zt,se/F),at.rotation.x=nt*(.052+zt*3),wt.set(.072*At,-.076,.05*nt).applyQuaternion(T.quaternion).add(T.position),Mt.position.lerpVectors(wt,at.position,.53),Mt.position.x+=.132*At,Mt.position.z+=.085*nt,Mt.position.y+=.175+.42*zt-.022*ct-.014*it,m(qt,wt,Mt.position),Ft.copy(at.position),Ft.y+=.049,m(Wt,Mt.position,Ft)}if(bt)G.position.set(.038+.087*(1-ct),.109+.286*(1-ct)+.008*q+.17*yt,-.364+.089*(1-ct)),G.rotation.set(.96-1.04*ct+.59*yt,.41,0,"YXZ");else{let At=1-ct;G.position.set(.038+.135*At,.109+(.201-.073*it)*At+.008*q+.117*yt,-.364+.048*At),G.rotation.set((.77-.28*it)*At-.08+.54*yt,.41,0,"YXZ")}for(let{s:At,elbow:nt,hand:at,upper:Mt,fore:qt}of k){if(wt.set(At*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),bt||wt.multiplyScalar(F),At===1)at.position.set(.013,0,.215).applyQuaternion(G.quaternion).add(G.position),at.quaternion.copy(G.quaternion),bt?nt.position.set(.231,.239-.091*ct,-.039+.024*q):nt.position.set(.215,.18-.039*ct-.045*it,-.051+.02*q);else if(bt)at.position.set(-.148,.058+.054*(1-ct)+.023*q,-.241+.048*q),at.rotation.set(-.24+.09*q,.4,.76),nt.position.set(-.235,.216-.057*ct,-.071+.025*q);else{let Bt=-.226+.076*it,Kt=i.position;at.position.set(-.12,.036+za(Kt.x+-.12,Kt.z+Bt)-Kt.y+.072*it,Bt),at.rotation.set(-.08,.28,.15+.27*it),nt.position.set(-.192,.149-.044*ct,-.067+.018*q)}m(Mt,wt,nt.position),m(qt,nt.position,at.position)}let pt=Math.max(0,ct*10-9);mt.intensity=.19*pt;for(let At=0;At<lt.length;At++){let nt=lt[At],at=(L*7+.378*At)%1,Mt=At*2.4;nt.visible=pt>.005,nt.visible&&(y.set(Ss(Mt),.5+Bn(At*21)*.4,Bn(Mt)),nt.position.copy(y).multiplyScalar(at*.19).add(wt.set(.038,.018-.049*at*at,-.365)),nt.quaternion.setFromUnitVectors(ug,y.normalize()),nt.scale.set(.003,.028,.003).multiplyScalar(pt*(1-at)))}}return ut(0,0,!1,0),{group:i,update:ut}}var{sin:mp,cos:hg,PI:dg}=Math,ju=12764614,B4=7767960,Ku=1053978,gp=2632238,z4=1394846,pg=i=>i>=24?4:i>=16?3:i>=8?2:i>0?1:0;function O4(){let i=new ye({vertexColors:!0,metalness:.56,roughness:.33}),t=Ke(),e=Ke();t.box(gp,0,-.037,0,.294,.073,.216),t.box(Ku,0,-.084,0,.239,.052,.174),t.box(Ku,0,.003,0,.314,.015,.235);for(let o of[-1,1]){t.box(B4,o*.15,.014,0,.016,.014,.233),t.box(gp,0,.014,o*.111,.292,.014,.016),t.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let a=-1;a<=1;a++)t.box(ju,o*.087,.018,a*.07,.025,.014,.01),t.box(3618102,o*.12,.014,a*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)t.box(5985360,0,.014,o*.021,.134,.01,.009);t.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),t.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let n=t.finish(i);e.put(new zi(.304,.016,.225,1,.007),10794178,0,.031,0),e.box(Ku,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)e.box(4016470,0,.046,o*.032,.174,.006,.027,.33),e.box(ju,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){e.box(z4,o*.114,.04,0,.031,.003,.208);for(let a of[-.084,.084]){let l=o*.127;e.bar(gp,.014,[l,.04,a],[l,.043,a],12),e.bar(ju,.009,[l,.043,a],[l,.05,a],6),e.bar(Ku,.004,[l,.05,a],[l,.0505,a],6)}for(let a=-1;a<=1;a++)e.box(16687665,o*.114,.043,.018*a,.028,.002,.008,0,-.36*o)}let r=e.finish(i);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let a=r.clone();a.geometry=r.geometry.clone();let{position:l,color:c}=a.geometry.attributes;for(let u=0;u<l.count;u++){let f=l.getX(u),p=l.getZ(u),h=Nt((f-p*.63-.015)/.19,0,1),g=Nt((-.04-f-p*.37)/.12,0,1),v=1-o*(.22+.47*h+.2*g);l.setXYZ(u,f-o*.045*h,l.getY(u)+o*(.132*h-.016*g),p+.014*o*h),c.setXYZ(u,c.getX(u)*v,c.getY(u)*v*v,c.getZ(u)*v*v)}a.geometry.computeVertexNormals(),s.push(a)}return{skins:s,coreMesh:n}}var k4;function mg(i){let{skins:t,coreMesh:e}=k4??=O4(),n=[],r=new un,s=new un,o=new W,a=new W,l=new gn(.116,.006,.011),c=new Ws(.193,.199,40).rotateX(-dg/2),u=new gn(.026,.011,.187),f=new gn(.056,.023,.103),p=new ye({color:ju,metalness:.65,roughness:.31});for(let d=0;d<3;d++)for(let _ of[!1,!0]){let M=d-1,m=new Ee,y=t[0].clone();m.name=(_?"Tail guard ":"Hood armor ")+d;let b=new ze({color:5701083}),A=new ee(l,b);A.position.set(0,.025,.111);let T=_?null:new ee(c,b);T&&(T.position.y=.088,m.add(T)),m.add(e.clone(),y,A);let w=[-1,1].map(C=>{let P=new ee(u,p);return P.position.set(.11*C,.032,0),P.rotation.y=.22*C,m.add(P),P});i.add(m);let S=[];for(let C=0;C<4;C++){let P=C?new ee(f,p):t[3].clone();P.visible=!1,P.scale.copy(m.scale),i.add(P),S.push({mesh:P,velocity:new W,origin:new W,born:-10})}n.push({i:d,rear:_,anchor:m,lid:y,led:A,halo:T,clamps:w,signal:b,debris:S,side:M||(_?1:-1),prior:null,change:-10,repair:!1})}function h(d,_,M,m){let{anchor:y,side:b,rear:A,debris:T}=d;for(let w=m?0:1;w<T.length;w++){let S=T[w];S.born=M,S.origin.copy(y.position).applyQuaternion(r).add(o),S.velocity.set(b*(A?1.74:3.14)*(1+.53*w),A?5.2+w*.84:8.5+w*.76,(A?5:3)+w*.7),S.velocity.applyQuaternion(r),S.velocity.x+=_.vx+mp(_.yaw)*_.v*.69,S.velocity.y+=_.vy,S.velocity.z-=hg(_.yaw)*_.v*.69}}function g(d,_){let M=d.clock;o.set(_.x,_.y,-_.s),r.setFromEuler(v.set(_.pitch,-_.yaw,_.roll,"YXZ")),s.copy(r).invert();for(let m of n){let{i:y,side:b,rear:A,anchor:T,lid:w,led:S,halo:C,signal:P,prior:E}=m,R=d.damage[y],N=pg(R);E!==null&&R!==E&&(m.change=M,m.repair=R<E,R>E&&pg(E)<N&&N>=2&&h(m,_,M,N===4)),m.prior=R;let I=M-m.change,O=Nt(1-I/.21,0,1),F=N===3;if(w.visible=N!==4,w.visible){w.geometry=t[N].geometry;let H=F?(.064+.044*Math.min(1,_.v/40))*mp(M*32+y):0;w.rotation.z=b*(H+N*.014+O*.081*hg(I*52)),w.rotation.x=F?-.101+H:0,w.position.y=(F?.025:N*.003)+O*.018,w.scale.x=b}let G=Nt(1-(R-24)/(y===1?12:8),0,1);for(let H of m.clamps)H.visible=N===4&&G>0,H.visible&&(H.scale.z=G,H.position.z=.093*(1-G),H.position.y=.032+O*.016);let V=d.active&&d.panel===y;C&&(C.visible=V,C.scale.setScalar(1+O*.075)),S.position.y=N===4?.025:.054,P.color.setHex(O>.4?m.repair?9109423:16775340:V?16755481:N>1?16728085:N?16757832:5629183),N>1&&!V&&P.color.multiplyScalar(.66+.34*mp(14*M));for(let H=0;H<m.debris.length;H++){let{mesh:J,origin:Q,velocity:st,born:tt}=m.debris[H],X=M-tt;if(J.visible=X>=0&&X<1.72,!!J.visible){if(a.copy(Q).addScaledVector(st,X),a.y-=7.2*X*X,a.y<Ct(a.x,-a.z)){J.visible=!1;continue}J.position.copy(a).sub(o).applyQuaternion(s),J.rotation.set(T.rotation.x+X*(10+3*H),b*X*5,X*b*(8+H))}}}}let v=new Ln;function x(d=3,_=2){let{points:M,size:m,angle:y,tail:b}=Er(d,_),[A,T,w,S,C,P,E]=b;for(let{i:R,rear:N,anchor:I,debris:O}of n){let F=R-1;N?(I.position.set(F*A,F?T:S,F?w:C),I.rotation.set(dg/2,F*.085,0,"YXZ"),I.scale.set(F?P:P*1.116,1.3,F?E:E*1.19)):(I.position.set(...M[R]),I.rotation.x=(F?-.088:-.173)-y,I.scale.setScalar(m));for(let G of O)G.mesh.scale.copy(I.scale)}for(let R of n){R.prior=null,R.change=-10;for(let N of R.debris)N.mesh.visible=!1,N.born=-10}}return{reset:x,update:g}}function V4(i,t=3,e=2){let n=i.children[0],r=n.getObjectByName("Hood cradle");if(!r)return;let s=n.getObjectByName(e===2?"Siege launcher":"Heavy receiver");if(!s)return;let o=s.parent,a=Er(t,e).roof;return r.userData.pivotY??=o.position.y,r.position.set(0,a-r.userData.pivotY,.62),o.position.set(0,a,.62),s}function gg(i=$u){let t=new Ee,e=i(),n=mg(t),r=new Ee;t.name="Repair deck",r.add(e.group),t.add(r);let s=[[-.13,-.34],...Hn.map(([h,g])=>[h-.038,g+.36])],o,a,l,c;function u(h,g=3,v=2){o=V4(h,g,v),a=Er(g,v),l=g===3&&v===2,c=g===0,s[0][1]=l?-.34:g===3&&(v===0||v===3)?-.56:-.79,r.position.set(...a.offset),r.rotation.x=-a.angle,r.scale.setScalar(a.size),n.reset(g,v),h.children[0].add(t),t.visible=!1}function f(h,g,v=!0){if(o&&(o.visible=!0),t.visible=v&&!g.out&&!g.reboot,!t.visible||(e.group.visible=h.active&&!g.done,n.update(h,g),!e.group.visible))return;let{panel:x,elapsed:d,travel:_,hit:M,from:m}=h,[y,b]=s[m+1],[A,T]=s[x+1],w=A-y,S=T-b,C=_*_*(3-2*_),P=y+w*C,E=b+S*C;e.group.position.set(P,za(P,E),E),e.update(d,M,!1,_<1?1:0,0,{progress:_,dx:w,dz:S})}function p(h,g,v,x){o&&(o.visible=!1);let d=Nt((1.32-v)/.9,0,1),_=1-Nt(x/.72,0,1),M=e.group.position.x*(.06+.94*d)+.1*(1-d);h.position.set(M,1.78+.04*_,-.25-(l?.18:.045)*_),r.localToWorld(h.position);let m=a.angle+(c?.074:0);g.set(M,1.78+.04*_-2.74+.64*_+a.angle*3.4,-10.25-(l?.18:.045)*_),r.localToWorld(g),c&&(t.worldToLocal(h.position),h.position.z=-.68,t.localToWorld(h.position)),h.fov=69+20*d+5*_+m*24}return{attach:u,detach(){o&&(o.visible=!0),o=null,t.removeFromParent()},update:f,view:p}}var{min:rc,max:G4,abs:xp,sin:Qu,cos:H4,hypot:W4,random:di}=Math;function X4(){let t=new Uint8Array(262144),e=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),p=l-u,h=c-f;p=p*p*(3-2*p),h=h*h*(3-2*h);let g=u&255,v=u+1&255,x=(f&255)*256,d=(f+1&255)*256;return(s[x+g]*(1-p)+s[x+v]*p)*(1-h)+(s[d+g]*(1-p)+s[d+v]*p)*h}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,p=0,h=.77,g=2*u+o(u*3,f*3)*.62,v=2*f+o(f*3,u*3)*.62;for(let _=0;_<6;_++){p+=h*(o(g+23,v+16)-.5),h*=.57;let M=g;g=g*1.61-v*1.23,v=M*1.23+v*1.61}let x=u*u+f*f,d=G4(0,1-x);e[l*256+c]=Nt((d+p*.92-.19)*d*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;t[f]=Nt(128+(e[u-1]-e[u+1])*860,0,255),t[f+1]=Nt(128+(e[u-256]-e[u+256])*860,0,255),t[f+2]=r()*255,t[f+3]=e[u]*255}let a=new en(t,256,256);return a.magFilter=Be,a.minFilter=nn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function xg(i,t,e){let n=e?9e3:1900,r=e?new ue:new on,s=e?ge:Oe,o=new s(new Float32Array(n*4),4).setUsage(ve),a=new s(new Float32Array(n*4),4).setUsage(ve),l=new s(new Float32Array(n*4),4).setUsage(ve);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),e?(r.setAttribute("position",new ge(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new oe([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new me({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`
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
    ${e?`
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
   ${e?`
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
   }`}),u=e?new Br(r,c):new ee(r,c);u.frustumCulled=!1,u.renderOrder=e?5:4,i.add(u);let f=0,p=0;return{add(h,g,v,x,d,_,M,m,y,b,A){let T=f++%n;o.setXYZW(T,h,g,-v,t.clock.value-A),a.setXYZW(T,x,d,_,M),l.setXYZW(T,e?di()**.68:di(),m,y,b),p++},update(){if(!p)return;let h=rc(n,f);e?r.setDrawRange(0,h):r.instanceCount=h;for(let g of[o,a,l])g.needsUpdate=!0;p=0},clear(){f=p=0,e?r.setDrawRange(0,0):r.instanceCount=0}}}function q4(i,t){let n=new ue,r=new Uint16Array(2200*6),s=new ge(new Float32Array(2200*12),3).setUsage(ve),o=new ge(new Float32Array(2200*16),4).setUsage(ve);for(let p=0;p<2200;p++){let h=p*4;r.set([h,h+1,h+2,h+2,h+1,h+3],p*6)}n.setIndex(new ge(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new me({transparent:!0,uniforms:t,depthWrite:!1,side:Me,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new ee(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(p,h,g,v){let x=h.x+g*.302*h.cy,d=h.s-g*.302*h.sy;s.setXYZ(p,x,Ct(x,d)+.023,-d),o.setXYZW(p,g,h.travel,t.clock.value,v)}return{add(p,h,g){let v=c++%2200*4;f(v,p,-1,g),f(v+1,p,1,g),f(v+2,h,-1,g),f(v+3,h,1,g),u=!0},update(){u&&(n.setDrawRange(0,rc(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function vg(i){let t={cloud:{value:X4()},clock:{value:0},px:{value:720},pace:{value:new W},sun:{value:new W(42,29,-33).normalize()}},e=xg(i,t,!1),n=xg(i,t,!0),r=q4(i,t),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,t.clock.value=0,e.clear(),n.clear(),r.clear()}function u(f,p,h,g,v=f.i===0){if(p<=0)return;let x=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let d=Qu(f.yaw),_=H4(f.yaw),M=f.model===1||f.model===3?1.37:1.327;v&&t.pace.value.set(f.vx,f.vy,-f.v*_);let m=Nt((xp(f.x-fe(f.s))-Ze(f.s)+2)/4,0,1),y=Nt((f.vx-f.v*d)/6,-1,1),b=Nt(xp(y)+xp(f.steer)*.42,0,1.35),T=Nt(f.v/46,0,1.19)*(.86+m*.64+f.boost*.33+b*.44)*(1-Pi(f.s)*.66);for(let w=0;w<4;w++){let S=g?.[w],C=f.i*4+w,P=S?.d??(w<2?-1:1),E=S?.z??(w%2?M:-M),R=E>0,N=S?.contact,I=N?.x??f.x+P*.93*_-E*d,O=N?.s??f.s-E*_-P*.93*d,F=N?.y??Ct(I,O),G=N?.load??1;if((N?N.gap>.052||G<=0:f.y-E*Qu(f.pitch)+P*.93*Qu(f.roll)-F>.237)||f.v<1.6&&!x){s[C]=null;continue}let H=s[C],J=H?W4(O-H.s,I-H.x):0;(J>9||H&&O<H.s)&&(H=null);let Q=H?H.travel+J:0,st=(x||!H&&(f.land>.135||G>1.48))&&t.clock.value-(a[C]??-1)>.16;st&&(a[C]=t.clock.value);let tt=s[C]={x:I,s:O,sy:d,cy:_,travel:Q,y:F},X=Nt(.42+.58*G+.21*P*y,.33,1.38);H&&J>.002&&r.add(H,tt,(R?.84:.34)*(.78+m*.29+b*.21)*X);let k=(H?J:rc(f.v*p,.6))*X,lt=rc(1.65,(R?1:.56)*T*X),mt=Math.floor(di()+k*(v?7.6:h?2.9:1.17)*(R?1:.42)+(st?v?18:h?9:4:0)),wt=h?Math.floor(di()+k*(v?68:7)*(R?1:.24)*(1+b*.33)+(st?v?138:39:0)):0;for(let Ft=0;Ft<mt+wt;Ft++){let ut=Ft>=mt,L=ut||di()<(v?.71:R?.52:.37),ct=H&&!st?di():0,bt=(di()-.5)*.36,It=I+(H?(H.x-I)*ct:0)+bt*_,yt=O+(H?(H.s-O)*ct:0)-bt*d,Ut=F+(H?(H.y-F)*ct:0),Dt=di(),Pt=(st?1.85:.5+lt)*(.32+.68*Dt),Qt=L?(.17+.38*Dt)*f.v:0,re=(P*(R?3.2:3.85)+(di()-.5)*4.2+y*2.9)*Pt,z=(R?di()*6:di()*4-6)*Pt-Qt,U=re*_-z*d,it=re*d+z*_,q=(ut?5.14:L?4.2:3.25)*Pt+Qt*Qu(f.pitch),ot=ut?.23+.39*Dt:L?.29+.31*Dt:1.28+di()*.84,et=ut?.007+.025*di()**3:(L?.62:1.27)*(.64+di()*.66)*(st?1.38:1),_t=ut?.91:(L?.81:v?.263:.323)*rc(1.2,lt+.14)*(h?1:1.18);(ut?n:e).add(It,Ut+.095,yt,U,q,it,ot,et,_t,+L,(st?0:ct-1)*p)}}}return{cloud:t.cloud.value,emit:u,clear:c,update(f,p){l||(l=i.children.find(h=>h.isDirectionalLight)),l&&t.sun.value.subVectors(l.position,l.target.position).normalize(),t.clock.value+=f,t.px.value=p,e.update(),n.update(),r.update()}}}var{PI:vp,sin:Sr,cos:ho,abs:Oa,random:Y4,max:Tr,min:sc}=Math,yg=W;function Z4(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Un(e);return n.colorSpace=Ye,n}function J4(i){let t={value:0},e=new qs().load("sky.webp",s=>{t.value=1;let o=document.createElement("canvas");o.width=1024,o.height=512;let a=o.getContext("2d");a.drawImage(s.image,0,0,1024,301);let l=a.createRadialGradient(660,176,1,660,176,58);l.addColorStop(0,"#fffdea"),l.addColorStop(.17,"#fff4d6cd"),l.addColorStop(1,"#fff4d600"),a.fillStyle=l,a.fillRect(600,116,120,120);let c=a.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),a.fillStyle=c,a.fillRect(0,252,1024,260);let u=new Un(o);u.mapping=ta,u.colorSpace=Ye,i.environmentIntensity=.24,i.environment=u});e.colorSpace=Ye,e.wrapS=dr;let n=new me({side:An,depthWrite:!1,uniforms:{loaded:t,photo:{value:e},beach:{value:0}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;uniform float beach,loaded;
 void main(){
  vec3 d=normalize(direction);
  float az=atan(d.x,-d.z);
  vec2 uv=vec2(.5+az/3.141593,.151+asin(clamp(d.y,-1.,1.))*.94);
  vec3 clearSky=mix(vec3(.78,.69,.58),vec3(.17,.34,.56),smoothstep(.0,.52,d.y));
  vec3 sky=mix(clearSky,texture2D(photo,uv).rgb,loaded);
  sky=mix(sky,vec3(.052,.135,.215),smoothstep(.79,1.4,uv.y));
  sky=mix(vec3(.98,.61,.34),sky,smoothstep(-.085,.016,d.y));
  sky=mix(sky,mix(vec3(.68,.79,.82),vec3(.32,.56,.79),smoothstep(.0,.21,d.y)),
    beach*(1.-smoothstep(.07,.245,d.y)));
  float rad=length(d-normalize(vec3(42.,29.,-33.)));
  sky+=vec3(1.,.77,.45)*(.077/(rad+.037)+.85*(1.-smoothstep(.012,.015,rad)));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
 }`}),r=new ee(new wn(1120,44,28),n);return r.renderOrder=-10,r.frustumCulled=!1,i.add(r),r}function $4(i){let t=new Hs(1,1,xr),e=new Li(1,1,{depthTexture:t,samples:0,colorSpace:Ye}),n=new Yo,r=new Zs(-1,1,1,-1,0,1),s={...V1(),bank:{value:new Fe},sandField:{value:Z1()},fastLens:{value:!1},frame:{value:e.texture},depthMap:{value:t},px:{value:new Xt},focal:{value:0},motion:{value:0},seed:{value:0}},o=new me({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
 uniform vec2 px;
 uniform float focal;
 uniform bool fastLens;
 ${H1}
 ${J1}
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
  if(!fastLens){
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
  }
  if(moonlit)c=nightLight(c,z);
  if(bank.w>0.)c=sandstorm(c,z);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy+seed,vec2(.06711,.005837))));
  gl_FragColor.rgb+=(noise-.5)*.008;
 }`});n.add(new ee(new Ie(2,2),o));let a=Y1(n,t),l=W1(n,t,s.sandField.value);return(c,u,f,p,h,g,v,x,d,_,M)=>{s.fastLens.value=v;let m=s.bank.value;h?m.set(h.age,h.direction*u.aspect,g,h.strength):m.w=0;let{width:y,height:b}=i.domElement,A=v||y*b>36e5?0:sc(2,i.capabilities?.maxSamples||0);e.samples!==A&&(e.dispose(),e.samples=A),e.setSize(y,b),s.px.value.set(1/y,1/b),s.focal.value=.5*b*u.projectionMatrix.elements[5],s.motion.value=f,s.seed.value=p%13,i.setRenderTarget(e),i.render(c,u),G1(s,u,x,M);let T=x.night?{direction:h?.direction||1,age:x.t,strength:.68+.32*(h?.strength||0)}:h;l(u,T,x,_,y,b),a(u,T,x,d,_,y,b),i.setRenderTarget(null),i.render(n,r)}}function _g(i,t,e=null){let n=new Yo,r=new zn(63,1,.14,1500),s=J4(n),o=um(n),a=og(n),l=vg(n),c=rg(n),u=e?null:j1(n,l.cloud),f=hm(n),p=mm(n),h=gm(n),g=vm(n),v=nm(n);n.fog=new xl(16766629,.00345);let x=new Al(16771271,3.2);n.add(x,x.target,new Tl(15201279,14788728,1.25)),t.shadowMap.enabled=!0,t.shadowMap.type=El,x.castShadow=!0,x.shadow.mapSize.set(2048,2048),Object.assign(x.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),x.shadow.normalBias=.014,x.shadow.bias=-11e-5,i.replaceChildren(t.domElement);let d=Z4(64,H=>{let J=H.createRadialGradient(32,32,1,32,32,32);J.addColorStop(0,"#fff"),J.addColorStop(.55,"#ffffffb0"),J.addColorStop(1,"#ffffff00"),H.fillStyle=J,H.fillRect(0,0,64,64)}),_=new xn(new Ie(1,1).rotateX(-vp/2),new ze({map:d,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),M=new Ve;_.frustumCulled=!1,_.instanceMatrix.setUsage(ve),_.renderOrder=-1,n.add(_);let m=$4(t),y=ig(n),b=[],A=0,T=0,w=0,S=1,C=Lu(),P=!!globalThis.matchMedia?.("(pointer: coarse)").matches,E=P?1024:2048;x.shadow.mapSize.setScalar(E);let R=[],N=!1,I;function O(H,J=0,Q=!1){S=1,C.reset(),Q!==N&&(N=Q,x.shadow.mapSize.setScalar(sc(t.capabilities.maxTextureSize,Q?4096:E)),x.shadow.map?.dispose(),x.shadow.map=null);for(let st of R)st.bay.detach(),st.steam.detach();for(let st of b)n.remove(st.group,st.shade),st.shade.geometry.dispose(),st.shade.material.dispose(),st.dispose?.();if(y.reset(),l.clear(),w=T=A=0,b=H.list.map(st=>{let tt=Ym(st.model,st.i===J,st.i===J?st.shockColor:null,H.series||0,!!e&&st.i===J);return tt.shade=new ee(new Ie(3.8,5.85,5,8).rotateX(-vp/2),new ze({color:4661526,map:d,depthWrite:!1,transparent:!0})),n.add(tt.group,tt.shade),tt}),H.service){let st=1;for(let tt of H.list){if(!(H.services?.[tt.i]??(tt.i===J?H.service:null)))continue;let k=b[tt.i],lt=tt.i===J?0:st++,mt=R[lt]??={bay:gg(lt?fg:void 0),steam:ag()};mt.bay.attach(k.group,H.series,tt.model),mt.steam.attach(k.group,H.series,tt.model),k.crew=mt}I=R[0].bay}}let F=new yg,G=new yg;function V(H,J,Q,st,tt=null){let X=innerWidth,k=innerHeight,lt=sc(3840/X,2160/k,(t.capabilities.maxTextureSize||4096)/Tr(X,k)),mt=N||tt?.capture?lt:sc(Tr(1,devicePixelRatio),lt,P?Math.sqrt(13e5/(X*k)):1/0)*S;(t.domElement.width!==Math.floor(X*mt)||t.domElement.height!==Math.floor(k*mt))&&t.setDrawingBufferSize(X,k,mt);let wt=!!H.beach;s.material.uniforms.beach.value=+wt,n.fog.color.setHex(wt?13952747:16766629),o(J.s,J.x,wt,H.t),e||(u(J.s,H.t,wt),a(H,J,Q),f(J.s,wt,H),p(H,J,Q));let Ft=c(H,J,Q),ut=J.y,L=J.s,ct=J.x;x.position.set(ct+42,ut+29,-L-33),x.target.position.set(ct,ut,-L),y.step(H,J,b,Q),_.count=0;for(let z of H.list){let U=b[z.i];if(U.group.visible=U.shade.visible=!z.out&&Oa(z.s-L)<290&&Oa(z.x-ct)<290&&(!z.done||z===J),z.reboot||z.out){U.group.visible=U.shade.visible=!1,y.tumble(z,U,Q);continue}if(!U.group.visible)continue;if(U.update(z,Q,H.t),U.crew){let _t=H.services?.[z.i]??H.service,pt=z===J||(z.x-ct)**2+(z.s-L)**2<1764;U.crew.bay.update(_t,z,pt),U.crew.steam.update(_t,z,z===J&&!tt&&st===0&&_t.active)}let it=Ct(z.x,z.s),q=U.shade.geometry.attributes.position,ot=Sr(z.yaw),et=ho(z.yaw);for(let _t=0;_t<q.count;_t++){let pt=q.getX(_t),At=q.getZ(_t);q.setY(_t,Ct(z.x+pt*et-At*ot,z.s-pt*ot-At*et)-it)}if(q.needsUpdate=!0,U.shade.position.set(z.x,it+.048,-z.s),U.shade.rotation.y=-z.yaw,U.shade.material.opacity=.73/(1+Tr(0,z.y-it)*2.5),Oa(z.s-L)<50)for(let _t of U.tires){let pt=_t.contact;if(!pt||pt.gap>.22)continue;let At=Math.sqrt(1-pt.gap/.22)*(.86+.14*sc(pt.load,1.6));M.position.set(pt.x,pt.y+.035,-pt.s);let nt=Math.atan2(Ct(pt.x,pt.s+.38)-Ct(pt.x,pt.s-.38),.76),at=Math.atan2(Ct(pt.x+.27,pt.s)-Ct(pt.x-.27,pt.s),.54);M.rotation.set(nt,-z.yaw-(_t.z<0?z.steer*.37:0),at,"XZY"),M.scale.set(.69*At,1,.91*At),M.updateMatrix(),_.setMatrixAt(_.count++,M.matrix)}Oa(z.s-L)<130&&Oa(z.x-ct)<130&&(!wt||z.x-fe(z.s)<pi(z.s,H.t))&&l.emit(z,Q,Oa(z.s-L)<24,U.tires,z===J)}let bt=wt?ua(H,J,b):[];h(J.s,H.t,wt,bt),v(bt,H.t),g(H,J,Q,wt,bt),_.instanceMatrix.needsUpdate=!0,l.update(Q,k*mt*.89);let It=1-Math.exp(-Q*7);w+=(J.yaw*.78+Math.atan2(J.vx,Math.max(J.v,4))*.13-w)*(1-Math.exp(-Q*11));let yt=Nt((J.v-10)/55,0,1);A+=(J.boost-A)*It;let Ut=st===1?13.1:st===4?7.35+.49*yt+.4*A:10.36+.48*yt+.29*A,Dt=st===1?6.07:st===4?2.83+.25*yt:3.98+.32*yt,Pt=.091*y.shake+.049*J.hit+.034*J.land;if(tt&&!tt.live){let z=tt.angle-J.yaw,U=tt.dist*Math.cos(tt.elev),it=ct+U*Sr(z),q=L-U*ho(z);r.position.set(it,Tr(ut+1.05+tt.dist*Sr(tt.elev),Ct(it,q)+.22),-q),tt.crew&&H.services[J.i].active?F.set(ct+Math.sin(J.yaw)*1.24,ut+1.27,-L-Math.cos(J.yaw)*1.24):F.set(ct,ut+1.03,-L)}else if(st===2)r.position.set(ct+8.93,ut+1.33,-L+3.2+2.8*Sr(H.t*1.12)),r.position.y=Tr(r.position.y,Ct(r.position.x,-r.position.z)+.32),F.set(ct,ut+1.03,-L+.55);else if(st===3){let z=Nt(H.t/5.8,0,1),U=12+Sr(vp*z)*4;r.position.set(ct-U,Tr(Ct(ct-U,L+18-35*z)+1.5,ut+1.45),-L-18+35*z),F.set(ct,ut+1.02,-L-.47)}else{let z=ct-Ut*Sr(w),U=L-Ut*ho(w),it=Tr(ut+Dt+.16*A,Ct(z,U)+1.34);for(let ot=2;ot<6;ot++){let et=ot/6,_t=Ct(ct+et*(z-ct),L+et*(U-L));it=Tr(it,ut+1+(_t+.48-ut-1)/et)}r.position.set(z,it,-U);let q=Ct(ct+Sr(w)*14,L+14*ho(w))-Ct(ct,L);T+=(Nt(q*.52,-1.12,1.07)-T)*It,F.set(ct+Sr(w)*11,ut+1.28+T-Tr(0,it-ut-Dt-.16*A)*11/Ut,-L-11*ho(w))}if(tt?.live){let z=tt.mix,U=tt.angle-w-(J.yaw-w)*z,it=Ut+(tt.dist*ho(tt.elev)-Ut)*z,q=ct+it*Sr(U),ot=L-it*ho(U),et=r.position.y+(ut+1.05+tt.dist*Sr(tt.elev)-r.position.y)*z;for(let _t=2;_t<=6;_t++){let pt=_t/6;et=Tr(et,ut+1+(Ct(ct+pt*(q-ct),L+pt*(ot-L))+.4-ut-1)/pt)}r.position.set(q,et,-ot),F.lerp(G.set(ct,ut+1.02,-L),z)}tt||y.follow(J,r,F),tt||(r.position.y+=Pt*(Y4()-.5)*4),r.fov=tt&&!tt.live?34:st===3?23:st===2?40:(st===1?64:st===4?54:58)+yt*8.5+A*5.5,tt?.live&&(r.fov+=(36-r.fov)*tt.mix),!tt&&st===0&&H.service?.active&&!J.out&&!J.done&&!J.reboot&&I.view(r,F,X/k,H.service.elapsed),e&&(r.aspect=X/k,e.view(r,F,b[0].group,Q)),r.aspect=X/k,r.updateProjectionMatrix(),r.lookAt(F),!tt&&!e&&r.rotateZ(-J.steer*.022),s.position.copy(r.position),y.update(Q,r);let Qt=!e&&Tu(H),re=(!tt||tt.live)&&!N&&(P||S<=.72);if(Qt||H.night||!re){let z=Math.hypot(r.position.x-ct,r.position.y-ut-.96,r.position.z+L);m(n,r,tt||st===2||st===3?0:yt*yt*.009+A*.024,H.t,Qt,z,re,H,J,b,Ft)}else t.render(n,r);!N&&(!tt||tt.live)&&(S=C.sample(Q))}return{quality:!0,canvas:t.domElement,reset:O,replay(){w=T=A=0,y.reset(),l.clear()},draw:V,project(H){return G.set(H.x,H.y+3,-H.s).project(r),G.z<1&&G.z>0?[(G.x+1)*innerWidth/2,(1-G.y)*innerHeight/2]:null}}}function bg(i,t){let e=document.createElement("div"),n=document.createElement("div");e.id="deck",n.id="hands",i.append(e,n);let r=Hn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",e.append(a),a});return()=>{let s=t.pilot&&t.mode==="eyes";if(e.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(t.yaw),u=Math.cos(t.yaw),f=Math.cos(t.pitch),p=Math.sin(t.pitch);function h(_,M){_-=t.x,M-=t.z;let m=u*_+c*M,y=c*_-u*M+.065,b=.51+t.bob,A=y*f+b*p;return[o*.5*A+l*m,a*.5*A+l*(b*f-y*p),0,A]}let g=h(-1.215,-2.16),v=(_,M)=>h(_-1.215,M-2.16).map((m,y)=>m-g[y]),x=[...v(.0025,0),...v(0,.0025),0,0,1,0,...g];e.style.transform="matrix3d("+x.join(",")+")",t.marks=Hn.map(([_,M],m)=>{r[m].className=t.fix[m]===3?"fixed":m===t.target?"hot":"";let[y,b,,A]=h(_,M);return[100*y/A/o,100*b/A/a,A<.01?2:.5]});let d=Math.round(t.hit*11);return n.style.backgroundPosition=d%3*50+"% "+Math.floor(d/3)*100/3+"%",n.style.transform="translateY("+((.724-t.pitch)*l+t.bob*a)+"px)",!0}}function th(i){let t,e,n,r,a=l=>(l=Math.max(0,Math.min(1,l)),l*l*(3-2*l));return(l,c,u)=>{if(t||(t=document.createElement("canvas"),t.width=192,t.height=108,e=t.getContext("2d"),n=e.createImageData(192,108)),r===l){i.drawImage(t,0,0,c,u);return}r=l;let{age:f,direction:p,strength:h}=l,g=Au(),v=n.data,x=Math.min(1,3.3*h),d=(_,M)=>g[((M&255)<<8)+(_&255)]/255;for(let _=0,M=0;_<108;_++){let m=_/108;for(let y=0;y<192;y++,M+=4){let b=(y/192-.5)*p,A=d(256*b-f*42,2*_-f*12),T=d(202*b-f*93,4*_+A*54+f*17),w=A*.63+T*.37,S=.38+w*.68-m*.43,C=f-1.09-1.7*b-Math.abs(m-.47)*.66+(w-.5)*1.1;v[M]=149+98*S,v[M+1]=87+116*S,v[M+2]=43+102*S,v[M+3]=(213+40*w)*x*a((C+.69)/1.3)*a((7.12-C)/1.55)}}e.putImageData(n,0,0),i.drawImage(t,0,0,c,u)}}var{sin:po,PI:K4}=Math,yp=i=>{let t=po(i*47.938)*3857.12;return t-Math.floor(t)};function Mg(i,t){let e=Array.from({length:360},(g,v)=>[yp(v),yp(v+412),.4+yp(v+920)]),n=qu(bn).flatMap(([g,v,x])=>Array.from({length:x},(d,_)=>{let M=g+_*.91,m=fe(M)+v*(Ze(M)+.5+.37*_);return{drum:!0,s:M,x:m,y:Ct(m,M),seed:3.85*po(m*17.3+M*.8)}})).sort((g,v)=>g.s-v.s);function r(g,v,x,d,_){let M=i.createRadialGradient(g,v,0,g,v,x);M.addColorStop(0,d),M.addColorStop(.4,_),M.addColorStop(1,_.slice(0,7)+"00"),i.fillStyle=M,i.fillRect(g-x,v-x,2*x,2*x)}function s(g,v,x,d,_){let M=i.createLinearGradient(0,0,0,Math.max(1,d));M.addColorStop(0,"#050d21"),M.addColorStop(.62,"#152740"),M.addColorStop(1,"#45617e"),i.fillStyle=M,i.fillRect(0,0,g,v),i.save();for(let[A,T,w]of e)i.fillStyle=w>1.2?"#d3eeffa9":"#98bbe567",i.fillRect(((A-_*x/g)%1+1)%1*g,d-T*v,w,w);let m=g*.5-x*(.205+_),y=d-x*.206,b=x*.032;r(m,y,b*7,"#c5eaff99","#8ac1ff22"),i.fillStyle="#e3f3ff",i.beginPath(),i.arc(m,y,b,0,K4*2),i.fill(),i.restore()}function o(g,v,x){for(let d of n){if(d.s>x)break;d.s>=v&&g.push(d)}}function a(g,v,x,d,_){let M=t(g.x,g.y,g.s);if(!M)return;let[m,y,b]=M;if(m<-4*b||m>d+4*b||y<-b||y>_+6*b)return;v+=g.seed;let A=.89+.07*po(v*17)+.04*po(v*27);i.save(),i.translate(m,y),i.scale(b,b),i.globalAlpha*=Nt((156-x)/71,0,1),i.save(),i.scale(1,.24),r(0,-.3,4.4*A,"#ffb146dd","#ff691952"),i.restore(),i.fillStyle="#221822",i.fillRect(-.34,-1.05,.68,1.08),i.fillStyle="#90503e";for(let T of[.12,.36,.71,1.03])i.fillRect(-.36,-T,.72,.04);i.fillStyle="#ffbf5f";for(let T=-2;T<=2;T++)i.fillRect(T*.124-.024,-.93,.044,.044);r(0,-1.34,2.82*A,"#ff9c2cc9","#ff4d094a");for(let T=0;T<7;T++){let w=(T-3)*.095,S=A*(1.3-.25*Math.abs(T-3)+.37*po(T*5+v*13)),C=.21*po(v*7+T)+.25*S;i.beginPath(),i.moveTo(w-.13,-1.03),i.quadraticCurveTo(w-.23,-1.37,w+C,-1.05-S),i.quadraticCurveTo(w+.15,-1.48,w+.14,-1.03),i.fillStyle=T%2?"#ff8b18dc":"#ffda4dda",i.fill()}r(0,-1.28,.72,"#fffbe6","#fff8acbc");for(let T=0;T<9;T++){let w=(v+5+T*.387)%1;i.fillStyle=T%2?"#ffab55":"#ffe496",i.fillRect(.86*w*w+.36*po(T+w*4),-1.22-2.7*w,.024,.078*(1-w))}i.restore()}let l,c,u,f;function p(g,v,x){l||(l=document.createElement("canvas"),l.width=192,l.height=108,c=l.getContext("2d"),u=th(c)),f!==g&&(f=g,c.clearRect(0,0,192,108),u(g,192,108),c.globalCompositeOperation="source-atop",c.fillStyle="#06234bcb",c.fillRect(0,0,192,108),c.globalCompositeOperation="source-over"),i.drawImage(l,0,0,v,x)}function h(){r(2,-1.12,1.15,"#fffef5","#fff6ca61"),r(-1.84,-1.17,.79,"#ffad81","#ff140565")}return{sky:s,add:o,drum:a,bank:p,profileGlow:h}}function wg(i,t){let e;function n(){e=document.createElement("canvas"),e.width=192,e.height=96;let r=e.getContext("2d");for(let s=0;s<192;s++){let o=s/192,a=5+43*o,l=r.createLinearGradient(0,48-a,0,48+a);for(let c=-5;c<=5;c++){let u=Math.exp(-c*c*.16)*(1-o*o)*(.96-.35*o);l.addColorStop(.5+c*.1,"rgba(255,248,214,"+u+")")}r.fillStyle=l,r.fillRect(s,0,1,96)}}return(r,s,o,a)=>{if(!o||r.out||r.reboot||r.done)return;e||n();let[l,c,u]=Ud(s,r.model),f=Math.sin(r.yaw),p=Math.cos(r.yaw);i.save(),i.globalCompositeOperation="screen";for(let h of[-1,1]){let g=r.pitch-.077+h*.116*r.roll,v={x:r.x-u*f+h*l*p,y:r.y+c-u*r.pitch+h*l*r.roll,z:-r.s+u*p+h*l*f},x={x:f+h*.164*p,y:g,z:-p+h*.164*f},d=Fd(v,x),_=t(v.x,v.y,-v.z),M=t(v.x+d*x.x,v.y+g*d,-v.z-d*x.z);if(!_||!M)continue;let m=M[0]-_[0],y=M[1]-_[1],b=Math.max(5,(.24+d*.215)*M[2]);i.save(),i.globalAlpha=Math.sqrt(o.strength)*(a?.63:.84),i.translate(_[0],_[1]),i.rotate(Math.atan2(y,m)),i.drawImage(e,0,-b,Math.hypot(m,y),2*b),i.restore()}i.restore()}}function Sg(i,t){return e=>{let n=t(e.x,e.y,e.s);if(!n)return;let[r,s,o]=n;if(o>250||r<-o*6||r>i.canvas.width+6*o)return;let{kind:a,spin:l,w:c,h:u,base:f}=e;if(i.save(),i.globalAlpha*=e.alpha,i.translate(r,s),a==="dust"){i.scale(c*o,u*o);let p=i.createRadialGradient(0,0,.015,0,0,.5);p.addColorStop(0,"#ffe3bc"),p.addColorStop(.42,"#eeb268aa"),p.addColorStop(1,"#d88d3e00"),i.fillStyle=p,i.fillRect(-.5,-.5,1,1),i.translate(.13*Math.cos(f),.17*Math.sin(f)),i.scale(.7,.87),i.fillRect(-.5,-.5,1,1)}else if(a!=="tape"&&(i.fillStyle="#34190f55",i.beginPath(),i.ellipse(0,(e.y-f)*o,c*o,.25*c*o,0,0,Math.PI*2),i.fill()),i.rotate(a==="tape"?.45*Math.sin(l):l),a==="brush"){let p=c*o;i.lineWidth=Math.min(1.9,.68+p*.018);for(let h=0;h<2;h++){i.strokeStyle=h?"#916036":"#4c2915",i.beginPath();for(let g=h;g<34;g+=2){let v=g*1.85,x=p*Math.cos(v),d=p*Math.sin(v);i.moveTo(.17*x,.17*d),i.lineTo(.64*x-.21*d,.64*d+.21*x),i.lineTo(x,d),i.lineTo(.83*x-.28*d,.83*d+.28*x)}i.stroke()}}else i.fillStyle=a==="can"?"#605249":"#d66819",i.fillRect(-c*o*.5,-u*o*.5,c*o,u*o),a==="can"&&(i.fillStyle="#d5ac77",i.fillRect(-c*o*.5,-u*o*.5,c*o,u*o*.21));i.restore()}}var{sin:Si,cos:_p,min:ka,max:oc,floor:ac}=Math;function $n(i){let t=Si(i*39.719)*24318.57;return t-ac(t)}var bp=(i,t,e)=>i+(t-i)*e;function Tg(i){let t,e,n,r,s,o=null,a=[],l=[];function c(v,x,d,_,M){t=d,e=_,n=M,r=v.t,s=x,o=null,a=ua(v,x).filter(m=>m.local||m.s>=x.s-1&&m.s<=x.s+47),l=a.filter(m=>m.front);for(let m of l)m.row=v.list[m.i].s;l.sort((m,y)=>m.row-y.row)}function u(v){let x=pi(v,r);return t(fe(v)+x,yo(v,r),v)}function f(v,x){for(p(v,x);l.length&&l[l.length-1].row>=v;)h(l.pop())}function p(v,x){let d=o?.s===x?o.point:u(x),_=u(v);if(o={point:_,s:v},!_||!d)return;let[M,m,y]=_,[b,A,T]=d;if(ka(M,b)>e+2*y||ka(m,A)>n+3||oc(m,A)<-3)return;let w=v-s.s,S=(y+T)*.5,C=(M+b)*.5,P="#176687";if(w>162)P="#6ba1b1";else if(m-A>6&&y>T&&i.createConicGradient&&C+45*S>0){let H=M-y*(M-b)/(y-T),J=m-y*(m-A)/(y-T),Q=i.createConicGradient(0,H,J),st=(tt,X)=>Q.addColorStop(Math.atan2(m-J,M+tt*y-H)/(2*Math.PI),X);st(45,"#155e82"),st(22,"#157d9e"),st(13,"#1b9ba9"),st(8,"#20acae"),st(4,"#64bdb7"),st(2,"#7ec4bb"),st(0,"#c4cab1"),P=Q}else if(C+45*S>0){let H=i.createLinearGradient(C,0,C+45*S,0);H.addColorStop(0,"#c4cab1"),H.addColorStop(.046,"#7ec4bb"),H.addColorStop(.18,"#20acae"),H.addColorStop(.49,"#157d9e"),H.addColorStop(1,"#155e82"),P=H}i.beginPath(),i.moveTo(M,m+1.2),i.lineTo(b,A-1.2),i.lineTo(e+1,A-1.2),i.lineTo(e+1,m+1.2),i.fillStyle=P,i.fill(),w>32&&w<=162&&(i.fillStyle="rgba(138,185,192,"+(w-32)/130*.74+")",i.fill());let E=ka(.42,oc(0,m-A)*.3),R=E/oc(.001,m-A),N=m+E,I=A-E;function O(H,J,Q,st,tt){let X=M+y*H,k=b+T*J;if(ka(X,k)>e||oc(X+Q*y,k+st*T)<0)return;let lt=X+(X-k)*R,mt=k-(X-k)*R;i.beginPath(),i.moveTo(lt,N),i.lineTo(mt,I),i.lineTo(mt+st*T+.5,I),i.lineTo(lt+Q*y+.5,N),i.fillStyle=tt,i.fill()}let F=H=>.082*Si(H*1.82+r*2.16)+.054*Si(H*3.83-r*1.28),G=F(v),V=F(x);if(O(G,V,.64+.25*Si(.9*v+r),.64+.25*Si(.9*x+r),"#e9fff9a1"),O(G-.07,V-.07,.13,.13,"#fcfffff2"),!(w>150)){for(let H=0;H<2;H++){let J=(r*.146+H*.5)%1,Q=(1-J)*22,st=lt=>Q+.42*Si(lt*.44+r+H)+.95*_p(lt*.19-r*.57+H)+.13*Si(lt*1.37-r),tt=st(v),X=st(x),k=ka(1,J*6,(1-J)*8);O(tt,X,1.04,1.04,"rgba(7,82,109,"+.46*k+")"),O(tt-.36,X-.36,.82,.82,"rgba(197,247,238,"+.62*k+")"),O(tt-.13,X-.13,.18+.22*$n(v),.18+.22*$n(x),"rgba(255,255,255,"+.87*k+")")}if(!(w>62)){i.beginPath();for(let H=0;H<(w<18?18:7);H++){let J=v*23+H,Q=$n(J+7)*1.67,st=$n(J-5),tt=bp(y,T,st),X=bp(M,b,st)+tt*(H%3?Q:.46+$n(J+2)*22);if(X<0||X>e)continue;let k=bp(m,A,st)+Si(J+3*r)*tt*.035;i.rect(X,k,.8+tt*(.04+$n(J*.32)*.23),.55+tt*.021)}i.fillStyle="#f8ffff9f",i.fill()}}}function h(v){let{x,y:d,s:_,side:M,power:m,dx:y,ds:b,local:A}=v,T=t(x,d,_);if(!T||T[0]<-4*T[2]||T[0]>e+4*T[2]||T[1]<0)return;let w=A?26:9,S=[],C=[],P=[],E=[];for(let N=0;N<=w;N++){let I=N/w,O=I*I,F=.51-(1.07+m*.76)*O,G=M*(-.18+I*(1.16+1.41*m)),V=t(x+b*G+y*F,d,_-y*G+b*F);if(!V)return;let[H,J,Q]=V,st=Math.pow(Si(I*Math.PI),.74),tt=Si(21*I-r*11+v.k)*.029+Si(53*I-16*r)*.018,X=m*Q*st*(.82-.53*O+tt),k=M*X*.35;C.push([H+k,J+X*.2]),P.push([H,J]),S.push([H+k,J-X]),E.push([H+k*.55,J-X*(.66+.12*_p(I*37-r*12))])}function R(N,I,O){i.beginPath(),i.moveTo(...N[0]);for(let F=1;F<=w;F++)i.lineTo(...N[F]);for(let F=w;F>=0;F--)i.lineTo(...I[F]);i.fillStyle=O,i.fill()}if(R(C,S,"#0c596b8c"),R(P,S,"#69cccda8"),R(E,S,"#edffffba"),!!A){i.beginPath();for(let N=1;N<w;N++){let[I,O]=S[N],F=T[2];for(let G=0;G<3;G++){let V=$n(G*w+N),H=.5+F*.035*V,J=Si(r*14+V*16)*.6,Q=I+M*F*J*.14,st=O+F*m*(G*.12-J*.24);i.moveTo(Q+H,st),i.arc(Q,st,H,0,2*Math.PI)}}i.fillStyle="#ffffff9f",i.fill()}}function g(v,x,d){if(!(!t||d<=0))for(let _ of a){let{x:M,y:m,s:y,dx:b,ds:A,power:T,side:w,front:S,local:C,speed:P}=_,E=T*(S?1:.76),R=C?S?62:40:13,N=ka(S?3:4.2,.12*P),I=t(M,m,y);if(!(!I||I[0]<-5*I[2]||I[0]>e+5*I[2])){if(!S&&C)for(let O=0;O<3;O++){i.beginPath();for(let F=0;F<24;F++){let G=y*.41+F*.38197,V=(G-ac(G)+O)*.333,H=F+ac(G)-O+_.k*46,J=w*(.08+E*(V*(1.33+$n(H))+.47*$n(H+2))),Q=t(M+A*J-b*V*N,m+.05,y-b*J-A*V*N);if(!Q||Q[1]>n+18)continue;let st=E*Q[2]*(.023+.055*$n(H+3)),tt=w*(.61+.28*$n(H+11));i.moveTo(Q[0]+st*2*_p(tt),Q[1]+st*2*Si(tt)),i.ellipse(Q[0],Q[1],st*2,st*.72,tt,0,2*Math.PI)}i.fillStyle=["#e0fffec9","#cbf8f68f","#e7fffe4d"][O],i.fill()}for(let O=0;O<2;O++){i.beginPath();for(let F=O;F<R;F+=2){let G=r*(2.6+$n(F)*1.42)+F*.618+_.k*.31,V=G-ac(G),H=F*23+_.k*12+ac(G)+_.i*41,J=w*(.12+E*(.34+2.4*$n(H))*V),Q=(S?.41:.16)-N*V*(.51+.49*$n(H+1)),st=E*(S?.4:.12)+E*(.37+$n(H+6))*V*(2.7-2.9*V),tt=t(M+A*J+b*Q,m+st,y-b*J+A*Q);if(!tt)continue;let[X,k,lt]=tt;if(X<0||X>e||k>n||k<0)continue;let mt=oc(.43,lt*(1-V)*E*(O?.031:.098)*(.48+.62*$n(H+3)));i.moveTo(X+mt,k),i.arc(X,k,mt,0,Math.PI*2)}i.fillStyle=O?"#ffffffcf":"#e5fafd70",i.fill()}}}}return{prepare:c,band:f,spray:g}}var{abs:Ts,cos:es,sin:Re,min:Vn,max:mn,PI:cr,random:Hi,floor:hn}=Math,ne="#10171d",fn="#37404a",Ge="#a6b0ac",Kn="#fff4d4",As="#ff4917",Ag=Ls.map(i=>"#"+i.color.toString(16).padStart(6,"0")),jn=i=>{let t=Re(i*834.127)*6173.54;return t-hn(t)},Eg=["07","21","46","13","88"];function Cg(i,t=!0){let e=new Image,n=0,r=!1;e.onload=()=>{r=!0},e.src="rigs.webp";let s=B=>"#"+(B.shockColor??_o[pc[n][B.model]]).toString(16).padStart(6,"0");function o(B,ft){let K=ft?1.06:1.23;l.drawImage(e,480*(n-1),280*(B.model+(ft?5:0)),480,280,-2.4*K,-2.65*K,4.8*K,2.8*K)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1}),c,u=Sg(l,ut),f=th(l),p=wg(l,ut),h=Tg(l),g=new Image;g.src="road-art.png";let v=!1,x=!1,d=0,_=f,M=null;i.replaceChildren(a);let m,y,b,A,T,w,S,C=0,P=!1,E,R,N,I=(B,ft,K,vt,ht)=>{l.fillStyle=B,l.fillRect(ft,K,vt,ht)};function O(B,...ft){l.beginPath(),l.moveTo(ft[0],ft[1]);for(let K=2;K<ft.length;K+=2)l.lineTo(ft[K],ft[K+1]);l.closePath(),l.fillStyle=B,l.fill()}function F(B,ft,...K){l.beginPath(),l.moveTo(K[0],K[1]);for(let vt=2;vt<K.length;vt+=2)l.lineTo(K[vt],K[vt+1]);l.lineWidth=ft,l.strokeStyle=B,l.stroke()}function G(B,ft,K,vt,ht=vt){l.fillStyle=B,l.beginPath(),l.ellipse(ft,K,vt,ht,0,0,2*cr),l.fill()}function V(B,ft,K,vt,ht){l.save(),l.translate(ft,K),l.scale(vt/64,vt/64),l.fillStyle=ht,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(B,0,0),l.restore()}function H(B,ft,...K){let vt=l.createLinearGradient(0,B,0,ft);return K.forEach((ht,xt)=>vt.addColorStop(xt/(K.length-1),ht)),vt}function J(){let B=document.createElement("canvas");B.width=B.height=96;let ft=B.getContext("2d");for(let K=0;K<44;K++){let vt=27+Hi()*42,ht=27+Hi()*42,xt=6+Hi()*21,St=ft.createRadialGradient(vt,ht,0,vt,ht,xt);St.addColorStop(0,"#ffedc048"),St.addColorStop(.6,"#ffcf8a20"),St.addColorStop(1,"#ee994400"),ft.fillStyle=St,ft.fillRect(vt-xt,ht-xt,xt*2,xt*2)}return B}let Q=J(),st=new Image;st.src="sky.webp";let tt=new Image,X=Lu(),k,lt,mt=1;tt.onload=()=>{let B=document.createElement("canvas");B.width=B.height=512;let ft=B.getContext("2d");ft.drawImage(tt,0,0,512,512);let K=ft.getImageData(0,0,512,512);for(let ht=0;ht<K.data.length;ht+=4){let xt=127+(K.data[ht+1]-174)*2;K.data[ht]=K.data[ht+1]=K.data[ht+2]=xt}ft.putImageData(K,0,0),k=l.createPattern(B,"repeat");let vt=document.createElement("canvas");vt.width=vt.height=512;for(let ht=0;ht<K.data.length;ht+=4){let xt=K.data[ht]-127;K.data[ht]=K.data[ht+1]=K.data[ht+2]=xt<0?0:255,K.data[ht+3]=Math.min(120,Math.abs(xt)*1.45)}vt.getContext("2d").putImageData(K,0,0),lt=l.createPattern(vt,"repeat")},tt.src="sand.webp";function wt(){I(H(-y*.1,S+y*.015,"#216da4","#6ab6d9","#cde8e7","#ffeac5"),0,0,m,y);let B=m*.73-b*C*.26,ft=S-.23*y,K=l.createRadialGradient(B,ft,0,B,ft,y*.29);K.addColorStop(0,"#ffffed"),K.addColorStop(.13,"#fff5c882"),K.addColorStop(1,"#ffeed000"),I(K,0,0,m,y),G("#fffde7",B,ft,.034*y),I(H(S,S+.06*y,"#a1c9cf","#6ba1b1","#176687"),0,S,m,y);for(let vt=0;vt<3;vt++){let ht=m*(.61-vt*.072)-b*C*.57;l.beginPath(),l.moveTo(0,S);for(let xt=0;xt<ht+8;xt+=8){let St=(xt-ht)/y,dt=St*11+E.s*(8e-4+vt*5e-4)+vt*2.8,jt=(.155-.03*vt+.046*Re(dt)+.021*Re(dt*2.75)+.008*es(dt*8)+.004*Re(dt*15))*Nt(-St*1.8,0,1);l.lineTo(xt,S-y*jt)}l.lineTo(ht,S+y*.025),l.lineTo(0,S+y*.036),l.fillStyle=["#9daeb4","#827f87","#926c5b"][vt],l.fill()}I(H(S-.1*y,S+.025*y,"#ffdfb500","#ffe5ba56"),0,S-.1*y,m,.125*y)}function Ft(){if(x)return c.sky(m,y,b,S,C);if(v&&!P)return wt();if(I(H(-y*.07,S+y*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,m,y),st.naturalWidth){let B=mn(m*1.62,y*2.9),ft=B*st.naturalHeight/st.naturalWidth,K=P?.1+.04*Re(E.s*.007):Nt(.08+C*.32,-.46,.46);l.drawImage(st,(m-B)*(.5+K),S-.844*ft,B,ft)}for(let B=0;B<3;B++){l.beginPath(),l.moveTo(0,y);for(let ft=0;ft<m+32;ft+=32){let K=ft/y+C*.83+(P?E.s*.007:E.x*.003);l.lineTo(ft,S+y*(.024*B+.023+.023*Re(K*6+B*5)+.013*Re(K*17+1.3*B)))}l.lineTo(m,y),l.fillStyle=["#da985e","#c18149","#e6a35c"][B],l.fill()}I(H(S-.13*y,S+.1*y,"#ffcc8c00","#ffd19a38","#ffc67500"),0,S-.13*y,m,.23*y)}function ut(B,ft,K){if(P)return[m*.51+(K-E.s)*R,N+(E.y-ft)*R,R];let vt=K-T;if(vt<=.28)return null;let ht=b/vt;return[m*.5+(B-A)*ht-b*C,S+(w-ft)*ht,ht]}function L(B){return!E||B.s<E.s-2||B.s>E.s+240?null:ut(B.x,B.y+2.91,B.s)?.slice(0,2)||null}function ct(B){let ft=fe(B),K=Ze(B);for(let vt of v?[-1]:[-1,1]){let ht=ft+vt*K,[xt,St,dt]=ut(ht,Ct(ht,B),B);xt<-dt||xt>m+dt||(I(ne,xt-.072*dt,St-1.8*dt,.144*dt,1.8*dt),I(Kn,xt-.085*dt,St-1.56*dt,.17*dt,.38*dt),I(As,xt-.085*dt,St-1.84*dt,.17*dt,.31*dt),B%48===0&&(I(ne,xt-.04*dt,St-4.9*dt,.08*dt,3.46*dt),O(As,xt,St-4.9*dt,xt+vt*dt,St-4.75*dt,xt+vt*dt,St-2.5*dt,xt,St-2.72*dt),O(Kn,xt,St-4.26*dt,xt+vt*dt,St-4.11*dt,xt+vt*dt,St-3.46*dt,xt,St-3.61*dt)))}}function bt(B){let ft=fe(B),K=Ze(B)+1,[vt,ht,xt]=ut(ft,Ct(ft,B),B);l.save(),l.translate(vt,ht),l.scale(xt,xt),I(ne,-K-.48,-9.8,K*2+.96,2.19),I(As,-K-.48,-7.76,K*2+.96,.18);for(let St of[-1,1]){I(ne,St*K-.48,-9.8,.96,11);for(let dt=0;dt<5;dt++)I(As,St*K-.48,-7+dt*1.54,.96,.66);for(let dt=0;dt<7;dt++)for(let jt=0;jt<4;jt++)(dt+jt)%2&&I(Kn,St*(K-.5*dt)-.25,-9.8+jt*.51,.51,.51)}V(B===46?"DUST  RIOT":B===bn?"FINISH":B/1e3+" KM",0,-8.12,1.71,Kn),l.restore()}let It=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],yt=!1;function Ut(B){let ft=fe(B),K=Ze(B),vt=[],ht=v?yo(B,d):-1/0,xt=dt=>ut(dt,mn(ht,Ct(dt,B)),B),St=Ts(E.x-ft);for(let dt of It){let jt=Ts(dt)<=16?dt*K/16:dt+Math.sign(dt)*(K-16),Gt=ft+(Ts(dt)===450?Math.sign(dt)*mn(450,St+460):jt);vt.push(xt(Gt))}if(yt){let dt=vt[22],jt=vt[0],Gt=[];for(let Et of[-1,1]){let D=[vt[11+Et*5]];for(let $=14;$<=246;$+=8){let Y=ft+Et*$;D.push(xt(Y))}D.push(Et<0?jt:dt),Gt.push(D)}vt.bands=Gt}return vt}function Dt(B,ft,K,vt,ht,xt){let[St,dt,jt]=B[K],[Gt,Et,D]=ft[K];O(xt,St+jt*vt,dt,St+jt*(vt+ht),dt,Gt+D*(vt+ht),Et+.65,Gt+D*vt,Et+.65)}function Pt(B,ft,K,vt){let ht=Pi(B),xt=fe(B),St=Ct(xt,B+1)-Ct(xt,B),dt=Nt((B-E.s)/270,0,.79);for(let Gt of ft.bands?[-1,0,1]:[-1]){let Et=Gt<0?ft:ft.bands[Gt],D=Gt<0?K:K.bands[Gt];for(let $=Gt<0&&ft.bands?6:0;$<(Gt<0&&ft.bands?16:Et.length-1);$++){let[Y,Z]=Et[$],[j,gt]=Et[$+1],[Tt,Ot]=D[$],[kt,Yt]=D[$+1];if(mn(Y,j,Tt,kt)<0||Vn(Y,j,Tt,kt)>m||Vn(Z,gt,Ot,Yt)>y)continue;let te=Gt<0&&$>=6&&$<16,Zt=j===Y?0:(gt-Z)/(j-Y),ae=Nt(St*-.54+Zt*.31+(te?-.135:.003)+.032*Re($*.83+B*.034)+.03*jn(B),-.3,.17),pe="rgb("+hn(236+ae*121+ht*3)+","+hn(166+ae*144+ht*51+dt*24)+","+hn(93+ae*106+ht*84+dt*40)+")";if(x){let _e=ae*87+ht*15+dt*30;pe="rgb("+hn(56+_e)+","+hn(74+_e)+","+hn(99+_e)+")"}else if(v){let _e=Nt(($-6)/5,0,1),Ae=ae*70+dt*15;pe="rgb("+hn(242-57*_e+Ae)+","+hn(203-35*_e+Ae)+","+hn(148+3*_e+Ae)+")"}O(pe,Y-.75,Z-.35,j+.75,gt-.35,kt+.75,Yt+1,Tt-.75,Ot+1)}}if(k&&B-E.s<28&&ft[11][1]<y&&K[11][1]>0){let Gt=(ft[11][2]+K[11][2])*.5,Et=mn(.2,K[11][1]-ft[11][1]);l.save(),l.beginPath();for(let[j,gt]of ft)l.lineTo(j,gt);for(let j=K.length-1;j>=0;j--)l.lineTo(K[j][0],K[j][1]);l.clip(),mt>.72&&(l.globalCompositeOperation="overlay"),l.globalAlpha=.52*(1-Nt((B-E.s)/28,0,1));let D=m*.5-b*C-A%7*Gt,$=K[11][1]+B%7*Et,Y=Gt*7/512,Z=Et*7/512;l.translate(D,$),l.scale(Y,Z),I(mt>.72?k:lt,-D/Y,-$/Z,m/Y,y/Z),l.restore()}if(B-E.s<95){x&&(l.globalAlpha=.44);for(let Gt of[8,11,14])for(let Et of[-1,1]){let D=1.02*Et+Re(B*.023+Gt*.61)*.54;Dt(ft,K,Gt,D,.42,"#64371f37"),Dt(ft,K,Gt,D+.42,.081,"#ffe4a33f")}for(let Gt=0;Gt<(B-E.s<25?18:2);Gt++){let Et=7+hn(jn(B*3+Gt)*9),[D,$,Y]=ft[Et],Z=jn(B+11*Gt)*3-.6;I(Gt%2?"#793c2833":"#ffe1a659",D+Z*Y,$,.11*Y+.1,.022*Y+.35)}}v&&h.band(B,vt);let jt=Nt((280-B+E.s)/92,0,1);if(l.globalAlpha=jt*(x?.57:1),B%5===0){let Gt=!v&&jn(B+3)>.5?1:-1,Et=xt+Gt*(Ze(B)+1+jn(B+2)*18),[D,$,Y]=ut(Et,Ct(Et,B),B),Z=Y*(.22+jn(B)*1.25);D>-Z&&D<m+Z&&(G("#9f542a8c",D-Z*.5,$,Z*1.29,Z*.18),O("#794736",D-Z,$,D-.5*Z,$-Z*.71,D+Z*.4,$-Z*.82,D+Z,$-.11*Z,D+.47*Z,$+Z*.09),O("#c77d4f",D-.5*Z,$-Z*.71,D+.41*Z,$-Z*.83,D+Z,$-.1*Z,D-.03*Z,$-.29*Z))}B%16===0&&ct(B),(B===46||B>0&&B<=bn&&B%1e3===0)&&bt(B),l.globalAlpha=1}let Qt=[],re=[],z=0;function U(B){for(let ft of B.list){let K=Qt[ft.i]??={};ft.round>0&&K.round!==ft.round&&(K.fired=B.t),K.round=ft.round,K.age=ft.round&&!ft.reboot&&!ft.out?mn(0,B.t-K.fired):1/0}}function it(B,ft,K,vt){if(!t||ft<8)return;let ht=Ar(B.model),xt=ht==="rocket",St=ht==="twin",dt=Qt[B.i].age,jt=Ga(B),Gt=B.ammo?jt===3?"#ffe955":jt===2?"#ff9222":"#a2edff":As,Et=!xt&&dt<.068?ut(B.x+B.dx,B.y+1.91+B.dy,B.s+B.beam):null;for(let D of St&&!P?[-1,1]:[0]){let $=!D||D===(B.round%2?1:-1),Y=$?mn(0,1-dt/.103):0,Z=P?1.04:K*.76+D*.99,j=P?[-1.68,-1.56,-1.47,-1.48][n]:vt+(St?.1:0);if(l.save(),l.translate(Z,j),P){if(F(ne,.09,-.19,.32,.03,-.06,.49,.22),F(Ge,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Y*.12,0),xt){I(ne,-.21,-.227,1.4,.455),I(H(-.21,.2,Ge,fn,ne),-.18,-.21,1.42,.42);for(let gt of[-.19,.16,.83,1.16])I(ne,gt,-.25,.11,.5);for(let gt=0;gt<3;gt++)F("#ff9c22",.05,.39+gt*.14,.081,.5+gt*.14,-.081);I(Ge,1.2,-.24,.09,.48)}else{let gt=St?.12:.19;I(ne,-.22,-gt,.71,gt*2),I(Ge,-.19,-gt,.67,.036),I(ne,.46,-gt*.42,.94,gt*.84),I(Ge,.59,-gt*.36,.8,.025);for(let Tt=0;Tt<5;Tt++)I(fn,.52+.086*Tt,-gt*.65,.05,gt*1.3);I(fn,1.29,-gt*.6,.19,gt*1.2);for(let Tt=0;Tt<4;Tt++)I("#c7934e",-.15+Tt*.069,-gt*.6,.042,gt)}I(Gt,.19,-.054,.057,.07),l.translate(xt?1.31:1.49,0)}else{let gt=St?-.57*D:0;for(let Tt of[-1,1])F(ne,.074,Tt*.063,0,gt+Tt*.086,.68),F(Ge,.021,Tt*.063,0,gt+Tt*.086,.68);if(l.translate(0,Y*.082),xt){I(ne,-.32,-.28,.64,.42),G(ne,0,-.31,.24,.2),G(Ge,0,-.31,.203,.17),G(ne,0,-.31,.165,.136),G(fn,0,-.11,.35,.31),G(Ge,0,-.11,.29,.265),G(ne,0,-.11,.26,.233),G("#452621",0,-.11,.21,.179);for(let Tt=0;Tt<8;Tt++)G("#f6bd60",es(Tt*cr/4)*.309,-.11+Re(Tt*cr/4)*.273,.02);I(Gt,-.1,.071,.2,.039)}else{let Tt=St?.124:.22;if(I(ne,-.084,-.38,.168,.39),I(fn,-.11,-.43,.22,.118),I(Ge,-.108,-.43,.216,.025),I(ne,-Tt,-.24,2*Tt,.41),I(fn,-Tt+.02,-.215,2*Tt-.04,.33),I(Ge,-Tt+.03,-.195,2*Tt-.06,.03),I(Gt,-Tt*.54,-.098,Tt*1.08,.046),!St)for(let Ot=0;Ot<4;Ot++)I("#ddb45d",Tt+.01,-.15+Ot*.065,.101,.046)}l.translate(0,xt?-.51:-.435)}if($&&dt<.068){if(Et){let Tt=l.getTransform(),Ot=a.width/m;l.save(),l.setTransform(Ot,0,0,Ot,0,0),F("#ff7829c2",St?3:5,Tt.e/Ot,Tt.f/Ot,Et[0],Et[1]),F("#fff9be",St?1:2,Tt.e/Ot,Tt.f/Ot,Et[0],Et[1]),l.restore()}let gt=(xt?.44:St?.19:.28)*(.66+Y*.42);G("#ff862886",0,0,gt*1.32),G("#ffe05a",0,0,gt*.75),G(Kn,0,0,gt*.46)}if(!xt&&$&&dt<.28){let gt=dt,Tt=D||1;l.translate(Tt*(.22+3*gt)*(P?-1:1),.4-3*gt+9*gt*gt),l.rotate(gt*29),I("#f1b954",-.069,-.027,.138,.054),I(Kn,-.06,-.021,.1,.012)}l.restore()}}function q(B,ft){let K=Gt=>ut(B.rx+(B.ex-B.rx)*Gt,B.ry+(B.ey-B.ry)*Gt,B.rs+(B.es-B.rs)*Gt),vt=K(ft),ht=K(mn(0,ft-.07));if(!vt||!ht)return;let[xt,St,dt]=vt;if(xt<-3*dt||xt>m+3*dt||St<-3*dt||St>y+3*dt)return;l.save();for(let Gt=10;Gt>0;Gt--){if(ft<Gt*.025)continue;let Et=K(ft-Gt*.025);if(!Et||Et[2]>y*.32)continue;let D=Et[2]*(.21+Gt*.065);l.globalAlpha=(11-Gt)*.066,l.drawImage(Q,Et[0]-D,Et[1]-D,2*D,2*D)}l.globalAlpha=1,F("#ff622baf",mn(2,dt*.18),ht[0],ht[1],xt,St),F("#fff496",mn(1,dt*.077),ht[0],ht[1],xt,St),l.translate(xt,St),l.rotate(Math.atan2(St-ht[1],xt-ht[0]));let jt=mn(dt,10);l.scale(jt,jt),O(ne,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),I(Ge,-.21,-.08,.33,.057),G("#ff782195",-.2,0,.25),G(Kn,-.2,0,.105),l.restore()}function ot(B,ft){for(;z<B.spent.length;){let K=Gn[B.spent[z++]];re.push({x:K.x,s:K.s,y:Ct(K.x,K.s),t:0})}for(let K of B.list){let vt=Qt[K.i]??={};if(K.round&&K.rocketT>=0&&K.exploded!==K.round){let ht=(B.t-K.rocketT)/.32;ht>=0&&ht<=1&&q(K,ht)}if(K.exploded&&K.exploded!==vt.exploded&&re.push({x:K.ex,y:K.ey,s:K.es,t:0}),vt.exploded=K.exploded,K.wreck&&vt.wreck!==K.wreck&&re.push({x:K.x,s:K.s,y:K.y,t:0,driver:!0}),K.det&&vt.det!==K.det&&re.push({x:K.tx,s:K.ts,y:K.ty,t:0}),K.use&&vt.use!==K.use&&K.used!==1&&re.push({x:K.ox,s:K.os,y:K.oy,t:0,kind:K.used}),K.used===1&&B.t-K.useT<.8){let ht=Nt((B.t-K.useT)/.8,0,1),xt=ut(K.ox+ht*(K.tx-K.ox),K.oy+ht*(K.ty-K.oy)+20*ht*(1-ht),K.os+ht*(K.ts-K.os));xt&&(G(ne,xt[0],xt[1],xt[2]*.24),G("#ff7821",xt[0],xt[1],xt[2]*.17))}vt.wreck=K.wreck,vt.det=K.det,vt.use=K.use}for(let K=re.length-1;K>=0;K--){let vt=re[K],ht=vt.t+=ft,xt=vt.kind===3?4:vt.kind===2?.65:2.2;if(ht>xt){re.splice(K,1);continue}let St=ut(vt.x,vt.y,vt.s);if(!St)continue;let[dt,jt,Gt]=St;if(!(dt<-6*Gt||dt>m+6*Gt||Gt>y*.5)){if(l.save(),l.translate(dt,jt),l.scale(Gt,Gt),l.globalAlpha=Nt((xt-ht)*1.7,0,1),vt.kind===2)l.beginPath(),l.ellipse(0,0,22*ht,4*ht,0,0,cr*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let Et=0;Et<16;Et++){let D=(1+jn(23*Et))*Vn(1,.2+4*ht),$=es(Et*2.4)*D*1.2,Y=-D*(1+.6*Re(Et))-ht*2,Z=l.createRadialGradient($,Y,0,$,Y,D*1.8);!vt.kind&&ht<.5+.18*jn(Et)?(Z.addColorStop(0,"#fffadc"),Z.addColorStop(.38,"#ffb911"),Z.addColorStop(.72,"#fc4300bd")):(Z.addColorStop(0,"#26242bd9"),Z.addColorStop(.51,"#504b49b3")),Z.addColorStop(1,"#52453700"),G(Z,$,Y,D*1.8)}if(vt.driver){l.translate(6*ht,-1.3-mn(0,ht*(10-6*ht))),l.rotate(ht*6),F(ne,.36,0,-.3,0,.37),G(Ge,0,-.57,.22);for(let Et of[-1,1])F(ne,.145,0,-.21,Et*.52,-.36,Et*.73,.06),F(fn,.18,0,.27,Et*.32,.61,Et*.46,1.02)}}l.restore()}}}let et=[[-.66,-1.045],[0,-.962],[.66,-1.045]],_t=[[0,-1.77],...et.map(([B,ft])=>[B+.42,ft-.101])],pt=B=>B<=0?0:B>=1?1:B*B*(3-2*B),At;function nt(){let B=document.createElement("canvas");B.width=B.height=80;let ft=B.getContext("2d");for(let K=0;K<23;K++){let vt=19+jn(K+631)*42,ht=19+jn(K+622)*42,xt=9+jn(K+618)*10,St=ft.createRadialGradient(vt,ht,0,vt,ht,xt);St.addColorStop(0,ht<35?"#534e47ae":"#151418d4"),St.addColorStop(.58,"#27242675"),St.addColorStop(1,"#211d1f00"),ft.fillStyle=St,ft.fillRect(vt-xt,ht-xt,xt*2,xt*2)}return B}function at(B){let ft=B>1?.065:0,K=H(-.14,.145,...B>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);O(K,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-ft,-.16,.126,-.237,.126,-.29,.067),F("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let vt=-1;vt<=1;vt++){let ht=.066*vt;F(ne,.043,-.159,ht-.014,.141,ht-.014),F(Ge,.011,-.135,ht+.01,.153,ht+.01)}for(let vt of[-1,1]){I(B>1?"#71351a":"#0a3583",.206*vt-.024,-.101,.048,.202);for(let ht of[-.075,.075])G(Kn,.206*vt,ht,.015)}B&&(G("#20141180",-.127,.007,.074,.063),F("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),F(Kn,.012,-.2,-.13,-.098,-.03,-.138,.025))}let Mt=[[.72,.81,-.25],[.65,.76,-.49],[.78,.84,-.53],[[.72,.76,-.65],[.84,.88,-.11],[1,1,0],[.81,.84,-.22],[.84,.88,-.11]]],qt=[.72,.76,-.145],Wt=(B,ft)=>B.services?.[ft.i]??(ft===E?B.service:null),Bt=[];function Kt(B){for(let ft of B.list){let K=Wt(B,ft);if(!K||ft.out||ft.reboot){Bt[ft.i]=null;continue}let vt=Bt[ft.i];(!vt||vt.job!==K)&&(vt=Bt[ft.i]={job:K,panels:K.damage.map(ht=>({previous:ht,lost:-10,fixed:-10}))});for(let ht=0;ht<3;ht++){let xt=vt.panels[ht],St=K.damage[ht];St>=24&&xt.previous<24&&(xt.lost=K.clock),St<xt.previous&&(xt.fixed=K.clock),xt.previous=St}}}function rt(B,ft,K){let{clock:vt,damage:ht}=B,[xt,St,dt]=P?qt:n===3?Mt[3][ft.model]:Mt[n],jt=ft!==E&&K*xt<17;l.save(),l.translate(0,dt),l.scale(xt,St);for(let Gt=0;Gt<3;Gt++){let[Et,D]=et[Gt],$=ht[Gt],Y=Bt[ft.i].panels[Gt],Z=Gt===0?-1:1,j=$>=24?4:$>=16?3:$>=8?2:$?1:0,gt=vt-Y.fixed,Tt=vt-Y.lost;l.save(),l.translate(Et,D),l.lineJoin="round";let Ot=B.active&&B.panel===Gt;if(I("#07101b",-.311,-.153,.622,.306),Ot||gt<.29){let kt=gt<.29?"#78ffbf":"#ffbd40";for(let Yt of[-1,1])F(kt,.034,Yt*.2,-.16,Yt*.315,-.16,Yt*.315,.16,Yt*.2,.16)}if(jt){if(j<4&&I(j>1?fn:Ge,-.27,j===3?-.26:-.11,.54,.22),j>=2){At??=nt();let kt=(vt+5+Gt*.31+ft.i*.17)%1;l.globalAlpha=.3+.16*(j-2),l.drawImage(At,-.5+Z*kt*.3,-.85-kt*.64,1,1)}l.restore();continue}if(j>=2){for(let kt=-2;kt<=2;kt++)I(fn,.084*kt-.024,-.126,.048,.248);F("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),F("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),G("#ff5c1488",0,0,.126+.03*Re(vt*19),.084)}if(j<4){l.save();let kt=j===3;l.translate(0,(kt?-.144:j===2?-.042:0)-.09*mn(0,1-gt/.18)**2),l.rotate(Z*(kt?.46+.082*Re(vt*27):j===2?.108:0)),at(j),l.restore()}if(j>=2){At??=nt();let kt=.64+Vn(1,ft.v/67)*.52;for(let Yt=0;Yt<9;Yt++){let te=(vt*kt+8+Yt/9+Gt*.31+ft.i*.17)%1,Zt=.32+te*(.67+.21*j),ae=(P?-.81-Vn(2,ft.v*.037):Gt===1?-.33:Z*.5)*te;l.save(),l.globalAlpha=(.176*(j-1)+.08)*(1-te)**1.12,l.translate(Z*.196+ae+te*.13*Re(Yt*32+vt*6),-.055-te*(.91+j*.32)),l.rotate(Yt*5.1+te*.8),l.drawImage(At,-Zt/2,-Zt/2,Zt,Zt),l.restore()}}if(Tt>=0&&Tt<.84){l.save(),l.globalAlpha=Vn(1,(.84-Tt)*6),l.translate(Z*Tt*(Gt===1?1.75:2.7),Tt*(6.3*Tt-3.8)),l.rotate(Tt*12*Z);let kt=1+Tt*1.6;l.scale(kt,kt*es(Tt*16)),at(3),l.restore();for(let Yt=0;Yt<4;Yt++){let te=Tt*(Yt+1)*1.65;G(Ge,Z*te*.8,Tt*Tt*7-te,.028)}}l.restore()}B.active&&!ft.done&&Vt(B),l.restore()}function Vt({elapsed:B,travel:ft,panel:K,hit:vt,from:ht}){let[xt,St]=_t[ht+1],[dt,jt]=_t[K+1],Gt=pt(ft),Et=dt-xt,D=jt-St,$=ht===-1?5:3,Y=ft*$,Z=Re(Y*2*cr)*.024,j="#144dcc",gt="#eff7ff";l.save(),l.translate(xt+Et*Gt,St+D*Gt),l.scale(.85,1),l.lineJoin=l.lineCap="round",G("#07102488",0,0,.44,.105);for(let Zt of[-1,1])for(let ae of[-1,1]){let pe=Zt*ae>0?.5:0,_e=hn(Y-pe),Ae=(Y-pe-_e)/.43,Ne=_e<=0?0:_e===$?1:pt((_e+pe-.29)/$),ce=_e<0?0:_e>=$-1?1:pt((_e+pe+.71)/$),Qe=Ne+(ce-Ne)*pt(Ae)-Gt,Ue=_e>=0&&_e<$&&Ae<1?.085*Re(cr*Ae)**2:0,Pn=Vn(ae*(.36+.061*Zt)+Qe*Et,(1.31-xt-Et*Gt)/.85),Xi=.096*Zt+Qe*D-Ue,Tn=ae*.386+Qe*Et*.4,qi=-.21+Zt*.069-Ue*.55+vt*.029,sn=[Z,-.136,Tn,qi,Pn,Xi];F(ne,.085,...sn),F(Zt<0?fn:Ge,.044,...sn),F(Zt<0?Ge:gt,.042,Tn,qi,Tn*.5+Pn*.5,(qi+Xi)*.5),G(fn,Tn,qi,.052),G(gt,Tn,qi,.027),G(ne,Pn,Xi,.068,.033),G(Ge,Pn,Xi-.018,.053,.02)}let Tt=.048*vt+.008*Re(B*12),Ot=.268+.042*Re(B*16),kt=B%1.4;F(ne,.022,.117,-.2,Ot,-.63+Tt);let Yt=kt<.14||kt>.24&&kt<.35;Yt&&G("#ff520063",Ot,-.63+Tt,.094),G(Yt?"#ff4d08":"#611d11",Ot,-.63+Tt,.041),Yt&&G("#fff6ad",Ot,-.64+Tt,.022),l.save(),l.translate(Z,Tt),l.rotate(Z*3),I(ne,-.142,-.27,.284,.208),I(j,-.116,-.246,.232,.153),V("42",0,-.112,.142,gt);let te=H(-.467,-.23,gt,"#b9d3ec","#44546b");F(ne,.25,-.114,-.341,.114,-.341),F(te,.21,-.114,-.35,.114,-.35),F(j,.053,-.163,-.433,.163,-.433);for(let Zt of[-1,1]){let ae=Zt*.098,pe=-.323;G(ne,ae,pe,.099),G("#56f1ff",ae,pe,.066),G("#041023",ae,pe,.042),G(gt,ae-.022,pe-.019,.017)}if(l.restore(),F(ne,.077,.13,-.18,.26,-.13,.172,.082),F(gt,.041,.13,-.18,.26,-.13,.172,.082),G(j,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*vt),l.rotate(.97-1.24*vt),F("#663712",.06,.05,0,-.307,0),F("#ecbe7e",.038,.05,0,-.307,0),F("#10121a",.175,-.307,-.05,-.307,.05),F("#363b48",.139,-.307,-.051,-.307,.051),G("#171822",-.307,-.091,.082,.041),G(j,0,0,.065),G(gt,0,-.023,.039,.023),l.restore(),vt>.88){for(let Zt=0;Zt<7;Zt++){let ae=Zt*.94,pe=.11+.11*jn(Zt+hn(B*24));F(Zt%2?Kn:"#ff9c19",.025,-.5,.1,-.5+pe*es(ae),.1+pe*Re(ae))}G("#fff6c0",-.5,.1,.066)}l.restore()}function Ht(B,ft){let[K,vt,ht]=ut(B.x,B.y,B.s),xt=Ag[B.model],St=Ct(B.x,B.s),dt=ut(B.x,St,B.s);if(K<-4*ht||K>m+4*ht||vt<0||vt>y+4*ht)return;l.save(),l.translate(...dt.slice(0,2)),l.scale(ht,ht),l.globalAlpha=Nt(.71-(B.y-St)*.11,.1,.7),G("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(K,vt),l.scale(ht,ht);let jt=Nt(B.roll,-.28,.28),Gt=B.model===2?.21:B.model===1||B.model===3?-.12:0,Et=Nt((B.vx/mn(8,B.v)-C)*.58,-.33,.33),D=.27*B.land*Re(B.land*14)+.025*Re(B.s*1.9)-Vn(.13,B.air*.7);for(let Y of[-1,1]){l.save(),l.translate(Y*1.24,-.53-jt*Y),l.rotate(-jt*.55),I(ne,-.34,-.45,.68,.96),I(fn,-.24,-.47,.49,.95);for(let Z=0;Z<10;Z++){let j=-.46+(B.s*.78+Z*.1)%.98;O("#1a1a1e",-.35,j,0,j+.06,.35,j,.35,j+.064,0,j+.117,-.35,j+.064),F("#5f554a",.012,-.3,j,0,j+.06,.3,j)}I("#c8995d6b",.26,-.41,.035,.82),l.restore(),F(ne,.083,Y*.35,-.45,Y*1.29,-.51-jt*Y,Y*.67,-1.05),F(Ge,.033,Y*.35,-.47,Y*1.29,-.53-jt*Y),F(ne,.118,Y*1.2,-.58-jt*Y,Y*.76,-1.25+D);for(let Z=0;Z<7;Z++){let j=Z/7;F(Z%3?s(B):Ge,.044,Y*(1.14-.44*j),-.58-jt*Y*(1-j)-j*(.65-D),Y*(1.25-.44*j),-.65-jt*Y*(1-j)-j*(.65-D))}}if(l.translate(0,D),l.rotate(-jt),n&&r){it(B,ht,Et,n===1?-2.49:n===2?-2.02:B.model===0?-2.67:-2.31),o(B,!1),ft&&rt(ft,B,ht);for(let Y of[-1,1]){let Z=Y*(n===1?.46:n===2?.164:.68);if(B.boost&&(O("#51e9ff",Z-.09,-.81,Z,.04+Re(B.s)*.08,Z+.09,-.81),O(Kn,Z-.05,-.81,Z,-.32,Z+.05,-.81)),B.ram>1.34&&B.dir===Y){let j=Y*(1+2.6*Re((1.8-B.ram)*6.82));I(fn,0,-.89,j,.16),I(xt,j-.19,-1.1,.38,.62)}}l.restore();return}let $=-1.88-Gt;it(B,ht,Et,$-.07),I(ne,-.88,-1.17,1.76,.74),O(xt,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),O("#112934",-.83,-1.27,Et-.69,$,Et+.69,$,.83,-1.27),O("#275063",Et-.67,$,Et+.4,$,-.78,-1.28);for(let Y of[-1,1])if(F(ne,.1,.86*Y,-1.13,Et+Y*.68,$),F(ne,.065,-.66*Y,-1.25,Et+Y*.62,$),F(Ge,.019,.89*Y,-1.21,Et+.71*Y,$),I(ne,Y*.83-.2,-1.15,.4,.22),I("#ff2312",Y*.83-.16,-1.11,.32,.105),I("#ffc477",Y*.83-.14,-1.1,.25,.026),G(Ge,Y*.6,-.71,.133),G(ne,Y*.6,-.71,.097),B.boost&&(O("#51e9ff",Y*.69,-.7,Y*.6,-.12+Re(B.s)*.08,Y*.49,-.7),O(Kn,Y*.65,-.7,Y*.6,-.32,Y*.55,-.7)),B.ram>1.34&&B.dir===Y){let Z=Y*(1+2.6*Re((1.8-B.ram)*6.82));I(fn,0,-.89,Z,.16),I(xt,Z-.19,-1.1,.38,.62)}I(ne,-.54,-1.23,1.08,.39);for(let Y=-4;Y<=4;Y++)I(Ge,Y*.107-.014,-1.17,.029,.27);if(I(fn,-.84,-.61,1.68,.102),I(Ge,-.84,-.62,1.68,.028),I(ne,Et-.82,$-.12,1.64,.17),I(xt,Et-.8,$-.099,1.6,.084),[1,3,4].includes(B.model)){for(let Y of[-1,1])I(Y===1?fn:ne,Y*.72,-1.64,.084,.33);I(ne,-1.18,-1.76,2.36,.17),I(xt,-1.16,-1.75,2.32,.064)}I("#142535",-.28,-1.62,.56,.34),V(Eg[B.model],0,-1.33,.33,Kn),F(Ge,.018,-.86,-1.37,-.22,-1.37),F("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Y of[-1,1]){F(ne,.032,Y*.49,-.48,Y*.79,-.78,Y*1.11,-.78),F(Ge,.025,Y*.53,-.48,Y*.83,-.78),I("#e13a09",Y*.84-.15,-1.04,.29,.032),I(fn,Et+Y*.72-.06,$-.17,.12,.088);for(let Z=0;Z<4;Z++)G(Ge,Y*(.31+.08*Z),-.53,.017)}if(F(ne,.022,.82,-1.29,.97,-2.72),O(As,.97,-2.72,1.51+Re(B.s*.54)*.07,-2.49,.94,-2.38),B.model===0||B.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let Y=H(-.5,.46,"#4f4842","#18181c","#352f2b");G(Y,0,0,.49);for(let Z=0;Z<24;Z++)l.rotate(cr/12),I(Z%2?"#242429":"#393736",-.047,-.507,.093,.075);G(fn,0,0,.31),G(ne,0,0,.253);for(let Z=0;Z<8;Z++)l.rotate(cr/4),F(Ge,.023,0,0,0,.227);G("#676157",0,0,.112),G(ne,0,0,.059);for(let Z of[-1,1])F("#a0804e",.04,-.42,Z*.41,.42,-Z*.41);l.restore()}B.hit>.29&&(l.globalAlpha=.3,I("#ff5d0a",-.91,-1.26,1.82,.61)),ft&&(l.globalAlpha=1,rt(ft,B,ht)),l.restore()}function $t(B,ft){let[K,vt,ht]=ut(B.x,B.y,B.s),xt=Ag[B.model];l.save(),l.translate(K,vt),l.scale(ht,ht),l.rotate(-B.pitch);let St=.42*B.land*Re(B.land*14);for(let dt of[-1,1]){let jt=1.45*dt;F(ne,.12,jt,-.58,dt*.62,-1.29+St);for(let Gt=0;Gt<7;Gt++)F(Gt%3?s(B):Ge,.06,jt-dt*(Gt*.11),-.66-Gt*(.1-St/7),jt-dt*(Gt*.11+.11),-.51-Gt*(.1-St/7))}l.save(),l.translate(0,St),n&&r?o(B,!0):(O(ne,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),O("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),F(ne,.07,-.59,-1.96,.24,-1.34),O(xt,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),O(ne,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),F(Ge,.06,-.91,-.69,.83,-.69),I(xt,-.86,-2.09,1.38,.092),I(Kn,1.93,-1.2,.209,.122),I(As,-1.91,-1.28,.14,.12),F(ne,.026,-1.41,-1.14,-1.55,-2.93),O(As,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),V(Eg[B.model],-.21,-.94,.41,Kn)),x&&c.profileGlow(),it(B,ht,0,0),ft&&!B.out&&!B.reboot&&rt(ft,B,ht),l.restore();for(let dt of[-1,1]){l.save(),l.translate(dt*1.45,-.56+Vn(.1,B.air)),l.rotate(B.s*1.7),G(ne,0,0,.58),G(fn,0,0,.47),G(ne,0,0,.41),G(xt,0,0,.32),G(ne,0,0,.27);for(let jt=0;jt<18;jt++)l.rotate(cr/9),I("#363338",-.079,-.61,.164,.08),jt%2===0&&F(Ge,.028,0,0,0,.26);G(xt,0,0,.088),l.restore()}l.restore()}let zt=[],Lt=[];function se(B,ft){let K=B.land>.19&&B.land>(Lt[B.i]||0)+.035;if(Lt[B.i]=B.land,!ft||B.v<2||B.air>.06)return;let vt=Ts(B.s-E.s)<16,ht=(1-Pi(B.s)*.52)*(.23+B.v/43+Ts(B.steer)*.6),xt=K?vt?95:13:hn(Hi()+ft*(vt?122:25)*ht);for(let St=0;St<xt;St++){let dt=Hi()>.5?1:-1,jt=vt&&Hi()<.69,Gt=(K?8.8:4.2*ht)*Hi(),Et=B.x+dt*1.23,D=B.s-1.38+Hi()*.39;v&&Et-fe(D)>pi(D,d)||zt.push({x:Et,s:D,y:Ct(Et,D)+.15,vx:B.vx*.37+dt*(1+Gt),vy:Gt*(jt?1:.38),vs:P?B.v*(K?.54:.34)-Hi()*5:-Hi()*3,t:0,r:jt?.014+Hi()*.045:.72+Hi()*.66,grit:jt})}}function de(B){let ft=[];for(let K of zt){if(K.t+=B,K.t>1.24||K.s<E.s-36||K.grit&&K.y<Ct(K.x,K.s))continue;K.x+=K.vx*B,K.y+=K.vy*B,K.s+=K.vs*B,K.vy-=B*(K.grit?9.81:1.25);let vt=ut(K.x,K.y,K.s);if(!vt||K.s>E.s+164)continue;ft.push(K);let[ht,xt,St]=vt,dt=St*(K.r+(K.grit?0:K.t*2.51));xt-dt>y||ht+dt<0||ht-dt>m||(K.grit?(l.globalAlpha=.8*(1-K.t/1.24),G("#8a441e",ht,xt,Vn(2.2,dt*.47),Vn(1.5,dt*.3))):(l.globalAlpha=(1-K.t/1.24)**2*(P?.57:.42),l.drawImage(Q,ht-dt,xt-dt,2*dt,2*dt)))}zt=ft,l.globalAlpha=1}function qe(B,ft,K){let vt=mn(0,B.y-Ct(B.x,B.s));R=Vn(m/10.6,y/(7.25+.8*vt)),N=y*(.68-.36*Nt(vt/8,0,1)),S=y*.49-vt*R*.29,Ft();let ht=m/R;if(x){let xt=[];c.add(xt,B.s-ht,B.s+ht);for(let St of xt)c.drum(St,d,0,m,y)}for(let xt=hn(B.s-ht);xt<=B.s+ht;xt++){let St=ut(B.x,Ct(B.x,xt),xt),dt=ut(B.x,Ct(B.x,xt+1),xt+1),jt=(St[1]-dt[1])/R,Gt=Nt(jt*1.9,-.75,.75);O(x?"#344965":"rgb("+hn(232+22*Gt)+","+hn(156+38*Gt)+","+hn(75+31*Gt)+")",St[0]-.6,St[1],dt[0]+.6,dt[1],dt[0]+.6,y,St[0]-.6,y),F(x?"#64819f":"#ffdb8d",2,St[0],St[1],dt[0],dt[1]);for(let Et=1;Et<16;Et++){let D=jn(xt+Et*2.16);I(Et%2?"#893d272c":"#ffcd7888",St[0]+D*R,St[1]+(dt[1]-St[1])*D+jn(xt*Et*.06)*y*.44,R*.062,1.6)}}if(k){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let xt=R*8/512,St=B.s%8*R;l.translate(-St,N),l.scale(xt,xt*.43),I(k,St/xt,0,m/xt,(y-N)/(xt*.43)),l.restore()}K&&_(K,m,y),M&&p(B,n,M,!0),G("#59311d6e",m*.51,N+vt*R,R*2.4,R*.092),$t(B,ft)}function He(B){let ft=ut(B.x,Ct(B.x,B.s),B.s);if(!ft)return;let[K,vt,ht]=ft;if(K<-ht*3||K>m+ht*3||vt<-ht*4)return;let xt={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[B.kind],St=Nt((B.s-E.s)*.014,1,2.5);if(l.save(),l.translate(K,vt),l.scale(ht,ht),G("#491c1088",0,.04,1.45,.22),xt){I(xt+"33",-.49,-6,.98,5),I(ne,-.8,-1.35,1.6,1.35);for(let dt of[-1,1])I(fn,dt*.66-.07,-1.33,.14,1.28),I(xt,dt*.49-.035,-1.27,.07,1.16);I(xt,-.81,-1.3,1.62,.14),G(ne,0,-2.4*St,.75*St),G(xt,0,-2.4*St,.68*St),V({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[B.kind],0,-2.09*St,.87*St,ne)}else{if(B.kind==="tires")for(let dt=0;dt<3;dt++)I(dt===1?"#38373a":ne,-.85,-.36*(dt+1),1.7,.33),G(fn,0,-.36*(dt+1),.85,.079);else if(B.kind==="barrel"){I("#a44129",-.56,-1.24,1.12,1.24),G(fn,0,-1.24,.56,.1);for(let dt of[.3,.93])I(Ge,-.58,-dt,1.16,.09)}else{I("#42342f",-1,-.94,2,.94),I(fn,-.66,-1.22,1,.42);for(let dt=-3;dt<=3;dt++)I(Ge,dt*.19,-.87,.06,.74)}O("#ffc756",0,-2.83*St,.73*St,-1.53*St,-.73*St,-1.53*St),V("!",0,-1.71*St,.91*St,ne)}l.restore()}function Wi(B){for(let ft of[-1,1]){let K=fe(B.s)+ft*Ze(B.s),vt=ut(K,Ct(K,B.s),B.s);if(!vt)continue;let[ht,xt,St]=vt;I(ne,ht-.12*St,xt-4*St,.24*St,4*St),I("#ffbb26",ht-.65*St,xt-4*St,1.3*St,2.3*St);for(let dt of[3.8,3])F(ne,St*.24,ht-.54*St,xt-(dt-.52)*St,ht,xt-dt*St),F(ne,St*.24,ht,xt-dt*St,ht+.54*St,xt-(dt-.52)*St)}}function Ai(B,ft){if(B.t<ft.at||B.t-ft.at>4.35||ft.s<E.s-10||ft.s>E.s+160)return;let K=pa(B,ft),vt=K.age-1.35,ht=ut(K.tx,K.ty,-K.tz);if(ht){let[Et,D,$]=ht,Y=2.6*$;if(Et+Y>=0&&Et-Y<=m&&D<y+2*$&&D>=0){if(l.save(),l.translate(Et,D),vt<0){let Z=mn(3,.25*Y);G("#ff2d144d",0,0,Y,Z),l.lineWidth=mn(2,.07*$),l.strokeStyle="#ff3d15",l.stroke(),G("#ffe15d22",0,0,Y*(1-K.u),Z*(1-K.u)),l.strokeStyle="#ffed96",l.stroke();let j=mn($,10)*(1+.12*Re(B.t*22));O("#fd3917",0,-2.6*j,-j,-.8*j,j,-.8*j),V("!",0,-1.02*j,1.3*j,Kn)}else{let Z=Nt((3-vt)*2,0,1);l.globalAlpha=Z,G("#e92e0e93",0,0,Y,.24*Y),G("#ffb30e9b",0,0,.8*Y,.19*Y);let j=l.createRadialGradient(0,-.2*Y,0,0,-.2*Y,1.35*Y);j.addColorStop(0,"#ffdc47ed"),j.addColorStop(.54,"#ff590698"),j.addColorStop(1,"#ff440000"),I(j,-1.35*Y,-1.55*Y,2.7*Y,2.7*Y);for(let gt=0;gt<22;gt++){let Tt=B.t*(1.39+jn(gt))+gt*.33,Ot=Tt-hn(Tt),kt=(gt/21-.5)*1.78*Y,Yt=.12*Y*Re(gt*8.91),te=Y*(1-Ot)*(.21+.07*jn(gt)),Zt=(.24+.68*Re(Ot*cr)+mn(0,.31-vt))*Y,ae=Re(gt*6.7+B.t*14)*.16*Y,pe=(_e,Ae,Ne)=>{l.beginPath(),l.moveTo(kt-Ae,Yt),l.quadraticCurveTo(kt-1.1*Ae,Yt-.44*Ne,kt+ae,Yt-Ne),l.quadraticCurveTo(kt-.2*ae+1.72*Ae,Yt-.35*Ne,kt+Ae,Yt),l.fillStyle=_e,l.fill()};pe("#ff570aca",te,Zt),pe("#ffce28e8",te*.77,Zt*.65),pe("#fff4cc",te*.55,Zt*.36),G("#ffe762",kt+ae,Yt-Zt-Ot*Y*.5,mn(.6,.014*Y))}}l.restore()}}if(vt>=0)return;let xt=ut(K.x,K.y,-K.z);if(!xt)return;let[St,dt,jt]=xt,Gt=mn(16,jt);for(let Et=5;Et>=1;Et--){if(K.age<Et*.032)continue;let D=pa(B,{...ft,at:ft.at+Et*.032}),$=ut(D.x,D.y,-D.z);$&&G("#ff782487",$[0],$[1],Gt*(6-Et)*.046)}l.save(),l.translate(St,dt),l.scale(Gt,Gt),G("#ff531950",0,0,.58),G("#ffb52b",0,0,.33),l.rotate(K.age*15),I(ne,-.135,-.18,.27,.44),I(ne,-.06,-.34,.12,.18),I("#fefae7",-.106,-.067,.212,.18),G("#ff5212",0,-.39,.16,.27),G("#fff9bf",0,-.4,.098,.18),l.restore()}function fc(B,ft){let K=fe(B.s)+B.d*(Ze(B.s)+B.q),vt=ut(K,Ct(K,B.s),B.s);if(!vt)return;let[ht,xt,St]=vt;if(!(ht<-St*3||ht>m+St*3||xt<0||xt>y+St*5)){if(l.save(),l.translate(ht,xt),l.scale(-B.d*St,St),B.type===3){let dt=B.hostile?"#f6421b":"#edb536";I(ne,-.061,-4.88,.122,5),O(dt,-.02,-4.84,-1.15,-4.49,-.88,-3.39,-1.17,-2.09,-.02,-2.35),F(ne,.13,-.79,-3.29,-.5,-3.86,-.24,-3.29),B.hostile&&V("!",-.5,-2.67,.77,ne);for(let jt=0;jt<3;jt++)G(ne,0,-.24*jt-.15,.54,.15),I(fn,-.47,-.24*jt-.24,.92,.055)}else if(g.naturalWidth){let dt=224/(B.type?43:60);if(G("#45241b88",-.25,.018,B.type?1.7:.63,B.type?.21:.093),l.drawImage(g,224*(B.seed%8),224*B.type,224,224,-.5*dt,-.76*dt,dt,dt),B.hostile){let jt=ft.throws?.find(Et=>Et.s===B.s+3),Gt=jt?d-jt.at:0;if(Gt>0&&Gt<.68){let Et=Math.sin((Gt/.68)**.65*cr)*1.6;F(ne,.17,.18,-1.48,.18+.69*Re(Et),-1.48-.69*es(Et)),G(fn,.18+.69*Re(Et),-1.48-.69*es(Et),.11,.1)}}}l.restore()}}function ur(B,ft,K){let vt=B.s-T,ht=Nt((65-vt)/32,0,1)*Vn(1,ft.strength*1.35);if(!ht)return;let[xt,St,dt]=ut(B.x,B.y,B.s),jt=Nt(B.roll,-.28,.28),Gt=.27*B.land*Re(B.land*14)+.025*Re(B.s*1.9)-Vn(.13,B.air*.7),Et=n&&r?[0,.9,1.05,.77][n]:.84,D=n&&r?-.84:-1.02;l.save(),l.globalAlpha=ht;for(let $ of[-1,1]){let Y=xt+(Et*$*es(jt)+D*Re(jt))*dt,Z=St+(Gt+D*es(jt)-Et*$*Re(jt))*dt,j=!1;for(let Ot=E.s;Ot<B.s-1;Ot+=1.5){let kt=A+((Y-m*.5)/b+C)*(Ot-T);if(Ct(kt,Ot)>w+(S-Z)*(Ot-T)/b){j=!0;break}}if(j)continue;for(let Ot of K){if(Ot===B||Ot.s>=B.s||Ot.s<=E.s)continue;let[kt,Yt,te]=ut(Ot.x,Ot.y,Ot.s);if(Ts(kt-Y)<1.15*te&&Z>Yt-2.05*te&&Z<Yt){j=!0;break}}if(j)continue;let gt=mn(9,dt*.98),Tt=l.createRadialGradient(Y,Z,0,Y,Z,gt);Tt.addColorStop(0,"#ffad82"),Tt.addColorStop(.085,"#ff1506"),Tt.addColorStop(.23,"#ff0300cd"),Tt.addColorStop(.57,"#ff160543"),Tt.addColorStop(1,"#ff130000"),I(Tt,Y-gt,Z-gt,gt*2,gt*2)}l.restore()}function Va(B,ft,K,vt){let ht=K===3?18:K===1?13.8:K===4?7.8:10.25,xt=K===3?2.68:K===1?6.18:K===4?3.13:4.15;b=K===3?Vn(m*1.66,y*2.18):Vn(m*.89,y*.93)*(1-ft.v*.00155-ft.boost*.041),A=ft.x-ht*C,T=ft.s-ht;let St=Nt(ft.pitch,-.25,.24)*.56;w=mn(ft.y+xt-St*ht,Ct(A,T)+1.6),S=y*(K===3?.75:.787)-(w-ft.y)*b/ht,Ft(),v&&h.prepare(B,ft,ut,m,y);let dt=B.list.filter(Et=>!Et.out&&!Et.reboot&&Et.s>T+2.4&&Et.s<E.s+278&&(!Et.done||Et===ft)).sort((Et,D)=>Et.s-D.s);if(M){let Et=dt.slice();for(let D of Et)D.s>ft.s+1.7&&D.s-T<65&&dt.push({rival:D,drivers:Et,s:ft.s+1.2})}if(x&&c.add(dt,T+2,ft.s+156),Cu(ft.s,B.t,v,(Et,D,$,Y,Z,j,gt,Tt,Ot)=>{Y>T+2&&dt.push({wind:!0,kind:Et,x:D,y:$,s:Y,alpha:Z,spin:j,w:gt,h:Tt,base:Ot})}),!B.test){for(let Et of Is[+v].pieces){if(Et.s>ft.s+275)break;Et.s>T+1&&dt.push(Et)}for(let Et=ft.cursor;Et<Gn.length&&Gn[Et].s-ft.s<210;Et++)B.spent.includes(Et)||dt.push(Gn[Et]);if(!v)for(let[Et,,D]of Ii){let $=Et-D*.57;$>ft.s-5&&$<ft.s+212&&dt.push({kind:"jump",s:$})}}vt&&dt.push({bank:.7,s:ft.s+8},{bank:.58,s:ft.s+4},{bank:.43,s:ft.s+1.5}),dt.sort((Et,D)=>Et.s-D.s),yt=Ts(ft.x-fe(ft.s))>12;let jt=hn(ft.s+280),Gt=Ut(jt);for(let Et=jt-1;Et>T+.29;Et--){let D=Et-ft.s,$=D>130?8:D>60?4:D>24?2:1;if(mt<.6&&D>32&&($*=2),Et%$&&Et!==46&&Et%1e3&&Et%16)continue;let Y=Ut(Et);for(Pt(Et,Gt,Y,jt),Gt=Y,jt=Et;dt.length&&dt[dt.length-1].s>=Et;){let Z=dt.pop(),j=Z.kind?210:275;l.globalAlpha=Nt((j-Z.s+ft.s)/72,0,1),Z.bank?(l.globalAlpha=Z.bank,_(vt,m,y)):Z.drum?c.drum(Z,d,Z.s-ft.s,m,y):Z.rival?ur(Z.rival,M,Z.drivers):Z.wind?(x&&(l.globalAlpha*=.38),u(Z)):typeof Z.type=="number"?fc(Z,B):Z.kind==="jump"?Wi(Z):Z.kind?He(Z):(M&&Z.s>=ft.s&&Z.s-ft.s<36&&p(Z,n,M,!1),Ht(Z,Wt(B,Z)),x&&Z===ft&&ur(ft,M,[])),l.globalAlpha=1}}}function uc(B,ft,K,vt){n=B.series||0,v=!!B.beach,d=B.t,m=innerWidth,y=innerHeight,mt=X.sample(K);let ht=Vn(devicePixelRatio,1.6,2048/m)*mt;(a.width!==hn(m*ht)||a.height!==hn(y*ht))&&(a.width=hn(m*ht),a.height=hn(y*ht)),l.setTransform(ht,0,0,ht,0,0),E=ft,P=vt===2,C+=(Math.tan(ft.yaw*.89)-C)*(1-Math.exp(-K*11)),b=y*.91,l.save(),t&&U(B),(B.services||B.service)&&Kt(B);let xt=Tu(B);x=!!B.night&&!v,x&&!c&&(c=Mg(l,ut)),_=x?c.bank:f,M=x?{strength:.68+.32*(xt?.strength||0)}:xt,P?qe(ft,Wt(B,ft),xt):Va(B,ft,vt,xt);for(let dt of B.list)!dt.out&&!dt.reboot&&(!P||dt===ft)&&Ts(dt.s-ft.s)<125&&se(dt,K);if(de(K),v&&!P&&h.spray(B,ft,K),B.throws)for(let dt of B.throws)Ai(B,dt);t&&ot(B,K),xt&&(l.save(),l.globalAlpha=.18,_(xt,m,y),l.restore());let St=l.createRadialGradient(m*.5,y*.48,y*.25,m*.5,y*.48,Math.hypot(m,y)*.55);St.addColorStop(0,"#06101d00"),St.addColorStop(1,"#07101c55"),I(St,0,0,m,y),l.restore()}function hc(){X.reset(),Bt.length=0,Qt.length=re.length=z=0,C=0,zt=[],Lt=[],E=null}return{draw:uc,project:L,reset:hc}}var Mp={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function Rg(i,t){let e=Cg(i,!1),n=i.firstElementChild.getContext("2d"),r=t.state,s={};for(let x of Object.keys(Mp)){let d=s[x]=new Image;d.src=x+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(x){if(!l.length)for(let P=0;P<8;P++){let E=new Image;E.src="crawl-"+P+".webp?v=17",l.push(E)}let d=r.idx,_=r.time%1.4,M=_<.14||_>.24&&_<.35,m=0;r.deployed&&(r.done&&r.cheer>.05?m=89+Math.floor(r.time*11)%7:r.done?m=95:r.moving?m=o[d]+Math.floor(r.travel*(a[d]-o[d])):m=a[d]+(r.hit>.02?1+Math.round(r.hit*6):M?0:1)),l[Math.floor(m/12)]?.naturalWidth||(m=c);let y=l[Math.floor(m/12)];if(!y?.naturalWidth)return;c=m;let b=innerWidth,A=innerHeight,T=Math.min(Math.max(A,b*9/16),b*1.22),w=T*16/9,S=(b-w)*.5,C=A-T+Math.sin(x.s*.47)*A*.003;n.save(),n.setTransform(n.canvas.width/b,0,0,n.canvas.height/A,0,0),n.drawImage(y,m%3*864,Math.floor(m%12/3)*486,864,486,S,C,w,T),n.restore()}let f=bg(i,r),p=t.sim.list.slice(1),h=null,g=1;function v(x,d,_){let M=r.mode==="eyes",m=r.mode==="drive";if(e.draw({...x,test:!0,list:m?x.list:p},d,_,m?0:4),f()){h=null;return}if(r.crew){r.marks=[],h=null,u(d);return}if(m){r.marks=[],h=null;return}let y=(M?"visor":"unit")+r.idx,b=s[y],A=innerWidth,T=innerHeight,w=Math.max(T,A*9/16),S=w*16/9,C=(A-S)*.5-(M?r.turn*A*.1:0),P=(T-w)*.5+Math.sin(d.s*.47)*T*.003+(M?r.look*T*.9:0);if(r.marks=Mp[y].map(([R,N,I])=>[(C+S*R*.01)*100/A,(P+w*N*.01)*100/T,I]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/A,0,0,n.canvas.height/T,0,0),!b.naturalWidth){n.fillStyle="#101820",n.fillRect(A*.34,T*.4,A*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",A/2,T*.4+29),n.restore();return}let E=Math.round(r.hit*5);h!==y&&(g=0,h=y),g=Math.min(1,g+_*9),n.drawImage(b,E%2*800,Math.floor(E/2)*450,800,450,C,P+T*(1-g)*.028,S,w);for(let[R,[N,I]]of r.marks.entries())r.fix[R]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(N*A/100,I*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",N*A/100,I*T/100+6));n.restore()}return{draw:v,replay:e.reset,reset:e.reset}}function Ig(i){let t,e,n,r,s,o=!1,a=0,l=1;function c(M){o=!!M,e&&!i&&e.gain.setTargetAtTime(o?0:.69,t.currentTime,.012)}function u(){!i||!i.bus||(t=i.ctx,e=i.bus,s=i.noise)}function f(){if(i){u();return}let M=globalThis.AudioContext||globalThis.webkitAudioContext;if(M){if(!t)try{t=new M({latencyHint:"interactive"});let m=t.createDynamicsCompressor();m.threshold.value=-13,m.knee.value=7,m.ratio.value=7,m.attack.value=.002,m.release.value=.095,e=t.createGain(),e.gain.value=0,e.connect(m).connect(t.destination);let y=(A,T)=>{let w=t.createBuffer(1,Math.round(A*t.sampleRate),t.sampleRate),S=w.getChannelData(0);for(let C=0;C<S.length;C++)S[C]=T(C/S.length);return w};s=y(2,()=>2*Math.random()-1);let b=(A,T)=>{let w=t.createBufferSource(),S=t.createBiquadFilter(),C=t.createGain();return C.gain.value=0,S.frequency.value=T,w.buffer=A,w.loop=!0,w.connect(S).connect(C).connect(e),w.start(),{gain:C.gain,rate:w.playbackRate,cut:S.frequency}};n=b(y(.32,A=>{let T=2*Math.PI*32*A+.105*Math.sin(A*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),r=b(s,830),c(o)}catch{t?.close().catch(()=>{}),t=e=null;return}t.state!=="running"&&t.resume().catch(()=>{})}}function p(M,m,y,b,A,T=0,w=0){if(!t||o||t.state!=="running")return;let S=t.currentTime+w,C=M==="bandpass",P=C?t.createBufferSource():t.createOscillator(),E=C?t.createBiquadFilter():P;C&&(P.buffer=s,P.connect(E)),E.type=M,E.frequency.setValueAtTime(m,S),E.frequency.exponentialRampToValueAtTime(y,S+A);let R=t.createGain(),N=t.createStereoPanner();N.pan.value=T,R.gain.setValueAtTime(0,S),R.gain.linearRampToValueAtTime(b,S+.002),R.gain.exponentialRampToValueAtTime(1e-4,S+A),E.connect(R).connect(N).connect(e),C?P.start(S,Math.random()):P.start(S),P.stop(S+A+.005)}function h(M,m,y,b,A=0,T=0,w=.084){if(!t||o||t.state!=="running")return;let S=t.currentTime+T,C=.965+Math.random()*.07,P=t.createGain(),E=t.createStereoPanner();P.connect(E).connect(e),E.pan.value=A,P.gain.setValueAtTime(1e-4,S),P.gain.linearRampToValueAtTime(w,S+.014),P.gain.exponentialRampToValueAtTime(w*.44,S+b*.68),P.gain.exponentialRampToValueAtTime(1e-4,S+b);for(let R of[1,2.06]){let N=t.createOscillator(),I=t.createGain();I.gain.value=R===1?1:.19,N.type=R===1?"sine":"triangle";let O=N.frequency;O.setValueAtTime(M*R*C,S),O.exponentialRampToValueAtTime(m*R*C,S+.38*b),O.exponentialRampToValueAtTime(y*R*C,S+b),N.connect(I).connect(P),N.start(S),N.stop(S+b+.01)}}function g(M){M==="out"?(p("bandpass",2200,420,.45,.13),h(490,1520,1190,.19,-.14,.042),h(1270,813,1880,.24,.15,.23)):M==="home"?h(1520,760,280,.35,.2):h(570,1040,640,.12,-.22,0,.054)}function v(M=0,m=0){if(!t||t.state!=="running")return;let y=t.currentTime,b=Math.min(1,Math.abs(M)/54);if(!i){let A=.54+1.29*b+.014*Math.sin(21*y)+.009*Math.sin(13*y);n.rate.setTargetAtTime(A,y,.06),n.cut.setTargetAtTime(205+b*610,y,.08),n.gain.setTargetAtTime(.069+.066*b,y,.05),r.cut.setTargetAtTime(460+b*1250,y,.12),r.gain.setTargetAtTime(.019+.245*b,y,.1)}if(m>.025&&y>=a){a=y+.28-.12*m,l*=-1;let A=.32*l,T=.38+.62*m;l>0&&h(620,920+Math.random()*440,490,.142,A,.014,.031*T),p("triangle",380+42*l,1130,.034*T,.175,A),p("bandpass",1220,3300,.094*T,.136,A),p("sine",413,191,.078*T,.088,A,.098),p("bandpass",3800,1840,.17*T,.074,A,.098)}}function x(){let M=.95+.1*Math.random();p("sine",157*M,47,.56,.174),p("bandpass",954,260,.48,.135),p("bandpass",2580,1080,.18,.068,.15);for(let[m,y,b,A]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])p("sine",m*M,m*M*.987,y,b,A);p("bandpass",3900,1560,.094,.079,-.22,.045),h(340,665,420,.1,.16,.073,.037)}function d(M){u();let m=(M-1)*.54;p("bandpass",4600,420,.51,.29,m),p("sawtooth",166,48,.078,.19,m,.024);for(let[y,b]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])p("sine",y,y*.82,.063,.23,m,b),p("bandpass",y*2,y,.21,.09,m,b)}function _(){h(890,1320,880,.112,-.17,.08),h(1080,1980,1680,.218,.15,.19)}return{start:f,update:v,hammer:x,success:_,mute:c,call:g,shear:d}}var{sin:Pg,cos:Q4}=Math;function Dg(i){let t=new Ee,[e,n]=Hn[i];t.position.set(e,i===1?1.113:1.138,n),t.rotation.x=i===1?-.173:-.088;function r(u,f,p,h,g,v,x){let d=new ee(new gn(f,p,h),new ye({color:u,metalness:.62,roughness:.38}));return d.position.set(g,v,x),d.castShadow=d.receiveShadow=!0,t.add(d),d}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new ze({color:16740373,transparent:!0,depthWrite:!1}),l=new ee(new Ws(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,t.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:t,update(u,f,p){l.visible=p&&f<3,l.scale.setScalar(1+.056*Pg(u*7)),a.color.setHex(f===3?5701083:p?16757270:16726018),a.opacity=p?.88+.12*Q4(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((h,g)=>{h.rotation.y=Pg(g*4)*(3-f)*.067,h.position.y=.047+.007*(3-f)})}}}var{sin:ns,cos:Lg,atan:wp,hypot:t5,exp:eh,max:Sp,min:Tp}=Math,Ti=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Ap=W;function Ug(i){let t=Op([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);t.series=3;let e=t.list[0],n=$u(),r=Hn.map((V,H)=>Dg(H)),s=new Ee;s.add(n.group,...r.map(V=>V.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,p=0,h=0,g=0,v=-1,x=0,d=0,_=0,M=!1,m=-1,y=0,b=0,A=0,T=0,w=0,S=Vp(o,e,i),C=[0,2,1];function P(V=!0){b=0,a=t.t=0,l=c=-10,v=-1,u=f=d=x=w=_=0,M=!1,S.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:V,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),A=-.11,T=-.675,e.s=38,e.hp=19,e.v=25,E(0)}function E(V){V<0||V>2||(b=0,v=-1,o.idx=V,h=A,g=T,p=a,f=.32+t5(Hn[V][0]-.11-A,Hn[V][1]+.36-T)*.71,x=a+f,o.turn=o.look=0)}function R(V){if(V==="demo"){P(!0);return}if(V==="restart"){P(!1);return}if(V==="standby"){P(!1),o.crew=!0,o.loop=1,u=0;return}if(V==="deploy"){if((o.demo||o.done)&&R("standby"),o.crew&&o.deployed){o.deployed=!1,b=0,v=-1,u=0,i.call?.("home");return}o.pilot&&(S.stop(),M=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,m=-1,o.look=o.turn=0,u=1,A=-.13,T=-.34,n.group.rotation.y=0,E(o.fix.findIndex(J=>J<3)),f=1.52,x=a+f,y=a,i.call?.("out");return}if(o.crew&&V!=="pilot"&&V!=="drive")return;if(V==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,S.init(),o.x=A,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&P(!1),o.pilot||S.init(),b=0,v=-1,u=1,S.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){V==="drive"?(S.stop(),o.mode="drive",n.group.visible=!1):V==="camera"?o.mode="eyes":V==="center"?S.center():V==="strike"&&o.mode==="eyes"&&S.strike();return}if(V==="strike"||V==="repair"){if(o.demo&&o.done&&P(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let J=o.fix.findIndex(Q=>Q<3);if(J<0)return;E(J)}b=Tp(3-o.fix[o.idx],V==="repair"?3:b+1);return}if(V==="drive"){o.crew&&(o.pilot=!0,S.init(),S.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,b=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let H=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}H&&V!=="camera"&&(o.mode="eyes"),V==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(V==="left"||V==="right")&&E((o.idx+(V==="left"?2:1))%3),typeof V=="number"&&o.idx!==V&&E(V)}P();function N(V,H={}){a+=V,t.t=a,e.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?P(o.demo):(e.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",_=Ti((a-4.15)/.6)*(1-Ti((a-5.25)/.6)),(w===0&&a>5.72||w===1&&a>8.64)&&(w++,E(C[w]))):_=0;let J=o.mode==="drive",Q=0;if(o.pilot)J||(Q=S.walk(V,H,a,n));else{let k=o.crew&&o.deployed;k&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(E(o.fix.findIndex(Dt=>Dt<3)),f=1.06,x=a+f,i.call?.("move")),o.look+=((o.crew?0:H.look||_||0)-o.look)*(1-eh(-V*9)),o.turn+=((o.crew?0:H.turn||0)-o.turn)*(1-eh(-V*8)),u=Nt(u+(J?-V:V)*1.38,0,1);let lt=Hn[o.idx],mt=Nt((a-p)/f,0,1),wt=Ti(mt);A=h+(lt[0]-.038-h)*wt,T=g+(lt[1]+.36-g)*wt;let Ft=(!o.crew||k)&&!J&&wt===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,ut=k?a>x+.24:o.demo?a>1.79&&a>x+.24:H.hit||b>0;Ft||(v=-1),Ft&&ut&&a-l>(k?.62:.354)&&o.fix[o.idx]<3&&v<0&&(v=a),v>=0&&a-v>=.127&&(v=-1,c=l=a,i.hammer(),b=Sp(0,b-1),o.fix[o.idx]++,e.hp=Tp(100,e.hp+9),o.fix[o.idx]===3&&i.success(),e.hp===100&&(M=!0,m=a));let L=v>=0?.88*Ti((a-v)/.127):1-Ti((a-c)/.276);o.busy=b>0||v>=0,o.hit=L,o.done=M,o.moving=wt<1||u<1,o.label=lt[2],Q=o.moving?1:0;let ct=Ti(u),bt=-.31+(T+.31)*ct,It=o.mode==="eyes"&&u>.8,yt=.102*(1-Ti((Math.abs(A)-.26)/.13))*(1-Ti((-bt-1.03)/.22)),Ut=It?1.133+.063*(bt+1.5)+yt+.012*Q*ns(24*a):za(A*ct,bt);n.group.position.set(A*ct,Ut,bt),o.travel=mt,o.cheer=k&&o.done?Ti((a-m-.28)*3)*(1-Ti((a-m-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!k&&(Q=0),n.group.visible=u>.015&&(!o.crew||k),n.group.scale.setScalar(Sp(.01,ct)),n.update(a,L,It,Q,o.cheer,{progress:mt,dx:lt[0]-.038-h,dz:lt[1]+.36-g})}r.forEach((k,lt)=>k.update(a,o.fix[lt],lt===(o.pilot?o.target:o.idx))),o.speed=e.v,o.time=a,J&&!o.demo?(d=Nt(d+(H.steer||0)*V*7,-6.3,6.3),e.v=Nt(e.v+(H.gas?10:H.brake?-14:0)*V,12,39)):(d*=eh(-V*1.5),e.v+=(25+2*ns(a*.85)-e.v)*(1-eh(-V*1.5))),e.s+=V*e.v,o.distance=Tp(900,e.s-38);let st=a%36,tt=[d,-4.8,4.8,-4.4],X=[0,-35+st*6,46-st*4,28+st*2];for(let k of t.list){let lt=k.i;k.s=e.s+X[lt],lt&&(k.v=e.v+[0,6,-4,2][lt]),k.x=fe(k.s)+tt[lt]+(lt?.36*ns(a+lt):0),k.y=Ct(k.x,k.s),k.yaw=wp(Yi(k.s))+(lt||!J?0:(H.steer||0)*.113),k.pitch=wp((Ct(k.x,k.s+1)-Ct(k.x,k.s-1))*.5),k.roll=wp((Ct(k.x+.9,k.s)-Ct(k.x-.9,k.s))*.556),k.vx=k.v*ns(k.yaw),k.steer=Nt(Yi(k.s+6)-Yi(k.s-6),-.5,.5)}i.update(e.v,Q*(J?0:1))}let I=new Ap,O=new Ap,F=new Ap;function G(V,H,J){let Q=J.children[0];if(s.parent!==Q&&Q.add(s),Q.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let tt=n.group.position;if(o.pilot){let X=ns(o.yaw),k=Lg(o.yaw),lt=Lg(o.pitch);I.set(tt.x-.065*X,tt.y+.51,tt.z+.065*k),O.set(I.x+X*lt,I.y-ns(o.pitch),I.z-k*lt)}else I.set(tt.x,tt.y+.51+.004*ns(a*19),tt.z+.065),O.set(tt.x+.032+.6*o.turn,tt.y+.113+.455*o.look,tt.z-.382);V.fov=70,V.near=.026}else if(o.crew){let tt=o.deployed?Ti((a-y)/1.37):0,X=n.group.position,k=Sp(0,.94-V.aspect)*1.85,lt=X.x*tt,mt=-1.06+(X.z+1.1)*tt;I.set(lt-1.43+.38*tt+.15*ns(a*.71),2.39-.37*tt+k*.39,mt-3.18+1.4*tt-k),O.set(lt*.89,1.43+tt*.023,mt-.062),V.fov=35+k*7,V.near=.056}else if(o.mode==="drive")I.set(0,3.54,7.4),O.set(0,1.16,-7.8),V.fov=57,V.near=.14;else{let tt=o.demo?1-Ti((a-.22)/2.04)+Ti((a-12.1)/2.6):.105,X=ns(a*.43)*.27;I.set(-1.71-1.7*tt+X,2.03+.58*tt,-3.33-2.72*tt),O.set(-.075,1.395-.32*tt,-1.03+.96*tt),V.fov=37,V.near=.074}V.position.copy(Q.localToWorld(I)),H.copy(Q.localToWorld(O)),V.lookAt(H),V.updateProjectionMatrix(),V.updateMatrixWorld(),o.marks=r.map(({part:tt})=>(F.set(0,.104,0),tt.localToWorld(F).project(V),[(1+F.x)*50,(1-F.y)*50,F.z]))}return{sim:t,p:e,state:o,view:G,update:N,act:R,bot:n}}var he=i=>document.getElementById(i),ah=[...document.querySelectorAll(".mark")],Fg=[...document.querySelectorAll(".panelButton")],lc=new Set,mo=i=>lc.has(i),ch=Ig(),rn=Ug(ch),Rt=rn.state,ih=["Left intake","Nose plate","Right intake"],Es=!1,Cp=!1,Rp=!1,xo=!1,Cs=!1,rh=new URLSearchParams(location.search),e5=Ip(),fr=Pp(he,Rt,cc,rh),vo,sh,lh=!1,Ep=0,oh=0,Xe=(i,t)=>{he(i).textContent!==String(t)&&(he(i).textContent=t)};function cc(){if(!Cp){Cp=!0,Es=!0;try{ch.start()}catch{Es=!1}Xe("sound",Es?"Sound on":"Sound off")}}function go(){lh||(lh=!0,vo=Rg(he("road"),rn),vo.reset(),sh?.dispose(),he("quality").hidden=!0,Xe("renderer","Lite"))}function n5(){if(new URLSearchParams(location.search).has("lite"))return go();try{let i=document.createElement("canvas"),t=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!t)return go();let e=t.getExtension("WEBGL_debug_renderer_info");if(e&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(t.getParameter(e.UNMASKED_RENDERER_WEBGL)))return go();i.addEventListener("webglcontextlost",go),sh=new Nl({canvas:i,context:t,antialias:!1,alpha:!1}),sh.setSize(innerWidth,innerHeight,!1),vo=_g(he("road"),sh,rn),vo.reset(rn.sim)}catch{go()}}function yn(i){cc(),Cs=!1,Rt.crew&&i==="reset"?rn.act("standby"):Rt.crew&&i==="cycle"?rn.act("drive"):Rt.pilot&&i==="reset"?(rn.act("restart"),rn.act("pilot")):Rt.pilot&&typeof i=="number"?rn.act("strike"):i==="try"||i==="reset"?(rn.act("restart"),rn.act("camera"),i==="try"&&rn.act("repair")):i==="cycle"?rn.act(Rt.mode==="drive"?"camera":"drive"):typeof i=="number"?(Rt.mode==="drive"&&rn.act("camera"),rn.act(i),rn.act("repair")):rn.act(i),Xe("status",i==="demo"?"Replaying demo":i==="cycle"&&Rt.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+ih[Rt.idx]:"Switching view")}he("sound").onclick=()=>{if(!Cp){cc();return}Es=!Es,ch.mute(!Es),Xe("sound",Es?"Sound on":"Sound off")};he("deploy").onclick=()=>yn("deploy");he("pilot").onclick=()=>yn("pilot");he("replay").onclick=()=>yn("demo");he("reset").onclick=()=>yn("reset");he("eye").onclick=()=>yn("camera");he("exit").onclick=()=>yn("cycle");he("look").onclick=()=>{if(Rt.pilot)return yn("center");cc(),Cs=!Cs};var Ng=-1/0;he("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Rt.pilot||Rt.mode!=="eyes"||Rt.done||(i.preventDefault(),Ng=performance.now(),yn("strike"))};he("primary").onclick=i=>{i.detail&&performance.now()-Ng<650||(Rt.crew?yn(Rt.done?"standby":"deploy"):Rt.pilot?yn(Rt.mode==="drive"?"pilot":Rt.done?"drive":"strike"):Rt.demo||Rt.mode==="drive"&&Rt.done?yn("try"):Rt.mode==="drive"?yn("camera"):Rt.done?yn("drive"):yn("repair"))};for(let i of[ah,Fg])i.forEach((t,e)=>t.onclick=()=>yn(e));he("road").onclick=i=>{if(Rt.pilot||Rt.crew)return;if(Rt.demo){yn("try");return}if(Rt.mode==="drive"||Rt.done)return;if(Cs){Cs=!1;return}let t=i.clientX/innerWidth*100,e=i.clientY/innerHeight*100,n=1/0,r=Rt.idx;for(let[s,[o,a,l]]of(Rt.marks||[]).entries()){let c=Math.hypot((t-o)*innerWidth/innerHeight,e-a);l<1&&c<n&&(n=c,r=s)}n<21?yn(r):yn("strike")};var nh={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let t=i.code;if(!(!nh[t]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(t))&&!(t==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(lc.add(t),cc(),Rt.crew){let e={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[t];e&&yn(e);return}if(Rt.pilot){let e={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[t];e&&yn(e);return}Rt.mode==="drive"&&["left","right"].includes(nh[t])||nh[t]&&yn(nh[t])}});addEventListener("keyup",i=>lc.delete(i.code));addEventListener("blur",()=>{lc.clear(),fr.reset()});document.addEventListener("visibilitychange",()=>{Rp=document.hidden,ch.mute(Rp||!Es),lc.clear(),fr.reset(),oh=0});function i5(){let i;try{i=navigator.getGamepads?.()}catch{}let t=e5(i,Rt,yn),e=fr.axes;xo=t.connected;let n=(l,c)=>Number(mo(l))-Number(mo(c)),r=n("KeyD","KeyA")||e.dx||t.dx,s=n("KeyS","KeyW")||e.dy||t.dy,o=n("ArrowRight","ArrowLeft")||e.pan||t.pan,a=n("ArrowDown","ArrowUp")||e.tilt||t.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:mo("Space")||t.hit,look:mo("KeyW")||mo("ArrowUp")||t.up||Cs?1:Math.max(0,-t.tilt),turn:t.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||mo("ArrowUp")||t.gas,brake:s>.23||mo("ArrowDown")||t.brake}}function r5(i){let t=fr.enabled;Xe("mode",i?"Manual drive":"Autodrive  /  "+(xo?"Pad online":t?"Touch":"Manual bot")),Xe("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let e=Rt.target>=0,n=i?"You have the wheel":Rt.done?"Armor restored":Rt.notice>0?Rt.feedback:Rt.label+"  \xB7  "+(e?Rt.fix[Rt.idx]+"/3  \xB7  In reach":Rt.pitch<=.32?"Look down":Rt.range<.45?"Step closer":"Follow the orange dots");Xe("status",n),Xe("help",i?t?"Move stick up for gas, down to brake":xo?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Rt.done?"Take the wheel or reset to practice again":t?(fr.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":xo?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),Xe("primary",i?"Pilot 42":Rt.done?"Drive":"Hammer"),he("primary").disabled=!1,he("primary").classList.toggle("armed",e&&!Rt.done&&!i),he("primary").classList.toggle("swing",Rt.hit>.48),he("eye").hidden=he("stations").hidden=!0,he("look").hidden=i,he("exit").hidden=i||Rt.done,Xe("look","Center");let r=he("pointer").style;r.left=50+Rt.x*53+"%",r.top=50+Rt.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Rt.yaw+"rad)",Hn.forEach(([s,o],a)=>{let l=he("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Rt.fix[a]===3?"fixed":a===Rt.target?"hot":""}),he("scope").hidden=i}function s5(){he("scope").hidden=he("stations").hidden=he("eye").hidden=he("look").hidden=!0,he("exit").hidden=he("reset").hidden=!1,he("primary").disabled=!1;for(let i of ah)i.hidden=!0;Xe("primary",Rt.done?"Reset track":Rt.deployed?"Recall 42":"Deploy 42"),Xe("exit","Drive"),Xe("view","42   /   Exterior"),Xe("mode","Autodrive  /  "+(Rt.deployed?Rt.done?"All clear":"Repairing":"Standby")),Xe("status",Rt.done?"42  /  Armor restored":Rt.deployed?Rt.label+"  \xB7  "+(Rt.moving?"Crawling":Rt.fix[Rt.idx]===3?"Repaired":Rt.fix[Rt.idx]+" / 3 hits"):"42 ready  /  "+(3-Rt.fix.filter(i=>i===3).length)+" panels left"),Xe("help",Rt.done?"Drive or reset the repair loop":xo?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function o5(){let i=Rt.mode==="drive",t=Rt.mode==="eyes",e=Rt.fix.filter(r=>r===3).length;if(fr.refresh(),document.body.classList.toggle("crew",Rt.crew),he("deploy").hidden=Rt.crew||Rt.done&&Rt.pilot,Xe("pilot","Pilot 42"),Xe("reset","Reset"),he("pilot").hidden=Rt.pilot,he("layout").hidden=!(Rt.pilot&&fr.enabled),he("quality").href=Rt.pilot?"?lite=1&pilot=1"+(fr.enabled?"&layout="+fr.layout:""):Rt.crew?"?lite=1&crew=1":"?lite=1",Xe("hp",rn.p.hp),Xe("repaired",e+" / 3 repaired"),he("bar").firstElementChild.style.cssText="width:"+rn.p.hp+"%;background:"+(Rt.done?"var(--mint)":"var(--orange)"),Xe("mph",Math.round(rn.p.v*2.237)),Xe("lap","Loop "+String(Rt.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Rt.distance)+" / 900 m"),Rt.crew){s5();return}if(Rt.pilot){he("reset").hidden=!1,Xe("exit","Drive");for(let r of ah)r.hidden=!0;r5(i);return}he("scope").hidden=!0;let n=Rt.fix[Rt.idx]<3?Rt.idx:Rt.fix.findIndex(r=>r<3);Xe("mode",Rt.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),Xe("view",t?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),Xe("status",Rt.done?"Armor restored":i?"You have the wheel":Rt.look>.55?"Road ahead":Rt.label+"   /   "+(Rt.moving?"Moving":Rt.fix[Rt.idx]===3?"Repaired":Rt.fix[Rt.idx]+" of 3 strikes")),Xe("help",Rt.demo?"Click Start repair to fix the first panel.":i?xo?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Rt.done?"All panels repaired. Take the wheel or reset.":xo?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),Xe("primary",Rt.demo||i&&Rt.done?"Start repair":i?"Pilot 42":Rt.done?"Drive":Rt.busy?"Repairing\u2026":"Repair "+ih[n]),he("primary").disabled=!!(Rt.busy&&!Rt.demo&&!i&&!Rt.done),he("eye").hidden=i||Rt.demo,he("look").hidden=!t||Rt.demo,he("exit").hidden=i||Rt.done||Rt.demo,he("reset").hidden=Rt.demo,he("stations").hidden=Rt.demo||i||Rt.done,Xe("look",Cs?"Look down":"Look up"),Xe("eye",t?"Exterior":"Bot view"),Xe("exit","Drive"),he("primary").classList.remove("armed","swing"),Fg.forEach((r,s)=>{r.textContent=ih[s]+"  "+(Rt.fix[s]===3?"\u2713":Rt.fix[s]+"/3"),r.className="panelButton "+(Rt.fix[s]===3?"fixed":s===Rt.idx?"active":""),r.disabled=Rt.fix[s]===3}),ah.forEach((r,s)=>{let[o,a,l]=Rt.marks?.[s]||[0,0,2];r.hidden=i||Rt.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Rt.fix[s]===3||Rt.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Rt.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Rt.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+ih[s]))})}function Bg(i){let t=oh?(i-oh)*.001:.016;if(oh=i,!Rp){lh||(Ep=t>.18?Ep+1:0,(Ep>=3||t>1.5)&&go());let e=i5(),n=Math.min(.24,Math.max(.001,t));do{let r=Math.min(.05,n);rn.update(r,e),n-=r,(Rt.wrapped||Rt.time<.07)&&(Cs=!1,vo.replay())}while(n>1e-5);try{vo.draw(rn.sim,rn.p,Math.min(t,.064),0)}catch(r){if(lh)throw r;go(),vo.draw(rn.sim,rn.p,.016,0)}o5(),he("load").hidden=!0}requestAnimationFrame(Bg)}rh.has("pilot")||rh.has("layout")?rn.act("pilot"):rh.has("crew")&&rn.act("standby");he("load").querySelector("a").href=Rt.pilot?"?lite=1&pilot=1"+(fr.enabled?"&layout="+fr.layout:""):Rt.crew?"?lite=1&crew=1":"?lite=1";n5();requestAnimationFrame(Bg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
