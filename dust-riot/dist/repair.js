(()=>{function wp(){let i=[],t,e=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(h=>h?.connected),a=o.find(h=>/8bitdo|pro 2/i.test(h.id))||o[0],l=a&&a.index+" "+a.id;t!==l&&(i=[]),t=l;let c=Array.from(a?.buttons||[],h=>h.pressed||h.value>.52),u=h=>c[h]&&!i[h],f=e(a?.axes[0]),p=e(a?.axes[1]),d=e(a?.axes[2]),g=e(a?.axes[3]),v=c[14]?-1:c[15]?1:f,m=c[12]?-1:c[13]?1:p;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=v<-.65,c[18]=v>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:v,dy:m,pan:d,tilt:g,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function Sp(i,t,e,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let m of u)m();a=null}for(let[m,h,_]of[["walk","dx","dy"],["aim","pan","tilt"]]){let b=function(){y=null,c[h]=c[_]=0,x.style.transform=""},A=function(T){if(y!==T.pointerId)return;let M=w.getBoundingClientRect(),S=M.width*.36,I=T.clientX-M.left-M.width/2,E=T.clientY-M.top-M.height/2,C=S/Math.max(S,Math.hypot(I,E));c[h]=I*C/S,c[_]=E*C/S,x.style.transform="translate("+I*C+"px,"+E*C+"px)"},w=i(m),x=w.firstElementChild,y;u.push(b),w.onpointerdown=T=>{y==null&&(T.preventDefault(),e(),y=T.pointerId,w.setPointerCapture?.(y),A(T))},w.onpointermove=A,w.onpointerup=w.onpointercancel=w.onlostpointercapture=T=>{T.pointerId===y&&b()}}let p=i("road");p.onpointerdown=m=>{!t.pilot||t.mode==="drive"||a||o==="twin"&&l||(e(),a={id:m.pointerId,x:m.clientX,y:m.clientY},p.setPointerCapture?.(m.pointerId))},p.onpointermove=m=>{if(a?.id!==m.pointerId)return;let h=2.65/Math.min(innerWidth,innerHeight);t.yaw+=(m.clientX-a.x)*h,t.pitch=Math.min(1.36,Math.max(-.26,t.pitch+(m.clientY-a.y)*h)),a.x=m.clientX,a.y=m.clientY},p.onpointerup=p.onpointercancel=p.onlostpointercapture=m=>{a?.id===m.pointerId&&(a=null)};function d(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],d();try{localStorage.setItem("dust.repair.layout",o)}catch{}},d();let g="";function v(){let m=t.pilot?t.mode:"guided";g!==m&&(f(),g=m,s.classList.toggle("manual",t.pilot),s.classList.toggle("driving",m==="drive"),s.classList.toggle("phone",!!(l&&t.pilot)),i("walk").lastElementChild.textContent=m==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:v,reset:f,enabled:l,get layout(){return o}}}function xi(i,t){return 7+3.55*Math.sin(i*.013-t*.74+.6*Math.sin(i*.021+t*.22))+1.36*Math.sin(i*.047+t*1.09+1.1)+.64*Math.cos(i*.103-t*1.63)+.37*Math.sin(i*.28+t*1.52)}var yo=(i,t)=>-.055*xi(i,t),fc=`
 float swash(float s,float t){
  return 7.+3.55*sin(s*.013-t*.74+.6*sin(s*.021+t*.22))+
   1.36*sin(s*.047+t*1.09+1.1)+.64*cos(s*.103-t*1.63)+.37*sin(s*.28+t*1.52);
 }
 float waterY(float s,float t){return -.055*swash(s,t);}
`;function Eg(i){let t=[347,1644,2303,3444,4754,5328,6388,7691,8526,9422,10770,11431],e=[];function n(r,s,o,a=!1){e.push({s:r,d:i?-1:s,n:o,hostile:a,seed:r*13+(s>0?1:0)})}n(22,-1,5),i||n(35,1,5),n(78,1,4),n(185,-1,5);for(let r=0;r<12;r++){let s=r*1e3,o=r%2?-1:1;r&&n(s+112,o,4);let a=r%3!==1;n(a?t[r]-3:s+321+r*79%127,-o,4+r%3,a),n(a?s+630+r*47%125:t[r]-3,o,3+r%4,!a),n(s+978,-o,6),i||n(s+965,o,4)}return e.sort((r,s)=>r.s-s.s)}var Is=[!1,!0].map(i=>{let t=Eg(i),e=[];for(let n of t){let{s:r,d:s,n:o,seed:a}=n;for(let l=0;l<o;l++)e.push({type:0,s:r+l*1.65,d:s,q:1.95+.45*Math.sin(l*17+a),seed:a+l,hostile:n.hostile&&!l});e.push({type:1,s:r-2.6,d:s,q:2.9,seed:a}),o>4&&e.push({type:1,s:r+o*1.65+1,d:s,q:2.75,seed:a+3}),e.push({type:3,s:r-.97,d:s,q:1.21,seed:a,hostile:n.hostile})}for(let n=0;n<147;n++){let r=62+n*81+n*17%31;t.some(s=>r>=s.s-8&&r<=s.s+16)||Math.abs(r-1e3*Math.round(r/1e3))<9||e.push({type:2,s:r,d:i||n%2?-1:1,q:1.72+n*23%14*.37,seed:n})}return{camps:t,pieces:e.sort((n,r)=>n.s-r.s),ambushes:t.filter(n=>n.hostile)}});var Cg=["twin","heavy","rocket","twin","heavy"],Tr=i=>Cg[i]||"twin";var Tp=i=>Tr(i.model)==="rocket"?1:36;function ka(i){return Tr(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var Rg=.127;var j4=.62+Rg;var Ep=[.521,.772,1.877,.688,1.892,1.33,.68],Ig=[.353,.624,1.952,.63,1.963,1.01,.79],Pg=[.545,1.012,1.95,.842,1.952,1.4,.65],Dg=[.521,.958,2.062,.937,2.065,1.39,.91],Cp=[.57,.816,1.963,.665,1.982,1.61,.79];function ns(i,t,e,n,r,s){let o=Math.cos(n),a=Math.sin(n),l=t-i*(o*1.123-a*1.48),c=e+i*(a*1.123+o*1.48),u=[0,t-i*(.021*o+.279*a),e+i*(.021*a-.279*o)],f=[[-.448*i,t,e],u,[.448*i,t,e]];return{size:i,offset:[0,l,c],angle:n,points:f,roof:r,tail:s}}var Lg=ns(.78,1.109,-1.421,.061,2.36,Ep),Ug=ns(.78,1.041,-1.421,.199,2.21,Ep),Fg=ns(.69,1.354,-1.423,.222,2.48,Ig),Ng=ns(.815,1.115,-1.501,.143,2.1,Pg),Ap=ns(.86,1.326,-1.506,.088,2.273,Dg),Bg=ns(.93,1.217,-1.48,.021,2.168,Cp),zg=ns(.93,1.217,-1.48,.021,2.168,[.595,.88,2.28,.683,2.322,1.12,.695]),Og=ns(1,1.123,-1.48,0,2.1,Cp);function Ar(i=3,t=2){return i===0?t===1||t===3?Ug:Lg:i===1?Fg:i===2?Ng:[zg,Ap,Og,Bg,Ap][t]}var uc=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var kg=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Rp(i){return[i,...kg.map(([t,e,n,r,s])=>i.map((o,a)=>({...o,name:t[a],color:e[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var _o=[16735235,40959,16759809,16716581,13511935,63642];var Ls=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Pp=Rp(Ls),On=12e3;var{sin:gn,cos:Ps,abs:Ga,atan:MM,exp:wM,max:Vg,min:Ha}=Math,Bt=(i,t,e)=>Vg(t,Ha(i,e));function is(i){return i=Bt(i,0,1),i*i*(3-2*i)}var Ui=i=>is(Ha((i-3920)/260,(6110-i)/260)),tn=i=>9.64+.55*gn(i/131)+.32*gn(i/64)+Ui(i)*1.2-.79*is(Ha((i-6e3)/250,(8050-i)/240)),Ds=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],dc=new Float32Array(On+1);function Ip(i){if(!i||i===Ds.length-1)return 0;let[t,e]=Ds[i],[n,r]=Ds[i-1],[s,o]=Ds[i+1],a=(e-r)/(t-n),l=(o-e)/(s-t);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Ds.length;i++){let[t,e]=Ds[i-1],[n,r]=Ds[i],s=n-t,o=Ip(i-1)*s,a=Ip(i)*s;for(let l=t;l<=n;l++){let c=(l-t)/s;dc[l]=e+(r-e)*is(c)+c*(1-c)*(o*(1-c)-a*c)}}function de(i){if(i<=0||i>=On)return 0;let t=Math.floor(i);return dc[t]+(i-t)*(dc[t+1]-dc[t])}var Ji=i=>(de(i+2)-de(i-2))*.25,Li=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],hc=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],Xn=[];function Di(i,t,e){Xn.push({s:i,x:de(i)+t,kind:e})}Di(65,-2.65,"nitro");Di(65,2.65,"shield");for(let i=0;i<Li.length;i++){let[t]=Li[i],e=i%2?1:-1,n=Li[i+1]?.[0]??On,r=n-t,s=i===0?-2.65:i%4===2?0:e*2.45;if(Di(t+25,s,hc[i%3]),i%4===2&&Di(t+25,-4.3*e,"tires"),r>235){let o=t+Math.floor(r*.52),a=e*(i%3===0?3.1:1.8);Di(o,-a,hc[(i+1)%3]),Di(o,a,hc[3+[2,3,1,0,1,3][i%6]])}i+1<Li.length&&r>270&&Di(n-76,-e*(i%4===1?.25:2.8),hc[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let t=94+191*i;Xn.every(e=>Ga(e.s-t)>14)&&Li.every(e=>Ga(e[0]-t)>22)&&Di(t,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let t=42+i*171;for(let e of[0,23,-23,45,-45]){let n=t+e;if(!(Xn.some(r=>Ga(r.s-n)<14)||Li.some(r=>n>=r[0]-13&&n<r[0]+48))){Di(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Di(87,-1.2,"fury");Di(245,0,"fury");var Va=Xn.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,t)=>i-t);for(let i=1;i<Va.length;i++){let t=Math.round((Va[i]+Va[i-1])/2);if(!(Va[i]-Va[i-1]<500))for(let e of[0,-40,40,-80,80,-120,120]){let n=t+e;if(!(Xn.some(r=>Ga(r.s-n)<18)||Li.some(r=>n>=r[0]-15&&n<r[0]+70))){Di(n,0,"fury");break}}}Xn.sort((i,t)=>i.s-t.s).forEach((i,t)=>{i.id=t});var pc=new Float32Array(On+1);for(let[i,t,e]of Li)for(let n=-e;n<=e;n++)pc[i+n]=t*.5*(1+Ps(n*Math.PI/e));function Gg(i){let t=Math.floor(i);return(i>0&&i<On?pc[t]+(i-t)*(pc[t+1]-pc[t]):0)+(1-Ui(i))*(3.5*gn(i*.011)+1.3*gn(i*.023)+.28*gn(i*.047))+.19*gn(i*.031)}var oh=!1;function Hg(i,t){oh=i.beach=!!t,i.throws=[],i.launched=0;for(let e of i.list)e.y=Ct(e.x,e.s);return i}function Ct(i,t){let e=i-de(t),n=Ga(e);if(oh){if(e>=0)return-Ha(.99,e*.055);let g=is((n-18)/66);return Ha(42,n)*.055+is(n/12)*(.07*gn(t*.29+i*.43)+.05*gn(t*.087-i*.63))+g*(14+5*gn(i*.103+t*.037)+7*Ps(t*.057-i*.046)+1.8*gn(i*.53+t*.07))}if(n>=240)return 0;let r=1-Ui(t),s=0;if(n<84){s=Gg(t)+r*(e*.019*gn(t*.026)+.067*gn(t*.095+i*.22)+.028*Ps(t*.159-i*.16));let g=is((n-tn(t)+1.1)/51);if(g&&(s+=g*(13+8*gn(t/48+i/26)+3*gn(i/11+t/17)+6*Ps(t/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*t+.44*gn(.024*t-.013*i)+.15*gn(.038*i+.017*t)-1.22,a=.021*i-.028*t+.29*Ps(t*.052+i*.017),l=.058*i-.019*t+.81*gn(.018*i+.027*t),c=gn(o+.24*Ps(2*o)+.065*gn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=gn(l*.73+gn(o)*1.23),p=1.1-1.09*Math.sqrt(f*f+.018),d=1.7+(.09+.91*r)*(u*(16.8+6.5*Ps(a))+5.2*gn(a*.73)+2.3*gn(.041*i+.023*t)+p*(2.3+2.8*u));return n<84?s+is((n-20)/64)*(d-s):d*(1-is((n-120)/120))}var Wg=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function Xg(i,t={},e=!1){let n=t.model??i%5,r=e?48:Math.floor(i/2)*7,s=e?0:i%2?2.65:-2.65;return{i,name:t.name||Wg[i],model:n,bot:!t.name,x:s,s:r,y:Ct(s,r),v:e?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:Tp({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Dp(i=[],t=!1){oh=!1;let e=t?1:Bt(i.length,2,10),n=Array.from({length:e},(r,s)=>Xg(s,i[s],t));return e===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),Hg({t:t?0:-3.2,test:t,list:n,spent:[]},!1)}var{sin:ah,cos:qg,hypot:lh,abs:Lp,min:Wa,max:fh}=Math,qn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],ch=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function Yg(i,t){let e=ch.findIndex(l=>l[0]>=t),[n,r]=ch[e-1],[s,o]=ch[e],a=Bt((.39-Lp(i))*10,0,1)*Bt(Wa(-.42-t,t+1.24)*6,0,1);return r+(t-n)/(s-n)*(o-r)+.102*a+.1*fh(0,1-Lp(t-.11)*6)}function Up(i,t,e){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=Wa(2,r+1))}function c(u,f,p,d){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Bt(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let g=ah(i.yaw),v=qg(i.yaw),m=f.dx||0,h=f.dy||0,_=.78*u/fh(1,lh(m,h)),w=Bt(i.z+_*(g*m+v*h),-1.66,1.52),x=.58-.16*Bt(Wa(w+.44,1.53-w)*3,0,1),y=Bt(i.x+_*(v*m-g*h),-x,x),b=Wa(1,lh(y-i.x,w-i.z)/_);i.x=y,i.z=w,i.moving=b>.03,i.notice-=u;let A=y+g*.364+v*.038,T=w-v*.364+g*.038,M=1/0;for(let[S,[I,E]]of qn.entries()){let C=lh(I-A,E-T);i.fix[S]<3&&C<M&&(M=C,i.idx=S)}return i.target=M<=.198&&i.pitch>.32?i.idx:-1,i.label=qn[i.idx][2],i.range=M,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(e.hammer(),i.notice=.48,i.target>=0?(t.hp=Wa(100,t.hp+9),i.fix[i.idx]++,i.done=t.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(e.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:fh(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*b*ah(24*p)+.003*ah(p*19),d.group.position.set(y,Yg(y,w)+i.bob,w),d.group.rotation.y=-i.yaw,d.group.scale.setScalar(1),d.group.visible=!0,d.update(p,i.hit,!0,b),b}return{init:o,stop:a,center:s,strike:l,walk:c}}var d0=0,Yh=1,p0=2;var Tl=1,m0=2,gr=3,er=0,Cn=1,we=2,zr=0,Os=1,hi=2,Zh=3,Jh=4,g0=5,us=100,x0=101,v0=102,y0=103,_0=104,b0=200,M0=201,w0=202,S0=203,Xc=204,qc=205,T0=206,A0=207,E0=208,C0=209,R0=210,I0=211,P0=212,D0=213,L0=214,Sf=0,Tf=1,Af=2,ks=3,Ef=4,Cf=5,Rf=6,If=7,Pf=0,U0=1,F0=2,Or=0,N0=1,B0=2,z0=3,O0=4,k0=5,V0=6,G0=7;var $h=300,Js=301,$s=302,ta=303,Df=304,Al=306,en=1e3,fs=1001,dr=1002,fi=1003,H0=1004;var El=1005;var Ne=1006,Lf=1007;var rn=1008,Kh=1008,nr=1009,jh=1010,Qh=1011,ea=1012,Uf=1013,xr=1014,ir=1015,na=1016,Ff=1017,Nf=1018,ia=1020,td=35902,ed=35899,nd=1021,id=1022,ri=1023,ko=1026,ra=1027,Oi=1028,Bf=1029,Cl=1030,zf=1031;var Of=1033,Rl=33776,Il=33777,Pl=33778,Dl=33779,kf=35840,Vf=35841,Gf=35842,Hf=35843,Wf=36196,Xf=37492,qf=37496,Yf=37808,Zf=37809,Jf=37810,$f=37811,Kf=37812,jf=37813,Qf=37814,tu=37815,eu=37816,nu=37817,iu=37818,ru=37819,su=37820,ou=37821,au=36492,lu=36494,cu=36495,fu=36283,uu=36284,hu=36285,du=36286;var ol=2300,Yc=2301,Hc=2302,Oh=2400,kh=2401,Vh=2402;var W0=3200,X0=3201;var pu=0,q0=1,rr="",Ze="srgb",Vs="srgb-linear",al="linear",je="srgb";var zs=7680;var Gh=519,Y0=512,Z0=513,J0=514,rd=515,$0=516,K0=517,j0=518,Q0=519,Zc=35044,ye=35048;var sd="300 es",tr=2e3,ll=2001;var Fr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fp=1234567,nl=Math.PI/180,Vo=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function od(i,t){return(i%t+t)%t}function Zg(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Jg(i,t,e){return i!==t?(e-i)/(t-i):0}function il(i,t,e){return(1-e)*i+e*t}function $g(i,t,e,n){return il(i,t,1-Math.exp(-e*n))}function Kg(i,t=1){return t-Math.abs(od(i,t*2)-t)}function jg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function t2(i,t){return i+Math.floor(Math.random()*(t-i+1))}function e2(i,t){return i+Math.random()*(t-i)}function n2(i){return i*(.5-Math.random())}function i2(i){i!==void 0&&(Fp=i);let t=Fp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function r2(i){return i*nl}function s2(i){return i*Vo}function o2(i){return(i&i-1)===0&&i!==0}function a2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function l2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function c2(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),p=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*u,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ki={DEG2RAD:nl,RAD2DEG:Vo,generateUUID:Lr,clamp:Ee,euclideanModulo:od,mapLinear:Zg,inverseLerp:Jg,lerp:il,damp:$g,pingpong:Kg,smoothstep:jg,smootherstep:Qg,randInt:t2,randFloat:e2,randFloatSpread:n2,seededRandom:i2,degToRad:r2,radToDeg:s2,isPowerOfTwo:o2,ceilPowerOfTwo:a2,floorPowerOfTwo:l2,setQuaternionFromProperEuler:c2,normalize:Ke,denormalize:Qi},Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],p=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==p||c!==d||u!==g){let m=1-a,h=l*p+c*d+u*g+f*v,_=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let y=Math.sqrt(w),b=Math.atan2(y,h*_);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y}let x=a*_;if(l=l*m+p*x,c=c*m+d*x,u=u*m+g*x,f=f*m+v*x,m===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],p=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*f+l*d-c*p,t[e+1]=l*g+u*p+c*f-a*d,t[e+2]=c*g+u*d+a*p-l*f,t[e+3]=u*g-a*f-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),p=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=p*u*f+c*d*g,this._y=c*d*f-p*u*g,this._z=c*u*g+p*d*f,this._w=c*u*f-p*d*g;break;case"YXZ":this._x=p*u*f+c*d*g,this._y=c*d*f-p*u*g,this._z=c*u*g-p*d*f,this._w=c*u*f+p*d*g;break;case"ZXY":this._x=p*u*f-c*d*g,this._y=c*d*f+p*u*g,this._z=c*u*g+p*d*f,this._w=c*u*f-p*d*g;break;case"ZYX":this._x=p*u*f-c*d*g,this._y=c*d*f+p*u*g,this._z=c*u*g-p*d*f,this._w=c*u*f+p*d*g;break;case"YZX":this._x=p*u*f+c*d*g,this._y=c*d*f+p*u*g,this._z=c*u*g-p*d*f,this._w=c*u*f-p*d*g;break;case"XZY":this._x=p*u*f-c*d*g,this._y=c*d*f-p*u*g,this._z=c*u*g+p*d*f,this._w=c*u*f+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Np.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Np.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uh.copy(this).projectOnVector(t),this.sub(uh)}reflect(t){return this.sub(uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new H,Np=new pn,Me=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],g=n[8],v=r[0],m=r[3],h=r[6],_=r[1],w=r[4],x=r[7],y=r[2],b=r[5],A=r[8];return s[0]=o*v+a*_+l*y,s[3]=o*m+a*w+l*b,s[6]=o*h+a*x+l*A,s[1]=c*v+u*_+f*y,s[4]=c*m+u*w+f*b,s[7]=c*h+u*x+f*A,s[2]=p*v+d*_+g*y,s[5]=p*m+d*w+g*b,s[8]=p*h+d*x+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*l-u*s,d=c*s-o*l,g=e*f+n*p+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(r*c-u*n)*v,t[2]=(a*n-r*o)*v,t[3]=p*v,t[4]=(u*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hh.makeScale(t,e)),this}rotate(t){return this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hh=new Me;function ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function t1(){let i=Go("canvas");return i.style.display="block",i}var Bp={};function Ho(i){i in Bp||(Bp[i]=!0,console.warn(i))}function e1(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var zp=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Op=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f2(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===je&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===je&&(r.r=Oo(r.r),r.g=Oo(r.g),r.b=Oo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===rr?al:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:al,toXYZ:zp,fromXYZ:Op,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:je,toXYZ:zp,fromXYZ:Op,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Oe=f2();function Ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bo,Jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bo===void 0&&(bo=Go("canvas")),bo.width=t.width,bo.height=t.height;let r=bo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=bo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ur(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ur(e[n]/255)*255):e[n]=Ur(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u2=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(dh(r[o].image)):s.push(dh(r[o]))}else s=dh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h2=0,ph=new H,Jn=class i extends Fr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fs,r=fs,s=Ne,o=rn,a=ri,l=nr,c=i.DEFAULT_ANISOTROPY,u=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=Lr(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case en:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case dr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case en:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case dr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=$h;Jn.DEFAULT_ANISOTROPY=1;var ke=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],g=l[9],v=l[2],m=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,x=(d+1)/2,y=(h+1)/2,b=(u+p)/4,A=(f+v)/4,T=(g+m)/4;return w>x&&w>y?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=b/n,s=A/n):x>y?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=b/r,s=T/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=A/s,r=T/s),this.set(n,r,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(p-u)/_,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$c=class extends Fr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new Jn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Wo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends $c{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cl=class extends Jn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends Jn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$i):$i.fromBufferAttribute(s,o),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gc.copy(n.boundingBox)),gc.applyMatrix4(t.matrixWorld),this.union(gc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xa),xc.subVectors(this.max,Xa),Mo.subVectors(t.a,Xa),wo.subVectors(t.b,Xa),So.subVectors(t.c,Xa),rs.subVectors(wo,Mo),ss.subVectors(So,wo),Us.subVectors(Mo,So);let e=[0,-rs.z,rs.y,0,-ss.z,ss.y,0,-Us.z,Us.y,rs.z,0,-rs.x,ss.z,0,-ss.x,Us.z,0,-Us.x,-rs.y,rs.x,0,-ss.y,ss.x,0,-Us.y,Us.x,0];return!mh(e,Mo,wo,So,xc)||(e=[1,0,0,0,1,0,0,0,1],!mh(e,Mo,wo,So,xc))?!1:(vc.crossVectors(rs,ss),e=[vc.x,vc.y,vc.z],mh(e,Mo,wo,So,xc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Er),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Er=[new H,new H,new H,new H,new H,new H,new H,new H],$i=new H,gc=new pr,Mo=new H,wo=new H,So=new H,rs=new H,ss=new H,Us=new H,Xa=new H,xc=new H,vc=new H,Fs=new H;function mh(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Fs.fromArray(i,s);let a=r.x*Math.abs(Fs.x)+r.y*Math.abs(Fs.y)+r.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),u=n.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var d2=new pr,qa=new H,gh=new H,mr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):d2.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qa.subVectors(t,this.center);let e=qa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(qa,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qa.copy(t.center).add(gh)),this.expandByPoint(qa.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cr=new H,xh=new H,yc=new H,os=new H,vh=new H,_c=new H,yh=new H,Xo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cr.copy(this.origin).addScaledVector(this.direction,e),Cr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){xh.copy(t).add(e).multiplyScalar(.5),yc.copy(e).sub(t).normalize(),os.copy(this.origin).sub(xh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(yc),a=os.dot(this.direction),l=-os.dot(yc),c=os.lengthSq(),u=Math.abs(1-o*o),f,p,d,g;if(u>0)if(f=o*l-a,p=o*a-l,g=s*u,f>=0)if(p>=-g)if(p<=g){let v=1/u;f*=v,p*=v,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(xh).addScaledVector(yc,p),d}intersectSphere(t,e){Cr.subVectors(t.center,this.origin);let n=Cr.dot(this.direction),r=Cr.dot(Cr)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),u>=0?(s=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Cr)!==null}intersectTriangle(t,e,n,r,s){vh.subVectors(e,t),_c.subVectors(n,t),yh.crossVectors(vh,_c);let o=this.direction.dot(yh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);let l=a*this.direction.dot(_c.crossVectors(os,_c));if(l<0)return null;let c=a*this.direction.dot(vh.cross(os));if(c<0||l+c>o)return null;let u=-a*os.dot(yh);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(t,e,n,r,s,o,a,l,c,u,f,p,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,f,p,d,g,v,m)}set(t,e,n,r,s,o,a,l,c,u,f,p,d,g,v,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/To.setFromMatrixColumn(t,0).length(),s=1/To.setFromMatrixColumn(t,1).length(),o=1/To.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let p=o*u,d=o*f,g=a*u,v=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,d=l*f,g=c*u,v=c*f;e[0]=p+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,d=l*f,g=c*u,v=c*f;e[0]=p-v*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,d=o*f,g=a*u,v=a*f;e[0]=l*u,e[4]=g*c-d,e[8]=p*c+v,e[1]=l*f,e[5]=v*c+p,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-p*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+g,e[10]=p-v*f}else if(t.order==="XZY"){let p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+v,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p2,t,m2)}lookAt(t,e,n){let r=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),as.crossVectors(n,vi),as.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),as.crossVectors(n,vi)),as.normalize(),bc.crossVectors(vi,as),r[0]=as.x,r[4]=bc.x,r[8]=vi.x,r[1]=as.y,r[5]=bc.y,r[9]=vi.y,r[2]=as.z,r[6]=bc.z,r[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],g=n[2],v=n[6],m=n[10],h=n[14],_=n[3],w=n[7],x=n[11],y=n[15],b=r[0],A=r[4],T=r[8],M=r[12],S=r[1],I=r[5],E=r[9],C=r[13],R=r[2],P=r[6],F=r[10],V=r[14],B=r[3],tt=r[7],k=r[11],G=r[15];return s[0]=o*b+a*S+l*R+c*B,s[4]=o*A+a*I+l*P+c*tt,s[8]=o*T+a*E+l*F+c*k,s[12]=o*M+a*C+l*V+c*G,s[1]=u*b+f*S+p*R+d*B,s[5]=u*A+f*I+p*P+d*tt,s[9]=u*T+f*E+p*F+d*k,s[13]=u*M+f*C+p*V+d*G,s[2]=g*b+v*S+m*R+h*B,s[6]=g*A+v*I+m*P+h*tt,s[10]=g*T+v*E+m*F+h*k,s[14]=g*M+v*C+m*V+h*G,s[3]=_*b+w*S+x*R+y*B,s[7]=_*A+w*I+x*P+y*tt,s[11]=_*T+w*E+x*F+y*k,s[15]=_*M+w*C+x*V+y*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],d=t[14],g=t[3],v=t[7],m=t[11],h=t[15];return g*(+s*l*f-r*c*f-s*a*p+n*c*p+r*a*d-n*l*d)+v*(+e*l*d-e*c*p+s*o*p-r*o*d+r*c*u-s*l*u)+m*(+e*c*f-e*a*d-s*o*f+n*o*d+s*a*u-n*c*u)+h*(-r*a*u-e*l*f+e*a*p+r*o*f-n*o*p+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],d=t[11],g=t[12],v=t[13],m=t[14],h=t[15],_=f*m*c-v*p*c+v*l*d-a*m*d-f*l*h+a*p*h,w=g*p*c-u*m*c-g*l*d+o*m*d+u*l*h-o*p*h,x=u*v*c-g*f*c+g*a*d-o*v*d-u*a*h+o*f*h,y=g*f*l-u*v*l-g*a*p+o*v*p+u*a*m-o*f*m,b=e*_+n*w+r*x+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return t[0]=_*A,t[1]=(v*p*s-f*m*s-v*r*d+n*m*d+f*r*h-n*p*h)*A,t[2]=(a*m*s-v*l*s+v*r*c-n*m*c-a*r*h+n*l*h)*A,t[3]=(f*l*s-a*p*s-f*r*c+n*p*c+a*r*d-n*l*d)*A,t[4]=w*A,t[5]=(u*m*s-g*p*s+g*r*d-e*m*d-u*r*h+e*p*h)*A,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*h-e*l*h)*A,t[7]=(o*p*s-u*l*s+u*r*c-e*p*c-o*r*d+e*l*d)*A,t[8]=x*A,t[9]=(g*f*s-u*v*s-g*n*d+e*v*d+u*n*h-e*f*h)*A,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*h+e*a*h)*A,t[11]=(u*a*s-o*f*s-u*n*c+e*f*c+o*n*d-e*a*d)*A,t[12]=y*A,t[13]=(u*v*r-g*f*r+g*n*p-e*v*p-u*n*m+e*f*m)*A,t[14]=(g*a*r-o*v*r-g*n*l+e*v*l+o*n*m-e*a*m)*A,t[15]=(o*f*r-u*a*r+u*n*l-e*f*l-o*n*p+e*a*p)*A,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,p=s*c,d=s*u,g=s*f,v=o*u,m=o*f,h=a*f,_=l*c,w=l*u,x=l*f,y=n.x,b=n.y,A=n.z;return r[0]=(1-(v+h))*y,r[1]=(d+x)*y,r[2]=(g-w)*y,r[3]=0,r[4]=(d-x)*b,r[5]=(1-(p+h))*b,r[6]=(m+_)*b,r[7]=0,r[8]=(g+w)*A,r[9]=(m-_)*A,r[10]=(1-(p+v))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=To.set(r[0],r[1],r[2]).length(),o=To.set(r[4],r[5],r[6]).length(),a=To.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ki.copy(this);let c=1/s,u=1/o,f=1/a;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=u,Ki.elements[5]*=u,Ki.elements[6]*=u,Ki.elements[8]*=f,Ki.elements[9]*=f,Ki.elements[10]*=f,e.setFromRotationMatrix(Ki),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=tr,l=!1){let c=this.elements,u=2*s/(e-t),f=2*s/(n-r),p=(e+t)/(e-t),d=(n+r)/(n-r),g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===tr)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ll)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=tr,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-r),p=-(e+t)/(e-t),d=-(n+r)/(n-r),g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===tr)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===ll)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},To=new H,Ki=new Se,p2=new H(0,0,0),m2=new H(1,1,1),as=new H,bc=new H,vi=new H,kp=new Se,Vp=new pn,Un=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var fl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g2=0,Gp=new H,Ao=new pn,Rr=new Se,Mc=new H,Ya=new H,x2=new H,v2=new pn,Hp=new H(1,0,0),Wp=new H(0,1,0),Xp=new H(0,0,1),qp={type:"added"},y2={type:"removed"},Eo={type:"childadded",child:null},_h={type:"childremoved",child:null},Ve=class i extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Un,n=new pn,r=new H(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Se},normalMatrix:{value:new Me}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.premultiply(Ao),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Wp,t)}rotateZ(t){return this.rotateOnAxis(Xp,t)}translateOnAxis(t,e){return Gp.copy(t).applyQuaternion(this.quaternion),this.position.add(Gp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Wp,t)}translateZ(t){return this.translateOnAxis(Xp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mc.copy(t):Mc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(Ya,Mc,this.up):Rr.lookAt(Mc,Ya,this.up),this.quaternion.setFromRotationMatrix(Rr),r&&(Rr.extractRotation(r.matrixWorld),Ao.setFromRotationMatrix(Rr),this.quaternion.premultiply(Ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qp),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(y2),_h.child=t,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qp),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,t,x2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,v2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Ve.DEFAULT_UP=new H(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=new H,Ir=new H,bh=new H,Pr=new H,Co=new H,Ro=new H,Yp=new H,Mh=new H,wh=new H,Sh=new H,Th=new ke,Ah=new ke,Eh=new ke,Dr=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ji.subVectors(t,e),r.cross(ji);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ji.subVectors(r,e),Ir.subVectors(n,e),bh.subVectors(t,e);let o=ji.dot(ji),a=ji.dot(Ir),l=ji.dot(bh),c=Ir.dot(Ir),u=Ir.dot(bh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,d=(c*l-a*u)*p,g=(o*u-a*l)*p;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pr.x),l.addScaledVector(o,Pr.y),l.addScaledVector(a,Pr.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Th.setScalar(0),Ah.setScalar(0),Eh.setScalar(0),Th.fromBufferAttribute(t,e),Ah.fromBufferAttribute(t,n),Eh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Th,s.x),o.addScaledVector(Ah,s.y),o.addScaledVector(Eh,s.z),o}static isFrontFacing(t,e,n,r){return ji.subVectors(n,e),Ir.subVectors(t,e),ji.cross(Ir).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Ir.subVectors(this.a,this.b),ji.cross(Ir).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Co.subVectors(r,n),Ro.subVectors(s,n),Mh.subVectors(t,n);let l=Co.dot(Mh),c=Ro.dot(Mh);if(l<=0&&c<=0)return e.copy(n);wh.subVectors(t,r);let u=Co.dot(wh),f=Ro.dot(wh);if(u>=0&&f<=u)return e.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Co,o);Sh.subVectors(t,s);let d=Co.dot(Sh),g=Ro.dot(Sh);if(g>=0&&d<=g)return e.copy(s);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ro,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Yp.subVectors(s,r),a=(f-u)/(f-u+(d-g)),e.copy(r).addScaledVector(Yp,a);let h=1/(m+v+p);return o=v*h,a=p*h,e.copy(n).addScaledVector(Co,o).addScaledVector(Ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},n1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},wc={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Oe.workingColorSpace){if(t=od(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ch(o,s,t+1/3),this.g=Ch(o,s,t),this.b=Ch(o,s,t-1/3)}return Oe.colorSpaceToWorking(this,r),this}setStyle(t,e=Ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=n1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}copyLinearToSRGB(t){return this.r=Oo(t.r),this.g=Oo(t.g),this.b=Oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Oe.workingToColorSpace(Zn.copy(this),t),Math.round(Ee(Zn.r*255,0,255))*65536+Math.round(Ee(Zn.g*255,0,255))*256+Math.round(Ee(Zn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Zn.copy(this),e);let n=Zn.r,r=Zn.g,s=Zn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=Ze){Oe.workingToColorSpace(Zn.copy(this),t);let e=Zn.r,n=Zn.g,r=Zn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(wc);let n=il(ls.h,wc.h,e),r=il(ls.s,wc.s,e),s=il(ls.l,wc.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new oe;oe.NAMES=n1;var _2=0,Bi=class extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_2++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Os,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==er&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xc&&(n.blendSrc=this.blendSrc),this.blendDst!==qc&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Be=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Tn=new H,Sc=new Kt,b2=0,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=ir,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sc.fromBufferAttribute(this,e),Sc.applyMatrix3(t),this.setXY(e,Sc.x,Sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix3(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),r=Ke(r,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}};var ul=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hl=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},M2=0,Fi=new Se,Rh=new Ve,Io=new H,yi=new pr,Za=new pr,Ln=new H,pe=class i extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?hl:ul)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,n){return Fi.makeTranslation(t,e,n),this.applyMatrix4(Fi),this}scale(t,e,n){return Fi.makeScale(t,e,n),this.applyMatrix4(Fi),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];yi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Za.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(yi.min,Za.min),yi.expandByPoint(Ln),Ln.addVectors(yi.max,Za.max),yi.expandByPoint(Ln)):(yi.expandByPoint(Za.min),yi.expandByPoint(Za.max))}yi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ln.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ln));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ln.fromBufferAttribute(a,c),l&&(Io.fromBufferAttribute(t,c),Ln.add(Io)),r=Math.max(r,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new H,l[T]=new H;let c=new H,u=new H,f=new H,p=new Kt,d=new Kt,g=new Kt,v=new H,m=new H;function h(T,M,S){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,S),p.fromBufferAttribute(s,T),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,S),u.sub(c),f.sub(c),d.sub(p),g.sub(p);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[T].add(v),a[M].add(v),a[S].add(v),l[T].add(m),l[M].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,M=_.length;T<M;++T){let S=_[T],I=S.start,E=S.count;for(let C=I,R=I+E;C<R;C+=3)h(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let w=new H,x=new H,y=new H,b=new H;function A(T){y.fromBufferAttribute(r,T),b.copy(y);let M=a[T];w.copy(M),w.sub(y.multiplyScalar(y.dot(M))).normalize(),x.crossVectors(b,M);let I=x.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,I)}for(let T=0,M=_.length;T<M;++T){let S=_[T],I=S.start,E=S.count;for(let C=I,R=I+E;C<R;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,f=new H;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let h=0;h<u;h++)p[g++]=c[d++]}return new ve(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zp=new Se,Ns=new Xo,Tc=new mr,Jp=new H,Ac=new H,Ec=new H,Cc=new H,Ih=new H,Rc=new H,$p=new H,Ic=new H,re=class extends Ve{constructor(t=new pe,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Rc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Ih.fromBufferAttribute(f,t),o?Rc.addScaledVector(Ih,u):Rc.addScaledVector(Ih.sub(e),u))}e.add(Rc)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(s),Ns.copy(t.ray).recast(t.near),!(Tc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Tc,Jp)===null||Ns.origin.distanceToSquared(Jp)>(t.far-t.near)**2))&&(Zp.copy(s).invert(),Ns.copy(t.ray).applyMatrix4(Zp),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],h=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,y=w;x<y;x+=3){let b=a.getX(x),A=a.getX(x+1),T=a.getX(x+2);r=Pc(this,h,t,n,c,u,f,b,A,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,h=v;m<h;m+=3){let _=a.getX(m),w=a.getX(m+1),x=a.getX(m+2);r=Pc(this,o,t,n,c,u,f,_,w,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],h=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,y=w;x<y;x+=3){let b=x,A=x+1,T=x+2;r=Pc(this,h,t,n,c,u,f,b,A,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,h=v;m<h;m+=3){let _=m,w=m+1,x=m+2;r=Pc(this,o,t,n,c,u,f,_,w,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function w2(i,t,e,n,r,s,o,a){let l;if(t.side===Cn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===er,a),l===null)return null;Ic.copy(a),Ic.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ic);return c<e.near||c>e.far?null:{distance:c,point:Ic.clone(),object:i}}function Pc(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,Ac),i.getVertexPosition(l,Ec),i.getVertexPosition(c,Cc);let u=w2(i,t,e,n,Ac,Ec,Cc,$p);if(u){let f=new H;Dr.getBarycoord($p,Ac,Ec,Cc,f),r&&(u.uv=Dr.getInterpolatedAttribute(r,a,l,c,f,new Kt)),s&&(u.uv1=Dr.getInterpolatedAttribute(s,a,l,c,f,new Kt)),o&&(u.normal=Dr.getInterpolatedAttribute(o,a,l,c,f,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new H,materialIndex:0};Dr.getNormal(Ac,Ec,Cc,p.normal),u.face=p,u.barycoord=f}return u}var yn=class i extends pe{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function g(v,m,h,_,w,x,y,b,A,T,M){let S=x/A,I=y/T,E=x/2,C=y/2,R=b/2,P=A+1,F=T+1,V=0,B=0,tt=new H;for(let k=0;k<F;k++){let G=k*I-C;for(let q=0;q<P;q++){let Z=q*S-E;tt[v]=Z*_,tt[m]=G*w,tt[h]=R,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[h]=b>0?1:-1,u.push(tt.x,tt.y,tt.z),f.push(q/A),f.push(1-k/T),V+=1}}for(let k=0;k<T;k++)for(let G=0;G<A;G++){let q=p+G+P*k,Z=p+G+P*(k+1),ot=p+(G+1)+P*(k+1),K=p+(G+1)+P*k;l.push(q,Z,K),l.push(Z,ot,K),B+=6}a.addGroup(d,B,M),d+=B,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function $n(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let r in n)t[r]=n[r]}return t}function S2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var i1={clone:Ks,merge:$n},T2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T2,this.fragmentShader=A2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=S2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},dl=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=tr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new H,Kp=new Kt,jp=new Kt,kn=class extends dl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Kp,jp),e.subVectors(jp,Kp)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nl*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Po=-90,Do=1,jc=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kn(Po,Do,t,e);r.layers=this.layers,this.add(r);let s=new kn(Po,Do,t,e);s.layers=this.layers,this.add(s);let o=new kn(Po,Do,t,e);o.layers=this.layers,this.add(o);let a=new kn(Po,Do,t,e);a.layers=this.layers,this.add(a);let l=new kn(Po,Do,t,e);l.layers=this.layers,this.add(l);let c=new kn(Po,Do,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===tr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ll)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pl=class extends Jn{constructor(t=[],e=Js,n,r,s,o,a,l,c,u){super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qc=class extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new pl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yn(5,5,5),s=new xe({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:zr});s.uniforms.tEquirect.value=e;let o=new re(r,s),a=e.minFilter;return e.minFilter===rn&&(e.minFilter=Ne),new jc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Re=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},E2={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),h=this._getHandJoint(c,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ml=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yo=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},gl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zc,this.updateRanges=[],this.version=0,this.uuid=Lr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ii=new H,Zo=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),r=Ke(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),r=Ke(r,this.array),s=Ke(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jo=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lo,Ja=new H,Uo=new H,Fo=new H,No=new Kt,$a=new Kt,r1=new Se,Dc=new H,Ka=new H,Lc=new H,Qp=new Kt,Ph=new Kt,t0=new Kt,xl=class extends Ve{constructor(t=new Jo){if(super(),this.isSprite=!0,this.type="Sprite",Lo===void 0){Lo=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gl(e,5);Lo.setIndex([0,1,2,0,2,3]),Lo.setAttribute("position",new Zo(n,3,0,!1)),Lo.setAttribute("uv",new Zo(n,2,3,!1))}this.geometry=Lo,this.material=t,this.center=new Kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Uo.setFromMatrixScale(this.matrixWorld),r1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Uo.multiplyScalar(-Fo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Uc(Dc.set(-.5,-.5,0),Fo,o,Uo,r,s),Uc(Ka.set(.5,-.5,0),Fo,o,Uo,r,s),Uc(Lc.set(.5,.5,0),Fo,o,Uo,r,s),Qp.set(0,0),Ph.set(1,0),t0.set(1,1);let a=t.ray.intersectTriangle(Dc,Ka,Lc,!1,Ja);if(a===null&&(Uc(Ka.set(-.5,.5,0),Fo,o,Uo,r,s),Ph.set(0,1),a=t.ray.intersectTriangle(Dc,Lc,Ka,!1,Ja),a===null))return;let l=t.ray.origin.distanceTo(Ja);l<t.near||l>t.far||e.push({distance:l,point:Ja.clone(),uv:Dr.getInterpolation(Ja,Dc,Ka,Lc,Qp,Ph,t0,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Uc(i,t,e,n,r,s){No.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?($a.x=s*No.x-r*No.y,$a.y=r*No.x+s*No.y):$a.copy(No),i.copy(t),i.x+=$a.x,i.y+=$a.y,i.applyMatrix4(r1)}var nn=class extends Jn{constructor(t=null,e=1,n=1,r,s,o,a,l,c=fi,u=fi,f,p){super(null,o,a,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ze=class extends ve{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bo=new Se,e0=new Se,Fc=[],n0=new pr,C2=new Se,ja=new re,Qa=new mr,_n=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ze(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,C2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bo),n0.copy(t.boundingBox).applyMatrix4(Bo),this.boundingBox.union(n0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bo),Qa.copy(t.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(Qa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(n),t.ray.intersectsSphere(Qa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Bo),e0.multiplyMatrices(n,Bo),ja.matrixWorld=e0,ja.raycast(t,Fc);for(let o=0,a=Fc.length;o<a;o++){let l=Fc[o];l.instanceId=s,l.object=this,e.push(l)}Fc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ze(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nn(new Float32Array(r*this.count),r,this.count,Oi,ir));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dh=new H,R2=new H,I2=new Me,hr=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Dh.subVectors(n,e).cross(R2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Dh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||I2.getNormalMatrix(t),r=this.coplanarPoint(Dh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new mr,P2=new Kt(.5,.5),Nc=new H,$o=class{constructor(t=new hr,e=new hr,n=new hr,r=new hr,s=new hr,o=new hr){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=tr,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],d=s[7],g=s[8],v=s[9],m=s[10],h=s[11],_=s[12],w=s[13],x=s[14],y=s[15];if(r[0].setComponents(c-o,d-u,h-g,y-_).normalize(),r[1].setComponents(c+o,d+u,h+g,y+_).normalize(),r[2].setComponents(c+a,d+f,h+v,y+w).normalize(),r[3].setComponents(c-a,d-f,h-v,y-w).normalize(),n)r[4].setComponents(l,p,m,x).normalize(),r[5].setComponents(c-l,d-p,h-m,y-x).normalize();else if(r[4].setComponents(c-l,d-p,h-m,y-x).normalize(),e===tr)r[5].setComponents(c+l,d+p,h+m,y+x).normalize();else if(e===ll)r[5].setComponents(l,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=P2.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Nc.x=r.normal.x>0?t.max.x:t.min.x,Nc.y=r.normal.y>0?t.max.y:t.min.y,Nc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hs=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tf=new H,ef=new H,i0=new Se,tl=new Xo,Bc=new mr,Lh=new H,r0=new H,nf=class extends Ve{constructor(t=new pe,e=new hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)tf.fromBufferAttribute(e,r-1),ef.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=tf.distanceTo(ef);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(r),Bc.radius+=s,t.ray.intersectsSphere(Bc)===!1)return;i0.copy(r).invert(),tl.copy(t.ray).applyMatrix4(i0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let h=u.getX(v),_=u.getX(v+1),w=zc(this,t,tl,l,h,_,v);w&&e.push(w)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(d),h=zc(this,t,tl,l,v,m,g-1);h&&e.push(h)}}else{let d=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let h=zc(this,t,tl,l,v,v+1,v);h&&e.push(h)}if(this.isLineLoop){let v=zc(this,t,tl,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function zc(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(tf.fromBufferAttribute(a,r),ef.fromBufferAttribute(a,s),e.distanceSqToSegment(tf,ef,Lh,r0)>n)return;Lh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lh);if(!(c<t.near||c>t.far))return{distance:c,point:r0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var s0=new H,o0=new H,Gs=class extends nf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)s0.fromBufferAttribute(e,r),o0.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+s0.distanceTo(o0);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ko=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},a0=new Se,Hh=new Xo,Oc=new mr,kc=new H,Nr=class extends Ve{constructor(t=new pe,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(r),Oc.radius+=s,t.ray.intersectsSphere(Oc)===!1)return;a0.copy(r).invert(),Hh.copy(t.ray).applyMatrix4(a0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=p,v=d;g<v;g++){let m=c.getX(g);kc.fromBufferAttribute(f,m),l0(kc,m,l,r,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=p,v=d;g<v;g++)kc.fromBufferAttribute(f,g),l0(kc,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function l0(i,t,e,n,r,s,o){let a=Hh.distanceSqToPoint(i);if(a<e){let l=new H;Hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fn=class extends Jn{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hs=class extends Jn{constructor(t,e,n=xr,r,s,o,a=fi,l=fi,c,u=ko,f=1){if(u!==ko&&u!==ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vl=class extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var yl=class i extends pe{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new H,u=new Kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=n+f/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ui=class i extends pe{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],p=[],d=[],g=0,v=[],m=n/2,h=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(p,3)),this.setAttribute("uv",new fe(d,2));function _(){let x=new H,y=new H,b=0,A=(e-t)/n;for(let T=0;T<=s;T++){let M=[],S=T/s,I=S*(e-t)+t;for(let E=0;E<=r;E++){let C=E/r,R=C*l+a,P=Math.sin(R),F=Math.cos(R);y.x=I*P,y.y=-S*n+m,y.z=I*F,f.push(y.x,y.y,y.z),x.set(P,A,F).normalize(),p.push(x.x,x.y,x.z),d.push(C,1-S),M.push(g++)}v.push(M)}for(let T=0;T<r;T++)for(let M=0;M<s;M++){let S=v[M][T],I=v[M+1][T],E=v[M+1][T+1],C=v[M][T+1];(t>0||M!==0)&&(u.push(S,I,C),b+=3),(e>0||M!==s-1)&&(u.push(I,E,C),b+=3)}c.addGroup(h,b,0),h+=b}function w(x){let y=g,b=new Kt,A=new H,T=0,M=x===!0?t:e,S=x===!0?1:-1;for(let E=1;E<=r;E++)f.push(0,m*S,0),p.push(0,S,0),d.push(.5,.5),g++;let I=g;for(let E=0;E<=r;E++){let R=E/r*l+a,P=Math.cos(R),F=Math.sin(R);A.x=M*F,A.y=m*S,A.z=M*P,f.push(A.x,A.y,A.z),p.push(0,S,0),b.x=P*.5+.5,b.y=F*.5*S+.5,d.push(b.x,b.y),g++}for(let E=0;E<r;E++){let C=y+E,R=I+E;x===!0?u.push(R,R+1,C):u.push(R+1,R,C),T+=3}c.addGroup(h,T,x===!0?1:2),h+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,d=(o-u)/p;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new Kt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,r=[],s=[],o=[],a=new H,l=new Se;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ee(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Ee(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_l=class extends zi{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Kt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rf=class extends _l{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,d*=u,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Vc=new H,Uh=new cd,Fh=new cd,Nh=new cd,_i=class extends zi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new H){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Vc.subVectors(r[0],r[1]).add(r[0]),c=Vc);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Vc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Vc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Uh.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,v,m),Fh.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,v,m),Nh.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Fh.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Nh.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(Uh.calc(l),Fh.calc(l),Nh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new H().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function c0(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function D2(i,t){let e=1-i;return e*e*t}function L2(i,t){return 2*(1-i)*i*t}function U2(i,t){return i*i*t}function rl(i,t,e,n){return D2(i,t)+L2(i,e)+U2(i,n)}function F2(i,t){let e=1-i;return e*e*e*t}function N2(i,t){let e=1-i;return 3*e*e*i*t}function B2(i,t){return 3*(1-i)*i*i*t}function z2(i,t){return i*i*i*t}function sl(i,t,e,n,r){return F2(i,t)+N2(i,e)+B2(i,n)+z2(i,r)}var sf=class extends zi{constructor(t=new Kt,e=new Kt,n=new Kt,r=new Kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Kt){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(sl(t,r.x,s.x,o.x,a.x),sl(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},of=class extends zi{constructor(t=new H,e=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new H){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(sl(t,r.x,s.x,o.x,a.x),sl(t,r.y,s.y,o.y,a.y),sl(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},af=class extends zi{constructor(t=new Kt,e=new Kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lf=class extends zi{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cf=class extends zi{constructor(t=new Kt,e=new Kt,n=new Kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Kt){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(rl(t,r.x,s.x,o.x),rl(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends zi{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(rl(t,r.x,s.x,o.x),rl(t,r.y,s.y,o.y),rl(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ff=class extends zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Kt){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(c0(a,l.x,c.x,u.x,f.x),c0(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Kt().fromArray(r))}return this}},O2=Object.freeze({__proto__:null,ArcCurve:rf,CatmullRomCurve3:_i,CubicBezierCurve:sf,CubicBezierCurve3:of,EllipseCurve:_l,LineCurve:af,LineCurve3:lf,QuadraticBezierCurve:cf,QuadraticBezierCurve3:bl,SplineCurve:ff});var bi=class i extends pe{constructor(t=[new Kt(0,-.5),new Kt(.5,0),new Kt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Ee(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,f=new H,p=new Kt,d=new H,g=new H,v=new H,m=0,h=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){let w=n+_*u*r,x=Math.sin(w),y=Math.cos(w);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*x,f.y=t[b].y,f.z=t[b].x*y,o.push(f.x,f.y,f.z),p.x=_/e,p.y=b/(t.length-1),a.push(p.x,p.y);let A=l[3*b+0]*x,T=l[3*b+1],M=l[3*b+0]*y;c.push(A,T,M)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let x=w+_*t.length,y=x,b=x+t.length,A=x+t.length+1,T=x+1;s.push(y,b,T),s.push(A,T,b)}this.setIndex(s),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var De=class i extends pe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=t/a,p=e/l,d=[],g=[],v=[],m=[];for(let h=0;h<u;h++){let _=h*p-o;for(let w=0;w<c;w++){let x=w*f-s;g.push(x,-_,0),v.push(0,0,1),m.push(w/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<a;_++){let w=_+c*h,x=_+c*(h+1),y=_+1+c*(h+1),b=_+1+c*h;d.push(w,x,b),d.push(x,y,b)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ws=class i extends pe{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=t,p=(e-t)/r,d=new H,g=new Kt;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){let h=s+m/n*o;d.x=f*Math.cos(h),d.y=f*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}f+=p}for(let v=0;v<r;v++){let m=v*(n+1);for(let h=0;h<n;h++){let _=h+m,w=_,x=_+n+1,y=_+n+2,b=_+1;a.push(w,x,b),a.push(x,y,b)}}this.setIndex(a),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var An=class i extends pe{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new H,p=new H,d=[],g=[],v=[],m=[];for(let h=0;h<=n;h++){let _=[],w=h/n,x=0;h===0&&o===0?x=.5/e:h===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let b=y/e;f.x=-t*Math.cos(r+b*s)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(r+b*s)*Math.sin(o+w*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(b+x,1-w),_.push(c++)}u.push(_)}for(let h=0;h<n;h++)for(let _=0;_<e;_++){let w=u[h][_+1],x=u[h][_],y=u[h+1][_],b=u[h+1][_+1];(h!==0||o>0)&&d.push(w,x,b),(h!==n-1||l<Math.PI)&&d.push(x,y,b)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Je=class i extends pe{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new H,f=new H,p=new H;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let v=g/r*s,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,h=(r+1)*(d-1)+g,_=(r+1)*d+g;o.push(v,m,_),o.push(m,h,_)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ds=class i extends pe{constructor(t=new bl(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Kt,u=new H,f=[],p=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(p,3)),this.setAttribute("uv",new fe(d,2));function v(){for(let w=0;w<e;w++)m(w);m(s===!1?e:0),_(),h()}function m(w){u=t.getPointAt(w/e,u);let x=o.normals[w],y=o.binormals[w];for(let b=0;b<=r;b++){let A=b/r*Math.PI*2,T=Math.sin(A),M=-Math.cos(A);l.x=M*x.x+T*y.x,l.y=M*x.y+T*y.y,l.z=M*x.z+T*y.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let w=1;w<=e;w++)for(let x=1;x<=r;x++){let y=(r+1)*(w-1)+(x-1),b=(r+1)*w+(x-1),A=(r+1)*w+x,T=(r+1)*(w-1)+x;g.push(y,b,T),g.push(b,A,T)}}function _(){for(let w=0;w<=e;w++)for(let x=0;x<=r;x++)c.x=w/e,c.y=x/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new O2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var be=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Br=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uf=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hf=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function k2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},df=class extends Xs{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case kh:s=t,a=2*e-n;break;case Vh:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:o=t,l=2*n-e;break;case Vh:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(r-e),v=g*g,m=v*g,h=-p*m+2*p*v-p*g,_=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,w=(-1-d)*m+(1.5+d)*v+.5*g,x=d*m-d*v;for(let y=0;y!==a;++y)s[y]=h*o[u+y]+_*o[c+y]+w*o[l+y]+x*o[f+y];return s}},pf=class extends Xs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(r-e),f=1-u;for(let p=0;p!==a;++p)s[p]=o[c+p]*f+o[l+p]*u;return s}},mf=class extends Xs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Mi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gc(e,this.TimeBufferType),this.values=Gc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gc(t.times,Array),values:Gc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new df(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ol:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ol;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&k2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Hc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*n,p=f-n,d=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[p+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Yc;var ps=class extends Mi{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ol;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends Mi{constructor(t,e,n,r){super(t,e,n,r)}};gf.prototype.ValueTypeName="color";var xf=class extends Mi{constructor(t,e,n,r){super(t,e,n,r)}};xf.prototype.ValueTypeName="number";var vf=class extends Xs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)pn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ml=class extends Mi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new vf(this.times,this.values,this.getValueSize(),t)}};Ml.prototype.ValueTypeName="quaternion";Ml.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Mi{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ol;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends Mi{constructor(t,e,n,r){super(t,e,n,r)}};yf.prototype.ValueTypeName="vector";var Wc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},_f=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},s1=new _f,jo=class{constructor(t){this.manager=t!==void 0?t:s1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=new WeakMap,bf=class extends jo{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Wc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=zo.get(o);f===void 0&&(f=[],zo.set(o,f)),f.push({onLoad:e,onError:r})}return o}let a=Go("img");function l(){u(),e&&e(this);let f=zo.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}zo.delete(this),s.manager.itemEnd(t)}function c(f){u(),r&&r(f),Wc.remove(`image:${t}`);let p=zo.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(f)}zo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wc.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var qs=class extends jo{constructor(t){super(t)}load(t,e,n,r){let s=new Jn,o=new bf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Qo=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},wl=class extends Qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Bh=new Se,f0=new H,u0=new H,Mf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=nr,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;f0.setFromMatrixPosition(t.matrixWorld),e.position.copy(f0),u0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(u0),e.updateMatrixWorld(),Bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var h0=new Se,el=new H,zh=new H,Wh=class extends Mf{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),el.setFromMatrixPosition(t.matrixWorld),n.position.copy(el),zh.copy(n.position),zh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zh),n.updateMatrixWorld(),r.makeTranslation(-el.x,-el.y,-el.z),h0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(h0,n.coordinateSystem,n.reversedDepth)}},Ys=class extends Qo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Zs=class extends dl{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xh=class extends Mf{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sl=class extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Xh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ln=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var wf=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var fd="\\[\\]\\.:\\/",V2=new RegExp("["+fd+"]","g"),ud="[^"+fd+"]",G2="[^"+fd.replace("\\.","")+"]",H2=/((?:WC+[\/:])*)/.source.replace("WC",ud),W2=/(WCOD+)?/.source.replace("WCOD",G2),X2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),q2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),Y2=new RegExp("^"+H2+W2+X2+q2+"$"),Z2=["material","materials","bones","map"],qh=class{constructor(t,e,n){let r=n||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},hn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V2,"")}static parseTrackName(t){let e=Y2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Z2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=qh;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);function hd(i,t,e,n){let r=J2(n);switch(e){case nd:return i*t;case Oi:return i*t/r.components*r.byteLength;case Bf:return i*t/r.components*r.byteLength;case Cl:return i*t*2/r.components*r.byteLength;case zf:return i*t*2/r.components*r.byteLength;case id:return i*t*3/r.components*r.byteLength;case ri:return i*t*4/r.components*r.byteLength;case Of:return i*t*4/r.components*r.byteLength;case Rl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vf:case Hf:return Math.max(i,16)*Math.max(t,8)/4;case kf:case Gf:return Math.max(i,8)*Math.max(t,8)/2;case Wf:case Xf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zf:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $f:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kf:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case iu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case au:case lu:case cu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fu:case uu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hu:case du:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J2(i){switch(i){case nr:case jh:return{byteLength:1,components:1};case ea:case Qh:case na:return{byteLength:2,components:1};case Ff:case Nf:return{byteLength:2,components:4};case xr:case Uf:case ir:return{byteLength:4,components:1};case td:case ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function R1(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function tx(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<f.length;d++){let g=f[p],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,Tx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,tv=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fv=`#if defined( USE_POINTS_UV )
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
#endif`,uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gv=`#ifdef USE_MORPHTARGETS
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
#endif`,xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wv=`#ifdef USE_NORMALMAP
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
#endif`,Sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ov=`float getShadowMask() {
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
}`,kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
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
}`,ay=`#if DEPTH_PACKING == 3200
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
}`,ly=`#define DISTANCE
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
}`,cy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,dy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#define LAMBERT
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
}`,xy=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,yy=`#define MATCAP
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
}`,_y=`#define NORMAL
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
}`,by=`#define NORMAL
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
}`,My=`#define PHONG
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
}`,wy=`#define PHONG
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
}`,Sy=`#define STANDARD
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
}`,Ty=`#define STANDARD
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
}`,Ay=`#define TOON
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
}`,Ey=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Py=`uniform vec3 color;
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
}`,Dy=`uniform float rotation;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:ex,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:rx,alphatest_fragment:sx,alphatest_pars_fragment:ox,aomap_fragment:ax,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:fx,begin_vertex:ux,beginnormal_vertex:hx,bsdfs:dx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:yx,color_fragment:_x,color_pars_fragment:bx,color_pars_vertex:Mx,color_vertex:wx,common:Sx,cube_uv_reflection_fragment:Tx,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Ex,displacementmap_vertex:Cx,emissivemap_fragment:Rx,emissivemap_pars_fragment:Ix,colorspace_fragment:Px,colorspace_pars_fragment:Dx,envmap_fragment:Lx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Fx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Yx,envmap_vertex:Bx,fog_vertex:zx,fog_pars_vertex:Ox,fog_fragment:kx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:qx,lights_toon_fragment:Zx,lights_toon_pars_fragment:Jx,lights_phong_fragment:$x,lights_phong_pars_fragment:Kx,lights_physical_fragment:jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:tv,lights_fragment_maps:ev,lights_fragment_end:nv,logdepthbuf_fragment:iv,logdepthbuf_pars_fragment:rv,logdepthbuf_pars_vertex:sv,logdepthbuf_vertex:ov,map_fragment:av,map_pars_fragment:lv,map_particle_fragment:cv,map_particle_pars_fragment:fv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:hv,morphinstance_vertex:dv,morphcolor_vertex:pv,morphnormal_vertex:mv,morphtarget_pars_vertex:gv,morphtarget_vertex:xv,normal_fragment_begin:vv,normal_fragment_maps:yv,normal_pars_fragment:_v,normal_pars_vertex:bv,normal_vertex:Mv,normalmap_pars_fragment:wv,clearcoat_normal_fragment_begin:Sv,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:Ev,opaque_fragment:Cv,packing:Rv,premultiplied_alpha_fragment:Iv,project_vertex:Pv,dithering_fragment:Dv,dithering_pars_fragment:Lv,roughnessmap_fragment:Uv,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:Bv,shadowmap_vertex:zv,shadowmask_pars_fragment:Ov,skinbase_vertex:kv,skinning_pars_vertex:Vv,skinning_vertex:Gv,skinnormal_vertex:Hv,specularmap_fragment:Wv,specularmap_pars_fragment:Xv,tonemapping_fragment:qv,tonemapping_pars_fragment:Yv,transmission_fragment:Zv,transmission_pars_fragment:Jv,uv_pars_fragment:$v,uv_pars_vertex:Kv,uv_vertex:jv,worldpos_vertex:Qv,background_vert:ty,background_frag:ey,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:ry,cube_frag:sy,depth_vert:oy,depth_frag:ay,distanceRGBA_vert:ly,distanceRGBA_frag:cy,equirect_vert:fy,equirect_frag:uy,linedashed_vert:hy,linedashed_frag:dy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:xy,meshmatcap_vert:vy,meshmatcap_frag:yy,meshnormal_vert:_y,meshnormal_frag:by,meshphong_vert:My,meshphong_frag:wy,meshphysical_vert:Sy,meshphysical_frag:Ty,meshtoon_vert:Ay,meshtoon_frag:Ey,points_vert:Cy,points_frag:Ry,shadow_vert:Iy,shadow_frag:Py,sprite_vert:Dy,sprite_frag:Ly},jt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},vr={basic:{uniforms:$n([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:$n([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:$n([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:$n([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:$n([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:$n([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:$n([jt.points,jt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:$n([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:$n([jt.common,jt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:$n([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:$n([jt.sprite,jt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:$n([jt.common,jt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:$n([jt.lights,jt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};vr.physical={uniforms:$n([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var mu={r:0,b:0,g:0},js=new Un,Uy=new Se;function Fy(i,t,e,n,r,s,o){let a=new oe(0),l=s===!0?0:1,c,u,f=null,p=0,d=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function v(w){let x=!1,y=g(w);y===null?h(a,l):y&&y.isColor&&(h(y,1),x=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===Al)?(u===void 0&&(u=new re(new yn(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Ks(vr.backgroundCube.uniforms),vertexShader:vr.backgroundCube.vertexShader,fragmentShader:vr.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),js.copy(x.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(js)),u.material.toneMapped=Oe.getTransfer(y.colorSpace)!==je,(f!==y||p!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,p=y.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new re(new De(2,2),new xe({name:"BackgroundMaterial",uniforms:Ks(vr.background.uniforms),vertexShader:vr.background.vertexShader,fragmentShader:vr.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Oe.getTransfer(y.colorSpace)!==je,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,x){w.getRGB(mu,ld(i)),n.buffers.color.setClear(mu.r,mu.g,mu.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:v,addToRenderList:m,dispose:_}}function Ny(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(S,I,E,C,R){let P=!1,F=f(C,E,I);s!==F&&(s=F,c(s.object)),P=d(S,C,E,R),P&&g(S,C,E,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,x(S,I,E,C),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,I,E){let C=E.wireframe===!0,R=n[S.id];R===void 0&&(R={},n[S.id]=R);let P=R[I.id];P===void 0&&(P={},R[I.id]=P);let F=P[C];return F===void 0&&(F=p(l()),P[C]=F),F}function p(S){let I=[],E=[],C=[];for(let R=0;R<e;R++)I[R]=0,E[R]=0,C[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:E,attributeDivisors:C,object:S,attributes:{},index:null}}function d(S,I,E,C){let R=s.attributes,P=I.attributes,F=0,V=E.getAttributes();for(let B in V)if(V[B].location>=0){let k=R[B],G=P[B];if(G===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),k===void 0||k.attribute!==G||G&&k.data!==G.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function g(S,I,E,C){let R={},P=I.attributes,F=0,V=E.getAttributes();for(let B in V)if(V[B].location>=0){let k=P[B];k===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(k=S.instanceColor));let G={};G.attribute=k,k&&k.data&&(G.data=k.data),R[B]=G,F++}s.attributes=R,s.attributesNum=F,s.index=C}function v(){let S=s.newAttributes;for(let I=0,E=S.length;I<E;I++)S[I]=0}function m(S){h(S,0)}function h(S,I){let E=s.newAttributes,C=s.enabledAttributes,R=s.attributeDivisors;E[S]=1,C[S]===0&&(i.enableVertexAttribArray(S),C[S]=1),R[S]!==I&&(i.vertexAttribDivisor(S,I),R[S]=I)}function _(){let S=s.newAttributes,I=s.enabledAttributes;for(let E=0,C=I.length;E<C;E++)I[E]!==S[E]&&(i.disableVertexAttribArray(E),I[E]=0)}function w(S,I,E,C,R,P,F){F===!0?i.vertexAttribIPointer(S,I,E,R,P):i.vertexAttribPointer(S,I,E,C,R,P)}function x(S,I,E,C){v();let R=C.attributes,P=E.getAttributes(),F=I.defaultAttributeValues;for(let V in P){let B=P[V];if(B.location>=0){let tt=R[V];if(tt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){let k=tt.normalized,G=tt.itemSize,q=t.get(tt);if(q===void 0)continue;let Z=q.buffer,ot=q.type,K=q.bytesPerElement,W=ot===i.INT||ot===i.UNSIGNED_INT||tt.gpuType===Uf;if(tt.isInterleavedBufferAttribute){let O=tt.data,Q=O.stride,dt=tt.offset;if(O.isInstancedInterleavedBuffer){for(let Mt=0;Mt<B.locationSize;Mt++)h(B.location+Mt,O.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Mt=0;Mt<B.locationSize;Mt++)m(B.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Mt=0;Mt<B.locationSize;Mt++)w(B.location+Mt,G/B.locationSize,ot,k,Q*K,(dt+G/B.locationSize*Mt)*K,W)}else{if(tt.isInstancedBufferAttribute){for(let O=0;O<B.locationSize;O++)h(B.location+O,tt.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let O=0;O<B.locationSize;O++)m(B.location+O);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let O=0;O<B.locationSize;O++)w(B.location+O,G/B.locationSize,ot,k,G*K,G/B.locationSize*O*K,W)}}else if(F!==void 0){let k=F[V];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(B.location,k);break;case 3:i.vertexAttrib3fv(B.location,k);break;case 4:i.vertexAttrib4fv(B.location,k);break;default:i.vertexAttrib1fv(B.location,k)}}}}_()}function y(){T();for(let S in n){let I=n[S];for(let E in I){let C=I[E];for(let R in C)u(C[R].object),delete C[R];delete I[E]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let E in I){let C=I[E];for(let R in C)u(C[R].object),delete C[R];delete I[E]}delete n[S.id]}function A(S){for(let I in n){let E=n[I];if(E[S.id]===void 0)continue;let C=E[S.id];for(let R in C)u(C[R].object),delete C[R];delete E[S.id]}}function T(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function By(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}function l(c,u,f,p){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*p[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zy(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==ri&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===na&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==nr&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ir&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:y,maxSamples:b}}function Oy(i){let t=this,e=null,n=0,r=!1,s=!1,o=new hr,a=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||r;return r=p,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let _=s?0:n,w=_*4,x=h.clippingState||null;l.value=x,x=u(g,p,w,d);for(let y=0;y!==w;++y)x[y]=e[y];h.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let h=d+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let w=0,x=d;w!==v;++w,x+=4)o.copy(f[w]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ky(i){let t=new WeakMap;function e(o,a){return a===ta?o.mapping=Js:a===Df&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ta||a===Df)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var oa=4,o1=[.125,.215,.35,.446,.526,.582],eo=20,dd=new Zs,a1=new oe,pd=null,md=0,gd=0,xd=!1,to=(1+Math.sqrt(5))/2,sa=1/to,l1=[new H(-to,sa,0),new H(to,sa,0),new H(-sa,0,to),new H(sa,0,to),new H(0,to,-sa),new H(0,to,sa),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Vy=new H,vu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=Vy}=s;pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pd,md,gd),this._renderer.xr.enabled=xd,t.scissorTest=!1,gu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ne,minFilter:Ne,generateMipmaps:!1,type:na,format:ri,colorSpace:Vs,depthBuffer:!1},r=c1(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=c1(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gy(s)),this._blurMaterial=Hy(s,t,e)}return r}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,dd)}_sceneToCubeUV(t,e,n,r,s){let l=new kn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(a1),f.toneMapping=Or,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new Be({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),m=new re(new yn,v),h=!1,_=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,h=!0):(v.color.copy(a1),h=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let y=this._cubeSize;gu(r,x*y,w>2?y:0,y,y),f.setRenderTarget(r),h&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Js||t.mapping===$s;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=u1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=f1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;gu(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,dd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=l1[(r-s-1)%l1.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new re(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*eo-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):eo;m>eo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${eo}`);let h=[],_=0;for(let A=0;A<eo;++A){let T=A/v,M=Math.exp(-T*T/2);h.push(M),A===0?_+=M:A<m&&(_+=2*M)}for(let A=0;A<h.length;A++)h[A]=h[A]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=g,p.mipInt.value=w-n;let x=this._sizeLods[r],y=3*x*(r>w-oa?r-w+oa:0),b=4*(this._cubeSize-x);gu(e,y,b,3*x,2*x),l.setRenderTarget(e),l.render(f,dd)}};function Gy(i){let t=[],e=[],n=[],r=i,s=i-oa+1+o1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-oa?l=o1[o-i+oa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,v=3,m=2,h=1,_=new Float32Array(v*g*d),w=new Float32Array(m*g*d),x=new Float32Array(h*g*d);for(let b=0;b<d;b++){let A=b%3*2/3-1,T=b>2?0:-1,M=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];_.set(M,v*g*b),w.set(p,m*g*b);let S=[b,b,b,b,b,b];x.set(S,h*g*b)}let y=new pe;y.setAttribute("position",new ve(_,v)),y.setAttribute("uv",new ve(w,m)),y.setAttribute("faceIndex",new ve(x,h)),t.push(y),r>oa&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function c1(i,t,e){let n=new Ni(i,t,e);return n.texture.mapping=Al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gu(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Hy(i,t,e){let n=new Float32Array(eo),r=new H(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:eo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function f1(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function u1(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zr,depthTest:!1,depthWrite:!1})}function Ed(){return`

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
	`}function Wy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ta||l===Df,u=l===Js||l===$s;if(c||u){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new vu(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new vu(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Xy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ho("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function qy(i,t,e,n){let r={},s=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(t.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let d in p)t.update(p[d],i.ARRAY_BUFFER)}function c(f){let p=[],d=f.index,g=f.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let w=0,x=_.length;w<x;w+=3){let y=_[w+0],b=_[w+1],A=_[w+2];p.push(y,b,b,A,A,y)}}else if(g!==void 0){let _=g.array;v=g.version;for(let w=0,x=_.length/3-1;w<x;w+=3){let y=w+0,b=w+1,A=w+2;p.push(y,b,b,A,A,y)}}else return;let m=new(ad(p)?hl:ul)(p,1);m.version=v;let h=s.get(f);h&&t.remove(h),s.set(f,m)}function u(f){let p=s.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Yy(i,t,e){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,s,p*o),e.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,p*o,g),e.update(d,n,g))}function u(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,g);let m=0;for(let h=0;h<g;h++)m+=d[h];e.update(m,n,1)}function f(p,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)c(p[h]/o,d[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,v,0,g);let h=0;for(let _=0;_<g;_++)h+=d[_]*v[_];e.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Zy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Jy(i,t,e){let n=new WeakMap,r=new ke;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let x=a.attributes.position.count*w,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*y*4*f),A=new cl(b,x,y,f);A.type=ir,A.needsUpdate=!0;let T=w*4;for(let S=0;S<f;S++){let I=m[S],E=h[S],C=_[S],R=x*y*4*S;for(let P=0;P<I.count;P++){let F=P*T;d===!0&&(r.fromBufferAttribute(I,P),b[R+F+0]=r.x,b[R+F+1]=r.y,b[R+F+2]=r.z,b[R+F+3]=0),g===!0&&(r.fromBufferAttribute(E,P),b[R+F+4]=r.x,b[R+F+5]=r.y,b[R+F+6]=r.z,b[R+F+7]=0),v===!0&&(r.fromBufferAttribute(C,P),b[R+F+8]=r.x,b[R+F+9]=r.y,b[R+F+10]=r.z,b[R+F+11]=C.itemSize===4?r.w:1)}}p={count:f,texture:A,size:new Kt(x,y)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function $y(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var I1=new Jn,h1=new Hs(1,1),P1=new cl,D1=new Kc,L1=new pl,d1=[],p1=[],m1=new Float32Array(16),g1=new Float32Array(9),x1=new Float32Array(4);function la(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=d1[r];if(s===void 0&&(s=new Float32Array(r),d1[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function In(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yu(i,t){let e=p1[t];e===void 0&&(e=new Int32Array(t),p1[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2fv(this.addr,t),In(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;i.uniform3fv(this.addr,t),In(e,t)}}function t3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4fv(this.addr,t),In(e,t)}}function e3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Rn(e,n))return;x1.set(n),i.uniformMatrix2fv(this.addr,!1,x1),In(e,n)}}function n3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Rn(e,n))return;g1.set(n),i.uniformMatrix3fv(this.addr,!1,g1),In(e,n)}}function i3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Rn(e,n))return;m1.set(n),i.uniformMatrix4fv(this.addr,!1,m1),In(e,n)}}function r3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2iv(this.addr,t),In(e,t)}}function o3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3iv(this.addr,t),In(e,t)}}function a3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4iv(this.addr,t),In(e,t)}}function l3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2uiv(this.addr,t),In(e,t)}}function f3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3uiv(this.addr,t),In(e,t)}}function u3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4uiv(this.addr,t),In(e,t)}}function h3(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(h1.compareFunction=rd,s=h1):s=I1,e.setTexture2D(t||s,r)}function d3(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||D1,r)}function p3(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||L1,r)}function m3(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||P1,r)}function g3(i){switch(i){case 5126:return Ky;case 35664:return jy;case 35665:return Qy;case 35666:return t3;case 35674:return e3;case 35675:return n3;case 35676:return i3;case 5124:case 35670:return r3;case 35667:case 35671:return s3;case 35668:case 35672:return o3;case 35669:case 35673:return a3;case 5125:return l3;case 36294:return c3;case 36295:return f3;case 36296:return u3;case 35678:case 36198:case 36298:case 36306:case 35682:return h3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}function x3(i,t){i.uniform1fv(this.addr,t)}function v3(i,t){let e=la(t,this.size,2);i.uniform2fv(this.addr,e)}function y3(i,t){let e=la(t,this.size,3);i.uniform3fv(this.addr,e)}function _3(i,t){let e=la(t,this.size,4);i.uniform4fv(this.addr,e)}function b3(i,t){let e=la(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M3(i,t){let e=la(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w3(i,t){let e=la(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S3(i,t){i.uniform1iv(this.addr,t)}function T3(i,t){i.uniform2iv(this.addr,t)}function A3(i,t){i.uniform3iv(this.addr,t)}function E3(i,t){i.uniform4iv(this.addr,t)}function C3(i,t){i.uniform1uiv(this.addr,t)}function R3(i,t){i.uniform2uiv(this.addr,t)}function I3(i,t){i.uniform3uiv(this.addr,t)}function P3(i,t){i.uniform4uiv(this.addr,t)}function D3(i,t,e){let n=this.cache,r=t.length,s=yu(e,r);Rn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||I1,s[o])}function L3(i,t,e){let n=this.cache,r=t.length,s=yu(e,r);Rn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||D1,s[o])}function U3(i,t,e){let n=this.cache,r=t.length,s=yu(e,r);Rn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||L1,s[o])}function F3(i,t,e){let n=this.cache,r=t.length,s=yu(e,r);Rn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||P1,s[o])}function N3(i){switch(i){case 5126:return x3;case 35664:return v3;case 35665:return y3;case 35666:return _3;case 35674:return b3;case 35675:return M3;case 35676:return w3;case 5124:case 35670:return S3;case 35667:case 35671:return T3;case 35668:case 35672:return A3;case 35669:case 35673:return E3;case 5125:return C3;case 36294:return R3;case 36295:return I3;case 36296:return P3;case 35678:case 36198:case 36298:case 36306:case 35682:return D3;case 35679:case 36299:case 36307:return L3;case 35680:case 36300:case 36308:case 36293:return U3;case 36289:case 36303:case 36311:case 36292:return F3}}var yd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g3(e.type)}},_d=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N3(e.type)}},bd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},vd=/(\w+)(\])?(\[|\.)?/g;function v1(i,t){i.seq.push(t),i.map[t.id]=t}function B3(i,t,e){let n=i.name,r=n.length;for(vd.lastIndex=0;;){let s=vd.exec(n),o=vd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){v1(e,c===void 0?new yd(a,i,t):new _d(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new bd(a),v1(e,f)),e=f}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);B3(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function y1(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var z3=37297,O3=0;function k3(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var _1=new Me;function V3(i){Oe._getMatrix(_1,Oe.workingColorSpace,i);let t=`mat3( ${_1.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case al:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function b1(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+k3(i.getShaderSource(t),a)}else return s}function G3(i,t){let e=V3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H3(i,t){let e;switch(t){case N0:e="Linear";break;case B0:e="Reinhard";break;case z0:e="Cineon";break;case O0:e="ACESFilmic";break;case V0:e="AgX";break;case G0:e="Neutral";break;case k0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xu=new H;function W3(){Oe.getLuminanceCoefficients(xu);let i=xu.x.toFixed(4),t=xu.y.toFixed(4),e=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function q3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ll(i){return i!==""}function M1(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function w1(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(Z3,$3)}var J3=new Map;function $3(i,t){let e=Te[t];if(e===void 0){let n=J3.get(t);if(n!==void 0)e=Te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Md(e)}var K3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S1(i){return i.replace(K3,j3)}function j3(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function T1(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Q3(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===m0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gr&&(t="SHADOWMAP_TYPE_VSM"),t}function t_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case $s:t="ENVMAP_TYPE_CUBE";break;case Al:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$s&&(t="ENVMAP_MODE_REFRACTION"),t}function n_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pf:t="ENVMAP_BLENDING_MULTIPLY";break;case U0:t="ENVMAP_BLENDING_MIX";break;case F0:t="ENVMAP_BLENDING_ADD";break}return t}function i_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function r_(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q3(e),c=t_(e),u=e_(e),f=n_(e),p=i_(e),d=X3(e),g=q3(s),v=r.createProgram(),m,h,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ll).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ll).join(`
`),h.length>0&&(h+=`
`)):(m=[T1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),h=[T1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Or?"#define TONE_MAPPING":"",e.toneMapping!==Or?Te.tonemapping_pars_fragment:"",e.toneMapping!==Or?H3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,G3("linearToOutputTexel",e.outputColorSpace),W3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ll).join(`
`)),o=Md(o),o=M1(o,e),o=w1(o,e),a=Md(a),a=M1(a,e),a=w1(a,e),o=S1(o),a=S1(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=_+m+o,x=_+h+a,y=y1(r,r.VERTEX_SHADER,w),b=y1(r,r.FRAGMENT_SHADER,x);r.attachShader(v,y),r.attachShader(v,b),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(I){if(i.debug.checkShaderErrors){let E=r.getProgramInfoLog(v)||"",C=r.getShaderInfoLog(y)||"",R=r.getShaderInfoLog(b)||"",P=E.trim(),F=C.trim(),V=R.trim(),B=!0,tt=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,b);else{let k=b1(r,y,"vertex"),G=b1(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+k+`
`+G)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(F===""||V==="")&&(tt=!1);tt&&(I.diagnostics={runnable:B,programLog:P,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:h}})}r.deleteShader(y),r.deleteShader(b),T=new aa(r,v),M=Y3(r,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,z3)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O3++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=b,this}var s_=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sd(t),e.set(t,n)),n}},Sd=class{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}};function o_(i,t,e,n,r,s,o){let a=new fl,l=new wd,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,I,E,C){let R=E.fog,P=C.geometry,F=M.isMeshStandardMaterial?E.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||F),B=V&&V.mapping===Al?V.image.height:null,tt=g[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let k=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,G=k!==void 0?k.length:0,q=0;P.morphAttributes.position!==void 0&&(q=1),P.morphAttributes.normal!==void 0&&(q=2),P.morphAttributes.color!==void 0&&(q=3);let Z,ot,K,W;if(tt){let He=vr[tt];Z=He.vertexShader,ot=He.fragmentShader}else Z=M.vertexShader,ot=M.fragmentShader,l.update(M),K=l.getVertexShaderID(M),W=l.getFragmentShaderID(M);let O=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),dt=C.isInstancedMesh===!0,Mt=C.isBatchedMesh===!0,Dt=!!M.map,pt=!!M.matcap,L=!!V,ft=!!M.aoMap,vt=!!M.lightMap,Tt=!!M.bumpMap,_t=!!M.normalMap,Ft=!!M.displacementMap,Ut=!!M.emissiveMap,Rt=!!M.metalnessMap,ie=!!M.roughnessMap,zt=M.anisotropy>0,z=M.clearcoat>0,U=M.dispersion>0,it=M.iridescence>0,X=M.sheen>0,at=M.transmission>0,$=zt&&!!M.anisotropyMap,gt=z&&!!M.clearcoatMap,yt=z&&!!M.clearcoatNormalMap,At=z&&!!M.clearcoatRoughnessMap,j=it&&!!M.iridescenceMap,st=it&&!!M.iridescenceThicknessMap,bt=X&&!!M.sheenColorMap,$t=X&&!!M.sheenRoughnessMap,qt=!!M.specularMap,Ot=!!M.specularColorMap,ee=!!M.specularIntensityMap,nt=at&&!!M.transmissionMap,kt=at&&!!M.thicknessMap,Wt=!!M.gradientMap,Qt=!!M.alphaMap,Vt=M.alphaTest>0,Nt=!!M.alphaHash,le=!!M.extensions,ge=Or;M.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ge=i.toneMapping);let qe={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:ot,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&C._colorsTexture!==null,instancing:dt,instancingColor:dt&&C.instanceColor!==null,instancingMorph:dt&&C.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Vs,alphaToCoverage:!!M.alphaToCoverage,map:Dt,matcap:pt,envMap:L,envMapMode:L&&V.mapping,envMapCubeUVHeight:B,aoMap:ft,lightMap:vt,bumpMap:Tt,normalMap:_t,displacementMap:p&&Ft,emissiveMap:Ut,normalMapObjectSpace:_t&&M.normalMapType===q0,normalMapTangentSpace:_t&&M.normalMapType===pu,metalnessMap:Rt,roughnessMap:ie,anisotropy:zt,anisotropyMap:$,clearcoat:z,clearcoatMap:gt,clearcoatNormalMap:yt,clearcoatRoughnessMap:At,dispersion:U,iridescence:it,iridescenceMap:j,iridescenceThicknessMap:st,sheen:X,sheenColorMap:bt,sheenRoughnessMap:$t,specularMap:qt,specularColorMap:Ot,specularIntensityMap:ee,transmission:at,transmissionMap:nt,thicknessMap:kt,gradientMap:Wt,opaque:M.transparent===!1&&M.blending===Os&&M.alphaToCoverage===!1,alphaMap:Qt,alphaTest:Vt,alphaHash:Nt,combine:M.combine,mapUv:Dt&&v(M.map.channel),aoMapUv:ft&&v(M.aoMap.channel),lightMapUv:vt&&v(M.lightMap.channel),bumpMapUv:Tt&&v(M.bumpMap.channel),normalMapUv:_t&&v(M.normalMap.channel),displacementMapUv:Ft&&v(M.displacementMap.channel),emissiveMapUv:Ut&&v(M.emissiveMap.channel),metalnessMapUv:Rt&&v(M.metalnessMap.channel),roughnessMapUv:ie&&v(M.roughnessMap.channel),anisotropyMapUv:$&&v(M.anisotropyMap.channel),clearcoatMapUv:gt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:yt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:st&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:$t&&v(M.sheenRoughnessMap.channel),specularMapUv:qt&&v(M.specularMap.channel),specularColorMapUv:Ot&&v(M.specularColorMap.channel),specularIntensityMapUv:ee&&v(M.specularIntensityMap.channel),transmissionMapUv:nt&&v(M.transmissionMap.channel),thicknessMapUv:kt&&v(M.thicknessMap.channel),alphaMapUv:Qt&&v(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_t||zt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Dt||Qt),fog:!!R,useFog:M.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:C.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Dt&&M.map.isVideoTexture===!0&&Oe.getTransfer(M.map.colorSpace)===je,decodeVideoTextureEmissive:Ut&&M.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(M.emissiveMap.colorSpace)===je,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===we,flipSided:M.side===Cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:le&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&M.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function h(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)S.push(I),S.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(_(S,M),w(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function w(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let S=g[M.type],I;if(S){let E=vr[S];I=i1.clone(E.uniforms)}else I=M.uniforms;return I}function y(M,S){let I;for(let E=0,C=u.length;E<C;E++){let R=u[E];if(R.cacheKey===S){I=R,++I.usedTimes;break}}return I===void 0&&(I=new r_(i,S,M,s),u.push(I)),I}function b(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:T}}function a_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function l_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function A1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function E1(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,p,d,g,v,m){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:p,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=d,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=v,h.group=m),t++,h}function a(f,p,d,g,v,m){let h=o(f,p,d,g,v,m);d.transmission>0?n.push(h):d.transparent===!0?r.push(h):e.push(h)}function l(f,p,d,g,v,m){let h=o(f,p,d,g,v,m);d.transmission>0?n.unshift(h):d.transparent===!0?r.unshift(h):e.unshift(h)}function c(f,p){e.length>1&&e.sort(f||l_),n.length>1&&n.sort(p||A1),r.length>1&&r.sort(p||A1)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function c_(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new E1,i.set(n,[o])):r>=s.length?(o=new E1,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function f_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new oe};break;case"SpotLight":e={position:new H,direction:new H,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function u_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h_=0;function d_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function p_(i){let t=new f_,e=u_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let r=new H,s=new Se,o=new Se;function a(c){let u=0,f=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,v=0,m=0,h=0,_=0,w=0,x=0,y=0,b=0,A=0;c.sort(d_);for(let M=0,S=c.length;M<S;M++){let I=c[M],E=I.color,C=I.intensity,R=I.distance,P=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=E.r*C,f+=E.g*C,p+=E.b*C;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],C);A++}else if(I.isDirectionalLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,B=e.get(I);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=F,d++}else if(I.isSpotLight){let F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(E).multiplyScalar(C),F.distance=R,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[v]=F;let V=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,V.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[v]=V.matrix,I.castShadow){let B=e.get(I);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=P,x++}v++}else if(I.isRectAreaLight){let F=t.get(I);F.color.copy(E).multiplyScalar(C),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=F,m++}else if(I.isPointLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let V=I.shadow,B=e.get(I);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=F,g++}else if(I.isHemisphereLight){let F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(C),F.groundColor.copy(I.groundColor).multiplyScalar(C),n.hemi[h]=F,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==h||T.numDirectionalShadows!==_||T.numPointShadows!==w||T.numSpotShadows!==x||T.numSpotMaps!==y||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,T.directionalLength=d,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=h,T.numDirectionalShadows=_,T.numPointShadows=w,T.numSpotShadows=x,T.numSpotMaps=y,T.numLightProbes=A,n.version=h_++)}function l(c,u){let f=0,p=0,d=0,g=0,v=0,m=u.matrixWorldInverse;for(let h=0,_=c.length;h<_;h++){let w=c[h];if(w.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(w.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function C1(i){let t=new p_(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function m_(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new C1(i),t.set(r,[a])):s>=o.length?(a=new C1(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function v_(i,t,e){let n=new $o,r=new Kt,s=new Kt,o=new ke,a=new uf({depthPacking:X0}),l=new hf,c={},u=e.maxTextureSize,f={[er]:Cn,[Cn]:er,[we]:we},p=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:g_,fragmentShader:x_}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new re(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let h=this.type;this.render=function(b,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),E=i.state;E.setBlending(zr),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let C=h!==gr&&this.type===gr,R=h===gr&&this.type!==gr;for(let P=0,F=b.length;P<F;P++){let V=b[P],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let tt=B.getFrameExtents();if(r.multiply(tt),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/tt.x),r.x=s.x*tt.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/tt.y),r.y=s.y*tt.y,B.mapSize.y=s.y)),B.map===null||C===!0||R===!0){let G=this.type!==gr?{minFilter:fi,magFilter:fi}:{};B.map!==null&&B.map.dispose(),B.map=new Ni(r.x,r.y,G),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let k=B.getViewportCount();for(let G=0;G<k;G++){let q=B.getViewport(G);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),E.viewport(o),B.updateMatrices(V,G),n=B.getFrustum(),x(A,T,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===gr&&_(B,T),B.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,I)};function _(b,A){let T=t.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ni(r.x,r.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,T,p,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,T,d,v,null)}function w(b,A,T,M){let S=null,I=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)S=I;else if(S=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let E=S.uuid,C=A.uuid,R=c[E];R===void 0&&(R={},c[E]=R);let P=R[C];P===void 0&&(P=S.clone(),R[C]=P,A.addEventListener("dispose",y)),S=P}if(S.visible=A.visible,S.wireframe=A.wireframe,M===gr?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let E=i.properties.get(S);E.light=T}return S}function x(b,A,T,M,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===gr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let C=t.update(b),R=b.material;if(Array.isArray(R)){let P=C.groups;for(let F=0,V=P.length;F<V;F++){let B=P[F],tt=R[B.materialIndex];if(tt&&tt.visible){let k=w(b,tt,M,S);b.onBeforeShadow(i,b,A,T,C,k,B),i.renderBufferDirect(T,null,C,k,b,B),b.onAfterShadow(i,b,A,T,C,k,B)}}}else if(R.visible){let P=w(b,R,M,S);b.onBeforeShadow(i,b,A,T,C,P,null),i.renderBufferDirect(T,null,C,P,b,null),b.onAfterShadow(i,b,A,T,C,P,null)}}let E=b.children;for(let C=0,R=E.length;C<R;C++)x(E[C],A,T,M,S)}function y(b){b.target.removeEventListener("dispose",y);for(let T in c){let M=c[T],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var y_={[Sf]:Tf,[Af]:Rf,[Ef]:If,[ks]:Cf,[Tf]:Sf,[Rf]:Af,[If]:Ef,[Cf]:ks};function __(i,t){function e(){let nt=!1,kt=new ke,Wt=null,Qt=new ke(0,0,0,0);return{setMask:function(Vt){Wt!==Vt&&!nt&&(i.colorMask(Vt,Vt,Vt,Vt),Wt=Vt)},setLocked:function(Vt){nt=Vt},setClear:function(Vt,Nt,le,ge,qe){qe===!0&&(Vt*=ge,Nt*=ge,le*=ge),kt.set(Vt,Nt,le,ge),Qt.equals(kt)===!1&&(i.clearColor(Vt,Nt,le,ge),Qt.copy(kt))},reset:function(){nt=!1,Wt=null,Qt.set(-1,0,0,0)}}}function n(){let nt=!1,kt=!1,Wt=null,Qt=null,Vt=null;return{setReversed:function(Nt){if(kt!==Nt){let le=t.get("EXT_clip_control");Nt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),kt=Nt;let ge=Vt;Vt=null,this.setClear(ge)}},getReversed:function(){return kt},setTest:function(Nt){Nt?O(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Nt){Wt!==Nt&&!nt&&(i.depthMask(Nt),Wt=Nt)},setFunc:function(Nt){if(kt&&(Nt=y_[Nt]),Qt!==Nt){switch(Nt){case Sf:i.depthFunc(i.NEVER);break;case Tf:i.depthFunc(i.ALWAYS);break;case Af:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Ef:i.depthFunc(i.EQUAL);break;case Cf:i.depthFunc(i.GEQUAL);break;case Rf:i.depthFunc(i.GREATER);break;case If:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Qt=Nt}},setLocked:function(Nt){nt=Nt},setClear:function(Nt){Vt!==Nt&&(kt&&(Nt=1-Nt),i.clearDepth(Nt),Vt=Nt)},reset:function(){nt=!1,Wt=null,Qt=null,Vt=null,kt=!1}}}function r(){let nt=!1,kt=null,Wt=null,Qt=null,Vt=null,Nt=null,le=null,ge=null,qe=null;return{setTest:function(He){nt||(He?O(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(He){kt!==He&&!nt&&(i.stencilMask(He),kt=He)},setFunc:function(He,Zi,Ri){(Wt!==He||Qt!==Zi||Vt!==Ri)&&(i.stencilFunc(He,Zi,Ri),Wt=He,Qt=Zi,Vt=Ri)},setOp:function(He,Zi,Ri){(Nt!==He||le!==Zi||ge!==Ri)&&(i.stencilOp(He,Zi,Ri),Nt=He,le=Zi,ge=Ri)},setLocked:function(He){nt=He},setClear:function(He){qe!==He&&(i.clearStencil(He),qe=He)},reset:function(){nt=!1,kt=null,Wt=null,Qt=null,Vt=null,Nt=null,le=null,ge=null,qe=null}}}let s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,d=[],g=null,v=!1,m=null,h=null,_=null,w=null,x=null,y=null,b=null,A=new oe(0,0,0),T=0,M=!1,S=null,I=null,E=null,C=null,R=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=V>=2);let tt=null,k={},G=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),Z=new ke().fromArray(G),ot=new ke().fromArray(q);function K(nt,kt,Wt,Qt){let Vt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(nt,Nt),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<Wt;le++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(kt,0,i.RGBA,1,1,Qt,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(kt+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return Nt}let W={};W[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(ks),Tt(!1),_t(Yh),O(i.CULL_FACE),ft(zr);function O(nt){u[nt]!==!0&&(i.enable(nt),u[nt]=!0)}function Q(nt){u[nt]!==!1&&(i.disable(nt),u[nt]=!1)}function dt(nt,kt){return f[nt]!==kt?(i.bindFramebuffer(nt,kt),f[nt]=kt,nt===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=kt),nt===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=kt),!0):!1}function Mt(nt,kt){let Wt=d,Qt=!1;if(nt){Wt=p.get(kt),Wt===void 0&&(Wt=[],p.set(kt,Wt));let Vt=nt.textures;if(Wt.length!==Vt.length||Wt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,le=Vt.length;Nt<le;Nt++)Wt[Nt]=i.COLOR_ATTACHMENT0+Nt;Wt.length=Vt.length,Qt=!0}}else Wt[0]!==i.BACK&&(Wt[0]=i.BACK,Qt=!0);Qt&&i.drawBuffers(Wt)}function Dt(nt){return g!==nt?(i.useProgram(nt),g=nt,!0):!1}let pt={[us]:i.FUNC_ADD,[x0]:i.FUNC_SUBTRACT,[v0]:i.FUNC_REVERSE_SUBTRACT};pt[y0]=i.MIN,pt[_0]=i.MAX;let L={[b0]:i.ZERO,[M0]:i.ONE,[w0]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[R0]:i.SRC_ALPHA_SATURATE,[E0]:i.DST_COLOR,[T0]:i.DST_ALPHA,[S0]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[C0]:i.ONE_MINUS_DST_COLOR,[A0]:i.ONE_MINUS_DST_ALPHA,[I0]:i.CONSTANT_COLOR,[P0]:i.ONE_MINUS_CONSTANT_COLOR,[D0]:i.CONSTANT_ALPHA,[L0]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(nt,kt,Wt,Qt,Vt,Nt,le,ge,qe,He){if(nt===zr){v===!0&&(Q(i.BLEND),v=!1);return}if(v===!1&&(O(i.BLEND),v=!0),nt!==g0){if(nt!==m||He!==M){if((h!==us||x!==us)&&(i.blendEquation(i.FUNC_ADD),h=us,x=us),He)switch(nt){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",nt);break}else switch(nt){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",nt);break}_=null,w=null,y=null,b=null,A.set(0,0,0),T=0,m=nt,M=He}return}Vt=Vt||kt,Nt=Nt||Wt,le=le||Qt,(kt!==h||Vt!==x)&&(i.blendEquationSeparate(pt[kt],pt[Vt]),h=kt,x=Vt),(Wt!==_||Qt!==w||Nt!==y||le!==b)&&(i.blendFuncSeparate(L[Wt],L[Qt],L[Nt],L[le]),_=Wt,w=Qt,y=Nt,b=le),(ge.equals(A)===!1||qe!==T)&&(i.blendColor(ge.r,ge.g,ge.b,qe),A.copy(ge),T=qe),m=nt,M=!1}function vt(nt,kt){nt.side===we?Q(i.CULL_FACE):O(i.CULL_FACE);let Wt=nt.side===Cn;kt&&(Wt=!Wt),Tt(Wt),nt.blending===Os&&nt.transparent===!1?ft(zr):ft(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),s.setMask(nt.colorWrite);let Qt=nt.stencilWrite;a.setTest(Qt),Qt&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),Ut(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(nt){S!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),S=nt)}function _t(nt){nt!==d0?(O(i.CULL_FACE),nt!==I&&(nt===Yh?i.cullFace(i.BACK):nt===p0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),I=nt}function Ft(nt){nt!==E&&(F&&i.lineWidth(nt),E=nt)}function Ut(nt,kt,Wt){nt?(O(i.POLYGON_OFFSET_FILL),(C!==kt||R!==Wt)&&(i.polygonOffset(kt,Wt),C=kt,R=Wt)):Q(i.POLYGON_OFFSET_FILL)}function Rt(nt){nt?O(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function ie(nt){nt===void 0&&(nt=i.TEXTURE0+P-1),tt!==nt&&(i.activeTexture(nt),tt=nt)}function zt(nt,kt,Wt){Wt===void 0&&(tt===null?Wt=i.TEXTURE0+P-1:Wt=tt);let Qt=k[Wt];Qt===void 0&&(Qt={type:void 0,texture:void 0},k[Wt]=Qt),(Qt.type!==nt||Qt.texture!==kt)&&(tt!==Wt&&(i.activeTexture(Wt),tt=Wt),i.bindTexture(nt,kt||W[nt]),Qt.type=nt,Qt.texture=kt)}function z(){let nt=k[tt];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function U(){try{i.compressedTexImage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function X(){try{i.texSubImage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function at(){try{i.texSubImage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function yt(){try{i.texStorage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function At(){try{i.texStorage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function j(){try{i.texImage2D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function st(){try{i.texImage3D(...arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function bt(nt){Z.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),Z.copy(nt))}function $t(nt){ot.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),ot.copy(nt))}function qt(nt,kt){let Wt=c.get(kt);Wt===void 0&&(Wt=new WeakMap,c.set(kt,Wt));let Qt=Wt.get(nt);Qt===void 0&&(Qt=i.getUniformBlockIndex(kt,nt.name),Wt.set(nt,Qt))}function Ot(nt,kt){let Qt=c.get(kt).get(nt);l.get(kt)!==Qt&&(i.uniformBlockBinding(kt,Qt,nt.__bindingPointIndex),l.set(kt,Qt))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},tt=null,k={},f={},p=new WeakMap,d=[],g=null,v=!1,m=null,h=null,_=null,w=null,x=null,y=null,b=null,A=new oe(0,0,0),T=0,M=!1,S=null,I=null,E=null,C=null,R=null,Z.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:O,disable:Q,bindFramebuffer:dt,drawBuffers:Mt,useProgram:Dt,setBlending:ft,setMaterial:vt,setFlipSided:Tt,setCullFace:_t,setLineWidth:Ft,setPolygonOffset:Ut,setScissorTest:Rt,activeTexture:ie,bindTexture:zt,unbindTexture:z,compressedTexImage2D:U,compressedTexImage3D:it,texImage2D:j,texImage3D:st,updateUBOMapping:qt,uniformBlockBinding:Ot,texStorage2D:yt,texStorage3D:At,texSubImage2D:X,texSubImage3D:at,compressedTexSubImage2D:$,compressedTexSubImage3D:gt,scissor:bt,viewport:$t,reset:ee}}function b_(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,u=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,U){return d?new OffscreenCanvas(z,U):Go("canvas")}function v(z,U,it){let X=1,at=zt(z);if((at.width>it||at.height>it)&&(X=it/Math.max(at.width,at.height)),X<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let $=Math.floor(X*at.width),gt=Math.floor(X*at.height);f===void 0&&(f=g($,gt));let yt=U?g($,gt):f;return yt.width=$,yt.height=gt,yt.getContext("2d").drawImage(z,0,0,$,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+$+"x"+gt+")."),yt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),z;return z}function m(z){return z.generateMipmaps}function h(z){i.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(z,U,it,X,at=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let $=U;if(U===i.RED&&(it===i.FLOAT&&($=i.R32F),it===i.HALF_FLOAT&&($=i.R16F),it===i.UNSIGNED_BYTE&&($=i.R8)),U===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&($=i.R8UI),it===i.UNSIGNED_SHORT&&($=i.R16UI),it===i.UNSIGNED_INT&&($=i.R32UI),it===i.BYTE&&($=i.R8I),it===i.SHORT&&($=i.R16I),it===i.INT&&($=i.R32I)),U===i.RG&&(it===i.FLOAT&&($=i.RG32F),it===i.HALF_FLOAT&&($=i.RG16F),it===i.UNSIGNED_BYTE&&($=i.RG8)),U===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&($=i.RG8UI),it===i.UNSIGNED_SHORT&&($=i.RG16UI),it===i.UNSIGNED_INT&&($=i.RG32UI),it===i.BYTE&&($=i.RG8I),it===i.SHORT&&($=i.RG16I),it===i.INT&&($=i.RG32I)),U===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&($=i.RGB8UI),it===i.UNSIGNED_SHORT&&($=i.RGB16UI),it===i.UNSIGNED_INT&&($=i.RGB32UI),it===i.BYTE&&($=i.RGB8I),it===i.SHORT&&($=i.RGB16I),it===i.INT&&($=i.RGB32I)),U===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&($=i.RGBA8UI),it===i.UNSIGNED_SHORT&&($=i.RGBA16UI),it===i.UNSIGNED_INT&&($=i.RGBA32UI),it===i.BYTE&&($=i.RGBA8I),it===i.SHORT&&($=i.RGBA16I),it===i.INT&&($=i.RGBA32I)),U===i.RGB&&(it===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),U===i.RGBA){let gt=at?al:Oe.getTransfer(X);it===i.FLOAT&&($=i.RGBA32F),it===i.HALF_FLOAT&&($=i.RGBA16F),it===i.UNSIGNED_BYTE&&($=gt===je?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(z,U){let it;return z?U===null||U===xr||U===ia?it=i.DEPTH24_STENCIL8:U===ir?it=i.DEPTH32F_STENCIL8:U===ea&&(it=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===xr||U===ia?it=i.DEPTH_COMPONENT24:U===ir?it=i.DEPTH_COMPONENT32F:U===ea&&(it=i.DEPTH_COMPONENT16),it}function y(z,U){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==fi&&z.minFilter!==Ne?Math.log2(Math.max(U.width,U.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?U.mipmaps.length:1}function b(z){let U=z.target;U.removeEventListener("dispose",b),T(U),U.isVideoTexture&&u.delete(U)}function A(z){let U=z.target;U.removeEventListener("dispose",A),S(U)}function T(z){let U=n.get(z);if(U.__webglInit===void 0)return;let it=z.source,X=p.get(it);if(X){let at=X[U.__cacheKey];at.usedTimes--,at.usedTimes===0&&M(z),Object.keys(X).length===0&&p.delete(it)}n.remove(z)}function M(z){let U=n.get(z);i.deleteTexture(U.__webglTexture);let it=z.source,X=p.get(it);delete X[U.__cacheKey],o.memory.textures--}function S(z){let U=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(U.__webglFramebuffer[X]))for(let at=0;at<U.__webglFramebuffer[X].length;at++)i.deleteFramebuffer(U.__webglFramebuffer[X][at]);else i.deleteFramebuffer(U.__webglFramebuffer[X]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[X])}else{if(Array.isArray(U.__webglFramebuffer))for(let X=0;X<U.__webglFramebuffer.length;X++)i.deleteFramebuffer(U.__webglFramebuffer[X]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let X=0;X<U.__webglColorRenderbuffer.length;X++)U.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[X]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let it=z.textures;for(let X=0,at=it.length;X<at;X++){let $=n.get(it[X]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(it[X])}n.remove(z)}let I=0;function E(){I=0}function C(){let z=I;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),I+=1,z}function R(z){let U=[];return U.push(z.wrapS),U.push(z.wrapT),U.push(z.wrapR||0),U.push(z.magFilter),U.push(z.minFilter),U.push(z.anisotropy),U.push(z.internalFormat),U.push(z.format),U.push(z.type),U.push(z.generateMipmaps),U.push(z.premultiplyAlpha),U.push(z.flipY),U.push(z.unpackAlignment),U.push(z.colorSpace),U.join()}function P(z,U){let it=n.get(z);if(z.isVideoTexture&&Rt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&it.__version!==z.version){let X=z.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(it,z,U);return}}else z.isExternalTexture&&(it.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+U)}function F(z,U){let it=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&it.__version!==z.version){W(it,z,U);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+U)}function V(z,U){let it=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&it.__version!==z.version){W(it,z,U);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+U)}function B(z,U){let it=n.get(z);if(z.version>0&&it.__version!==z.version){O(it,z,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+U)}let tt={[en]:i.REPEAT,[fs]:i.CLAMP_TO_EDGE,[dr]:i.MIRRORED_REPEAT},k={[fi]:i.NEAREST,[H0]:i.NEAREST_MIPMAP_NEAREST,[El]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[Lf]:i.LINEAR_MIPMAP_NEAREST,[rn]:i.LINEAR_MIPMAP_LINEAR},G={[Y0]:i.NEVER,[Q0]:i.ALWAYS,[Z0]:i.LESS,[rd]:i.LEQUAL,[J0]:i.EQUAL,[j0]:i.GEQUAL,[$0]:i.GREATER,[K0]:i.NOTEQUAL};function q(z,U){if(U.type===ir&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===Ne||U.magFilter===Lf||U.magFilter===El||U.magFilter===rn||U.minFilter===Ne||U.minFilter===Lf||U.minFilter===El||U.minFilter===rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,tt[U.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,tt[U.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,tt[U.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,k[U.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,k[U.minFilter]),U.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,G[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===fi||U.minFilter!==El&&U.minFilter!==rn||U.type===ir&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,r.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function Z(z,U){let it=!1;z.__webglInit===void 0&&(z.__webglInit=!0,U.addEventListener("dispose",b));let X=U.source,at=p.get(X);at===void 0&&(at={},p.set(X,at));let $=R(U);if($!==z.__cacheKey){at[$]===void 0&&(at[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),at[$].usedTimes++;let gt=at[z.__cacheKey];gt!==void 0&&(at[z.__cacheKey].usedTimes--,gt.usedTimes===0&&M(U)),z.__cacheKey=$,z.__webglTexture=at[$].texture}return it}function ot(z,U,it){return Math.floor(Math.floor(z/it)/U)}function K(z,U,it,X){let $=z.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,it,X,U.data);else{$.sort((st,bt)=>st.start-bt.start);let gt=0;for(let st=1;st<$.length;st++){let bt=$[gt],$t=$[st],qt=bt.start+bt.count,Ot=ot($t.start,U.width,4),ee=ot(bt.start,U.width,4);$t.start<=qt+1&&Ot===ee&&ot($t.start+$t.count-1,U.width,4)===Ot?bt.count=Math.max(bt.count,$t.start+$t.count-bt.start):(++gt,$[gt]=$t)}$.length=gt+1;let yt=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),j=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let st=0,bt=$.length;st<bt;st++){let $t=$[st],qt=Math.floor($t.start/4),Ot=Math.ceil($t.count/4),ee=qt%U.width,nt=Math.floor(qt/U.width),kt=Ot,Wt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(i.TEXTURE_2D,0,ee,nt,kt,Wt,it,X,U.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,yt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function W(z,U,it){let X=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(X=i.TEXTURE_3D);let at=Z(z,U),$=U.source;e.bindTexture(X,z.__webglTexture,i.TEXTURE0+it);let gt=n.get($);if($.version!==gt.__version||at===!0){e.activeTexture(i.TEXTURE0+it);let yt=Oe.getPrimaries(Oe.workingColorSpace),At=U.colorSpace===rr?null:Oe.getPrimaries(U.colorSpace),j=U.colorSpace===rr||yt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let st=v(U.image,!1,r.maxTextureSize);st=ie(U,st);let bt=s.convert(U.format,U.colorSpace),$t=s.convert(U.type),qt=w(U.internalFormat,bt,$t,U.colorSpace,U.isVideoTexture);q(X,U);let Ot,ee=U.mipmaps,nt=U.isVideoTexture!==!0,kt=gt.__version===void 0||at===!0,Wt=$.dataReady,Qt=y(U,st);if(U.isDepthTexture)qt=x(U.format===ra,U.type),kt&&(nt?e.texStorage2D(i.TEXTURE_2D,1,qt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,qt,st.width,st.height,0,bt,$t,null));else if(U.isDataTexture)if(ee.length>0){nt&&kt&&e.texStorage2D(i.TEXTURE_2D,Qt,qt,ee[0].width,ee[0].height);for(let Vt=0,Nt=ee.length;Vt<Nt;Vt++)Ot=ee[Vt],nt?Wt&&e.texSubImage2D(i.TEXTURE_2D,Vt,0,0,Ot.width,Ot.height,bt,$t,Ot.data):e.texImage2D(i.TEXTURE_2D,Vt,qt,Ot.width,Ot.height,0,bt,$t,Ot.data);U.generateMipmaps=!1}else nt?(kt&&e.texStorage2D(i.TEXTURE_2D,Qt,qt,st.width,st.height),Wt&&K(U,st,bt,$t)):e.texImage2D(i.TEXTURE_2D,0,qt,st.width,st.height,0,bt,$t,st.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){nt&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,qt,ee[0].width,ee[0].height,st.depth);for(let Vt=0,Nt=ee.length;Vt<Nt;Vt++)if(Ot=ee[Vt],U.format!==ri)if(bt!==null)if(nt){if(Wt)if(U.layerUpdates.size>0){let le=hd(Ot.width,Ot.height,U.format,U.type);for(let ge of U.layerUpdates){let qe=Ot.data.subarray(ge*le/Ot.data.BYTES_PER_ELEMENT,(ge+1)*le/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Vt,0,0,ge,Ot.width,Ot.height,1,bt,qe)}U.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Vt,0,0,0,Ot.width,Ot.height,st.depth,bt,Ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Vt,qt,Ot.width,Ot.height,st.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Vt,0,0,0,Ot.width,Ot.height,st.depth,bt,$t,Ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Vt,qt,Ot.width,Ot.height,st.depth,0,bt,$t,Ot.data)}else{nt&&kt&&e.texStorage2D(i.TEXTURE_2D,Qt,qt,ee[0].width,ee[0].height);for(let Vt=0,Nt=ee.length;Vt<Nt;Vt++)Ot=ee[Vt],U.format!==ri?bt!==null?nt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Vt,0,0,Ot.width,Ot.height,bt,Ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Vt,qt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?Wt&&e.texSubImage2D(i.TEXTURE_2D,Vt,0,0,Ot.width,Ot.height,bt,$t,Ot.data):e.texImage2D(i.TEXTURE_2D,Vt,qt,Ot.width,Ot.height,0,bt,$t,Ot.data)}else if(U.isDataArrayTexture)if(nt){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,qt,st.width,st.height,st.depth),Wt)if(U.layerUpdates.size>0){let Vt=hd(st.width,st.height,U.format,U.type);for(let Nt of U.layerUpdates){let le=st.data.subarray(Nt*Vt/st.data.BYTES_PER_ELEMENT,(Nt+1)*Vt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Nt,st.width,st.height,1,bt,$t,le)}U.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,bt,$t,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,st.width,st.height,st.depth,0,bt,$t,st.data);else if(U.isData3DTexture)nt?(kt&&e.texStorage3D(i.TEXTURE_3D,Qt,qt,st.width,st.height,st.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,bt,$t,st.data)):e.texImage3D(i.TEXTURE_3D,0,qt,st.width,st.height,st.depth,0,bt,$t,st.data);else if(U.isFramebufferTexture){if(kt)if(nt)e.texStorage2D(i.TEXTURE_2D,Qt,qt,st.width,st.height);else{let Vt=st.width,Nt=st.height;for(let le=0;le<Qt;le++)e.texImage2D(i.TEXTURE_2D,le,qt,Vt,Nt,0,bt,$t,null),Vt>>=1,Nt>>=1}}else if(ee.length>0){if(nt&&kt){let Vt=zt(ee[0]);e.texStorage2D(i.TEXTURE_2D,Qt,qt,Vt.width,Vt.height)}for(let Vt=0,Nt=ee.length;Vt<Nt;Vt++)Ot=ee[Vt],nt?Wt&&e.texSubImage2D(i.TEXTURE_2D,Vt,0,0,bt,$t,Ot):e.texImage2D(i.TEXTURE_2D,Vt,qt,bt,$t,Ot);U.generateMipmaps=!1}else if(nt){if(kt){let Vt=zt(st);e.texStorage2D(i.TEXTURE_2D,Qt,qt,Vt.width,Vt.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,$t,st)}else e.texImage2D(i.TEXTURE_2D,0,qt,bt,$t,st);m(U)&&h(X),gt.__version=$.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function O(z,U,it){if(U.image.length!==6)return;let X=Z(z,U),at=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+it);let $=n.get(at);if(at.version!==$.__version||X===!0){e.activeTexture(i.TEXTURE0+it);let gt=Oe.getPrimaries(Oe.workingColorSpace),yt=U.colorSpace===rr?null:Oe.getPrimaries(U.colorSpace),At=U.colorSpace===rr||gt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let j=U.isCompressedTexture||U.image[0].isCompressedTexture,st=U.image[0]&&U.image[0].isDataTexture,bt=[];for(let Nt=0;Nt<6;Nt++)!j&&!st?bt[Nt]=v(U.image[Nt],!0,r.maxCubemapSize):bt[Nt]=st?U.image[Nt].image:U.image[Nt],bt[Nt]=ie(U,bt[Nt]);let $t=bt[0],qt=s.convert(U.format,U.colorSpace),Ot=s.convert(U.type),ee=w(U.internalFormat,qt,Ot,U.colorSpace),nt=U.isVideoTexture!==!0,kt=$.__version===void 0||X===!0,Wt=at.dataReady,Qt=y(U,$t);q(i.TEXTURE_CUBE_MAP,U);let Vt;if(j){nt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,ee,$t.width,$t.height);for(let Nt=0;Nt<6;Nt++){Vt=bt[Nt].mipmaps;for(let le=0;le<Vt.length;le++){let ge=Vt[le];U.format!==ri?qt!==null?nt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le,0,0,ge.width,ge.height,qt,ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le,ee,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le,0,0,ge.width,ge.height,qt,Ot,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le,ee,ge.width,ge.height,0,qt,Ot,ge.data)}}}else{if(Vt=U.mipmaps,nt&&kt){Vt.length>0&&Qt++;let Nt=zt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,ee,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(st){nt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,bt[Nt].width,bt[Nt].height,qt,Ot,bt[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,ee,bt[Nt].width,bt[Nt].height,0,qt,Ot,bt[Nt].data);for(let le=0;le<Vt.length;le++){let qe=Vt[le].image[Nt].image;nt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le+1,0,0,qe.width,qe.height,qt,Ot,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le+1,ee,qe.width,qe.height,0,qt,Ot,qe.data)}}else{nt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,qt,Ot,bt[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,ee,qt,Ot,bt[Nt]);for(let le=0;le<Vt.length;le++){let ge=Vt[le];nt?Wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le+1,0,0,qt,Ot,ge.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le+1,ee,qt,Ot,ge.image[Nt])}}}m(U)&&h(i.TEXTURE_CUBE_MAP),$.__version=at.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function Q(z,U,it,X,at,$){let gt=s.convert(it.format,it.colorSpace),yt=s.convert(it.type),At=w(it.internalFormat,gt,yt,it.colorSpace),j=n.get(U),st=n.get(it);if(st.__renderTarget=U,!j.__hasExternalTextures){let bt=Math.max(1,U.width>>$),$t=Math.max(1,U.height>>$);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,$,At,bt,$t,U.depth,0,gt,yt,null):e.texImage2D(at,$,At,bt,$t,0,gt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),Ut(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,at,st.__webglTexture,0,Ft(U)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,at,st.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(z,U,it){if(i.bindRenderbuffer(i.RENDERBUFFER,z),U.depthBuffer){let X=U.depthTexture,at=X&&X.isDepthTexture?X.type:null,$=x(U.stencilBuffer,at),gt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=Ft(U);Ut(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,$,U.width,U.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,$,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,$,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,z)}else{let X=U.textures;for(let at=0;at<X.length;at++){let $=X[at],gt=s.convert($.format,$.colorSpace),yt=s.convert($.type),At=w($.internalFormat,gt,yt,$.colorSpace),j=Ft(U);it&&Ut(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,At,U.width,U.height):Ut(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,At,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,At,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(z,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(U.depthTexture);X.__renderTarget=U,(!X.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),P(U.depthTexture,0);let at=X.__webglTexture,$=Ft(U);if(U.depthTexture.format===ko)Ut(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(U.depthTexture.format===ra)Ut(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Dt(z){let U=n.get(z),it=z.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==z.depthTexture){let X=z.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),X){let at=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,X.removeEventListener("dispose",at)};X.addEventListener("dispose",at),U.__depthDisposeCallback=at}U.__boundDepthTexture=X}if(z.depthTexture&&!U.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");let X=z.texture.mipmaps;X&&X.length>0?Mt(U.__webglFramebuffer[0],z):Mt(U.__webglFramebuffer,z)}else if(it){U.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[X]),U.__webglDepthbuffer[X]===void 0)U.__webglDepthbuffer[X]=i.createRenderbuffer(),dt(U.__webglDepthbuffer[X],z,!1);else{let at=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=U.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,$)}}else{let X=z.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),dt(U.__webglDepthbuffer,z,!1);else{let at=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(z,U,it){let X=n.get(z);U!==void 0&&Q(X.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Dt(z)}function L(z){let U=z.texture,it=n.get(z),X=n.get(U);z.addEventListener("dispose",A);let at=z.textures,$=z.isWebGLCubeRenderTarget===!0,gt=at.length>1;if(gt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=U.version,o.memory.textures++),$){it.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(U.mipmaps&&U.mipmaps.length>0){it.__webglFramebuffer[yt]=[];for(let At=0;At<U.mipmaps.length;At++)it.__webglFramebuffer[yt][At]=i.createFramebuffer()}else it.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){it.__webglFramebuffer=[];for(let yt=0;yt<U.mipmaps.length;yt++)it.__webglFramebuffer[yt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(gt)for(let yt=0,At=at.length;yt<At;yt++){let j=n.get(at[yt]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Ut(z)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let yt=0;yt<at.length;yt++){let At=at[yt];it.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[yt]);let j=s.convert(At.format,At.colorSpace),st=s.convert(At.type),bt=w(At.internalFormat,j,st,At.colorSpace,z.isXRRenderTarget===!0),$t=Ft(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,bt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,it.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(it.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),q(i.TEXTURE_CUBE_MAP,U);for(let yt=0;yt<6;yt++)if(U.mipmaps&&U.mipmaps.length>0)for(let At=0;At<U.mipmaps.length;At++)Q(it.__webglFramebuffer[yt][At],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,At);else Q(it.__webglFramebuffer[yt],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(U)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let yt=0,At=at.length;yt<At;yt++){let j=at[yt],st=n.get(j),bt=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(bt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,st.__webglTexture),q(bt,j),Q(it.__webglFramebuffer,z,j,i.COLOR_ATTACHMENT0+yt,bt,0),m(j)&&h(bt)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(yt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,X.__webglTexture),q(yt,U),U.mipmaps&&U.mipmaps.length>0)for(let At=0;At<U.mipmaps.length;At++)Q(it.__webglFramebuffer[At],z,U,i.COLOR_ATTACHMENT0,yt,At);else Q(it.__webglFramebuffer,z,U,i.COLOR_ATTACHMENT0,yt,0);m(U)&&h(yt),e.unbindTexture()}z.depthBuffer&&Dt(z)}function ft(z){let U=z.textures;for(let it=0,X=U.length;it<X;it++){let at=U[it];if(m(at)){let $=_(z),gt=n.get(at).__webglTexture;e.bindTexture($,gt),h($),e.unbindTexture()}}}let vt=[],Tt=[];function _t(z){if(z.samples>0){if(Ut(z)===!1){let U=z.textures,it=z.width,X=z.height,at=i.COLOR_BUFFER_BIT,$=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(z),yt=U.length>1;if(yt)for(let j=0;j<U.length;j++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let At=z.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let j=0;j<U.length;j++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[j]);let st=n.get(U[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,it,X,0,0,it,X,at,i.NEAREST),l===!0&&(vt.length=0,Tt.length=0,vt.push(i.COLOR_ATTACHMENT0+j),z.depthBuffer&&z.resolveDepthBuffer===!1&&(vt.push($),Tt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let j=0;j<U.length;j++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,gt.__webglColorRenderbuffer[j]);let st=n.get(U[j]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let U=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Ft(z){return Math.min(r.maxSamples,z.samples)}function Ut(z){let U=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Rt(z){let U=o.render.frame;u.get(z)!==U&&(u.set(z,U),z.update())}function ie(z,U){let it=z.colorSpace,X=z.format,at=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||it!==Vs&&it!==rr&&(Oe.getTransfer(it)===je?(X!==ri||at!==nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),U}function zt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=E,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=pt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ut}function M_(i,t){function e(n,r=rr){let s,o=Oe.getTransfer(r);if(n===nr)return i.UNSIGNED_BYTE;if(n===Ff)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Uf)return i.INT;if(n===xr)return i.UNSIGNED_INT;if(n===ir)return i.FLOAT;if(n===na)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===ri)return i.RGBA;if(n===ko)return i.DEPTH_COMPONENT;if(n===ra)return i.DEPTH_STENCIL;if(n===Oi)return i.RED;if(n===Bf)return i.RED_INTEGER;if(n===Cl)return i.RG;if(n===zf)return i.RG_INTEGER;if(n===Of)return i.RGBA_INTEGER;if(n===Rl||n===Il||n===Pl||n===Dl)if(o===je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Il)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kf||n===Vf||n===Gf||n===Hf)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===kf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wf||n===Xf||n===qf)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wf||n===Xf)return o===je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yf||n===Zf||n===Jf||n===$f||n===Kf||n===jf||n===Qf||n===tu||n===eu||n===nu||n===iu||n===ru||n===su||n===ou)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$f)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eu)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nu)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===iu)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ru)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===su)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ou)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===au||n===lu||n===cu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===au)return o===je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fu||n===uu||n===hu||n===du)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===fu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===du)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ia?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:w_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends Fr{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Td,h={},_=e.getContextAttributes(),w=null,x=null,y=[],b=[],A=new Kt,T=null,M=new kn;M.viewport=new ke;let S=new kn;S.viewport=new ke;let I=[M,S],E=new wf,C=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let O=y[W];return O===void 0&&(O=new qo,y[W]=O),O.getTargetRaySpace()},this.getControllerGrip=function(W){let O=y[W];return O===void 0&&(O=new qo,y[W]=O),O.getGripSpace()},this.getHand=function(W){let O=y[W];return O===void 0&&(O=new qo,y[W]=O),O.getHandSpace()};function P(W){let O=b.indexOf(W.inputSource);if(O===-1)return;let Q=y[O];Q!==void 0&&(Q.update(W.inputSource,W.frame,c||o),Q.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",V);for(let W=0;W<y.length;W++){let O=b[W];O!==null&&(b[W]=null,y[W].disconnect(O))}C=null,R=null,m.reset();for(let W in h)delete h[W];t.setRenderTarget(w),d=null,p=null,f=null,r=null,x=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",F),r.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,dt=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=_.stencil?ra:ko,dt=_.stencil?ia:xr);let Dt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Dt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new Ni(p.textureWidth,p.textureHeight,{format:ri,type:nr,depthTexture:new Hs(p.textureWidth,p.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,Q),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ni(d.framebufferWidth,d.framebufferHeight,{format:ri,type:nr,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),K.setContext(r),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(W){for(let O=0;O<W.removed.length;O++){let Q=W.removed[O],dt=b.indexOf(Q);dt>=0&&(b[dt]=null,y[dt].disconnect(Q))}for(let O=0;O<W.added.length;O++){let Q=W.added[O],dt=b.indexOf(Q);if(dt===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=b.length){b.push(Q),dt=Dt;break}else if(b[Dt]===null){b[Dt]=Q,dt=Dt;break}if(dt===-1)break}let Mt=y[dt];Mt&&Mt.connect(Q)}}let B=new H,tt=new H;function k(W,O,Q){B.setFromMatrixPosition(O.matrixWorld),tt.setFromMatrixPosition(Q.matrixWorld);let dt=B.distanceTo(tt),Mt=O.projectionMatrix.elements,Dt=Q.projectionMatrix.elements,pt=Mt[14]/(Mt[10]-1),L=Mt[14]/(Mt[10]+1),ft=(Mt[9]+1)/Mt[5],vt=(Mt[9]-1)/Mt[5],Tt=(Mt[8]-1)/Mt[0],_t=(Dt[8]+1)/Dt[0],Ft=pt*Tt,Ut=pt*_t,Rt=dt/(-Tt+_t),ie=Rt*-Tt;if(O.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ie),W.translateZ(Rt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Mt[10]===-1)W.projectionMatrix.copy(O.projectionMatrix),W.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let zt=pt+Rt,z=L+Rt,U=Ft-ie,it=Ut+(dt-ie),X=ft*L/z*zt,at=vt*L/z*zt;W.projectionMatrix.makePerspective(U,it,X,at,zt,z),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function G(W,O){O===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(O.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let O=W.near,Q=W.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),E.near=S.near=M.near=O,E.far=S.far=M.far=Q,(C!==E.near||R!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,R=E.far),E.layers.mask=W.layers.mask|6,M.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;let dt=W.parent,Mt=E.cameras;G(E,dt);for(let Dt=0;Dt<Mt.length;Dt++)G(Mt[Dt],dt);Mt.length===2?k(E,M,S):E.projectionMatrix.copy(M.projectionMatrix),q(W,E,dt)};function q(W,O,Q){Q===null?W.matrix.copy(O.matrixWorld):(W.matrix.copy(Q.matrixWorld),W.matrix.invert(),W.matrix.multiply(O.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(O.projectionMatrix),W.projectionMatrixInverse.copy(O.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Vo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(W){return h[W]};let Z=null;function ot(W,O){if(u=O.getViewerPose(c||o),g=O,u!==null){let Q=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let dt=!1;Q.length!==E.cameras.length&&(E.cameras.length=0,dt=!0);for(let L=0;L<Q.length;L++){let ft=Q[L],vt=null;if(d!==null)vt=d.getViewport(ft);else{let _t=f.getViewSubImage(p,ft);vt=_t.viewport,L===0&&(t.setRenderTargetTextures(x,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(x))}let Tt=I[L];Tt===void 0&&(Tt=new kn,Tt.layers.enable(L),Tt.viewport=new ke,I[L]=Tt),Tt.matrix.fromArray(ft.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(ft.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(vt.x,vt.y,vt.width,vt.height),L===0&&(E.matrix.copy(Tt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),dt===!0&&E.cameras.push(Tt)}let Mt=r.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let L=f.getDepthInformation(Q[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let L=0;L<Q.length;L++){let ft=Q[L].camera;if(ft){let vt=h[ft];vt||(vt=new vl,h[ft]=vt);let Tt=f.getCameraImage(ft);vt.sourceTexture=Tt}}}}for(let Q=0;Q<y.length;Q++){let dt=b[Q],Mt=y[Q];dt!==null&&Mt!==void 0&&Mt.update(dt,O,c||o)}Z&&Z(W,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}let K=new R1;K.setAnimationLoop(ot),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},Qs=new Un,T_=new Se;function A_(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,ld(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,_,w,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),p(m,h),h.isMeshPhysicalMaterial&&d(m,h,x)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),v(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,_,w):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Cn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Cn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let _=t.get(h),w=_.envMap,x=_.envMapRotation;w&&(m.envMap.value=w,Qs.copy(x),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(Qs)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,_,w){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=w*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,_){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Cn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){let _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function E_(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let x=w.program;n.uniformBlockBinding(_,x)}function c(_,w){let x=r[_.id];x===void 0&&(g(_),x=u(_),r[_.id]=x,_.addEventListener("dispose",m));let y=w.program;n.updateUBOMapping(_,y);let b=t.render.frame;s[_.id]!==b&&(p(_),s[_.id]=b)}function u(_){let w=f();_.__bindingPointIndex=w;let x=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let w=r[_.id],x=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,A=x.length;b<A;b++){let T=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,S=T.length;M<S;M++){let I=T[M];if(d(I,b,M,y)===!0){let E=I.__offset,C=Array.isArray(I.value)?I.value:[I.value],R=0;for(let P=0;P<C.length;P++){let F=C[P],V=v(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,E+R,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,w,x,y){let b=_.value,A=w+"_"+x;if(y[A]===void 0)return typeof b=="number"||typeof b=="boolean"?y[A]=b:y[A]=b.clone(),!0;{let T=y[A];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return y[A]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(_){let w=_.uniforms,x=0,y=16;for(let A=0,T=w.length;A<T;A++){let M=Array.isArray(w[A])?w[A]:[w[A]];for(let S=0,I=M.length;S<I;S++){let E=M[S],C=Array.isArray(E.value)?E.value:[E.value];for(let R=0,P=C.length;R<P;R++){let F=C[R],V=v(F),B=x%y,tt=B%V.boundary,k=B+tt;x+=tt,k!==0&&y-k<V.storage&&(x+=y-k),E.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=x,x+=V.storage}}}let b=x%y;return b>0&&(x+=y-b),_.__size=x,_.__cache={},this}function v(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function m(_){let w=_.target;w.removeEventListener("dispose",m);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function h(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var Ul=class{constructor(t={}){let{canvas:e=t1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,h=null,_=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,y=!1;this._outputColorSpace=Ze;let b=0,A=0,T=null,M=-1,S=null,I=new ke,E=new ke,C=null,R=new oe(0),P=0,F=e.width,V=e.height,B=1,tt=null,k=null,G=new ke(0,0,F,V),q=new ke(0,0,F,V),Z=!1,ot=new $o,K=!1,W=!1,O=new Se,Q=new H,dt=new ke,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function pt(){return T===null?B:1}let L=n;function ft(D,J){return e.getContext(D,J)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),L===null){let J="webgl2";if(L=ft(J,D),L===null)throw ft(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let vt,Tt,_t,Ft,Ut,Rt,ie,zt,z,U,it,X,at,$,gt,yt,At,j,st,bt,$t,qt,Ot,ee;function nt(){vt=new Xy(L),vt.init(),qt=new M_(L,vt),Tt=new zy(L,vt,t,qt),_t=new __(L,vt),Tt.reversedDepthBuffer&&p&&_t.buffers.depth.setReversed(!0),Ft=new Zy(L),Ut=new a_,Rt=new b_(L,vt,_t,Ut,Tt,qt,Ft),ie=new ky(x),zt=new Wy(x),z=new tx(L),Ot=new Ny(L,z),U=new qy(L,z,Ft,Ot),it=new $y(L,U,z,Ft),st=new Jy(L,Tt,Rt),yt=new Oy(Ut),X=new o_(x,ie,zt,vt,Tt,Ot,yt),at=new A_(x,Ut),$=new c_,gt=new m_(vt),j=new Fy(x,ie,zt,_t,it,d,l),At=new v_(x,it,Tt),ee=new E_(L,Ft,Tt,_t),bt=new By(L,vt,Ft),$t=new Yy(L,vt,Ft),Ft.programs=X.programs,x.capabilities=Tt,x.extensions=vt,x.properties=Ut,x.renderLists=$,x.shadowMap=At,x.state=_t,x.info=Ft}nt();let kt=new Ad(x,L);this.xr=kt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let D=vt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=vt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(F,V,!1))},this.getSize=function(D){return D.set(F,V)},this.setSize=function(D,J,et=!0){if(kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=D,V=J,e.width=Math.floor(D*B),e.height=Math.floor(J*B),et===!0&&(e.style.width=D+"px",e.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(F*B,V*B).floor()},this.setDrawingBufferSize=function(D,J,et){F=D,V=J,B=et,e.width=Math.floor(D*et),e.height=Math.floor(J*et),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(I)},this.getViewport=function(D){return D.copy(G)},this.setViewport=function(D,J,et,ct){D.isVector4?G.set(D.x,D.y,D.z,D.w):G.set(D,J,et,ct),_t.viewport(I.copy(G).multiplyScalar(B).round())},this.getScissor=function(D){return D.copy(q)},this.setScissor=function(D,J,et,ct){D.isVector4?q.set(D.x,D.y,D.z,D.w):q.set(D,J,et,ct),_t.scissor(E.copy(q).multiplyScalar(B).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(D){_t.setScissorTest(Z=D)},this.setOpaqueSort=function(D){tt=D},this.setTransparentSort=function(D){k=D},this.getClearColor=function(D){return D.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,et=!0){let ct=0;if(D){let rt=!1;if(T!==null){let Lt=T.texture.format;rt=Lt===Of||Lt===zf||Lt===Bf}if(rt){let Lt=T.texture.type,Xt=Lt===nr||Lt===xr||Lt===ea||Lt===ia||Lt===Ff||Lt===Nf,Yt=j.getClearColor(),Zt=j.getClearAlpha(),ne=Yt.r,ce=Yt.g,ae=Yt.b;Xt?(g[0]=ne,g[1]=ce,g[2]=ae,g[3]=Zt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=ne,v[1]=ce,v[2]=ae,v[3]=Zt,L.clearBufferiv(L.COLOR,0,v))}else ct|=L.COLOR_BUFFER_BIT}J&&(ct|=L.DEPTH_BUFFER_BIT),et&&(ct|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),j.dispose(),$.dispose(),gt.dispose(),Ut.dispose(),ie.dispose(),zt.dispose(),it.dispose(),Ot.dispose(),ee.dispose(),X.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Ri),kt.removeEventListener("sessionend",cc),N.stop()};function Wt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Qt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let D=Ft.autoReset,J=At.enabled,et=At.autoUpdate,ct=At.needsUpdate,rt=At.type;nt(),Ft.autoReset=D,At.enabled=J,At.autoUpdate=et,At.needsUpdate=ct,At.type=rt}function Vt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Nt(D){let J=D.target;J.removeEventListener("dispose",Nt),le(J)}function le(D){ge(D),Ut.remove(D)}function ge(D){let J=Ut.get(D).programs;J!==void 0&&(J.forEach(function(et){X.releaseProgram(et)}),D.isShaderMaterial&&X.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,et,ct,rt,Lt){J===null&&(J=Mt);let Xt=rt.isMesh&&rt.matrixWorld.determinant()<0,Yt=Gt(D,J,et,ct,rt);_t.setMaterial(ct,Xt);let Zt=et.index,ne=1;if(ct.wireframe===!0){if(Zt=U.getWireframeAttribute(et),Zt===void 0)return;ne=2}let ce=et.drawRange,ae=et.attributes.position,_e=ce.start*ne,Ye=(ce.start+ce.count)*ne;Lt!==null&&(_e=Math.max(_e,Lt.start*ne),Ye=Math.min(Ye,(Lt.start+Lt.count)*ne)),Zt!==null?(_e=Math.max(_e,0),Ye=Math.min(Ye,Zt.count)):ae!=null&&(_e=Math.max(_e,0),Ye=Math.min(Ye,ae.count));let an=Ye-_e;if(an<0||an===1/0)return;Ot.setup(rt,ct,Yt,et,Zt);let Qe,We=bt;if(Zt!==null&&(Qe=z.get(Zt),We=$t,We.setIndex(Qe)),rt.isMesh)ct.wireframe===!0?(_t.setLineWidth(ct.wireframeLinewidth*pt()),We.setMode(L.LINES)):We.setMode(L.TRIANGLES);else if(rt.isLine){let ue=ct.linewidth;ue===void 0&&(ue=1),_t.setLineWidth(ue*pt()),rt.isLineSegments?We.setMode(L.LINES):rt.isLineLoop?We.setMode(L.LINE_LOOP):We.setMode(L.LINE_STRIP)}else rt.isPoints?We.setMode(L.POINTS):rt.isSprite&&We.setMode(L.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)Ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),We.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))We.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let ue=rt._multiDrawStarts,$e=rt._multiDrawCounts,Ce=rt._multiDrawCount,Wn=Zt?z.get(Zt).bytesPerElement:1,vo=Ut.get(ct).currentProgram.getUniforms();for(let gi=0;gi<Ce;gi++)vo.setValue(L,"_gl_DrawID",gi),We.render(ue[gi]/Wn,$e[gi])}else if(rt.isInstancedMesh)We.renderInstances(_e,an,rt.count);else if(et.isInstancedBufferGeometry){let ue=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,$e=Math.min(et.instanceCount,ue);We.renderInstances(_e,an,$e)}else We.render(_e,an)};function qe(D,J,et){D.transparent===!0&&D.side===we&&D.forceSinglePass===!1?(D.side=Cn,D.needsUpdate=!0,wt(D,J,et),D.side=er,D.needsUpdate=!0,wt(D,J,et),D.side=we):wt(D,J,et)}this.compile=function(D,J,et=null){et===null&&(et=D),h=gt.get(et),h.init(J),w.push(h),et.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(h.pushLight(rt),rt.castShadow&&h.pushShadow(rt))}),D!==et&&D.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(h.pushLight(rt),rt.castShadow&&h.pushShadow(rt))}),h.setupLights();let ct=new Set;return D.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Lt=rt.material;if(Lt)if(Array.isArray(Lt))for(let Xt=0;Xt<Lt.length;Xt++){let Yt=Lt[Xt];qe(Yt,et,rt),ct.add(Yt)}else qe(Lt,et,rt),ct.add(Lt)}),h=w.pop(),ct},this.compileAsync=function(D,J,et=null){let ct=this.compile(D,J,et);return new Promise(rt=>{function Lt(){if(ct.forEach(function(Xt){Ut.get(Xt).currentProgram.isReady()&&ct.delete(Xt)}),ct.size===0){rt(D);return}setTimeout(Lt,10)}vt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let He=null;function Zi(D){He&&He(D)}function Ri(){N.stop()}function cc(){N.start()}let N=new R1;N.setAnimationLoop(Zi),typeof self<"u"&&N.setContext(self),this.setAnimationLoop=function(D){He=D,kt.setAnimationLoop(D),D===null?N.stop():N.start()},kt.addEventListener("sessionstart",Ri),kt.addEventListener("sessionend",cc),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(J),J=kt.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,J,T),h=gt.get(D,w.length),h.init(J),w.push(h),O.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ot.setFromProjectionMatrix(O,tr,J.reversedDepth),W=this.localClippingEnabled,K=yt.init(this.clippingPlanes,W),m=$.get(D,_.length),m.init(),_.push(m),kt.enabled===!0&&kt.isPresenting===!0){let Lt=x.xr.getDepthSensingMesh();Lt!==null&&lt(Lt,J,-1/0,x.sortObjects)}lt(D,J,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(tt,k),Dt=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,Dt&&j.addToRenderList(m,D),this.info.render.frame++,K===!0&&yt.beginShadows();let et=h.state.shadowsArray;At.render(et,D,J),K===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=m.opaque,rt=m.transmissive;if(h.setupLights(),J.isArrayCamera){let Lt=J.cameras;if(rt.length>0)for(let Xt=0,Yt=Lt.length;Xt<Yt;Xt++){let Zt=Lt[Xt];mt(ct,rt,D,Zt)}Dt&&j.render(D);for(let Xt=0,Yt=Lt.length;Xt<Yt;Xt++){let Zt=Lt[Xt];Y(m,D,Zt,Zt.viewport)}}else rt.length>0&&mt(ct,rt,D,J),Dt&&j.render(D),Y(m,D,J);T!==null&&A===0&&(Rt.updateMultisampleRenderTarget(T),Rt.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(x,D,J),Ot.resetDefaultState(),M=-1,S=null,w.pop(),w.length>0?(h=w[w.length-1],K===!0&&yt.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function lt(D,J,et,ct){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)et=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)h.pushLight(D),D.castShadow&&h.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ot.intersectsSprite(D)){ct&&dt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(O);let Xt=it.update(D),Yt=D.material;Yt.visible&&m.push(D,Xt,Yt,et,dt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ot.intersectsObject(D))){let Xt=it.update(D),Yt=D.material;if(ct&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),dt.copy(D.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),dt.copy(Xt.boundingSphere.center)),dt.applyMatrix4(D.matrixWorld).applyMatrix4(O)),Array.isArray(Yt)){let Zt=Xt.groups;for(let ne=0,ce=Zt.length;ne<ce;ne++){let ae=Zt[ne],_e=Yt[ae.materialIndex];_e&&_e.visible&&m.push(D,Xt,_e,et,dt.z,ae)}}else Yt.visible&&m.push(D,Xt,Yt,et,dt.z,null)}}let Lt=D.children;for(let Xt=0,Yt=Lt.length;Xt<Yt;Xt++)lt(Lt[Xt],J,et,ct)}function Y(D,J,et,ct){let rt=D.opaque,Lt=D.transmissive,Xt=D.transparent;h.setupLightsView(et),K===!0&&yt.setGlobalState(x.clippingPlanes,et),ct&&_t.viewport(I.copy(ct)),rt.length>0&&ut(rt,J,et),Lt.length>0&&ut(Lt,J,et),Xt.length>0&&ut(Xt,J,et),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function mt(D,J,et,ct){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ct.id]===void 0&&(h.state.transmissionRenderTarget[ct.id]=new Ni(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?na:nr,minFilter:rn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));let Lt=h.state.transmissionRenderTarget[ct.id],Xt=ct.viewport||I;Lt.setSize(Xt.z*x.transmissionResolutionScale,Xt.w*x.transmissionResolutionScale);let Yt=x.getRenderTarget(),Zt=x.getActiveCubeFace(),ne=x.getActiveMipmapLevel();x.setRenderTarget(Lt),x.getClearColor(R),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear(),Dt&&j.render(et);let ce=x.toneMapping;x.toneMapping=Or;let ae=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),h.setupLightsView(ct),K===!0&&yt.setGlobalState(x.clippingPlanes,ct),ut(D,et,ct),Rt.updateMultisampleRenderTarget(Lt),Rt.updateRenderTargetMipmap(Lt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Ye=0,an=J.length;Ye<an;Ye++){let Qe=J[Ye],We=Qe.object,ue=Qe.geometry,$e=Qe.material,Ce=Qe.group;if($e.side===we&&We.layers.test(ct.layers)){let Wn=$e.side;$e.side=Cn,$e.needsUpdate=!0,xt(We,et,ct,ue,$e,Ce),$e.side=Wn,$e.needsUpdate=!0,_e=!0}}_e===!0&&(Rt.updateMultisampleRenderTarget(Lt),Rt.updateRenderTargetMipmap(Lt))}x.setRenderTarget(Yt,Zt,ne),x.setClearColor(R,P),ae!==void 0&&(ct.viewport=ae),x.toneMapping=ce}function ut(D,J,et){let ct=J.isScene===!0?J.overrideMaterial:null;for(let rt=0,Lt=D.length;rt<Lt;rt++){let Xt=D[rt],Yt=Xt.object,Zt=Xt.geometry,ne=Xt.group,ce=Xt.material;ce.allowOverride===!0&&ct!==null&&(ce=ct),Yt.layers.test(et.layers)&&xt(Yt,J,et,Zt,ce,ne)}}function xt(D,J,et,ct,rt,Lt){D.onBeforeRender(x,J,et,ct,rt,Lt),D.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),rt.onBeforeRender(x,J,et,ct,D,Lt),rt.transparent===!0&&rt.side===we&&rt.forceSinglePass===!1?(rt.side=Cn,rt.needsUpdate=!0,x.renderBufferDirect(et,J,ct,rt,D,Lt),rt.side=er,rt.needsUpdate=!0,x.renderBufferDirect(et,J,ct,rt,D,Lt),rt.side=we):x.renderBufferDirect(et,J,ct,rt,D,Lt),D.onAfterRender(x,J,et,ct,rt,Lt)}function wt(D,J,et){J.isScene!==!0&&(J=Mt);let ct=Ut.get(D),rt=h.state.lights,Lt=h.state.shadowsArray,Xt=rt.state.version,Yt=X.getParameters(D,rt.state,Lt,J,et),Zt=X.getProgramCacheKey(Yt),ne=ct.programs;ct.environment=D.isMeshStandardMaterial?J.environment:null,ct.fog=J.fog,ct.envMap=(D.isMeshStandardMaterial?zt:ie).get(D.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,ne===void 0&&(D.addEventListener("dispose",Nt),ne=new Map,ct.programs=ne);let ce=ne.get(Zt);if(ce!==void 0){if(ct.currentProgram===ce&&ct.lightsStateVersion===Xt)return te(D,Yt),ce}else Yt.uniforms=X.getUniforms(D),D.onBeforeCompile(Yt,x),ce=X.acquireProgram(Yt,Zt),ne.set(Zt,ce),ct.uniforms=Yt.uniforms;let ae=ct.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ae.clippingPlanes=yt.uniform),te(D,Yt),ct.needsLights=Ht(D),ct.lightsStateVersion=Xt,ct.needsLights&&(ae.ambientLightColor.value=rt.state.ambient,ae.lightProbe.value=rt.state.probe,ae.directionalLights.value=rt.state.directional,ae.directionalLightShadows.value=rt.state.directionalShadow,ae.spotLights.value=rt.state.spot,ae.spotLightShadows.value=rt.state.spotShadow,ae.rectAreaLights.value=rt.state.rectArea,ae.ltc_1.value=rt.state.rectAreaLTC1,ae.ltc_2.value=rt.state.rectAreaLTC2,ae.pointLights.value=rt.state.point,ae.pointLightShadows.value=rt.state.pointShadow,ae.hemisphereLights.value=rt.state.hemi,ae.directionalShadowMap.value=rt.state.directionalShadowMap,ae.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ae.spotShadowMap.value=rt.state.spotShadowMap,ae.spotLightMatrix.value=rt.state.spotLightMatrix,ae.spotLightMap.value=rt.state.spotLightMap,ae.pointShadowMap.value=rt.state.pointShadowMap,ae.pointShadowMatrix.value=rt.state.pointShadowMatrix),ct.currentProgram=ce,ct.uniformsList=null,ce}function ht(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=aa.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function te(D,J){let et=Ut.get(D);et.outputColorSpace=J.outputColorSpace,et.batching=J.batching,et.batchingColor=J.batchingColor,et.instancing=J.instancing,et.instancingColor=J.instancingColor,et.instancingMorph=J.instancingMorph,et.skinning=J.skinning,et.morphTargets=J.morphTargets,et.morphNormals=J.morphNormals,et.morphColors=J.morphColors,et.morphTargetsCount=J.morphTargetsCount,et.numClippingPlanes=J.numClippingPlanes,et.numIntersection=J.numClipIntersection,et.vertexAlphas=J.vertexAlphas,et.vertexTangents=J.vertexTangents,et.toneMapping=J.toneMapping}function Gt(D,J,et,ct,rt){J.isScene!==!0&&(J=Mt),Rt.resetTextureUnits();let Lt=J.fog,Xt=ct.isMeshStandardMaterial?J.environment:null,Yt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Vs,Zt=(ct.isMeshStandardMaterial?zt:ie).get(ct.envMap||Xt),ne=ct.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ce=!!et.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ae=!!et.morphAttributes.position,_e=!!et.morphAttributes.normal,Ye=!!et.morphAttributes.color,an=Or;ct.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(an=x.toneMapping);let Qe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,We=Qe!==void 0?Qe.length:0,ue=Ut.get(ct),$e=h.state.lights;if(K===!0&&(W===!0||D!==S)){let ni=D===S&&ct.id===M;yt.setState(ct,D,ni)}let Ce=!1;ct.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==$e.state.version||ue.outputColorSpace!==Yt||rt.isBatchedMesh&&ue.batching===!1||!rt.isBatchedMesh&&ue.batching===!0||rt.isBatchedMesh&&ue.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&ue.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&ue.instancing===!1||!rt.isInstancedMesh&&ue.instancing===!0||rt.isSkinnedMesh&&ue.skinning===!1||!rt.isSkinnedMesh&&ue.skinning===!0||rt.isInstancedMesh&&ue.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&ue.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&ue.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&ue.instancingMorph===!1&&rt.morphTexture!==null||ue.envMap!==Zt||ct.fog===!0&&ue.fog!==Lt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==yt.numPlanes||ue.numIntersection!==yt.numIntersection)||ue.vertexAlphas!==ne||ue.vertexTangents!==ce||ue.morphTargets!==ae||ue.morphNormals!==_e||ue.morphColors!==Ye||ue.toneMapping!==an||ue.morphTargetsCount!==We)&&(Ce=!0):(Ce=!0,ue.__version=ct.version);let Wn=ue.currentProgram;Ce===!0&&(Wn=wt(ct,J,rt));let vo=!1,gi=!1,Oa=!1,mn=Wn.getUniforms(),Ii=ue.uniforms;if(_t.useProgram(Wn.program)&&(vo=!0,gi=!0,Oa=!0),ct.id!==M&&(M=ct.id,gi=!0),vo||S!==D){_t.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),mn.setValue(L,"projectionMatrix",D.projectionMatrix),mn.setValue(L,"viewMatrix",D.matrixWorldInverse);let ci=mn.map.cameraPosition;ci!==void 0&&ci.setValue(L,Q.setFromMatrixPosition(D.matrixWorld)),Tt.logarithmicDepthBuffer&&mn.setValue(L,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&mn.setValue(L,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,gi=!0,Oa=!0)}if(rt.isSkinnedMesh){mn.setOptional(L,rt,"bindMatrix"),mn.setOptional(L,rt,"bindMatrixInverse");let ni=rt.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),mn.setValue(L,"boneTexture",ni.boneTexture,Rt))}rt.isBatchedMesh&&(mn.setOptional(L,rt,"batchingTexture"),mn.setValue(L,"batchingTexture",rt._matricesTexture,Rt),mn.setOptional(L,rt,"batchingIdTexture"),mn.setValue(L,"batchingIdTexture",rt._indirectTexture,Rt),mn.setOptional(L,rt,"batchingColorTexture"),rt._colorsTexture!==null&&mn.setValue(L,"batchingColorTexture",rt._colorsTexture,Rt));let Pi=et.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&st.update(rt,et,Wn),(gi||ue.receiveShadow!==rt.receiveShadow)&&(ue.receiveShadow=rt.receiveShadow,mn.setValue(L,"receiveShadow",rt.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Ii.envMap.value=Zt,Ii.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&J.environment!==null&&(Ii.envMapIntensity.value=J.environmentIntensity),gi&&(mn.setValue(L,"toneMappingExposure",x.toneMappingExposure),ue.needsLights&&St(Ii,Oa),Lt&&ct.fog===!0&&at.refreshFogUniforms(Ii,Lt),at.refreshMaterialUniforms(Ii,ct,B,V,h.state.transmissionRenderTarget[D.id]),aa.upload(L,ht(ue),Ii,Rt)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(aa.upload(L,ht(ue),Ii,Rt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&mn.setValue(L,"center",rt.center),mn.setValue(L,"modelViewMatrix",rt.modelViewMatrix),mn.setValue(L,"normalMatrix",rt.normalMatrix),mn.setValue(L,"modelMatrix",rt.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let ni=ct.uniformsGroups;for(let ci=0,sh=ni.length;ci<sh;ci++){let Rs=ni[ci];ee.update(Rs,Wn),ee.bind(Rs,Wn)}}return Wn}function St(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Ht(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,J,et){let ct=Ut.get(D);ct.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Ut.get(D.texture).__webglTexture=J,Ut.get(D.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:et,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,J){let et=Ut.get(D);et.__webglFramebuffer=J,et.__useDefaultFramebuffer=J===void 0};let Jt=L.createFramebuffer();this.setRenderTarget=function(D,J=0,et=0){T=D,b=J,A=et;let ct=!0,rt=null,Lt=!1,Xt=!1;if(D){let Zt=Ut.get(D);if(Zt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(L.FRAMEBUFFER,null),ct=!1;else if(Zt.__webglFramebuffer===void 0)Rt.setupRenderTarget(D);else if(Zt.__hasExternalTextures)Rt.rebindTextures(D,Ut.get(D.texture).__webglTexture,Ut.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ae=D.depthTexture;if(Zt.__boundDepthTexture!==ae){if(ae!==null&&Ut.has(ae)&&(D.width!==ae.image.width||D.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(D)}}let ne=D.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Xt=!0);let ce=Ut.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ce[J])?rt=ce[J][et]:rt=ce[J],Lt=!0):D.samples>0&&Rt.useMultisampledRTT(D)===!1?rt=Ut.get(D).__webglMultisampledFramebuffer:Array.isArray(ce)?rt=ce[et]:rt=ce,I.copy(D.viewport),E.copy(D.scissor),C=D.scissorTest}else I.copy(G).multiplyScalar(B).floor(),E.copy(q).multiplyScalar(B).floor(),C=Z;if(et!==0&&(rt=Jt),_t.bindFramebuffer(L.FRAMEBUFFER,rt)&&ct&&_t.drawBuffers(D,rt),_t.viewport(I),_t.scissor(E),_t.setScissorTest(C),Lt){let Zt=Ut.get(D.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+J,Zt.__webglTexture,et)}else if(Xt){let Zt=J;for(let ne=0;ne<D.textures.length;ne++){let ce=Ut.get(D.textures[ne]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ne,ce.__webglTexture,et,Zt)}}else if(D!==null&&et!==0){let Zt=Ut.get(D.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,et)}M=-1},this.readRenderTargetPixels=function(D,J,et,ct,rt,Lt,Xt,Yt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Ut.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Xt!==void 0&&(Zt=Zt[Xt]),Zt){_t.bindFramebuffer(L.FRAMEBUFFER,Zt);try{let ne=D.textures[Yt],ce=ne.format,ae=ne.type;if(!Tt.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-ct&&et>=0&&et<=D.height-rt&&(D.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Yt),L.readPixels(J,et,ct,rt,qt.convert(ce),qt.convert(ae),Lt))}finally{let ne=T!==null?Ut.get(T).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(D,J,et,ct,rt,Lt,Xt,Yt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Ut.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Xt!==void 0&&(Zt=Zt[Xt]),Zt)if(J>=0&&J<=D.width-ct&&et>=0&&et<=D.height-rt){_t.bindFramebuffer(L.FRAMEBUFFER,Zt);let ne=D.textures[Yt],ce=ne.format,ae=ne.type;if(!Tt.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.bufferData(L.PIXEL_PACK_BUFFER,Lt.byteLength,L.STREAM_READ),D.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Yt),L.readPixels(J,et,ct,rt,qt.convert(ce),qt.convert(ae),0);let Ye=T!==null?Ut.get(T).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,Ye);let an=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await e1(L,an,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Lt),L.deleteBuffer(_e),L.deleteSync(an),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,J=null,et=0){let ct=Math.pow(2,-et),rt=Math.floor(D.image.width*ct),Lt=Math.floor(D.image.height*ct),Xt=J!==null?J.x:0,Yt=J!==null?J.y:0;Rt.setTexture2D(D,0),L.copyTexSubImage2D(L.TEXTURE_2D,et,0,0,Xt,Yt,rt,Lt),_t.unbindTexture()};let Et=L.createFramebuffer(),Pt=L.createFramebuffer();this.copyTextureToTexture=function(D,J,et=null,ct=null,rt=0,Lt=null){Lt===null&&(rt!==0?(Ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=rt,rt=0):Lt=0);let Xt,Yt,Zt,ne,ce,ae,_e,Ye,an,Qe=D.isCompressedTexture?D.mipmaps[Lt]:D.image;if(et!==null)Xt=et.max.x-et.min.x,Yt=et.max.y-et.min.y,Zt=et.isBox3?et.max.z-et.min.z:1,ne=et.min.x,ce=et.min.y,ae=et.isBox3?et.min.z:0;else{let Pi=Math.pow(2,-rt);Xt=Math.floor(Qe.width*Pi),Yt=Math.floor(Qe.height*Pi),D.isDataArrayTexture?Zt=Qe.depth:D.isData3DTexture?Zt=Math.floor(Qe.depth*Pi):Zt=1,ne=0,ce=0,ae=0}ct!==null?(_e=ct.x,Ye=ct.y,an=ct.z):(_e=0,Ye=0,an=0);let We=qt.convert(J.format),ue=qt.convert(J.type),$e;J.isData3DTexture?(Rt.setTexture3D(J,0),$e=L.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Rt.setTexture2DArray(J,0),$e=L.TEXTURE_2D_ARRAY):(Rt.setTexture2D(J,0),$e=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,J.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,J.unpackAlignment);let Ce=L.getParameter(L.UNPACK_ROW_LENGTH),Wn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),vo=L.getParameter(L.UNPACK_SKIP_PIXELS),gi=L.getParameter(L.UNPACK_SKIP_ROWS),Oa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Qe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ne),L.pixelStorei(L.UNPACK_SKIP_ROWS,ce),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ae);let mn=D.isDataArrayTexture||D.isData3DTexture,Ii=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){let Pi=Ut.get(D),ni=Ut.get(J),ci=Ut.get(Pi.__renderTarget),sh=Ut.get(ni.__renderTarget);_t.bindFramebuffer(L.READ_FRAMEBUFFER,ci.__webglFramebuffer),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,sh.__webglFramebuffer);for(let Rs=0;Rs<Zt;Rs++)mn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(D).__webglTexture,rt,ae+Rs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(J).__webglTexture,Lt,an+Rs)),L.blitFramebuffer(ne,ce,Xt,Yt,_e,Ye,Xt,Yt,L.DEPTH_BUFFER_BIT,L.NEAREST);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(rt!==0||D.isRenderTargetTexture||Ut.has(D)){let Pi=Ut.get(D),ni=Ut.get(J);_t.bindFramebuffer(L.READ_FRAMEBUFFER,Et),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pt);for(let ci=0;ci<Zt;ci++)mn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pi.__webglTexture,rt,ae+ci):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pi.__webglTexture,rt),Ii?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ni.__webglTexture,Lt,an+ci):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ni.__webglTexture,Lt),rt!==0?L.blitFramebuffer(ne,ce,Xt,Yt,_e,Ye,Xt,Yt,L.COLOR_BUFFER_BIT,L.NEAREST):Ii?L.copyTexSubImage3D($e,Lt,_e,Ye,an+ci,ne,ce,Xt,Yt):L.copyTexSubImage2D($e,Lt,_e,Ye,ne,ce,Xt,Yt);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ii?D.isDataTexture||D.isData3DTexture?L.texSubImage3D($e,Lt,_e,Ye,an,Xt,Yt,Zt,We,ue,Qe.data):J.isCompressedArrayTexture?L.compressedTexSubImage3D($e,Lt,_e,Ye,an,Xt,Yt,Zt,We,Qe.data):L.texSubImage3D($e,Lt,_e,Ye,an,Xt,Yt,Zt,We,ue,Qe):D.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Lt,_e,Ye,Xt,Yt,We,ue,Qe.data):D.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Lt,_e,Ye,Qe.width,Qe.height,We,Qe.data):L.texSubImage2D(L.TEXTURE_2D,Lt,_e,Ye,Xt,Yt,We,ue,Qe);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ce),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Wn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,vo),L.pixelStorei(L.UNPACK_SKIP_ROWS,gi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oa),Lt===0&&J.generateMipmaps&&L.generateMipmap($e),_t.unbindTexture()},this.initRenderTarget=function(D){Ut.get(D).__webglFramebuffer===void 0&&Rt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Rt.setTextureCube(D,0):D.isData3DTexture?Rt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Rt.setTexture2DArray(D,0):Rt.setTexture2D(D,0),_t.unbindTexture()},this.resetState=function(){b=0,A=0,T=null,_t.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Cd=[[.64,.952,-1.827],[.737,1.069,-2.033],[.612,.881,-1.987],[.523,.99,-2.12]],C_=[.64,.832,-1.827],R_=[.665,1.113,-2.12],I_=[.53,.924,-2.118];function Rd(i,t){return i===0&&(t===1||t===3)?C_:i===3?t===2?I_:t===1||t===4?R_:Cd[3]:Cd[i]||Cd[0]}function Id(i,t,e=Ct){let n=i.y-e(i.x,-i.z);for(let r=1;r<=16;r++){let s=i.y+t.y*r+.055*r-e(i.x+t.x*r,-i.z-t.z*r);if(s<0)return Math.min(16,r+1+Math.max(0,n)/(Math.max(0,n)-s));n=s}return 16}function U1(i,t,e){let n=new ln,r=new ui(1,1,1,12,1,!1);n.setIndex(r.index),n.setAttribute("position",r.attributes.position);let s=()=>new ze(new Float32Array(80),4).setUsage(ye),o=s(),a=s();n.setAttribute("origin",o),n.setAttribute("beam",a);let l={surface:{value:t},noiseMap:{value:e},project:{value:new Se},scale:{value:new Kt},wind:{value:0}},c=new xe({uniforms:l,transparent:!0,depthWrite:!1,depthTest:!1,side:Cn,vertexShader:`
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
   }`}),u=new re(n,c);u.name="Headlight shafts",u.frustumCulled=!1,u.visible=!1,u.renderOrder=1,i.add(u);let f=new H,p=new H;return(d,g,v,m,h,_)=>{if(u.visible=!1,!g||g.strength<=0)return;l.project.value.copy(d.projectionMatrix),l.scale.value.set(1/h,1/_),l.wind.value=g.direction*g.age;let w=0;for(let x of v.list){let y=m[x.i];if(!y?.group.visible||x.out||x.reboot||x.done)continue;let b=y.shell.matrixWorld,[A,T,M]=Rd(v.series,x.model);for(let S of[-1,1]){f.set(A*S,T,M).applyMatrix4(b);let I=d.position.distanceTo(f);if(I>47)continue;p.set(S*.116,-.077,-1).transformDirection(b);let E=Id(f,p);if(f.applyMatrix4(d.matrixWorldInverse),p.transformDirection(d.matrixWorldInverse),f.z>1&&f.z+E*p.z>3)continue;let C=(1-ki.smoothstep(I,12,47))*Math.sqrt(g.strength);o.setXYZW(w,f.x,f.y,f.z,C),a.setXYZW(w++,p.x,p.y,p.z,E)}}n.instanceCount=w,u.visible=w>0,w&&(o.needsUpdate=a.needsUpdate=!0)}}var F1=[[.72,1.17,1.775],[.737,1.077,1.993],[.851,1.063,1.954],[.63,1.075,1.952]],P_=[.69,1.258,2.055],D_=[.68,1.012,1.961];function L_(i,t){if(i===3){if(t===1||t===4)return P_;if(t===2)return D_}return F1[i]||F1[0]}function N1(i,t){let e=new ln,n=new De(2,2);e.setIndex(n.index),e.setAttribute("position",n.attributes.position);let r=new ze(new Float32Array(80),4).setUsage(ye),s=new ze(new Float32Array(80),4).setUsage(ye);e.setAttribute("lamp",r),e.setAttribute("styleData",s);let o=new xe({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{surface:{value:t}},vertexShader:`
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
    gl_FragColor=vec4(red+heat*vec3(0.,.23,.091),alpha);
    #include <colorspace_fragment>
   }`}),a=new re(e,o);a.frustumCulled=!1,a.name="Storm tail lamps",a.visible=!1,i.add(a);let l=new H,c=new H,u=new Se;return(f,p,d,g,v,m,h)=>{if(a.visible=!1,!p||p.strength<=0)return;let _=0,w=.5*h*f.projectionMatrix.elements[5];for(let x of d.list){let y=v[x.i];if(x===g||!y?.group.visible||x.out||x.reboot||x.done)continue;let b=y.shell;c.copy(f.position).applyMatrix4(u.copy(b.matrixWorld).invert());let A=ki.smoothstep(c.z/Math.max(.01,c.length()),.21,.76);if(A<=0||c.z<2.1)continue;let[T,M,S]=L_(d.series,x.model);for(let I of[-1,1]){l.set(I*T,M,S).applyMatrix4(b.matrixWorld).applyMatrix4(f.matrixWorldInverse);let E=-l.z;if(E<1||E>66||(l.applyMatrix4(f.projectionMatrix),Math.abs(l.x)>1||Math.abs(l.y)>1))continue;let C=A*(1-ki.smoothstep(E,26,66))*Math.min(1,p.strength*1.35),R=Math.max(10,.98*w/E);r.setXYZW(_,l.x,l.y,E,C),s.setXYZW(_++,2*R/m,2*R/h,d.series===1?.78:1.06,.53+.47*p.strength)}}e.instanceCount=_,a.visible=_>0,_&&(r.needsUpdate=s.needsUpdate=!0)}}var _u=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function bu(i){if(!i||i.beach||i.test||i.t<22)return null;let t=Math.floor((i.t-22)/51),e=i.t-22-t*51-t%3*3;if(!(e>=0&&e<7.6))return null;let n=t%2?-1:1,r=_u(e/2.55)*_u((7.6-e)/2.35);return{age:e,direction:n,strength:r,wind:r*(.86+.09*Math.sin(e*4)+.05*Math.sin(e*12))}}var ca;function Mu(){if(ca)return ca;let i=256;ca=new Uint8Array(i*i);let t=113,e=Float32Array.from(ca,()=>((t=Math.imul(t,1664525)+1013904223)>>>0)/4294967296);for(let n=0;n<i;n++)for(let r=0;r<i;r++){let s=0;for(let o=4,a=.56;o<=256;o*=2,a*=.52){let l=r*o/i,c=n*o/i,u=Math.floor(l),f=Math.floor(c),p=_u(l-u),d=_u(c-f),g=u,v=(u+1)%o,m=f*i,h=(f+1)%o*i;s+=a*((e[m+g]*(1-p)+e[m+v]*p)*(1-d)+(e[h+g]*(1-p)+e[h+v]*p)*d-.5)}ca[n*i+r]=Math.round(255*Math.max(0,Math.min(1,.5+1.32*s)))}return ca}function B1(){let i=new nn(Mu(),256,256,Oi);return i.wrapS=i.wrapT=en,i.magFilter=Ne,i.minFilter=rn,i.generateMipmaps=!0,i.needsUpdate=!0,i}var z1=`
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
 vec3 result=mix(color,suspended,extinction*a);
 float streak=cloud(vec2(p.x*2.7-age*4.1,p.y*83.+.43*sin(p.x*2.)+.55*age));
 return mix(result,vec3(1.,.74,.39),a*(.022*fine+.24*smoothstep(.74,.99,streak)));
}
`;var{abs:O1,cos:Pd,sin:kr,floor:k1,max:U_}=Math,wu=i=>{let t=Bt(i,0,1);return t*t*(3-2*t)};function Su(i,t,e,n){let r=U_(0,k1((i-36)/62));for(let s=r;s<=r+3;s++){let o=28+s*62+9*kr(s*14.8),a=o-i;if(a>146||a<-24)continue;let l=wu((146-a)/52)*wu((a+24)/14),c=e||kr(.58*s+1)>0?1:-1,u=c*(9.8+2.2*Pd(s*7.42)),f=t*u+1.25*kr(t*1.83+s)+s*13.17;for(let p=0;p<20;p++){let d=39.3*s+p*12.83,g=p<2?"brush":p<4?"can":p<9?"tape":"dust",v=p>=14,m=-10+f*(v?1.56:g==="tape"?1.17:1)+p*20.14+4.6*kr(d+1),h=m-48*k1((m+24)/48),_=o+9*kr(d*7.35)+1.15*kr(d+t*2.14),w=e?xi(_,t):26,x=l*wu((23-O1(h))/6)*wu((w-h)/(g==="dust"?5:1.5));if(x<=.002)continue;let y=de(_)+h,b=Ct(y,_),A=O1(kr(d+m*.74)),T=d-m*1.83;if(g==="dust"){let M=v?.29:.5;n(g,y,b+(v?.1:.42+.41*A),_,x*M,d,(v?12:9.6)+2*kr(d+t),v?.46:2.5+1.1*A,d+t*c*.68)}else if(g==="brush"){let M=.51+.13*Pd(d*5.1);n(g,y,b+M*.91+A*A*.28,_,x,T,M,M,b)}else g==="can"?n(g,y,b+.14+.32*A,_,x,T*2.72,.14,.3,b):n(g,y,b+.14+(1.35+.42*kr(d))*A*A,_,x,T*.48,.33+.12*Pd(d),.074,b)}}}function F_(){let i=[],t=[],e=137,n=()=>((e=Math.imul(e,1664525)+1013904223>>>0)>>>0)/4294967296,r=()=>new H(n()-.5,n()-.5,n()-.5).normalize();function s(a,l,c,u){let f=a.clone().addScaledVector(l,u);i.push(...a.toArray(),...f.toArray());let p=(1.05-c*.17)*(.54+n()*.58);if(t.push(.26*p,.104*p,.028*p,.51*p,.26*p,.072*p),c>0)for(let d=0;d<2;d++)s(f,l.clone().addScaledVector(r(),.84).normalize(),c-1,u*(.61+n()*.28))}for(let a=0;a<26;a++)s(new H,r(),4,.29+n()*.1);let o=new pe;return o.setAttribute("position",new fe(i,3)),o.setAttribute("color",new fe(t,3)),o}function N_(i,t){let e=new ln,n=new De;e.setIndex(n.index),e.setAttribute("position",n.attributes.position);let r=()=>new ze(new Float32Array(176),4).setUsage(ye),s=r(),o=r();e.setAttribute("center",s),e.setAttribute("shape",o);let a=new xe({uniforms:{mist:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),l=new re(e,a);return l.frustumCulled=!1,l.renderOrder=2,l.name="Windblown sand",i.add(l),{add(c,u,f,p,d,g,v){let m=e.instanceCount++;s.setXYZW(m,c,u,-f,p),o.setXYZW(m,d,g,0,v)},reset(){e.instanceCount=0},flush(){l.visible=!!e.instanceCount,s.needsUpdate=o.needsUpdate=!0}}}function V1(i,t){let e=N_(i,t),n=F_(),r=[],s=new Ve;function o(g,v,m,h){let _=new _n(g,v,m);return _.name=h,_.frustumCulled=!1,_.instanceMatrix.setUsage(ye),i.add(_),_}let a=o(new ui(.94,.94,1,8),new be({metalness:.57,roughness:.42}),8,"Rolling scrap"),l=o(new De,new Br({side:we}),20,"Torn pennants"),c=o(new yl(1,12).rotateX(-Math.PI/2),new Be({color:4399892,transparent:!0,opacity:.27,depthWrite:!1}),16,"Brush shadows"),u=new oe,f=0;function p(g,v,m,h,_,w,x,y,b,A){s.position.set(v,m,-h),s.rotation.set(_,w,x),s.scale.set(y,b,A),s.updateMatrix(),g.setMatrixAt(g.count++,s.matrix)}function d(g,v,m,h,_,w,x,y,b){if(g==="dust"){e.add(v,m,h,_,x,y,b);return}if(g==="brush"){if(f>=r.length){let T=new Gs(n,new hs({vertexColors:!0,transparent:!0,depthWrite:!1}));T.name="Tumbleweed",i.add(T),r.push(T)}let A=r[f++];A.visible=!0,A.position.set(v,m,-h),A.material.opacity=_,A.rotation.set(.18*Math.cos(w),.33*Math.sin(w*.34),w,"ZXY"),A.scale.set(x,x*.94,x)}else if(g==="can")a.setColorAt(a.count,u.set(a.count%2?11355424:11380117)),p(a,v,m,h,w,.4,w*.72,x*_,y*_,x*_);else{l.setColorAt(l.count,u.set(l.count%3?4271908:15629857)),p(l,v,m,h,w*1.5,Math.sin(w),.55*Math.cos(w),x*_,y*_,1);return}p(c,v,b+.046,h,0,0,0,x*.86*_,1,x*.62*_)}return(g,v,m)=>{f=c.count=l.count=a.count=0,e.reset(),Su(g,v,m,d);for(let h=f;h<r.length;h++)r[h].visible=!1;for(let h of[c,a,l])h.visible=h.count>0,h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0);e.flush()}}var Fl=i=>[1.223,1.37,1.327,1.2295,1.327][i];function G1(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new Re,u=i===1||i===4,f=i===0,p=i===2,d=t(),g=t(),v=t(),m=t(),h=t(),_=t(),w=[5464426,1063218,16119803,13963809,14937846][i],x=[13168636,8974380,411851,15856107,35583][i],y=u?15398126:1384497,b=1250841,A=4277066,T=395531,M=12105130,S=1253930,I=Fl(i),{sin:E,cos:C,PI:R}=Math,P=(q,Z,ot)=>q.map((K,W)=>K+(Z[W]-K)*ot);function F(q,Z,ot,...K){for(let W=1;W<K.length;W++)q.bar(Z,ot,K[W-1],K[W],7)}function V(q,Z,ot,K=!1){let W=[],O=ot[0].length;for(let dt=1;dt<ot.length;dt++)for(let Mt=1;Mt<O;Mt++){let Dt=dt*O+Mt;W.push(Dt-O-1,Dt-1,Dt,Dt-O-1,Dt,Dt-O)}let Q=new pe;Q.setAttribute("position",new fe(ot.flat(2),3)),Q.setIndex(K?W.reverse():W),Q.computeVertexNormals(),q.put(Q,Z,0,0,0)}function B(q,Z,ot,K=!1,W=4){let O=ot[0].map((Mt,Dt)=>new _i(ot.map(pt=>new H(...pt[Dt])),!1,"catmullrom",.42)),Q=W*(ot.length-1),dt=Array.from({length:Q+1},(Mt,Dt)=>O.map(pt=>pt.getPoint(Dt/Q).toArray()));return V(q,Z,dt,K),dt}let tt=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];m.box(b,0,.762,0,1.27,.534,3.71),m.box(3093558,0,.479,0,1.2,.072,3.25),m.box(T,0,.937,.01,1.349,.344,1.676);let k=tt[0][0],G=tt[11][0];m.box(b,0,.851,k+.123,1.507,.45,.293),m.box(b,0,.91,G-.117,1.484,.572,.254),m.box(A,0,.582,k+.18,1.126,.088,.544,.18);for(let q of[-1,1]){let Z=(X,at,$)=>[X*q,at,$],ot=(X,at,$,...gt)=>F(X,at,$,...gt.map(yt=>Z(...yt))),K=(X,at,$,gt,yt,At)=>V(X,at,[[Z(...$),Z(...gt)],[Z(...At),Z(...yt)]],q<0),W=tt.map(([X,at,$,gt,yt,At],j)=>{let st=j===0?.031:j===11?-.043:0;return[Z(0,at,X),Z($*.59,at*.72+gt*.28+.006,X),Z($,gt,X+st*.46),Z($*.43+yt*.57,gt*.51+At*.49+.015,X+st*.76),Z(yt,At,X+st)]}),O=(X,at,$,gt,yt=0,At=4)=>B(X,at,W.slice($,gt+1).map(j=>j.slice(yt,At+1)),q<0),Q=O(d,w,0,3),dt=O(v,S,3,5),Mt=O(d,u?b:w,5,8,0,2),Dt=O(v,659737,5,8,2,4),pt=O(v,S,8,10,0,2);O(d,u?b:w,8,10,2,4),O(d,w,10,11),F(m,b,.013,...W[3]),F(m,b,.016,...W[5].slice(0,3)),F(m,b,.012,...W[8].slice(0,3)),F(m,b,.012,...pt.map(X=>X[2])),F(m,b,.02,...dt.map(X=>X[2])),F(m,b,.02,...Mt.map(X=>X[2])),F(m,b,.021,...Dt[Dt.length-1]),F(m,b,.016,...Dt[8]),F(m,b,.016,...Dt.map(X=>X[2])),F(m,A,.007,...Q.map(X=>X[2]));let L=(X,at,$)=>V(d,w,[X,X.map(([gt,yt,At])=>[gt,$,at])]);if(L(W[0],k-.013,1.016),L(W[11],G+.012,u?1.12:1.057),u){let X=[...dt,...Mt.slice(1),...pt.slice(1)].map(at=>at[2]);F(m,A,.025,...X),F(_,x,.008,...X.map(([at,$,gt])=>[at+q*.012,$+.02,gt])),ot(m,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),m.box(b,q*.933,1.517,-.482,.117,.062,.101)}else ot(m,b,.025,[.727,1.268,-.126],[.883,1.339,-.182]),d.put(new An(1,12,7).scale(.1,.056,.057),p?b:w,q*.905,1.349,-.19),g.box(M,q*.91,1.35,-.143,.136,.066,.012,0,-q*.16);let ft=u?.931:.847,vt=u?1.32:1.17,_t=W.map(X=>X[4]).map(([X,at,$])=>{let gt=Math.abs($)<.793?ft:.635;return[[X,at,$],Z(gt,at-.06,$),Z(gt,.675,$),Z(gt-.054,.548,$)]});B(d,w,_t,q<0,3);for(let X of[-1,1]){let at=[],$=[],gt=[],yt=u?1.62:1.45;for(let At=0;At<=26;At++){let j=yt*(2*At/26-1),st=I*X+(.647+Math.max(0,1.327-I)*Math.max(0,X*E(j)))*E(j),bt=.62+.657*C(j),$t=1.116+.046*C(j),qt=.642+.179*C(j),Ot=.702+(u?.706:.604)*C(j);at.push([Z(qt-.043,Ot-.046,st),Z(qt+.015,Ot,st),Z(.946,bt+.055,st),Z($t-.027,bt+.007,st),Z($t,bt-.024,st)]),$.push([Z($t,bt-.023,st),Z($t-.007,bt-.06,st),Z($t-.066,bt-.065,st),Z(.694,bt-.088,st)]),gt.push(Z($t,bt-.024,st))}if(V(d,p?X<0?w:x:u?w:2106408,at,q<0),p&&X<0){let At=at.slice(1,12).map((j,st)=>{let bt=P(j[3],j[4],.11),$t=P(j[2],j[3],.43+st*.048);return[bt,$t].map(([qt,Ot,ee])=>[qt+.005*q,Ot+.006,ee-.005])});V(_,x,At,q<0)}V(d,T,$,q<0),F(m,b,.011,...gt);for(let At=3;At<25;At+=5){let[j,st,bt]=gt[At];g.bar(M,.009,[j-.01*q,st,bt],[j+.005*q,st,bt],6)}}let Ft=(X,at,$=0)=>[ft+$+.025*(at-.646),at,X];K(d,w,Ft(-.764,.645),Ft(.763,.645),Ft(.763,vt),Ft(-.764,vt));let Ut=(X,at,$,gt,yt,At)=>{K(_,X,Ft(at,$,.006),Ft(at+At,$,.006),Ft(gt+At,yt,.006),Ft(gt,yt,.006))};if(u){for(let X=0;X<3;X++){let at=-.353+.088*X;Ut(X===2?y:x,at,.686,at+.192,1.244,.057),Ut(X===0?y:x,at+.539,.774,at+.67,1.112,.054)}K(_,x,Ft(-.255,.757,.009),Ft(.217,.907,.009),Ft(.245,1.007,.009),Ft(-.214,.866,.009)),K(_,y,Ft(.218,1.013,.009),Ft(.742,1.187,.009),Ft(.742,1.234,.009),Ft(.216,1.068,.009)),ot(m,T,.013,Ft(-.524,1.304,.015),Ft(-.476,.671,.015),Ft(.614,.671,.015),Ft(.567,1.323,.015))}else if(p){K(_,x,Ft(-.71,.658,.01),Ft(.72,.658,.01),Ft(.72,.974,.01),Ft(-.71,.775,.01)),Ut(x,.301,.793,.609,1.169,.149),Ut(6471423,.236,.819,.526,1.169,.022),ot(m,T,.007,Ft(.59,1.17,.013),Ft(.58,.676,.013),Ft(-.517,.676,.013),Ft(-.52,1.163,.013));for(let X=0;X<2;X++){let at=(gt,yt)=>Ft(-.23-q*(gt+(X-.5)*.169+.024*yt),1.003+yt*.106,.018),$=(gt,yt)=>[[-gt,-yt*.67],[-gt,yt*.67],[-gt*.53,yt],[gt*.53,yt],[gt,yt*.67],[gt,-yt*.67],[gt*.53,-yt],[-gt*.53,-yt],[-gt,-yt*.67]].map(([At,j])=>at(At,X?.395+.606*j:j));V(_,T,[$(.071,1),$(.04,X?.55:.734)].map(gt=>gt.map(yt=>Z(...yt)))),X&&K(_,T,at(.035,.171),at(.071,.171),at(.017,-1),at(-.022,-1))}m.box(T,q*.486,1.715,.176,.044,.121,.16),K(_,x,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),K(_,x,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Ut(x,-.394,.659,-.067,1.172,.198),Ut(y,-.172,.659,.155,1.172,.039);for(let X=0;X<4;X++)Ut(T,-.702+X*.056,.73,-.643+X*.056,1.071,.036);ot(m,T,.01,Ft(.616,1.2,.014),Ft(.615,.67,.014),Ft(-.504,.67,.014))}m.box(b,q*(ft+.018),vt-.063,.47,.026,.034,.153),ot(m,b,.049,[ft,.58,-.708],[ft,.58,.707]),ot(g,M,.014,[ft+.04,.574,-.695],[ft+.04,.574,.695]);let Rt=k-.047,ie=u?1.102:1.056,zt=u?.626:.884,z=u?.178:.135,it=(u?[[.042,ie-.055],[.124,ie],[.323,ie-.013],[.388,ie-.096],[.319,zt+.054],[.226,zt],[.078,zt+.036]]:[[.028,ie-.023],[.088,ie],[.281,ie-.014],[.294,ie-.06],[.266,zt+.016],[.106,zt],[.031,zt+.037]]).map(([X,at])=>Z(X,at,Rt));it.push(it[0]),V(d,T,[it,it.map(()=>Z(z,(ie+zt)/2,Rt-.002))]),F(p?_:g,p?x:u?A:M,u||p?.02:.011,...it);for(let X=0;X<7;X++){let at=.07+X*(u?.041:.032);ot(m,u?b:A,.007,[at,zt+.036,Rt-.006],[at,ie-.025,Rt-.006])}if(u){ot(h,12124159,.016,[.433,1.092,Rt],[.78,1.122,k-.017],[.88,1.165,-1.886]),ot(h,x,.008,[.462,1.063,Rt],[.781,1.09,k-.017]),ot(m,b,.027,[.39,.668,Rt],[.725,.737,Rt],[.864,1.044,-1.928]);for(let X=0;X<3;X++)ot(m,A,.013,[.473,.766+X*.052,Rt],[.689,.824+X*.052,Rt])}else if(p){K(_,T,[.313,.917,Rt-.012],[.715,.924,Rt+.006],[.796,1.084,Rt+.052],[.34,1.047,Rt-.01]),m.box(T,q*.529,.985,Rt,.378,.118,.036);for(let $ of[.428,.588])g.bar(A,.043,Z($,.997,Rt-.022),Z($,.997,Rt-.027),20),m.bar(S,.032,Z($,.997,Rt-.028),Z($,.997,Rt-.031),16),h.bar(16773066,.012,Z($,.997,Rt-.032),Z($,.997,Rt-.033),12);for(let $ of[.354,.515])ot(h,16755466,.014,[$,1.005,Rt-.036],[$+.04,.956,Rt-.036],[$+.112,.961,Rt-.036],[$+.166,1.024,Rt-.036]);ot(h,16759066,.009,[.34,1.017,Rt-.036],[.569,1.027,Rt-.036],[.732,1.041,Rt-.036]);let X=[[0,Rt-.056,.83,.584],[.46,Rt-.053,.849,.584],[.74,Rt-.029,.884,.598],[.87,Rt+.008,.922,.605],[1.013,Rt+.061,.979,.639],[1.12,Rt+.134,1.015,.703]],at=X.map(([$,gt,yt,At])=>[Z($,yt+.023,gt+.084),Z($,yt,gt),Z($,yt-.057,gt-.016),Z($,yt-.079,gt+.014)]);B(d,w,at,q<0),B(d,w,X.slice(3).map(([$,gt,yt,At])=>[Z($,yt-.05,gt-.006),Z($,At+.041,gt-.008),Z($,At,gt-.025)]),q<0),B(m,T,X.map(([$,gt,yt,At])=>[Z($,At+.035,gt+.074),Z($,At+.031,gt-.056),Z($,At,gt-.055),Z($,At,gt+.13)]),q<0),K(_,T,[.514,.6,Rt-.021],[.873,.628,Rt+.001],[.867,.865,Rt+.015],[.548,.796,Rt-.02]);for(let $=0;$<8;$++)m.box(b,q*(.589+.027*$),.713,Rt-.022,.01,.15,.012);ot(_,x,.017,[0,1.085,k-.012],[.29,1.084,k-.012],[.714,1.102,k+.028],[.88,1.149,k+.147]);for(let $ of[.278,.578])g.bar(M,.017,Z($,1.161,-1.811),Z($,1.177,-1.811),14);d.box(w,q*.516,.701,k-.057,.058,.23,.099,0,0,q*.126),d.box(w,q*.851,.718,k-.057,.065,.246,.108,0,-q*.22,-q*.09),m.box(T,q*.245,.712,k-.051,.489,.166,.02);for(let $=0;$<4;$++)m.box(A,q*.249,.65+.033*$,k-.067,.391,.01,.014);ot(_,x,.024,[.713,.868,Rt-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{B(d,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([X,at])=>{let $=k+.317-at;return[Z(X,.903,$+.031),Z(X,.88,$),Z(X,.853,$+.01),Z(X,.848,$+.067)]}),q<0),m.box(T,q*.525,.985,k-.036,.395,.157,.073);for(let X of[.444,.596])m.bar(A,.067,Z(X,.989,Rt),Z(X,.989,Rt-.034),18),h.put(new Je(.048,.008,5,22),16773070,q*X,.989,Rt-.037),h.bar(16774374,.022,Z(X,.989,Rt-.034),Z(X,.989,Rt-.039),12);h.box(16756524,q*.697,.984,Rt-.027,.025,.082,.014),ot(m,b,.024,[.133,.675,Rt],[.733,.7,Rt]);for(let X=0;X<3;X++)ot(m,A,.008,[.13,.75+X*.036,Rt],[.666,.75+X*.036,Rt])}if(p||ot(g,M,.023,[.498,.533,k+.386],[.599,.634,k-.044],[.764,.684,k-.038]),u){m.box(T,q*.558,.704,2.006,.228,.109,.065);for(let X of[.684,.715])ot(g,M,.006,[.47,X,2.041],[.646,X,2.041]);h.box(11726591,q*.558,.739,2.041,.17,.008,.007)}else if(p)for(let X of[.487,.629])m.bar(T,.069,Z(X,.714,1.858),Z(X,.714,2.016),24),g.bar(M,.065,Z(X,.714,2.015),Z(X,.714,2.035),24),m.bar(T,.052,Z(X,.714,2.035),Z(X,.714,2.041),24);else ot(m,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),ot(g,M,.088,[.558,.714,1.931],[.558,.714,2.035]),ot(m,T,.07,[.558,.714,2.03],[.558,.714,2.041]);m.put(new Je(.052,.014,6,14),16007439,q*.331,.55,1.974);for(let X of[.074,.224,.369])m.box(b,X*q,.528,1.819,.027,.133,.342,-.15);if(u){let X=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];ot(m,b,.066,...X),ot(h,16720392,.019,...X.map(([at,$,gt])=>[at,$,gt+.065])),ot(h,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let at=0;at<5;at++)ot(m,A,.015,[.084,.792+at*.063,2.014],[.603,.815+at*.063,2.014]);ot(g,x,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),ot(m,b,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(p)m.box(T,q*.566,1.081,1.93,.468,.159,.037),K(_,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),ot(h,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),ot(h,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),ot(h,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),ot(d,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),ot(h,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),m.box(b,q*.422,1.707,.107,.052,.112,.094);else if(m.bar(T,.121,Z(.63,1.075,1.83),Z(.63,1.075,1.934),24),h.put(new Je(.088,.019,6,24),16718089,q*.63,1.075,1.943),h.box(16760183,q*.63,1.074,1.947,.104,.017,.013),!f){for(let at=0;at<4;at++)m.box(A,q*.214,.809+.046*at,1.924,.419,.012,.021);ot(d,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(ot(m,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),m.box(b,q*.913,1.554,1.881,.032,.145,.21,-.095),ot(m,A,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){ot(m,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),ot(m,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let at of[.189,.784])ot(m,A,.031,[.467,1.659,at],[.467,1.795,at]);for(let at of[1.79,1.931])ot(m,b,.02,[.642,at,.061],[.642,at,.944]);for(let at of[.061,.33,.65,.944])ot(m,b,.017,[.642,1.794,at],[.642,1.932,at]);m.box(6119492,.295*q,1.977,.521,.542,.342,.664),m.box(3159597,.295*q,2.086,.521,.558,.035,.688);for(let at of[.103,.263,.423])m.box(b,at*q,1.972,.521,.04,.367,.682);for(let at of[.241,.74])m.box(b,.298*q,1.974,at,.555,.37,.038);for(let at of[.324,.63])m.box(M,.581*q,2.078,at,.017,.074,.051)}}}if(p){m.box(T,0,1.79,.108,1.198,.114,.139);for(let q=-6;q<=6;q++)g.bar(M,.042,[q*.086,1.79,.03],[q*.086,1.79,.041],10),h.bar(14809087,.033,[q*.086,1.79,.021],[q*.086,1.79,.031],10);m.box(b,0,1.256,-.86,.667,.095,.611,.127),m.box(T,0,1.308,-1.168,.59,.065,.022),d.box(x,0,1.007,1.908,.683,.267,.058),m.box(T,0,.995,1.956,.598,.164,.034);for(let q=-1;q<=1;q++)g.box(A,0,.995+q*.041,1.978,.559,.009,.009)}if(u||(m.box(b,0,1.564,1.886,1.821,.045,.202,-.1),d.box(p?x:w,0,1.568,1.98,1.808,.042,.027),h.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let q=l(3355444,!1,1,0);q.rotation.y=-R/2,q.position.set(0,1.004,2.028),c.add(q);for(let Z of[1.79,1.931])for(let ot of[.061,.944])m.bar(b,.019,[-.649,Z,ot],[.649,Z,ot]);m.box(b,0,1.853,.027,1.236,.098,.059);for(let Z=-10;Z<=10;Z++)h.box(16772286,Z*.054,1.858,-.004,.041,.053,.014)}for(let[q,Z]of[[m,n],[d,r],[g,e],[v,a],[h,o],[_,r]]){let ot=q.finish(Z);ot.castShadow=Z!==o,ot.receiveShadow=Z!==o,p&&(ot.scale.y=.927),c.add(ot)}return c}var{sin:no,cos:B_,max:z_,min:H1,abs:W1}=Math,Nl=i=>(i=Bt(i,0,1),i*i*(3-2*i));function Dd(i,t,e,n,r){let s=.382*n+1.87*e+.064*t+1.05*no(.094*t-.36*e),o=.64*n+2.46*e-.145*t+.5*no(.053*t+.4*e),a=.182*i+.053*t+1.32*e,l=.29*(no(s)+.32*no(2*s-1.35))+.128*no(o)+.23*no(a),c=yo(t,e);return c+(-.38-c)*Nl((r-.1)/25.9)+.024+Nl((r-.05)/11.95)*z_(l,-r*.041)}function fa(i,t,e){let n=[];if(!i.beach||i.t<0)return n;for(let r of i.list){let s=r.i,o=t.i===s,a=r.v;if(r.out||r.done||r.reboot||a<1.4||r.air>0||r.y-Ct(r.x,r.s)>.18||!o&&(W1(t.s-r.s)>72||W1(t.x-r.x)>56))continue;let l=e?.[s]?.tires,c=no(r.yaw),u=B_(r.yaw),f=i.series===3?Fl(r.model):r.model===1||r.model===3?1.37:1.327;for(let p=0;p<4;p++){let d=p%2===0,g=p<2?-1:1,v=d?f:-f,m=l?.[p]?.contact;if(m&&m.gap>.12)continue;let h=m?.x??r.x+g*.93*u+v*c,_=m?.s??r.s-g*.93*c+v*u,w=h-de(_),x=w-xi(_,i.t);if(x<=0)continue;let y=Dd(h,_,i.t,w,x),b=Bt((r.vx-a*c)*g*.025,-.17,.17),A=H1(1.15,a/42),T=H1(1.25,A*(.18+.82*Nl(x/3.1))*Nl(x/.42)*(1+b)*(1-Nl((m?.gap||0)/.12)));n.push({i:s,k:p,x:h,s:_,y,dx:c,ds:u,side:g,front:d,reach:x,power:T,speed:a,local:o})}}return n}function O_(){let t=new Uint8Array(32768),e=242;for(let r=0;r<t.length;r++)t[r]=(e=Math.imul(e,1664525)+1013904223>>>0)>>>24;let n=new nn(t,128,128,Cl);return n.wrapS=n.wrapT=en,n.generateMipmaps=!0,n.magFilter=Ne,n.minFilter=rn,n.needsUpdate=!0,n}var k_=`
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
`,V_=`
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
`;function X1(i){let t;return(e,n)=>{if(!e.length){t&&(t.visible=!1);return}if(!t){let a=new De(1,1,64,12).translate(.5,.5,0),l=new ln;l.setIndex(a.index),l.setAttribute("position",a.attributes.position);for(let u of["center","heading"])l.setAttribute(u,new ze(new Float32Array(80),4).setUsage(ye));let c=new xe({uniforms:{clock:{value:n},grains:{value:O_()}},vertexShader:k_,fragmentShader:V_,transparent:!0,depthWrite:!1,side:we});c.forceSinglePass=!0,t=new re(l,c),t.frustumCulled=!1,t.renderOrder=3,t.name="Breaking tire sheets",i.add(t)}t.material.uniforms.clock.value=n;let{center:r,heading:s}=t.geometry.attributes,o=0;for(let a of e)!a.front||a.power<.03||o>=20||(r.setXYZW(o,a.x,a.y,-a.s,a.power),s.setXYZW(o++,a.dx,a.ds,a.side,a.i*17.7+a.k*3.7));t.visible=o>0,t.geometry.instanceCount=o,o&&(r.needsUpdate=s.needsUpdate=!0)}}var G_=[16733472,16760107,2342074,13445445,13813921,7768388],H_=[3156521,2106411,6700328,3288116,2368549],W_=[9195576,14655082,6502700,11694413,10444094],Vr=9012608,Gr=1381658,Bl=15851441;function q1(i,t,e,n,r,s,o=null){let a=Math.imul(s+37,2654435761),l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;l(),l(),l();let c=F=>F[Math.floor(l()*F.length)],u=c(G_),f=c(H_),p=c([3554118,4932408,2170659]),d=c(W_),g=l()<.44?d:f,v=.94+l()*.14,m=Math.cos(r)*v,h=Math.sin(r)*v,_=(F,V,B,tt,k=1)=>i.pt(t+m*F+h*B,e+V*v,n+m*B-h*F,tt,k),w=(F,V,B,tt,k)=>i.quad(_(...F,k),_(...V,k),_(...B,k),_(...tt,k));function x(F,V,B,tt,k=6){let G=V[0]-F[0],q=V[1]-F[1],Z=V[2]-F[2],ot=Math.hypot(G,q),K=Math.hypot(ot,Z),W=ot?q/ot:1,O=ot?-G/ot:0,Q=O*Z/K,dt=-W*Z/K,Mt=ot/K,Dt;for(let[pt,L,ft=L,vt=1]of tt){let Tt=[];for(let _t=0;_t<k;_t++){let Ft=(_t+.5)*Math.PI*2/k,Ut=L*Math.cos(Ft),Rt=ft*Math.sin(Ft);Tt.push(_(F[0]+G*pt+W*Ut+Q*Rt,F[1]+q*pt+O*Ut+dt*Rt,F[2]+Z*pt+Mt*Rt,B,vt))}if(Dt)for(let _t=0;_t<k;_t++){let Ft=(_t+1)%k;i.quad(Dt[_t],Tt[_t],Tt[Ft],Dt[Ft])}else for(let _t=1;_t<k-1;_t++)i.tri(Tt[0],Tt[_t],Tt[_t+1]);Dt=Tt}for(let pt=1;pt<k-1;pt++)i.tri(Dt[0],Dt[pt+1],Dt[pt])}let y=(F,V,B,tt,k,G,q,Z=6)=>x([F,V,B],[F,V+G,B],q,[[0,tt,k,.65],[1,tt,k]],Z),b=(F,V,B,tt,k,G)=>x(F,V,G,[[B,tt],[B+k,tt]],5),A=l()>.5?1:-1,T=A*l()*.09,M=.19+l()*.16,S=(l()-.5)*.27,I=Math.floor(l()*6);for(let F of[-1,1]){let V=F*M,B=F*S,tt=[V,.115,B],k=[V*.77,.53,B*.63+.082],G=[F*.108,.99,0];y(V,-.04,B+.049,.106,.171,.18,Gr),x(tt,k,Gr,[[0,.083],[.52,.102],[.87,.092]]),b(tt,k,.63,.113,.084,F===A?u:Vr),x(k,G,p,[[-.16,.089],[.22,.115],[.77,.14],[1,.113]]),y(k[0],.456,k[2]+.08,.091,.049,.15,F===A?Vr:f,5),F===A&&y(G[0]+F*.135,.728,.01,.065,.105,.154,f,4)}x([0,.89,0],[T,1.61,.07],f,[[0,.186,.134,.6],[.34,.195,.132],[.76,.286,.173],[.89,.283,.16],[1,.127,.105]],8),y(T*.2,1.014,.014,.237,.168,.09,Gr,8),y(T*.2,1.024,.175,.082,.03,.062,Vr,4),w([-.145,1.116,.176],[-.087,1.116,.18],[T*.6+.051,1.325,.219],[T*.6-.012,1.325,.218],10120776),w([T*.6-.012,1.325,.218],[T*.6+.051,1.325,.219],[T+.178,1.526,.212],[T+.116,1.526,.23],10120776),w([T-.186,1.391,.183],[T-.084,1.398,.228],[T-.101,1.503,.215],[T-.206,1.5,.174],u),w([T-.129,1.41,.222],[T-.101,1.415,.23],[T-.138,1.488,.21],[T-.166,1.49,.201],Bl);for(let F of[-1,1]){let V=F===A||I===1||I===4,B=[T+F*.244,1.487,.054],tt=V?[T+F*(.502+l()*.056),1.618+l()*.146,.119]:[T+F*.416,1.203,.067],k=V?[tt[0]+F*(l()*.33-.19),tt[1]+.318,.141+l()*.14]:I===0||I===3?[T+F*.206,1.081,.173]:[tt[0]+F*.062,.904,.234],G=i;o&&F===A&&(o.pivot=[t+m*B[0]+h*B[2],e+B[1]*v,n+m*B[2]-h*B[0]],i=o),x(B,tt,g,[[-.08,.091],[.42,.104],[1.1,.072]]),x(tt,k,Gr,[[-.08,.072],[.26,.091],[.89,.058]]),b(tt,k,.64,.081,.114,F===A?u:Vr),y(k[0],k[1]-.08,k[2],.083,.086,.167,f),y(k[0],k[1]+.009,k[2]+.047,.079,.044,.046,Vr,4),y(k[0]-F*.07,k[1]-.033,k[2]+.026,.037,.046,.078,Gr,5),i=G;let q=B[0]+F*.036;if(x([q,1.467,.06],[q,1.635,.06],F===A?Vr:Gr,[[0,.147,.158,.44],[.76,.135,.147],[1,.081,.086]]),F===A)for(let Z of[-1,1]){let ot=q+F*.057,K=.06+Z*.068;i.tri(_(ot-.035,1.599,K-.03,Bl),_(ot+.035,1.599,K+.03,Bl),_(ot+F*.078,1.763,K,Vr))}}let R=T;y(R,1.556,.084,.166,.156,.106,u,8),w([R,1.556,-.035],[R,1.657,-.05],[R-.206,1.626,-.357],[R-.172,1.562,-.387],u),w([R-.172,1.562,-.387],[R-.206,1.626,-.357],[R-.243,1.552,-.576],[R-.215,1.528,-.52],u);let P=c([u,Gr,Vr,Bl]);x([R,1.624,.102],[R,1.952,.102],P,[[0,.097,.116,.7],[.38,.156,.167],[.76,.15,.168],[.94,.102,.118],[1,.052,.075]],8),y(R,1.752,.16,.159,.152,.087,Gr,8);for(let F of[-1,1]){let V=R+F*.012,B=R+F*.123;w([V,1.774,.306],[B,1.779,.253],[B,1.823,.258],[V,1.823,.309],4762299),w([V,1.813,.308],[B,1.814,.259],[B,1.826,.264],[V,1.826,.31],Bl)}y(R,1.65,.226,.099,.081,.11,Gr);for(let F=-1;F<=1;F++)y(R+.034*F,1.678,.301,.012,.01,.063,Vr,4);if(s%3===1)for(let F=0;F<4;F++){let V=-.027+F*.071;x([R,1.893,V],[R,2.059-.024*F,V-.044],u,[[0,.04,.055],[1,.012,.031]],4)}}var{sin:zl,cos:Ol,PI:Ld}=Math,bn=3487290,gs=1250329,di=7632503,Hr=13556449,io=9652264,Ud=4467235,J1=15390628,X_=16749609,Tu=[12993057,4489088,15049511,8923431,6911571,12235684],Y1=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];function Z1(i){let t=Math.hypot(...i);return i.map(e=>e/t)}function $1(i,t,e,n,r,s=0){let o=Ol(r),a=zl(r),l=(_,w)=>Ct(t+o*_+a*w,-n+a*_-o*w),c=_=>Math.max(-.55,Math.min(.55,_)),u=c((l(0,1)-l(0,-1))*.5),f=c(l(.5,0)-l(-.5,0));function p([_,w,x]){let y=_+w*s;return[t+o*y+a*x,e+w+f*y+u*x,n-a*y+o*x]}function d(_,w,x,y,b,A=.74,T=1){i.panel(p(_),p(w),p(x),p(y),b,A,T)}function g(_,w,x,y,b,A,T,M=0){let S=(tt,k,G)=>[_+tt*y*.5+M*k*.5,w+k*b*.5,x+G*A*.5],I=S(-1,-1,1),E=S(1,-1,1),C=S(1,-1,-1),R=S(-1,-1,-1),P=S(-1,1,1),F=S(1,1,1),V=S(1,1,-1),B=S(-1,1,-1);d(I,E,F,P,T),d(E,C,V,F,T),d(C,R,B,V,T),d(R,I,P,B,T),d(P,F,V,B,T,1.19,1.19),d(R,C,E,I,T,.43,.43)}function v(_,w,x,y){let b=Z1(w),A=Z1(Y1(b,Math.abs(b[1])>.9?[1,0,0]:[0,1,0])),T=Y1(b,A),M=x.map(([I,E,C,R=1])=>{let P=[];for(let F=0;F<y;F++){let V=F*2*Ld/y,B=_.map((tt,k)=>tt+b[k]*I+E*(A[k]*Ol(V)+T[k]*zl(V)));P.push(i.pt(...p(B),C,R))}return P});function S(I,E){for(let C=0;C<y;C++){let R=(C+1)%y;i.quad(I[C],I[R],E[R],E[C])}}for(let I=1;I<M.length;I++)S(M[I-1],M[I]);return{seal(){for(let I=1;I<y-1;I++){let E=M[0],C=M.at(-1);i.tri(E[0],E[I+1],E[I]),i.tri(C[0],C[I],C[I+1])}},close(){S(M.at(-1),M[0])}}}function m(_,w,x,y,b=4,A=!1){let T=w.map((S,I)=>S-_[I]),M=v(_,T,[[0,x,y,.77],[Math.hypot(...T),x,y,1.12]],b);A&&M.seal()}function h(_,w,x,y,b=12){v(_,w,[[-y,x*.51,di],[-y,x*.85,gs],[-y*.66,x,bn,.65],[y*.66,x,bn,.66],[y,x*.85,gs],[y,x*.51,di]],b).close()}return{bar:m,box:g,plate:d,lathe:v,tire:h}}function K1(i,t,e,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=$1(i,t,e-.032,n,r,s%2?.115:-.12),f=Tu[s%Tu.length],p=s%3===1?Hr:di,d=s%3*.09;for(let g of[-1,1]){let v=g===1?1.06:-.92,m=g===1?.424:.463,h=g===1?.119:.176;u([0,m,v],[1,0,0],m,h),o([-.222,m,v],[.222,m,v],.093,di,7,!0);for(let _=0;_<3;_++){let w=_*Ld/3,x=zl(w)*m*.55,y=Ol(w)*m*.55;o([0,m-x,v-y],[0,m+x,v+y],.027,Hr)}for(let _=0;_<12;_++){let w=_*Ld/6,x=(y,b)=>[y*h,m+zl(w+b)*m*1.014,v+Ol(w+b)*m*1.014];l(x(-.68,-.13),x(.68,-.03),x(.68,.14),x(-.68,.04),4801600)}for(let _=0;_<4;_++){let w=.83+_*.37,x=(y,b)=>[y*h*1.1,m+zl(w+b)*(m+.052),v+Ol(w+b)*(m+.052)];l(x(-1,0),x(1,0),x(1,.37),x(-1,.37),g===1?bn:f)}}for(let g of[-1,1]){let v=g*.164;o([g*.18,.46,-.92],[v,.36,.31],.048,bn),o([g*.18,.46,-.92],[v,.82,-.41],.044,Hr),o([v,.36,.31],[v,1.04,.55],.057,bn),o([v,1.04,.55],[v,.82,-.41],.047,f),o([v,.82,-.41],[v,.36,-.16],.036,bn),o([v,.421,1.06],[v,.83,.812],.061,f,6),o([v,.83,.812],[v,1.25,.56],.039,p,6),o([v,1.25,.56],[.42*g,1.48+d,.36],.031,Hr),o([.42*g,1.48+d,.36],[.605*g,1.46+d,.275],.04,gs,5,!0),o([.42*g,1.48+d,.36],[.49*g,1.64+d,.39],.016,Hr),a(.49*g,1.65+d,.39,.133,.075,.036,di);let m=[g*.25,.53,.13],h=[g*.286,.32,-.25];o(m,h,.066,io,6);let _=[g*.292,.57+d,-1.26];o(h,_,.068,di,7),c(_,[0,.25+d,-1],[[-.51,.09,bn],[-.09,.107,bn],[-.03,.107,Hr],[0,.091,Hr],[.001,.073,gs],[-.1,.065,gs]],7),a(g*.275,.305,-.01,.21,.053,.123,bn)}o([-.36,.36,-.22],[-.48,-.04,-.44],.027,di),a(0,.41,-.03,.43,.32,.52,bn);for(let g of[-1,1]){o([0,.42,0],[0,.765,.243*g],.153,gs,6,!0);for(let v=0;v<4;v++){let m=.555+.058*v,h=g*(.096+.047*v),_=v===3?Hr:di;l([-.185,m,h+.094],[.185,m,h+.094],[.185,m,h-.094],[-.185,m,h-.094],_);for(let w of[-.185,.185])l([w,m-.019,h-.094],[w,m-.019,h+.094],[w,m,h+.094],[w,m,h-.094],_)}}if(o([-.25,.439,-.06],[.25,.439,-.06],.154,di,8,!0),a(0,.847,-.482,.406,.115,.556,Ud),o([-.192,.849,-.72],[.192,.849,-.72],.096,gs,5,!0),c([0,.996,0],[0,.16,1],[[-.28,.075,bn],[-.04,.215,f],[.29,.237,f],[.49,.12,f]],8).seal(),a(0,1.24,.199,.075,.037,.32,J1),o([-.22,1.198,.575],[.22,1.198,.575],.047,bn),c([0,1.139,.72],[0,0,1],[[-.09,.095,bn],[.096,.166,bn],[.119,.166,Hr],[.127,.128,16760649,2],[.151,.076,16773057,4]],9).seal(),a(0,.962,-1.125,.196,.077,.085,14956055),s%2)for(let g of[-1,1])a(g*.283,.755,-.782,.184,.24,.369,Ud),a(g*.283,.815,-.782,.201,.066,.391,bn),a(g*.383,.771,-.782,.012,.072,.059,X_)}function j1(i,t,e,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=$1(i,t,e,n,r),f=s+1^298223,p=()=>((f=Math.imul(f,1664525)+1013904223|0)>>>0)/4294967296,d=Tu[s%Tu.length];if(s%3===0){a(0,.194,0,2.96,.38,1.24,io),a(-.944,.48,0,1.16,.245,1.3,d,-.11),a(1.057,.445,0,.78,.221,1.32,bn,.065),a(.25,1.035,0,1.26,.084,1.1,d);for(let g of[-1,1])o([-.89,.53,g*.618],[-.335,1.026,g*.526],.068,bn),o([1.023,.523,g*.614],[.807,1.025,g*.526],.077,io),o([.32,.28,g*.573],[.314,1.035,g*.526],.047,bn),o([-.98,.518,g*.616],[1.19,.525,g*.616],.037,di),u([-1,.17,g*.64],[0,0,1],.358,.117,9);o([-1.6,.228,-.76],[-1.57,.312,.752],.086,di),u([1.078,.108,.857],[0,1,.163],.365,.112,9)}else if(s%3===1){for(let g=0;g<3;g++){let v=g===0?d:io,m=g===2?[.936,.129,.18]:[p()*.47-.16,1,p()*.31-.13];c(g===2?[.293,.22,.26]:[-1+g*.807,-.148,-.123],m,[[0,.315,bn],[.252,.31,v],[.281,.334,di],[.329,.31,v],[.604,.299,v],[.671,.331,J1],[.834,.292,v],[.92,.315,bn]],9).seal()}for(let g=0;g<4;g++)a(-.973,.033,.485+g*.156,1.215,.122,.127,Ud);u([.21,.122,-.678],[0,1,.31],.413,.121,10)}else{a(-.235,.378,.056,1.641,.78,.552,bn,.21);for(let g=0;g<12;g++)a(-.91+.124*g,.416,.35,.057,.625,.077,g%3?di:io,.16);a(-.132,.851,.101,1.751,.195,.711,d);for(let g of[-1,1])o([-.137+g*.598,.815,.415],[-.137+g*.598,.815,.482],.144,gs,8,!0),o([1+g*.167,.275,.12],[1+g*.25,1.328+.317*g,-.13],.077,io,6);u([1.05,.134,.213],[0,1,.316],.436,.146,10),u([1.097,.406,.057],[0,1,.212],.419,.129,10)}for(let g=0;g<8;g++){let v=p()*2.9-1.45,m=(g%2?1:-1)*(.6+p()*.51),h=.12+p()*.27;l([v,-.073,m],[v+.28,-.05,m+.18],[v+.381,h,m+.044],[v-.12,h*.47,m-.18],g%2?di:io),g%3===0&&o([v-.26,.02,m+.135],[v+.181,h,m-.073],.04,bn)}}var{min:q_,max:ro,abs:Si,sin:xn,cos:or,PI:Cu}=Math,wi=i=>(i=Bt(i,0,1),i*i*(3-2*i)),ha=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function Y_(){let t=ha(45),e=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},t);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=wi(o-c),p=wi(a-u),d=l-1,g=c&d,v=c+1&d,m=(u&d)*32,h=(u+1&d)*32;return(n[m+g]*(1-f)+n[m+v]*f)*(1-p)+(n[h+g]*(1-f)+n[h+v]*f)*p}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),p=(o*22+a*4)*Cu*2/512+c*14+u*1.3+f*.62,d=(o*19+a*7)*Cu*2/512+c*11+u*2.2,g=p+.31*or(p)+.33*xn(d-p);e[l]=t()*255,e[l+1]=Bt(125+xn(g)*83+or(2*g+.7)*25+xn(d)*27,0,255),e[l+2]=(c*.57+u*.31+f*.12)*255,e[l+3]=183}for(let o=0;o<3100;o++){let a=t()*512|0,l=t()*512|0,c=.7+3.4*t()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(e[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*t())}let s=new nn(e,512,512,ri);return s.wrapT=s.wrapS=en,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Ne,s.minFilter=rn,s.needsUpdate=!0,s}var Z_=[.963,.963,1.036,.906,.897];function J_(i){let t=1.42*xn(.039*i)+.47*xn(.102*i);return[-2.65+t+.84*xn(.061*i),2.65+t-.76*xn(.084*i),-6.02+1.82*xn(.026*i+.9)+.63*xn(.124*i+.21),6.13+1.78*xn(.043*i+2.45)+.74*or(.112*i),3.6*xn(.031*i+.17)+.56*or(.106*i)]}function $_(i){let{width:t,data:e}=i.image,n=new Uint8Array(t*t*4),r=t-1,s=(a,l,c,u)=>Bt(128+(e[a+c]-e[l+c])*u,0,255);for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=4*(a*t+l),u=4*(a*t+(l-1&r)),f=4*(a*t+(l+1&r)),p=4*((a-1&r)*t+l),d=4*((a+1&r)*t+l);n[c]=s(f,u,1,1.43),n[c+1]=s(d,p,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(d,p,3,.72)}let o=new nn(n,t,t,ri);return o.wrapS=o.wrapT=en,o.anisotropy=4,o.minFilter=rn,o.magFilter=Ne,o.generateMipmaps=!0,o.needsUpdate=!0,o}function K_(i,t){let e=new be({roughness:.97,vertexColors:!0}),n={value:0},r=$_(i),s=new qs().load("sand.webp",()=>{n.value=1});return s.wrapT=s.wrapS=dr,s.anisotropy=8,e.onBeforeCompile=o=>{o.uniforms.driftAtlas={value:i},o.uniforms.sandPhoto={value:s},o.uniforms.driftSlopes={value:r},o.uniforms.photoReady=n,o.uniforms.coast=t,o.vertexShader=`
   ${fc}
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
  `)},e}function kl(){let i=[],t=[],e=[],n=new Map;function r(c,u,f,p,d=1){let g=i.length/3,v=n.get(p);return v||(v=new oe(p),n.set(p,v)),i.push(c,u,f),t.push(v.r*d,v.g*d,v.b*d),g}function s(c,u,f,p){e.push(c,u,f,c,f,p)}function o(c,u,f,p,d,g=1,v=1){s(r(...c,d,g),r(...u,d,g),r(...f,d,v),r(...p,d,v))}function a(c,u,f,p,d,g,v){let m=c-p/2,h=c+p/2,_=f-g/2,w=f+g/2,x=u+d;o([m,u,w],[h,u,w],[h,x,w],[m,x,w],v,.77),o([h,u,w],[h,u,_],[h,x,_],[h,x,w],v,.77),o([h,u,_],[m,u,_],[m,x,_],[h,x,_],v,.77),o([m,u,_],[m,u,w],[m,x,w],[m,x,_],v,.77),o([m,x,w],[h,x,w],[h,x,_],[m,x,_],v)}function l(c){let u=new pe;u.setAttribute("position",new fe(i,3)),u.setAttribute("color",new fe(t,3)),u.setIndex(e),u.computeVertexNormals();let f=new re(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>e.push(c,u,f)}}var _r=[0];for(let i=1;i<=40;i++)_r.push(i*.3);for(let i=1;i<=7;i++)_r.push(12+i*6/7);for(let i=1;i<=72;i++)_r.push(18+i*1.75);for(let i=1;i<=31;i++)_r.push(144+i*2.4);for(let i=1;i<=6;i++)_r.push(218.4+i*3.6);for(let i=1;i<=12;i++)_r.push(240+8*2**i);_r.unshift(..._r.slice(1).reverse().map(i=>-i));var j_=_r.filter(i=>i<48);function*Q_(i,t,e,n){let r=n?j_:_r,s=r.length,o=t/2,a=new pe,l=s*(o+1),c=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*4),p=new Float32Array(l),d=new Float32Array(l*3),g=new Uint16Array(o*(s-1)*6),v=0;for(let _=0;_<=o;_++){_%10===0&&(yield);let w=i+_*2,x=de(w),y=tn(w),b=n?0:Ui(w),A=J_(w),T=w<500?46:1e3*Math.round(w/1e3),M=Si(w-T)<2.5&&T<=On;for(let S=0;S<s;S++){let I=r[S],E=Si(I),C=x+I,R=Ct(C,w);if(n&&I>16&&(R-=2.3*wi((I-16)/13)),E<y){let V=0;for(let B=0;B<5;B++){let tt=Si(Si(I-A[B])-Z_[B]);V=ro(V,wi(1-tt/.48)*(B<2?1:.66))}R-=.019*V*wi(y-E)}let P=_*s+S;for(let V=0;V<4;V++)f[P*4+V]=A[V];p[P]=A[4],c[3*P]=C,c[3*P+1]=R,c[3*P+2]=-w,u[2*P]=I,u[2*P+1]=y;let F=.962+(1-wi((E-156)/84))*(.052*or(C*.19+w*.1)+.079*xn(R*.32+C*.04));if(E>16&&E<178&&b<.95){let V=0;for(let B of[7,17,29]){let tt=C+B*.786,k=w+B*.618,G=Ct(tt,k)-R;V=ro(V,wi((G/B-.411)/.215))}F*=1-.44*V*wi((E-16)/12)*wi((178-E)/60)}if(M){let V=Si(C-de(T))-tn(T)-1.38;F*=1-.64*wi(1-Math.hypot(V*.57,(w-T)*.48))}if(d[3*P]=(.887-.076*b)*F,d[3*P+1]=(.484+.226*b)*F,d[3*P+2]=(.219+.328*b)*F,_&&S){let V=P-s-1,B=P-s,tt=P-1,k=!1;if(E>13&&E<240){let G=c[V*3+1]+R,q=c[B*3+1]+c[tt*3+1];if(Si(G-q)>.01){let Z=2*Ct((C+c[V*3])*.5,w-1);k=Si(G-Z)>Si(q-Z)}}k?(g[v++]=V,g[v++]=B,g[v++]=tt,g[v++]=B,g[v++]=P,g[v++]=tt):(g[v++]=V,g[v++]=B,g[v++]=P,g[v++]=V,g[v++]=P,g[v++]=tt)}}}yield,a.setAttribute("position",new ve(c,3)),a.setAttribute("uv",new ve(u,2)),a.setAttribute("color",new ve(d,3)),a.setAttribute("grooves",new ve(f,4)),a.setAttribute("skid",new ve(p,1)),a.setIndex(new ve(g,1)),a.computeVertexNormals();for(let _ of[0,o]){let w=i+_*2;for(let x=0;x<s;x++){let y=_*s+x,b=c[y*3],A=Ct(b-.65,w)-Ct(b+.65,w),T=Ct(b,w+.65)-Ct(b,w-.65),M=1/Math.hypot(A,1.3,T);a.attributes.normal.setXYZ(y,M*A,M*1.3,M*T)}}let m=a.attributes.normal.array;for(let _=0;_<m.length;_+=3){let w=.69*m[_]+.48*m[_+1]-.54*m[_+2],x=wi((.43-w)/.48);d[_]*=1-.42*x,d[_+1]*=1-.43*x,d[_+2]*=1-.21*x}let h=new re(a,e);return h.receiveShadow=!0,h}function tb(i,t){let e=new Br({vertexColors:!0});return e.onBeforeCompile=n=>{n.uniforms.scree={value:i},n.uniforms.coast=t,n.vertexShader=`varying vec3 vButte;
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
  `)},e}function Au(i,t,e,n,r,s,o=!1){let l=t()*6,c=[],u=.32+.54*t(),f=.83+.68*t(),p=t()*.42;for(let _=0;_<34;_++){let w=l+2*Cu*(_+.34*t())/34,x=t()**4,y=.93+.078*xn(5*w)+.058*or(7*w)+t()*.1-.17*x,b=.012*xn(w*3)+.03*t()-.08*x-p*wi((.46+xn(w))*.9);c.push([or(w)*y,xn(w)*y*f,b,.91+.15*t()-.51*x])}let d=.43+.19*t(),g=ha(e*713+n*831|0),v=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[d-.11,.9,10703669],[d-.05,.8,8404528],[d,.81,11757121],[d+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],m;for(let _=0;_<v.length;_++){let[w,x,y]=v[_],b=[],A=_>=2&&_<=6?g:t;for(let T=0;T<34;T++){let[M,S,I,E]=c[T],C=x*(1+ro(0,w)*(u-.66))*(.96+.08*A())*s,R=r*(w+ro(0,w)**2*I)+.34*(g()-.5);if(o){let P=ro(0,w),F=C*(1-.91*P*P),V=[5786692,7496530,7694164,7496272,6509893,8943465][_%6];b.push(i.pt(e+M*F-P*r*.08,R,n+S*F+P*r*.12,V,E*(.84+g()*.32)))}else b.push(i.pt(e+M*C,R,n+S*C,y,E*(.84+g()*.32)))}if(_)for(let T=0;T<34;T++){let M=(T+1)%34;i.quad(m[M],m[T],b[T],b[M])}m=b}let h=o?i.pt(e-r*.08,r,n+r*.12,8877153):i.pt(e,r*(.998-p*.2),n,13074515);for(let _=0;_<34;_++)i.tri(m[_],h,m[(_+1)%34])}function Q1(i,t,e,n,r,s,o){let l=t()*6,c=s*(.5+t()*.78),u=i.pt(e,n+c,r,o),f;for(let p=0;p<5;p++){let d=l+p*2*Cu/5,g=s*(.69+t()*.52),v=or(d)*g,m=xn(d)*g,h=i.pt(e+v,n-.31*s,r+m,o,.39);p||(f=h),i.pt(e+.61*v,n+c*(.56+.43*t()),r+.61*m,o,.97+t()*.23)}for(let p=0;p<5;p++){let d=f+p*2,g=f+(p+1)%5*2;i.quad(g,d,d+1,g+1),i.tri(g+1,d+1,u)}}function eb(i,t,e,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*t()),c=s*(.05+.84*t()),u=s*(.035+t()*.07),f=or(a)*c,p=xn(a)*c,d=o%3?12162891:8943681;i.tri(i.pt(e+f*.16-u,n-.09,r+p*.16,d,.3),i.pt(e+f*.16+u,n-.09,r+p*.16+u,d,.42),i.pt(e+f+.18*l,n+l,r+p,d,1.55))}}var sr=1384744,ua=16774104,yr=16733964,Eu=6709849;function nb(i,t,e){let n=de(t)+e*(tn(t)+.3),r=Ct(n,t),s=-t,o=(Ji(t+16)-Ji(t-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,ua),i.post(n,r+.79,s,.118,.31,.103,yr),i.post(n,r+.68,s,.111,.11,.105,sr),Si(o)>.0052&&Math.sign(o)===-e){i.post(n,r+.82,s,.084,1.14,.08,Eu);let a=Math.atan(Ji(t-16))+.22*e,l=(c,u,f=0)=>[n+c*or(a)-f*xn(a),r+u,s+c*xn(a)+f*or(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),ua),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),sr);for(let c of[-.52,.52]){let u=c+e*.49,f=c+e*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-e*.57,1.71,.023),l(u-e*.57,1.71,.023),16763941),i.panel(l(u-e*.57,1.71,.023),l(f-e*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(t%60===0){i.post(n,r+.75,s,.056,3.52,.056,sr);let a=(u,f)=>{let p=Bt((u-3.52)*1.42,0,1),d=Bt((u-1.21)/3,0,1);return[n+e*(f?.85-p*p*.8:.018),r+u,s+.11*xn(4*d+t)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[sr,ua,sr,yr,ua,yr,yr,yr,yr,yr];for(let u=1;u<l.length;u++){let f=l[u-1],p=l[u];i.panel(a(f,0),a(f,1),a(p,1),a(p,0),c[u-1])}}}function ib(i,t,e){let n=de(t),r=Ct(n,t),s=tn(t)+1.38,o=ro(r,Ct(n-s,t),Ct(n+s,t))+7.35,a=-t;for(let c of[-1,1]){let u=n+c*s,f=Ct(u,t)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,sr),i.post(u,f-.94,a,1.39,1.19,1.19,sr),i.post(u,f-.94,a,1.13,1.38,.86,Eu),i.post(u,f+.44,a,1.11,.84,.85,yr);for(let p=0;p<3;p++){let d=f+1.54+p*.66;i.panel([u-.51,d,a+.41],[u+.51,d+.41,a+.41],[u+.51,d+.72,a+.41],[u-.51,d+.31,a+.41],ua)}for(let p of[-1,1])i.post(u+p*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let p of[-1,1]){let d=u+c*p*1.39;i.post(d,Ct(d,t)-.7,a,.056,o-Ct(d,t)+3.4,.056,Eu),i.post(d,Ct(d,t)-.7,a,.161,.884,.161,sr),i.panel([d,o+1.41,a],[d+c*1.53,o+1.16,a-.43],[d+c*1.53,o+2.11,a-.43],[d,o+2.7,a],p>0?yr:sr)}}i.post(n,o,a,2*s+1.05,1.91,1.04,sr),i.post(n,o-.11,a,2*s+1.05,.12,1.04,yr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,Eu),i.post(n,o-.17,a,2*s+.25,.07,.77,sr);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,ua);if(!e.has(t)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(t===46?"DUST RIOT   /   START":t===On?"FINISH":t/1e3+" KM    /    DUST RIOT",512,62,950);let f=new Fn(c);f.colorSpace=Ze,f.anisotropy=4,e.set(t,new Be({map:f}))}let l=new re(new De(q_(13.5,2*s-5.3),1.69),e.get(t));return l.position.set(n,o+.945,a+.556),l}function Fd(i,t,e,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],p;for(let d=0;d<=o;d++){let g=t+d*s,v=tn(g)+r+.48*xn(d*.87),m=de(g)+e*v,h=-g,_=Ct(m,g),w=d===u||d===o,x=.92-.36*n()-(w?.83:0),y=e*(.21*n()+(w?.57:0)),b=f.map(([A,T])=>[m+y*T-e*(A+.08),_+x+T,h+.18*T]);if(w||(i.post(m,_-.81,h,.143,x+1.23,.171,a),i.post(m,_+x+.306,h,.167,.095,.197,c),i.post(m-e*.134,_+x-.034,h,.142,.068,.072,2696997)),d&&d!==u+1){let A=n()>.5;for(let T=1;T<b.length;T++){let M=T===9||T===4?a:A&&T>5?c:l;i.panel(p[T-1],b[T-1],b[T],p[T],M,.64+.31*n(),.75+.33*n())}}p=b}}function rb(i){let t=new be({vertexColors:!0,roughness:.92,side:we});return t.onBeforeCompile=e=>{e.uniforms.wearAtlas={value:i},e.vertexShader=`varying vec3 vSurface;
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
  `)},t}function sb(i,t,e,n){let r=kl(),s=ha(38708+i),o=n?0:Ui(i),a=i<2e3||i>5900&&i<8100,l=!1;if(n){let u=i+t*s(),f=de(u)-205-77*s(),p=84+81*s()+43*xn(u/211);Au(r,s,f,-u,p,69+s()*33,!0),Au(r,s,f+61,-u-43,43+s()*45,36+s()*19,!0),s()<.74&&Au(r,s,de(u)-117-s()*24,-u+26,23+s()*38,19+s()*14),l=!0}else for(let u of[-1,1])if(o<.5&&s()<(a?.81:.24)){let f=i+s()*t,p=de(f)+u*(a?164+s()*51:184+s()*65),d=a?41+s()*44:22+s()*26,g=a?2+Math.floor(s()*3):2;for(let v=0;v<g;v++){let m=p+u*s()*25,h=-f+s()*90-45,_=v===0?34+s()*19:14+s()*19;Au(r,s,m,h,d*(1-v*.17)+s()*3,_),l=!0}}if(!l)return null;let c=r.finish(e);return c.castShadow=c.receiveShadow=!1,c.name="Skyline "+i,c}function*ob(i,t,e,n,r){let s=kl(),o=ha(i+9476),a=ha(8517+i),l=[],c=r?0:Ui(i),u=i<2e3||i>5900&&i<8100,f=ha(11689+i*23);i>=0&&i<On&&c<.65&&(i===0?(r||Fd(s,19,1,f),Fd(s,74,-1,f)):f()<(u?.67:.32)&&Fd(s,i+7+f()*67,!r&&f()>.5?1:-1,f));for(let p of r?[-1]:[-1,1]){for(let d=0;d<t;d+=12){let g=i+d;g>=0&&g<=On&&Si(g-46)>4&&Si(g-1e3*Math.round(g/1e3))>3&&nb(s,g,p)}yield;for(let d=0;d<48;d++){d%16===0&&(yield);let g=i+o()*t,v=tn(g)+.78+o()**2*19,m=de(g)+v*p,h=.11+o()**2*(v<tn(g)+4?.29:.76);if(d%3===0&&c<.8){let _=2+o()*3;for(let w=0;w<_;w++){let x=m+o()-.5,y=g+o()-.5;eb(s,o,x,Ct(x,y)-.045,-y,.15+o()*.77)}}else if(c<.5||o()>.57){let _=1+o()*2.3;for(let w=0;w<_;w++){let x=m+o()-.5,y=g+o()-.5;Q1(s,o,x,Ct(x,y)-h*.21,-y,h,o()>.42?10049332:12748883),h*=.47}}}}if(c<.7)for(let p=0;p<28;p++){p===14&&(yield);let d=i+a()*t,g=(r||a()>.5?-1:1)*(tn(d)-1.73+a()*5.26),v=.047+a()**2*.102,m=5+a()*12;for(let h=0;h<m;h++){let _=d+(a()-.5)*4.3,w=de(_)+g+a()+a()-1,x=v*(.21+.81*a()**2);Q1(s,a,w,Ct(w,_)-x*.34,-_,x,a()>.41?9133888:11501914)}}for(let p=Math.ceil(i/1e3)*1e3;p<i+t;p+=1e3)p>=0&&p<=On&&l.push(ib(s,p===0?46:p,n));return yield,l.push(s.finish(e)),l}function tm(i){let t={value:new Kt},e=Y_(),n=K_(e,t),r=tb(e,t),s=rb(e),o=120,a=new Map,l=new Map,c=new Map,u=new Map,f=!1;function*p(g,v){let m=g*o,h=yield*Q_(m,o,n,v),_=yield*ob(m,o,s,l,v);return[h,..._]}function d(g){g&&(i.remove(g),g.geometry.dispose())}return(g,v=de(g),m=!1,h=0)=>{let _=Math.floor(g/o),w=f!==m;f=m,t.value.set(m?1:0,h);for(let[T,M]of a)if(w||T<_-1||T>_+6){for(let S of M)d(S);a.delete(T)}for(let T of u.keys())(w||T<_-1||T>_+6)&&u.delete(T);for(let[T,M]of c)(w||T<_-2||T>_+9)&&(d(M),c.delete(T));let x=v-de(g),y=Math.sign(x)*ro(0,Si(x)-20)*wi((Si(x)-20)/20);for(let T=_-2;T<=_+9;T++){if(!c.has(T)){let S=sb(T*o,o,r,m);c.set(T,S),S&&i.add(S)}let M=c.get(T);M&&(M.position.x=y)}let b=0,A;for(let T=_-1;T<=_+6;T++)if(!a.has(T)){u.has(T)||u.set(T,p(T,m));let M=u.get(T),S;do{if(T>_+3){if(b||(A=performance.now()+2),b>=2&&performance.now()>=A)return;b++}S=M.next()}while(!S.done);a.set(T,S.value),i.add(...S.value),u.delete(T)}}}function em(i){let t=new Br({vertexColors:!0,side:we});t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`
   #include <fog_fragment>
   #ifdef USE_FOG
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   if(smoothstep(158.,258.,vFogDepth)>stipple)discard;
   #endif
  `)};let e=new Map,n;function r(s){let o=kl(),a=[];for(let{s:c,d:u,type:f,q:p,seed:d,hostile:g}of s){let v=de(c)+u*(tn(c)+p),m=Ct(v,c),h=-c;if(f===3){let _=g?16724241:2630438;o.post(v,m-.23,h,.077,4.24,.077,6246982);for(let w=0;w<5;w++){let x=b=>[v+.37*u*b,m+3.99-.048*b,h+.16*Math.sin(b*1.5)],y=b=>{let A=x(b);return A[1]-=.99-.12*b+b%2*.16,A};o.panel(y(w),y(w+1),x(w+1),x(w),w===1?16376747:_,.55,1.22)}for(let w=0;w<3;w++)o.post(v,m+w*.32,h,.14,.17,.14,_)}else if(f)f===1?K1(o,v,m,h,-u*1.14,d):j1(o,v,m,h,d*2.39,d);else{let _=g?kl():null;if(q1(o,v,m,h,-u*(.71+.27*Math.sin(d)),d,_),_){let w=_.finish(t);w.position.fromArray(_.pivot),w.geometry.translate(-w.position.x,-w.position.y,-w.position.z),w.userData={d:u,s:c},a.push(w)}}}let l=o.finish(t);for(let c of a)l.add(c);return i.add(l),l}return(s,o,a)=>{let l=Math.floor(s/60);for(let[c,u]of e)(c<l-1||c>l+6||n!==o)&&(u&&(i.remove(u),u.traverse(f=>f.geometry.dispose())),e.delete(c));n=o;for(let c=l-1;c<=l+6;c++){if(!e.has(c)){let f=Is[+o].pieces.filter(p=>Math.floor(p.s/60)===c);e.set(c,f.length?r(f):null)}let u=e.get(c);if(u){u.visible=c*60<=s+260,u.castShadow=c*60<s+68;for(let f of u.children){let p=a.throws?.find(v=>v.s===f.userData.s+3),d=p?a.t-p.at:0,g=Math.sin(Math.min(1,Math.max(0,d)/.68)**.65*Math.PI);f.rotation.z=f.userData.d*g*1.48,f.rotation.x=.45*g}}}}}function da(i,t){let e=Is[+!!i.beach].ambushes[t.id],n=de(e.s)+e.d*(tn(e.s)+1.95+.45*Math.sin(e.seed)),r=Ct(n,e.s)+1.92,s=i.t-t.at,o=Bt(s/1.35,0,1),a=t.x,l=Ct(a,t.s)+.06,c=-t.s;return{age:s,u:o,x:n+(a-n)*o,y:r+(l-r)*o+19*o*(1-o),z:-e.s+(c+e.s)*o,tx:a,ty:l,tz:c}}var{cos:Nd,sin:Vl,PI:ab,max:JS,min:lb}=Math,nm=1.35,im=2.6;function cb(i){let t=new De(2*im,2*im,14,14),e=t.attributes.position;t.rotateX(-ab/2);let n={value:0},r=new xe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{age:n},vertexShader:`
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
   }`}),s=new re(t,r);s.renderOrder=2,i.add(s);let o,a,l;return{marker:s,update({tx:c,ty:u,tz:f,age:p}){if(s.visible=!0,c!==o||f!==a||u!==l){s.position.set(c,u,f);for(let d=0;d<e.count;d++)e.setY(d,Ct(c+e.getX(d),-f-e.getZ(d))-u+.09);e.needsUpdate=!0,t.computeBoundingSphere(),o=c,a=f,l=u}n.value=p}}}function fb(i){let t=[[0,-.29],[.116,-.29],[.139,-.254],[.139,-.186],[.139,.016],[.139,.072],[.055,.135],[.055,.283],[.067,.3],[.034,.321],[.028,.416],[0,.42]],e=new bi(t.map(s=>new Kt(...s)),12),n=[];for(let s=0;s<e.attributes.position.count;s++){let o=s%t.length,a=new oe(o>=9?16755252:o===4||o===3?16761945:o===8?13996355:3232314);n.push(a.r,a.g,a.b)}e.setAttribute("color",new fe(n,3));let r=new re(e,new be({vertexColors:!0,roughness:.21,metalness:.26}));return i.add(r),r}function ub(i){let t=new ln().copy(new De(2,2)),e=f=>{let p=new ze(new Float32Array(768),4).setUsage(ye);return t.setAttribute(f,p),p},n=e("place"),r=e("fx"),s=new Uint8Array(16384),o=12;for(let f=0;f<s.length;f++)s[f]=(o=Math.imul(o,1664525)+1013904223>>>0)>>>24;let a=new nn(s,128,128,Oi);a.generateMipmaps=!0,a.magFilter=Ne,a.minFilter=rn,a.wrapS=a.wrapT=en,a.needsUpdate=!0;let l=new xe({uniforms:{tile:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),c=new re(t,l);c.renderOrder=5,c.frustumCulled=!1,i.add(c);let u=0;return{add(f,p,d,g,v,m,h,_){u>=192||_<=0||(n.setXYZW(u,f,p,d,g),r.setXYZW(u++,v,m,h,_))},flush(){c.visible=u>0,t.instanceCount=u,u&&(n.needsUpdate=r.needsUpdate=!0),u=0}}}function rm(i){let t=new Re,e=[];t.name="Roadside ambush",t.visible=!1,i.add(t);let n;return(r,s,o)=>{if(t.visible=!1,!r.throws?.length)return;let a=0;for(let l of r.throws){if(a>=3||l.s-s.s>150||l.s-s.s<-34)continue;let c=da(r,l);if(c.age<0||c.age>=nm+3)continue;t.visible=!0,n??=ub(t);let u=e[a]??={ring:cb(t),object:fb(t)};a++,u.ring.update(c);let{x:f,y:p,z:d,tx:g,ty:v,tz:m,age:h}=c,_=h-nm,w=u.object;if(w.visible=_<0,_<0){w.position.set(f,p,d),w.rotation.set(h*5.2,l.id*.52,h*6.17);let x=w.localToWorld(new H(0,.403,0));for(let y=11;y>0;y--){let b=y*.028;if(b>h)continue;let A=da(r,{...l,at:l.at+b});n.add(A.x,A.y+b*1.47,A.z,.13+.034*y,0,y*.22,h,.53*(1-y/12)),n.add(A.x,A.y+b,A.z,.39-y*.021,1,y*.11,h,1-y/12)}n.add(x.x,x.y+.124,x.z,.39,2,l.id,h,1),n.add(f,p,d,.89,1,.13,h,.24)}else{let x=lb(1,(3-_)*2.4);for(let y=0;y<12;y++){let b=(_*.69+y/12)%1;b>_*.69||n.add(g+b*b*2.1+Vl(43*y)*.75,v+.51+5.6*b,m+Nd(11*y)*.72,1.12+b*1.39,0,y*.37,_,.75*(1-b)*x)}for(let y=0;y<15;y++){let b=y*2.4,A=Math.sqrt(y/15)*2.33,T=g+A*Vl(b),M=m+A*Nd(b),S=(1.31-A*.22+.16*Vl(y+18*_)+.13*Vl(y*13+7*_))*x;n.add(T,Ct(T,-M)+S*.58,M,S,2,y*.31,_,.99)}for(let y=0;y<20;y++){let b=(_+y*.05)%1,A=y*2.4;b>_||n.add(g+Vl(A)*(1+b)+b,v+.37+b*2.79,m+Nd(A)*(1+b),.043,1,y,_,(1-b)*x)}_<.32&&n.add(g,v+.68,m,1.62+_*6,1,0,_,1-_/.32)}}for(let l=a;l<e.length;l++)e[l].ring.marker.visible=e[l].object.visible=!1;n?.flush()}}function hb(){let e=new Uint8Array(262144),n=new Float32Array(256*256),r=1681,s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,o=Float32Array.from({length:256*256},s);function a(c,u,f){let p=c|0,d=u|0,g=c-p,v=u-d,m=g*g*(3-2*g),h=v*v*(3-2*v),_=p&f,w=p+1&f,x=(d&f)*256,y=(d+1&f)*256;return(o[x+_]*(1-m)+o[x+w]*m)*(1-h)+(o[y+_]*(1-m)+o[y+w]*m)*h}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=u+c*256,p=a(u/32,c/32,7),d=a(u/16,c/16,15),g=a(u/8,c/8,31),v=a(u/4,c/4,63),m=a(u/2,c/2,127);n[f]=p+.58*d+.31*g+.155*v+.072*m+.033*o[f],e[f*4+2]=255*(.35*p+.26*d+.19*g+.11*v+.06*m+.03*o[f]);let h=u/8+.53*d,_=c/8+.47*p,w=8,x=8;for(let y=(_|0)-1;y<=(_|0)+1;y++)for(let b=(h|0)-1;b<=(h|0)+1;b++){let A=(b&31)+(y&31)*32,T=h-b-o[A],M=_-y-o[A+1324],S=T*T+M*M;S<w?(x=w,w=S):S<x&&(x=S)}e[f*4+3]=255*Math.max(0,1-(Math.sqrt(x)-Math.sqrt(w))*4.7)}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=(u+c*256)*4;e[f]=ki.clamp(128+345*(n[(u+1&255)+c*256]-n[(u-1&255)+c*256]),0,255),e[f+1]=ki.clamp(128+345*(n[u+(c+1&255)*256]-n[u+(c-1&255)*256]),0,255)}let l=new nn(e,256,256);return l.generateMipmaps=!0,l.minFilter=rn,l.magFilter=Ne,l.wrapS=l.wrapT=en,l.needsUpdate=!0,l}function db(){let i=[-1.25,-.5,0,.25],t=[-1.25,-.5,-.125],e=[];for(let f=0;f<16;f+=.125)t.push(f);for(let f=.5;f<16;f+=.5)i.push(f);for(let f=16;f<34;f++)i.push(f),t.push(f);for(let f=34;f<94;f+=2.5)i.push(f),t.push(f);let n=[94,102,110,118,126,134,142,150,158,172,186,208,246,320,450,660,920,1200,1600];i.push(...n),t.push(...n);for(let f=-1600;f<-128;f+=128)e.push(f);for(let f=-128;f<-32;f+=4)e.push(f);for(let f=-32;f<-9;f++)e.push(f);for(let f=-9;f<15;f+=.125)e.push(f);for(let f=15;f<96;f++)e.push(f);for(let f=96;f<224;f+=2)e.push(f);for(let f=224;f<480;f+=8)e.push(f);e.push(480,520,576,640,768,960,1200,1600);let r=new pe,s=[],o=[0],a=e.map(f=>f>=-9&&f<=15?t:i);for(let f of a)o.push(o.at(-1)+f.length);let l=new Float32Array(o.at(-1)*3);for(let f=0;f<e.length;f++){let p=a[f],d=o[f];for(let _=0;_<p.length;_++)l[3*(d+_)]=p[_];if(!f)continue;let g=a[f-1],v=o[f-1],m=0,h=0;for(;m<g.length-1||h<p.length-1;)(g[m+1]??1/0)<=(p[h+1]??1/0)?(s.push(v+m,v+m+1,d+h),m++):(s.push(v+m,d+h+1,d+h),h++)}let c=new ve(l,3).setUsage(ye);r.setAttribute("position",c),r.setIndex(s);let u;return{geo:r,move(f){let p=Math.floor(f/8)*8;if(p!==u){u=p;for(let d=0;d<e.length;d++){let g=p+e[d],v=de(g);for(let m=o[d];m<o[d+1];m++)l[3*m+1]=v,l[3*m+2]=g}c.needsUpdate=!0}}}}var pb=`
uniform float seconds;
varying vec3 vSea;
varying vec3 vSurf;
varying vec4 vBow;
uniform vec4 wheel[4];
uniform vec2 heading[4];
uniform int wetCount;
${fc}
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
`,mb=`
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
`;function sm(i){let t,e,n=Array.from({length:4},()=>new ke),r=Array.from({length:4},()=>new Kt);return(s,o,a,l=[])=>{if(!a){t&&(t.visible=!1);return}if(!t){e=db();let u=new xe({vertexShader:pb,fragmentShader:mb,side:we,uniforms:{chop:{value:hb()},seconds:{value:0},wheel:{value:n},heading:{value:r},wetCount:{value:0}}});t=new re(e.geo,u),t.name="Tidal shelf",t.frustumCulled=!1,i.add(t)}t.visible=!0,e.move(s),t.material.uniforms.seconds.value=o;let c=0;for(let u=0;u<2;u++)for(let f of l){if(c===4)break;if(!f.front||!!f.local!=(u===0)||f.power<=0)continue;let p=f.power*ki.smoothstep(f.reach,0,.39)*(1-ki.smoothstep(f.reach,12.5,16))*(1-ki.smoothstep(Math.abs(f.s-s),4,7));p<=0||(n[c].set(f.x,f.s,f.side,p),r[c].set(f.dx,f.ds),c++)}t.material.uniforms.wetCount.value=c}}var{min:Bd,max:om,floor:gb}=Math;function xb(){let t=new Uint8Array(4096),e=245;for(let r=0;r<t.length;r++)t[r]=(e=Math.imul(e,1664525)+1013904223>>>0)>>>24;let n=new nn(t,64,64,Oi);return n.wrapS=n.wrapT=en,n.generateMipmaps=!0,n.magFilter=Ne,n.minFilter=rn,n.needsUpdate=!0,n}function am(i){let t;return(e,n,r,s,o)=>{!t&&s&&(t=vb(i)),t?.(e,n,r,s,o)}}function vb(i){let t=[192,192,640,2560],e=[0,192,384,1024],n=3584,r=new Uint32Array(8),s=729,o=()=>((s=Math.imul(s,1664525)+1013904223>>>0)>>>0)/4294967296,a=new ln;a.setAttribute("position",new fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);function l(b){let A=new ze(new Float32Array(n*4),4).setUsage(ye);return a.setAttribute(b,A),A}let c=l("spawn"),u=l("flow"),f=l("style"),p={clock:{value:0},noiseMap:{value:xb()}},d=new xe({transparent:!0,depthWrite:!1,side:we,uniforms:p,vertexShader:`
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
   }`});d.forceSinglePass=!0,a.instanceCount=n;let g=new re(a,d);g.name="Tire spray and foam",g.frustumCulled=!1,g.visible=!1,g.renderOrder=4,i.add(g);let v=null,m=-1/0,h=!1,_=new Uint8Array(40),w=new Uint8Array(40);function x(){s=729,u.array.fill(0),_.fill(0),r.fill(0),g.visible=!1,m=-1/0}function y(b,A,T,M,S,I,E,C,R,P,F,V){let B=t[A]>>2,tt=b?e[A]+r[A]++%(B*3):e[A]+B*3+r[A+4]++%B;c.setXYZW(tt,T,M,-S,I),u.setXYZW(tt,E,C,R,P),f.setXYZW(tt,A,F,V,o()),h=!0,m=om(m,I+P)}return(b,A,T,M,S)=>{let I=b.t;if(!M||I<0){v!==null&&x(),v=null;return}v!==null&&(I<v||I-v>.45)&&x();let E=Bd(.1,om(0,v===null?T:I-v));if(v=I,p.clock.value=I,h=!1,I<m)for(let C=0;C<t[0];C++){let R=C*4;if(u.array[R+3]<=0||I-c.array[R+3]>=u.array[R+3])continue;let P=I-c.array[R+3],F=P*(1-.44*P/u.array[R+3]),V=-c.array[R+2]-u.array[R+2]*F,B=c.array[R]+u.array[R]*F,tt=B-de(V),k=tt-xi(V,I);c.array[R+1]=Dd(B,V,I,tt,k)+.032,k<-.2&&(u.array[R+3]=0),h=!0}if(E>0){w.fill(0);for(let R of S??fa(b,A)){let{x:P,y:F,s:V,dx:B,ds:tt,side:k,front:G,power:q,speed:Z,local:ot,i:K,k:W}=R,O=4*K+W,Q=!_[O];w[O]=1;let dt=Z*E,Mt=ot?1:.18,Dt=Bt(q+(Q?.16:0),.05,1.25),pt=Dt*(G?1.15:.78),L=Bd(100,gb(o()+Mt*((G?28:21)*dt*Dt+(Q?21:0))));for(let ft=0;ft<L;ft++){let vt=Q?0:o()*E,Tt=o()<.19,_t=o(),Ft=o(),Ut=(1.1+4.8*_t)*pt*(Tt?.83:1),Rt=(2.9+Ft*6.5)*(1-.21*_t)*k*pt,ie=G&&o()<.45,zt=Z*(ie?.56+.35*o():G?.23+.37*o():.14+.24*o()),z=zt*B+Rt*tt,U=-zt*tt+Rt*B,it=ie?o():0,X=k*(.07+.18*o()+it*Dt*.74),at=(ie?.63-.65*it*it:G?.27:-.12)+o()*.17-Z*vt,$=P+tt*X+B*at,gt=V-B*X+tt*at,yt=o(),At=Tt?.068+yt*.114:.003+yt*yt*.012;y(ot,Tt?2:3,$,F+.045+o()*.068+(ie?Dt*(.22+.36*it):0),gt,I-vt,z,Ut,U,Bd(.39+o()*.34,.07+Ut*.197),At,Tt?.42+o()*.26:.55+o()*.39)}if(o()<dt*1.9*Mt||Q){let ft=k*pt*(2+3*o()),vt=Z*.16;y(ot,1,P,F+.08,V,I,ft*tt+B*vt,1+pt*2.3,ft*B-tt*vt,.57+o()*.32,.18+o()*.24,.18*Dt)}if(!G&&(o()<dt*1.5*Mt||Q)){let ft=k*Dt*(1.2+1.52*o());y(ot,0,P,F+.032,V,I,tt*ft,Math.atan2(B,tt),B*ft,1.02,.87+o()*.49,.74*Dt)}}let C=_;_=w,w=C}g.visible=I<m,h&&(c.needsUpdate=u.needsUpdate=f.needsUpdate=!0)}}function Ru(){let i=0,t=0,e=0,n=0,r=[1,.84,.7,.59,.53];function s(){i=t=e=n=0}function o(a){if(!(a>.001))return r[i];if(e+=Math.min(.1,a),t++,t>=8){let l=e/t;l>.031?(i=Math.min(r.length-1,i+(l>.06?2:1)),n=0):(n=l<.019?n+e:0,n>4&&(i=Math.max(0,i-1),n=0)),t=e=0}return r[i]}return{reset:s,sample:o}}var pa;function yb(){if(pa)return pa;let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=794,n=()=>(e=e*16807%2147483647)/2147483647;t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=t.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),t.fillStyle=f,t.fillRect(l-u*5,c-u*5,u*10,u*10),t.strokeStyle="#00c400",t.lineWidth=2,t.beginPath(),t.arc(l,c,u*1.15,1.13,2.97),t.stroke();for(let p=0;p<8;p++){t.strokeStyle="#00a300",t.lineWidth=n()*2+.8,t.beginPath();let d=n()*6.28,g=u+n()*8;t.moveTo(l+g*Math.cos(d),c+g*Math.sin(d)),t.lineTo(l+(g+5)*Math.cos(d),c+(g+3)*Math.sin(d)),t.stroke()}}if(r%2)for(let a=0;a<8;a++){t.strokeStyle="#005e00",t.lineWidth=n()*3+.65,t.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;t.moveTo(l,c),t.lineTo(l+u*.3,c-7),t.lineTo(l+u,c-u*.23-1),t.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;t.beginPath(),t.moveTo(o,a),t.strokeStyle="#0000a7",t.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,t.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));t.stroke()}for(let l=0;l<5;l++)t.beginPath(),t.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),t.stroke()}return pa=new Fn(i),pa.wrapS=pa.wrapT=en,pa}var zd=new WeakMap;function _b(i,t,e){if(zd.has(i))return zd.get(i);let n=[i],r=yb();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+t+"-"+e,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return zd.set(i,n),n}var ma;function bb(i){if(ma)return ma.clone();let t=i(),e=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new pe;f.setAttribute("position",new fe([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),t.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:e);o<4&&t.bar(e,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&t.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return t.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),ma=t.finish(new be({vertexColors:!0,side:we,metalness:.51,roughness:.41})),ma.castShadow=!0,ma.name="Torn armor",ma.clone()}function lm(i,t,e,n,r,s){let o=[];for(let p of i.children)!p.isMesh||p.material.map||o.push({node:p,slots:_b(p.material,p.material===r,p.material===s)});let a=bb(n),[l,c,u]=t===1?[-.304,.776,1.927]:t===2?[-.31,.736,1.942]:t===3?[e===0?-.565:-.375,.83,e===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(d,g,v){let m=d<=26?3:d<=53?2:d<=80?1:0;if(m!==f){for(let h=0;h<o.length;h++)o[h].node.material=o[h].slots[m];a.visible=m>=2,f=m}if(a.visible){let h=.037*Math.sin(g*18)+.059*Math.min(1,v/37)*Math.sin(g*33);a.rotation.set(-.16+h,.24+h,m===3?.92+h:.26+h)}}}var Gl=new H;function Vi(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Gl.copy(t),Gl[n]=0,Gl.normalize();let c=.5*o/(o+a),u=1-Gl.angleTo(i)/l;return Math.sign(Gl[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Gi=class i extends yn{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,u=new H(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,v=new H,m=.5/o;for(let h=0,_=0;h<f.length;h+=3,_+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*s,f[h+1]=u.y*Math.sign(l.y)+c.y*s,f[h+2]=u.z*Math.sign(l.z)+c.z*s,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/g)){case 0:v.set(1,0,0),d[_+0]=Vi(v,c,"z","y",s,n),d[_+1]=1-Vi(v,c,"y","z",s,e);break;case 1:v.set(-1,0,0),d[_+0]=1-Vi(v,c,"z","y",s,n),d[_+1]=1-Vi(v,c,"y","z",s,e);break;case 2:v.set(0,1,0),d[_+0]=1-Vi(v,c,"x","z",s,t),d[_+1]=Vi(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),d[_+0]=1-Vi(v,c,"x","z",s,t),d[_+1]=1-Vi(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),d[_+0]=1-Vi(v,c,"x","y",s,t),d[_+1]=1-Vi(v,c,"y","x",s,e);break;case 5:v.set(0,0,-1),d[_+0]=Vi(v,c,"x","y",s,t),d[_+1]=1-Vi(v,c,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Vn=9015448,si=4605511,ai=1777704,oi=593168,Iu=14603185,cm=13997636,so=16752147,va=14825238,{sin:xs,cos:oo,PI:ya}=Math,fm=ya*2,Mb=new Be({vertexColors:!0,toneMapped:!1}),Pu=(i,t)=>(i.castShadow=!0,i.name=t,i),xa=(i,t,e,n,r,s,o,a,l=.024)=>i.put(new Gi(s,o,a,1,l),t,e,n,r),Ie=(i,t,e,n,r,s=0,o=0,a=e,l=16)=>i.bar(t,e,[s,o,n],[s,o,r],l,a),Od=new Map;function ga(i,t){return Od.has(i)||Od.set(i,t()),Od.get(i).clone()}function wb(i,t,e,n,r){let s=i(),o=e-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(ai,u,o-.141,c,.093,.242,.101),s.box(Vn,u,o-.051,c,.117,.044,.129),s.bar(Iu,.023,[u,o,c],[u,o+.027,c],6)}s.box(si,a*.251,o-.024,0,.112,.055,.64),s.bar(si,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(Vn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}xa(s,ai,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,Vn],[.19,.048,.085,oi],[.212,.023,.118,si]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*xs(a*ya/6),c=.181*oo(a*ya/6);s.bar(Vn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(ai,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(si,.056,[a*.147,o+.155,0],[l,e,0],8),s.bar(ai,.086,[l*.96,e,0],[l+a*.045,e,0],12),s.bar(Vn,.05,[l+a*.046,e,0],[l+a*.066,e,0],8)}return Pu(s.finish(t),"Hood cradle")}function Sb(i,t){let e=i();xa(e,si,0,0,.01,.34,.308,.656,.047),xa(e,ai,0,.013,.327,.299,.23,.074),e.box(oi,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)e.box(n===0?va:Vn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){e.box(Vn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])e.bar(Iu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}e.box(oi,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)e.box(si,0,.195,n*.046,.208,.021,.024);xa(e,ai,0,.226,.131,.121,.114,.192),Ie(e,oi,.047,.234,.241,0,.226),Ie(e,va,.028,.241,.244,0,.226),xa(e,ai,-.293,-.041,-.028,.224,.247,.445),e.box(Vn,-.407,-.026,-.028,.016,.189,.329),e.box(oi,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)e.box(so,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*xs(ya*r);Ie(e,cm,.019,.105,-.072,s,o,.019,7),Ie(e,Iu,.021,.103,.116,s,o,.021,7),Ie(e,va,.019,-.072,-.128,s,o,.002,7),e.box(ai,s,o,.032,.034,.044,.029)}return e.box(oi,.169,.012,-.135,.028,.101,.174),e.box(cm,.186,.014,-.123,.009,.029,.118),Ie(e,oi,.179,-.286,-.419),Ie(e,Vn,.191,-.355,-.377),Ie(e,si,.175,-.41,-.523),Pu(e.finish(t),"Heavy receiver")}function Tb(i,t){let e=i();Ie(e,oi,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*xs(n*fm/6),s=.098*oo(n*fm/6);Ie(e,Vn,.035,-.494,-1.396,r,s,.035,10),Ie(e,ai,.039,-1.309,-1.442,r,s,.039,10),Ie(e,Vn,.041,-1.428,-1.453,r,s,.041,10),Ie(e,oi,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])Ie(e,ai,.164,n+.046,n-.036),Ie(e,n<-1?so:si,.17,n+.012,n-.019),Ie(e,Vn,.16,n-.036,n-.044);return Pu(e.finish(t),"Rotating barrels")}function Ab(i,t){let e=i();Ie(e,ai,.252,.324,-.932),Ie(e,si,.26,.281,-.194),Ie(e,oi,.223,.324,.339),Ie(e,Vn,.189,.339,.348),Ie(e,ai,.166,.348,.355);for(let n=0;n<5;n++)e.box(si,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*ya/4;e.box(n%2===0?7695191:si,-xs(r)*.247,oo(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])e.bar(Vn,.014,[-xs(r)*.261,oo(r)*.261,s],[-xs(r)*.282,oo(r)*.282,s],6)}for(let[n,r]of[[.241,Vn],[.168,so],[-.212,oi],[-.83,oi],[-.866,so],[-.934,si]])Ie(e,r,.279,n+.024,n-.024);Ie(e,Vn,.258,-.955,-1.006),Ie(e,oi,.224,-1.006,-1.009),Ie(e,si,.193,-1.009,-1.011),Ie(e,oi,.169,-1.011,-1.014);for(let n of[-1,1]){e.box(ai,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)e.box(so,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);Ie(e,Vn,.027,.257,-.926,n*.208,.203,.027,8)}return xa(e,oi,0,.279,.024,.173,.146,.253),Ie(e,si,.058,.151,.168,0,.282),Ie(e,va,.039,.168,.171,0,.282),e.box(Iu,0,.275,-.537,.057,.018,.279),Pu(e.finish(t),"Siege launcher")}function um(i,t,e,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][e],o=r?.409:.348,a=s+o,l=-1.29,c=ga("base"+s+o,()=>wb(i,t,a,o,r));c.position.z=l;let u=r?ga("launcher",()=>Ab(i,t)):ga("receiver",()=>Sb(i,t)),f=r?ga("nose",()=>{let p=i();return Ie(p,va,.141,-1.014,-1.075,0,0,.108),Ie(p,so,.108,-1.075,-1.095,0,0,.093),Ie(p,ai,.093,-1.095,-1.172,0,0,.026),p.finish(t)}):ga("rotor",()=>Tb(i,t));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var Eb=new H(0,0,-1);function hm(i,t,e,n){let r=ga("missile",()=>{let f=t();Ie(f,si,.136,1.09,.246),Ie(f,so,.141,.459,.366),Ie(f,va,.137,.248,0,0,0,.012);for(let v=0;v<4;v++){let m=v*ya/2;f.box(ai,-xs(m)*.145,oo(m)*.145,.927,.037,.228,.281,0,0,m)}let p=f.finish(e),d=t();Ie(d,16741152,.124,1.084,2.42,0,0,.012),Ie(d,16773038,.144,1.09,1.83,0,0,.032),p.add(d.finish(Mb));let g=n.clone();return g.position.z=1.26,g.scale.setScalar(2.8),p.add(g),p});r.name="Rocket flight";let s=new pe,o=new Float32Array(114);s.setAttribute("position",new ve(o,3).setUsage(ye));let a=new Nr(s,new Ko({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new H,c=new H,u=new H;return{dispose(){s.dispose(),a.material.dispose()},update(f,p,d){let g=(p-f.rocketT)/.32;if(a.visible=!!f.round&&g>=0&&g<2,r.visible=a.visible&&g<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,g).applyQuaternion(d),r.quaternion.setFromUnitVectors(Eb,u.copy(c).normalize().applyQuaternion(d)),r.rotateZ(g*10)),a.material.opacity=.64*Math.min(1,2-g),a.material.size=1.17+g*.99;let v=Math.floor(Math.min(1,g)*38);s.setDrawRange(0,v);for(let m=0;m<v;m++){let h=g-m/38;u.copy(l).addScaledVector(c,m/38),u.x+=h*.42*xs(m*5),u.y+=h*(.43+.3*oo(m*41)),u.applyQuaternion(d).toArray(o,m*3)}s.attributes.position.needsUpdate=!0}}}var Wr=H,ar=8947068,Hi=1250583,_a=3290426,Vd=13155755,Hl=14062910,dm=16767614,pm=.866,Du=-.756,mm=[1.66,1.74,1.58,1.66],kd=new Map,Wl,Gd,gm,Hd,xm;function Cb(i,t,e){if(!kd.has(e)){let n=i(),r=mm[e];for(let o of[-1,1]){let a=o*pm;n.box(_a,a,r-.137,Du,.224,.068,.489),n.box(ar,a,r-.177,Du,.209,.024,.472);for(let l of[-1,1]){let c=Du+l*.16;n.bar(_a,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(Hi,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(ar,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(Hi,a,r-.093,c,.211,.045,.055),n.bar(Vd,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(t);s.castShadow=!0,kd.set(e,s)}return kd.get(e).clone()}function Rb(i,t){if(Wl)return;let e=i(),n=(f,p,d,g,v=12,m=p)=>e.bar(f,p,[0,0,d],[0,0,g],v,m);e.put(new Gi(.193,.184,.623,1,.023),_a,0,0,-.046),e.box(Hi,0,.088,-.059,.118,.043,.532),e.box(ar,0,.111,-.084,.07,.009,.452),e.box(Hi,0,.112,.098,.111,.083,.138),e.box(12721162,0,.122,.169,.073,.021,.012),e.box(Hi,0,.011,.268,.139,.12,.045),e.box(ar,0,.015,.292,.11,.087,.012),e.box(Hi,0,.013,.301,.073,.049,.008),e.box(Hl,0,.009,.306,.05,.013,.005),e.box(ar,.1,0,-.026,.019,.104,.238),e.box(Hi,.112,.003,-.029,.01,.081,.19),e.box(Hl,.117,-.024,-.026,.006,.013,.139),e.box(_a,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let p=f*.051-.123;e.bar(Hl,.018,[-.137,.093,p],[-.068,.093,p],6),e.box(Hi,-.117,.099,p,.023,.028,.027)}for(let f of[-1,1]){for(let p of[.187,-.252])e.bar(Vd,.014,[f*.099,.025,p],[f*.108,.025,p],6);e.box(ar,f*.098,.063,-.052,.01,.013,.52),e.box(Hi,f*.084,-.064,-.099,.037,.051,.448)}n(ar,.083,-.348,-.407),n(Hi,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?ar:_a,.087,-.429-.054*f,-.46-.054*f,10);n(ar,.087,-.866,-.93,10,.056),n(_a,.044,-.928,-1.361),n(Vd,.049,-1.021,-1.059),n(Hi,.066,-1.34,-1.539),n(ar,.07,-1.337,-1.374),n(Hl,.071,-1.38,-1.397),n(ar,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)e.box(Hi,0,0,-1.418-f*.033,.137,.045,.018);Wl=e.finish(t),Wl.castShadow=!0,Wl.name="Riot pod";let r=i();r.bar(Hl,.024,[0,-.059,0],[0,.051,0],8),r.bar(dm,.026,[0,-.063,0],[0,-.055,0],8),r.bar(dm,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Gd=r.finish(new be({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let p=2.4*f,d=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[d*Math.cos(p),d*Math.sin(p),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),gm=s.finish(new Be({vertexColors:!0,transparent:!0,blending:hi,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,p]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,p);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new Fn(o);c.colorSpace=Ze,Hd=new xl(new Jo({map:c,blending:hi,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),xm=u.finish(new Be({vertexColors:!0,transparent:!0,blending:hi,depthWrite:!1,toneMapped:!1,side:we}))}function vm(i,t,e,n,r,s){Rb(n,r);let o=Tr(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?um(n,r,e,s,a):null,u=a?hm(i,n,r,Hd):null,f=c?.muzzle||1.566;t.add(c?.base||Cb(n,r,e));let p=(c?[1]:[-1,1]).map(R=>{let P=new Re,F=c?.gun||Wl.clone(),V=gm.clone(),B=Hd.clone();return c?P.position.set(0,c.y,c.z):P.position.set(R*pm,mm[e],Du),P.rotation.order="YXZ",F.scale.x=R,P.add(F),t.add(P),F.add(V,B),V.position.z=-f,B.position.z=-f-.24,V.visible=B.visible=!1,{d:R,pivot:P,gun:F,spark:V,glow:B,age:5,gain:1}}),d=Array.from({length:14},()=>({life:0,p:new Wr,v:new Wr,spin:0})),g=new _n(Gd.geometry,Gd.material,d.length);g.name="Spent brass",g.frustumCulled=!1,g.instanceMatrix.setUsage(ye);let v=xm.clone(),m=new Ve,h=new Wr(0,1,0);v.visible=g.visible=!1,i.add(g,v);let _=0,w=0,x=1,y=0,b=new pn,A=new Wr,T=new Wr,M=new Wr,S=new Wr,I=new Wr,E=new Wr;function C(R,P,F){let V=R.round||0,B=V>_&&!R.out&&!R.reboot;if(V<_||R.reboot||R.out){x=1;for(let k of d)k.life=0;for(let k of p)k.age=1}_=V,x+=P,b.copy(i.quaternion).invert(),u&&(u.update(R,F,b),c.part.visible=!!R.ammo),B&&(x=0,a?M.set(R.ex,R.ey,-R.es):M.set(R.dx,1.91+R.dy,-R.beam).add(i.position),T.copy(M).sub(i.position).applyQuaternion(b).sub(t.position).applyQuaternion(m.quaternion.copy(t.quaternion).invert()));for(let k of p){let{pivot:G,gun:q,d:Z,glow:ot,spark:K}=k;if(k.age+=P,B){let O=I.copy(T).sub(G.position),Q=Math.max(3,-O.z);G.rotation.y=Bt(-Math.atan2(O.x,Q),-.2,.2),G.rotation.x=Bt(Math.atan2(O.y,Q),-.107,.158)}else if(x>.19){let O=Math.exp(-P*10);G.rotation.y*=O,G.rotation.x*=O}if(B&&(c||Z===(V%2?1:-1))&&(k.age=0,k.gain=.73+Math.random()*.59,K.rotation.z=Math.random()*6.28,!a)){let O=d[w++%d.length];O.life=1,O.spin=14+Math.random()*26,O.p.set(l?.192:.15*Z,.023,l?-.121:-.032).applyQuaternion(G.quaternion).add(G.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(i.quaternion).add(i.position),O.v.set(Z*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),O.v.x+=R.vx,O.v.z-=R.v*Math.cos(R.yaw),O.v.y+=R.vy,S.set(0,0,-f).applyQuaternion(G.quaternion).add(G.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(i.quaternion).add(i.position),A.copy(M).sub(S),y=A.length(),A.normalize()}l&&(c.part.rotation.z+=P*[0,23,40,57][ka(R)]*Math.exp(-k.age*3.5)),q.position.z=(a?.16:l?.117:.081)*Math.exp(-k.age*(a?9:26));let W=Math.max(0,1-k.age*(a?8:16))*k.gain*(a?1.7:l?1.36:1);K.visible=ot.visible=W>0,W>0&&(K.scale.setScalar(W),ot.scale.setScalar(1.32*W))}let tt=Bt(x/.078,0,1);if(v.visible=tt<1&&y>.3,v.visible){let k=Math.min(y,.5+tt*y),G=Math.max(0,k-Math.min(4.15,y*.32));v.position.copy(S).addScaledVector(A,(k+G)*.5).sub(i.position).applyQuaternion(b),v.scale.set(1,k-G,1),v.quaternion.setFromUnitVectors(h,E.copy(A).applyQuaternion(b))}g.count=0;for(let k of d)if(k.life>0){let G=B&&k===d[(w-1)%d.length]?0:P;if(k.life-=G,k.p.addScaledVector(k.v,G),k.v.multiplyScalar(Math.exp(-.44*G)),k.v.y-=9.81*G,k.p.y<=Ct(k.p.x,-k.p.z)){k.life=0;continue}m.position.copy(k.p).sub(i.position).applyQuaternion(b),m.rotation.set(k.life*k.spin,k.life*17,k.life*9),m.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*k.life))),m.updateMatrix(),g.setMatrixAt(g.count++,m.matrix)}g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0)}return{update:C,dispose(){g.dispose(),u?.dispose()}}}var{PI:Lu,sin:Xl,cos:Sa,sqrt:_m,abs:Ib,min:bm,max:Uu}=Math,ba=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Ta(i,t){let e=0;for(;e<ba.length-2&&ba[e+1][0]<i;)e++;let n=ba[e],r=ba[e+1],s=ba[e-1]||n,o=ba[e+2]||r,a=r[0]-n[0],l=Uu(0,bm(1,(i-n[0])/a)),c=(r[t]-s[t])/(r[0]-s[0]),u=(o[t]-n[t])/(o[0]-n[0]);return n[t]+(r[t]-n[t])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function ym(i,t,e){let n=[],r=[],s=[];for(let a=0;a<=t;a++)for(let l=0;l<=i;l++){n.push(...e(l/i,a/t)),s.push(l/i,a/t);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new pe;return o.setAttribute("position",new fe(n,3)),o.setAttribute("uv",new fe(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function pi(i,t,e,n=0){let r=Ta(t,2),s=Ta(t,3),o=e>0?s*(1-.112*e)*_m(Uu(0,1-e**5)):s*(1+.13*e**3);return[i*(o+n),r+e*(e>0?Ta(t,1)-r:.746),t]}function ql(i,t,e=0){let n=Sa(t*Lu/2),r=Ta(i,2);return[Math.sign(t)*Ta(i,3)*(1-.112*n)*_m(Uu(0,1-n**5)),r+(Ta(i,1)-r)*n+e,i]}function Ti(i,t){return Array.from({length:i+1},(e,n)=>t(n/i))}function En(i,t,e,n,r=6){let s=new _i(n.map(o=>new H(...o)));i.put(new ds(s,r,e,6,!1),t,0,0,0)}function Xr(i,t,e,n,r,s,o,a,l=0){i.put(new An(1,18,10).scale(s,o,a),t,e,n,r,l)}function Ma(i,t,e,n,r,s,o,a,l=0){let c=new Je(s,a,6,32).scale(1,o/s,1);i.put(c,t,e,n,r,l)}var Nn=12630706,qr=14868958,li=921619,wa=2303272,lr=4802631,Pb=[13555164,1053466,10790828,14248740,1255760],Db=[47103,16721184,16763648,16759884,16773071],Lb=["526","71","13","27","88"];function Mm(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new Re,c=t(),u=t(),f=t(),p=t(),d=t(),g=t(),v=Pb[i],m=Db[i],h=i===1||i===4,_=i===1||i===3?1.37:1.327,w=(S,I,E,C,R)=>S.put(ym(E,C,R),I,0,0,0);w(c,v,32,54,(S,I)=>ql(-1.84+3.37*I,2*S-1));function x(S,I,E){w(d,1582127,I,E,S);for(let C of[R=>S(R,0),R=>S(R,1),R=>S(0,R),R=>S(1,R)]){let R=Ti(12,C);En(f,li,.016,R,12),En(u,i===1?lr:Nn,.007,R.map(([P,F,V])=>[P*1.01,F+.011,V*1.007]),12)}}for(let S of[-1,1]){let I=S>0;x((E,C)=>{let R=2*E-1,P=2*C-1,F=I?1.164+.191*P*(1-.23*R**6)-.077*R*R:-.578+.171*P*(1-.14*R**8)+.108*R*R;return ql(F,R*(I?.367:.418)*(1-.068*P**6),.014)},24,10)}for(let S=-16;S<=16;S++){let I=S/16;En(f,li,.009,Ti(4,E=>ql(1.391-.063*I*I+.095*E,I*.37,.009)),4)}En(u,Nn,.009,Ti(14,S=>ql(-1.836+1.03*S,0,.007)),18),f.box(li,0,.606,-.071,1.08,.347,2.95),f.box(wa,0,.993,.012,1.02,.477,2.87),u.box(lr,0,.419,-.12,.91,.053,2.86),w(c,v,20,6,(S,I)=>{let E=2*S-1;return[E*(.253+.112*I),.908-.068*I+.036*(1-E*E),-1.843+.048*E*E-.026*I]}),f.box(li,0,.869,-1.691,.73,.154,.281),u.bar(Nn,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(li,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(qr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,v,18,5,(S,I)=>{let E=ql(1.53,2*S-1);return[E[0],E[1]*(1-I)+I*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let b=y.getContext("2d");b.fillStyle=h?"#f7ebd5":"#10151b",b.translate(519,256),b.transform(1,-.035,-.09,1,0,0),b.textAlign="center",b.textBaseline="middle",b.font="900 484px Title, sans-serif",b.fillText(Lb[i],0,13,972);let A=new Fn(y);A.colorSpace=Ze,A.anisotropy=8;let T=new be({map:A,side:we,alphaTest:.47,roughness:.41,metalness:.31});for(let S of[-1,1]){if(w(c,v,40,10,(R,P)=>{let F=-1.84+3.37*R,V=bm(1,Uu(0,(Ib(F)-.61)/.48)),B=pi(S,F,-P*(1-.74*V));return B[0]-=S*V*P*.116,B}),f.box(wa,S*.548,.773,-.126,.065,.504,2.456),En(f,wa,.022,Ti(10,R=>pi(S,-.587+1.15*R,-.97,.003)),11),En(u,Nn,.009,Ti(10,R=>pi(S,-.587+1.15*R,-.915,.003)),11),i===2||i===3||i===4)for(let R=0;R<4;R++){let P=.054*R;En(f,li,.021,Ti(5,F=>pi(S,.409+P+(.338-P)*F,-.083-1.66*P,.024)),7),En(u,lr,.008,Ti(5,F=>pi(S,.409+P+(.338-P)*F,-.055-1.66*P,.025)),7)}x((R,P)=>{let F=.045*(2*P-1)**6,V=-.675+.882*R+(.319*P+F)*(1-R)-F*R;return pi(S,V,.064+.768*P-.025*(2*R-1)**8*(2*P-1),.013)},16,9),x((R,P)=>{let F=.067*(2*P-1)**6,V=.276+.698*R+(.048*P+F)*(1-R)-(.212*P*P+F)*R;return pi(S,V,.069+.734*P-.07*R*R*P,.013)},16,9);let I=(R,P,F,V,B,tt,k)=>w(p,R,24,2,(G,q)=>pi(S,P+F*G,V+(B-V)*G+tt*(q-.5)*(.2+.8*G),k));I(h?12501951:li,-.61,1.42,-.895,-.122,.29,.006),I(m,-.62,1.465,-.94,-.31,.067,.009),I(h?lr:wa,-.448,1.221,-.944,-.458,.086,.006);let E=new re(ym(14,7,(R,P)=>pi(S,-.21-S*(R-.5)*.63,-.525+P*.453,.012)),T);E.receiveShadow=!0,l.add(E);for(let R of[-.66,.236])En(f,1512730,.006,Ti(9,P=>pi(S,R,-.964*P,.012)),9);En(u,h?lr:Nn,.009,Ti(22,R=>pi(S,-1.35+2.537*R,0,.005)),22),u.bar(qr,.018,pi(S,.067,-.102,.034),pi(S,.19,-.102,.04)),u.bar(Nn,.014,pi(S,-.51,.122),[.945*S,1.464,-.527]),Xr(u,v,.971*S,1.48,-.527,.078,.061,.043),Xr(d,7506578,.971*S,1.48,-.494,.066,.051,.012),u.bar(Nn,.043,[S*.73,.512,-.757],[S*.73,.512,.757],12);for(let R of[-1,1]){let P=(F,V)=>{let B=(F-.5)*2.52,tt=.455+.523*V-.083*(2*F-1)**4;return[S*tt,.665+(.646-.082*V**4-.055*(1-V)**4)*Sa(B),R*(_+.628*Xl(B))]};w(c,v,26,10,P),En(u,h?lr:Nn,.012,Ti(26,F=>P(F,1)),26),w(p,li,21,5,(F,V)=>{let B=P(F,V);return B[1]-=.021,B}),En(u,lr,.014,Ti(18,F=>P(F,.993)).map(([F,V,B])=>[F,V-.017,B]),18),En(f,li,.023,Ti(26,F=>P(F,.02)),26);for(let F of[0,1])En(u,lr,.014,Ti(10,V=>P(F,V)),10);u.bar(lr,.032,[S*.5,.785,R*_],[S*.62,R<0?1.073:1.178,R*(_+.119)])}let C=.737*S;Xr(f,li,C,1.015,-1.718,.14,.133,.158),Xr(c,v,C,1.045,-1.802,.193,.193,.193),Xr(u,qr,C,1.05,-1.916,.181,.181,.094,.18),Xr(d,1382174,C,1.057,-1.955,.153,.153,.071,.18),Ma(u,Nn,C,1.051,-1.98,.165,.165,.013,.18),Ma(g,16775393,C,1.064,-2.001,.122,.122,.012,.18),g.bar(16775919,.009,[C-.096,1.07,-2.028],[C+.096,1.07,-2.028]),Xr(f,li,C,1.017,1.722,.129,.126,.154,-.45),Xr(c,v,C,1.037,1.806,.141,.182,.149,-.45),Xr(f,3671045,C,1.059,1.948,.103,.166,.046,-.45),Ma(g,16717576,C,1.077,1.987,.072,.117,.012,-.45),Ma(g,16740676,C,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let S=-2;S<=2;S++)f.bar(li,.045,[S*.152,.727,-1.942],[S*.152,.762,-2.001],14),u.bar(Nn,.012,[S*.152,.586,-1.837],[S*.152,.586,-1.886],6);En(u,Nn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let S of[-1,1])En(u,Nn,.034,[[S*.413,.472,-1.314],[S*.448,.497,-1.759],[S*.474,.813,-2.01],[S*.46,1.005,-2.01]],13);f.box(wa,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let S=-5;S<=5;S++)u.box(Nn,S*.047,.632,1.751,.012,.305,.042);let M=(S,I,E,C,R,P=24)=>S.bar(I,E,[0,.99,C],[0,.99,C+R],P);M(u,lr,.284,1.47,.236),M(f,li,.257,1.694,.018),Ma(u,qr,0,.99,1.71,.27,.27,.014);for(let S=0;S<13;S++){let I=2*Lu*S/13;u.box(S%3?10392969:Nn,.157*Sa(I),.99+.157*Xl(I),1.725,.19,.018,.055,.61,0,I+.165)}M(u,8749176,.094,1.705,.077),M(f,wa,.068,1.776,.011),M(u,qr,.041,1.78,.03,8);for(let S of[-1,1]){let I=S*.389;for(let E=0;E<4;E++){let C=Lu*(E+.5)/4;u.bar(qr,.013,[S*.269*Xl(C),.99+.269*Sa(C),1.707],[S*.269*Xl(C),.99+.269*Sa(C),1.734],6)}for(let E=0;E<2;E++){let C=I+S*.038*E;En(f,1315348,.013,[[C,.698,1.731],[S*.501,.812,1.668],[S*.509,1.036,1.535],[S*.291,1.091+.025*E,1.511]],10)}for(let E=0;E<5;E++)u.box(9997182,.077*S,.427+E*.037,1.748,.138,.012,.088);u.box(5854548,I,.731,1.595,.226,.245,.22);for(let E=0;E<6;E++)u.box(Nn,I,.624+E*.041,1.606,.262,.013,.236);f.bar(li,.104,[I,1.034,1.564],[I,1.211,1.564],16);for(let E=0;E<16;E++){let C=E*Lu/8,R=I+.102*Xl(C),P=1.564+.102*Sa(C);u.bar(7893092,.008,[R,1.039,P],[R,1.215,P],5)}for(let E of[1.038,1.215])u.bar(qr,.115,[I,E,1.564],[I,E+.021,1.564],18);for(let E=0;E<2;E++){let C=S*(.427-.114*E);En(u,E?10583896:9926753,.04,[[C,.661,1.523],[C,.48,1.715],[C*.39,.453+.083*E,1.85],[C*.37,.645+.081*E,1.861],[I,.79,1.702],[I,.917,1.65]],22)}u.bar(7563614,.098,[I,.938,1.532],[S*.377,.937,1.877],20),Ma(u,qr,S*.377,.937,1.877,.092,.092,.012),f.bar(li,.084,[S*.377,.937,1.86],[S*.377,.937,1.881],20),En(u,Nn,.034,[[S*.565,.795,1.345],[S*.531,.684,1.7],[S*.391,.463,1.941],[S*.27,.441,1.958],[0,.441,1.954]],13),u.bar(Nn,.035,[S*.48,.503,1.341],[S*.34,.442,1.944]),En(u,qr,.028,[[S*.475,.588,1.822],[S*.362,.767,1.913],[S*.281,.79,1.925],[0,.79,1.932]],12),u.bar(lr,.023,[S*.32,.791,1.925],[S*.359,.44,1.944]);for(let E=0;E<3;E++)u.bar(Nn,.013,[S*.44,.505+E*.11,1.681],[S*.44,.515+E*.11,1.71],6)}for(let[S,I]of[[c,i===0?s:r],[u,e],[f,n],[p,r],[d,a],[g,o]]){let E=S.finish(I);E.castShadow=S!==g&&S!==p,l.add(E)}return l}function wm(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new Re,u=t(),f=t(),p=t(),d=t(),g=t(),v=[12290396,3487805,15066335,12529691,15789798][i],m=[15255444,7567745,14276816,15556155,13750474][i],h=4472891,_=9733752,w=1053207,x=461068,y=1976886,b=i===1||i===3?1.37:1.327,{cos:A,sin:T,PI:M,abs:S}=Math,I=(K,W,O)=>K+(W-K)*O,E=(K,W,O)=>K.map((Q,dt)=>I(Q,W[dt],O));function C(K,W,O,Q,dt=7){for(let Mt=1;Mt<Q.length;Mt++)K.bar(W,O,Q[Mt-1],Q[Mt],dt)}function R(K,W,O,Q=!1){let dt=O[0].length,Mt=[];for(let pt=1;pt<O.length;pt++)for(let L=1;L<dt;L++){let ft=pt*dt+L,vt=ft-dt;Mt.push(vt-1,ft-1,ft,vt-1,ft,vt)}let Dt=new pe;Dt.setAttribute("position",new fe(O.flat(2),3)),Dt.setIndex(Q?Mt.reverse():Mt),Dt.computeVertexNormals(),K.put(Dt,W,0,0,0)}function P(K,W,...O){let Q=new pe,dt=[];for(let Mt=2;Mt<O.length;Mt++)dt.push(...O[0],...O[Mt-1],...O[Mt]);Q.setAttribute("position",new fe(dt,3)),Q.computeVertexNormals(),K.put(Q,W,0,0,0)}function F(K,W,O,Q,dt=!1){let Mt=O[0].map((pt,L)=>new _i(O.map(ft=>new H(...ft[L])),!1,"catmullrom",.37)),Dt=Array.from({length:Q+1},(pt,L)=>Mt.map(ft=>ft.getPoint(L/Q).toArray()));return R(K,W,Dt,dt),Dt}function V(K,W,O,Q,dt,Mt=14){K.bar(W,dt,O,Q,Mt)}function B(K,W,O,Q,dt,Mt,Dt=8){V(K,W,[O,Q,dt],[O,Q,dt+Math.sign(dt)*.009],Mt,Dt)}p.box(w,0,.696,.048,1.31,.418,3.38),p.box(2500394,0,.47,.015,1.19,.079,3.16),p.box(x,0,.975,.08,1.45,.31,1.88);let tt=K=>1.984-.119*K*K,k=K=>K<.22?.931:K<.43?.931-(K-.22)*.46:.835+(K-.43)*.24,G=K=>1.218+.047*Math.exp(-110*(K-.71)**2)-.126*Math.max(0,K-.8)*3.8,q=t();for(let K=-15;K<=15;K++){let W=K*.059;for(let O=0;O<7;O++){let Q=.825+.051*O,dt=W+.0295*(O%2);if(S(dt)>.949||Q<k(S(dt))+.023||Q>G(S(dt))-.018)continue;let Mt=Array.from({length:7},(Dt,pt)=>{let L=(pt+.5)*M/3,ft=dt+.033*A(L);return[ft,Q+.032*T(L),tt(ft)-.008]});C(q,5460307,.0029,Mt.slice(0,4),4)}}let Z=.133;for(let K of[-1,1]){let Dt=function(j,st,bt,$t,qt,Ot){return F(j,st,Mt.slice(bt,$t+1).map(ee=>ee.slice(qt,Ot+1)),($t-bt)*5,K<0)},W=(j,st,bt)=>[K*j,st,bt],O=(j,st,...bt)=>P(j,st,...bt.map(([$t,qt,Ot])=>W($t,qt,Ot))),Q=(j,st,bt,$t)=>F(j,st,bt.map(qt=>qt.map(Ot=>W(...Ot))),$t,K<0),dt=(j,st,bt,...$t)=>C(j,st,bt,$t.map(qt=>W(...qt))),Mt=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([j,st,bt,$t,qt,Ot],ee)=>{let nt=ee===0?.18:ee===14?-.06:0,kt=W(0,st,j),Wt=W(bt,$t,j+nt*.48),Qt=W(qt,Ot,j+nt),Vt=E(kt,Wt,.61);Vt[1]+=.008;let Nt=E(Wt,Qt,.43);return Nt[1]+=ee>4&&ee<12?.038:.008,[kt,Vt,Wt,Nt,Qt]});Dt(u,v,0,4,0,2),Dt(u,v,0,4,2,4);let pt=Dt(g,y,4,7,0,4);Dt(u,v,7,10,0,2);let L=Dt(g,y,7,10,2,4);Dt(u,v,10,14,0,4),C(f,h,.011,[...pt,...L.slice(1)].map(j=>j.at(-1))),C(f,w,.018,Mt[7].slice(2)),C(f,w,.025,Mt.slice(7,11).map(j=>j[2])),C(f,m,.009,Mt.slice(7,11).map(j=>j[2].map((st,bt)=>bt===1?st+.019:st)));for(let j=0;j<3;j++){let st=1.087+j*.026,bt=-1.47+j*.111;dt(p,w,.014,[.111,st,bt],[.288,st+.005,bt])}O(g,x,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let j=0;j<8;j++){let st=.823+j*.101,bt=1.506-(st-.823)*.259;dt(f,h,.014,[.126,bt,st],[.343+j*.019,bt-.01,st+.02])}let ft=Q(u,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-b],[.914,1.299,-b],[1.116,1.244,-b]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,b],[.957,1.354,b],[1.128,1.255,b]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);R(u,v,ft.map(([j])=>{let st=j[2],bt=Mt.findIndex(ee=>ee[4][2]>=st),$t=bt<0?Mt.length-1:Math.max(1,bt),qt=Mt[$t-1][4],Ot=Mt[$t][4];return[E(qt,Ot,(st-qt[2])/(Ot[2]-qt[2])),j]}),K>0);let vt=ft.map(j=>j[2]);C(f,m,.009,vt),R(u,2499361,vt.map(([j,st,bt])=>[[j,st,bt],[j-K*.032,st-.028,bt],[j-K*.106,st-.036,bt]]),K<0);for(let j of[-1,1]){p.box(w,K*.53,.748,j*b,.16,.363,.771),dt(f,h,.021,[.584,.87,j*b-.33],[.59,1.065,j*b],[.582,.87,j*b+.33]),dt(f,9010019,.021,[.597,.999,j*b],[.595,1.196,j*b]);for(let st=0;st<3;st++)dt(f,i===2?_:14127647,.013,[.527,1.036+st*.043,j*b],[.604,1.042+st*.043,j*b+.059],[.665,1.05+st*.043,j*b])}let Tt=[.953,1.078,-.643],_t=[.964,1.144,.02],Ft=[.996,1.191,.677],Ut=[.885,.626,-.713],Rt=[.929,.689,.526],ie=[.891,.572,.726],zt=[.938,1.068,.24],z=[.922,.728,-.21];O(u,v,Tt,_t,zt,z,Ut),O(u,v,_t,Ft,zt),O(u,v,Ft,ie,Rt),O(u,2434086,Ut,z,Rt,ie),O(u,v,Tt,Ut,[.698,.615,-.729],[.679,1.101,-.714]),O(u,v,Ft,[.664,1.157,.745],[.644,.596,.698],ie);let U=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],it=[zt,Ft,Rt,z];for(let j=0;j<4;j++)O(u,j===3?3749945:2368553,it[j],it[(j+1)%4],U[(j+1)%4],U[j]);O(g,x,...U);for(let j=0;j<4;j++)dt(f,h,.009,[.777,.819+j*.048,.23+j*.023],[.775,.819+j*.048,.495+j*.021]);O(u,w,Ut,ie,[.923,.45,.68],[.921,.458,-.692]),O(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),dt(f,h,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(_,K*.876,.494,0,.114,.091,1.346);for(let j=0;j<8;j++)f.bar(h,.014,W(.932,.498,-.611+j*.17),W(.946,.498,-.611+j*.17),6);dt(f,h,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let X=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let j=0;j<2;j++){let st=j?i+1:0;for(let bt of["012345","12","01643","01623","5612","05623"][st]){let[$t,qt,Ot,ee]=X[bt],nt=(kt,Wt)=>[.941+Wt*.026,.833+.179*Wt,-.425-K*((j-.5)*.121+(kt-.5)*.078+.026*Wt)];dt(p,i===1?16770232:x,.018,nt($t,qt),nt(Ot,ee))}}let at=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let j=0;j<3;j++){let st=at[j],bt=at[j+1];O(u,j===0?v:2368293,st,bt,[bt[0],.668,bt[2]+.063],[st[0],.668,st[2]+.063]),dt(f,m,.008,st,bt)}let $=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];O(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),dt(p,w,.024,...$);for(let j=0;j<3;j++){let st=E($[0],$[1],j/3+.025),bt=E($[0],$[1],(j+1)/3-.006);dt(d,16774623,.013,[st[0],st[1],st[2]-.032],[bt[0],bt[1],bt[2]-.032])}dt(d,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),O(u,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),O(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),dt(f,_,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let j=0;j<4;j++)dt(f,h,.012,[j*.081,.553,-1.953],[j*.081,.692,-2.046]);O(u,_,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),O(u,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let gt=[];for(let j=0;j<=24;j++){let st=j*.04,bt=tt(st);gt.push([W(st,G(st),bt-.021),W(st,k(st),bt-.021)])}R(g,x,gt,K<0),C(f,h,.022,gt.map(j=>j[1])),C(f,m,.009,gt.map(j=>j[0]));let yt=Array.from({length:17},(j,st)=>W(.052*st,1.154+.003*T(st*.18),tt(.052*st)+.016));C(p,4196359,.029,yt),C(d,16718603,.014,yt.map(([j,st,bt])=>[j,st,bt+.022])),C(d,16738387,.005,yt.map(([j,st,bt])=>[j,st,bt+.033]));let At=W(.851,1.063,1.942);V(f,w,W(.851,1.063,1.84),At,.105,28),d.put(new Je(.073,.009,7,32),16717830,At[0],At[1],At[2]+.006),f.put(new Je(.095,.009,7,32),h,...At),B(p,x,At[0],At[1],At[2],.063,28),O(u,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),O(u,h,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),O(u,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),V(f,h,W(Z,.805,1.813),W(Z,.805,2.088),.104,28),V(p,x,W(Z,.805,2.088),W(Z,.805,2.102),.091,28),f.put(new Je(.097,.008,7,32),_,K*Z,.805,2.1),O(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),dt(f,_,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),O(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let j of[.286,.476,.612]){let st=1.981-j*.081;O(u,h,[j,.682,st],[j,.417,st-.12],[j,.408,1.486],[j,.612,1.65]),dt(f,_,.011,[j,.674,st],[j,.412,st-.127])}for(let j=0;j<3;j++)B(f,w,K*(.079+j*.207),.687,1.999-.013*j,.012);O(u,_,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),B(f,h,K*.205,.594,1.98,.019)}let ot=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let K of[-1,1])F(u,v,ot.map(([W,O,Q,dt])=>[[0,dt,W],[K*(Q-.028),dt-.005,W],[K*Q,dt-.024,W],[K*(Q+.022),O,W]]),12,K<0),P(g,x,[0,1.581,0],[0,1.655,0],[K*.14,1.65,0],[K*.17,1.629,0],[K*.188,1.581,0]);for(let K=-4;K<=4;K++)f.box(h,K*.029,1.61,-.003,.006,.037,.018);for(let[K,W]of[[u,i===2?s:r],[f,e],[p,o],[q,n],[g,l],[d,a]]){let O=K.finish(W);O.castShadow=W!==a&&K!==q,c.add(O)}return c}var{sin:ao,cos:Fu,PI:Sm,min:yT,max:br}=Math,Nu=H,Ub=new Nu(0,1,0);function Fb(i,t,e,n,r=!1){i.position.copy(t),n.subVectors(e,t),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(Ub,n.normalize())}var Tm=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function Am(i,t,e){let n=new Nu,r=new Nu,s=new Nu,o=0,a=0,l=0,c=0,u=0,f=0,p,d=0,g=0,v=0;return(m,h)=>{if(!h&&p!==void 0)return;let _=Tm[m.suspension]||Tm[0],w=p===void 0||m.s<p-4||m.s>p+22;w&&(o=a=l=c=u=f=v=0,d=m.v,g=m.vy);let x=Bt(h,0,.075),y=ao(m.yaw),b=Fu(m.yaw),A=ao(m.pitch),T=Fu(m.pitch),M=ao(m.roll),S=Fu(m.roll),I=Bt((m.v-d)/Math.max(.001,x),-29,23),E=Bt((m.vy-g)/br(.001,x),-10,24);d=m.v,g=m.vy,p=m.s;let C=S*b-M*A*y,R=-M*A*b-S*y,P=M*T,F=-M*b-S*A*y,V=-S*A*b+M*y,B=S*T,tt=0,k=0,G=0;for(let pt of t){let L=pt.d*.931,ft=pt.z;pt.baseX=m.x-ft*T*y,pt.baseS=m.s-ft*T*b;let vt=pt.baseX+L*C+e*F,Tt=pt.baseS+L*R+e*V,_t=(Ct(vt+.22,Tt)-Ct(vt-.22,Tt))/.44,Ft=(Ct(vt,Tt+.22)-Ct(vt,Tt-.22))/.44;pt.radiusY=e/Math.sqrt(1+_t*_t+Ft*Ft),pt.baseX+=_t*pt.radiusY,pt.baseS+=Ft*pt.radiusY;let Ut=Ct(vt+_t*pt.radiusY,Tt+Ft*pt.radiusY);pt.axisY=br(.55,B-_t*F-Ft*V),pt.axisX=P-_t*C-Ft*R,pt.ground=(Ut-m.y+pt.radiusY+ft*A-L*P-e*B)/pt.axisY,pt.bump=ft<0?_.front:_.rear,pt.contact??={x:0,s:0,y:0,gap:0,load:0};let Rt=Bt(m.v/14,0,1)*(.019*ao(Tt*.438+vt*.63)+.012*ao(Tt*.882-vt*1.27)),ie=pt.ground+Rt;ft<0?tt+=ie*.5:k+=ie*.5,G+=ie*pt.d*.25}let q=Bt(1-m.air*9,0,1),ot=Bt((tt-k)*.32,-.155,.155)*q+I*.00164*q,K=Bt(G*.8+m.steer*Bt(m.v*.003,0,.103),-.16,.16)*q,W=Bt((tt+k)*.47-E*.00275,-.071,.105)*q;!w&&m.land>v+.06&&(a-=m.land*(5.25+7*_.ride),c+=Bt(tt-k,-.3,.3)*m.land*3),v=m.land;let O=Math.max(1,Math.ceil(x*180)),Q=x/O;for(let pt=0;pt<O;pt++)a+=((W-o)*_.rate-a*_.damping)*Q,o+=a*Q,c+=((ot-l)*205-c*(14+_.damping*.42))*Q,l+=c*Q,f+=((K-u)*146-f*(10+_.damping*.39))*Q,u+=f*Q;let dt=-.3,Mt=-.3;for(let pt of t){pt.bias=pt.d*.93*ao(u)*Fu(l)-pt.z*ao(l);let L=pt.ground-pt.bias-pt.bump;pt.z<0?dt=br(dt,L):Mt=br(Mt,L)}let Dt=br(dt,Mt);if(o<Dt&&(o=Math.min(.33,Dt),a<0)){let pt=Bt((Mt-dt)/.14,-1,1);c+=a*pt*.56/Math.abs(t[0].z),a*=.62*Math.abs(pt)-.13}i.position.y=o+_.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let pt of t){let{w:L,d:ft,z:vt,lower:Tt,upper:_t,spring:Ft,sleeve:Ut,blade:Rt}=pt,ie=o+pt.bias,zt=Bt(pt.ground-ie,-_.drop,pt.bump)-_.ride,z=Math.sqrt(br(.18,.682**2+.068**2-(zt-.068)**2)),U=ft*(z-.682)*pt.axisX/pt.axisY,it=Bt(pt.ground-ie-U,-_.drop,pt.bump);w&&(pt.stroke=it,pt.rate=0,pt.spin=0);let X=pt.stroke;for(let qt=0;qt<O;qt++)if(pt.rate+=((-_.drop-pt.stroke)*404-pt.rate*_.shock)*Q,pt.stroke+=Q*pt.rate,pt.stroke<=it){pt.stroke=it,pt.rate=Bt((it-X)/br(.001,x),-3,0);break}let at=pt.stroke-_.ride,$=ft*(.931+Math.sqrt(br(.18,.682**2+.068**2-(at-.068)**2))-.682),gt=e+ie+pt.stroke,yt=pt.contact;yt.x=pt.baseX+$*C+gt*F,yt.s=pt.baseS+$*R+gt*V,yt.y=Ct(yt.x,yt.s),yt.gap=br(0,m.y+$*P+gt*B-vt*A-pt.radiusY-yt.y);let At=(pt.stroke-X)/br(.001,x),j=1+pt.stroke*2.6+At*.124;yt.load=Bt(j,.03,2.15)*Bt(1-yt.gap/.018,0,1),pt.spin=(pt.spin-ft*m.v*x/e)%(2*Sm),L.position.set($,gt,vt),L.rotation.set(pt.spin,(ft<0?Sm:0)+(vt<0?-m.steer*.37:0),ft*at*.196,"ZYX");let st=(qt,Ot,ee,nt,kt,Wt,Qt,Vt=!1)=>{n.set(ft*Ot,ee,nt).applyMatrix4(i.matrix),r.set($-ft*kt,gt+Wt,vt+Qt),Fb(qt,n,r,s,Vt)};st(Tt,.159,.462,vt,.09,-.054,0),st(_t,.291,.646,vt,.128,.083,0),Rt&&st(Rt,.555,.497,.417,.119,-.066,.048);let bt=vt<0?-1:1,$t=vt<0?1.043:1.167;st(Ft,.596,$t,vt+bt*.136,.194,-.036,bt*.114),st(Ut,.596,$t,vt+bt*.136,.194,-.036,bt*.114,!0)}}}function Aa(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new pe,c=0;for(let u=0;u<i.length;++u){let f=i[u],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=i[p].attributes.position.count}l.setIndex(f)}for(let u in s){let f=Em(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][p]);let g=Em(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Em(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new ve(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let p=0,d=u.count;p<d;p++)for(let g=0;g<e;g++){let v=u.getComponent(p,g);a.setComponent(p+f,g,v)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}var Ae=2106155,cn=1053979,Yl=10266030,vs=16774607,ys=H,Zl=new be({vertexColors:!0,roughness:.58,metalness:.13}),Bu=new Be({vertexColors:!0});function sn(){let i=[];function t(s,o,a,l,c,u=0,f=0,p=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(p),s.translate(a,l,c);let d=new oe(o),g=new Float32Array(s.attributes.position.count*3);for(let v=0;v<g.length;v+=3)d.toArray(g,v);s.setAttribute("color",new ve(g,3)),i.push(s)}function e(s,o,a,l,c,u,f,...p){t(new yn(c,u,f),s,o,a,l,...p)}function n(s,o,a,l,c=7,u=o){let f=new ys(...l).sub(new ys(...a));t(new ui(u,o,f.length(),c),s,...a.map((p,d)=>(p+l[d])/2),new pn().setFromUnitVectors(new ys(0,1,0),f.normalize()))}function r(s=Zl){let o=new re(Aa(i),s);return o.castShadow=s===Zl,o.receiveShadow=!0,i=[],o}return{put:t,box:e,bar:n,finish:r}}var Wd=new Map,Xd=new Map,Im=["07","21","46","13","88"],Mr=new be({vertexColors:!0,metalness:.72,roughness:.243}),Pm=new be({vertexColors:!0,side:we,roughness:.208,metalness:.28}),$d=new be({vertexColors:!0,roughness:.94});var Pn=2369322,he=4933961,Ca=1184535,fn=12105391,{PI:Ue,sin:un,cos:Bn}=Math,Ea={value:null};function Nb(i){if(Ea.value&&(!i||Ea.value.image.width===4096))return;let t=721,e=()=>(t=t*16807%2147483647)/2147483647,n=zu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=e()*s,c=e()*o,u=(e()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=e()*s,c=e()*o,u=(.62+e()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=e()*s,c=e()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=e()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+e()**3*84+4,c+e()*13-6),r.stroke()}});n.wrapS=n.wrapT=dr,n.colorSpace=rr,Ea.value?.dispose(),Ea.value=n}function Ra(i,t){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Mr.onBeforeCompile=i=>Ra(i,".95");function $l(i,t){let e=i.clone();return e.customProgramCacheKey=()=>"raid-v4-"+t,e.onBeforeCompile=n=>{n.uniforms.raidWearMap=Ea,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===Pm||i===Mr||i===Zl)&&Ra(n,(i===Zl?".39":i===Mr?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},e}var Kd=$l(Zl,.76),Dm=$l(Mr,.58),Lm=$l(Pm,.69),Bb=$l(Mr,.93),Jl=$l(new be({vertexColors:!0,side:we,metalness:.83,roughness:.187}),.24),zb=Jl.onBeforeCompile;Jl.onBeforeCompile=i=>{zb(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Jd=new be({vertexColors:!0,metalness:.21,roughness:.24});Jd.onBeforeCompile=i=>{Ra(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function lo(i,t,e){let n=t.finish(e);return n.castShadow=e!==Bu,i.add(n),n}function Le(i,t,...e){let n=[];for(let s=2;s<e.length;s++)n.push(...e[0],...e[s-1],...e[s]);let r=new pe;r.setAttribute("position",new fe(n,3)),r.computeVertexNormals(),i.put(r,t,0,0,0)}function zu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new Fn(n);return r.colorSpace=Ze,r.anisotropy=4,r}function Cm(i,t,e,n,r,s,o,a=0,l=0){let c=new re(new De(s,o),new be({map:t,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Ra(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(e,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function Ob(i,t){let e="#"+t.toString(16).padStart(6,"0");return zu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,p,d,g,v,m=v)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,p),n.lineTo(f+d,p-g),n.lineTo(f+d+m,p-g),n.lineTo(f+v,p),n.fill()};n.fillStyle=e,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(Im[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Ls[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*Ue),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*Ue),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,p=a()*s;n.beginPath(),n.moveTo(f,p),n.lineTo(f+a()**4*133,p-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var qd,Um=$d.clone();Um.onBeforeCompile=i=>{qd||(qd=zu(1024,1024,(t,e)=>{t.fillStyle="#000",t.fillRect(0,0,e,e),t.translate(512,512),t.fillStyle="#e5dbbf",t.textAlign="center",t.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){t.save(),t.rotate(-.064*(n.length-1));for(let r of n)t.fillText(r,0,-335),t.rotate(.128);t.restore(),t.rotate(Ue)}for(let n=0;n<72;n++)t.fillStyle=n%6===0?"#75604e":"#362f29",t.fillRect(-4,-458,8,36),t.rotate(Ue/36)})),i.uniforms.tireArtwork={value:qd},i.uniforms.raidWearMap=Ea,i.vertexShader=`varying vec3 vTire;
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
 `)};function kb(i,t,e,n){let r=t?.252:.21,s=t?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(v,m)=>i.put(new bi(m.map(([h,_])=>new Kt(_,h)),o),v,0,0,0,0,0,-Ue/2),f=(v,m,h,_,w=0,x=0,y=8)=>{let b=x*Bn(w),A=x*un(w);i.bar(v,m,[h,b,A],[_,b,A],y)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let p=t?5:e?12:8,d=t?12302512:e?11118498:1579292,g=t?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:e?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<p;v++){let m=v*Ue*2/p,h=Bn(m),_=un(m),w=(x,y,b)=>[y,x*h-b*_,x*_+b*h];for(let x=1;x<g.length;x++){let[y,b,A]=g[x-1],[T,M,S]=g[x];if(Le(i,d,w(y,b,-A),w(T,M,-S),w(T,M,S),w(y,b,A)),!!n)for(let I of[-1,1]){let E=[w(y,b,A*I),w(T,M,S*I),w(T,M-.008,(S+.006)*I),w(y,b-.008,(A+.006)*I)],C=[E[3],E[2],w(T,M-.039,S*I),w(y,b-.039,A*I)];Le(i,t?a:e?13420997:l,...I>0?E:E.reverse()),Le(i,l,...I>0?C:C.reverse())}}n&&t&&Le(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(f(d,t?.067:.085,.064,e?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(e?a:c,.031,.14,.148,0,0,n?20:10),n){let v=t?5:6;for(let m=0;m<v;m++){let h=(m+.5)*2*Ue/v;f(c,.012,.108,.128,h,.053,8),f(a,.008,.128,.139,h,.053,6)}for(let m=0;m<24;m++){let h=m*Ue/12;f(c,.005,.061,.062,h,s*.785,6)}}if(!t)for(let v=0;v<(n?24:12);v++){let m=v*2*Ue/(n?24:12);f(l,.008,.151,.156,m,.19,6),n&&f(a,.0055,.156,.161,m,.19,6)}}function jd(i,t=!0,e=0,n=0){let r=e===2,s=e===1&&n===2,o=e?"race-"+e+"-"+s+"-"+t:i+(t?16777216:0);if(Wd.has(o))return Wd.get(o).clone();let a=new Re,l=sn(),c=sn(),u=sn(),f=r?.244:.196,p=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new bi(p.map(y=>new Kt(...y)),t?48:24),2697001,0,0,0,0,0,-Ue/2);let d=(y,b,A)=>{let T=[],M=y.length;for(let C of[0,1])for(let[R,P]of y){let F=C?.87:1.04;R=b+(R-b)*F,P=A+(P-A)*F;let V=.448-.86*Math.max(0,Math.abs(R)-.027)**2-5*Math.max(0,R-.109)**2-.041*(1-C);T.push(R,V*Bn(P/.44),V*un(P/.44))}let S=new pe,I=[];for(let C=0;C<M;C++){let R=(C+1)%M;I.push(C,R,M+R,C,M+R,M+C),C>1&&I.push(M,M+C-1,M+C)}S.setAttribute("position",new fe(T,3)),S.setIndex(I);let E=S.toNonIndexed();return E.computeVertexNormals(),E},g=d(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=d(e===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),m=d([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),h=r?t?32:23:e===1?t?28:20:t?30:21;for(let y=0;y<h;y++){let b=y*2*Ue/h;for(let A of[-1,1]){let T=b+(A===1?0:Ue/h),M=(S,I,E)=>{let C=new pn().setFromEuler(new Un(E,A<0?Ue:0,0));u.put(S.clone(),I,0,0,0,C)};M(g,y%4===1?5260859:4340791,T),M(v,4209462,T+.058*A),t&&!(y%2)&&M(m,3617325,T-.035*A),(t||!(y%3))&&u.box(3552047,.153*A,.362*Bn(T),.362*un(T),.018,e===1?.092:.068,e===1?.046:.032,T)}}if(e)kb(c,r,s,t);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),t&&(c.put(new Je(.161,.009,6,36),1578777,.122,0,0,0,Ue/2),c.put(new Je(.183,.013,6,36),3486258,.138,0,0,0,Ue/2),c.put(new Je(.202,.006,6,44),fn,.152,0,0,0,Ue/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(Ca,.094,[.096,0,0],[.125,0,0],16),c.bar(fn,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let b=y*Ue/5;if(c.box(4472376,.124,.13*Bn(b),.13*un(b),.043,.134,.033,b),!!t){c.box(10062969,.147,.12*Bn(b),.12*un(b),.007,.111,.009,b),c.bar(Ca,.01,[.097,.121*Bn(b+.29),.121*un(b+.29)],[.102,.121*Bn(b+.29),.121*un(b+.29)],7);for(let A of[0,.5]){let T=b+A*Ue/5;c.bar(14931911,.007,[.151,.196*Bn(T),.196*un(T)],[.164,.196*Bn(T),.196*un(T)],5)}}}if(c.put(new Je(.191,.02,t?6:4,t?36:20),i,.14,0,0,0,Ue/2),t){l.put(new Je(.26,.006,4,36),6641740,.149,0,0,0,Ue/2),l.put(new Je(.32,.005,4,36),5984840,.155,0,0,0,Ue/2);for(let y=0;y<6;y++){let b=y*Ue/3;c.bar(14538185,.011,[.126,.071*Bn(b),.071*un(b)],[.151,.071*Bn(b),.071*un(b)],6)}}}let _=lo(a,l,Um),w=u.finish($d),x=_.geometry;return _.geometry=Aa([x,w.geometry]),x.dispose(),w.geometry.dispose(),lo(a,c,Mr),Wd.set(o,a),a.clone()}function Rm(i,t,e,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[g,v,m,h,_,w]of u){let x=(S,I)=>[S*r,I,g],y=l?(g-.574)/1.153:-g-.753,b=(S,I)=>x(h+(v-h)*S,_+(m-_)*S+I),A=.27+.32*y,T=.11-.083*y,M=[x(h,_),b(A-T,.023),b(A,.028),b(A+.036,.033),b(.721,.033),x(v-.044,m+.008),x(v-.016,m-.006),x(v+.002,m-.033),x(v+.006,w+.036),x(v+.003,w),x(v-.036,w-.012),x(h-.015,w-.014)];if(f){let S=[s,Ae,o===2?he:16378313,s,s,s,s,Pn,cn,Ae,cn,Ae];for(let I=0;I<M.length;I++){let E=(I+1)%M.length;Le(i,S[I],f[I],M[I],M[E],f[E])}t.bar(he,.011,f[9],M[9],6),t.bar(o===2?fn:16444624,.005,f[7],M[7],5),(l||y<.87)&&t.bar(he,.007,f[4],M[4],6)}else Le(i,Pn,...M);if(t.bar(fn,.01,x(v-.006,w+.032),x(v+.012,w+.032),6),y>.16&&y<.94){let[S,I,E]=M[4];t.bar(Ca,.016,[S,I-.004,E],[S,I+.003,E],9),t.bar(fn,.009,[S,I+.002,E],[S,I+.009,E],6)}f=M}if(Le(i,s,...f),!l){Le(i,cn,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let p=1.754;Le(i,Ae,[r*.462,1.209,p],[r*.77,1.253,p],[r*.961,1.231,p],[r*.922,1.092,p],[r*.682,1.029,p],[r*.46,1.107,p]),e.box(cn,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(g,v,m,h,_=.014,w=16720138)=>n.bar(w,_,[g*r,v,p+.01],[m*r,h,p+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let g=0;g<4;g++)d(.65+.054*g,1.106+.005*g,.69+.054*g,1.11+.005*g,.011);for(let g=0;g<9;g++)n.box(16756096,r*(.566+.038*g),1.171+.00355*g,p+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),t.bar(he,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),t.bar(he,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function Fm(i){if(Xd.has(i))return Xd.get(i).clone();let t=new Re,e=sn(),n=sn(),r=sn(),s=sn(),o=i===2?15857147:Ls[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,p=a?.774:.752,d=Ob(i,o);e.box(cn,0,.56,-.127,1.13,.25,2.64),e.box(he,0,.424,-.12,.94,.04,2.74),e.box(Pn,0,.823,.14,1.39,.446,1.53),e.box(Ae,0,.965,-.713,1.32,.22,.39),e.box(Ca,0,.837,.985,.891,.498,.83),e.bar(he,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(he,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(he,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(he,0,.579,1.447,.53,.367,.43),e.box(Ca,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let x of[-1,1]){let y=x*p,b=x*c;Rm(r,n,e,s,x,o,i,a,!1),i!==2&&Rm(r,n,e,s,x,o,i,a,!0),Le(r,9998985,[0,.391,-1.327],[x*.46,.409,-1.344],[x*.367,.619,-1.879],[0,.618,-1.901]),n.bar(fn,.014,[x*.371,.618,-1.882],[0,.618,-1.908],8);for(let C=0;C<3;C++){let R=x*(.056+.112*C);n.bar(he,.014,[R,.597,-1.85],[R,.59,-1.871],6),n.bar(Yl,.01,[R,.59,-1.87],[R,.582,-1.879],6),e.bar(cn,.02,[R,.568,-1.785],[R,.506,-1.642],7)}for(let C=0;C<7;C++)n.box(7829881,x*(.021+C*.045),.798,-1.794,.008,.226,.008);Le(r,he,[0,.384,1.351],[x*.384,.414,1.26],[x*.273,.521,1.796],[0,.508,1.808]),Le(r,Pn,[0,.508,1.808],[x*.273,.521,1.796],[x*.406,.641,1.776],[0,.692,1.796]),Le(r,8682608,[0,.478,1.811],[x*.243,.497,1.81],[x*.34,.588,1.828],[0,.591,1.836]);for(let C=0;C<3;C++){let R=x*(.047+C*.081);n.bar(cn,.024,[R,.541,1.811],[R,.548,1.832],8),n.bar(14538690,.012,[R,.541,1.832],[R,.545,1.838],6)}n.bar(he,.033,[x*.396,.61,1.843],[x*.58,.785,1.716],10),n.bar(he,.033,[x*.578,.782,1.72],[x*.578,.877,1.407],10),e.box(Ca,x*.217,.601,1.85,.089,.097,.072),n.bar(fn,.019,[x*.157,.604,1.895],[x*.281,.604,1.895],8),e.put(new Je(.054,.013,6,16),i===2?15832074:14233612,x*.219,.551,1.892,.111);for(let C=0;C<3;C++)e.box(cn,.111*x,.677+.021*C,1.809,.195,.012,.023);n.bar(he,.034,[.799*x,.502,-.714],[.799*x,.502,.718],8);for(let C of[-.737,.737])n.bar(he,.031,[.802*x,.503,C],[.613*x,.527,C*1.103],8);e.bar(Ae,.045,[y*.77,.52,-.882],[y,.53,.869]),e.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),e.bar(Ae,.035,[y,1.09,-.957],[b,l,u]),e.bar(Ae,.033,[b,l,u],[b,l,f]),e.bar(Ae,.035,[b,l,f],[y,.78,.76]),e.bar(Ae,.032,[b,l,f],[y*.84,1.11,1.415]),e.bar(Ae,.026,[b,l,f],[-b,1.017,.582]),e.bar(Ae,.021,[y,1.017,-.76],[y,1.15,.602]),e.bar(Ae,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),Le(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),Le(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),Le(r,Ae,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),Le(r,Pn,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),Cm(t,d,y+x*.004,.876,-.029,1.129,.469,x*Ue/2);for(let C=0;C<4;C++)n.bar(Yl,.012,[y,.623,C*.335-.58],[y+x*.018,.623,C*.335-.58],6);let A=(C,R)=>{let P=c+(p-c)*R,F=u+(f-u)*C;return[P*x,l-.006-(l-1.071-C*.123)*R,F+(C*.732+(1-C)*-.915-F)*R]};for(let C=1;C<8;C++)e.bar(2500136,.01,A(C/8,0),A(C/8,1),5);for(let C=1;C<5;C++)e.bar(2434087,.011,A(0,C/5),A(1,C/5),5);e.bar(Ae,.025,[y,1.204,.713],[y*.896,l-.018,f]),e.bar(Ae,.032,[y,1.07,-.92],[y,1.084,-.756]),e.bar(Ae,.023,[y*.862,.869,1.152],[y,1.193,.591]),Le(r,Pn,[y,.673,.561],[x*.795,1.22,.691],[x*.886,1.18,.928],[x*.807,.94,.861]);for(let C=0;C<4;C++)n.bar(he,.015,[x*(.776+C*.006),.919+C*.065,.638],[x*(.812+C*.021),.983+C*.065,.841],5);let T=a?.882:1.002;Le(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[0,T,-1.79]),Le(r,o,[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[.594*x,T+.055,-1.709],[.595*x,1.17,-.911]),Le(r,Ae,[0,1.124,-.903],[x*.235,1.143,-.9],[x*.163,T+.033,-1.71],[0,T+.022,-1.8]),Le(r,Ae,[y*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[y*.91,T-.121,-1.741]),e.bar(Ae,.023,[0,1.103,-.909],[y,1.132,-.9]),Le(r,Pn,[y*.845,1.152,-.898],[x,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),Le(r,Pn,[y*.92,T+.036,-1.72],[x*.36,T,-1.795],[x*.31,.658,-1.789],[x*.685,.867,-1.747]);let M=(C,R)=>[C*x,T+R,-1.855+.095*C];Le(r,cn,M(.368,-.046),M(.81,.069),M(.761,-.038),M(.484,-.154)),n.bar(he,.015,M(.368,-.046),M(.81,.069),7),e.box(cn,.591*x,T-.043,-1.729,.39,.124,.113,0,.109*x,.27*x),n.bar(he,.018,[.396*x,T-.139,-1.825],[.793*x,T-.037,-1.786],9);for(let C=0;C<3;C++){let R=.555+C*.084;e.bar(6314326,.03,[x*R,T-.073+C*.022,-1.764],[x*R,T-.073+C*.022,-1.803+.009*C],10),s.bar(16774874,.019,[x*R,T-.072+C*.022,-1.803+.009*C],[x*R,T-.072+C*.022,-1.812+.009*C],9)}let S=Math.atan((1.113-T)/.896),I=(C,R,P)=>[x*C,1.112-(1.113-T)*R+P,-.896-.894*R];e.bar(he,.014,I(.572,.03,.042),I(.591,.936,.037),7);for(let C of[.13,.802])n.bar(fn,.028,I(.498,C,.027),I(.498,C,.037),12),e.bar(cn,.017,I(.498,C,.036),I(.498,C,.042),10);e.box(Ae,...I(.372,.456,.025),.184,.029,.319,-S);for(let C=0;C<5;C++)n.box(he,...I(.372,.323+.066*C,.048),.16,.012,.041,-S-.358);if(s.bar(vs,.011,M(.41,-.05),M(.758,.04),7),s.bar(vs,.009,M(.759,.04),M(.724,-.027),7),s.bar(vs,.009,M(.424,-.056),M(.489,-.124),7),Le(r,Ae,I(.537,.1,.057),I(.554,.83,.055),I(.272,.96,.045)),Le(r,vs,I(.497,.742,.057),I(.527,.794,.058),I(.281,.96,.047)),e.bar(he,.037,[x*.529,.636,-1.816],[x*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?vs:he,.043,[x*.62,.59,-1.79],[x*.44,.93,-1.95],9),n.bar(i===2?vs:he,.043,[x*.44,.93,-1.95],[0,.93,-1.95],9),e.put(new Je(.054,.014,6,13),15216141,x*.271,.59,-1.91,-.12)),i===1)for(let C=0;C<5;C++){let R=.425+.077*C;n.bar(he,.014,[x*R,T-.186+.027*C,-1.846],[x*(R+.05),T+.012+.026*C,-1.838],5)}i===3&&(Le(r,16775391,[x*.04,1.138,-.903],[x*.17,1.153,-.9],[x*.129,T+.049,-1.71],[x*.033,T+.034,-1.791]),n.bar(fn,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),e.bar(cn,.021,[0,1.148,-.913],[p*x,1.148,-.913]),n.bar(he,.012,[x*.54,1.15,-.938],[x*.33,1.224,-.887]),e.bar(cn,.013,[x*.063,1.172,-.915],[x*.64,1.273,-.845],6),e.bar(Ae,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),e.box(cn,y*1.226,1.292,-.71,.161,.106,.09,0,-x*.214),n.box(Yl,y*1.226,1.292,-.661,.125,.08,.01,0,-x*.214),e.box(1448734,.361*x,1.12,.287,.46,.739,.163,-.15),e.box(o,.361*x,1.32,.384,.272,.456,.025,-.15),e.box(Ae,.365*x,1.131,.047,.42,.423,.311),e.put(new An(.166,16,12),x>0?he:Pn,.345*x,1.407,.031),e.put(new An(.168,16,3,0,Ue*2,.89,.184),o,.345*x,1.407,.031),n.put(new An(.169,16,3,0,Ue*2,1.87,.087),fn,.345*x,1.407,.031),e.box(Pn,.345*x,1.329,-.088,.179,.067,.114,.14),n.put(new An(.17,16,5,-.16,Ue+.32,1.12,.67),2699835,.345*x,1.407,.031,0,Ue,0);for(let C of[-1,1])e.bar(C===1?o:Pn,.048,[x*.347+C*.16,1.274,.017],[x*.347+C*.137,1.141,-.382]);let E=new _i([new ys(x*.321,.773,1.633),new ys(x*.539,.811,1.691),new ys(x*.62,1.16,1.412),new ys(x*.568,1.321,1.104)]);e.put(new ds(E,14,.017,5,!1),2632493,0,0,0);for(let C=0;C<3;C++){let R=E.getPoint(C*.27+.24),P=E.getTangent(C*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,R.clone().sub(P).toArray(),R.clone().add(P).toArray(),6)}e.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let C of[-.64,.59]){n.box(he,y+x*.008,.813,C,.032,.171,.073);for(let R of[.762,.867])n.bar(fn,.011,[y,R,C],[y+.029*x,R,C],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*x,1.121,.568],14),e.bar(1645596,.043,[y+.016*x,1.121,.568],[y+.022*x,1.121,.568],12),n.box(8750212,y+.026*x,1.121,.568,.018,.013,.058);for(let C=0;C<6;C++){let R=C*.052;n.bar(C%2?11707281:7362629,.083,[x*(.336+R*.1),.87+R*.155,1.445+R],[x*(.338+R*.1),.873+R*.155,1.464+R],12)}for(let C=0;C<4;C++){let R=C*Ue/2+.785;n.bar(15720647,.007,[x*.375+.078*Bn(R),.931+.077*un(R),1.856],[x*.377+.078*Bn(R),.934+.077*un(R),1.883],5)}n.bar(he,.061,[x*.414,.497,.417],[x*.62,.497,.417],10),n.bar(fn,.024,[x*.616,.497,.417],[x*.65,.497,.417],6);for(let C of[-1,1]){let R=C*(a?1.37:1.327),P=R+C*.136,F=C<0?1.043:1.167;e.bar(Ae,.053,[x*.424,.666,R],[x*.538,F,P],8),n.bar(he,.036,[x*.53,F,P],[x*.675,F,P],9),n.bar(fn,.022,[x*.676,F,P],[x*.703,F,P],6);for(let V of[-1,1])n.bar(he,.041,[x*.177,.462,R+.173*V],[x*.378,.685,R+.174*V],7)}n.bar(12956826,.046,[x*.563,.907,1.146],[x*.555,1.403,1.083],10);for(let C of[.965,1.35])e.box(Ae,.558*x,C,1.114,.122,.04,.13);e.bar(2697516,.03,[x*.53,.636,1.592],[x*.48,1.192,1.799]),e.bar(2697516,.03,[x*.421,1.162,1.807],[x*.413,1.36,1.04]),e.bar(Ae,.026,[x*.45,1.156,1.397],[x*.48,1.155,1.79]),n.bar(he,.03,[x*.223,.587,1.708],[x*.46,1.18,1.831]),n.bar(10718064,.079,[x*.327,.855,1.358],[x*.377,.934,1.862],14),n.bar(Yl,.084,[x*.372,.929,1.826],[x*.377,.935,1.874],14),n.put(new Je(.078,.01,7,22),13351330,.377*x,.936,1.877,-.143,.077*x),e.bar(197638,.07,[x*.376,.935,1.871],[x*.378,.937,1.88],22)}let g=sn();Le(g,7574687,[-p,1.135,-.928],[p,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let v=g.finish(new be({vertexColors:!0,side:we,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=x=>{Ra(x,"3.8"),x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},t.add(v),e.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),e.bar(cn,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),e.put(new Je(.156,.017,7,24),he,-.356,1.184,-.39,-.395),e.bar(he,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),e.box(Pn,0,1.203,-.715,1.323,.127,.163,-.247);for(let x of[-1,1])e.bar(11352092,.026,[x*.327,1.338,.349],[x*.327,1.105,.577]),e.box(o,x*.259,.668,-1.877,.103,.037,.062),e.box(Ae,x*.259,.661,-1.902,.047,.022,.031);e.box(cn,0,.796,-1.724,.756,.304,.126);for(let x=0;x<5;x++)n.box(he,0,.695+.052*x,-1.795,.671,.016,.022);e.bar(Ae,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),e.bar(Ae,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),e.bar(Ae,.035,[-c,l,u],[c,l,u]),e.bar(Ae,.032,[-c,l,f],[c,l,f]),e.bar(Ae,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),e.bar(Ae,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let x of[-1,1]){n.put(new Je(.179,.012,5,22),8880765,x*.245,1.365,.812);for(let y=0;y<8;y++){let b=y*Ue/4;e.box(he,x*.245+.105*Bn(b),1.365+.105*un(b),.801,.131,.052,.023,0,0,b+.29)}n.bar(2960946,.05,[x*.245,1.365,.81],[x*.245,1.365,.837],9)}e.box(Pn,0,1.362,.659,1.012,.556,.192,.104);for(let x=-8;x<=8;x++)n.box(he,x*.057,1.356,.77,.01,.478,.018,.104);for(let x=-4;x<=4;x++)e.box(cn,0,1.36+.051*x,.784+.005*x,.956,.018,.014);e.box(Ae,0,l-.115,.701,1.285,.102,.061);for(let x of[-1,1])e.bar(Ae,.026,[c*x,l,f],[.593*x,l-.106,.701]),n.bar(he,.016,[c*x,l,f],[.591*x,l-.233,.692]);e.box(Pn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let x=-8;x<=8;x++)n.box(he,.065*x,l-.043,.715,.049,.014,.026);if(i===2&&e.box(Ae,0,l-.209,.711,1.129,.128,.036),a)for(let x of[-1,1])s.box(16719893,.489*x,l-.11,.737,.214,.065,.021),s.box(16759393,.283*x,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let x=-9;x<=9;x++)s.box(16747888,x*.059,l-.121,.752,.042,.017,.009)}let m=jd(o),h=a?.521:.239,_=a?1.51:1.659;m.rotation.set(h,0,Ue/2),m.position.set(0,1.363,_),t.add(m);for(let x of[-1,1]){let y=i===0?14907172:i===2?15247927:o,b=(M,S,I)=>[M*x,1.363+S*Bn(h)-I*un(h),_+S*un(h)+I*Bn(h)],A=[x*.188,1.197,_-.464];for(let M of[b(.185,.118,-.422),b(.185,.168,-.352),b(.185,.168,.351),b(.185,.089,.414),b(.185,-.106,.415),[.185*x,.956,1.806]]){let[S,I,E]=A,[C,R,P]=M;n.box(y,S,(I+R)*.5,(E+P)*.5,.053,.012,Math.hypot(R-I,P-E)+.005,Math.atan2(I-R,P-E)),e.box(2631204,S+x*.013,(I+R)*.5,(E+P)*.5,.006,.014,Math.hypot(R-I,P-E)+.005,Math.atan2(I-R,P-E)),A=M}let T=b(.183,.183,.221);n.box(he,...T,.077,.028,.097,h);for(let M of[.179,.255])n.box(fn,...b(.183,.208,M),.087,.015,.019,h);n.box(14140075,...b(.183,.215,.217),.036,.015,.057,h),n.bar(he,.026,[.277*x,1.151,_-.217],[.277*x,1.171,_+.221],8),n.bar(he,.022,[.277*x,1.171,_+.221],[x*.144,.942,1.791],8)}let w=zu(512,214,(x,y,b)=>{x.fillStyle="#191c1c",x.fillRect(0,0,y,b),x.fillStyle="#f7f1dc",x.font="italic 1000 195px sans-serif",x.textAlign="center",x.fillText("T"+Im[i],y/2,178,459);let A=x.createLinearGradient(0,37,0,b);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),x.fillStyle=A,x.fillRect(0,0,y,b),x.fillStyle="#dfab6c80";let T=191;for(let M=0;M<1985;M++)T=T*16807%2147483647,x.fillRect(T%y,b-(T%186)**2/187,1+M%4,2);for(let M of[17,y-17])for(let S of[17,b-17])x.fillStyle="#b8b1a7",x.beginPath(),x.arc(M,S,8,0,2*Ue),x.fill()});e.box(Ae,0,.853,1.787,.495,.223,.085),Cm(t,w,0,.857,1.834,.472,.197),e.box(cn,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),e.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let x of[-1,1]){let y=[x*(c+.016),l+.049,u-.074],b=[x*(c+.016),l+.049,f+.074],A=[x*(c+.045),l+.011,u-.068],T=[x*(c+.045),l+.011,f+.068];Le(r,o,y,b,T,A),n.bar(he,.01,A,T,7);for(let M=0;M<4;M++){let S=u+M*(f-u)/3;n.bar(fn,.01,[x*(c-.014),l+.049,S],[x*(c-.014),l+.055,S],6)}}for(let x of[-1,1])e.box(Pn,x*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),e.box(16181710,x*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),Le(r,Ae,[x*.41,l+.053,.453],[x*.29,l+.154,.518],[x*.29,l+.116,-.258],[x*.385,l+.054,-.341]),Le(r,he,[x*.29,l+.154,.518],[x*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),e.box(cn,x*.49,l-.141,.71,.262,.153,.044);e.box(cn,0,l+.064,.161,.58,.083,.744),e.box(cn,0,l+.084,.557,.536,.098,.078);for(let x=0;x<4;x++)n.box(he,0,l+.061+x*.023,.598,.506,.011,.023,.412);e.box(Ae,0,l+.104,-.285,.492,.07,.157);for(let x of[-1,1]){n.bar(he,.043,[x*.122,l+.124,.038],[x*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(fn,.048,[x*.122,l+.124,y],[x*.122,l+.124,y+.031],8);e.bar(cn,.033,[x*.122,l+.124,-.635],[x*.122,l+.124,-.641],8)}e.box(cn,0,l-.042,u-.114,1.083,.123,.127),n.bar(he,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let x=0;x<6;x++){let y=(x-2.5)*.176;n.box(he,y,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,u-.188,.14,.071,.012);for(let b=-1;b<=1;b++)s.box(i===0?16770197:vs,y+b*.044,l-.042,u-.198,.033,.048,.011)}if(e.bar(cn,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let b=0;b<4;b++){let A=(b-1.5)*.268;e.bar(cn,.131,[A,l+.149,u+.048],[A,l+.149,u-.128],16),n.bar(vs,.129,[A,l+.149,u-.129],[A,l+.149,u-.148],16),s.bar(16772036,.108,[A,l+.149,u-.148],[A,l+.149,u-.157],16)}let x=sn(),y=15199730;for(let b of[-1,1]){Le(x,y,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.965,1.22,1.667],[b*.752,1.34,1.601],[b*.481,1.315,1.63]),Le(x,12306386,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.811,1.38,.796],[b*.693,1.43,1.01],[b*.752,1.34,1.601]),Le(x,y,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.823,1.147,.826],[b*.9,1.081,1.533],[b*.882,1.075,1.718]),Le(x,fn,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.763,1.022,1.65],[b*.524,1.047,1.691]),e.box(cn,b*.699,1.216,1.748,.353,.115,.053,0,0,-b*.103),s.box(12000013,b*.699,1.216,1.778,.32,.062,.025,0,0,-b*.103);for(let A=-3;A<=3;A++){let T=.699+.043*A;s.box(16738120,b*T,1.216-.0044*A,1.795,.033,.037,.011,0,0,-b*.103)}for(let A of[1.078,1.337,1.587])n.bar(he,.012,[b*.937,1.196,A],[b*.991,1.196,A],6);x.bar(y,.035,[b*.476,1.16,1.787],[b*.33,.641,1.798],10),x.bar(y,.037,[b*.332,.628,1.811],[b*.493,.717,1.794],10),x.bar(y,.033,[b*.49,.714,1.793],[b*.78,1.112,1.717],10),x.bar(y,.028,[b*.684,l-.083,.71],[b*.541,1.297,1.561],10),x.bar(y,.034,[b*.692,l+.024,u],[b*.66,l+.036,f+.11],10),e.box(16757248,b*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])x.bar(y,.021,[b*.809,.561,A*.698],[b*.798,1.071,A*.718],8)}x.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),x.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),x.box(y,0,l+.018,.649,1.379,.061,.161),lo(t,x,Jl)}if(i===4){for(let x of[-1,1])n.bar(he,.026,[x*.554,1.212,1.131],[x*.643,1.899,1.533],8),n.bar(he,.021,[x*.552,1.302,1.582],[x*.643,1.887,1.533],7),e.box(Pn,x*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,x*.974,1.944,1.571,.031,.029,.298,-.176);e.box(Pn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return lo(t,e,Kd),lo(t,n,Dm),lo(t,r,i===2?Jl:Lm),lo(t,s,Bu),Xd.set(i,t),t.clone()}var Yd=new Map;function Vb(i,t){let e=i+(t?16777216:0);if(Yd.has(e))return Yd.get(e);let n=sn(),r=sn(),s=sn(),o=sn(),a=sn(),l=[],c=t?144:72,u=9;for(let g=0;g<=c;g++){let v=g/c,m=v+.036*un(v*Ue)-.012*un(2*Ue*v),h=v*u*2*Ue;l.push(new ys(.069*Bn(h),.117+.737*m,.069*un(h)))}let f=new oe(i).multiplyScalar(1.47);n.put(new ds(new _i(l),c,.0165,t?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let g of[.075,.846])n.bar(2631722,.088,[0,g,0],[0,g+.047,0],10),n.bar(16768170,.089,[0,g+.015,0],[0,g+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let g of[.059,.274,.321])a.bar(3882049,.055,[0,g,0],[0,g+.019,0],10);a.bar(fn,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let p=(g,v,m,h)=>a.bar(h,m,[.12,g,0],[.12,g+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),p(.038,.293,.038,f),p(.072,.036,.041,Pn),p(.131,.124,.0395,15984335),p(.173,.019,.041,fn),p(.292,.034,.042,Pn),p(.331,.014,.031,fn),p(.345,.021,.015,i),a.bar(fn,.014,[0,.033,0],[.12,.033,0],8);for(let g of[-1,1])r.bar(8618627,.036,[0,0,g*.184],[0,1,0],7),r.bar(fn,.039,[0,0,g*.184],[0,.135,g*.159],7),s.bar(10197134,.027,[0,0,g*.156],[0,1,0],7),s.bar(f,.034,[0,.72,g*.044],[0,.91,g*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let g=0;g<5;g++)r.bar(2630954,.069,[0,.515+g*.061,0],[0,.569+g*.061,0],8,.045);r.bar(fn,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(he,.042,[0,.84,-.128],[0,.84,.128],8);for(let g of[-1,1])r.bar(fn,.026,[0,.84,.115*g],[0,.975,.012*g],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(fn,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(he,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let g of[-1,1])o.box(f,.036*g,.59,0,.004,.46,.036);for(let g of[-1,1])o.box(8815225,0,.502,.052*g,.093,.876,.014);for(let g of[.045,.944])o.bar(he,.064,[-.056,g,0],[.056,g,0],8);let d=[r.finish(Mr),s.finish(Mr),n.finish(Jd),a.finish(Jd),o.finish(Dm)];for(let g of d)g.castShadow=!0;return Yd.set(e,d),d}function Gb(i,t){let[e,n,r]=t===2?[.133,.805,2.105]:t===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new ui(.282,.282,2.52,16).rotateX(Ue/2).translate(c*e,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new ve(f,1)),u}),o=Aa(s);for(let c of s)c.dispose();let a=new xe({transparent:!0,side:er,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new re(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function Hb(){let t=new Float32Array(57),e=new Float32Array(19),n=new pe;n.setAttribute("position",new ve(t,3).setUsage(ye)),n.setAttribute("phase",new ve(e,1).setUsage(ye));let r=new xe({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Nr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Bt((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let p=e[f]=(o*1.12+f/19)%1,d=.39+un(12.39*f)*(.021+p*.35);t[f*3]=d+un(o*3)*p*.25,t[f*3+1]=1.08+p*(1.67+.48*un(f*35.81)),t[f*3+2]=1.85+p*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var Qd=new be({vertexColors:!0,metalness:.4,roughness:.136,side:we});Qd.onBeforeCompile=i=>Ra(i,".65");var Wb=[Fm,Mm,wm,G1],Zd=new Map;function Xb(i,t){if(!i)return Fm(t);let e=i*5+t;if(!Zd.has(e)){let n=Wb[i](t,{kit:sn,metal:Mr,paint:Kd,lacquer:Lm,nickel:Jl,rubber:$d,bulb:Bu,glass:Qd,tire:jd});Zd.set(e,n)}return Zd.get(e).clone()}function Nm(i,t=!1,e=null,n=0,r=!1){let s=_o.includes(e)?e:_o[uc[n][i]];Nb(t);let o=new Re,a=Xb(n,i),l=[],c=[],u=.448,f=i===2?15857147:Ls[i].color,p=n===3?Fl(i):i===1||i===3?1.37:1.327;o.add(a);let d=lm(a,n,i,sn,Qd,Bu);for(let M of[-1,1]){for(let R of[-p,p]){let P=jd(f,t,n,i),F=Vb(s,t),[V,B,tt,k,G]=F.slice(0,R<0?4:5).map(q=>q.clone());k.scale.x=M,P.position.set(M*.93,u,R),P.rotation.y=M<0?Ue:0,P.name=(R<0?"front":"rear")+(M<0?"-left":"-right"),tt.name=P.name+"-spring",l.push({w:P,d:M,z:R,lower:V,upper:B,spring:tt,sleeve:k,blade:G}),o.add(P,V,B,tt,k),G&&o.add(G)}let S=sn();S.box(6579558,0,0,0,.082,.137,1.199),S.box(11247245,.046*M,-.066,0,.048,.033,1.187);for(let R of[-1,1])for(let P of[.16,.35,.547])S.bar(fn,.012,[.053*M,.048,R*P],[.071*M,.048,R*P],6);for(let R=-1;R<=1;R++)S.box(he,.035*M,0,R*.508,.054,.139,.086);S.box(n?s:f,.051*M,0,0,.027,.037,.85);let I=S.finish(Bb),E=sn();I.castShadow=!0;for(let R of[-1,1])E.bar(Yl,.027,[0,0,.38*R],[M,0,.38*R]);let C=E.finish(Mr);I.position.set(M*.791,.633,0),C.position.set(M*.544,.635,0),C.scale.x=.25,c.push({head:I,shaft:C,d:M}),a.add(I,C)}let g=r?{update(){},dispose(){}}:vm(o,a,n,sn,Kd,i),v=Gb(t,n);n===3&&i===2&&(v.position.y=.714*(.927-1)),a.add(v),v.visible=!1;let m=Hb();o.add(m.points);let h=i===1||i===3?1.697:i===2?1.894:1.783,_=sn();for(let M of[-1,1])_.bar(16777215,.014,[M*.719,.629,1.59],[M*.719,1.202,1.55]),_.bar(16777215,.018,[M*.738,1.245,.709],[M*.671,h-.038,.605]),_.box(16777215,.859*M,.62,0,.011,.025,1.002);_.box(16777215,0,h-.028,.728,1.305,.033,.016);let w=_.finish(new Be({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:hi}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let x=Am(a,l,u),y=0,b=!1,A=1.8,T=0;return{group:o,shell:a,tires:l,dispose(){for(let{head:M,shaft:S}of c)M.geometry.dispose(),S.geometry.dispose();g.dispose();for(let M of[v,m.points,w])M.geometry.dispose(),M.material.dispose();o.clear()},update(M,S,I){o.position.set(M.x,M.y,-M.s),o.rotation.set(M.pitch,-M.yaw,M.roll,"YXZ"),y+=S,M.shield>1&&!M.out&&(b=!0),(!M.shield||M.out)&&(b=!1),M.ram>T+.01&&(A=M.fury?.72:1.8),T=M.ram,w.visible=!!(b||M.fury||M.hit>.28)&&!M.out,w.visible&&(w.material.color.setHex(M.hit>.28?16751927:M.fury&&(!b||un(y*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*un(y*9.5)),d(M.hp,y,M.v),m.update(M,S),x(M,S);for(let{head:E,shaft:C,d:R}of c){let P=M.dir===R&&M.ram>A-.46?2.6*un((A-M.ram)*6.82):0;E.position.x=R*(.791+P),C.scale.x=.251+P}if(v.visible=!!M.boost&&!M.out,v.visible){let E=v.material.uniforms;E.time.value=y,E.thrust.value=.86+.26*Bt(M.v/78,0,1)+(M.nitro>0?.12:0)}g.update(M,S,I)}}}var{sin:_s,cos:co,PI:tp,max:BT,min:qb}=Math,Ou=2*tp;function Yb(i){let t=sn(),e=2499110,n=16747275,r=9865850;t.put(new An(.249,16,12),e,0,0,0);for(let a of[-1,1]){t.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),t.bar(e,.103,[0,.223*a,0],[0,.26*a,0],10),t.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),t.put(new Je(.198,.023,6,16),n,0,a*.155,0,tp/2);for(let l=0;l<10;l++){let c=l*Ou/10;t.box(l%2?n:13127692,.235*_s(c),.069*a,.235*co(c),.126,.113,.039,0,c,0)}}t.put(new Je(.248,.012,6,16),16771968,0,0,0,tp/2);let s=new be({vertexColors:!0,roughness:.36,metalness:.32}),o=new _n(t.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(ye),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function Zb(i){let t=new ln().copy(new De(2,2)),e=2600,n=p=>{let d=new ze(new Float32Array(e*4),4);return d.setUsage(ye),t.setAttribute(p,d),d},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new xe({transparent:!0,depthWrite:!1,side:we,vertexShader:`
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
   }`}),l=new re(t,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(p,d,g,v,m,h,_,w,x){c>=e||w<.01||(r.setXYZW(c,p,d,g,_),s.setXYZW(c,v,m,h,w),o.setXYZW(c++,x.r,x.g,x.b,1))}function f(){if(l.visible=c>0,t.instanceCount=c,c)for(let p of[r,s,o])p.clearUpdateRanges(),p.addUpdateRange(0,c*4),p.needsUpdate=!0;c=0}return{segment:u,flush:f}}function Bm(i){let t=Yb(i),e=new Ve,{segment:n,flush:r}=Zb(i),s=new oe(16738568),o=new oe(16760103),a=new oe(8659455),l=new oe(11953663);function c(g,v){let m=g.tx-g.ox,h=g.ty-g.oy,_=g.ts-g.os,w=g.ox+v*m,x=g.oy+v*h+20*v*(1-v),y=-g.os-v*_;e.position.set(w,x,y),e.rotation.set(13*v,7*v+g.i,9*v),e.updateMatrix(),t.setMatrixAt(t.count++,e.matrix);let b=w,A=x,T=y;for(let S=1;S<=15;S++){let I=v-S*.009;if(I<0)break;let E=g.ox+I*m,C=g.oy+I*h+20*I*(1-I),R=-g.os-I*_;if(n(b,A,T,E,C,R,.25-.009*S,1-S/16,S<5?o:s),S%2===0){let P=I*54+g.i;n(E,C,R,E+_s(P)*.2,C+.22*co(P),R+.27,.048,1-S/16,o)}b=E,A=C,T=R}let M=1.24+2*(1-v);for(let S=0;S<=36;S++){let I=Ou*(S/36+v*.19),E=g.tx+M*_s(I),C=-g.ts+M*co(I),R=Ct(E,-C)+.13;S%9>0&&n(b,A,T,E,R,C,.12,.66+.24*_s(v*35),s),b=E,A=R,T=C}}function u(g,v){let m=25*(1-(1-v)**2),h=1-v*v,_,w,x;for(let y=0;y<=88;y++){let b=Ou*y/88,A=g.ox+m*_s(b),T=-g.os+m*co(b),M=Ct(A,-T)+.43+.21*co(23*b+v*39)+.12*_s(33*b-v*27);y&&(n(_,w,x,A,M,T,.44,h,a),n(_,w+.18,x,A,M+.18,T,1.79,h*.21,l)),_=A,w=M,x=T}}function f(g,v,m){let h=Math.floor(v*21)+g.i*107;for(let _=0;_<3;_++){let w,x,y;for(let b=0;b<=10;b++){let A=h*19+b*9+_*8,T=1.37+.21*co(A*5.54),M=b/10*2.74+_*Ou/3+h,S=g.x+_s(M)*T,I=-g.s+co(M)*T*1.46,E=g.y+1.27+.69*_s(A*4.31);b&&n(w,x,y,S,E,I,.116,m,_===2?l:a),w=S,x=E,y=I}}}function p(){t.visible=!1,t.count=0,r()}function d(g,v,m){t.count=0;for(let h of g.list){if(h.jam>0&&!h.out&&!h.reboot&&f(h,g.t,qb(1,h.jam*4)),!h.used)continue;let _=g.t-h.useT;_>=0&&_<.8&&(h.used===1&&t.count<10&&c(h,Bt(_/.8,0,1)),h.used===2&&_<.6&&u(h,_/.6))}t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0),r()}return p(),{update:d,reset:p}}var{sin:Kl,cos:ep,max:zm,min:Jb,exp:$b}=Math;function Kb(i){let t=[],e=[];function n(s,o,a,l,c){t.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)e.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+zm(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*Kl(c),.55*ep(c)-.36+l,a+(o===12?Kl(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*Kl(a*.92);t.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)e.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new pe;return r.setAttribute("position",new fe(t,3)),r.setAttribute("color",new fe(e,3)),r.computeVertexNormals(),r}function Om(i){let t=new be({vertexColors:!0,side:we,metalness:.65,roughness:.38}),e=[1,2,10,14].map((p,d)=>{let g=new _n(Kb(d),t,p*6);g.instanceMatrix.setUsage(ye),g.frustumCulled=!1,g.visible=!1,g.castShadow=d<2,i.add(g);let v=Array.from({length:g.count},()=>({life:0,axis:new H,quat:new pn,color:new oe}));return{mesh:g,pool:v,count:p,kind:d}}),n=new pn,r=new H(0,1,0),s=new H,o=new H,a=new Ve,l=0;function c(){l=0;for(let{mesh:p,pool:d}of e){p.visible=!1,p.count=0;for(let g of d)g.life=0}}function u(p,d,g,v,m,h,_){let w=_|0,x=0,y=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,b=l++%6,A=y()*6.28;for(let{kind:T,count:M,pool:S}of e)for(let I=0;I<M;I++){let E=S[b*M+I],C=T<2,R=A+x++*2.4+y()*.35,P=(C?7+4*y():6+17*y())*m;E.x=p+ep(R)*.82*m,E.z=g+Kl(R)*.82*m,E.y=d+y()*.57,E.dx=P*ep(R),E.dz=P*Kl(R)-v*(C?.58:.2+.57*y()),E.dy=(C?7.5+y()*5:1.6+y()*17)*m,E.span=m*(T===0?1:T===1?.79+.38*y():T===2?.24+.28*y():.072+.17*y()),E.drag=C?.49:.87+y()*.68,E.spin=C?6+y()*6:10+24*y(),E.quat.setFromAxisAngle(r,R),E.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),E.age=0,E.life=(C?5:3)+y()*1.2,E.rest=!1,E.color.setHex(T===0?6511958:x%3===0?h:[3552313,6445651,10065554,2498332][I%4])}}function f(p){for(let{kind:d,mesh:g,pool:v}of e){let m=0;for(let h of v){if(!h.life||(h.age+=p)>=h.life)continue;if(!h.rest&&p>0){let w=$b(-h.drag*p),x=(1-w)/h.drag;h.x+=h.dx*x,h.z+=h.dz*x,h.y+=h.dy*x-4.905*p*p,h.dx*=w,h.dz*=w,h.dy=h.dy*w-9.81*p,h.quat.premultiply(n.setFromAxisAngle(h.axis,h.spin*p));let y=Ct(h.x,-h.z);if(h.y<y+.61*h.span){s.set(Ct(h.x-.5,-h.z)-Ct(h.x+.5,-h.z),1,Ct(h.x,-h.z+.5)-Ct(h.x,-h.z-.5)).normalize(),o.copy(r).applyQuaternion(h.quat);let b=s.dot(o),A=d===1?.205:d===0?.049:.069,T=y+h.span*(A+.38*Math.sqrt(zm(0,1-b*b)));if(h.y<=T){h.y=T;let M=h.dx*s.x+h.dy*s.y+h.dz*s.z;M<0&&(h.dx=(h.dx-1.39*M*s.x)*.56,h.dz=(h.dz-1.39*M*s.z)*.56,h.dy=(h.dy-1.39*M*s.y)*.65,h.spin*=-.52,M>-1.55&&(b<0&&o.negate(),h.quat.premultiply(n.setFromUnitVectors(o,s)),h.y=y+h.span*A,h.rest=!0))}}}let _=h.span*Jb(1,3*(h.life-h.age));a.position.set(h.x,h.y,h.z),a.scale.setScalar(_),a.quaternion.copy(h.quat),a.updateMatrix(),g.setMatrixAt(m,a.matrix),g.setColorAt(m++,h.color)}g.count=m,g.visible=m>0,m&&(g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:Yr,cos:Zr,exp:np,min:bs,max:jl,PI:ip}=Math;function jb(){let t=new Float32Array(262144),e=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,p=u|0,d=f|0,g=(p+1)%o,v=(d+1)%o;u-=p,f-=d,u=u*u*(3-2*u),f=f*f*(3-2*f),t[c]+=a*((1-f)*((1-u)*l[o*d+p]+u*l[o*d+g])+f*((1-u)*l[o*v+p]+u*l[o*v+g]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;e[4*o]=bs(255,t[o]*255),e[4*o+1]=bs(255,jl(0,128+1190*(t[l+(a+512-1)%512]-t[l+(a+1)%512]))),e[4*o+2]=bs(255,jl(0,128+1190*(t[o-512&c]-t[o+512&c]))),e[4*o+3]=bs(255,jl(0,128+430*(t[o-512*6&c]-t[o+512*6&c])))}let s=new nn(e,512,512);return s.wrapS=s.wrapT=en,s.generateMipmaps=!0,s.magFilter=Ne,s.minFilter=rn,s.needsUpdate=!0,s}function Qb(i){let e=new ln().copy(new De(2,2)),n=new ze(new Float32Array(640*4),4).setUsage(ye),r=new ze(new Float32Array(640*4),4).setUsage(ye);e.setAttribute("place",n),e.setAttribute("state",r);let s=new xe({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new re(e,s),position:n,data:r,capacity:640}}function t4(){let t=new ln().copy(new De(1,1)),e=new ze(new Float32Array(1500*4),4).setUsage(ye),n=new ze(new Float32Array(1500*4),4).setUsage(ye);t.setAttribute("start",e),t.setAttribute("velocity",n);let r={value:0},s=new xe({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:hi,vertexShader:`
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
   }`});return{mesh:new re(t,s),capacity:1500,start:e,velocity:n,clock:r}}function km(i){let t=jb(),e=Qb(t),n=t4(),r=e.mesh,s=n.mesh,o=Om(i),a=new _n(new De(1,1).rotateX(-ip/2),new xe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:t}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let M of l)M.frustumCulled=!1,i.add(M);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=M=>Array.from({length:M},()=>({life:0})),u=c(e.capacity),f=c(16),p=[],d=new oe,g=new Se,v=0,m=0,h=0,_=0,w=0,x=!1,y=0;function b(){o.reset(),v=m=h=_=w=y=0,x=!1;for(let M of[u,f])for(let S of M)S.life=0;for(let M of l)M.visible=!1}b();function A(M,S,I,E=0,C="wreck",R=1,P=6645609){let F=-I,V=C==="wreck",B=V||C==="drum",tt=C==="sand",k=C==="crash",G=V?1:B?.66:k?.51:.21,q=R*93211+M*91+I*357|0,Z=()=>((q=Math.imul(q,1664525)+1013904223|0)>>>0)/4294967296,ot=bs(72,jl(0,E));function K(W,O,Q,dt,Mt,Dt,pt,L,ft,vt=0,Tt=0){let _t=u[ft===4?480+w++%160:m++%480];_t.x=W,_t.y=O,_t.z=Q,_t.dx=dt,_t.dy=Mt,_t.dz=Dt,_t.r=pt,_t.life=L,_t.jet=Tt,_t.heat=ft,_t.t=v+vt,_t.seed=Z()}if(C==="smoke"){for(let W=0;W<16;W++){let O=W*2.4,Q=W<5?.32:1.53,dt=W<8?0:(W-7)*.155;K(M+Zr(O)*Q,S+Z()*1.52,F+Yr(O)*Q,Zr(O)*5.3,.26+Z()*.44,Yr(O)*4,2.25+Z()*.83,4-dt,4,dt)}return}if(B){let W=Ct(M,I),O=f[_++%f.length];O.x=M,O.y=W+.047,O.z=F,O.t=v,O.life=10,O.size=G*13,O.dx=Ct(M+.5,I)-Ct(M-.5,I),O.dz=Ct(M,I-.5)-Ct(M,I+.5),o.burst(M,S,F,ot,G,P,R);for(let Q=0;Q<17;Q++){let dt=Q*2*ip/17,Mt=G*(18+Z()*13);K(M,W+.3,F,Zr(dt)*Mt,Z()*1.69,Yr(dt)*Mt,1.62+Z()*1.59,1.24+Z()*.74,-1)}for(let Q=0;Q<19;Q++){let dt=Q*2.4,Mt=Q>6,Dt=G*(Mt?.68:.28),pt=2.2+Z()*5,L=(Mt?6:2)+Z()*4;K(M+Zr(dt)*Dt,S+Z()*.37,F+Yr(dt)*Dt,Zr(dt)*L*G,pt,Yr(dt)*L*G-ot*.26,G*(1.83+1.36*Z()),3.2+Z()*1.84,(Mt?.99:1.51)+Z()*.54-.084*pt,Z()*.131)}for(let Q=0;Q<(V?9:5);Q++){let dt=Q*2.4,Mt=G*(13+Z()*16),Dt=7+Z()*15;for(let pt=0;pt<9;pt++){let L=.5+pt*.069,ft=Mt*L;K(M,S,F,Zr(dt)*ft,Dt*L,Yr(dt)*ft-ot*.32,G*(1.12-.085*pt+Z()*.19),.81+Z()*.96,.18+Z()*.63,.018+Z()*.016,1)}}for(let Q=0;Q<13;Q++){let dt=Q*2.4;K(M+Zr(dt)*G,W+.27,F+Yr(dt)*G,Zr(dt)*3,1.97+Z()*2,Yr(dt)*3-1,G*(.87+.77*Z()),2.2,.88+.49*Z(),.125*Q)}K(M,S,F,0,1,-ot*.28,8.9*G,.36,3)}else{for(let W=0;W<(k?4:2);W++)K(M,S,F,(Z()-.5)*6,1+Z()*2,(Z()-.5)*6-ot*.28,G*(1.9+Z()),.38+Z()*.34,tt?-.1:k?.43:.19);tt||K(M,S,F,0,0,-ot*.54,k?1.6:.77,.104,3)}for(let W=0;W<(B?176:k?40:tt?0:10);W++){let O=Z()*2*ip,Q=(B?9:3)+Z()*(B?29:13),dt=h++%n.capacity;n.start.setXYZW(dt,M,S,F,v);let Mt=B&&W%4===0;n.velocity.setXYZW(dt,Zr(O)*Q*(Mt?.31:1),(Z()-.13)*(Mt?10:B?24:10),(Yr(O)*Q-ot*.44)*(Mt?.31:1),Mt?1.5+Z()*1.4:(B?.37:.14)+Z()*(B?.93:.27)),x=!0,y=jl(y,v+(B?2.91:.42))}}function T(M,S){v+=M,n.clock.value=v;let I=S.position;p.length=0;for(let C of u){let R=v-C.t;if(!C.life||R<0||R>=C.life)continue;let P=(1-np(-3.6*R))*.278;C.px=C.x+C.dx*P+R*R*(C.heat===4?.047:.42),C.pz=C.z+C.dz*P,C.py=C.y+C.dy*(C.heat<0||C.jet?P:R*.71+.29*P),C.jet&&(C.py+=.51*R-.24*R*R),C.distance=(I.x-C.px)**2+(I.y-C.py)**2+(I.z-C.pz)**2,p.push(C)}p.sort((C,R)=>R.distance-C.distance);let E=0;for(let C of p){let R=v-C.t,P=R/C.life,F=C.heat===3,V=C.r*(F?.82+P:.21+.66*(1-np(-12*R))+.54*P),B=F?(1-P)**2:C.heat===4?.86*(1-P**6):.96*(1-P*P)*(C.heat<0?.79:1),tt=C.heat>=3||C.heat<0?C.heat:C.heat*(1-bs(1,R*(C.jet?1.71:.827)))**1.15;e.position.setXYZW(E,C.px,C.py,C.pz,V),e.data.setXYZW(E++,tt,R,C.seed,B)}r.geometry.instanceCount=E,r.visible=E>0,E&&(e.position.needsUpdate=e.data.needsUpdate=!0),x&&(s.geometry.instanceCount=bs(n.capacity,h),n.velocity.needsUpdate=n.start.needsUpdate=!0,x=!1),s.visible=v<y,E=0,o.update(M);for(let C of f){let R=v-C.t;if(!C.life||R>=C.life)continue;let P=C.size;g.set(P,0,0,C.x,P*C.dx,1,P*C.dz,C.y,0,0,P,C.z,0,0,0,1),a.setMatrixAt(E,g),a.setColorAt(E++,d.setRGB(np(-R*3.4),bs(1,C.life-R),0))}a.count=E,a.visible=E>0,E&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:b,burst:A,update:T}}var Kn=H,tc=1/120,Ia=2567477,Wi=1053206,Pa=1841945,ku=12039341,fo=5264481,wr=16737552,rp=16772038,e4=332580,Hm=[];function ap(i,t,e,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(e,n,r);let o=new oe(t),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new ve(a,3)),Hm.push(s)}function wn(i,t,e,n,r,s,o){ap(new An(1,12,8).scale(r,s,o),i,t,e,n)}function Sr(i,t,e,n,r,s,o,a=0){ap(new yn(r,s,o).rotateZ(a),i,t,e,n)}function Dn(i,t,e,n,r,s=1,o=1){ap(new ui(e,n,r,12).scale(s,1,o),i,0,t,0)}function Da(){return Aa(Hm.splice(0))}function n4(){Dn(Ia,.05,.221,.162,.48,1,.755),wn(Ia,0,.211,0,.223,.139,.158),wn(Wi,0,-.185,0,.192,.146,.139),Dn(Pa,-.11,.187,.194,.088,1,.78),Dn(fo,.276,.186,.219,.083,1,.75),Dn(Wi,.343,.116,.154,.105,1,.94),Sr(Pa,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Sr(fo,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])wn(wr,.202*o,.256,.006,.114,.101,.127),wn(Wi,.208*o,.231,.012,.114,.085,.128),Sr(wr,o*.105,.1,-.147,.056,.41,.031,-o*.257),Sr(wr,o*.102,.117,.151,.053,.396,.036,-o*.275),Sr(ku,o*.106,.067,-.17,.072,.055,.014),Sr(ku,o*.145,.26,.168,.044,.038,.011),Sr(Wi,o*.169,-.131,0,.065,.12,.158);Sr(ku,0,-.107,-.145,.083,.075,.025);let i=Da();wn(rp,0,.005,0,.156,.173,.17),wn(Wi,0,-.112,0,.131,.056,.148),wn(wr,0,-.081,-.046,.156,.07,.167),wn(e4,0,.012,-.066,.164,.088,.147),wn(4093333,0,.048,-.109,.138,.018,.101),wn(Wi,0,.064,-.056,.171,.028,.163),Sr(Wi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])wn(Wi,o*.151,.008,-.035,.025,.044,.041),wn(ku,o*.164,.008,-.035,.018,.025,.023),wn(wr,o*.069,.011,.071,.043,.16,.094);let t=Da();Dn(Ia,0,.093,.074,.304),Dn(wr,.082,.099,.096,.095),Dn(rp,.02,.089,.087,.021),wn(Pa,0,-.15,0,.087,.086,.085);let e=Da();Dn(Ia,0,.081,.058,.294),Dn(fo,.038,.086,.076,.149),Dn(wr,-.063,.076,.073,.038),Dn(Wi,-.105,.069,.071,.05),wn(Wi,0,-.196,0,.071,.096,.067),wn(wr,0,-.178,.036,.063,.066,.036),wn(Wi,0,-.197,-.053,.05,.049,.039);let n=Da();Dn(Ia,0,.119,.092,.43,1,1.055),Dn(fo,.038,.12,.109,.143),Dn(wr,-.063,.108,.105,.031),wn(Pa,0,-.206,0,.1,.108,.106),wn(fo,0,-.203,-.067,.096,.107,.065);let r=Da();Dn(Ia,0,.093,.065,.42),Dn(Pa,-.061,.096,.071,.302),Dn(rp,.081,.101,.099,.029),Dn(wr,.042,.099,.098,.035);for(let o of[-.02,-.092])Dn(fo,o,.092,.088,.023);wn(Pa,0,-.215,-.053,.087,.082,.155),Sr(Wi,0,-.265,-.053,.157,.046,.284),wn(fo,0,-.211,-.152,.082,.054,.069);let s=Da();return[i,t,e,n,r,s,e,n,r,s]}var $r=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],Wm=[];function Ai(i,t,e,n=e){Wm.push([i,t,e,n])}for(let i=0;i<4;i++)for(let t=i+1;t<4;t++)Ai(i,t,new Kn(...$r[i]).distanceTo(new Kn(...$r[t])));for(let i=0;i<2;i++){Ai(i,4,.312,.325),Ai(i+2,4,.681,.725);let t=2*i-1,e=5+i*4,n=(r,s,o,a,l)=>{let c=new Kn(s,o,a).setLength(l).add(new Kn(...$r[r]));Ai(r,$r.length,l),$r.push(c.toArray())};n(i,t*.89,i?.41:-.25,-.27,.309),n(e,t*.56,.73,-.55,.285),n(i+2,t*.41,-.69,-.84,.437),n(e+2,t*.18,-.94,.39,.421),Ai(i,e+1,.235,.586),Ai(i+2,e+3,.33,.849),Ai(1-i,e,.398,.751),Ai(i,e+2,.537,.918),Ai(3-i,e+2,.36,.687),Ai(4,e+1,.219,2),Ai(4,e,.218,2)}Ai(7,11,.211,1.19);Ai(8,12,.196,1.91);var i4=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Vu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],Gn=new Kn,La=new Kn,Ua=new Kn;function r4(i){let{p:t,old:e}=i;for(let n=0;n<t.length;n++){let r=t[n];Gn.subVectors(r,e[n]).multiplyScalar(n>=5?.9969:.9979),e[n].copy(r),r.add(Gn),r.y-=18.8*tc*tc}for(let n=0;n<6;n++){for(let[r,s,o,a]of Wm){let l=t[r],c=t[s],u=Gn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Bt(u,o,a)/u-1)/(Vu[r]+Vu[s]);l.addScaledVector(Gn,f*Vu[r]),c.addScaledVector(Gn,-f*Vu[s])}if(n%2!==0)for(let r=0;r<t.length;r++){let s=t[r],o=s.x,a=-s.z,l=Ct(o,a),c=l+i4[r]-s.y;if(c<=0)continue;Ua.set(l-Ct(o+.08,a),.08,l-Ct(o,a-.08)).normalize(),Gn.subVectors(s,e[r]);let u=Math.min(0,Gn.dot(Ua));s.addScaledVector(Ua,Math.min(c,.24)*Ua.y),Gn.addScaledVector(Ua,-u).multiplyScalar(Math.max(0,.986+u*6.1)),e[r].copy(s).sub(Gn).addScaledVector(Ua,u*.24)}}}var Ql=new Kn,Jr=new Kn,Gu=new Kn,sp=new Kn,op=new Kn,Vm=new Se;function Gm(i){let{p:t,group:e}=i,n=e.children;sp.lerpVectors(t[0],t[1],.5),op.lerpVectors(t[2],t[3],.5),Ql.subVectors(t[1],t[0]).normalize(),Jr.subVectors(sp,op).normalize(),Gu.crossVectors(Ql,Jr).normalize(),Ql.crossVectors(Jr,Gu).normalize(),n[0].position.lerpVectors(sp,op,.542),n[0].quaternion.setFromRotationMatrix(Vm.makeBasis(Ql,Jr,Gu)),n[1].position.copy(t[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Jr.subVectors(t[o],t[a]).normalize(),La.crossVectors(Jr,Gu),La.lengthSq()<.01&&La.crossVectors(Jr,Ql),La.normalize(),Gn.crossVectors(La,Jr),n[s].quaternion.setFromRotationMatrix(Vm.makeBasis(La,Jr,Gn)),n[s].position.lerpVectors(t[o],t[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function Xm(i){let t,e=[];function n(){t??=n4();let a=new Re;a.name="Rally driver";let l=new be({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of t){let u=new re(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:$r.map(()=>new Kn),old:$r.map(()=>new Kn)}}function r(){for(let a of e)a.group.visible=!1}function s(a,l,c,u,f,p,d){let g=e.find(_=>!_.group.visible);g||(e.length<10?(g=n(),e.push(g)):g=e.reduce((_,w)=>_.age>w.age?_:w)),g.age=g.acc=0,g.group.visible=!0,g.material.opacity=1,g.material.color.setHex(d??16777215).lerp(new oe(16777215),.81);let v=p&1?1:-1,m=new Kn((p&4?-1:1)*(5.8+p%11*.127),v*2.9,-v*4.71),h=new Kn(v*9.4+Bt(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let _=0;_<$r.length;_++){let w=g.p[_].fromArray($r[_]);Gn.crossVectors(m,w).add(h),(_===6||_===10)&&(Gn.y+=3,Gn.x+=(_===6?-1:1)*1.48),(_===8||_===12)&&(Gn.y-=1.33,Gn.z+=_===8?-2:2),w.x+=a+v*.426,w.y+=l+1.65,w.z-=c,g.old[_].copy(w).addScaledVector(Gn,-tc)}Gm(g)}function o(a){if(!(a<=0)){for(let l of e)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Bt((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=tc;)r4(l),l.acc-=tc;Gm(l)}}}return{launch:s,update:o,reset:r}}function qm(i){let t=km(i),e=Xm(i),n=Bm(i),r=new Ys(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new pn,u=new H;function f(){o=[],a=0,l=0,r.intensity=0,t.reset(),e.reset(),n.reset()}function p(h,_,w,x,y){let b=y/(1+.05*x);b>r.intensity&&(r.position.set(h,_,-w),r.intensity=b),l=Math.max(l,Math.min(1,b/310)/(1+x*.06))}function d(h,_,w,x){for(s=h,r.intensity*=Math.exp(-x*6),l*=Math.exp(-x*6.5);a<h.spent.length;a++){let y=Xn[h.spent[a]],b=Math.hypot(y.x-_.x,y.s-_.s);if(b>112)continue;let A=Ct(y.x,y.s)+.74;t.burst(y.x,A,y.s,0,"drum",y.id+207,14498067),p(y.x,A+1.1,y.s,b,224)}for(let y of h.list){let b=o[y.i]??={round:0,wreck:0,hit:0},A=w[y.i],T=Math.hypot(y.x-_.x,y.s-_.s),M=Pp[h.series||0][y.model].color;if(y.det&&(b.det||0)<y.det&&Math.hypot(y.tx-_.x,y.ts-_.s)<115&&(t.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),p(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-_.x,y.ts-_.s),346)),b.det=y.det,y.exploded>(b.exploded||0)){let S=Math.hypot(y.ex-_.x,y.es-_.s);S<120&&(t.burst(y.ex,y.ey,y.es,0,"wreck",y.i*137+y.exploded,16742935),p(y.ex,y.ey+1.4,y.es,S,330))}if(b.exploded=y.exploded,y.fogT>=0&&y.fogT!==b.fog&&T<110&&h.t-y.fogT<4&&t.burst(y.fx,Ct(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),b.fog=y.fogT,b.round<y.round&&T<100&&Tr(y.model)==="rocket")p(y.rx,y.ry,y.rs,T,39);else if(b.round<y.round&&T<100){let S=y.target>=0?h.list[y.target]:null;if(S){let I=S.x+Math.sin(y.round*14)*.56,E=S.s-1.82;t.burst(I,S.y+1.07+.23*Math.sin(y.round*2),E,S.v,"hit",y.round,M)}else if(y.target===-1){let I=y.x+y.dx,E=y.s+y.beam,C=Ct(I,E);y.y+1.91+y.dy<C+.25&&t.burst(I,C+.08,E,0,"sand",y.round,M)}T<18&&p(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,T,7)}if(b.wreck<y.wreck&&T<160&&(y.reboot||y.out)){let S=113*y.i+244*y.wreck+Math.round(y.s*3);A.update(y,0,h.t);let I=S&1?1:-1;b.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:I,base:A.group.quaternion.clone()},t.burst(y.x,y.y+1,y.s,y.launchV,"wreck",S,M),e.launch(y.x,y.y,y.s,y.launchV,y.launchX,S,M),p(y.x,y.y+1.85,y.s,T,462)}else y.hit>b.hit+.22&&T<80&&!y.out&&!y.reboot&&y.event!==3&&t.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(h.t*16),M);b.hit=y.hit,b.wreck=y.wreck,b.round=y.round,!y.out&&!y.reboot&&(b.toss=null)}}function g(h,_,w){let x=o[h.i].toss;if(!x||x.age>=3.5)return!1;let y=x.age=Math.min(3.5,x.age+w),b=(1-Math.exp(-y*1.78))*.39,A=x.x+b*(x.vx-9*x.sign),T=x.s+b*x.v,M=Ct(A,T),S=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,I=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),E=M+Math.max(0,x.y-M)*(1-Bt(y*2,0,1))+S+.92+.27*Math.abs(Math.sin(I));return c.setFromEuler(_.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-x.sign*b*2,x.sign*I,"YXZ")),_.group.quaternion.copy(x.base).multiply(c),u.set(0,.92,0).applyQuaternion(_.group.quaternion),_.group.position.set(A,E,-T).sub(u),_.group.visible=_.shade.visible=!0,_.shade.position.set(A,M+.06,-T),_.shade.material.opacity=.63/(1+S),y>=1.16&&!x.contact&&(x.contact=!0,t.burst(A,M+.42,T,0,"crash",h.i,7957847)),x.cx=A,x.cy=E,x.cs=T,!0}function v(h,_,w){let x=o[h.i]?.toss;if(!x)return!1;let y=x.age,b=Bt(y*1.6,0,1),A=x.cx+x.sign*(6.5+b*8.5),T=x.cs-12.8+b*17+Math.min(y,1.9)*2.6;return _.position.set(A,Math.max(Ct(A,T)+1.4,x.cy+3.4),-T),w.set(x.cx+x.sign*Math.min(y*5,3.5),x.cy+.94,-x.cs-1.4),!0}function m(h,_){n.update(s,h,_),t.update(h,_),e.update(h)}return{reset:f,step:d,tumble:g,follow:v,update:m,get shake(){return l}}}function s4(i){let t=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])t.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);t.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let e=new bi(t.map(s=>new Kt(...s)),32),n=new xe({uniforms:i,vertexShader:`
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
   }`}),r=new _n(e,n,48);return r.castShadow=!0,r}function o4(i){let t=new ln().copy(new De(1,1)),e=1392;t.setAttribute("source",new ze(new Float32Array(e*4),4)),t.setAttribute("kind",new ze(new Float32Array(e),1));let n=new xe({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new re(t,n);return r.renderOrder=3,r}function a4(){let i=2156,t=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,e=256,n=Float32Array.from({length:e*e},t),r=new Uint8Array(e*e*4);function s(a,l,c){a*=c/e,l*=c/e;let u=a|0,f=l|0,p=u+1&c-1,d=f+1&c-1,g=a-u,v=l-f;return g*=g*(3-2*g),v*=v*(3-2*v),(n[f*e+u]*(1-g)+n[f*e+p]*g)*(1-v)+(n[d*e+u]*(1-g)+n[d*e+p]*g)*v}for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=(a*e+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*t(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new nn(r,e,e);return o.wrapS=o.wrapT=en,o.generateMipmaps=!0,o.magFilter=Ne,o.minFilter=rn,o.needsUpdate=!0,o}function l4(i){let t=new xe({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new _n(new De(4,4).rotateX(-Math.PI/2),t,48)}function Ym(i){let t={clock:{value:0},noiseMap:{value:a4()}},e=s4(t),n=o4(t),r=l4(t);for(let c of[e,n,r])c.frustumCulled=!1,i.add(c);let s=[],o,a=-1/0;function l(c,u,f){if(!(o&&u>0))for(let p=0;p<f;p++){let d=c+(p===2?-.82:p===1?.91:0),g=de(d)+u*(tn(d)+.5+(p===1?.37:p===2?.72:0)),v=Ct(g,d),m=3.85*Math.sin(g*17.3+d*.8),h=new Se().makeRotationY(m).setPosition(g,v,-d),_=Ct(g+.5,d)-Ct(g-.5,d),w=Ct(g,d-.5)-Ct(g,d+.5),x=new Se().set(1,0,0,g,_,1,w,v+.055,0,0,1,-d,0,0,0,1);s.push({x:g,y:v,s:d,seed:m,drum:h,spill:x})}}return(c,u,f)=>{if(o!==!!c.beach){o=!!c.beach,a=-1/0,s.length=0;for(let m of[6,28,43,57.5,102,125,173])l(m,-1,m===6||m===102?3:2);for(let m of[14.25,32,42,80,124,185])l(m,1,m===14.25?3:2);for(let m=298;m<On;m+=Math.round(145+55*Math.sin(m*8)))Math.abs(m-Math.round(m/1e3)*1e3)>25&&l(m,m%2?1:-1,m%3===1?3:2);for(let m=1e3;m<=On;m+=1e3)for(let h of[-1,1])l(m-4,h,2);s.sort((m,h)=>m.s-h.s)}if(f>0&&(t.clock.value+=f),Math.abs(u.s-a)<8)return;a=u.s;let p=0,d=0,{source:g,kind:v}=n.geometry.attributes;for(let m of s){let{x:h,y:_,s:w,seed:x,drum:y,spill:b}=m;if(!(w<u.s-46)){if(w>u.s+168)break;e.setMatrixAt(p,y),r.setMatrixAt(p,b),p++;for(let A=-12;A<=16;A++)g.setXYZW(d,h,_+.99,-w,x),v.setX(d++,A)}}e.count=r.count=p,e.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=d,g.needsUpdate=v.needsUpdate=!0}}var{sin:jr,cos:Ms,PI:qi,abs:c4,max:i6,min:Zm}=Math,Xi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},f4={4:Xi.nitro,5:Xi.repair,6:Xi.shield,7:Xi.fury,11:Xi.bomb,12:Xi.emp,13:Xi.smoke},jn=1712163,u4=2301983,h4=3222569,Kr=9407875,uo=4999235,ec=8799273,Hu=16759316;function Wu(i,t=256,e=t){let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let r=new Fn(n);return r.colorSpace=Ze,r.anisotropy=4,r}function d4(){let i=Wu((t,e)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;t.fillStyle="#f4f1e8",t.fillRect(0,0,e,e);for(let s=0;s<1300;s++){let o=r()*e,a=r()*e;t.fillStyle=s%2?"#52332063":"#ffefc48c",t.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(t.fillStyle="#5a311825",t.beginPath(),t.arc(o,a,2+r()*15,0,qi*2),t.fill())}});return i.wrapS=i.wrapT=en,new be({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function p4(i,t){let e=sn(),{box:n,bar:r,put:s}=e;function o(f,p,d,g){n(jn,f,p,d,g,.22,.046);for(let v=0;v<5;v++)n(Hu,f+g*(v-2)*.188,p,d+.027,g*.091,.236,.013,0,0,-.48)}function a(f,p,d,g,v,m,h=0,_=0){s(new Je(g,v,6,24),m,f,p,d,h,_)}if(i==="tires"){for(let f=0;f<3;f++){let p=f===2?.07:f===0?-.52:.53,d=f===2?.83:.23,g=f===2?.04:-.11,v=f===2?.57:qi*.5;a(p,d,g,.374,.156,u4,v);for(let m=0;m<20;m++){let h=2*qi*m/20,_=Ms(h)*.52,w=jr(h)*.52,x=new pn().setFromEuler(new Un(v,0,h));s(new yn(.057,.111,.225),h4,p+_,d+w*Ms(v),g+w*jr(v),x)}a(p,d-.102*jr(v),g+.102*Ms(v),.295,.019,uo,v)}o(0,.29,.473,1.86);for(let f of[-1,1])n(ec,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let p=f===0?-.48:.46,d=f===0?-.17:.09,g=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[p,0,d],[p,g,d],24);for(let v of[.04,g*.31,g*.68,g-.02])a(p,v,d,.42,.023,uo,qi*.5);r(16768925,.422,[p,g*.38,d],[p,g*.61,d],24),r(jn,.083,[p+.21,g,d],[p+.21,g+.036,d],10),n(jn,p,.49*g,d+.428,.212,.212,.02,0,0,qi*.25),n(Hu,p,.49*g,d+.442,.162,.162,.015,0,0,qi*.25),n(jn,p,.51*g,d+.455,.042,.11,.012),n(jn,p,.423*g,d+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?ec:uo,p+.36*jr(v*.21),g*.21+.024*v,d+.415*Ms(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(ec,0,.46,0,1.48,.71,1.02,.04,0,.03),n(jn,0,.19,.04,1.78,.23,1.13),n(uo,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(jn,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let p=0;p<4;p++){let d=p*.25-.39;r(Kr,.074,[.57*f,1.03,d],[.96*f,.69,d],8),r(uo,.077,[.96*f,.69,d],[.92*f,.41,d],8),r(jn,.053,[.34*f,.78,d],[.34*f,1.18,d],8),r(ec,.109,[.34*f,1.18,d],[.34*f,1.21,d],8)}for(let p=0;p<6;p++)n(p%2?Kr:jn,.52*f,.75+p*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,p,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[f,p,.51],[f,p,.646],16),a(f,p,.655,d-.021,.018,Kr),r(Kr,d*.32,[f,p,.66],[f,p,.705],8);r(ec,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(uo,0,2,0,.08,4.28,.083),n(jn,0,.27,0,.18,.61,.18),n(Hu,0,.55,0,.19,.102,.19),n(Kr,0,4.17,0,1.23,.045,.075);else{let f=Xi[i],p=i==="smoke"||i==="emp"||i==="bomb";if(n(jn,0,.54,0,1.48,.94,1.11),p){n(3490643,0,.574,0,1.46,.612,1.192);for(let d of[-1,1]){r(Kr,.027,[.352*d,1.09,0],[.352*d,1.24,0]);for(let g=0;g<3;g++)n(f,.66*d,.429+g*.093,.627,.134,.05,.025,0,0,d*.25);for(let g of[.253,.848])n(f,0,g,.614*d,1.068,.039,.026)}r(jn,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(uo,0,1.06,0,1.55,.124,1.14);for(let d of[-1,1]){n(jn,0,.55,.586*d,.94,.538,.042),n(jn,.767*d,.548,0,.09,.56,.68);for(let g of[-1,1])n(jn,.65*d,.556,.5*g,.242,1.11,.24),n(Kr,.65*d,.873,.607*g,.146,.21,.054),r(Kr,.039,[d*.637,.238,.6*g],[d*.637,.238,.646*g],6);for(let g=-2;g<=2;g++)n(Kr,.627*d,1.15,g*.17,.165,.068,.112);n(jn,0,.545+.484*d,0,1.625,.128,1.235)}}let l=e.finish(t).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new ve(u,2)),l}function m4(i){let t="#"+(Xi[i]??Hu).toString(16).padStart(6,"0");return Wu(e=>{function n(s,o){e.fillStyle=o,e.beginPath(),s.forEach(([a,l],c)=>c?e.lineTo(a,l):e.moveTo(a,l)),e.closePath(),e.fill()}if(i==="jump"){e.fillStyle="#141b21",e.fillRect(1,1,254,510),e.fillStyle=t,e.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");e.fillStyle="#10191f",e.textAlign="center",e.font="94px Head, sans-serif",e.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],t),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),e.fillStyle="#181719",e.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,t],[98,"#071019"]])e.fillStyle=o,e.beginPath(),e.arc(128,128,s,0,2*qi),e.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(e.fillStyle=r,e.fillRect(107,58,42,140),e.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],t)),i==="bomb"){let s=(o,a,l,c)=>{e.fillStyle=c,e.beginPath(),e.arc(o,a,l,0,2*qi),e.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,t),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],t)}if(i==="emp"){e.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?qi:0;e.beginPath(),e.arc(128,128,o,a-.69,a+.69),e.strokeStyle=o===53?t:r,e.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){e.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])e.beginPath(),e.arc(s,o,a,0,2*qi),e.fill();n([[57,163],[183,163],[167,176],[76,176]],t),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);e.fillStyle=t,e.fillRect(90,170,20,25),e.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function g4(i,t,e,n=!1){let r=new _n(t,e,64);return r.instanceMatrix.setUsage(ye),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function x4(i){let e=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new pe;o.setAttribute("position",new ve(e,3)),o.setAttribute("color",new ve(n,3));let a=new Gs(o,new hs({vertexColors:!0,transparent:!0,depthWrite:!1,blending:hi}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let d of c.list){let g=s.get(d.i)||[0,0],v=d.flash||0,m=d.hit||0;if(!c.test&&c4(d.s-u.s)<70&&(v>g[0]+.15||m>g[1]+.08)){let h=v>g[0]&&f4[d.event]||16747044;for(let _=0;_<42&&r.length<210;_++){let w=_%2?1:-1,x=Math.random;r.push({x:d.x+w*.92,y:d.y+.47+x()*.8,z:-d.s-.53,dx:w*(1+x()*10)+d.vx,dy:1+x()*9,dz:-d.v*(.32+x()*.81)+x()*6,life:.2+x()*.4,c:new oe(_%4?h:16776416)})}}s.set(d.i,[v,m])}let p=0;for(let d=0;d<r.length;d++){let g=r[d];if(g.life-=f,g.dy-=f*20,g.life<=0)continue;r[p]=g;let v=.006+.009*Zm(1,g.life*5);g.x+=g.dx*f,g.y+=g.dy*f,g.z+=g.dz*f;let m=Zm(1,g.life*5);e.set([g.x,g.y,g.z,g.x-g.dx*v,g.y-g.dy*v,g.z-g.dz*v],p*6),n.set([g.c.r*m*3,g.c.g*m*3,g.c.b*m*3,g.c.r*m*.1,g.c.g*m*.1,g.c.b*m*.1],p*6),p++}r.length=p,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function Jm(i){let t={},e={},n=[],r=d4(),s=new De(1,1),o=(h,_,w=!1)=>{let x=g4(i,h,_,w);return n.push(x),x};for(let h of["tires","barrel","wreck","jump",...Object.keys(Xi)])t[h]=o(p4(h,r),r,!0);for(let h of["jump","danger",...Object.keys(Xi)])e[h]=o(s,new Be({map:m4(h),alphaTest:.37,side:we}));let a=Wu((h,_)=>{let w=h.createLinearGradient(0,0,_,0);for(let[y,b]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(y,"rgba(255,255,255,"+b+")");h.fillStyle=w,h.fillRect(0,0,_,_),h.globalCompositeOperation="destination-in";let x=h.createLinearGradient(0,0,0,_);x.addColorStop(0,"#fff0"),x.addColorStop(1,"#ffff"),h.fillStyle=x,h.fillRect(0,0,_,_)}),l=Wu((h,_)=>{let w=h.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),h.fillStyle=w,h.fillRect(0,0,_,_)});function c(h,_){return o(s,new Be({map:h,transparent:!0,opacity:_,blending:hi,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),p=o(s,new Be({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new Ve,g=new oe,v=x4(i);function m(h,_,w,x,y,b=1,A=1,T=0,M=0,S){d.position.set(_,w,x),d.rotation.set(T,y,M,"YXZ"),d.scale.set(b,A,1),d.updateMatrix(),S!==void 0&&h.setColorAt(h.count,g.setHex(S)),h.setMatrixAt(h.count++,d.matrix)}return(h,_,w)=>{for(let x of n)x.count=0;if(v(h,_,w),!h.test){for(let x=_.cursor||0;x<Xn.length;x++){let{x:y,s:b,kind:A}=Xn[x],T=b-_.s;if(T>196)break;if(T<0||A==="barrel"&&h.spent.includes(x))continue;let M=Ct(y,b),S=-Math.atan(Ji(b)),I=Xi[A],E=-b,C=Ms(S),R=jr(S),P=Math.atan(Ct(y-R*.5,b+C*.5)-Ct(y+R*.5,b-C*.5)),F=Math.atan(Ct(y+C*.5,b+R*.5)-Ct(y-C*.5,b-R*.5));m(t[A],y,M,E,S,1,1,P,F),m(p,y,M+.048,E,S,3.65,2.72,-qi*.5+P,F);let V=Math.atan2(_.x-y,T+9),B=Bt((T-30)/95,0,1),tt=Bt(T/9,.035,1);if(I){let k=1+.09*jr(h.t*6.3+x),G=2.61+B*1.16,q=(1.44+B*1.5)*tt;m(f,y,M+1.05+3.6*tt,E,V,1.62*k*tt,7.2*tt,0,0,I),m(u,y,M+G,E,V,q*2.9*k,q*2.9*k,0,0,I),m(e[A],y+.15*jr(V),M+G,E+.15*Ms(V),V,q,q),m(u,y,M+.075,E,S,4.5,4,-qi*.5+P,F,I),m(e[A],y+.654*jr(S),M+.547,E+.654*Ms(S),S,.522,.522)}else{let k=(.92+1.32*B)*tt;m(e.danger,y,M+1.98+B*.78,E,V,k,k)}}if(!h.beach)for(let[x,,y]of Li){let b=x-y*.57;if(!(b<_.s-12||b>_.s+212))for(let A of[-1,1]){let T=de(b)+A*(tn(b)+.38),M=Ct(T,b),S=-Math.atan(Ji(b-27))-.18*A;m(t.jump,T,M,-b,S),m(e.jump,T+.068*jr(S),M+2.82,-b+.068*Ms(S),S,1.32,2.64)}}}for(let x of n)x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0))}}function v4(){let t=new Uint8Array(16384),e=2389,n=Float32Array.from(t,()=>(e=e*16807%2147483647)/2147483647),r=(a,l,c)=>n[(l&c)*128+(a&c)],s=(a,l,c)=>a+(l-a)*c*c*(3-2*c);for(let a=0;a<t.length;a++){let l=0;for(let c=0;c<5;c++){let u=16>>c,f=a%128/u,p=(a>>7)/u,d=f|0,g=p|0,v=128/u-1;l+=s(s(r(d,g,v),r(d+1,g,v),f-d),s(r(d,g+1,v),r(d+1,g+1,v),f-d),p-g)*(.51/2**c)}t[a]=255*l}let o=new nn(t,128,128,Oi);return o.wrapS=o.wrapT=en,o.magFilter=o.minFilter=Ne,o.needsUpdate=!0,o}var y4;function $m(){let i=Ar().points,t=24,e=3*t,n=new ln().copy(new De(1,1)),r=new ze(new Float32Array(3*e),3),s=new ze(new Float32Array(4*e),4);n.setAttribute("centerPoint",r),n.setAttribute("info",s);let o=new xe({uniforms:{mist:{value:y4??=v4()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new re(n,o);a.frustumCulled=!1,a.renderOrder=5,a.name="Damage vent trails";let l=[0,0,0],c=null;function u(f,p,d){let g=c===null?1:Math.max(0,f.clock-c);c=f.clock,o.uniforms.hood.value=Number(d);let v=0;for(let m=0;m<3;m++){let[h,_,w]=i[m],x=m-1,y=Math.min(1,Math.max(0,(f.damage[m]-5)/19));l[m]+=(y-l[m])*(1-Math.exp(-g*8));let b=l[m];if(!(b<.015))for(let A=0;A<t;A++){let T=(f.clock*1.38+8+A/t+m*.34)%1,M=A*4.43+m*2.4,S=Math.sin(15*T+M)*.045+Math.cos(T*6+M)*.18*T,I=T*(.55+Math.min(5.8,p.v*.114))*(.33+.67*Math.min(1,T*2.5)),E=x*(.48*I+.29*T)-p.steer*T*.6+S,C=T*(1.21+b*1.72+.28*Math.sin(M))+.065*Math.sin(M+T*9)*T;r.setXYZ(v,h+E,_+.057+C,w+.018+I),s.setXYZW(v,.14+.11*b+T*(.6+1.2*b),T,M,(.15+.56*b)*Math.sqrt(b)),v++}}a.visible=!!v&&!p.out,n.instanceCount=v,r.needsUpdate=s.needsUpdate=!0}return{attach(f,p,d){i=Ar(p,d).points,c=null,l.fill(0),f.children[0].add(a)},detach(){a.removeFromParent()},update:u}}var _4=new Gi(1,1,1,1,.16),b4=new be({roughness:.46,metalness:.32}),M4=15266556,lp=1203656,Km=9609137,Fa=1055014,w4=new H(0,1,0),jm=[-1,1];function Qm(){let i=new Re,t=new _n(_4,b4,38);i.name="42 \xB7 Rival",t.frustumCulled=!1,t.castShadow=!0,i.add(t);let e=new H,n=new H,r=new Ve,s=new oe,o=0;function a(f){r.updateMatrix(),t.setMatrixAt(o,r.matrix),t.setColorAt(o++,s.setHex(f))}function l(f,p,d,g,v,m,h){r.position.set(p,d,g),r.scale.set(v,m,h),r.quaternion.identity(),a(f)}function c(f,p,d,g,v,m,h,_){e.set(p,d,g),n.set(v,m,h),r.position.lerpVectors(e,n,.5),r.scale.set(_,e.distanceTo(n),_),r.quaternion.setFromUnitVectors(w4,n.sub(e).normalize()),a(f)}function u(f,p,d,g){o=0;let v=.013*Math.sin(f*23)*g,m=.204+v-.028*p;l(lp,0,m,0,.29,.135,.234),l(Fa,0,m,.098,.202,.117,.111),l(M4,0,m+.11,-.019,.296,.127,.166),l(Fa,0,m+.11,-.105,.26,.088,.022),l(Km,0,m+.11,.066,.18,.042,.014),c(Fa,-.11,m+.09,.035,-.168,m+.25,.095,.012),l(f%1.2<.46?16729105:6366484,-.168,m+.25,.095,.036,.036,.036);for(let w of jm){l(7666943,w*.061,m+.117,-.12,.063,.035,.014);for(let x of jm){let y=Math.sin(18*f)*w*x*g,b=w*.25,A=x*.183+.051*y,T=.025+.05*Math.max(0,y);c(Fa,w*.093,m,x*.057,b,m+.013,A,.051),l(lp,b,m,A,.08,.064,.075),c(Km,b,m,A,b*1.22,T,A,.042),l(Fa,b*1.22,T,A,.083,.062,.09)}}let h=-.196-.16*p,_=.396-.354*p;c(lp,.136,m,0,.19,.174,-.105,.066),c(14129493,.19,.174,-.105,.04,_,h,.032),l(Fa,.04,_,h,.137,.097,.099),t.count=o,t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}return{group:i,update:u}}var Xu=H,{sin:zn,cos:ws,PI:ho}=Math,tg=new Xu(0,1,0),cr=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function Na(i,t){let e=Math.abs(i),n=1.132+.049*(t+1.32)-.022*cr((e-.25)/.31),r=cr((.355-e)/.055)*cr((t+1.2)/.062)*cr((-.51-t)/.08);return n+(1.216-n)*r+.71*Math.max(0,t+.43)*cr((.78-e)/.24)}function qu(){let i=new Re;i.name="42";function t(L,ft=.55,vt=.34){return new be({color:L,metalness:ft,roughness:vt})}let e=t(15332351,.31,.22),n=t(1066686,.47,.23),r=t(1317408,.54,.31),s=t(11648193,.77,.23),o=t(4476241,.64,.38),a=t(1578772,.12,.78),l=t(12611900,.63,.28),c=t(466741,.39,.12),u=new Be({color:5303551}),f=new Be({color:16121855}),p=new Be({color:16731672}),d=new Map;function g(L,ft=0,vt=0,Tt=0){let _t=new Re;return _t.position.set(ft,vt,Tt),L.add(_t),_t}function v(L,ft,vt,Tt,_t,Ft){let Ut=new re(ft,vt);return Ut.position.set(Tt,_t,Ft),L.add(Ut),Ut.castShadow=!vt.isMeshBasicMaterial,Ut.receiveShadow=!0,Ut}function m(L,ft){return d.has(L)||d.set(L,ft()),d.get(L)}function h(L,ft,vt,Tt,_t,Ft,Ut,Rt,ie=0){let zt=ie?m([Ft,Ut,Rt,ie].join(),()=>new Gi(Ft,Ut,Rt,2,ie)):m("cube",()=>new yn),z=v(L,zt,ft,vt,Tt,_t);return ie||z.scale.set(Ft,Ut,Rt),z}function _(L,ft,vt,Tt,_t,Ft,Ut,Rt="y",ie=16){let zt=v(L,m("tube"+ie,()=>new ui(1,1,1,ie)),ft,vt,Tt,_t);return zt.scale.set(Ft,Ut,Ft),Rt==="x"&&(zt.rotation.z=ho/2),Rt==="z"&&(zt.rotation.x=ho/2),zt}function w(L,ft,vt,Tt,_t,Ft){let Ut=v(L,m("sphere",()=>new An(1,18,12)),ft,vt,Tt,_t);return Ut.scale.setScalar(Ft),Ut}function x(L,ft,vt){L.position.copy(ft),L.scale.y=L.position.distanceTo(vt),L.quaternion.setFromUnitVectors(tg,y.subVectors(vt,ft).normalize())}let y=new Xu;function b(L,ft,vt=e){let Tt=g(L);return _(Tt,s,0,.5,0,ft*.65,1),_(Tt,r,0,.42,0,ft,.67),_(Tt,vt,0,.36,0,ft*1.08,.42),_(Tt,l,0,.68,0,ft*1.09,.065),Tt}let A=g(i),T=g(A),M=g(T,0,.148,-.028);_(T,r,0,-.101,0,.077,.081),_(T,s,0,-.114,0,.083,.015),h(T,o,0,0,0,.202,.185,.161,.042),h(T,e,0,.009,-.027,.211,.153,.148,.035),h(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let L=0;L<4;L++)h(T,L===3?n:u,-.029+.019*L,-.061,-.109,.011,.015,.003);h(T,r,0,.015,.081,.16,.14,.056,.012);for(let L=-2;L<=2;L++)h(T,s,0,.019+L*.018,.109,.113,.007,.013);for(let L of[-1,1])_(T,l,L*.076,.01,.084,.019,.143),_(T,o,L*.076,.054,.084,.022,.019),_(T,s,L*.112,.025,0,.039,.048,"x"),_(T,r,L*.14,.025,0,.035,.012,"x");_(T,r,0,.102,-.025,.058,.071),_(T,l,0,.105,-.025,.062,.016),h(M,r,0,.035,0,.291,.145,.143,.036),h(M,e,0,.059,.013,.31,.141,.142,.038),h(M,n,0,.108,-.041,.311,.026,.114,.012),h(M,r,0,.074,.083,.195,.052,.012,.005);for(let L=-3;L<=3;L++)h(M,L===-3?p:L===3?u:o,L*.023,.073,.09,.012,.026,.004);let S=[];for(let L of[-1,1]){let ft=g(M,L*.073,.032,-.066);_(ft,r,0,0,0,.072,.065,"z",32),_(ft,s,0,0,-.028,.065,.018,"z",32),_(ft,o,0,0,-.039,.059,.009,"z",32),_(ft,c,0,0,-.044,.053,.009,"z",32);let vt=g(ft,0,0,-.049);S.push(vt),_(vt,u,0,0,0,.034,.006,"z",32),_(vt,r,0,0,-.004,.026,.005,"z",32),_(vt,c,0,0,-.007,.018,.005,"z"),w(vt,f,-.011,.014,-.011,.008),w(vt,f,.007,-.004,-.011,.003),h(ft,e,0,.063,-.025,.134,.018,.07,.008).rotation.z=L*.089,_(M,o,L*.155,.038,.009,.042,.025,"x"),_(M,s,L*.17,.038,.009,.028,.013,"x"),_(M,r,L*.18,.038,.009,.012,.013,"x",6)}let I=g(T,-.095,.069,.108);_(I,s,0,.034,0,.018,.042);for(let L=0;L<6;L++)_(I,r,0,.061+L*.009,0,.013,.006);_(I,s,0,.202,0,.004,.222),_(I,r,0,.313,0,.012,.031);let E=new Be({color:16729606}),C=w(I,E,0,.34,0,.019),R=w(I,new Be({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),P=["101101111001001","111001111100111"];function F(L,ft,vt,Tt,_t){for(let Ft=0;Ft<2;Ft++)for(let Ut=0;Ut<15;Ut++)P[Ft][Ut]==="1"&&h(L,f,ft-(Ft*4+Ut%3-3)*_t,vt+(2-Math.floor(Ut/3))*_t,Tt,_t*1.02,_t*1.02,.002)}h(T,n,0,.021,-.102,.113,.091,.012,.004),F(T,0,.021,-.11,.012),h(M,n,0,.114,-.1,.081,.049,.009,.004),F(M,0,.114,-.106,.008);let V=[];for(let L of[-1,1])for(let ft of[-1,1]){let vt=g(A);vt.name="Grip "+L+" "+ft,vt.rotation.y=-L*(ft<0?.54:2.43),h(vt,a,0,.011,0,.083,.022,.103,.008),h(vt,e,0,.027,0,.08,.028,.091,.009);for(let _t of[-1,1])h(vt,s,.023*_t,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(vt,r,0,.049,0,.023);let Tt=g(A);_(Tt,o,0,0,0,.033,.054,"x"),_(Tt,s,L*.028,0,0,.022,.013,"x"),_(Tt,r,L*.037,0,0,.011,.006,"x",6),V.push({s:L,front:ft,foot:vt,knee:Tt,upper:b(A,.019,o),lower:b(A,.021)})}let B=.85;A.scale.setScalar(B);let tt=g(i),k=t(1645342,.025,.76),G=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];v(tt,new bi(G.map(([L,ft])=>new Kt(L,ft)),48),k,0,0,0);let q=t(16777215,.02,.53),Z=256,ot=512,K=new Uint8Array(Z*ot*4);for(let L=0;L<ot;L++)for(let ft=0;ft<Z;ft++){let vt=ft/Z*ho*2,Tt=(L*Z+ft)*4,_t=vt*17+.74*zn(L*.021+2*vt)+.12*ws(L*.013+6*vt),Ft=9*zn(_t)+5*zn(_t*3+.38)+2*zn(_t*6)+4*ws(vt*32+L*.014)+5*ws(vt*87+L*.07);K.set([196+Ft,135+Ft,72+Ft,255],Tt)}q.map=new nn(K,Z,ot),q.map.colorSpace=Ze,q.map.magFilter=Ne,q.map.minFilter=Kh,q.map.generateMipmaps=!0,q.map.needsUpdate=!0;let W=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];v(tt,new bi(W.map(([L,ft])=>new Kt(L,ft)),32),q,0,0,0).rotation.x=ho/2;let O=[];for(let L of[-1,1]){let ft=g(i),vt=g(i);_(vt,o,0,0,0,.032,.054,"x"),_(vt,l,L*.03,0,0,.024,.012,"x"),h(ft,r,0,0,0,.069,.054,.061,.014);for(let Tt=-1;Tt<=1;Tt++)h(ft,s,-L*.014,.011,Tt*.023,.056,.031,.019,.005),h(ft,o,-L*.041,-.004,Tt*.023,.018,.027,.019,.005);h(ft,e,L*.029,0,0,.025,.05,.06,.009),h(ft,n,0,.034,0,.069,.02,.073,.009);for(let Tt=-1;Tt<=1;Tt++)h(ft,e,-L*.024,.03,Tt*.023,.033,.014,.019,.004),_(ft,r,L*.031,.016,.021*Tt,.006,.016,"x",8);h(ft,u,L*.018,.045,0,.006,.003,.05),_(vt,n,L*.025,0,0,.034,.013,"x"),_(vt,s,L*.036,0,0,.017,.008,"x",8),O.push({hand:ft,elbow:vt,s:L,upper:b(i,.022,o),fore:b(i,.024)})}let Q=[];for(let L=0;L<18;L++){let ft=h(i,L%3?n:f,0,0,0,.003,.025,.003);ft.material=L%3?p:f,ft.castShadow=!1,Q.push(ft)}let dt=new Ys(16752949,0,.73,2);dt.position.set(.037,.075,-.36),i.add(dt);let Mt=new Xu,Dt=new Xu;function pt(L,ft,vt,Tt,_t=0,Ft){let{progress:Ut=1,dx:Rt=0,dz:ie=0}=Ft||{},zt=Math.hypot(Rt,ie),z=Math.max(2,Math.round(zt/.176)),U=Ut*z,it=Tt*cr(Ut*8)*cr((1-Ut)*8),X=vt?zn(L*15)*Tt:zn(U*2*ho)*it,at=zt?it*Rt/zt:0;A.visible=!vt,vt?(T.position.set(.014*X,.342-.044*ft+.012*Tt*ws(L*30)+.003*zn(L*4),-.05*ft),T.rotation.set(-.13*ft-.08*Tt,.12*X,.058*X)):(T.position.set(.019*X+.022*at,.215-.034*ft-.018*it+.006*it*ws(U*4*ho)+.003*zn(L*4),-.035*ft-.015*it),T.rotation.set(-.36-.1*ft-.1*it,.09*X-.24*at,.078*X-.055*at),M.position.set(0,.123,-.067),M.rotation.set(.25-.14*ft+.038*zn(L*5),.12*zn(L*3.4)-.26*at,-.06*X+.04*zn(L*3)));let $=L%1.4,gt=$<.14||$>.24&&$<.35||_t>0;E.color.setHex(gt?16736272:7673607),R.visible=gt,C.scale.setScalar(gt?.021:.017),_t&&(T.position.y+=.016*_t,T.rotation.z+=.115*zn(L*13)*_t,M.rotation.y+=.27*ws(L*13)*_t),I.rotation.set(.86+.31*it+.12*zn(L*17),0,.15*zn(L*12));for(let At of S)At.position.x=.009*zn(L*3.4),At.position.y=-.005-.006*ft,At.scale.y=1-.92*Math.pow(Math.max(0,ws(L*2.6)),170);for(let{s:At,front:j,foot:st,knee:bt,upper:$t,lower:qt}of V){let Ot=(At*j>0?.5:0)+(j>0?.055:0),ee=Math.floor(U-Ot),nt=(U-Ot-ee)/.415,kt=ee<=0?0:ee>=z?1:cr((ee+Ot-.29)/z),Wt=ee<0?0:ee>=z-1?1:cr((ee+Ot+.71)/z),Qt=(kt+(Wt-kt)*cr(nt)-cr(Ut))*i.scale.x,Vt=ee>=0&&ee<z&&nt<1?.081*zn(ho*nt)**2:0,Nt=.264*At+Qt*Rt,le=.169*j+Qt*ie,ge=i.position,qe=Na(ge.x+Nt,ge.z+le)-ge.y;st.position.set(Nt/B,qe/B+Vt,le/B),st.rotation.x=j*(.052+Vt*3),Mt.set(.072*At,-.076,.05*j).applyQuaternion(T.quaternion).add(T.position),bt.position.lerpVectors(Mt,st.position,.53),bt.position.x+=.132*At,bt.position.z+=.085*j,bt.position.y+=.175+.42*Vt-.022*ft-.014*it,x($t,Mt,bt.position),Dt.copy(st.position),Dt.y+=.049,x(qt,bt.position,Dt)}if(vt)tt.position.set(.038+.087*(1-ft),.109+.286*(1-ft)+.008*X+.17*_t,-.364+.089*(1-ft)),tt.rotation.set(.96-1.04*ft+.59*_t,.41,0,"YXZ");else{let At=1-ft;tt.position.set(.038+.135*At,.109+(.201-.073*it)*At+.008*X+.117*_t,-.364+.048*At),tt.rotation.set((.77-.28*it)*At-.08+.54*_t,.41,0,"YXZ")}for(let{s:At,elbow:j,hand:st,upper:bt,fore:$t}of O){if(Mt.set(At*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),vt||Mt.multiplyScalar(B),At===1)st.position.set(.013,0,.215).applyQuaternion(tt.quaternion).add(tt.position),st.quaternion.copy(tt.quaternion),vt?j.position.set(.231,.239-.091*ft,-.039+.024*X):j.position.set(.215,.18-.039*ft-.045*it,-.051+.02*X);else if(vt)st.position.set(-.148,.058+.054*(1-ft)+.023*X,-.241+.048*X),st.rotation.set(-.24+.09*X,.4,.76),j.position.set(-.235,.216-.057*ft,-.071+.025*X);else{let Ot=-.226+.076*it,ee=i.position;st.position.set(-.12,.036+Na(ee.x+-.12,ee.z+Ot)-ee.y+.072*it,Ot),st.rotation.set(-.08,.28,.15+.27*it),j.position.set(-.192,.149-.044*ft,-.067+.018*X)}x(bt,Mt,j.position),x($t,j.position,st.position)}let yt=Math.max(0,ft*10-9);dt.intensity=.19*yt;for(let At=0;At<Q.length;At++){let j=Q[At],st=(L*7+.378*At)%1,bt=At*2.4;j.visible=yt>.005,j.visible&&(y.set(ws(bt),.5+zn(At*21)*.4,zn(bt)),j.position.copy(y).multiplyScalar(st*.19).add(Mt.set(.038,.018-.049*st*st,-.365)),j.quaternion.setFromUnitVectors(tg,y.normalize()),j.scale.set(.003,.028,.003).multiplyScalar(yt*(1-st)))}}return pt(0,0,!1,0),{group:i,update:pt}}var{sin:cp,cos:eg,PI:ng}=Math,Zu=12764614,S4=7767960,Yu=1053978,fp=2632238,T4=1394846,ig=i=>i>=24?4:i>=16?3:i>=8?2:i>0?1:0;function A4(){let i=new be({vertexColors:!0,metalness:.56,roughness:.33}),t=sn(),e=sn();t.box(fp,0,-.037,0,.294,.073,.216),t.box(Yu,0,-.084,0,.239,.052,.174),t.box(Yu,0,.003,0,.314,.015,.235);for(let o of[-1,1]){t.box(S4,o*.15,.014,0,.016,.014,.233),t.box(fp,0,.014,o*.111,.292,.014,.016),t.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let a=-1;a<=1;a++)t.box(Zu,o*.087,.018,a*.07,.025,.014,.01),t.box(3618102,o*.12,.014,a*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)t.box(5985360,0,.014,o*.021,.134,.01,.009);t.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),t.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let n=t.finish(i);e.put(new Gi(.304,.016,.225,1,.007),10794178,0,.031,0),e.box(Yu,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)e.box(4016470,0,.046,o*.032,.174,.006,.027,.33),e.box(Zu,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){e.box(T4,o*.114,.04,0,.031,.003,.208);for(let a of[-.084,.084]){let l=o*.127;e.bar(fp,.014,[l,.04,a],[l,.043,a],12),e.bar(Zu,.009,[l,.043,a],[l,.05,a],6),e.bar(Yu,.004,[l,.05,a],[l,.0505,a],6)}for(let a=-1;a<=1;a++)e.box(16687665,o*.114,.043,.018*a,.028,.002,.008,0,-.36*o)}let r=e.finish(i);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let a=r.clone();a.geometry=r.geometry.clone();let{position:l,color:c}=a.geometry.attributes;for(let u=0;u<l.count;u++){let f=l.getX(u),p=l.getZ(u),d=Bt((f-p*.63-.015)/.19,0,1),g=Bt((-.04-f-p*.37)/.12,0,1),v=1-o*(.22+.47*d+.2*g);l.setXYZ(u,f-o*.045*d,l.getY(u)+o*(.132*d-.016*g),p+.014*o*d),c.setXYZ(u,c.getX(u)*v,c.getY(u)*v*v,c.getZ(u)*v*v)}a.geometry.computeVertexNormals(),s.push(a)}return{skins:s,coreMesh:n}}var E4;function rg(i){let{skins:t,coreMesh:e}=E4??=A4(),n=[],r=new pn,s=new pn,o=new H,a=new H,l=new yn(.116,.006,.011),c=new Ws(.193,.199,40).rotateX(-ng/2),u=new yn(.026,.011,.187),f=new yn(.056,.023,.103),p=new be({color:Zu,metalness:.65,roughness:.31});for(let h=0;h<3;h++)for(let _ of[!1,!0]){let w=h-1,x=new Re,y=t[0].clone();x.name=(_?"Tail guard ":"Hood armor ")+h;let b=new Be({color:5701083}),A=new re(l,b);A.position.set(0,.025,.111);let T=_?null:new re(c,b);T&&(T.position.y=.088,x.add(T)),x.add(e.clone(),y,A);let M=[-1,1].map(I=>{let E=new re(u,p);return E.position.set(.11*I,.032,0),E.rotation.y=.22*I,x.add(E),E});i.add(x);let S=[];for(let I=0;I<4;I++){let E=I?new re(f,p):t[3].clone();E.visible=!1,E.scale.copy(x.scale),i.add(E),S.push({mesh:E,velocity:new H,origin:new H,born:-10})}n.push({i:h,rear:_,anchor:x,lid:y,led:A,halo:T,clamps:M,signal:b,debris:S,side:w||(_?1:-1),prior:null,change:-10,repair:!1})}function d(h,_,w,x){let{anchor:y,side:b,rear:A,debris:T}=h;for(let M=x?0:1;M<T.length;M++){let S=T[M];S.born=w,S.origin.copy(y.position).applyQuaternion(r).add(o),S.velocity.set(b*(A?1.74:3.14)*(1+.53*M),A?5.2+M*.84:8.5+M*.76,(A?5:3)+M*.7),S.velocity.applyQuaternion(r),S.velocity.x+=_.vx+cp(_.yaw)*_.v*.69,S.velocity.y+=_.vy,S.velocity.z-=eg(_.yaw)*_.v*.69}}function g(h,_){let w=h.clock;o.set(_.x,_.y,-_.s),r.setFromEuler(v.set(_.pitch,-_.yaw,_.roll,"YXZ")),s.copy(r).invert();for(let x of n){let{i:y,side:b,rear:A,anchor:T,lid:M,led:S,halo:I,signal:E,prior:C}=x,R=h.damage[y],P=ig(R);C!==null&&R!==C&&(x.change=w,x.repair=R<C,R>C&&ig(C)<P&&P>=2&&d(x,_,w,P===4)),x.prior=R;let F=w-x.change,V=Bt(1-F/.21,0,1),B=P===3;if(M.visible=P!==4,M.visible){M.geometry=t[P].geometry;let G=B?(.064+.044*Math.min(1,_.v/40))*cp(w*32+y):0;M.rotation.z=b*(G+P*.014+V*.081*eg(F*52)),M.rotation.x=B?-.101+G:0,M.position.y=(B?.025:P*.003)+V*.018,M.scale.x=b}let tt=Bt(1-(R-24)/(y===1?12:8),0,1);for(let G of x.clamps)G.visible=P===4&&tt>0,G.visible&&(G.scale.z=tt,G.position.z=.093*(1-tt),G.position.y=.032+V*.016);let k=h.active&&h.panel===y;I&&(I.visible=k,I.scale.setScalar(1+V*.075)),S.position.y=P===4?.025:.054,E.color.setHex(V>.4?x.repair?9109423:16775340:k?16755481:P>1?16728085:P?16757832:5629183),P>1&&!k&&E.color.multiplyScalar(.66+.34*cp(14*w));for(let G=0;G<x.debris.length;G++){let{mesh:q,origin:Z,velocity:ot,born:K}=x.debris[G],W=w-K;if(q.visible=W>=0&&W<1.72,!!q.visible){if(a.copy(Z).addScaledVector(ot,W),a.y-=7.2*W*W,a.y<Ct(a.x,-a.z)){q.visible=!1;continue}q.position.copy(a).sub(o).applyQuaternion(s),q.rotation.set(T.rotation.x+W*(10+3*G),b*W*5,W*b*(8+G))}}}}let v=new Un;function m(h=3,_=2){let{points:w,size:x,angle:y,tail:b}=Ar(h,_),[A,T,M,S,I,E,C]=b;for(let{i:R,rear:P,anchor:F,debris:V}of n){let B=R-1;P?(F.position.set(B*A,B?T:S,B?M:I),F.rotation.set(ng/2,B*.085,0,"YXZ"),F.scale.set(B?E:E*1.116,1.3,B?C:C*1.19)):(F.position.set(...w[R]),F.rotation.x=(B?-.088:-.173)-y,F.scale.setScalar(x));for(let tt of V)tt.mesh.scale.copy(F.scale)}for(let R of n){R.prior=null,R.change=-10;for(let P of R.debris)P.mesh.visible=!1,P.born=-10}}return{reset:m,update:g}}function C4(i,t=3,e=2){let n=i.children[0],r=n.getObjectByName("Hood cradle");if(!r)return;let s=n.getObjectByName(e===2?"Siege launcher":"Heavy receiver");if(!s)return;let o=s.parent,a=Ar(t,e).roof;return r.userData.pivotY??=o.position.y,r.position.set(0,a-r.userData.pivotY,.62),o.position.set(0,a,.62),s}function sg(i=qu){let t=new Re,e=i(),n=rg(t),r=new Re;t.name="Repair deck",r.add(e.group),t.add(r);let s=[[-.13,-.34],...qn.map(([d,g])=>[d-.038,g+.36])],o,a,l,c;function u(d,g=3,v=2){o=C4(d,g,v),a=Ar(g,v),l=g===3&&v===2,c=g===0,s[0][1]=l?-.34:g===3&&(v===0||v===3)?-.56:-.79,r.position.set(...a.offset),r.rotation.x=-a.angle,r.scale.setScalar(a.size),n.reset(g,v),d.children[0].add(t),t.visible=!1}function f(d,g,v=!0){if(o&&(o.visible=!0),t.visible=v&&!g.out&&!g.reboot,!t.visible||(e.group.visible=d.active&&!g.done,n.update(d,g),!e.group.visible))return;let{panel:m,elapsed:h,travel:_,hit:w,from:x}=d,[y,b]=s[x+1],[A,T]=s[m+1],M=A-y,S=T-b,I=_*_*(3-2*_),E=y+M*I,C=b+S*I;e.group.position.set(E,Na(E,C),C),e.update(h,w,!1,_<1?1:0,0,{progress:_,dx:M,dz:S})}function p(d,g,v,m){o&&(o.visible=!1);let h=Bt((1.32-v)/.9,0,1),_=1-Bt(m/.72,0,1),w=e.group.position.x*(.06+.94*h)+.1*(1-h);d.position.set(w,1.78+.04*_,-.25-(l?.18:.045)*_),r.localToWorld(d.position);let x=a.angle+(c?.074:0);g.set(w,1.78+.04*_-2.74+.64*_+a.angle*3.4,-10.25-(l?.18:.045)*_),r.localToWorld(g),c&&(t.worldToLocal(d.position),d.position.z=-.68,t.localToWorld(d.position)),d.fov=69+20*h+5*_+x*24}return{attach:u,detach(){o&&(o.visible=!0),o=null,t.removeFromParent()},update:f,view:p}}var{min:nc,max:R4,abs:up,sin:Ju,cos:I4,hypot:P4,random:mi}=Math;function D4(){let t=new Uint8Array(262144),e=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),p=l-u,d=c-f;p=p*p*(3-2*p),d=d*d*(3-2*d);let g=u&255,v=u+1&255,m=(f&255)*256,h=(f+1&255)*256;return(s[m+g]*(1-p)+s[m+v]*p)*(1-d)+(s[h+g]*(1-p)+s[h+v]*p)*d}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,p=0,d=.77,g=2*u+o(u*3,f*3)*.62,v=2*f+o(f*3,u*3)*.62;for(let _=0;_<6;_++){p+=d*(o(g+23,v+16)-.5),d*=.57;let w=g;g=g*1.61-v*1.23,v=w*1.23+v*1.61}let m=u*u+f*f,h=R4(0,1-m);e[l*256+c]=Bt((h+p*.92-.19)*h*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;t[f]=Bt(128+(e[u-1]-e[u+1])*860,0,255),t[f+1]=Bt(128+(e[u-256]-e[u+256])*860,0,255),t[f+2]=r()*255,t[f+3]=e[u]*255}let a=new nn(t,256,256);return a.magFilter=Ne,a.minFilter=rn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function og(i,t,e){let n=e?9e3:1900,r=e?new pe:new ln,s=e?ve:ze,o=new s(new Float32Array(n*4),4).setUsage(ye),a=new s(new Float32Array(n*4),4).setUsage(ye),l=new s(new Float32Array(n*4),4).setUsage(ye);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),e?(r.setAttribute("position",new ve(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new fe([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new xe({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`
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
   }`}),u=e?new Nr(r,c):new re(r,c);u.frustumCulled=!1,u.renderOrder=e?5:4,i.add(u);let f=0,p=0;return{add(d,g,v,m,h,_,w,x,y,b,A){let T=f++%n;o.setXYZW(T,d,g,-v,t.clock.value-A),a.setXYZW(T,m,h,_,w),l.setXYZW(T,e?mi()**.68:mi(),x,y,b),p++},update(){if(!p)return;let d=nc(n,f);e?r.setDrawRange(0,d):r.instanceCount=d;for(let g of[o,a,l])g.needsUpdate=!0;p=0},clear(){f=p=0,e?r.setDrawRange(0,0):r.instanceCount=0}}}function L4(i,t){let n=new pe,r=new Uint16Array(2200*6),s=new ve(new Float32Array(2200*12),3).setUsage(ye),o=new ve(new Float32Array(2200*16),4).setUsage(ye);for(let p=0;p<2200;p++){let d=p*4;r.set([d,d+1,d+2,d+2,d+1,d+3],p*6)}n.setIndex(new ve(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new xe({transparent:!0,uniforms:t,depthWrite:!1,side:we,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new re(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(p,d,g,v){let m=d.x+g*.302*d.cy,h=d.s-g*.302*d.sy;s.setXYZ(p,m,Ct(m,h)+.023,-h),o.setXYZW(p,g,d.travel,t.clock.value,v)}return{add(p,d,g){let v=c++%2200*4;f(v,p,-1,g),f(v+1,p,1,g),f(v+2,d,-1,g),f(v+3,d,1,g),u=!0},update(){u&&(n.setDrawRange(0,nc(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function ag(i){let t={cloud:{value:D4()},clock:{value:0},px:{value:720},pace:{value:new H},sun:{value:new H(42,29,-33).normalize()}},e=og(i,t,!1),n=og(i,t,!0),r=L4(i,t),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,t.clock.value=0,e.clear(),n.clear(),r.clear()}function u(f,p,d,g,v=f.i===0){if(p<=0)return;let m=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let h=Ju(f.yaw),_=I4(f.yaw),w=f.model===1||f.model===3?1.37:1.327;v&&t.pace.value.set(f.vx,f.vy,-f.v*_);let x=Bt((up(f.x-de(f.s))-tn(f.s)+2)/4,0,1),y=Bt((f.vx-f.v*h)/6,-1,1),b=Bt(up(y)+up(f.steer)*.42,0,1.35),T=Bt(f.v/46,0,1.19)*(.86+x*.64+f.boost*.33+b*.44)*(1-Ui(f.s)*.66);for(let M=0;M<4;M++){let S=g?.[M],I=f.i*4+M,E=S?.d??(M<2?-1:1),C=S?.z??(M%2?w:-w),R=C>0,P=S?.contact,F=P?.x??f.x+E*.93*_-C*h,V=P?.s??f.s-C*_-E*.93*h,B=P?.y??Ct(F,V),tt=P?.load??1;if((P?P.gap>.052||tt<=0:f.y-C*Ju(f.pitch)+E*.93*Ju(f.roll)-B>.237)||f.v<1.6&&!m){s[I]=null;continue}let G=s[I],q=G?P4(V-G.s,F-G.x):0;(q>9||G&&V<G.s)&&(G=null);let Z=G?G.travel+q:0,ot=(m||!G&&(f.land>.135||tt>1.48))&&t.clock.value-(a[I]??-1)>.16;ot&&(a[I]=t.clock.value);let K=s[I]={x:F,s:V,sy:h,cy:_,travel:Z,y:B},W=Bt(.42+.58*tt+.21*E*y,.33,1.38);G&&q>.002&&r.add(G,K,(R?.84:.34)*(.78+x*.29+b*.21)*W);let O=(G?q:nc(f.v*p,.6))*W,Q=nc(1.65,(R?1:.56)*T*W),dt=Math.floor(mi()+O*(v?7.6:d?2.9:1.17)*(R?1:.42)+(ot?v?18:d?9:4:0)),Mt=d?Math.floor(mi()+O*(v?68:7)*(R?1:.24)*(1+b*.33)+(ot?v?138:39:0)):0;for(let Dt=0;Dt<dt+Mt;Dt++){let pt=Dt>=dt,L=pt||mi()<(v?.71:R?.52:.37),ft=G&&!ot?mi():0,vt=(mi()-.5)*.36,Tt=F+(G?(G.x-F)*ft:0)+vt*_,_t=V+(G?(G.s-V)*ft:0)-vt*h,Ft=B+(G?(G.y-B)*ft:0),Ut=mi(),Rt=(ot?1.85:.5+Q)*(.32+.68*Ut),ie=L?(.17+.38*Ut)*f.v:0,zt=(E*(R?3.2:3.85)+(mi()-.5)*4.2+y*2.9)*Rt,z=(R?mi()*6:mi()*4-6)*Rt-ie,U=zt*_-z*h,it=zt*h+z*_,X=(pt?5.14:L?4.2:3.25)*Rt+ie*Ju(f.pitch),at=pt?.23+.39*Ut:L?.29+.31*Ut:1.28+mi()*.84,$=pt?.007+.025*mi()**3:(L?.62:1.27)*(.64+mi()*.66)*(ot?1.38:1),gt=pt?.91:(L?.81:v?.263:.323)*nc(1.2,Q+.14)*(d?1:1.18);(pt?n:e).add(Tt,Ft+.095,_t,U,X,it,at,$,gt,+L,(ot?0:ft-1)*p)}}}return{cloud:t.cloud.value,emit:u,clear:c,update(f,p){l||(l=i.children.find(d=>d.isDirectionalLight)),l&&t.sun.value.subVectors(l.position,l.target.position).normalize(),t.clock.value+=f,t.px.value=p,e.update(),n.update(),r.update()}}}var{PI:hp,sin:Ss,cos:ic,abs:Ba,random:U4,max:Qr,min:rc}=Math,lg=H;function F4(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Fn(e);return n.colorSpace=Ze,n}function N4(i){let t={value:0},e=new qs().load("sky.webp",s=>{t.value=1;let o=document.createElement("canvas");o.width=1024,o.height=512;let a=o.getContext("2d");a.drawImage(s.image,0,0,1024,301);let l=a.createRadialGradient(660,176,1,660,176,58);l.addColorStop(0,"#fffdea"),l.addColorStop(.17,"#fff4d6cd"),l.addColorStop(1,"#fff4d600"),a.fillStyle=l,a.fillRect(600,116,120,120);let c=a.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),a.fillStyle=c,a.fillRect(0,252,1024,260);let u=new Fn(o);u.mapping=ta,u.colorSpace=Ze,i.environmentIntensity=.24,i.environment=u});e.colorSpace=Ze,e.wrapS=dr;let n=new xe({side:Cn,depthWrite:!1,uniforms:{loaded:t,photo:{value:e},beach:{value:0}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;uniform float beach,loaded;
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
 }`}),r=new re(new An(1120,44,28),n);return r.renderOrder=-10,r.frustumCulled=!1,i.add(r),r}function B4(i){let t=new Hs(1,1,xr),e=new Ni(1,1,{depthTexture:t,samples:0,colorSpace:Ze}),n=new Yo,r=new Zs(-1,1,1,-1,0,1),s={bank:{value:new ke},sandField:{value:B1()},fastLens:{value:!1},frame:{value:e.texture},depthMap:{value:t},px:{value:new Kt},focal:{value:0},motion:{value:0},seed:{value:0}},o=new xe({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
 uniform vec2 px;
 uniform float focal;
 uniform bool fastLens;
 ${z1}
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
  if(bank.w>0.)c=sandstorm(c,z);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy+seed,vec2(.06711,.005837))));
  gl_FragColor.rgb+=(noise-.5)*.008;
 }`});n.add(new re(new De(2,2),o));let a=N1(n,t),l=U1(n,t,s.sandField.value);return(c,u,f,p,d,g,v,m,h,_)=>{s.fastLens.value=v;let w=s.bank.value;d?w.set(d.age,d.direction*u.aspect,g,d.strength):w.w=0;let{width:x,height:y}=i.domElement,b=v||x*y>36e5?0:rc(2,i.capabilities?.maxSamples||0);e.samples!==b&&(e.dispose(),e.samples=b),e.setSize(x,y),s.px.value.set(1/x,1/y),s.focal.value=.5*y*u.projectionMatrix.elements[5],s.motion.value=f,s.seed.value=p%13,i.setRenderTarget(e),i.render(c,u),l(u,d,m,_,x,y),a(u,d,m,h,_,x,y),i.setRenderTarget(null),i.render(n,r)}}function cg(i,t,e=null){let n=new Yo,r=new kn(63,1,.14,1500),s=N4(n),o=tm(n),a=Jm(n),l=ag(n),c=Ym(n),u=e?null:V1(n,l.cloud),f=em(n),p=rm(n),d=sm(n),g=am(n),v=X1(n);n.fog=new ml(16766629,.00345);let m=new Sl(16771271,3.2);n.add(m,m.target,new wl(15201279,14788728,1.25)),t.shadowMap.enabled=!0,t.shadowMap.type=Tl,m.castShadow=!0,m.shadow.mapSize.set(2048,2048),Object.assign(m.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),m.shadow.normalBias=.014,m.shadow.bias=-11e-5,i.replaceChildren(t.domElement);let h=F4(64,G=>{let q=G.createRadialGradient(32,32,1,32,32,32);q.addColorStop(0,"#fff"),q.addColorStop(.55,"#ffffffb0"),q.addColorStop(1,"#ffffff00"),G.fillStyle=q,G.fillRect(0,0,64,64)}),_=new _n(new De(1,1).rotateX(-hp/2),new Be({map:h,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),w=new Ve;_.frustumCulled=!1,_.instanceMatrix.setUsage(ye),_.renderOrder=-1,n.add(_);let x=B4(t),y=qm(n),b=[],A=0,T=0,M=0,S=1,I=Ru(),E=!!globalThis.matchMedia?.("(pointer: coarse)").matches,C=E?1024:2048;m.shadow.mapSize.setScalar(C);let R=[],P=!1,F;function V(G,q=0,Z=!1){S=1,I.reset(),Z!==P&&(P=Z,m.shadow.mapSize.setScalar(rc(t.capabilities.maxTextureSize,Z?4096:C)),m.shadow.map?.dispose(),m.shadow.map=null);for(let ot of R)ot.bay.detach(),ot.steam.detach();for(let ot of b)n.remove(ot.group,ot.shade),ot.shade.geometry.dispose(),ot.shade.material.dispose(),ot.dispose?.();if(y.reset(),l.clear(),M=T=A=0,b=G.list.map(ot=>{let K=Nm(ot.model,ot.i===q,ot.i===q?ot.shockColor:null,G.series||0,!!e&&ot.i===q);return K.shade=new re(new De(3.8,5.85,5,8).rotateX(-hp/2),new Be({color:4661526,map:h,depthWrite:!1,transparent:!0})),n.add(K.group,K.shade),K}),G.service){let ot=1;for(let K of G.list){if(!(G.services?.[K.i]??(K.i===q?G.service:null)))continue;let O=b[K.i],Q=K.i===q?0:ot++,dt=R[Q]??={bay:sg(Q?Qm:void 0),steam:$m()};dt.bay.attach(O.group,G.series,K.model),dt.steam.attach(O.group,G.series,K.model),O.crew=dt}F=R[0].bay}}let B=new lg,tt=new lg;function k(G,q,Z,ot,K=null){let W=innerWidth,O=innerHeight,Q=rc(3840/W,2160/O,(t.capabilities.maxTextureSize||4096)/Qr(W,O)),dt=P||K?.capture?Q:rc(Qr(1,devicePixelRatio),Q,E?Math.sqrt(13e5/(W*O)):1/0)*S;(t.domElement.width!==Math.floor(W*dt)||t.domElement.height!==Math.floor(O*dt))&&t.setDrawingBufferSize(W,O,dt);let Mt=!!G.beach;s.material.uniforms.beach.value=+Mt,n.fog.color.setHex(Mt?13952747:16766629),o(q.s,q.x,Mt,G.t),e||(u(q.s,G.t,Mt),a(G,q,Z),f(q.s,Mt,G),p(G,q,Z)),c(G,q,Z);let Dt=q.y,pt=q.s,L=q.x;m.position.set(L+42,Dt+29,-pt-33),m.target.position.set(L,Dt,-pt),y.step(G,q,b,Z),_.count=0;for(let zt of G.list){let z=b[zt.i];if(z.group.visible=z.shade.visible=!zt.out&&Ba(zt.s-pt)<290&&Ba(zt.x-L)<290&&(!zt.done||zt===q),zt.reboot||zt.out){z.group.visible=z.shade.visible=!1,y.tumble(zt,z,Z);continue}if(!z.group.visible)continue;if(z.update(zt,Z,G.t),z.crew){let $=G.services?.[zt.i]??G.service,gt=zt===q||(zt.x-L)**2+(zt.s-pt)**2<1764;z.crew.bay.update($,zt,gt),z.crew.steam.update($,zt,zt===q&&!K&&ot===0&&$.active)}let U=Ct(zt.x,zt.s),it=z.shade.geometry.attributes.position,X=Ss(zt.yaw),at=ic(zt.yaw);for(let $=0;$<it.count;$++){let gt=it.getX($),yt=it.getZ($);it.setY($,Ct(zt.x+gt*at-yt*X,zt.s-gt*X-yt*at)-U)}if(it.needsUpdate=!0,z.shade.position.set(zt.x,U+.048,-zt.s),z.shade.rotation.y=-zt.yaw,z.shade.material.opacity=.73/(1+Qr(0,zt.y-U)*2.5),Ba(zt.s-pt)<50)for(let $ of z.tires){let gt=$.contact;if(!gt||gt.gap>.22)continue;let yt=Math.sqrt(1-gt.gap/.22)*(.86+.14*rc(gt.load,1.6));w.position.set(gt.x,gt.y+.035,-gt.s);let At=Math.atan2(Ct(gt.x,gt.s+.38)-Ct(gt.x,gt.s-.38),.76),j=Math.atan2(Ct(gt.x+.27,gt.s)-Ct(gt.x-.27,gt.s),.54);w.rotation.set(At,-zt.yaw-($.z<0?zt.steer*.37:0),j,"XZY"),w.scale.set(.69*yt,1,.91*yt),w.updateMatrix(),_.setMatrixAt(_.count++,w.matrix)}Ba(zt.s-pt)<130&&Ba(zt.x-L)<130&&(!Mt||zt.x-de(zt.s)<xi(zt.s,G.t))&&l.emit(zt,Z,Ba(zt.s-pt)<24,z.tires,zt===q)}let ft=Mt?fa(G,q,b):[];d(q.s,G.t,Mt,ft),v(ft,G.t),g(G,q,Z,Mt,ft),_.instanceMatrix.needsUpdate=!0,l.update(Z,O*dt*.89);let vt=1-Math.exp(-Z*7);M+=(q.yaw*.78+Math.atan2(q.vx,Math.max(q.v,4))*.13-M)*(1-Math.exp(-Z*11));let Tt=Bt((q.v-10)/55,0,1);A+=(q.boost-A)*vt;let _t=ot===1?13.1:ot===4?7.35+.49*Tt+.4*A:10.36+.48*Tt+.29*A,Ft=ot===1?6.07:ot===4?2.83+.25*Tt:3.98+.32*Tt,Ut=.091*y.shake+.049*q.hit+.034*q.land;if(K){let zt=K.angle-q.yaw,z=K.dist*Math.cos(K.elev),U=L+z*Ss(zt),it=pt-z*ic(zt);r.position.set(U,Qr(Dt+1.05+K.dist*Ss(K.elev),Ct(U,it)+.22),-it),K.crew&&G.services[q.i].active?B.set(L+Math.sin(q.yaw)*1.24,Dt+1.27,-pt-Math.cos(q.yaw)*1.24):B.set(L,Dt+1.03,-pt)}else if(ot===2)r.position.set(L+8.93,Dt+1.33,-pt+3.2+2.8*Ss(G.t*1.12)),r.position.y=Qr(r.position.y,Ct(r.position.x,-r.position.z)+.32),B.set(L,Dt+1.03,-pt+.55);else if(ot===3){let zt=Bt(G.t/5.8,0,1),z=12+Ss(hp*zt)*4;r.position.set(L-z,Qr(Ct(L-z,pt+18-35*zt)+1.5,Dt+1.45),-pt-18+35*zt),B.set(L,Dt+1.02,-pt-.47)}else{let zt=L-_t*Ss(M),z=pt-_t*ic(M),U=Qr(Dt+Ft+.16*A,Ct(zt,z)+1.34);for(let X=2;X<6;X++){let at=X/6,$=Ct(L+at*(zt-L),pt+at*(z-pt));U=Qr(U,Dt+1+($+.48-Dt-1)/at)}r.position.set(zt,U,-z);let it=Ct(L+Ss(M)*14,pt+14*ic(M))-Ct(L,pt);T+=(Bt(it*.52,-1.12,1.07)-T)*vt,B.set(L+Ss(M)*11,Dt+1.28+T-Qr(0,U-Dt-Ft-.16*A)*11/_t,-pt-11*ic(M))}K||y.follow(q,r,B),K||(r.position.y+=Ut*(U4()-.5)*4),r.fov=K?34:ot===3?23:ot===2?40:(ot===1?64:ot===4?54:58)+Tt*8.5+A*5.5,!K&&ot===0&&G.service?.active&&!q.out&&!q.done&&!q.reboot&&F.view(r,B,W/O,G.service.elapsed),e&&(r.aspect=W/O,e.view(r,B,b[0].group,Z)),r.aspect=W/O,r.updateProjectionMatrix(),r.lookAt(B),!K&&!e&&r.rotateZ(-q.steer*.022),s.position.copy(r.position),y.update(Z,r);let Rt=!e&&bu(G),ie=!K&&!P&&(E||S<=.72);if(Rt||!ie){let zt=Math.hypot(r.position.x-L,r.position.y-Dt-.96,r.position.z+pt);x(n,r,K||ot===2||ot===3?0:Tt*Tt*.009+A*.024,G.t,Rt,zt,ie,G,q,b)}else t.render(n,r);!P&&!K&&(S=I.sample(Z))}return{quality:!0,canvas:t.domElement,reset:V,replay(){M=T=A=0,y.reset(),l.clear()},draw:k,project(G){return tt.set(G.x,G.y+3,-G.s).project(r),tt.z<1&&tt.z>0?[(tt.x+1)*innerWidth/2,(1-tt.y)*innerHeight/2]:null}}}function fg(i,t){let e=document.createElement("div"),n=document.createElement("div");e.id="deck",n.id="hands",i.append(e,n);let r=qn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",e.append(a),a});return()=>{let s=t.pilot&&t.mode==="eyes";if(e.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(t.yaw),u=Math.cos(t.yaw),f=Math.cos(t.pitch),p=Math.sin(t.pitch);function d(_,w){_-=t.x,w-=t.z;let x=u*_+c*w,y=c*_-u*w+.065,b=.51+t.bob,A=y*f+b*p;return[o*.5*A+l*x,a*.5*A+l*(b*f-y*p),0,A]}let g=d(-1.215,-2.16),v=(_,w)=>d(_-1.215,w-2.16).map((x,y)=>x-g[y]),m=[...v(.0025,0),...v(0,.0025),0,0,1,0,...g];e.style.transform="matrix3d("+m.join(",")+")",t.marks=qn.map(([_,w],x)=>{r[x].className=t.fix[x]===3?"fixed":x===t.target?"hot":"";let[y,b,,A]=d(_,w);return[100*y/A/o,100*b/A/a,A<.01?2:.5]});let h=Math.round(t.hit*11);return n.style.backgroundPosition=h%3*50+"% "+Math.floor(h/3)*100/3+"%",n.style.transform="translateY("+((.724-t.pitch)*l+t.bob*a)+"px)",!0}}function ug(i,t){let e;function n(){e=document.createElement("canvas"),e.width=192,e.height=96;let r=e.getContext("2d");for(let s=0;s<192;s++){let o=s/192,a=5+43*o,l=r.createLinearGradient(0,48-a,0,48+a);for(let c=-5;c<=5;c++){let u=Math.exp(-c*c*.16)*(1-o*o)*(.96-.35*o);l.addColorStop(.5+c*.1,"rgba(255,248,214,"+u+")")}r.fillStyle=l,r.fillRect(s,0,1,96)}}return(r,s,o,a)=>{if(!o||r.out||r.reboot||r.done)return;e||n();let[l,c,u]=Rd(s,r.model),f=Math.sin(r.yaw),p=Math.cos(r.yaw);i.save(),i.globalCompositeOperation="screen";for(let d of[-1,1]){let g=r.pitch-.077+d*.116*r.roll,v={x:r.x-u*f+d*l*p,y:r.y+c-u*r.pitch+d*l*r.roll,z:-r.s+u*p+d*l*f},m={x:f+d*.164*p,y:g,z:-p+d*.164*f},h=Id(v,m),_=t(v.x,v.y,-v.z),w=t(v.x+h*m.x,v.y+g*h,-v.z-h*m.z);if(!_||!w)continue;let x=w[0]-_[0],y=w[1]-_[1],b=Math.max(5,(.24+h*.215)*w[2]);i.save(),i.globalAlpha=Math.sqrt(o.strength)*(a?.63:.84),i.translate(_[0],_[1]),i.rotate(Math.atan2(y,x)),i.drawImage(e,0,-b,Math.hypot(x,y),2*b),i.restore()}i.restore()}}function hg(i){let t,e,n,r,a=l=>(l=Math.max(0,Math.min(1,l)),l*l*(3-2*l));return(l,c,u)=>{if(t||(t=document.createElement("canvas"),t.width=192,t.height=108,e=t.getContext("2d"),n=e.createImageData(192,108)),r===l){i.drawImage(t,0,0,c,u);return}r=l;let{age:f,direction:p,strength:d}=l,g=Mu(),v=n.data,m=Math.min(1,3.3*d),h=(_,w)=>g[((w&255)<<8)+(_&255)]/255;for(let _=0,w=0;_<108;_++){let x=_/108;for(let y=0;y<192;y++,w+=4){let b=(y/192-.5)*p,A=h(256*b-f*42,2*_-f*12),T=h(202*b-f*93,4*_+A*54+f*17),M=A*.63+T*.37,S=.38+M*.68-x*.43,I=f-1.09-1.7*b-Math.abs(x-.47)*.66+(M-.5)*1.1;v[w]=149+98*S,v[w+1]=87+116*S,v[w+2]=43+102*S,v[w+3]=(213+40*M)*m*a((I+.69)/1.3)*a((7.12-I)/1.55)}}e.putImageData(n,0,0),i.drawImage(t,0,0,c,u)}}function dg(i,t){return e=>{let n=t(e.x,e.y,e.s);if(!n)return;let[r,s,o]=n;if(o>250||r<-o*6||r>i.canvas.width+6*o)return;let{kind:a,spin:l,w:c,h:u,base:f}=e;if(i.save(),i.globalAlpha*=e.alpha,i.translate(r,s),a==="dust"){i.scale(c*o,u*o);let p=i.createRadialGradient(0,0,.015,0,0,.5);p.addColorStop(0,"#ffe3bc"),p.addColorStop(.42,"#eeb268aa"),p.addColorStop(1,"#d88d3e00"),i.fillStyle=p,i.fillRect(-.5,-.5,1,1),i.translate(.13*Math.cos(f),.17*Math.sin(f)),i.scale(.7,.87),i.fillRect(-.5,-.5,1,1)}else if(a!=="tape"&&(i.fillStyle="#34190f55",i.beginPath(),i.ellipse(0,(e.y-f)*o,c*o,.25*c*o,0,0,Math.PI*2),i.fill()),i.rotate(a==="tape"?.45*Math.sin(l):l),a==="brush"){let p=c*o;i.lineWidth=Math.min(1.9,.68+p*.018);for(let d=0;d<2;d++){i.strokeStyle=d?"#916036":"#4c2915",i.beginPath();for(let g=d;g<34;g+=2){let v=g*1.85,m=p*Math.cos(v),h=p*Math.sin(v);i.moveTo(.17*m,.17*h),i.lineTo(.64*m-.21*h,.64*h+.21*m),i.lineTo(m,h),i.lineTo(.83*m-.28*h,.83*h+.28*m)}i.stroke()}}else i.fillStyle=a==="can"?"#605249":"#d66819",i.fillRect(-c*o*.5,-u*o*.5,c*o,u*o),a==="can"&&(i.fillStyle="#d5ac77",i.fillRect(-c*o*.5,-u*o*.5,c*o,u*o*.21));i.restore()}}var{sin:Ei,cos:dp,min:za,max:sc,floor:oc}=Math;function Qn(i){let t=Ei(i*39.719)*24318.57;return t-oc(t)}var pp=(i,t,e)=>i+(t-i)*e;function pg(i){let t,e,n,r,s,o=null,a=[],l=[];function c(v,m,h,_,w){t=h,e=_,n=w,r=v.t,s=m,o=null,a=fa(v,m).filter(x=>x.local||x.s>=m.s-1&&x.s<=m.s+47),l=a.filter(x=>x.front);for(let x of l)x.row=v.list[x.i].s;l.sort((x,y)=>x.row-y.row)}function u(v){let m=xi(v,r);return t(de(v)+m,yo(v,r),v)}function f(v,m){for(p(v,m);l.length&&l[l.length-1].row>=v;)d(l.pop())}function p(v,m){let h=o?.s===m?o.point:u(m),_=u(v);if(o={point:_,s:v},!_||!h)return;let[w,x,y]=_,[b,A,T]=h;if(za(w,b)>e+2*y||za(x,A)>n+3||sc(x,A)<-3)return;let M=v-s.s,S=(y+T)*.5,I=(w+b)*.5,E="#176687";if(M>162)E="#6ba1b1";else if(x-A>6&&y>T&&i.createConicGradient&&I+45*S>0){let G=w-y*(w-b)/(y-T),q=x-y*(x-A)/(y-T),Z=i.createConicGradient(0,G,q),ot=(K,W)=>Z.addColorStop(Math.atan2(x-q,w+K*y-G)/(2*Math.PI),W);ot(45,"#155e82"),ot(22,"#157d9e"),ot(13,"#1b9ba9"),ot(8,"#20acae"),ot(4,"#64bdb7"),ot(2,"#7ec4bb"),ot(0,"#c4cab1"),E=Z}else if(I+45*S>0){let G=i.createLinearGradient(I,0,I+45*S,0);G.addColorStop(0,"#c4cab1"),G.addColorStop(.046,"#7ec4bb"),G.addColorStop(.18,"#20acae"),G.addColorStop(.49,"#157d9e"),G.addColorStop(1,"#155e82"),E=G}i.beginPath(),i.moveTo(w,x+1.2),i.lineTo(b,A-1.2),i.lineTo(e+1,A-1.2),i.lineTo(e+1,x+1.2),i.fillStyle=E,i.fill(),M>32&&M<=162&&(i.fillStyle="rgba(138,185,192,"+(M-32)/130*.74+")",i.fill());let C=za(.42,sc(0,x-A)*.3),R=C/sc(.001,x-A),P=x+C,F=A-C;function V(G,q,Z,ot,K){let W=w+y*G,O=b+T*q;if(za(W,O)>e||sc(W+Z*y,O+ot*T)<0)return;let Q=W+(W-O)*R,dt=O-(W-O)*R;i.beginPath(),i.moveTo(Q,P),i.lineTo(dt,F),i.lineTo(dt+ot*T+.5,F),i.lineTo(Q+Z*y+.5,P),i.fillStyle=K,i.fill()}let B=G=>.082*Ei(G*1.82+r*2.16)+.054*Ei(G*3.83-r*1.28),tt=B(v),k=B(m);if(V(tt,k,.64+.25*Ei(.9*v+r),.64+.25*Ei(.9*m+r),"#e9fff9a1"),V(tt-.07,k-.07,.13,.13,"#fcfffff2"),!(M>150)){for(let G=0;G<2;G++){let q=(r*.146+G*.5)%1,Z=(1-q)*22,ot=Q=>Z+.42*Ei(Q*.44+r+G)+.95*dp(Q*.19-r*.57+G)+.13*Ei(Q*1.37-r),K=ot(v),W=ot(m),O=za(1,q*6,(1-q)*8);V(K,W,1.04,1.04,"rgba(7,82,109,"+.46*O+")"),V(K-.36,W-.36,.82,.82,"rgba(197,247,238,"+.62*O+")"),V(K-.13,W-.13,.18+.22*Qn(v),.18+.22*Qn(m),"rgba(255,255,255,"+.87*O+")")}if(!(M>62)){i.beginPath();for(let G=0;G<(M<18?18:7);G++){let q=v*23+G,Z=Qn(q+7)*1.67,ot=Qn(q-5),K=pp(y,T,ot),W=pp(w,b,ot)+K*(G%3?Z:.46+Qn(q+2)*22);if(W<0||W>e)continue;let O=pp(x,A,ot)+Ei(q+3*r)*K*.035;i.rect(W,O,.8+K*(.04+Qn(q*.32)*.23),.55+K*.021)}i.fillStyle="#f8ffff9f",i.fill()}}}function d(v){let{x:m,y:h,s:_,side:w,power:x,dx:y,ds:b,local:A}=v,T=t(m,h,_);if(!T||T[0]<-4*T[2]||T[0]>e+4*T[2]||T[1]<0)return;let M=A?26:9,S=[],I=[],E=[],C=[];for(let P=0;P<=M;P++){let F=P/M,V=F*F,B=.51-(1.07+x*.76)*V,tt=w*(-.18+F*(1.16+1.41*x)),k=t(m+b*tt+y*B,h,_-y*tt+b*B);if(!k)return;let[G,q,Z]=k,ot=Math.pow(Ei(F*Math.PI),.74),K=Ei(21*F-r*11+v.k)*.029+Ei(53*F-16*r)*.018,W=x*Z*ot*(.82-.53*V+K),O=w*W*.35;I.push([G+O,q+W*.2]),E.push([G,q]),S.push([G+O,q-W]),C.push([G+O*.55,q-W*(.66+.12*dp(F*37-r*12))])}function R(P,F,V){i.beginPath(),i.moveTo(...P[0]);for(let B=1;B<=M;B++)i.lineTo(...P[B]);for(let B=M;B>=0;B--)i.lineTo(...F[B]);i.fillStyle=V,i.fill()}if(R(I,S,"#0c596b8c"),R(E,S,"#69cccda8"),R(C,S,"#edffffba"),!!A){i.beginPath();for(let P=1;P<M;P++){let[F,V]=S[P],B=T[2];for(let tt=0;tt<3;tt++){let k=Qn(tt*M+P),G=.5+B*.035*k,q=Ei(r*14+k*16)*.6,Z=F+w*B*q*.14,ot=V+B*x*(tt*.12-q*.24);i.moveTo(Z+G,ot),i.arc(Z,ot,G,0,2*Math.PI)}}i.fillStyle="#ffffff9f",i.fill()}}function g(v,m,h){if(!(!t||h<=0))for(let _ of a){let{x:w,y:x,s:y,dx:b,ds:A,power:T,side:M,front:S,local:I,speed:E}=_,C=T*(S?1:.76),R=I?S?62:40:13,P=za(S?3:4.2,.12*E),F=t(w,x,y);if(!(!F||F[0]<-5*F[2]||F[0]>e+5*F[2])){if(!S&&I)for(let V=0;V<3;V++){i.beginPath();for(let B=0;B<24;B++){let tt=y*.41+B*.38197,k=(tt-oc(tt)+V)*.333,G=B+oc(tt)-V+_.k*46,q=M*(.08+C*(k*(1.33+Qn(G))+.47*Qn(G+2))),Z=t(w+A*q-b*k*P,x+.05,y-b*q-A*k*P);if(!Z||Z[1]>n+18)continue;let ot=C*Z[2]*(.023+.055*Qn(G+3)),K=M*(.61+.28*Qn(G+11));i.moveTo(Z[0]+ot*2*dp(K),Z[1]+ot*2*Ei(K)),i.ellipse(Z[0],Z[1],ot*2,ot*.72,K,0,2*Math.PI)}i.fillStyle=["#e0fffec9","#cbf8f68f","#e7fffe4d"][V],i.fill()}for(let V=0;V<2;V++){i.beginPath();for(let B=V;B<R;B+=2){let tt=r*(2.6+Qn(B)*1.42)+B*.618+_.k*.31,k=tt-oc(tt),G=B*23+_.k*12+oc(tt)+_.i*41,q=M*(.12+C*(.34+2.4*Qn(G))*k),Z=(S?.41:.16)-P*k*(.51+.49*Qn(G+1)),ot=C*(S?.4:.12)+C*(.37+Qn(G+6))*k*(2.7-2.9*k),K=t(w+A*q+b*Z,x+ot,y-b*q+A*Z);if(!K)continue;let[W,O,Q]=K;if(W<0||W>e||O>n||O<0)continue;let dt=sc(.43,Q*(1-k)*C*(V?.031:.098)*(.48+.62*Qn(G+3)));i.moveTo(W+dt,O),i.arc(W,O,dt,0,Math.PI*2)}i.fillStyle=V?"#ffffffcf":"#e5fafd70",i.fill()}}}}return{prepare:c,band:f,spray:g}}var{abs:Ts,cos:ts,sin:Pe,min:Hn,max:vn,PI:fr,random:Yi,floor:Sn}=Math,se="#10171d",dn="#37404a",Ge="#a6b0ac",ti="#fff4d4",As="#ff4917",mg=Ls.map(i=>"#"+i.color.toString(16).padStart(6,"0")),ei=i=>{let t=Pe(i*834.127)*6173.54;return t-Sn(t)},gg=["07","21","46","13","88"];function xg(i,t=!0){let e=new Image,n=0,r=!1;e.onload=()=>{r=!0},e.src="rigs.webp";let s=N=>"#"+(N.shockColor??_o[uc[n][N.model]]).toString(16).padStart(6,"0");function o(N,lt){let Y=lt?1.06:1.23;l.drawImage(e,480*(n-1),280*(N.model+(lt?5:0)),480,280,-2.4*Y,-2.65*Y,4.8*Y,2.8*Y)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1}),c=dg(l,Q),u=hg(l),f=ug(l,Q),p=pg(l),d=new Image;d.src="road-art.png";let g=!1,v=0;i.replaceChildren(a);let m,h,_,w,x,y,b,A=0,T=!1,M,S,I,E=(N,lt,Y,mt,ut)=>{l.fillStyle=N,l.fillRect(lt,Y,mt,ut)};function C(N,...lt){l.beginPath(),l.moveTo(lt[0],lt[1]);for(let Y=2;Y<lt.length;Y+=2)l.lineTo(lt[Y],lt[Y+1]);l.closePath(),l.fillStyle=N,l.fill()}function R(N,lt,...Y){l.beginPath(),l.moveTo(Y[0],Y[1]);for(let mt=2;mt<Y.length;mt+=2)l.lineTo(Y[mt],Y[mt+1]);l.lineWidth=lt,l.strokeStyle=N,l.stroke()}function P(N,lt,Y,mt,ut=mt){l.fillStyle=N,l.beginPath(),l.ellipse(lt,Y,mt,ut,0,0,2*fr),l.fill()}function F(N,lt,Y,mt,ut){l.save(),l.translate(lt,Y),l.scale(mt/64,mt/64),l.fillStyle=ut,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(N,0,0),l.restore()}function V(N,lt,...Y){let mt=l.createLinearGradient(0,N,0,lt);return Y.forEach((ut,xt)=>mt.addColorStop(xt/(Y.length-1),ut)),mt}function B(){let N=document.createElement("canvas");N.width=N.height=96;let lt=N.getContext("2d");for(let Y=0;Y<44;Y++){let mt=27+Yi()*42,ut=27+Yi()*42,xt=6+Yi()*21,wt=lt.createRadialGradient(mt,ut,0,mt,ut,xt);wt.addColorStop(0,"#ffedc048"),wt.addColorStop(.6,"#ffcf8a20"),wt.addColorStop(1,"#ee994400"),lt.fillStyle=wt,lt.fillRect(mt-xt,ut-xt,xt*2,xt*2)}return N}let tt=B(),k=new Image;k.src="sky.webp";let G=new Image,q=Ru(),Z,ot,K=1;G.onload=()=>{let N=document.createElement("canvas");N.width=N.height=512;let lt=N.getContext("2d");lt.drawImage(G,0,0,512,512);let Y=lt.getImageData(0,0,512,512);for(let ut=0;ut<Y.data.length;ut+=4){let xt=127+(Y.data[ut+1]-174)*2;Y.data[ut]=Y.data[ut+1]=Y.data[ut+2]=xt}lt.putImageData(Y,0,0),Z=l.createPattern(N,"repeat");let mt=document.createElement("canvas");mt.width=mt.height=512;for(let ut=0;ut<Y.data.length;ut+=4){let xt=Y.data[ut]-127;Y.data[ut]=Y.data[ut+1]=Y.data[ut+2]=xt<0?0:255,Y.data[ut+3]=Math.min(120,Math.abs(xt)*1.45)}mt.getContext("2d").putImageData(Y,0,0),ot=l.createPattern(mt,"repeat")},G.src="sand.webp";function W(){E(V(-h*.1,b+h*.015,"#216da4","#6ab6d9","#cde8e7","#ffeac5"),0,0,m,h);let N=m*.73-_*A*.26,lt=b-.23*h,Y=l.createRadialGradient(N,lt,0,N,lt,h*.29);Y.addColorStop(0,"#ffffed"),Y.addColorStop(.13,"#fff5c882"),Y.addColorStop(1,"#ffeed000"),E(Y,0,0,m,h),P("#fffde7",N,lt,.034*h),E(V(b,b+.06*h,"#a1c9cf","#6ba1b1","#176687"),0,b,m,h);for(let mt=0;mt<3;mt++){let ut=m*(.61-mt*.072)-_*A*.57;l.beginPath(),l.moveTo(0,b);for(let xt=0;xt<ut+8;xt+=8){let wt=(xt-ut)/h,ht=wt*11+M.s*(8e-4+mt*5e-4)+mt*2.8,te=(.155-.03*mt+.046*Pe(ht)+.021*Pe(ht*2.75)+.008*ts(ht*8)+.004*Pe(ht*15))*Bt(-wt*1.8,0,1);l.lineTo(xt,b-h*te)}l.lineTo(ut,b+h*.025),l.lineTo(0,b+h*.036),l.fillStyle=["#9daeb4","#827f87","#926c5b"][mt],l.fill()}E(V(b-.1*h,b+.025*h,"#ffdfb500","#ffe5ba56"),0,b-.1*h,m,.125*h)}function O(){if(g&&!T)return W();if(E(V(-h*.07,b+h*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,m,h),k.naturalWidth){let N=vn(m*1.62,h*2.9),lt=N*k.naturalHeight/k.naturalWidth,Y=T?.1+.04*Pe(M.s*.007):Bt(.08+A*.32,-.46,.46);l.drawImage(k,(m-N)*(.5+Y),b-.844*lt,N,lt)}for(let N=0;N<3;N++){l.beginPath(),l.moveTo(0,h);for(let lt=0;lt<m+32;lt+=32){let Y=lt/h+A*.83+(T?M.s*.007:M.x*.003);l.lineTo(lt,b+h*(.024*N+.023+.023*Pe(Y*6+N*5)+.013*Pe(Y*17+1.3*N)))}l.lineTo(m,h),l.fillStyle=["#da985e","#c18149","#e6a35c"][N],l.fill()}E(V(b-.13*h,b+.1*h,"#ffcc8c00","#ffd19a38","#ffc67500"),0,b-.13*h,m,.23*h)}function Q(N,lt,Y){if(T)return[m*.51+(Y-M.s)*S,I+(M.y-lt)*S,S];let mt=Y-x;if(mt<=.28)return null;let ut=_/mt;return[m*.5+(N-w)*ut-_*A,b+(y-lt)*ut,ut]}function dt(N){return!M||N.s<M.s-2||N.s>M.s+240?null:Q(N.x,N.y+2.91,N.s)?.slice(0,2)||null}function Mt(N){let lt=de(N),Y=tn(N);for(let mt of g?[-1]:[-1,1]){let ut=lt+mt*Y,[xt,wt,ht]=Q(ut,Ct(ut,N),N);xt<-ht||xt>m+ht||(E(se,xt-.072*ht,wt-1.8*ht,.144*ht,1.8*ht),E(ti,xt-.085*ht,wt-1.56*ht,.17*ht,.38*ht),E(As,xt-.085*ht,wt-1.84*ht,.17*ht,.31*ht),N%48===0&&(E(se,xt-.04*ht,wt-4.9*ht,.08*ht,3.46*ht),C(As,xt,wt-4.9*ht,xt+mt*ht,wt-4.75*ht,xt+mt*ht,wt-2.5*ht,xt,wt-2.72*ht),C(ti,xt,wt-4.26*ht,xt+mt*ht,wt-4.11*ht,xt+mt*ht,wt-3.46*ht,xt,wt-3.61*ht)))}}function Dt(N){let lt=de(N),Y=tn(N)+1,[mt,ut,xt]=Q(lt,Ct(lt,N),N);l.save(),l.translate(mt,ut),l.scale(xt,xt),E(se,-Y-.48,-9.8,Y*2+.96,2.19),E(As,-Y-.48,-7.76,Y*2+.96,.18);for(let wt of[-1,1]){E(se,wt*Y-.48,-9.8,.96,11);for(let ht=0;ht<5;ht++)E(As,wt*Y-.48,-7+ht*1.54,.96,.66);for(let ht=0;ht<7;ht++)for(let te=0;te<4;te++)(ht+te)%2&&E(ti,wt*(Y-.5*ht)-.25,-9.8+te*.51,.51,.51)}F(N===46?"DUST  RIOT":N===On?"FINISH":N/1e3+" KM",0,-8.12,1.71,ti),l.restore()}let pt=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],L=!1;function ft(N){let lt=de(N),Y=tn(N),mt=[],ut=g?yo(N,v):-1/0,xt=ht=>Q(ht,vn(ut,Ct(ht,N)),N),wt=Ts(M.x-lt);for(let ht of pt){let te=Ts(ht)<=16?ht*Y/16:ht+Math.sign(ht)*(Y-16),Gt=lt+(Ts(ht)===450?Math.sign(ht)*vn(450,wt+460):te);mt.push(xt(Gt))}if(L){let ht=mt[22],te=mt[0],Gt=[];for(let St of[-1,1]){let Ht=[mt[11+St*5]];for(let Jt=14;Jt<=246;Jt+=8){let Et=lt+St*Jt;Ht.push(xt(Et))}Ht.push(St<0?te:ht),Gt.push(Ht)}mt.bands=Gt}return mt}function vt(N,lt,Y,mt,ut,xt){let[wt,ht,te]=N[Y],[Gt,St,Ht]=lt[Y];C(xt,wt+te*mt,ht,wt+te*(mt+ut),ht,Gt+Ht*(mt+ut),St+.65,Gt+Ht*mt,St+.65)}function Tt(N,lt,Y,mt){let ut=Ui(N),xt=de(N),wt=Ct(xt,N+1)-Ct(xt,N),ht=Bt((N-M.s)/270,0,.79);for(let Gt of lt.bands?[-1,0,1]:[-1]){let St=Gt<0?lt:lt.bands[Gt],Ht=Gt<0?Y:Y.bands[Gt];for(let Jt=Gt<0&&lt.bands?6:0;Jt<(Gt<0&&lt.bands?16:St.length-1);Jt++){let[Et,Pt]=St[Jt],[D,J]=St[Jt+1],[et,ct]=Ht[Jt],[rt,Lt]=Ht[Jt+1];if(vn(Et,D,et,rt)<0||Hn(Et,D,et,rt)>m||Hn(Pt,J,ct,Lt)>h)continue;let Xt=Gt<0&&Jt>=6&&Jt<16,Yt=D===Et?0:(J-Pt)/(D-Et),Zt=Bt(wt*-.54+Yt*.31+(Xt?-.135:.003)+.032*Pe(Jt*.83+N*.034)+.03*ei(N),-.3,.17),ne="rgb("+Sn(236+Zt*121+ut*3)+","+Sn(166+Zt*144+ut*51+ht*24)+","+Sn(93+Zt*106+ut*84+ht*40)+")";if(g){let ce=Bt((Jt-6)/5,0,1),ae=Zt*70+ht*15;ne="rgb("+Sn(242-57*ce+ae)+","+Sn(203-35*ce+ae)+","+Sn(148+3*ce+ae)+")"}C(ne,Et-.75,Pt-.35,D+.75,J-.35,rt+.75,Lt+1,et-.75,ct+1)}}if(Z&&N-M.s<28&&lt[11][1]<h&&Y[11][1]>0){let Gt=(lt[11][2]+Y[11][2])*.5,St=vn(.2,Y[11][1]-lt[11][1]);l.save(),l.beginPath();for(let[D,J]of lt)l.lineTo(D,J);for(let D=Y.length-1;D>=0;D--)l.lineTo(Y[D][0],Y[D][1]);l.clip(),K>.72&&(l.globalCompositeOperation="overlay"),l.globalAlpha=.52*(1-Bt((N-M.s)/28,0,1));let Ht=m*.5-_*A-w%7*Gt,Jt=Y[11][1]+N%7*St,Et=Gt*7/512,Pt=St*7/512;l.translate(Ht,Jt),l.scale(Et,Pt),E(K>.72?Z:ot,-Ht/Et,-Jt/Pt,m/Et,h/Pt),l.restore()}if(N-M.s<95){for(let Gt of[8,11,14])for(let St of[-1,1]){let Ht=1.02*St+Pe(N*.023+Gt*.61)*.54;vt(lt,Y,Gt,Ht,.42,"#64371f37"),vt(lt,Y,Gt,Ht+.42,.081,"#ffe4a33f")}for(let Gt=0;Gt<(N-M.s<25?18:2);Gt++){let St=7+Sn(ei(N*3+Gt)*9),[Ht,Jt,Et]=lt[St],Pt=ei(N+11*Gt)*3-.6;E(Gt%2?"#793c2833":"#ffe1a659",Ht+Pt*Et,Jt,.11*Et+.1,.022*Et+.35)}}g&&p.band(N,mt);let te=Bt((280-N+M.s)/92,0,1);if(l.globalAlpha=te,N%5===0){let Gt=!g&&ei(N+3)>.5?1:-1,St=xt+Gt*(tn(N)+1+ei(N+2)*18),[Ht,Jt,Et]=Q(St,Ct(St,N),N),Pt=Et*(.22+ei(N)*1.25);Ht>-Pt&&Ht<m+Pt&&(P("#9f542a8c",Ht-Pt*.5,Jt,Pt*1.29,Pt*.18),C("#794736",Ht-Pt,Jt,Ht-.5*Pt,Jt-Pt*.71,Ht+Pt*.4,Jt-Pt*.82,Ht+Pt,Jt-.11*Pt,Ht+.47*Pt,Jt+Pt*.09),C("#c77d4f",Ht-.5*Pt,Jt-Pt*.71,Ht+.41*Pt,Jt-Pt*.83,Ht+Pt,Jt-.1*Pt,Ht-.03*Pt,Jt-.29*Pt))}N%16===0&&Mt(N),(N===46||N>0&&N<=On&&N%1e3===0)&&Dt(N),l.globalAlpha=1}let _t=[],Ft=[],Ut=0;function Rt(N){for(let lt of N.list){let Y=_t[lt.i]??={};lt.round>0&&Y.round!==lt.round&&(Y.fired=N.t),Y.round=lt.round,Y.age=lt.round&&!lt.reboot&&!lt.out?vn(0,N.t-Y.fired):1/0}}function ie(N,lt,Y,mt){if(!t||lt<8)return;let ut=Tr(N.model),xt=ut==="rocket",wt=ut==="twin",ht=_t[N.i].age,te=ka(N),Gt=N.ammo?te===3?"#ffe955":te===2?"#ff9222":"#a2edff":As,St=!xt&&ht<.068?Q(N.x+N.dx,N.y+1.91+N.dy,N.s+N.beam):null;for(let Ht of wt&&!T?[-1,1]:[0]){let Jt=!Ht||Ht===(N.round%2?1:-1),Et=Jt?vn(0,1-ht/.103):0,Pt=T?1.04:Y*.76+Ht*.99,D=T?[-1.68,-1.56,-1.47,-1.48][n]:mt+(wt?.1:0);if(l.save(),l.translate(Pt,D),T){if(R(se,.09,-.19,.32,.03,-.06,.49,.22),R(Ge,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Et*.12,0),xt){E(se,-.21,-.227,1.4,.455),E(V(-.21,.2,Ge,dn,se),-.18,-.21,1.42,.42);for(let J of[-.19,.16,.83,1.16])E(se,J,-.25,.11,.5);for(let J=0;J<3;J++)R("#ff9c22",.05,.39+J*.14,.081,.5+J*.14,-.081);E(Ge,1.2,-.24,.09,.48)}else{let J=wt?.12:.19;E(se,-.22,-J,.71,J*2),E(Ge,-.19,-J,.67,.036),E(se,.46,-J*.42,.94,J*.84),E(Ge,.59,-J*.36,.8,.025);for(let et=0;et<5;et++)E(dn,.52+.086*et,-J*.65,.05,J*1.3);E(dn,1.29,-J*.6,.19,J*1.2);for(let et=0;et<4;et++)E("#c7934e",-.15+et*.069,-J*.6,.042,J)}E(Gt,.19,-.054,.057,.07),l.translate(xt?1.31:1.49,0)}else{let J=wt?-.57*Ht:0;for(let et of[-1,1])R(se,.074,et*.063,0,J+et*.086,.68),R(Ge,.021,et*.063,0,J+et*.086,.68);if(l.translate(0,Et*.082),xt){E(se,-.32,-.28,.64,.42),P(se,0,-.31,.24,.2),P(Ge,0,-.31,.203,.17),P(se,0,-.31,.165,.136),P(dn,0,-.11,.35,.31),P(Ge,0,-.11,.29,.265),P(se,0,-.11,.26,.233),P("#452621",0,-.11,.21,.179);for(let et=0;et<8;et++)P("#f6bd60",ts(et*fr/4)*.309,-.11+Pe(et*fr/4)*.273,.02);E(Gt,-.1,.071,.2,.039)}else{let et=wt?.124:.22;if(E(se,-.084,-.38,.168,.39),E(dn,-.11,-.43,.22,.118),E(Ge,-.108,-.43,.216,.025),E(se,-et,-.24,2*et,.41),E(dn,-et+.02,-.215,2*et-.04,.33),E(Ge,-et+.03,-.195,2*et-.06,.03),E(Gt,-et*.54,-.098,et*1.08,.046),!wt)for(let ct=0;ct<4;ct++)E("#ddb45d",et+.01,-.15+ct*.065,.101,.046)}l.translate(0,xt?-.51:-.435)}if(Jt&&ht<.068){if(St){let et=l.getTransform(),ct=a.width/m;l.save(),l.setTransform(ct,0,0,ct,0,0),R("#ff7829c2",wt?3:5,et.e/ct,et.f/ct,St[0],St[1]),R("#fff9be",wt?1:2,et.e/ct,et.f/ct,St[0],St[1]),l.restore()}let J=(xt?.44:wt?.19:.28)*(.66+Et*.42);P("#ff862886",0,0,J*1.32),P("#ffe05a",0,0,J*.75),P(ti,0,0,J*.46)}if(!xt&&Jt&&ht<.28){let J=ht,et=Ht||1;l.translate(et*(.22+3*J)*(T?-1:1),.4-3*J+9*J*J),l.rotate(J*29),E("#f1b954",-.069,-.027,.138,.054),E(ti,-.06,-.021,.1,.012)}l.restore()}}function zt(N,lt){let Y=Gt=>Q(N.rx+(N.ex-N.rx)*Gt,N.ry+(N.ey-N.ry)*Gt,N.rs+(N.es-N.rs)*Gt),mt=Y(lt),ut=Y(vn(0,lt-.07));if(!mt||!ut)return;let[xt,wt,ht]=mt;if(xt<-3*ht||xt>m+3*ht||wt<-3*ht||wt>h+3*ht)return;l.save();for(let Gt=10;Gt>0;Gt--){if(lt<Gt*.025)continue;let St=Y(lt-Gt*.025);if(!St||St[2]>h*.32)continue;let Ht=St[2]*(.21+Gt*.065);l.globalAlpha=(11-Gt)*.066,l.drawImage(tt,St[0]-Ht,St[1]-Ht,2*Ht,2*Ht)}l.globalAlpha=1,R("#ff622baf",vn(2,ht*.18),ut[0],ut[1],xt,wt),R("#fff496",vn(1,ht*.077),ut[0],ut[1],xt,wt),l.translate(xt,wt),l.rotate(Math.atan2(wt-ut[1],xt-ut[0]));let te=vn(ht,10);l.scale(te,te),C(se,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),E(Ge,-.21,-.08,.33,.057),P("#ff782195",-.2,0,.25),P(ti,-.2,0,.105),l.restore()}function z(N,lt){for(;Ut<N.spent.length;){let Y=Xn[N.spent[Ut++]];Ft.push({x:Y.x,s:Y.s,y:Ct(Y.x,Y.s),t:0})}for(let Y of N.list){let mt=_t[Y.i]??={};if(Y.round&&Y.rocketT>=0&&Y.exploded!==Y.round){let ut=(N.t-Y.rocketT)/.32;ut>=0&&ut<=1&&zt(Y,ut)}if(Y.exploded&&Y.exploded!==mt.exploded&&Ft.push({x:Y.ex,y:Y.ey,s:Y.es,t:0}),mt.exploded=Y.exploded,Y.wreck&&mt.wreck!==Y.wreck&&Ft.push({x:Y.x,s:Y.s,y:Y.y,t:0,driver:!0}),Y.det&&mt.det!==Y.det&&Ft.push({x:Y.tx,s:Y.ts,y:Y.ty,t:0}),Y.use&&mt.use!==Y.use&&Y.used!==1&&Ft.push({x:Y.ox,s:Y.os,y:Y.oy,t:0,kind:Y.used}),Y.used===1&&N.t-Y.useT<.8){let ut=Bt((N.t-Y.useT)/.8,0,1),xt=Q(Y.ox+ut*(Y.tx-Y.ox),Y.oy+ut*(Y.ty-Y.oy)+20*ut*(1-ut),Y.os+ut*(Y.ts-Y.os));xt&&(P(se,xt[0],xt[1],xt[2]*.24),P("#ff7821",xt[0],xt[1],xt[2]*.17))}mt.wreck=Y.wreck,mt.det=Y.det,mt.use=Y.use}for(let Y=Ft.length-1;Y>=0;Y--){let mt=Ft[Y],ut=mt.t+=lt,xt=mt.kind===3?4:mt.kind===2?.65:2.2;if(ut>xt){Ft.splice(Y,1);continue}let wt=Q(mt.x,mt.y,mt.s);if(!wt)continue;let[ht,te,Gt]=wt;if(!(ht<-6*Gt||ht>m+6*Gt||Gt>h*.5)){if(l.save(),l.translate(ht,te),l.scale(Gt,Gt),l.globalAlpha=Bt((xt-ut)*1.7,0,1),mt.kind===2)l.beginPath(),l.ellipse(0,0,22*ut,4*ut,0,0,fr*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let St=0;St<16;St++){let Ht=(1+ei(23*St))*Hn(1,.2+4*ut),Jt=ts(St*2.4)*Ht*1.2,Et=-Ht*(1+.6*Pe(St))-ut*2,Pt=l.createRadialGradient(Jt,Et,0,Jt,Et,Ht*1.8);!mt.kind&&ut<.5+.18*ei(St)?(Pt.addColorStop(0,"#fffadc"),Pt.addColorStop(.38,"#ffb911"),Pt.addColorStop(.72,"#fc4300bd")):(Pt.addColorStop(0,"#26242bd9"),Pt.addColorStop(.51,"#504b49b3")),Pt.addColorStop(1,"#52453700"),P(Pt,Jt,Et,Ht*1.8)}if(mt.driver){l.translate(6*ut,-1.3-vn(0,ut*(10-6*ut))),l.rotate(ut*6),R(se,.36,0,-.3,0,.37),P(Ge,0,-.57,.22);for(let St of[-1,1])R(se,.145,0,-.21,St*.52,-.36,St*.73,.06),R(dn,.18,0,.27,St*.32,.61,St*.46,1.02)}}l.restore()}}}let U=[[-.66,-1.045],[0,-.962],[.66,-1.045]],it=[[0,-1.77],...U.map(([N,lt])=>[N+.42,lt-.101])],X=N=>N<=0?0:N>=1?1:N*N*(3-2*N),at;function $(){let N=document.createElement("canvas");N.width=N.height=80;let lt=N.getContext("2d");for(let Y=0;Y<23;Y++){let mt=19+ei(Y+631)*42,ut=19+ei(Y+622)*42,xt=9+ei(Y+618)*10,wt=lt.createRadialGradient(mt,ut,0,mt,ut,xt);wt.addColorStop(0,ut<35?"#534e47ae":"#151418d4"),wt.addColorStop(.58,"#27242675"),wt.addColorStop(1,"#211d1f00"),lt.fillStyle=wt,lt.fillRect(mt-xt,ut-xt,xt*2,xt*2)}return N}function gt(N){let lt=N>1?.065:0,Y=V(-.14,.145,...N>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);C(Y,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-lt,-.16,.126,-.237,.126,-.29,.067),R("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let mt=-1;mt<=1;mt++){let ut=.066*mt;R(se,.043,-.159,ut-.014,.141,ut-.014),R(Ge,.011,-.135,ut+.01,.153,ut+.01)}for(let mt of[-1,1]){E(N>1?"#71351a":"#0a3583",.206*mt-.024,-.101,.048,.202);for(let ut of[-.075,.075])P(ti,.206*mt,ut,.015)}N&&(P("#20141180",-.127,.007,.074,.063),R("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),R(ti,.012,-.2,-.13,-.098,-.03,-.138,.025))}let yt=[[.72,.81,-.25],[.65,.76,-.49],[.78,.84,-.53],[[.72,.76,-.65],[.84,.88,-.11],[1,1,0],[.81,.84,-.22],[.84,.88,-.11]]],At=[.72,.76,-.145],j=(N,lt)=>N.services?.[lt.i]??(lt===M?N.service:null),st=[];function bt(N){for(let lt of N.list){let Y=j(N,lt);if(!Y||lt.out||lt.reboot){st[lt.i]=null;continue}let mt=st[lt.i];(!mt||mt.job!==Y)&&(mt=st[lt.i]={job:Y,panels:Y.damage.map(ut=>({previous:ut,lost:-10,fixed:-10}))});for(let ut=0;ut<3;ut++){let xt=mt.panels[ut],wt=Y.damage[ut];wt>=24&&xt.previous<24&&(xt.lost=Y.clock),wt<xt.previous&&(xt.fixed=Y.clock),xt.previous=wt}}}function $t(N,lt,Y){let{clock:mt,damage:ut}=N,[xt,wt,ht]=T?At:n===3?yt[3][lt.model]:yt[n],te=lt!==M&&Y*xt<17;l.save(),l.translate(0,ht),l.scale(xt,wt);for(let Gt=0;Gt<3;Gt++){let[St,Ht]=U[Gt],Jt=ut[Gt],Et=st[lt.i].panels[Gt],Pt=Gt===0?-1:1,D=Jt>=24?4:Jt>=16?3:Jt>=8?2:Jt?1:0,J=mt-Et.fixed,et=mt-Et.lost;l.save(),l.translate(St,Ht),l.lineJoin="round";let ct=N.active&&N.panel===Gt;if(E("#07101b",-.311,-.153,.622,.306),ct||J<.29){let rt=J<.29?"#78ffbf":"#ffbd40";for(let Lt of[-1,1])R(rt,.034,Lt*.2,-.16,Lt*.315,-.16,Lt*.315,.16,Lt*.2,.16)}if(te){if(D<4&&E(D>1?dn:Ge,-.27,D===3?-.26:-.11,.54,.22),D>=2){at??=$();let rt=(mt+5+Gt*.31+lt.i*.17)%1;l.globalAlpha=.3+.16*(D-2),l.drawImage(at,-.5+Pt*rt*.3,-.85-rt*.64,1,1)}l.restore();continue}if(D>=2){for(let rt=-2;rt<=2;rt++)E(dn,.084*rt-.024,-.126,.048,.248);R("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),R("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),P("#ff5c1488",0,0,.126+.03*Pe(mt*19),.084)}if(D<4){l.save();let rt=D===3;l.translate(0,(rt?-.144:D===2?-.042:0)-.09*vn(0,1-J/.18)**2),l.rotate(Pt*(rt?.46+.082*Pe(mt*27):D===2?.108:0)),gt(D),l.restore()}if(D>=2){at??=$();let rt=.64+Hn(1,lt.v/67)*.52;for(let Lt=0;Lt<9;Lt++){let Xt=(mt*rt+8+Lt/9+Gt*.31+lt.i*.17)%1,Yt=.32+Xt*(.67+.21*D),Zt=(T?-.81-Hn(2,lt.v*.037):Gt===1?-.33:Pt*.5)*Xt;l.save(),l.globalAlpha=(.176*(D-1)+.08)*(1-Xt)**1.12,l.translate(Pt*.196+Zt+Xt*.13*Pe(Lt*32+mt*6),-.055-Xt*(.91+D*.32)),l.rotate(Lt*5.1+Xt*.8),l.drawImage(at,-Yt/2,-Yt/2,Yt,Yt),l.restore()}}if(et>=0&&et<.84){l.save(),l.globalAlpha=Hn(1,(.84-et)*6),l.translate(Pt*et*(Gt===1?1.75:2.7),et*(6.3*et-3.8)),l.rotate(et*12*Pt);let rt=1+et*1.6;l.scale(rt,rt*ts(et*16)),gt(3),l.restore();for(let Lt=0;Lt<4;Lt++){let Xt=et*(Lt+1)*1.65;P(Ge,Pt*Xt*.8,et*et*7-Xt,.028)}}l.restore()}N.active&&!lt.done&&qt(N),l.restore()}function qt({elapsed:N,travel:lt,panel:Y,hit:mt,from:ut}){let[xt,wt]=it[ut+1],[ht,te]=it[Y+1],Gt=X(lt),St=ht-xt,Ht=te-wt,Jt=ut===-1?5:3,Et=lt*Jt,Pt=Pe(Et*2*fr)*.024,D="#144dcc",J="#eff7ff";l.save(),l.translate(xt+St*Gt,wt+Ht*Gt),l.scale(.85,1),l.lineJoin=l.lineCap="round",P("#07102488",0,0,.44,.105);for(let Yt of[-1,1])for(let Zt of[-1,1]){let ne=Yt*Zt>0?.5:0,ce=Sn(Et-ne),ae=(Et-ne-ce)/.43,_e=ce<=0?0:ce===Jt?1:X((ce+ne-.29)/Jt),Ye=ce<0?0:ce>=Jt-1?1:X((ce+ne+.71)/Jt),an=_e+(Ye-_e)*X(ae)-Gt,Qe=ce>=0&&ce<Jt&&ae<1?.085*Pe(fr*ae)**2:0,We=Hn(Zt*(.36+.061*Yt)+an*St,(1.31-xt-St*Gt)/.85),ue=.096*Yt+an*Ht-Qe,$e=Zt*.386+an*St*.4,Ce=-.21+Yt*.069-Qe*.55+mt*.029,Wn=[Pt,-.136,$e,Ce,We,ue];R(se,.085,...Wn),R(Yt<0?dn:Ge,.044,...Wn),R(Yt<0?Ge:J,.042,$e,Ce,$e*.5+We*.5,(Ce+ue)*.5),P(dn,$e,Ce,.052),P(J,$e,Ce,.027),P(se,We,ue,.068,.033),P(Ge,We,ue-.018,.053,.02)}let et=.048*mt+.008*Pe(N*12),ct=.268+.042*Pe(N*16),rt=N%1.4;R(se,.022,.117,-.2,ct,-.63+et);let Lt=rt<.14||rt>.24&&rt<.35;Lt&&P("#ff520063",ct,-.63+et,.094),P(Lt?"#ff4d08":"#611d11",ct,-.63+et,.041),Lt&&P("#fff6ad",ct,-.64+et,.022),l.save(),l.translate(Pt,et),l.rotate(Pt*3),E(se,-.142,-.27,.284,.208),E(D,-.116,-.246,.232,.153),F("42",0,-.112,.142,J);let Xt=V(-.467,-.23,J,"#b9d3ec","#44546b");R(se,.25,-.114,-.341,.114,-.341),R(Xt,.21,-.114,-.35,.114,-.35),R(D,.053,-.163,-.433,.163,-.433);for(let Yt of[-1,1]){let Zt=Yt*.098,ne=-.323;P(se,Zt,ne,.099),P("#56f1ff",Zt,ne,.066),P("#041023",Zt,ne,.042),P(J,Zt-.022,ne-.019,.017)}if(l.restore(),R(se,.077,.13,-.18,.26,-.13,.172,.082),R(J,.041,.13,-.18,.26,-.13,.172,.082),P(D,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*mt),l.rotate(.97-1.24*mt),R("#663712",.06,.05,0,-.307,0),R("#ecbe7e",.038,.05,0,-.307,0),R("#10121a",.175,-.307,-.05,-.307,.05),R("#363b48",.139,-.307,-.051,-.307,.051),P("#171822",-.307,-.091,.082,.041),P(D,0,0,.065),P(J,0,-.023,.039,.023),l.restore(),mt>.88){for(let Yt=0;Yt<7;Yt++){let Zt=Yt*.94,ne=.11+.11*ei(Yt+Sn(N*24));R(Yt%2?ti:"#ff9c19",.025,-.5,.1,-.5+ne*ts(Zt),.1+ne*Pe(Zt))}P("#fff6c0",-.5,.1,.066)}l.restore()}function Ot(N,lt){let[Y,mt,ut]=Q(N.x,N.y,N.s),xt=mg[N.model],wt=Ct(N.x,N.s),ht=Q(N.x,wt,N.s);if(Y<-4*ut||Y>m+4*ut||mt<0||mt>h+4*ut)return;l.save(),l.translate(...ht.slice(0,2)),l.scale(ut,ut),l.globalAlpha=Bt(.71-(N.y-wt)*.11,.1,.7),P("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(Y,mt),l.scale(ut,ut);let te=Bt(N.roll,-.28,.28),Gt=N.model===2?.21:N.model===1||N.model===3?-.12:0,St=Bt((N.vx/vn(8,N.v)-A)*.58,-.33,.33),Ht=.27*N.land*Pe(N.land*14)+.025*Pe(N.s*1.9)-Hn(.13,N.air*.7);for(let Et of[-1,1]){l.save(),l.translate(Et*1.24,-.53-te*Et),l.rotate(-te*.55),E(se,-.34,-.45,.68,.96),E(dn,-.24,-.47,.49,.95);for(let Pt=0;Pt<10;Pt++){let D=-.46+(N.s*.78+Pt*.1)%.98;C("#1a1a1e",-.35,D,0,D+.06,.35,D,.35,D+.064,0,D+.117,-.35,D+.064),R("#5f554a",.012,-.3,D,0,D+.06,.3,D)}E("#c8995d6b",.26,-.41,.035,.82),l.restore(),R(se,.083,Et*.35,-.45,Et*1.29,-.51-te*Et,Et*.67,-1.05),R(Ge,.033,Et*.35,-.47,Et*1.29,-.53-te*Et),R(se,.118,Et*1.2,-.58-te*Et,Et*.76,-1.25+Ht);for(let Pt=0;Pt<7;Pt++){let D=Pt/7;R(Pt%3?s(N):Ge,.044,Et*(1.14-.44*D),-.58-te*Et*(1-D)-D*(.65-Ht),Et*(1.25-.44*D),-.65-te*Et*(1-D)-D*(.65-Ht))}}if(l.translate(0,Ht),l.rotate(-te),n&&r){ie(N,ut,St,n===1?-2.49:n===2?-2.02:N.model===0?-2.67:-2.31),o(N,!1),lt&&$t(lt,N,ut);for(let Et of[-1,1]){let Pt=Et*(n===1?.46:n===2?.164:.68);if(N.boost&&(C("#51e9ff",Pt-.09,-.81,Pt,.04+Pe(N.s)*.08,Pt+.09,-.81),C(ti,Pt-.05,-.81,Pt,-.32,Pt+.05,-.81)),N.ram>1.34&&N.dir===Et){let D=Et*(1+2.6*Pe((1.8-N.ram)*6.82));E(dn,0,-.89,D,.16),E(xt,D-.19,-1.1,.38,.62)}}l.restore();return}let Jt=-1.88-Gt;ie(N,ut,St,Jt-.07),E(se,-.88,-1.17,1.76,.74),C(xt,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),C("#112934",-.83,-1.27,St-.69,Jt,St+.69,Jt,.83,-1.27),C("#275063",St-.67,Jt,St+.4,Jt,-.78,-1.28);for(let Et of[-1,1])if(R(se,.1,.86*Et,-1.13,St+Et*.68,Jt),R(se,.065,-.66*Et,-1.25,St+Et*.62,Jt),R(Ge,.019,.89*Et,-1.21,St+.71*Et,Jt),E(se,Et*.83-.2,-1.15,.4,.22),E("#ff2312",Et*.83-.16,-1.11,.32,.105),E("#ffc477",Et*.83-.14,-1.1,.25,.026),P(Ge,Et*.6,-.71,.133),P(se,Et*.6,-.71,.097),N.boost&&(C("#51e9ff",Et*.69,-.7,Et*.6,-.12+Pe(N.s)*.08,Et*.49,-.7),C(ti,Et*.65,-.7,Et*.6,-.32,Et*.55,-.7)),N.ram>1.34&&N.dir===Et){let Pt=Et*(1+2.6*Pe((1.8-N.ram)*6.82));E(dn,0,-.89,Pt,.16),E(xt,Pt-.19,-1.1,.38,.62)}E(se,-.54,-1.23,1.08,.39);for(let Et=-4;Et<=4;Et++)E(Ge,Et*.107-.014,-1.17,.029,.27);if(E(dn,-.84,-.61,1.68,.102),E(Ge,-.84,-.62,1.68,.028),E(se,St-.82,Jt-.12,1.64,.17),E(xt,St-.8,Jt-.099,1.6,.084),[1,3,4].includes(N.model)){for(let Et of[-1,1])E(Et===1?dn:se,Et*.72,-1.64,.084,.33);E(se,-1.18,-1.76,2.36,.17),E(xt,-1.16,-1.75,2.32,.064)}E("#142535",-.28,-1.62,.56,.34),F(gg[N.model],0,-1.33,.33,ti),R(Ge,.018,-.86,-1.37,-.22,-1.37),R("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Et of[-1,1]){R(se,.032,Et*.49,-.48,Et*.79,-.78,Et*1.11,-.78),R(Ge,.025,Et*.53,-.48,Et*.83,-.78),E("#e13a09",Et*.84-.15,-1.04,.29,.032),E(dn,St+Et*.72-.06,Jt-.17,.12,.088);for(let Pt=0;Pt<4;Pt++)P(Ge,Et*(.31+.08*Pt),-.53,.017)}if(R(se,.022,.82,-1.29,.97,-2.72),C(As,.97,-2.72,1.51+Pe(N.s*.54)*.07,-2.49,.94,-2.38),N.model===0||N.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let Et=V(-.5,.46,"#4f4842","#18181c","#352f2b");P(Et,0,0,.49);for(let Pt=0;Pt<24;Pt++)l.rotate(fr/12),E(Pt%2?"#242429":"#393736",-.047,-.507,.093,.075);P(dn,0,0,.31),P(se,0,0,.253);for(let Pt=0;Pt<8;Pt++)l.rotate(fr/4),R(Ge,.023,0,0,0,.227);P("#676157",0,0,.112),P(se,0,0,.059);for(let Pt of[-1,1])R("#a0804e",.04,-.42,Pt*.41,.42,-Pt*.41);l.restore()}N.hit>.29&&(l.globalAlpha=.3,E("#ff5d0a",-.91,-1.26,1.82,.61)),lt&&(l.globalAlpha=1,$t(lt,N,ut)),l.restore()}function ee(N,lt){let[Y,mt,ut]=Q(N.x,N.y,N.s),xt=mg[N.model];l.save(),l.translate(Y,mt),l.scale(ut,ut),l.rotate(-N.pitch);let wt=.42*N.land*Pe(N.land*14);for(let ht of[-1,1]){let te=1.45*ht;R(se,.12,te,-.58,ht*.62,-1.29+wt);for(let Gt=0;Gt<7;Gt++)R(Gt%3?s(N):Ge,.06,te-ht*(Gt*.11),-.66-Gt*(.1-wt/7),te-ht*(Gt*.11+.11),-.51-Gt*(.1-wt/7))}l.save(),l.translate(0,wt),n&&r?o(N,!0):(C(se,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),C("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),R(se,.07,-.59,-1.96,.24,-1.34),C(xt,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),C(se,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),R(Ge,.06,-.91,-.69,.83,-.69),E(xt,-.86,-2.09,1.38,.092),E(ti,1.93,-1.2,.209,.122),E(As,-1.91,-1.28,.14,.12),R(se,.026,-1.41,-1.14,-1.55,-2.93),C(As,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),F(gg[N.model],-.21,-.94,.41,ti)),ie(N,ut,0,0),lt&&!N.out&&!N.reboot&&$t(lt,N,ut),l.restore();for(let ht of[-1,1]){l.save(),l.translate(ht*1.45,-.56+Hn(.1,N.air)),l.rotate(N.s*1.7),P(se,0,0,.58),P(dn,0,0,.47),P(se,0,0,.41),P(xt,0,0,.32),P(se,0,0,.27);for(let te=0;te<18;te++)l.rotate(fr/9),E("#363338",-.079,-.61,.164,.08),te%2===0&&R(Ge,.028,0,0,0,.26);P(xt,0,0,.088),l.restore()}l.restore()}let nt=[],kt=[];function Wt(N,lt){let Y=N.land>.19&&N.land>(kt[N.i]||0)+.035;if(kt[N.i]=N.land,!lt||N.v<2||N.air>.06)return;let mt=Ts(N.s-M.s)<16,ut=(1-Ui(N.s)*.52)*(.23+N.v/43+Ts(N.steer)*.6),xt=Y?mt?95:13:Sn(Yi()+lt*(mt?122:25)*ut);for(let wt=0;wt<xt;wt++){let ht=Yi()>.5?1:-1,te=mt&&Yi()<.69,Gt=(Y?8.8:4.2*ut)*Yi(),St=N.x+ht*1.23,Ht=N.s-1.38+Yi()*.39;g&&St-de(Ht)>xi(Ht,v)||nt.push({x:St,s:Ht,y:Ct(St,Ht)+.15,vx:N.vx*.37+ht*(1+Gt),vy:Gt*(te?1:.38),vs:T?N.v*(Y?.54:.34)-Yi()*5:-Yi()*3,t:0,r:te?.014+Yi()*.045:.72+Yi()*.66,grit:te})}}function Qt(N){let lt=[];for(let Y of nt){if(Y.t+=N,Y.t>1.24||Y.s<M.s-36||Y.grit&&Y.y<Ct(Y.x,Y.s))continue;Y.x+=Y.vx*N,Y.y+=Y.vy*N,Y.s+=Y.vs*N,Y.vy-=N*(Y.grit?9.81:1.25);let mt=Q(Y.x,Y.y,Y.s);if(!mt||Y.s>M.s+164)continue;lt.push(Y);let[ut,xt,wt]=mt,ht=wt*(Y.r+(Y.grit?0:Y.t*2.51));xt-ht>h||ut+ht<0||ut-ht>m||(Y.grit?(l.globalAlpha=.8*(1-Y.t/1.24),P("#8a441e",ut,xt,Hn(2.2,ht*.47),Hn(1.5,ht*.3))):(l.globalAlpha=(1-Y.t/1.24)**2*(T?.57:.42),l.drawImage(tt,ut-ht,xt-ht,2*ht,2*ht)))}nt=lt,l.globalAlpha=1}function Vt(N,lt,Y){let mt=vn(0,N.y-Ct(N.x,N.s));S=Hn(m/10.6,h/(7.25+.8*mt)),I=h*(.68-.36*Bt(mt/8,0,1)),b=h*.49-mt*S*.29,O();let ut=m/S;for(let xt=Sn(N.s-ut);xt<=N.s+ut;xt++){let wt=Q(N.x,Ct(N.x,xt),xt),ht=Q(N.x,Ct(N.x,xt+1),xt+1),te=(wt[1]-ht[1])/S,Gt=Bt(te*1.9,-.75,.75);C("rgb("+Sn(232+22*Gt)+","+Sn(156+38*Gt)+","+Sn(75+31*Gt)+")",wt[0]-.6,wt[1],ht[0]+.6,ht[1],ht[0]+.6,h,wt[0]-.6,h),R("#ffdb8d",2,wt[0],wt[1],ht[0],ht[1]);for(let St=1;St<16;St++){let Ht=ei(xt+St*2.16);E(St%2?"#893d272c":"#ffcd7888",wt[0]+Ht*S,wt[1]+(ht[1]-wt[1])*Ht+ei(xt*St*.06)*h*.44,S*.062,1.6)}}if(Z){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let xt=S*8/512,wt=N.s%8*S;l.translate(-wt,I),l.scale(xt,xt*.43),E(Z,wt/xt,0,m/xt,(h-I)/(xt*.43)),l.restore()}Y&&(u(Y,m,h),f(N,n,Y,!0)),P("#59311d6e",m*.51,I+mt*S,S*2.4,S*.092),ee(N,lt)}function Nt(N){let lt=Q(N.x,Ct(N.x,N.s),N.s);if(!lt)return;let[Y,mt,ut]=lt;if(Y<-ut*3||Y>m+ut*3||mt<-ut*4)return;let xt={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[N.kind],wt=Bt((N.s-M.s)*.014,1,2.5);if(l.save(),l.translate(Y,mt),l.scale(ut,ut),P("#491c1088",0,.04,1.45,.22),xt){E(xt+"33",-.49,-6,.98,5),E(se,-.8,-1.35,1.6,1.35);for(let ht of[-1,1])E(dn,ht*.66-.07,-1.33,.14,1.28),E(xt,ht*.49-.035,-1.27,.07,1.16);E(xt,-.81,-1.3,1.62,.14),P(se,0,-2.4*wt,.75*wt),P(xt,0,-2.4*wt,.68*wt),F({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[N.kind],0,-2.09*wt,.87*wt,se)}else{if(N.kind==="tires")for(let ht=0;ht<3;ht++)E(ht===1?"#38373a":se,-.85,-.36*(ht+1),1.7,.33),P(dn,0,-.36*(ht+1),.85,.079);else if(N.kind==="barrel"){E("#a44129",-.56,-1.24,1.12,1.24),P(dn,0,-1.24,.56,.1);for(let ht of[.3,.93])E(Ge,-.58,-ht,1.16,.09)}else{E("#42342f",-1,-.94,2,.94),E(dn,-.66,-1.22,1,.42);for(let ht=-3;ht<=3;ht++)E(Ge,ht*.19,-.87,.06,.74)}C("#ffc756",0,-2.83*wt,.73*wt,-1.53*wt,-.73*wt,-1.53*wt),F("!",0,-1.71*wt,.91*wt,se)}l.restore()}function le(N){for(let lt of[-1,1]){let Y=de(N.s)+lt*tn(N.s),mt=Q(Y,Ct(Y,N.s),N.s);if(!mt)continue;let[ut,xt,wt]=mt;E(se,ut-.12*wt,xt-4*wt,.24*wt,4*wt),E("#ffbb26",ut-.65*wt,xt-4*wt,1.3*wt,2.3*wt);for(let ht of[3.8,3])R(se,wt*.24,ut-.54*wt,xt-(ht-.52)*wt,ut,xt-ht*wt),R(se,wt*.24,ut,xt-ht*wt,ut+.54*wt,xt-(ht-.52)*wt)}}function ge(N,lt){if(N.t<lt.at||N.t-lt.at>4.35||lt.s<M.s-10||lt.s>M.s+160)return;let Y=da(N,lt),mt=Y.age-1.35,ut=Q(Y.tx,Y.ty,-Y.tz);if(ut){let[St,Ht,Jt]=ut,Et=2.6*Jt;if(St+Et>=0&&St-Et<=m&&Ht<h+2*Jt&&Ht>=0){if(l.save(),l.translate(St,Ht),mt<0){let Pt=vn(3,.25*Et);P("#ff2d144d",0,0,Et,Pt),l.lineWidth=vn(2,.07*Jt),l.strokeStyle="#ff3d15",l.stroke(),P("#ffe15d22",0,0,Et*(1-Y.u),Pt*(1-Y.u)),l.strokeStyle="#ffed96",l.stroke();let D=vn(Jt,10)*(1+.12*Pe(N.t*22));C("#fd3917",0,-2.6*D,-D,-.8*D,D,-.8*D),F("!",0,-1.02*D,1.3*D,ti)}else{let Pt=Bt((3-mt)*2,0,1);l.globalAlpha=Pt,P("#e92e0e93",0,0,Et,.24*Et),P("#ffb30e9b",0,0,.8*Et,.19*Et);let D=l.createRadialGradient(0,-.2*Et,0,0,-.2*Et,1.35*Et);D.addColorStop(0,"#ffdc47ed"),D.addColorStop(.54,"#ff590698"),D.addColorStop(1,"#ff440000"),E(D,-1.35*Et,-1.55*Et,2.7*Et,2.7*Et);for(let J=0;J<22;J++){let et=N.t*(1.39+ei(J))+J*.33,ct=et-Sn(et),rt=(J/21-.5)*1.78*Et,Lt=.12*Et*Pe(J*8.91),Xt=Et*(1-ct)*(.21+.07*ei(J)),Yt=(.24+.68*Pe(ct*fr)+vn(0,.31-mt))*Et,Zt=Pe(J*6.7+N.t*14)*.16*Et,ne=(ce,ae,_e)=>{l.beginPath(),l.moveTo(rt-ae,Lt),l.quadraticCurveTo(rt-1.1*ae,Lt-.44*_e,rt+Zt,Lt-_e),l.quadraticCurveTo(rt-.2*Zt+1.72*ae,Lt-.35*_e,rt+ae,Lt),l.fillStyle=ce,l.fill()};ne("#ff570aca",Xt,Yt),ne("#ffce28e8",Xt*.77,Yt*.65),ne("#fff4cc",Xt*.55,Yt*.36),P("#ffe762",rt+Zt,Lt-Yt-ct*Et*.5,vn(.6,.014*Et))}}l.restore()}}if(mt>=0)return;let xt=Q(Y.x,Y.y,-Y.z);if(!xt)return;let[wt,ht,te]=xt,Gt=vn(16,te);for(let St=5;St>=1;St--){if(Y.age<St*.032)continue;let Ht=da(N,{...lt,at:lt.at+St*.032}),Jt=Q(Ht.x,Ht.y,-Ht.z);Jt&&P("#ff782487",Jt[0],Jt[1],Gt*(6-St)*.046)}l.save(),l.translate(wt,ht),l.scale(Gt,Gt),P("#ff531950",0,0,.58),P("#ffb52b",0,0,.33),l.rotate(Y.age*15),E(se,-.135,-.18,.27,.44),E(se,-.06,-.34,.12,.18),E("#fefae7",-.106,-.067,.212,.18),P("#ff5212",0,-.39,.16,.27),P("#fff9bf",0,-.4,.098,.18),l.restore()}function qe(N,lt){let Y=de(N.s)+N.d*(tn(N.s)+N.q),mt=Q(Y,Ct(Y,N.s),N.s);if(!mt)return;let[ut,xt,wt]=mt;if(!(ut<-wt*3||ut>m+wt*3||xt<0||xt>h+wt*5)){if(l.save(),l.translate(ut,xt),l.scale(-N.d*wt,wt),N.type===3){let ht=N.hostile?"#f6421b":"#edb536";E(se,-.061,-4.88,.122,5),C(ht,-.02,-4.84,-1.15,-4.49,-.88,-3.39,-1.17,-2.09,-.02,-2.35),R(se,.13,-.79,-3.29,-.5,-3.86,-.24,-3.29),N.hostile&&F("!",-.5,-2.67,.77,se);for(let te=0;te<3;te++)P(se,0,-.24*te-.15,.54,.15),E(dn,-.47,-.24*te-.24,.92,.055)}else if(d.naturalWidth){let ht=224/(N.type?43:60);if(P("#45241b88",-.25,.018,N.type?1.7:.63,N.type?.21:.093),l.drawImage(d,224*(N.seed%8),224*N.type,224,224,-.5*ht,-.76*ht,ht,ht),N.hostile){let te=lt.throws?.find(St=>St.s===N.s+3),Gt=te?v-te.at:0;if(Gt>0&&Gt<.68){let St=Math.sin((Gt/.68)**.65*fr)*1.6;R(se,.17,.18,-1.48,.18+.69*Pe(St),-1.48-.69*ts(St)),P(dn,.18+.69*Pe(St),-1.48-.69*ts(St),.11,.1)}}}l.restore()}}function He(N,lt,Y){let mt=N.s-x,ut=Bt((65-mt)/32,0,1)*Hn(1,lt.strength*1.35);if(!ut)return;let[xt,wt,ht]=Q(N.x,N.y,N.s),te=Bt(N.roll,-.28,.28),Gt=.27*N.land*Pe(N.land*14)+.025*Pe(N.s*1.9)-Hn(.13,N.air*.7),St=n&&r?[0,.9,1.05,.77][n]:.84,Ht=n&&r?-.84:-1.02;l.save(),l.globalAlpha=ut;for(let Jt of[-1,1]){let Et=xt+(St*Jt*ts(te)+Ht*Pe(te))*ht,Pt=wt+(Gt+Ht*ts(te)-St*Jt*Pe(te))*ht,D=!1;for(let ct=M.s;ct<N.s-1;ct+=1.5){let rt=w+((Et-m*.5)/_+A)*(ct-x);if(Ct(rt,ct)>y+(b-Pt)*(ct-x)/_){D=!0;break}}if(D)continue;for(let ct of Y){if(ct===N||ct.s>=N.s||ct.s<=M.s)continue;let[rt,Lt,Xt]=Q(ct.x,ct.y,ct.s);if(Ts(rt-Et)<1.15*Xt&&Pt>Lt-2.05*Xt&&Pt<Lt){D=!0;break}}if(D)continue;let J=vn(9,ht*.98),et=l.createRadialGradient(Et,Pt,0,Et,Pt,J);et.addColorStop(0,"#ffad82"),et.addColorStop(.085,"#ff1506"),et.addColorStop(.23,"#ff0300cd"),et.addColorStop(.57,"#ff160543"),et.addColorStop(1,"#ff130000"),E(et,Et-J,Pt-J,J*2,J*2)}l.restore()}function Zi(N,lt,Y,mt){let ut=Y===3?18:Y===1?13.8:Y===4?7.8:10.25,xt=Y===3?2.68:Y===1?6.18:Y===4?3.13:4.15;_=Y===3?Hn(m*1.66,h*2.18):Hn(m*.89,h*.93)*(1-lt.v*.00155-lt.boost*.041),w=lt.x-ut*A,x=lt.s-ut;let wt=Bt(lt.pitch,-.25,.24)*.56;y=vn(lt.y+xt-wt*ut,Ct(w,x)+1.6),b=h*(Y===3?.75:.787)-(y-lt.y)*_/ut,O(),g&&p.prepare(N,lt,Q,m,h);let ht=N.list.filter(St=>!St.out&&!St.reboot&&St.s>x+2.4&&St.s<M.s+278&&(!St.done||St===lt)).sort((St,Ht)=>St.s-Ht.s);if(mt){let St=ht.slice();for(let Ht of St)Ht.s>lt.s+1.7&&Ht.s-x<65&&ht.push({rival:Ht,drivers:St,s:lt.s+1.2})}if(Su(lt.s,N.t,g,(St,Ht,Jt,Et,Pt,D,J,et,ct)=>{Et>x+2&&ht.push({wind:!0,kind:St,x:Ht,y:Jt,s:Et,alpha:Pt,spin:D,w:J,h:et,base:ct})}),!N.test){for(let St of Is[+g].pieces){if(St.s>lt.s+275)break;St.s>x+1&&ht.push(St)}for(let St=lt.cursor;St<Xn.length&&Xn[St].s-lt.s<210;St++)N.spent.includes(St)||ht.push(Xn[St]);if(!g)for(let[St,,Ht]of Li){let Jt=St-Ht*.57;Jt>lt.s-5&&Jt<lt.s+212&&ht.push({kind:"jump",s:Jt})}}mt&&ht.push({bank:.7,s:lt.s+8},{bank:.58,s:lt.s+4},{bank:.43,s:lt.s+1.5}),ht.sort((St,Ht)=>St.s-Ht.s),L=Ts(lt.x-de(lt.s))>12;let te=Sn(lt.s+280),Gt=ft(te);for(let St=te-1;St>x+.29;St--){let Ht=St-lt.s,Jt=Ht>130?8:Ht>60?4:Ht>24?2:1;if(K<.6&&Ht>32&&(Jt*=2),St%Jt&&St!==46&&St%1e3&&St%16)continue;let Et=ft(St);for(Tt(St,Gt,Et,te),Gt=Et,te=St;ht.length&&ht[ht.length-1].s>=St;){let Pt=ht.pop(),D=Pt.kind?210:275;l.globalAlpha=Bt((D-Pt.s+lt.s)/72,0,1),Pt.bank?(l.globalAlpha=Pt.bank,u(mt,m,h)):Pt.rival?He(Pt.rival,mt,Pt.drivers):Pt.wind?c(Pt):typeof Pt.type=="number"?qe(Pt,N):Pt.kind==="jump"?le(Pt):Pt.kind?Nt(Pt):(mt&&Pt.s>=lt.s&&Pt.s-lt.s<36&&f(Pt,n,mt,!1),Ot(Pt,j(N,Pt))),l.globalAlpha=1}}}function Ri(N,lt,Y,mt){n=N.series||0,g=!!N.beach,v=N.t,m=innerWidth,h=innerHeight,K=q.sample(Y);let ut=Hn(devicePixelRatio,1.6,2048/m)*K;(a.width!==Sn(m*ut)||a.height!==Sn(h*ut))&&(a.width=Sn(m*ut),a.height=Sn(h*ut)),l.setTransform(ut,0,0,ut,0,0),M=lt,T=mt===2,A+=(Math.tan(lt.yaw*.89)-A)*(1-Math.exp(-Y*11)),_=h*.91,l.save(),t&&Rt(N),(N.services||N.service)&&bt(N);let xt=bu(N);T?Vt(lt,j(N,lt),xt):Zi(N,lt,mt,xt);for(let ht of N.list)!ht.out&&!ht.reboot&&(!T||ht===lt)&&Ts(ht.s-lt.s)<125&&Wt(ht,Y);if(Qt(Y),g&&!T&&p.spray(N,lt,Y),N.throws)for(let ht of N.throws)ge(N,ht);t&&z(N,Y),xt&&(l.save(),l.globalAlpha=.18,u(xt,m,h),l.restore());let wt=l.createRadialGradient(m*.5,h*.48,h*.25,m*.5,h*.48,Math.hypot(m,h)*.55);wt.addColorStop(0,"#06101d00"),wt.addColorStop(1,"#07101c55"),E(wt,0,0,m,h),l.restore()}function cc(){q.reset(),st.length=0,_t.length=Ft.length=Ut=0,A=0,nt=[],kt=[],M=null}return{draw:Ri,project:dt,reset:cc}}var mp={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function vg(i,t){let e=xg(i,!1),n=i.firstElementChild.getContext("2d"),r=t.state,s={};for(let m of Object.keys(mp)){let h=s[m]=new Image;h.src=m+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(m){if(!l.length)for(let E=0;E<8;E++){let C=new Image;C.src="crawl-"+E+".webp?v=17",l.push(C)}let h=r.idx,_=r.time%1.4,w=_<.14||_>.24&&_<.35,x=0;r.deployed&&(r.done&&r.cheer>.05?x=89+Math.floor(r.time*11)%7:r.done?x=95:r.moving?x=o[h]+Math.floor(r.travel*(a[h]-o[h])):x=a[h]+(r.hit>.02?1+Math.round(r.hit*6):w?0:1)),l[Math.floor(x/12)]?.naturalWidth||(x=c);let y=l[Math.floor(x/12)];if(!y?.naturalWidth)return;c=x;let b=innerWidth,A=innerHeight,T=Math.min(Math.max(A,b*9/16),b*1.22),M=T*16/9,S=(b-M)*.5,I=A-T+Math.sin(m.s*.47)*A*.003;n.save(),n.setTransform(n.canvas.width/b,0,0,n.canvas.height/A,0,0),n.drawImage(y,x%3*864,Math.floor(x%12/3)*486,864,486,S,I,M,T),n.restore()}let f=fg(i,r),p=t.sim.list.slice(1),d=null,g=1;function v(m,h,_){let w=r.mode==="eyes",x=r.mode==="drive";if(e.draw({...m,test:!0,list:x?m.list:p},h,_,x?0:4),f()){d=null;return}if(r.crew){r.marks=[],d=null,u(h);return}if(x){r.marks=[],d=null;return}let y=(w?"visor":"unit")+r.idx,b=s[y],A=innerWidth,T=innerHeight,M=Math.max(T,A*9/16),S=M*16/9,I=(A-S)*.5-(w?r.turn*A*.1:0),E=(T-M)*.5+Math.sin(h.s*.47)*T*.003+(w?r.look*T*.9:0);if(r.marks=mp[y].map(([R,P,F])=>[(I+S*R*.01)*100/A,(E+M*P*.01)*100/T,F]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/A,0,0,n.canvas.height/T,0,0),!b.naturalWidth){n.fillStyle="#101820",n.fillRect(A*.34,T*.4,A*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",A/2,T*.4+29),n.restore();return}let C=Math.round(r.hit*5);d!==y&&(g=0,d=y),g=Math.min(1,g+_*9),n.drawImage(b,C%2*800,Math.floor(C/2)*450,800,450,I,E+T*(1-g)*.028,S,M);for(let[R,[P,F]]of r.marks.entries())r.fix[R]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(P*A/100,F*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",P*A/100,F*T/100+6));n.restore()}return{draw:v,replay:e.reset,reset:e.reset}}function yg(i){let t,e,n,r,s,o=!1,a=0,l=1;function c(w){o=!!w,e&&!i&&e.gain.setTargetAtTime(o?0:.69,t.currentTime,.012)}function u(){!i||!i.bus||(t=i.ctx,e=i.bus,s=i.noise)}function f(){if(i){u();return}let w=globalThis.AudioContext||globalThis.webkitAudioContext;if(w){if(!t)try{t=new w({latencyHint:"interactive"});let x=t.createDynamicsCompressor();x.threshold.value=-13,x.knee.value=7,x.ratio.value=7,x.attack.value=.002,x.release.value=.095,e=t.createGain(),e.gain.value=0,e.connect(x).connect(t.destination);let y=(A,T)=>{let M=t.createBuffer(1,Math.round(A*t.sampleRate),t.sampleRate),S=M.getChannelData(0);for(let I=0;I<S.length;I++)S[I]=T(I/S.length);return M};s=y(2,()=>2*Math.random()-1);let b=(A,T)=>{let M=t.createBufferSource(),S=t.createBiquadFilter(),I=t.createGain();return I.gain.value=0,S.frequency.value=T,M.buffer=A,M.loop=!0,M.connect(S).connect(I).connect(e),M.start(),{gain:I.gain,rate:M.playbackRate,cut:S.frequency}};n=b(y(.32,A=>{let T=2*Math.PI*32*A+.105*Math.sin(A*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),r=b(s,830),c(o)}catch{t?.close().catch(()=>{}),t=e=null;return}t.state!=="running"&&t.resume().catch(()=>{})}}function p(w,x,y,b,A,T=0,M=0){if(!t||o||t.state!=="running")return;let S=t.currentTime+M,I=w==="bandpass",E=I?t.createBufferSource():t.createOscillator(),C=I?t.createBiquadFilter():E;I&&(E.buffer=s,E.connect(C)),C.type=w,C.frequency.setValueAtTime(x,S),C.frequency.exponentialRampToValueAtTime(y,S+A);let R=t.createGain(),P=t.createStereoPanner();P.pan.value=T,R.gain.setValueAtTime(0,S),R.gain.linearRampToValueAtTime(b,S+.002),R.gain.exponentialRampToValueAtTime(1e-4,S+A),C.connect(R).connect(P).connect(e),I?E.start(S,Math.random()):E.start(S),E.stop(S+A+.005)}function d(w,x,y,b,A=0,T=0,M=.084){if(!t||o||t.state!=="running")return;let S=t.currentTime+T,I=.965+Math.random()*.07,E=t.createGain(),C=t.createStereoPanner();E.connect(C).connect(e),C.pan.value=A,E.gain.setValueAtTime(1e-4,S),E.gain.linearRampToValueAtTime(M,S+.014),E.gain.exponentialRampToValueAtTime(M*.44,S+b*.68),E.gain.exponentialRampToValueAtTime(1e-4,S+b);for(let R of[1,2.06]){let P=t.createOscillator(),F=t.createGain();F.gain.value=R===1?1:.19,P.type=R===1?"sine":"triangle";let V=P.frequency;V.setValueAtTime(w*R*I,S),V.exponentialRampToValueAtTime(x*R*I,S+.38*b),V.exponentialRampToValueAtTime(y*R*I,S+b),P.connect(F).connect(E),P.start(S),P.stop(S+b+.01)}}function g(w){w==="out"?(p("bandpass",2200,420,.45,.13),d(490,1520,1190,.19,-.14,.042),d(1270,813,1880,.24,.15,.23)):w==="home"?d(1520,760,280,.35,.2):d(570,1040,640,.12,-.22,0,.054)}function v(w=0,x=0){if(!t||t.state!=="running")return;let y=t.currentTime,b=Math.min(1,Math.abs(w)/54);if(!i){let A=.54+1.29*b+.014*Math.sin(21*y)+.009*Math.sin(13*y);n.rate.setTargetAtTime(A,y,.06),n.cut.setTargetAtTime(205+b*610,y,.08),n.gain.setTargetAtTime(.069+.066*b,y,.05),r.cut.setTargetAtTime(460+b*1250,y,.12),r.gain.setTargetAtTime(.019+.245*b,y,.1)}if(x>.025&&y>=a){a=y+.28-.12*x,l*=-1;let A=.32*l,T=.38+.62*x;l>0&&d(620,920+Math.random()*440,490,.142,A,.014,.031*T),p("triangle",380+42*l,1130,.034*T,.175,A),p("bandpass",1220,3300,.094*T,.136,A),p("sine",413,191,.078*T,.088,A,.098),p("bandpass",3800,1840,.17*T,.074,A,.098)}}function m(){let w=.95+.1*Math.random();p("sine",157*w,47,.56,.174),p("bandpass",954,260,.48,.135),p("bandpass",2580,1080,.18,.068,.15);for(let[x,y,b,A]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])p("sine",x*w,x*w*.987,y,b,A);p("bandpass",3900,1560,.094,.079,-.22,.045),d(340,665,420,.1,.16,.073,.037)}function h(w){u();let x=(w-1)*.54;p("bandpass",4600,420,.51,.29,x),p("sawtooth",166,48,.078,.19,x,.024);for(let[y,b]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])p("sine",y,y*.82,.063,.23,x,b),p("bandpass",y*2,y,.21,.09,x,b)}function _(){d(890,1320,880,.112,-.17,.08),d(1080,1980,1680,.218,.15,.19)}return{start:f,update:v,hammer:m,success:_,mute:c,call:g,shear:h}}var{sin:_g,cos:O4}=Math;function bg(i){let t=new Re,[e,n]=qn[i];t.position.set(e,i===1?1.113:1.138,n),t.rotation.x=i===1?-.173:-.088;function r(u,f,p,d,g,v,m){let h=new re(new yn(f,p,d),new be({color:u,metalness:.62,roughness:.38}));return h.position.set(g,v,m),h.castShadow=h.receiveShadow=!0,t.add(h),h}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new Be({color:16740373,transparent:!0,depthWrite:!1}),l=new re(new Ws(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,t.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:t,update(u,f,p){l.visible=p&&f<3,l.scale.setScalar(1+.056*_g(u*7)),a.color.setHex(f===3?5701083:p?16757270:16726018),a.opacity=p?.88+.12*O4(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((d,g)=>{d.rotation.y=_g(g*4)*(3-f)*.067,d.position.y=.047+.007*(3-f)})}}}var{sin:es,cos:Mg,atan:gp,hypot:k4,exp:$u,max:xp,min:vp}=Math,Ci=i=>i<=0?0:i>=1?1:i*i*(3-2*i),yp=H;function wg(i){let t=Dp([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);t.series=3;let e=t.list[0],n=qu(),r=qn.map((k,G)=>bg(G)),s=new Re;s.add(n.group,...r.map(k=>k.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,p=0,d=0,g=0,v=-1,m=0,h=0,_=0,w=!1,x=-1,y=0,b=0,A=0,T=0,M=0,S=Up(o,e,i),I=[0,2,1];function E(k=!0){b=0,a=t.t=0,l=c=-10,v=-1,u=f=h=m=M=_=0,w=!1,S.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:k,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),A=-.11,T=-.675,e.s=38,e.hp=19,e.v=25,C(0)}function C(k){k<0||k>2||(b=0,v=-1,o.idx=k,d=A,g=T,p=a,f=.32+k4(qn[k][0]-.11-A,qn[k][1]+.36-T)*.71,m=a+f,o.turn=o.look=0)}function R(k){if(k==="demo"){E(!0);return}if(k==="restart"){E(!1);return}if(k==="standby"){E(!1),o.crew=!0,o.loop=1,u=0;return}if(k==="deploy"){if((o.demo||o.done)&&R("standby"),o.crew&&o.deployed){o.deployed=!1,b=0,v=-1,u=0,i.call?.("home");return}o.pilot&&(S.stop(),w=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,x=-1,o.look=o.turn=0,u=1,A=-.13,T=-.34,n.group.rotation.y=0,C(o.fix.findIndex(q=>q<3)),f=1.52,m=a+f,y=a,i.call?.("out");return}if(o.crew&&k!=="pilot"&&k!=="drive")return;if(k==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,S.init(),o.x=A,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&E(!1),o.pilot||S.init(),b=0,v=-1,u=1,S.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){k==="drive"?(S.stop(),o.mode="drive",n.group.visible=!1):k==="camera"?o.mode="eyes":k==="center"?S.center():k==="strike"&&o.mode==="eyes"&&S.strike();return}if(k==="strike"||k==="repair"){if(o.demo&&o.done&&E(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let q=o.fix.findIndex(Z=>Z<3);if(q<0)return;C(q)}b=vp(3-o.fix[o.idx],k==="repair"?3:b+1);return}if(k==="drive"){o.crew&&(o.pilot=!0,S.init(),S.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,b=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let G=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}G&&k!=="camera"&&(o.mode="eyes"),k==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(k==="left"||k==="right")&&C((o.idx+(k==="left"?2:1))%3),typeof k=="number"&&o.idx!==k&&C(k)}E();function P(k,G={}){a+=k,t.t=a,e.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?E(o.demo):(e.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",_=Ci((a-4.15)/.6)*(1-Ci((a-5.25)/.6)),(M===0&&a>5.72||M===1&&a>8.64)&&(M++,C(I[M]))):_=0;let q=o.mode==="drive",Z=0;if(o.pilot)q||(Z=S.walk(k,G,a,n));else{let O=o.crew&&o.deployed;O&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(C(o.fix.findIndex(Ut=>Ut<3)),f=1.06,m=a+f,i.call?.("move")),o.look+=((o.crew?0:G.look||_||0)-o.look)*(1-$u(-k*9)),o.turn+=((o.crew?0:G.turn||0)-o.turn)*(1-$u(-k*8)),u=Bt(u+(q?-k:k)*1.38,0,1);let Q=qn[o.idx],dt=Bt((a-p)/f,0,1),Mt=Ci(dt);A=d+(Q[0]-.038-d)*Mt,T=g+(Q[1]+.36-g)*Mt;let Dt=(!o.crew||O)&&!q&&Mt===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,pt=O?a>m+.24:o.demo?a>1.79&&a>m+.24:G.hit||b>0;Dt||(v=-1),Dt&&pt&&a-l>(O?.62:.354)&&o.fix[o.idx]<3&&v<0&&(v=a),v>=0&&a-v>=.127&&(v=-1,c=l=a,i.hammer(),b=xp(0,b-1),o.fix[o.idx]++,e.hp=vp(100,e.hp+9),o.fix[o.idx]===3&&i.success(),e.hp===100&&(w=!0,x=a));let L=v>=0?.88*Ci((a-v)/.127):1-Ci((a-c)/.276);o.busy=b>0||v>=0,o.hit=L,o.done=w,o.moving=Mt<1||u<1,o.label=Q[2],Z=o.moving?1:0;let ft=Ci(u),vt=-.31+(T+.31)*ft,Tt=o.mode==="eyes"&&u>.8,_t=.102*(1-Ci((Math.abs(A)-.26)/.13))*(1-Ci((-vt-1.03)/.22)),Ft=Tt?1.133+.063*(vt+1.5)+_t+.012*Z*es(24*a):Na(A*ft,vt);n.group.position.set(A*ft,Ft,vt),o.travel=dt,o.cheer=O&&o.done?Ci((a-x-.28)*3)*(1-Ci((a-x-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!O&&(Z=0),n.group.visible=u>.015&&(!o.crew||O),n.group.scale.setScalar(xp(.01,ft)),n.update(a,L,Tt,Z,o.cheer,{progress:dt,dx:Q[0]-.038-d,dz:Q[1]+.36-g})}r.forEach((O,Q)=>O.update(a,o.fix[Q],Q===(o.pilot?o.target:o.idx))),o.speed=e.v,o.time=a,q&&!o.demo?(h=Bt(h+(G.steer||0)*k*7,-6.3,6.3),e.v=Bt(e.v+(G.gas?10:G.brake?-14:0)*k,12,39)):(h*=$u(-k*1.5),e.v+=(25+2*es(a*.85)-e.v)*(1-$u(-k*1.5))),e.s+=k*e.v,o.distance=vp(900,e.s-38);let ot=a%36,K=[h,-4.8,4.8,-4.4],W=[0,-35+ot*6,46-ot*4,28+ot*2];for(let O of t.list){let Q=O.i;O.s=e.s+W[Q],Q&&(O.v=e.v+[0,6,-4,2][Q]),O.x=de(O.s)+K[Q]+(Q?.36*es(a+Q):0),O.y=Ct(O.x,O.s),O.yaw=gp(Ji(O.s))+(Q||!q?0:(G.steer||0)*.113),O.pitch=gp((Ct(O.x,O.s+1)-Ct(O.x,O.s-1))*.5),O.roll=gp((Ct(O.x+.9,O.s)-Ct(O.x-.9,O.s))*.556),O.vx=O.v*es(O.yaw),O.steer=Bt(Ji(O.s+6)-Ji(O.s-6),-.5,.5)}i.update(e.v,Z*(q?0:1))}let F=new yp,V=new yp,B=new yp;function tt(k,G,q){let Z=q.children[0];if(s.parent!==Z&&Z.add(s),Z.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let K=n.group.position;if(o.pilot){let W=es(o.yaw),O=Mg(o.yaw),Q=Mg(o.pitch);F.set(K.x-.065*W,K.y+.51,K.z+.065*O),V.set(F.x+W*Q,F.y-es(o.pitch),F.z-O*Q)}else F.set(K.x,K.y+.51+.004*es(a*19),K.z+.065),V.set(K.x+.032+.6*o.turn,K.y+.113+.455*o.look,K.z-.382);k.fov=70,k.near=.026}else if(o.crew){let K=o.deployed?Ci((a-y)/1.37):0,W=n.group.position,O=xp(0,.94-k.aspect)*1.85,Q=W.x*K,dt=-1.06+(W.z+1.1)*K;F.set(Q-1.43+.38*K+.15*es(a*.71),2.39-.37*K+O*.39,dt-3.18+1.4*K-O),V.set(Q*.89,1.43+K*.023,dt-.062),k.fov=35+O*7,k.near=.056}else if(o.mode==="drive")F.set(0,3.54,7.4),V.set(0,1.16,-7.8),k.fov=57,k.near=.14;else{let K=o.demo?1-Ci((a-.22)/2.04)+Ci((a-12.1)/2.6):.105,W=es(a*.43)*.27;F.set(-1.71-1.7*K+W,2.03+.58*K,-3.33-2.72*K),V.set(-.075,1.395-.32*K,-1.03+.96*K),k.fov=37,k.near=.074}k.position.copy(Z.localToWorld(F)),G.copy(Z.localToWorld(V)),k.lookAt(G),k.updateProjectionMatrix(),k.updateMatrixWorld(),o.marks=r.map(({part:K})=>(B.set(0,.104,0),K.localToWorld(B).project(k),[(1+B.x)*50,(1-B.y)*50,B.z]))}return{sim:t,p:e,state:o,view:tt,update:P,act:R,bot:n}}var me=i=>document.getElementById(i),nh=[...document.querySelectorAll(".mark")],Sg=[...document.querySelectorAll(".panelButton")],ac=new Set,po=i=>ac.has(i),rh=yg(),on=wg(rh),It=on.state,ju=["Left intake","Nose plate","Right intake"],Es=!1,bp=!1,Mp=!1,go=!1,Cs=!1,Qu=new URLSearchParams(location.search),V4=wp(),ur=Sp(me,It,lc,Qu),xo,th,ih=!1,_p=0,eh=0,Xe=(i,t)=>{me(i).textContent!==String(t)&&(me(i).textContent=t)};function lc(){if(!bp){bp=!0,Es=!0;try{rh.start()}catch{Es=!1}Xe("sound",Es?"Sound on":"Sound off")}}function mo(){ih||(ih=!0,xo=vg(me("road"),on),xo.reset(),th?.dispose(),me("quality").hidden=!0,Xe("renderer","Lite"))}function G4(){if(new URLSearchParams(location.search).has("lite"))return mo();try{let i=document.createElement("canvas"),t=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!t)return mo();let e=t.getExtension("WEBGL_debug_renderer_info");if(e&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(t.getParameter(e.UNMASKED_RENDERER_WEBGL)))return mo();i.addEventListener("webglcontextlost",mo),th=new Ul({canvas:i,context:t,antialias:!1,alpha:!1}),th.setSize(innerWidth,innerHeight,!1),xo=cg(me("road"),th,on),xo.reset(on.sim)}catch{mo()}}function Mn(i){lc(),Cs=!1,It.crew&&i==="reset"?on.act("standby"):It.crew&&i==="cycle"?on.act("drive"):It.pilot&&i==="reset"?(on.act("restart"),on.act("pilot")):It.pilot&&typeof i=="number"?on.act("strike"):i==="try"||i==="reset"?(on.act("restart"),on.act("camera"),i==="try"&&on.act("repair")):i==="cycle"?on.act(It.mode==="drive"?"camera":"drive"):typeof i=="number"?(It.mode==="drive"&&on.act("camera"),on.act(i),on.act("repair")):on.act(i),Xe("status",i==="demo"?"Replaying demo":i==="cycle"&&It.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+ju[It.idx]:"Switching view")}me("sound").onclick=()=>{if(!bp){lc();return}Es=!Es,rh.mute(!Es),Xe("sound",Es?"Sound on":"Sound off")};me("deploy").onclick=()=>Mn("deploy");me("pilot").onclick=()=>Mn("pilot");me("replay").onclick=()=>Mn("demo");me("reset").onclick=()=>Mn("reset");me("eye").onclick=()=>Mn("camera");me("exit").onclick=()=>Mn("cycle");me("look").onclick=()=>{if(It.pilot)return Mn("center");lc(),Cs=!Cs};var Tg=-1/0;me("primary").onpointerdown=i=>{i.pointerType!=="touch"||!It.pilot||It.mode!=="eyes"||It.done||(i.preventDefault(),Tg=performance.now(),Mn("strike"))};me("primary").onclick=i=>{i.detail&&performance.now()-Tg<650||(It.crew?Mn(It.done?"standby":"deploy"):It.pilot?Mn(It.mode==="drive"?"pilot":It.done?"drive":"strike"):It.demo||It.mode==="drive"&&It.done?Mn("try"):It.mode==="drive"?Mn("camera"):It.done?Mn("drive"):Mn("repair"))};for(let i of[nh,Sg])i.forEach((t,e)=>t.onclick=()=>Mn(e));me("road").onclick=i=>{if(It.pilot||It.crew)return;if(It.demo){Mn("try");return}if(It.mode==="drive"||It.done)return;if(Cs){Cs=!1;return}let t=i.clientX/innerWidth*100,e=i.clientY/innerHeight*100,n=1/0,r=It.idx;for(let[s,[o,a,l]]of(It.marks||[]).entries()){let c=Math.hypot((t-o)*innerWidth/innerHeight,e-a);l<1&&c<n&&(n=c,r=s)}n<21?Mn(r):Mn("strike")};var Ku={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let t=i.code;if(!(!Ku[t]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(t))&&!(t==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(ac.add(t),lc(),It.crew){let e={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[t];e&&Mn(e);return}if(It.pilot){let e={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[t];e&&Mn(e);return}It.mode==="drive"&&["left","right"].includes(Ku[t])||Ku[t]&&Mn(Ku[t])}});addEventListener("keyup",i=>ac.delete(i.code));addEventListener("blur",()=>{ac.clear(),ur.reset()});document.addEventListener("visibilitychange",()=>{Mp=document.hidden,rh.mute(Mp||!Es),ac.clear(),ur.reset(),eh=0});function H4(){let i;try{i=navigator.getGamepads?.()}catch{}let t=V4(i,It,Mn),e=ur.axes;go=t.connected;let n=(l,c)=>Number(po(l))-Number(po(c)),r=n("KeyD","KeyA")||e.dx||t.dx,s=n("KeyS","KeyW")||e.dy||t.dy,o=n("ArrowRight","ArrowLeft")||e.pan||t.pan,a=n("ArrowDown","ArrowUp")||e.tilt||t.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:po("Space")||t.hit,look:po("KeyW")||po("ArrowUp")||t.up||Cs?1:Math.max(0,-t.tilt),turn:t.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||po("ArrowUp")||t.gas,brake:s>.23||po("ArrowDown")||t.brake}}function W4(i){let t=ur.enabled;Xe("mode",i?"Manual drive":"Autodrive  /  "+(go?"Pad online":t?"Touch":"Manual bot")),Xe("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let e=It.target>=0,n=i?"You have the wheel":It.done?"Armor restored":It.notice>0?It.feedback:It.label+"  \xB7  "+(e?It.fix[It.idx]+"/3  \xB7  In reach":It.pitch<=.32?"Look down":It.range<.45?"Step closer":"Follow the orange dots");Xe("status",n),Xe("help",i?t?"Move stick up for gas, down to brake":go?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":It.done?"Take the wheel or reset to practice again":t?(ur.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":go?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),Xe("primary",i?"Pilot 42":It.done?"Drive":"Hammer"),me("primary").disabled=!1,me("primary").classList.toggle("armed",e&&!It.done&&!i),me("primary").classList.toggle("swing",It.hit>.48),me("eye").hidden=me("stations").hidden=!0,me("look").hidden=i,me("exit").hidden=i||It.done,Xe("look","Center");let r=me("pointer").style;r.left=50+It.x*53+"%",r.top=50+It.z*23+"%",r.transform="translate(-50%,-50%) rotate("+It.yaw+"rad)",qn.forEach(([s,o],a)=>{let l=me("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=It.fix[a]===3?"fixed":a===It.target?"hot":""}),me("scope").hidden=i}function X4(){me("scope").hidden=me("stations").hidden=me("eye").hidden=me("look").hidden=!0,me("exit").hidden=me("reset").hidden=!1,me("primary").disabled=!1;for(let i of nh)i.hidden=!0;Xe("primary",It.done?"Reset track":It.deployed?"Recall 42":"Deploy 42"),Xe("exit","Drive"),Xe("view","42   /   Exterior"),Xe("mode","Autodrive  /  "+(It.deployed?It.done?"All clear":"Repairing":"Standby")),Xe("status",It.done?"42  /  Armor restored":It.deployed?It.label+"  \xB7  "+(It.moving?"Crawling":It.fix[It.idx]===3?"Repaired":It.fix[It.idx]+" / 3 hits"):"42 ready  /  "+(3-It.fix.filter(i=>i===3).length)+" panels left"),Xe("help",It.done?"Drive or reset the repair loop":go?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function q4(){let i=It.mode==="drive",t=It.mode==="eyes",e=It.fix.filter(r=>r===3).length;if(ur.refresh(),document.body.classList.toggle("crew",It.crew),me("deploy").hidden=It.crew||It.done&&It.pilot,Xe("pilot","Pilot 42"),Xe("reset","Reset"),me("pilot").hidden=It.pilot,me("layout").hidden=!(It.pilot&&ur.enabled),me("quality").href=It.pilot?"?lite=1&pilot=1"+(ur.enabled?"&layout="+ur.layout:""):It.crew?"?lite=1&crew=1":"?lite=1",Xe("hp",on.p.hp),Xe("repaired",e+" / 3 repaired"),me("bar").firstElementChild.style.cssText="width:"+on.p.hp+"%;background:"+(It.done?"var(--mint)":"var(--orange)"),Xe("mph",Math.round(on.p.v*2.237)),Xe("lap","Loop "+String(It.loop).padStart(2,"0")+"  \xB7  "+Math.floor(It.distance)+" / 900 m"),It.crew){X4();return}if(It.pilot){me("reset").hidden=!1,Xe("exit","Drive");for(let r of nh)r.hidden=!0;W4(i);return}me("scope").hidden=!0;let n=It.fix[It.idx]<3?It.idx:It.fix.findIndex(r=>r<3);Xe("mode",It.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),Xe("view",t?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),Xe("status",It.done?"Armor restored":i?"You have the wheel":It.look>.55?"Road ahead":It.label+"   /   "+(It.moving?"Moving":It.fix[It.idx]===3?"Repaired":It.fix[It.idx]+" of 3 strikes")),Xe("help",It.demo?"Click Start repair to fix the first panel.":i?go?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":It.done?"All panels repaired. Take the wheel or reset.":go?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),Xe("primary",It.demo||i&&It.done?"Start repair":i?"Pilot 42":It.done?"Drive":It.busy?"Repairing\u2026":"Repair "+ju[n]),me("primary").disabled=!!(It.busy&&!It.demo&&!i&&!It.done),me("eye").hidden=i||It.demo,me("look").hidden=!t||It.demo,me("exit").hidden=i||It.done||It.demo,me("reset").hidden=It.demo,me("stations").hidden=It.demo||i||It.done,Xe("look",Cs?"Look down":"Look up"),Xe("eye",t?"Exterior":"Bot view"),Xe("exit","Drive"),me("primary").classList.remove("armed","swing"),Sg.forEach((r,s)=>{r.textContent=ju[s]+"  "+(It.fix[s]===3?"\u2713":It.fix[s]+"/3"),r.className="panelButton "+(It.fix[s]===3?"fixed":s===It.idx?"active":""),r.disabled=It.fix[s]===3}),nh.forEach((r,s)=>{let[o,a,l]=It.marks?.[s]||[0,0,2];r.hidden=i||It.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||It.fix[s]===3||It.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===It.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+It.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+ju[s]))})}function Ag(i){let t=eh?(i-eh)*.001:.016;if(eh=i,!Mp){ih||(_p=t>.18?_p+1:0,(_p>=3||t>1.5)&&mo());let e=H4(),n=Math.min(.24,Math.max(.001,t));do{let r=Math.min(.05,n);on.update(r,e),n-=r,(It.wrapped||It.time<.07)&&(Cs=!1,xo.replay())}while(n>1e-5);try{xo.draw(on.sim,on.p,Math.min(t,.064),0)}catch(r){if(ih)throw r;mo(),xo.draw(on.sim,on.p,.016,0)}q4(),me("load").hidden=!0}requestAnimationFrame(Ag)}Qu.has("pilot")||Qu.has("layout")?on.act("pilot"):Qu.has("crew")&&on.act("standby");me("load").querySelector("a").href=It.pilot?"?lite=1&pilot=1"+(ur.enabled?"&layout="+ur.layout:""):It.crew?"?lite=1&crew=1":"?lite=1";G4();requestAnimationFrame(Ag);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
