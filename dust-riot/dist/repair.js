(()=>{function up(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(p=>p?.connected),a=o.find(p=>/8bitdo|pro 2/i.test(p.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],p=>p.pressed||p.value>.52),u=p=>c[p]&&!i[p],f=t(a?.axes[0]),m=t(a?.axes[1]),h=t(a?.axes[2]),d=t(a?.axes[3]),v=c[14]?-1:c[15]?1:f,x=c[12]?-1:c[13]?1:m;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=v<-.65,c[18]=v>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:v,dy:x,pan:h,tilt:d,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function hp(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let x of u)x();a=null}for(let[x,p,b]of[["walk","dx","dy"],["aim","pan","tilt"]]){let M=function(){y=null,c[p]=c[b]=0,g.style.transform=""},A=function(T){if(y!==T.pointerId)return;let _=S.getBoundingClientRect(),w=_.width*.36,E=T.clientX-_.left-_.width/2,R=T.clientY-_.top-_.height/2,C=w/Math.max(w,Math.hypot(E,R));c[p]=E*C/w,c[b]=R*C/w,g.style.transform="translate("+E*C+"px,"+R*C+"px)"},S=i(x),g=S.firstElementChild,y;u.push(M),S.onpointerdown=T=>{y==null&&(T.preventDefault(),t(),y=T.pointerId,S.setPointerCapture?.(y),A(T))},S.onpointermove=A,S.onpointerup=S.onpointercancel=S.onlostpointercapture=T=>{T.pointerId===y&&M()}}let m=i("road");m.onpointerdown=x=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:x.pointerId,x:x.clientX,y:x.clientY},m.setPointerCapture?.(x.pointerId))},m.onpointermove=x=>{if(a?.id!==x.pointerId)return;let p=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(x.clientX-a.x)*p,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(x.clientY-a.y)*p)),a.x=x.clientX,a.y=x.clientY},m.onpointerup=m.onpointercancel=m.onlostpointercapture=x=>{a?.id===x.pointerId&&(a=null)};function h(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],h();try{localStorage.setItem("dust.repair.layout",o)}catch{}},h();let d="";function v(){let x=e.pilot?e.mode:"guided";d!==x&&(f(),d=x,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",x==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=x==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:v,reset:f,enabled:l,get layout(){return o}}}function qi(i,e){return 7+3.55*Math.sin(i*.013-e*.74+.6*Math.sin(i*.021+e*.22))+1.36*Math.sin(i*.047+e*1.09+1.1)+.64*Math.cos(i*.103-e*1.63)+.37*Math.sin(i*.28+e*1.52)}var xo=(i,e)=>-.055*qi(i,e),ac=`
 float swash(float s,float t){
  return 7.+3.55*sin(s*.013-t*.74+.6*sin(s*.021+t*.22))+
   1.36*sin(s*.047+t*1.09+1.1)+.64*cos(s*.103-t*1.63)+.37*sin(s*.28+t*1.52);
 }
 float waterY(float s,float t){return -.055*swash(s,t);}
`;function rg(i){let e=[347,1644,2303,3444,4754,5328,6388,7691,8526,9422,10770,11431],t=[];function n(r,s,o,a=!1){t.push({s:r,d:i?-1:s,n:o,hostile:a,seed:r*13+(s>0?1:0)})}n(22,-1,5),i||n(35,1,5),n(78,1,4),n(185,-1,5);for(let r=0;r<12;r++){let s=r*1e3,o=r%2?-1:1;r&&n(s+112,o,4);let a=r%3!==1;n(a?e[r]-3:s+321+r*79%127,-o,4+r%3,a),n(a?s+630+r*47%125:e[r]-3,o,3+r%4,!a),n(s+978,-o,6),i||n(s+965,o,4)}return t.sort((r,s)=>r.s-s.s)}var Ts=[!1,!0].map(i=>{let e=rg(i),t=[];for(let n of e){let{s:r,d:s,n:o,seed:a}=n;for(let l=0;l<o;l++)t.push({type:0,s:r+l*1.65,d:s,q:1.95+.45*Math.sin(l*17+a),seed:a+l,hostile:n.hostile&&!l});t.push({type:1,s:r-2.6,d:s,q:2.9,seed:a}),o>4&&t.push({type:1,s:r+o*1.65+1,d:s,q:2.75,seed:a+3}),t.push({type:3,s:r-.97,d:s,q:1.21,seed:a,hostile:n.hostile})}for(let n=0;n<147;n++){let r=62+n*81+n*17%31;e.some(s=>r>=s.s-8&&r<=s.s+16)||Math.abs(r-1e3*Math.round(r/1e3))<9||t.push({type:2,s:r,d:i||n%2?-1:1,q:1.72+n*23%14*.37,seed:n})}return{camps:e,pieces:t.sort((n,r)=>n.s-r.s),ambushes:e.filter(n=>n.hostile)}});var sg=["twin","heavy","rocket","twin","heavy"],Tr=i=>sg[i]||"twin";var dp=i=>Tr(i.model)==="rocket"?1:36;function Oa(i){return Tr(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var og=.127;var _4=.62+og;var mp=[.521,.772,1.877,.688,1.892,1.33,.68],ag=[.353,.624,1.952,.63,1.963,1.01,.79],lg=[.545,1.012,1.95,.842,1.952,1.4,.65],cg=[.521,.958,2.062,.937,2.065,1.39,.91],gp=[.57,.816,1.963,.665,1.982,1.61,.79];function Qr(i,e,t,n,r,s){let o=Math.cos(n),a=Math.sin(n),l=e-i*(o*1.123-a*1.48),c=t+i*(a*1.123+o*1.48),u=[0,e-i*(.021*o+.279*a),t+i*(.021*a-.279*o)],f=[[-.448*i,e,t],u,[.448*i,e,t]];return{size:i,offset:[0,l,c],angle:n,points:f,roof:r,tail:s}}var fg=Qr(.78,1.109,-1.421,.061,2.36,mp),ug=Qr(.78,1.041,-1.421,.199,2.21,mp),hg=Qr(.69,1.354,-1.423,.222,2.48,ag),dg=Qr(.815,1.115,-1.501,.143,2.1,lg),pp=Qr(.86,1.326,-1.506,.088,2.273,cg),pg=Qr(.93,1.217,-1.48,.021,2.168,gp),mg=Qr(.93,1.217,-1.48,.021,2.168,[.595,.88,2.28,.683,2.322,1.12,.695]),gg=Qr(1,1.123,-1.48,0,2.1,gp);function Ar(i=3,e=2){return i===0?e===1||e===3?ug:fg:i===1?hg:i===2?dg:[mg,pp,gg,pg,pp][e]}var lc=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var xg=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function xp(i){return[i,...xg.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var vo=[16735235,40959,16759809,16716581,13511935,63642];var Cs=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],yp=xp(Cs),Vn=12e3;var{sin:vn,cos:As,abs:ka,atan:W4,exp:X4,max:vg,min:Va}=Math,Oe=(i,e,t)=>vg(e,Va(i,t));function es(i){return i=Oe(i,0,1),i*i*(3-2*i)}var Ui=i=>es(Va((i-3920)/260,(6110-i)/260)),tn=i=>9.64+.55*vn(i/131)+.32*vn(i/64)+Ui(i)*1.2-.79*es(Va((i-6e3)/250,(8050-i)/240)),Es=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],fc=new Float32Array(Vn+1);function vp(i){if(!i||i===Es.length-1)return 0;let[e,t]=Es[i],[n,r]=Es[i-1],[s,o]=Es[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Es.length;i++){let[e,t]=Es[i-1],[n,r]=Es[i],s=n-e,o=vp(i-1)*s,a=vp(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;fc[l]=t+(r-t)*es(c)+c*(1-c)*(o*(1-c)-a*c)}}function vt(i){if(i<=0||i>=Vn)return 0;let e=Math.floor(i);return fc[e]+(i-e)*(fc[e+1]-fc[e])}var Yi=i=>(vt(i+2)-vt(i-2))*.25,Li=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],cc=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],qn=[];function Di(i,e,t){qn.push({s:i,x:vt(i)+e,kind:t})}Di(65,-2.65,"nitro");Di(65,2.65,"shield");for(let i=0;i<Li.length;i++){let[e]=Li[i],t=i%2?1:-1,n=Li[i+1]?.[0]??Vn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(Di(e+25,s,cc[i%3]),i%4===2&&Di(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);Di(o,-a,cc[(i+1)%3]),Di(o,a,cc[3+[2,3,1,0,1,3][i%6]])}i+1<Li.length&&r>270&&Di(n-76,-t*(i%4===1?.25:2.8),cc[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;qn.every(t=>ka(t.s-e)>14)&&Li.every(t=>ka(t[0]-e)>22)&&Di(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(qn.some(r=>ka(r.s-n)<14)||Li.some(r=>n>=r[0]-13&&n<r[0]+48))){Di(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Di(87,-1.2,"fury");Di(245,0,"fury");var za=qn.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<za.length;i++){let e=Math.round((za[i]+za[i-1])/2);if(!(za[i]-za[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(qn.some(r=>ka(r.s-n)<18)||Li.some(r=>n>=r[0]-15&&n<r[0]+70))){Di(n,0,"fury");break}}}qn.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var uc=new Float32Array(Vn+1);for(let[i,e,t]of Li)for(let n=-t;n<=t;n++)uc[i+n]=e*.5*(1+As(n*Math.PI/t));function yg(i){let e=Math.floor(i);return(i>0&&i<Vn?uc[e]+(i-e)*(uc[e+1]-uc[e]):0)+(1-Ui(i))*(3.5*vn(i*.011)+1.3*vn(i*.023)+.28*vn(i*.047))+.19*vn(i*.031)}var ju=!1;function _g(i,e){ju=i.beach=!!e,i.throws=[],i.launched=0;for(let t of i.list)t.y=De(t.x,t.s);return i}function De(i,e){let t=i-vt(e),n=ka(t);if(ju){if(t>=0)return-Va(.99,t*.055);let d=es((n-18)/66);return Va(42,n)*.055+es(n/12)*(.07*vn(e*.29+i*.43)+.05*vn(e*.087-i*.63))+d*(14+5*vn(i*.103+e*.037)+7*As(e*.057-i*.046)+1.8*vn(i*.53+e*.07))}if(n>=240)return 0;let r=1-Ui(e),s=0;if(n<84){s=yg(e)+r*(t*.019*vn(e*.026)+.067*vn(e*.095+i*.22)+.028*As(e*.159-i*.16));let d=es((n-tn(e)+1.1)/51);if(d&&(s+=d*(13+8*vn(e/48+i/26)+3*vn(i/11+e/17)+6*As(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*vn(.024*e-.013*i)+.15*vn(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*As(e*.052+i*.017),l=.058*i-.019*e+.81*vn(.018*i+.027*e),c=vn(o+.24*As(2*o)+.065*vn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=vn(l*.73+vn(o)*1.23),m=1.1-1.09*Math.sqrt(f*f+.018),h=1.7+(.09+.91*r)*(u*(16.8+6.5*As(a))+5.2*vn(a*.73)+2.3*vn(.041*i+.023*e)+m*(2.3+2.8*u));return n<84?s+es((n-20)/64)*(h-s):h*(1-es((n-120)/120))}var bg=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function Mg(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||bg[i],model:n,bot:!e.name,x:s,s:r,y:De(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:dp({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function _p(i=[],e=!1){ju=!1;let t=e?1:Oe(i.length,2,10),n=Array.from({length:t},(r,s)=>Mg(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),_g({t:e?0:-3.2,test:e,list:n,spent:[]},!1)}var{sin:Qu,cos:wg,hypot:eh,abs:bp,min:Ga,max:nh}=Math,Yn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],th=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function Sg(i,e){let t=th.findIndex(l=>l[0]>=e),[n,r]=th[t-1],[s,o]=th[t],a=Oe((.39-bp(i))*10,0,1)*Oe(Ga(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*nh(0,1-bp(e-.11)*6)}function Mp(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=Ga(2,r+1))}function c(u,f,m,h){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Oe(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let d=Qu(i.yaw),v=wg(i.yaw),x=f.dx||0,p=f.dy||0,b=.78*u/nh(1,eh(x,p)),S=Oe(i.z+b*(d*x+v*p),-1.66,1.52),g=.58-.16*Oe(Ga(S+.44,1.53-S)*3,0,1),y=Oe(i.x+b*(v*x-d*p),-g,g),M=Ga(1,eh(y-i.x,S-i.z)/b);i.x=y,i.z=S,i.moving=M>.03,i.notice-=u;let A=y+d*.364+v*.038,T=S-v*.364+d*.038,_=1/0;for(let[w,[E,R]]of Yn.entries()){let C=eh(E-A,R-T);i.fix[w]<3&&C<_&&(_=C,i.idx=w)}return i.target=_<=.198&&i.pitch>.32?i.idx:-1,i.label=Yn[i.idx][2],i.range=_,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=Ga(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:nh(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*M*Qu(24*m)+.003*Qu(m*19),h.group.position.set(y,Sg(y,S)+i.bob,S),h.group.rotation.y=-i.yaw,h.group.scale.setScalar(1),h.group.visible=!0,h.update(m,i.hit,!0,M),M}return{init:o,stop:a,center:s,strike:l,walk:c}}var t0=0,zh=1,n0=2;var wl=1,i0=2,mr=3,Qi=0,Hn=1,Ct=2,Br=0,Us=1,di=2,kh=3,Vh=4,r0=5,ls=100,s0=101,o0=102,a0=103,l0=104,c0=200,f0=201,u0=202,h0=203,Gc=204,Hc=205,d0=206,p0=207,m0=208,g0=209,x0=210,v0=211,y0=212,_0=213,b0=214,bf=0,Mf=1,wf=2,Fs=3,Sf=4,Tf=5,Af=6,Ef=7,Cf=0,M0=1,w0=2,Or=0,S0=1,T0=2,A0=3,E0=4,C0=5,R0=6,I0=7;var Gh=300,Ws=301,Xs=302,Qo=303,Rf=304,Sl=306,un=1e3,as=1001,ur=1002,hi=1003,P0=1004;var Tl=1005;var kt=1006,If=1007;var dn=1008,Hh=1008,er=1009,Wh=1010,Xh=1011,ea=1012,Pf=1013,gr=1014,tr=1015,ta=1016,Df=1017,Lf=1018,na=1020,qh=35902,Yh=35899,Zh=1021,Jh=1022,si=1023,Oo=1026,ia=1027,xr=1028,Uf=1029,Al=1030,Ff=1031;var Nf=1033,El=33776,Cl=33777,Rl=33778,Il=33779,Bf=35840,Of=35841,zf=35842,kf=35843,Vf=36196,Gf=37492,Hf=37496,Wf=37808,Xf=37809,qf=37810,Yf=37811,Zf=37812,Jf=37813,$f=37814,Kf=37815,jf=37816,Qf=37817,eu=37818,tu=37819,nu=37820,iu=37821,ru=36492,su=36494,ou=36495,au=36283,lu=36284,cu=36285,fu=36286;var rl=2300,Wc=2301,kc=2302,Ph=2400,Dh=2401,Lh=2402;var D0=3200,L0=3201;var uu=0,U0=1,nr="",$t="srgb",Ns="srgb-linear",sl="linear",Qt="srgb";var Ls=7680;var Uh=519,F0=512,N0=513,B0=514,$h=515,O0=516,z0=517,k0=518,V0=519,Xc=35044,Dt=35048;var Kh="300 es",ji=2e3,ol=2001;var Fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wp=1234567,el=Math.PI/180,zo=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function jh(i,e){return(i%e+e)%e}function Tg(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ag(i,e,t){return i!==e?(t-i)/(e-i):0}function tl(i,e,t){return(1-t)*i+t*e}function Eg(i,e,t,n){return tl(i,e,1-Math.exp(-t*n))}function Cg(i,e=1){return e-Math.abs(jh(i,e*2)-e)}function Rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dg(i,e){return i+Math.random()*(e-i)}function Lg(i){return i*(.5-Math.random())}function Ug(i){i!==void 0&&(wp=i);let e=wp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fg(i){return i*el}function Ng(i){return i*zo}function Bg(i){return(i&i-1)===0&&i!==0}function Og(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),m=o((e-n)/2),h=s((n-e)/2),d=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*f,l*m,a*c);break;case"YZY":i.set(l*m,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*m,a*u,a*c);break;case"XZX":i.set(a*u,l*d,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*d,a*c);break;case"ZYZ":i.set(l*d,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qs={DEG2RAD:el,RAD2DEG:zo,generateUUID:Lr,clamp:Et,euclideanModulo:jh,mapLinear:Tg,inverseLerp:Ag,lerp:tl,damp:Eg,pingpong:Cg,smoothstep:Rg,smootherstep:Ig,randInt:Pg,randFloat:Dg,randFloatSpread:Lg,seededRandom:Ug,degToRad:Fg,radToDeg:Ng,isPowerOfTwo:Bg,ceilPowerOfTwo:Og,floorPowerOfTwo:zg,setQuaternionFromProperEuler:kg,normalize:jt,denormalize:Ki},qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],m=s[o+0],h=s[o+1],d=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=m,e[t+1]=h,e[t+2]=d,e[t+3]=v;return}if(f!==v||l!==m||c!==h||u!==d){let x=1-a,p=l*m+c*h+u*d+f*v,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let y=Math.sqrt(S),M=Math.atan2(y,p*b);x=Math.sin(x*M)/y,a=Math.sin(a*M)/y}let g=a*b;if(l=l*x+m*g,c=c*x+h*g,u=u*x+d*g,f=f*x+v*g,x===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],m=s[o+1],h=s[o+2],d=s[o+3];return e[t]=a*d+u*f+l*h-c*m,e[t+1]=l*d+u*m+c*f-a*h,e[t+2]=c*d+u*h+a*m-l*f,e[t+3]=u*d-a*f-l*m-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),m=l(n/2),h=l(r/2),d=l(s/2);switch(o){case"XYZ":this._x=m*u*f+c*h*d,this._y=c*h*f-m*u*d,this._z=c*u*d+m*h*f,this._w=c*u*f-m*h*d;break;case"YXZ":this._x=m*u*f+c*h*d,this._y=c*h*f-m*u*d,this._z=c*u*d-m*h*f,this._w=c*u*f+m*h*d;break;case"ZXY":this._x=m*u*f-c*h*d,this._y=c*h*f+m*u*d,this._z=c*u*d+m*h*f,this._w=c*u*f-m*h*d;break;case"ZYX":this._x=m*u*f-c*h*d,this._y=c*h*f+m*u*d,this._z=c*u*d-m*h*f,this._w=c*u*f+m*h*d;break;case"YZX":this._x=m*u*f+c*h*d,this._y=c*h*f+m*u*d,this._z=c*u*d-m*h*f,this._w=c*u*f-m*h*d;break;case"XZY":this._x=m*u*f-c*h*d,this._y=c*h*f-m*u*d,this._z=c*u*d+m*h*f,this._w=c*u*f+m*h*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],m=n+a+f;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,m=Math.sin(t*u)/c;return this._w=o*f+this._w*m,this._x=n*f+this._x*m,this._y=r*f+this._y*m,this._z=s*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ih.copy(this).projectOnVector(e),this.sub(ih)}reflect(e){return this.sub(ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new X,Sp=new mn,bt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],m=n[2],h=n[5],d=n[8],v=r[0],x=r[3],p=r[6],b=r[1],S=r[4],g=r[7],y=r[2],M=r[5],A=r[8];return s[0]=o*v+a*b+l*y,s[3]=o*x+a*S+l*M,s[6]=o*p+a*g+l*A,s[1]=c*v+u*b+f*y,s[4]=c*x+u*S+f*M,s[7]=c*p+u*g+f*A,s[2]=m*v+h*b+d*y,s[5]=m*x+h*S+d*M,s[8]=m*p+h*g+d*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,m=a*l-u*s,h=c*s-o*l,d=t*f+n*m+r*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=f*v,e[1]=(r*c-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=m*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rh.makeScale(e,t)),this}rotate(e){return this.premultiply(rh.makeRotation(-e)),this}translate(e,t){return this.premultiply(rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rh=new bt;function Qh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function G0(){let i=ko("canvas");return i.style.display="block",i}var Tp={};function Vo(i){i in Tp||(Tp[i]=!0,console.warn(i))}function H0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ap=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Qt&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qt&&(r.r=Bo(r.r),r.g=Bo(r.g),r.b=Bo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?sl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:e,whitePoint:n,transfer:sl,toXYZ:Ap,fromXYZ:Ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:Qt,toXYZ:Ap,fromXYZ:Ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var Nt=Vg();function Ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yo,qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yo===void 0&&(yo=ko("canvas")),yo.width=e.width,yo.height=e.height;let r=yo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=yo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ur(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ur(t[n]/255)*255):t[n]=Ur(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gg=0,Go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sh(r[o].image)):s.push(sh(r[o]))}else s=sh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hg=0,oh=new X,$n=class i extends Fr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=as,r=as,s=kt,o=dn,a=si,l=er,c=i.DEFAULT_ANISOTROPY,u=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Lr(),this.name="",this.source=new Go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Gh;$n.DEFAULT_ANISOTROPY=1;var Ht=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],m=l[1],h=l[5],d=l[9],v=l[2],x=l[6],p=l[10];if(Math.abs(u-m)<.01&&Math.abs(f-v)<.01&&Math.abs(d-x)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+v)<.1&&Math.abs(d+x)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,g=(h+1)/2,y=(p+1)/2,M=(u+m)/4,A=(f+v)/4,T=(d+x)/4;return S>g&&S>y?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=M/n,s=A/n):g>y?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=M/r,s=T/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=A/s,r=T/s),this.set(n,r,s,t),this}let b=Math.sqrt((x-d)*(x-d)+(f-v)*(f-v)+(m-u)*(m-u));return Math.abs(b)<.001&&(b=1),this.x=(x-d)/b,this.y=(f-v)/b,this.z=(m-u)/b,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends Fr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new $n(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Go(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends Yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},al=class extends $n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hi,this.minFilter=hi,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zc=class extends $n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hi,this.minFilter=hi,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zi):Zi.fromBufferAttribute(s,o),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dc.copy(n.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ha),pc.subVectors(this.max,Ha),_o.subVectors(e.a,Ha),bo.subVectors(e.b,Ha),Mo.subVectors(e.c,Ha),ts.subVectors(bo,_o),ns.subVectors(Mo,bo),Rs.subVectors(_o,Mo);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Rs.z,Rs.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Rs.z,0,-Rs.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Rs.y,Rs.x,0];return!ah(t,_o,bo,Mo,pc)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,_o,bo,Mo,pc))?!1:(mc.crossVectors(ts,ns),t=[mc.x,mc.y,mc.z],ah(t,_o,bo,Mo,pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Er=[new X,new X,new X,new X,new X,new X,new X,new X],Zi=new X,dc=new hr,_o=new X,bo=new X,Mo=new X,ts=new X,ns=new X,Rs=new X,Ha=new X,pc=new X,mc=new X,Is=new X;function ah(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Is.fromArray(i,s);let a=r.x*Math.abs(Is.x)+r.y*Math.abs(Is.y)+r.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Wg=new hr,Wa=new X,lh=new X,dr=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wa.subVectors(e,this.center);let t=Wa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Wa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wa.copy(e.center).add(lh)),this.expandByPoint(Wa.copy(e.center).sub(lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cr=new X,ch=new X,gc=new X,is=new X,fh=new X,xc=new X,uh=new X,Ho=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cr.copy(this.origin).addScaledVector(this.direction,t),Cr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ch.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),is.copy(this.origin).sub(ch);let s=e.distanceTo(t)*.5,o=-this.direction.dot(gc),a=is.dot(this.direction),l=-is.dot(gc),c=is.lengthSq(),u=Math.abs(1-o*o),f,m,h,d;if(u>0)if(f=o*l-a,m=o*a-l,d=s*u,f>=0)if(m>=-d)if(m<=d){let v=1/u;f*=v,m*=v,h=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;else m=-s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;else m<=-d?(f=Math.max(0,-(-o*s+a)),m=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+m*(m+2*l)+c):m<=d?(f=0,m=Math.min(Math.max(-s,-l),s),h=m*(m+2*l)+c):(f=Math.max(0,-(o*s+a)),m=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+m*(m+2*l)+c);else m=o>0?-s:s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ch).addScaledVector(gc,m),h}intersectSphere(e,t){Cr.subVectors(e.center,this.origin);let n=Cr.dot(this.direction),r=Cr.dot(Cr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(s=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(s=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-m.z)*f,l=(e.max.z-m.z)*f):(a=(e.max.z-m.z)*f,l=(e.min.z-m.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cr)!==null}intersectTriangle(e,t,n,r,s){fh.subVectors(t,e),xc.subVectors(n,e),uh.crossVectors(fh,xc);let o=this.direction.dot(uh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let l=a*this.direction.dot(xc.crossVectors(is,xc));if(l<0)return null;let c=a*this.direction.dot(fh.cross(is));if(c<0||l+c>o)return null;let u=-a*is.dot(uh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,m,h,d,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,m,h,d,v,x)}set(e,t,n,r,s,o,a,l,c,u,f,m,h,d,v,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=m,p[3]=h,p[7]=d,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/wo.setFromMatrixColumn(e,0).length(),s=1/wo.setFromMatrixColumn(e,1).length(),o=1/wo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let m=o*u,h=o*f,d=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+d*c,t[5]=m-v*c,t[9]=-a*l,t[2]=v-m*c,t[6]=d+h*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*u,h=l*f,d=c*u,v=c*f;t[0]=m+v*a,t[4]=d*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-d,t[6]=v+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*u,h=l*f,d=c*u,v=c*f;t[0]=m-v*a,t[4]=-o*f,t[8]=d+h*a,t[1]=h+d*a,t[5]=o*u,t[9]=v-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*u,h=o*f,d=a*u,v=a*f;t[0]=l*u,t[4]=d*c-h,t[8]=m*c+v,t[1]=l*f,t[5]=v*c+m,t[9]=h*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,h=o*c,d=a*l,v=a*c;t[0]=l*u,t[4]=v-m*f,t[8]=d*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+d,t[10]=m-v*f}else if(e.order==="XZY"){let m=o*l,h=o*c,d=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=m*f+v,t[5]=o*u,t[9]=h*f-d,t[2]=d*f-h,t[6]=a*u,t[10]=v*f+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xg,e,qg)}lookAt(e,t,n){let r=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),rs.crossVectors(n,yi),rs.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),rs.crossVectors(n,yi)),rs.normalize(),vc.crossVectors(yi,rs),r[0]=rs.x,r[4]=vc.x,r[8]=yi.x,r[1]=rs.y,r[5]=vc.y,r[9]=yi.y,r[2]=rs.z,r[6]=vc.z,r[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],m=n[9],h=n[13],d=n[2],v=n[6],x=n[10],p=n[14],b=n[3],S=n[7],g=n[11],y=n[15],M=r[0],A=r[4],T=r[8],_=r[12],w=r[1],E=r[5],R=r[9],C=r[13],I=r[2],F=r[6],L=r[10],z=r[14],O=r[3],Q=r[7],B=r[11],G=r[15];return s[0]=o*M+a*w+l*I+c*O,s[4]=o*A+a*E+l*F+c*Q,s[8]=o*T+a*R+l*L+c*B,s[12]=o*_+a*C+l*z+c*G,s[1]=u*M+f*w+m*I+h*O,s[5]=u*A+f*E+m*F+h*Q,s[9]=u*T+f*R+m*L+h*B,s[13]=u*_+f*C+m*z+h*G,s[2]=d*M+v*w+x*I+p*O,s[6]=d*A+v*E+x*F+p*Q,s[10]=d*T+v*R+x*L+p*B,s[14]=d*_+v*C+x*z+p*G,s[3]=b*M+S*w+g*I+y*O,s[7]=b*A+S*E+g*F+y*Q,s[11]=b*T+S*R+g*L+y*B,s[15]=b*_+S*C+g*z+y*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],m=e[10],h=e[14],d=e[3],v=e[7],x=e[11],p=e[15];return d*(+s*l*f-r*c*f-s*a*m+n*c*m+r*a*h-n*l*h)+v*(+t*l*h-t*c*m+s*o*m-r*o*h+r*c*u-s*l*u)+x*(+t*c*f-t*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+p*(-r*a*u-t*l*f+t*a*m+r*o*f-n*o*m+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],m=e[10],h=e[11],d=e[12],v=e[13],x=e[14],p=e[15],b=f*x*c-v*m*c+v*l*h-a*x*h-f*l*p+a*m*p,S=d*m*c-u*x*c-d*l*h+o*x*h+u*l*p-o*m*p,g=u*v*c-d*f*c+d*a*h-o*v*h-u*a*p+o*f*p,y=d*f*l-u*v*l-d*a*m+o*v*m+u*a*x-o*f*x,M=t*b+n*S+r*g+s*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=b*A,e[1]=(v*m*s-f*x*s-v*r*h+n*x*h+f*r*p-n*m*p)*A,e[2]=(a*x*s-v*l*s+v*r*c-n*x*c-a*r*p+n*l*p)*A,e[3]=(f*l*s-a*m*s-f*r*c+n*m*c+a*r*h-n*l*h)*A,e[4]=S*A,e[5]=(u*x*s-d*m*s+d*r*h-t*x*h-u*r*p+t*m*p)*A,e[6]=(d*l*s-o*x*s-d*r*c+t*x*c+o*r*p-t*l*p)*A,e[7]=(o*m*s-u*l*s+u*r*c-t*m*c-o*r*h+t*l*h)*A,e[8]=g*A,e[9]=(d*f*s-u*v*s-d*n*h+t*v*h+u*n*p-t*f*p)*A,e[10]=(o*v*s-d*a*s+d*n*c-t*v*c-o*n*p+t*a*p)*A,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*h-t*a*h)*A,e[12]=y*A,e[13]=(u*v*r-d*f*r+d*n*m-t*v*m-u*n*x+t*f*x)*A,e[14]=(d*a*r-o*v*r-d*n*l+t*v*l+o*n*x-t*a*x)*A,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*m+t*a*m)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,m=s*c,h=s*u,d=s*f,v=o*u,x=o*f,p=a*f,b=l*c,S=l*u,g=l*f,y=n.x,M=n.y,A=n.z;return r[0]=(1-(v+p))*y,r[1]=(h+g)*y,r[2]=(d-S)*y,r[3]=0,r[4]=(h-g)*M,r[5]=(1-(m+p))*M,r[6]=(x+b)*M,r[7]=0,r[8]=(d+S)*A,r[9]=(x-b)*A,r[10]=(1-(m+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=wo.set(r[0],r[1],r[2]).length(),o=wo.set(r[4],r[5],r[6]).length(),a=wo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ji.copy(this);let c=1/s,u=1/o,f=1/a;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=f,Ji.elements[9]*=f,Ji.elements[10]*=f,t.setFromRotationMatrix(Ji),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ji,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),m=(t+e)/(t-e),h=(n+r)/(n-r),d,v;if(l)d=s/(o-s),v=o*s/(o-s);else if(a===ji)d=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ol)d=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ji,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),m=-(t+e)/(t-e),h=-(n+r)/(n-r),d,v;if(l)d=1/(o-s),v=o/(o-s);else if(a===ji)d=-2/(o-s),v=-(o+s)/(o-s);else if(a===ol)d=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wo=new X,Ji=new Pt,Xg=new X(0,0,0),qg=new X(1,1,1),rs=new X,vc=new X,yi=new X,Cp=new Pt,Rp=new mn,Nn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],m=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rp.setFromEuler(this),this.setFromQuaternion(Rp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var ll=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yg=0,Ip=new X,So=new mn,Rr=new Pt,yc=new X,Xa=new X,Zg=new X,Jg=new mn,Pp=new X(1,0,0),Dp=new X(0,1,0),Lp=new X(0,0,1),Up={type:"added"},$g={type:"removed"},To={type:"childadded",child:null},hh={type:"childremoved",child:null},Wt=class i extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Nn,n=new mn,r=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new bt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis(Pp,e)}rotateY(e){return this.rotateOnAxis(Dp,e)}rotateZ(e){return this.rotateOnAxis(Lp,e)}translateOnAxis(e,t){return Ip.copy(e).applyQuaternion(this.quaternion),this.position.add(Ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pp,e)}translateY(e){return this.translateOnAxis(Dp,e)}translateZ(e){return this.translateOnAxis(Lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yc.copy(e):yc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(Xa,yc,this.up):Rr.lookAt(yc,Xa,this.up),this.quaternion.setFromRotationMatrix(Rr),r&&(Rr.extractRotation(r.matrixWorld),So.setFromRotationMatrix(Rr),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Up),To.child=e,this.dispatchEvent(To),To.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($g),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Up),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,Zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,Jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),m=o(e.skeletons),h=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),h.length>0&&(n.animations=h),d.length>0&&(n.nodes=d)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Wt.DEFAULT_UP=new X(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=new X,Ir=new X,dh=new X,Pr=new X,Ao=new X,Eo=new X,Fp=new X,ph=new X,mh=new X,gh=new X,xh=new Ht,vh=new Ht,yh=new Ht,Dr=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$i.subVectors(e,t),r.cross($i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){$i.subVectors(r,t),Ir.subVectors(n,t),dh.subVectors(e,t);let o=$i.dot($i),a=$i.dot(Ir),l=$i.dot(dh),c=Ir.dot(Ir),u=Ir.dot(dh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let m=1/f,h=(c*l-a*u)*m,d=(o*u-a*l)*m;return s.set(1-h-d,d,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pr.x),l.addScaledVector(o,Pr.y),l.addScaledVector(a,Pr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return xh.setScalar(0),vh.setScalar(0),yh.setScalar(0),xh.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,n),yh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(xh,s.x),o.addScaledVector(vh,s.y),o.addScaledVector(yh,s.z),o}static isFrontFacing(e,t,n,r){return $i.subVectors(n,t),Ir.subVectors(e,t),$i.cross(Ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Ir.subVectors(this.a,this.b),$i.cross(Ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ao.subVectors(r,n),Eo.subVectors(s,n),ph.subVectors(e,n);let l=Ao.dot(ph),c=Eo.dot(ph);if(l<=0&&c<=0)return t.copy(n);mh.subVectors(e,r);let u=Ao.dot(mh),f=Eo.dot(mh);if(u>=0&&f<=u)return t.copy(r);let m=l*f-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ao,o);gh.subVectors(e,s);let h=Ao.dot(gh),d=Eo.dot(gh);if(d>=0&&h<=d)return t.copy(s);let v=h*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Eo,a);let x=u*d-h*f;if(x<=0&&f-u>=0&&h-d>=0)return Fp.subVectors(s,r),a=(f-u)/(f-u+(h-d)),t.copy(r).addScaledVector(Fp,a);let p=1/(x+v+m);return o=v*p,a=m*p,t.copy(n).addScaledVector(Ao,o).addScaledVector(Eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},_c={h:0,s:0,l:0};function _h(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Nt.workingColorSpace){if(e=jh(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=_h(o,s,e+1/3),this.g=_h(o,s,e),this.b=_h(o,s,e-1/3)}return Nt.colorSpaceToWorking(this,r),this}setStyle(e,t=$t){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=W0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}copyLinearToSRGB(e){return this.r=Bo(e.r),this.g=Bo(e.g),this.b=Bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Nt.workingToColorSpace(Jn.copy(this),e),Math.round(Et(Jn.r*255,0,255))*65536+Math.round(Et(Jn.g*255,0,255))*256+Math.round(Et(Jn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Jn.copy(this),t);let n=Jn.r,r=Jn.g,s=Jn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=$t){Nt.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,n=Jn.g,r=Jn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(_c);let n=tl(ss.h,_c.h,t),r=tl(ss.s,_c.s,t),s=tl(ss.l,_c.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ot;ot.NAMES=W0;var Kg=0,Bi=class extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Us,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Hc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gc&&(n.blendSrc=this.blendSrc),this.blendDst!==Hc&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vt=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var An=new X,bc=new qe,jg=0,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXY(t,bc.x,bc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xc&&(e.usage=this.usage),e}};var cl=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fl=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qg=0,Fi=new Pt,bh=new Wt,Co=new X,_i=new hr,qa=new hr,Fn=new X,yt=class i extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qh(e)?fl:cl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new bt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,n){return Fi.makeTranslation(e,t,n),this.applyMatrix4(Fi),this}scale(e,t,n){return Fi.makeScale(e,t,n),this.applyMatrix4(Fi),this}lookAt(e){return bh.lookAt(e),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];qa.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(_i.min,qa.min),_i.expandByPoint(Fn),Fn.addVectors(_i.max,qa.max),_i.expandByPoint(Fn)):(_i.expandByPoint(qa.min),_i.expandByPoint(qa.max))}_i.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Fn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Fn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Fn.fromBufferAttribute(a,c),l&&(Co.fromBufferAttribute(e,c),Fn.add(Co)),r=Math.max(r,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new X,l[T]=new X;let c=new X,u=new X,f=new X,m=new qe,h=new qe,d=new qe,v=new X,x=new X;function p(T,_,w){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),f.fromBufferAttribute(n,w),m.fromBufferAttribute(s,T),h.fromBufferAttribute(s,_),d.fromBufferAttribute(s,w),u.sub(c),f.sub(c),h.sub(m),d.sub(m);let E=1/(h.x*d.y-d.x*h.y);isFinite(E)&&(v.copy(u).multiplyScalar(d.y).addScaledVector(f,-h.y).multiplyScalar(E),x.copy(f).multiplyScalar(h.x).addScaledVector(u,-d.x).multiplyScalar(E),a[T].add(v),a[_].add(v),a[w].add(v),l[T].add(x),l[_].add(x),l[w].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,_=b.length;T<_;++T){let w=b[T],E=w.start,R=w.count;for(let C=E,I=E+R;C<I;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let S=new X,g=new X,y=new X,M=new X;function A(T){y.fromBufferAttribute(r,T),M.copy(y);let _=a[T];S.copy(_),S.sub(y.multiplyScalar(y.dot(_))).normalize(),g.crossVectors(M,_);let E=g.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,E)}for(let T=0,_=b.length;T<_;++T){let w=b[T],E=w.start,R=w.count;for(let C=E,I=E+R;C<I;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,h=n.count;m<h;m++)n.setXYZ(m,0,0,0);let r=new X,s=new X,o=new X,a=new X,l=new X,c=new X,u=new X,f=new X;if(e)for(let m=0,h=e.count;m<h;m+=3){let d=e.getX(m+0),v=e.getX(m+1),x=e.getX(m+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let m=0,h=t.count;m<h;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,m=new c.constructor(l.length*u),h=0,d=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let p=0;p<u;p++)m[d++]=c[h++]}return new _t(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let m=c[u],h=e(m,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,m=c.length;f<m;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let m=0,h=f.length;m<h;m++)u.push(f[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Np=new Pt,Ps=new Ho,Mc=new dr,Bp=new X,wc=new X,Sc=new X,Tc=new X,Mh=new X,Ac=new X,Op=new X,Ec=new X,lt=class extends Wt{constructor(e=new yt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ac.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Mh.fromBufferAttribute(f,e),o?Ac.addScaledVector(Mh,u):Ac.addScaledVector(Mh.sub(t),u))}t.add(Ac)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(s),Ps.copy(e.ray).recast(e.near),!(Mc.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Mc,Bp)===null||Ps.origin.distanceToSquared(Bp)>(e.far-e.near)**2))&&(Np.copy(s).invert(),Ps.copy(e.ray).applyMatrix4(Np),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,m=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=m.length;d<v;d++){let x=m[d],p=o[x.materialIndex],b=Math.max(x.start,h.start),S=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let g=b,y=S;g<y;g+=3){let M=a.getX(g),A=a.getX(g+1),T=a.getX(g+2);r=Cc(this,p,e,n,c,u,f,M,A,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let d=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let x=d,p=v;x<p;x+=3){let b=a.getX(x),S=a.getX(x+1),g=a.getX(x+2);r=Cc(this,o,e,n,c,u,f,b,S,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=m.length;d<v;d++){let x=m[d],p=o[x.materialIndex],b=Math.max(x.start,h.start),S=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let g=b,y=S;g<y;g+=3){let M=g,A=g+1,T=g+2;r=Cc(this,p,e,n,c,u,f,M,A,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let d=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let x=d,p=v;x<p;x+=3){let b=x,S=x+1,g=x+2;r=Cc(this,o,e,n,c,u,f,b,S,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function e2(i,e,t,n,r,s,o,a){let l;if(e.side===Hn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Qi,a),l===null)return null;Ec.copy(a),Ec.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ec);return c<t.near||c>t.far?null:{distance:c,point:Ec.clone(),object:i}}function Cc(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,wc),i.getVertexPosition(l,Sc),i.getVertexPosition(c,Tc);let u=e2(i,e,t,n,wc,Sc,Tc,Op);if(u){let f=new X;Dr.getBarycoord(Op,wc,Sc,Tc,f),r&&(u.uv=Dr.getInterpolatedAttribute(r,a,l,c,f,new qe)),s&&(u.uv1=Dr.getInterpolatedAttribute(s,a,l,c,f,new qe)),o&&(u.normal=Dr.getInterpolatedAttribute(o,a,l,c,f,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new X,materialIndex:0};Dr.getNormal(wc,Sc,Tc,m.normal),u.face=m,u.barycoord=f}return u}var _n=class i extends yt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],m=0,h=0;d("z","y","x",-1,-1,n,t,e,o,s,0),d("z","y","x",1,-1,n,t,-e,o,s,1),d("x","z","y",1,1,e,n,t,r,o,2),d("x","z","y",1,-1,e,n,-t,r,o,3),d("x","y","z",1,-1,e,t,n,r,s,4),d("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function d(v,x,p,b,S,g,y,M,A,T,_){let w=g/A,E=y/T,R=g/2,C=y/2,I=M/2,F=A+1,L=T+1,z=0,O=0,Q=new X;for(let B=0;B<L;B++){let G=B*E-C;for(let Z=0;Z<F;Z++){let Y=Z*w-R;Q[v]=Y*b,Q[x]=G*S,Q[p]=I,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[x]=0,Q[p]=M>0?1:-1,u.push(Q.x,Q.y,Q.z),f.push(Z/A),f.push(1-B/T),z+=1}}for(let B=0;B<T;B++)for(let G=0;G<A;G++){let Z=m+G+F*B,Y=m+G+F*(B+1),ne=m+(G+1)+F*(B+1),J=m+(G+1)+F*B;l.push(Z,Y,J),l.push(Y,ne,J),O+=6}a.addGroup(h,O,_),h+=O,m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Kn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let r in n)e[r]=n[r]}return e}function t2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var X0={clone:Ys,merge:Kn},n2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n2,this.fragmentShader=i2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=t2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ul=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new X,zp=new qe,kp=new qe,Gn=class extends ul{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,zp,kp),t.subVectors(kp,zp)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(el*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ro=-90,Io=1,Jc=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(Ro,Io,e,t);r.layers=this.layers,this.add(r);let s=new Gn(Ro,Io,e,t);s.layers=this.layers,this.add(s);let o=new Gn(Ro,Io,e,t);o.layers=this.layers,this.add(o);let a=new Gn(Ro,Io,e,t);a.layers=this.layers,this.add(a);let l=new Gn(Ro,Io,e,t);l.layers=this.layers,this.add(l);let c=new Gn(Ro,Io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ji)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),m=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,m,h),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},hl=class extends $n{constructor(e=[],t=Ws,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$c=class extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _n(5,5,5),s=new wt({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Br});s.uniforms.tEquirect.value=t;let o=new lt(r,s),a=t.minFilter;return t.minFilter===dn&&(t.minFilter=kt),new Jc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Rt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},r2={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),p=this._getHandJoint(c,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=u.position.distanceTo(f.position),h=.02,d=.005;c.inputState.pinching&&m>h+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=h-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xo=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=Lr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new X,qo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yo=class extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Po,Ya=new X,Do=new X,Lo=new X,Uo=new qe,Za=new qe,q0=new Pt,Rc=new X,Ja=new X,Ic=new X,Vp=new qe,wh=new qe,Gp=new qe,ml=class extends Wt{constructor(e=new Yo){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pl(t,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new qo(n,3,0,!1)),Po.setAttribute("uv",new qo(n,2,3,!1))}this.geometry=Po,this.material=e,this.center=new qe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Do.setFromMatrixScale(this.matrixWorld),q0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Do.multiplyScalar(-Lo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Pc(Rc.set(-.5,-.5,0),Lo,o,Do,r,s),Pc(Ja.set(.5,-.5,0),Lo,o,Do,r,s),Pc(Ic.set(.5,.5,0),Lo,o,Do,r,s),Vp.set(0,0),wh.set(1,0),Gp.set(1,1);let a=e.ray.intersectTriangle(Rc,Ja,Ic,!1,Ya);if(a===null&&(Pc(Ja.set(-.5,.5,0),Lo,o,Do,r,s),wh.set(0,1),a=e.ray.intersectTriangle(Rc,Ic,Ja,!1,Ya),a===null))return;let l=e.ray.origin.distanceTo(Ya);l<e.near||l>e.far||t.push({distance:l,point:Ya.clone(),uv:Dr.getInterpolation(Ya,Rc,Ja,Ic,Vp,wh,Gp,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Pc(i,e,t,n,r,s){Uo.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Za.x=s*Uo.x-r*Uo.y,Za.y=r*Uo.x+s*Uo.y):Za.copy(Uo),i.copy(e),i.x+=Za.x,i.y+=Za.y,i.applyMatrix4(q0)}var hn=class extends $n{constructor(e=null,t=1,n=1,r,s,o,a,l,c=hi,u=hi,f,m){super(null,o,a,l,c,u,r,s,f,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class extends _t{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fo=new Pt,Hp=new Pt,Dc=[],Wp=new hr,s2=new Pt,$a=new lt,Ka=new dr,En=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,s2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fo),Wp.copy(e.boundingBox).applyMatrix4(Fo),this.boundingBox.union(Wp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fo),Ka.copy(e.boundingSphere).applyMatrix4(Fo),this.boundingSphere.union(Ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if($a.geometry=this.geometry,$a.material=this.material,$a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),e.ray.intersectsSphere(Ka)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fo),Hp.multiplyMatrices(n,Fo),$a.matrixWorld=Hp,$a.raycast(e,Dc);for(let o=0,a=Dc.length;o<a;o++){let l=Dc[o];l.instanceId=s,l.object=this,t.push(l)}Dc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hn(new Float32Array(r*this.count),r,this.count,xr,tr));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sh=new X,o2=new X,a2=new bt,fr=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sh.subVectors(n,t).cross(o2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a2.getNormalMatrix(e),r=this.coplanarPoint(Sh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new dr,l2=new qe(.5,.5),Lc=new X,Zo=class{constructor(e=new fr,t=new fr,n=new fr,r=new fr,s=new fr,o=new fr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ji,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],m=s[6],h=s[7],d=s[8],v=s[9],x=s[10],p=s[11],b=s[12],S=s[13],g=s[14],y=s[15];if(r[0].setComponents(c-o,h-u,p-d,y-b).normalize(),r[1].setComponents(c+o,h+u,p+d,y+b).normalize(),r[2].setComponents(c+a,h+f,p+v,y+S).normalize(),r[3].setComponents(c-a,h-f,p-v,y-S).normalize(),n)r[4].setComponents(l,m,x,g).normalize(),r[5].setComponents(c-l,h-m,p-x,y-g).normalize();else if(r[4].setComponents(c-l,h-m,p-x,y-g).normalize(),t===ji)r[5].setComponents(c+l,h+m,p+x,y+g).normalize();else if(t===ol)r[5].setComponents(l,m,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=l2.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Lc.x=r.normal.x>0?e.max.x:e.min.x,Lc.y=r.normal.y>0?e.max.y:e.min.y,Lc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jo=class extends Bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kc=new X,jc=new X,Xp=new Pt,ja=new Ho,Uc=new dr,Th=new X,qp=new X,Qc=class extends Wt{constructor(e=new yt,t=new Jo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Kc.fromBufferAttribute(t,r-1),jc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Kc.distanceTo(jc);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(r),Uc.radius+=s,e.ray.intersectsSphere(Uc)===!1)return;Xp.copy(r).invert(),ja.copy(e.ray).applyMatrix4(Xp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=h,x=d-1;v<x;v+=c){let p=u.getX(v),b=u.getX(v+1),S=Fc(this,e,ja,l,p,b,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(d-1),x=u.getX(h),p=Fc(this,e,ja,l,v,x,d-1);p&&t.push(p)}}else{let h=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let v=h,x=d-1;v<x;v+=c){let p=Fc(this,e,ja,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Fc(this,e,ja,l,d-1,h,d-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Fc(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Kc.fromBufferAttribute(a,r),jc.fromBufferAttribute(a,s),t.distanceSqToSegment(Kc,jc,Th,qp)>n)return;Th.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Th);if(!(c<e.near||c>e.far))return{distance:c,point:qp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Yp=new X,Zp=new X,gl=class extends Qc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Yp.fromBufferAttribute(t,r),Zp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Yp.distanceTo(Zp);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $o=class extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jp=new Pt,Fh=new Ho,Nc=new dr,Bc=new X,Nr=class extends Wt{constructor(e=new yt,t=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(r),Nc.radius+=s,e.ray.intersectsSphere(Nc)===!1)return;Jp.copy(r).invert(),Fh.copy(e.ray).applyMatrix4(Jp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let m=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let d=m,v=h;d<v;d++){let x=c.getX(d);Bc.fromBufferAttribute(f,x),$p(Bc,x,l,r,e,t,this)}}else{let m=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let d=m,v=h;d<v;d++)Bc.fromBufferAttribute(f,d),$p(Bc,d,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function $p(i,e,t,n,r,s,o){let a=Fh.distanceSqToPoint(i);if(a<t){let l=new X;Fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Bn=class extends $n{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class extends $n{constructor(e,t,n=gr,r,s,o,a=hi,l=hi,c,u=Oo,f=1){if(u!==Oo&&u!==ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:f};super(m,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xl=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pr=class i extends yt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],m=[],h=[],d=0,v=[],x=n/2,p=0;b(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(m,3)),this.setAttribute("uv",new ut(h,2));function b(){let g=new X,y=new X,M=0,A=(t-e)/n;for(let T=0;T<=s;T++){let _=[],w=T/s,E=w*(t-e)+e;for(let R=0;R<=r;R++){let C=R/r,I=C*l+a,F=Math.sin(I),L=Math.cos(I);y.x=E*F,y.y=-w*n+x,y.z=E*L,f.push(y.x,y.y,y.z),g.set(F,A,L).normalize(),m.push(g.x,g.y,g.z),h.push(C,1-w),_.push(d++)}v.push(_)}for(let T=0;T<r;T++)for(let _=0;_<s;_++){let w=v[_][T],E=v[_+1][T],R=v[_+1][T+1],C=v[_][T+1];(e>0||_!==0)&&(u.push(w,E,C),M+=3),(t>0||_!==s-1)&&(u.push(E,R,C),M+=3)}c.addGroup(p,M,0),p+=M}function S(g){let y=d,M=new qe,A=new X,T=0,_=g===!0?e:t,w=g===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,x*w,0),m.push(0,w,0),h.push(.5,.5),d++;let E=d;for(let R=0;R<=r;R++){let I=R/r*l+a,F=Math.cos(I),L=Math.sin(I);A.x=_*L,A.y=x*w,A.z=_*F,f.push(A.x,A.y,A.z),m.push(0,w,0),M.x=F*.5+.5,M.y=L*.5*w+.5,h.push(M.x,M.y),d++}for(let R=0;R<r;R++){let C=y+R,I=E+R;g===!0?u.push(I,I+1,C):u.push(I+1,I,C),T+=3}c.addGroup(p,T,g===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],m=n[r+1]-u,h=(o-u)/m;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new qe:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],s=[],o=[],a=new X,l=new Pt;for(let h=0;h<=e;h++){let d=h/e;r[h]=this.getTangentAt(d,new X)}s[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Et(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,d))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(Et(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let d=1;d<=e;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],h*d)),o[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vl=class extends Oi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new qe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,h=c-this.aY;l=m*u-h*f+this.aX,c=m*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ef=class extends vl{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function td(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let m=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;m*=u,h*=u,r(o,a,m,h)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Oc=new X,Ah=new td,Eh=new td,Ch=new td,bi=class extends Oi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Oc.subVectors(r[0],r[1]).add(r[0]),c=Oc);let f=r[a%s],m=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Oc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Oc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(m),h),x=Math.pow(m.distanceToSquared(u),h);v<1e-4&&(v=1),d<1e-4&&(d=v),x<1e-4&&(x=v),Ah.initNonuniformCatmullRom(c.x,f.x,m.x,u.x,d,v,x),Eh.initNonuniformCatmullRom(c.y,f.y,m.y,u.y,d,v,x),Ch.initNonuniformCatmullRom(c.z,f.z,m.z,u.z,d,v,x)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(c.x,f.x,m.x,u.x,this.tension),Eh.initCatmullRom(c.y,f.y,m.y,u.y,this.tension),Ch.initCatmullRom(c.z,f.z,m.z,u.z,this.tension));return n.set(Ah.calc(l),Eh.calc(l),Ch.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function c2(i,e){let t=1-i;return t*t*e}function f2(i,e){return 2*(1-i)*i*e}function u2(i,e){return i*i*e}function nl(i,e,t,n){return c2(i,e)+f2(i,t)+u2(i,n)}function h2(i,e){let t=1-i;return t*t*t*e}function d2(i,e){let t=1-i;return 3*t*t*i*e}function p2(i,e){return 3*(1-i)*i*i*e}function m2(i,e){return i*i*i*e}function il(i,e,t,n,r){return h2(i,e)+d2(i,t)+p2(i,n)+m2(i,r)}var tf=class extends Oi{constructor(e=new qe,t=new qe,n=new qe,r=new qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new qe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(il(e,r.x,s.x,o.x,a.x),il(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nf=class extends Oi{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(il(e,r.x,s.x,o.x,a.x),il(e,r.y,s.y,o.y,a.y),il(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rf=class extends Oi{constructor(e=new qe,t=new qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new qe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sf=class extends Oi{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},of=class extends Oi{constructor(e=new qe,t=new qe,n=new qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new qe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(nl(e,r.x,s.x,o.x),nl(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Oi{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(nl(e,r.x,s.x,o.x),nl(e,r.y,s.y,o.y),nl(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},af=class extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new qe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Kp(a,l.x,c.x,u.x,f.x),Kp(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new qe().fromArray(r))}return this}},g2=Object.freeze({__proto__:null,ArcCurve:ef,CatmullRomCurve3:bi,CubicBezierCurve:tf,CubicBezierCurve3:nf,EllipseCurve:vl,LineCurve:rf,LineCurve3:sf,QuadraticBezierCurve:of,QuadraticBezierCurve3:yl,SplineCurve:af});var Mi=class i extends yt{constructor(e=[new qe(0,-.5),new qe(.5,0),new qe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Et(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new X,m=new qe,h=new X,d=new X,v=new X,x=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:x=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,h.x=p*1,h.y=-x,h.z=p*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:x=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,h.x=p*1,h.y=-x,h.z=p*0,d.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(d)}for(let b=0;b<=t;b++){let S=n+b*u*r,g=Math.sin(S),y=Math.cos(S);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*g,f.y=e[M].y,f.z=e[M].x*y,o.push(f.x,f.y,f.z),m.x=b/t,m.y=M/(e.length-1),a.push(m.x,m.y);let A=l[3*M+0]*g,T=l[3*M+1],_=l[3*M+0]*y;c.push(A,T,_)}}for(let b=0;b<t;b++)for(let S=0;S<e.length-1;S++){let g=S+b*e.length,y=g,M=g+e.length,A=g+e.length+1,T=g+1;s.push(y,M,T),s.push(A,T,M)}this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class i extends yt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,m=t/l,h=[],d=[],v=[],x=[];for(let p=0;p<u;p++){let b=p*m-o;for(let S=0;S<c;S++){let g=S*f-s;d.push(g,-b,0),v.push(0,0,1),x.push(S/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let S=b+c*p,g=b+c*(p+1),y=b+1+c*(p+1),M=b+1+c*p;h.push(S,g,M),h.push(g,y,M)}this.setIndex(h),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Os=class i extends yt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,m=(t-e)/r,h=new X,d=new qe;for(let v=0;v<=r;v++){for(let x=0;x<=n;x++){let p=s+x/n*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),d.x=(h.x/t+1)/2,d.y=(h.y/t+1)/2,u.push(d.x,d.y)}f+=m}for(let v=0;v<r;v++){let x=v*(n+1);for(let p=0;p<n;p++){let b=p+x,S=b,g=b+n+1,y=b+n+2,M=b+1;a.push(S,g,M),a.push(g,y,M)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Cn=class i extends yt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new X,m=new X,h=[],d=[],v=[],x=[];for(let p=0;p<=n;p++){let b=[],S=p/n,g=0;p===0&&o===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){let M=y/t;f.x=-e*Math.cos(r+M*s)*Math.sin(o+S*a),f.y=e*Math.cos(o+S*a),f.z=e*Math.sin(r+M*s)*Math.sin(o+S*a),d.push(f.x,f.y,f.z),m.copy(f).normalize(),v.push(m.x,m.y,m.z),x.push(M+g,1-S),b.push(c++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let S=u[p][b+1],g=u[p][b],y=u[p+1][b],M=u[p+1][b+1];(p!==0||o>0)&&h.push(S,g,M),(p!==n-1||l<Math.PI)&&h.push(g,y,M)}this.setIndex(h),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kt=class i extends yt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new X,f=new X,m=new X;for(let h=0;h<=n;h++)for(let d=0;d<=r;d++){let v=d/r*s,x=h/n*Math.PI*2;f.x=(e+t*Math.cos(x))*Math.cos(v),f.y=(e+t*Math.cos(x))*Math.sin(v),f.z=t*Math.sin(x),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(f,u).normalize(),l.push(m.x,m.y,m.z),c.push(d/r),c.push(h/n)}for(let h=1;h<=n;h++)for(let d=1;d<=r;d++){let v=(r+1)*h+d-1,x=(r+1)*(h-1)+d-1,p=(r+1)*(h-1)+d,b=(r+1)*h+d;o.push(v,x,b),o.push(x,p,b)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var cs=class i extends yt{constructor(e=new yl(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,l=new X,c=new qe,u=new X,f=[],m=[],h=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(m,3)),this.setAttribute("uv",new ut(h,2));function v(){for(let S=0;S<t;S++)x(S);x(s===!1?t:0),b(),p()}function x(S){u=e.getPointAt(S/t,u);let g=o.normals[S],y=o.binormals[S];for(let M=0;M<=r;M++){let A=M/r*Math.PI*2,T=Math.sin(A),_=-Math.cos(A);l.x=_*g.x+T*y.x,l.y=_*g.y+T*y.y,l.z=_*g.z+T*y.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let g=1;g<=r;g++){let y=(r+1)*(S-1)+(g-1),M=(r+1)*S+(g-1),A=(r+1)*S+g,T=(r+1)*(S-1)+g;d.push(y,M,T),d.push(M,A,T)}}function b(){for(let S=0;S<=t;S++)for(let g=0;g<=r;g++)c.x=S/t,c.y=g/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new g2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var St=class extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var zs=class extends Bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lf=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cf=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function x2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ks=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ff=class extends ks{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:s=e,a=2*t-n;break;case Lh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=e,l=2*n-t;break;case Lh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,h=this._weightNext,d=(n-t)/(r-t),v=d*d,x=v*d,p=-m*x+2*m*v-m*d,b=(1+m)*x+(-1.5-2*m)*v+(-.5+m)*d+1,S=(-1-h)*x+(1.5+h)*v+.5*d,g=h*x-h*v;for(let y=0;y!==a;++y)s[y]=p*o[u+y]+b*o[c+y]+S*o[l+y]+g*o[f+y];return s}},uf=class extends ks{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let m=0;m!==a;++m)s[m]=o[c+m]*f+o[l+m]*u;return s}},hf=class extends ks{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zc(t,this.TimeBufferType),this.values=zc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zc(e.times,Array),values:zc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ff(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rl:t=this.InterpolantFactoryMethodDiscrete;break;case Wc:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rl;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&x2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===kc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,m=f-n,h=f+n;for(let d=0;d!==n;++d){let v=t[f+d];if(v!==t[m+d]||v!==t[h+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,m=o*n;for(let h=0;h!==n;++h)t[m+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Wc;var fs=class extends wi{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=rl;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}};df.prototype.ValueTypeName="color";var pf=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName="number";var mf=class extends ks{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)mn.slerpFlat(s,0,o,c-a,o,c,l);return s}},_l=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mf(this.times,this.values,this.getValueSize(),e)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends wi{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=rl;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}};gf.prototype.ValueTypeName="vector";var Vc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xf=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=c.length;f<m;f+=2){let h=c[f],d=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Y0=new xf,Ko=class{constructor(e){this.manager=e!==void 0?e:Y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=new WeakMap,vf=class extends Ko{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Vc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=No.get(o);f===void 0&&(f=[],No.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=ko("img");function l(){u(),t&&t(this);let f=No.get(this)||[];for(let m=0;m<f.length;m++){let h=f[m];h.onLoad&&h.onLoad(this)}No.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),Vc.remove(`image:${e}`);let m=No.get(this)||[];for(let h=0;h<m.length;h++){let d=m[h];d.onError&&d.onError(f)}No.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Vc.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Vs=class extends Ko{constructor(e){super(e)}load(e,t,n,r){let s=new $n,o=new vf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},jo=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bl=class extends jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rh=new Pt,jp=new X,Qp=new X,yf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=er,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(jp),Qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qp),t.updateMatrixWorld(),Rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var e0=new Pt,Qa=new X,Ih=new X,Nh=class extends yf{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Qa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qa),Ih.copy(n.position),Ih.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ih),n.updateMatrixWorld(),r.makeTranslation(-Qa.x,-Qa.y,-Qa.z),e0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(e0,n.coordinateSystem,n.reversedDepth)}},Gs=class extends jo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hs=class extends ul{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bh=class extends yf{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ml=class extends jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Rn=class extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _f=class extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nd="\\[\\]\\.:\\/",v2=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",y2="[^"+nd.replace("\\.","")+"]",_2=/((?:WC+[\/:])*)/.source.replace("WC",id),b2=/(WCOD+)?/.source.replace("WCOD",y2),M2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),w2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),S2=new RegExp("^"+_2+b2+M2+w2+"$"),T2=["material","materials","bones","map"],Oh=class{constructor(e,t,n){let r=n||fn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v2,"")}static parseTrackName(e){let t=S2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);T2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Oh;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J4=new Float32Array(1);function rd(i,e,t,n){let r=A2(n);switch(t){case Zh:return i*e;case xr:return i*e/r.components*r.byteLength;case Uf:return i*e/r.components*r.byteLength;case Al:return i*e*2/r.components*r.byteLength;case Ff:return i*e*2/r.components*r.byteLength;case Jh:return i*e*3/r.components*r.byteLength;case si:return i*e*4/r.components*r.byteLength;case Nf:return i*e*4/r.components*r.byteLength;case El:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Of:case kf:return Math.max(i,16)*Math.max(e,8)/4;case Bf:case zf:return Math.max(i,8)*Math.max(e,8)/2;case Vf:case Gf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $f:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case iu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ru:case su:case ou:return Math.ceil(i/4)*Math.ceil(e/4)*16;case au:case lu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cu:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A2(i){switch(i){case er:case Wh:return{byteLength:1,components:1};case ea:case Xh:case ta:return{byteLength:2,components:1};case Df:case Lf:return{byteLength:2,components:4};case gr:case Pf:case tr:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function x1(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function P2(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,d)=>h.start-d.start);let m=0;for(let h=1;h<f.length;h++){let d=f[m],v=f[h];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++m,f[m]=v)}f.length=m+1;for(let h=0,d=f.length;h<d;h++){let v=f[h];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var D2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L2=`#ifdef USE_ALPHAHASH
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
#endif`,U2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O2=`#ifdef USE_AOMAP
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
#endif`,z2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k2=`#ifdef USE_BATCHING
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
#endif`,V2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X2=`#ifdef USE_IRIDESCENCE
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
#endif`,q2=`#ifdef USE_BUMPMAP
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
#endif`,Y2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tx=`#define PI 3.141592653589793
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
} // validated`,nx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ix=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yx=`#ifdef USE_GRADIENTMAP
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
}`,_x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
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
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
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
#endif`,Ix=`struct PhysicalMaterial {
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
}`,Px=`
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vx=`#if defined( USE_POINTS_UV )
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
#endif`,Gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,Zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ev=`#ifdef USE_NORMALMAP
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
#endif`,tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gv=`float getShadowMask() {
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
}`,xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dv=`uniform sampler2D t2D;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`#include <common>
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
}`,Ov=`#if DEPTH_PACKING == 3200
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
}`,zv=`#define DISTANCE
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
}`,kv=`#define DISTANCE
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`uniform float scale;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#define LAMBERT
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
}`,Zv=`#define LAMBERT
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
}`,Jv=`#define MATCAP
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
}`,$v=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,jv=`#define NORMAL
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
}`,Qv=`#define PHONG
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
}`,ey=`#define PHONG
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
}`,ty=`#define STANDARD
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
}`,ny=`#define STANDARD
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
}`,iy=`#define TOON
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
}`,ry=`#define TOON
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
}`,sy=`uniform float size;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,ly=`uniform vec3 color;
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
}`,cy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:D2,alphahash_pars_fragment:L2,alphamap_fragment:U2,alphamap_pars_fragment:F2,alphatest_fragment:N2,alphatest_pars_fragment:B2,aomap_fragment:O2,aomap_pars_fragment:z2,batching_pars_vertex:k2,batching_vertex:V2,begin_vertex:G2,beginnormal_vertex:H2,bsdfs:W2,iridescence_fragment:X2,bumpmap_pars_fragment:q2,clipping_planes_fragment:Y2,clipping_planes_pars_fragment:Z2,clipping_planes_pars_vertex:J2,clipping_planes_vertex:$2,color_fragment:K2,color_pars_fragment:j2,color_pars_vertex:Q2,color_vertex:ex,common:tx,cube_uv_reflection_fragment:nx,defaultnormal_vertex:ix,displacementmap_pars_vertex:rx,displacementmap_vertex:sx,emissivemap_fragment:ox,emissivemap_pars_fragment:ax,colorspace_fragment:lx,colorspace_pars_fragment:cx,envmap_fragment:fx,envmap_common_pars_fragment:ux,envmap_pars_fragment:hx,envmap_pars_vertex:dx,envmap_physical_pars_fragment:Sx,envmap_vertex:px,fog_vertex:mx,fog_pars_vertex:gx,fog_fragment:xx,fog_pars_fragment:vx,gradientmap_pars_fragment:yx,lightmap_pars_fragment:_x,lights_lambert_fragment:bx,lights_lambert_pars_fragment:Mx,lights_pars_begin:wx,lights_toon_fragment:Tx,lights_toon_pars_fragment:Ax,lights_phong_fragment:Ex,lights_phong_pars_fragment:Cx,lights_physical_fragment:Rx,lights_physical_pars_fragment:Ix,lights_fragment_begin:Px,lights_fragment_maps:Dx,lights_fragment_end:Lx,logdepthbuf_fragment:Ux,logdepthbuf_pars_fragment:Fx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Bx,map_fragment:Ox,map_pars_fragment:zx,map_particle_fragment:kx,map_particle_pars_fragment:Vx,metalnessmap_fragment:Gx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Wx,morphcolor_vertex:Xx,morphnormal_vertex:qx,morphtarget_pars_vertex:Yx,morphtarget_vertex:Zx,normal_fragment_begin:Jx,normal_fragment_maps:$x,normal_pars_fragment:Kx,normal_pars_vertex:jx,normal_vertex:Qx,normalmap_pars_fragment:ev,clearcoat_normal_fragment_begin:tv,clearcoat_normal_fragment_maps:nv,clearcoat_pars_fragment:iv,iridescence_pars_fragment:rv,opaque_fragment:sv,packing:ov,premultiplied_alpha_fragment:av,project_vertex:lv,dithering_fragment:cv,dithering_pars_fragment:fv,roughnessmap_fragment:uv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:dv,shadowmap_pars_vertex:pv,shadowmap_vertex:mv,shadowmask_pars_fragment:gv,skinbase_vertex:xv,skinning_pars_vertex:vv,skinning_vertex:yv,skinnormal_vertex:_v,specularmap_fragment:bv,specularmap_pars_fragment:Mv,tonemapping_fragment:wv,tonemapping_pars_fragment:Sv,transmission_fragment:Tv,transmission_pars_fragment:Av,uv_pars_fragment:Ev,uv_pars_vertex:Cv,uv_vertex:Rv,worldpos_vertex:Iv,background_vert:Pv,background_frag:Dv,backgroundCube_vert:Lv,backgroundCube_frag:Uv,cube_vert:Fv,cube_frag:Nv,depth_vert:Bv,depth_frag:Ov,distanceRGBA_vert:zv,distanceRGBA_frag:kv,equirect_vert:Vv,equirect_frag:Gv,linedashed_vert:Hv,linedashed_frag:Wv,meshbasic_vert:Xv,meshbasic_frag:qv,meshlambert_vert:Yv,meshlambert_frag:Zv,meshmatcap_vert:Jv,meshmatcap_frag:$v,meshnormal_vert:Kv,meshnormal_frag:jv,meshphong_vert:Qv,meshphong_frag:ey,meshphysical_vert:ty,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:ry,points_vert:sy,points_frag:oy,shadow_vert:ay,shadow_frag:ly,sprite_vert:cy,sprite_frag:fy},$e={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},vr={basic:{uniforms:Kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new ot(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Kn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Kn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new ot(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Kn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Kn([$e.points,$e.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Kn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Kn([$e.common,$e.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Kn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Kn([$e.sprite,$e.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Kn([$e.common,$e.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Kn([$e.lights,$e.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};vr.physical={uniforms:Kn([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var hu={r:0,b:0,g:0},Zs=new Nn,uy=new Pt;function hy(i,e,t,n,r,s,o){let a=new ot(0),l=s===!0?0:1,c,u,f=null,m=0,h=null;function d(S){let g=S.isScene===!0?S.background:null;return g&&g.isTexture&&(g=(S.backgroundBlurriness>0?t:e).get(g)),g}function v(S){let g=!1,y=d(S);y===null?p(a,l):y&&y.isColor&&(p(y,1),g=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,g){let y=d(g);y&&(y.isCubeTexture||y.mapping===Sl)?(u===void 0&&(u=new lt(new _n(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:Ys(vr.backgroundCube.uniforms),vertexShader:vr.backgroundCube.vertexShader,fragmentShader:vr.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Zs.copy(g.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(uy.makeRotationFromEuler(Zs)),u.material.toneMapped=Nt.getTransfer(y.colorSpace)!==Qt,(f!==y||m!==y.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,m=y.version,h=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new lt(new Xt(2,2),new wt({name:"BackgroundMaterial",uniforms:Ys(vr.background.uniforms),vertexShader:vr.background.vertexShader,fragmentShader:vr.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(y.colorSpace)!==Qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||m!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,m=y.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,g){S.getRGB(hu,ed(i)),n.buffers.color.setClear(hu.r,hu.g,hu.b,g,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,g=1){a.set(S),l=g,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:v,addToRenderList:x,dispose:b}}function dy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,o=!1;function a(w,E,R,C,I){let F=!1,L=f(C,R,E);s!==L&&(s=L,c(s.object)),F=h(w,C,R,I),F&&d(w,C,R,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,g(w,E,R,C),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function f(w,E,R){let C=R.wireframe===!0,I=n[w.id];I===void 0&&(I={},n[w.id]=I);let F=I[E.id];F===void 0&&(F={},I[E.id]=F);let L=F[C];return L===void 0&&(L=m(l()),F[C]=L),L}function m(w){let E=[],R=[],C=[];for(let I=0;I<t;I++)E[I]=0,R[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:C,object:w,attributes:{},index:null}}function h(w,E,R,C){let I=s.attributes,F=E.attributes,L=0,z=R.getAttributes();for(let O in z)if(z[O].location>=0){let B=I[O],G=F[O];if(G===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),B===void 0||B.attribute!==G||G&&B.data!==G.data)return!0;L++}return s.attributesNum!==L||s.index!==C}function d(w,E,R,C){let I={},F=E.attributes,L=0,z=R.getAttributes();for(let O in z)if(z[O].location>=0){let B=F[O];B===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));let G={};G.attribute=B,B&&B.data&&(G.data=B.data),I[O]=G,L++}s.attributes=I,s.attributesNum=L,s.index=C}function v(){let w=s.newAttributes;for(let E=0,R=w.length;E<R;E++)w[E]=0}function x(w){p(w,0)}function p(w,E){let R=s.newAttributes,C=s.enabledAttributes,I=s.attributeDivisors;R[w]=1,C[w]===0&&(i.enableVertexAttribArray(w),C[w]=1),I[w]!==E&&(i.vertexAttribDivisor(w,E),I[w]=E)}function b(){let w=s.newAttributes,E=s.enabledAttributes;for(let R=0,C=E.length;R<C;R++)E[R]!==w[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function S(w,E,R,C,I,F,L){L===!0?i.vertexAttribIPointer(w,E,R,I,F):i.vertexAttribPointer(w,E,R,C,I,F)}function g(w,E,R,C){v();let I=C.attributes,F=R.getAttributes(),L=E.defaultAttributeValues;for(let z in F){let O=F[z];if(O.location>=0){let Q=I[z];if(Q===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),Q!==void 0){let B=Q.normalized,G=Q.itemSize,Z=e.get(Q);if(Z===void 0)continue;let Y=Z.buffer,ne=Z.type,J=Z.bytesPerElement,W=ne===i.INT||ne===i.UNSIGNED_INT||Q.gpuType===Pf;if(Q.isInterleavedBufferAttribute){let k=Q.data,se=k.stride,fe=Q.offset;if(k.isInstancedInterleavedBuffer){for(let ge=0;ge<O.locationSize;ge++)p(O.location+ge,k.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ge=0;ge<O.locationSize;ge++)x(O.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ge=0;ge<O.locationSize;ge++)S(O.location+ge,G/O.locationSize,ne,B,se*J,(fe+G/O.locationSize*ge)*J,W)}else{if(Q.isInstancedBufferAttribute){for(let k=0;k<O.locationSize;k++)p(O.location+k,Q.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let k=0;k<O.locationSize;k++)x(O.location+k);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let k=0;k<O.locationSize;k++)S(O.location+k,G/O.locationSize,ne,B,G*J,G/O.locationSize*k*J,W)}}else if(L!==void 0){let B=L[z];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(O.location,B);break;case 3:i.vertexAttrib3fv(O.location,B);break;case 4:i.vertexAttrib4fv(O.location,B);break;default:i.vertexAttrib1fv(O.location,B)}}}}b()}function y(){T();for(let w in n){let E=n[w];for(let R in E){let C=E[R];for(let I in C)u(C[I].object),delete C[I];delete E[R]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let E=n[w.id];for(let R in E){let C=E[R];for(let I in C)u(C[I].object),delete C[I];delete E[R]}delete n[w.id]}function A(w){for(let E in n){let R=n[E];if(R[w.id]===void 0)continue;let C=R[w.id];for(let I in C)u(C[I].object),delete C[I];delete R[w.id]}}function T(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:_,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:x,disableUnusedAttributes:b}}function py(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let d=0;d<f;d++)h+=u[d];t.update(h,n,1)}function l(c,u,f,m){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c.length;d++)o(c[d],u[d],m[d]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,f);let d=0;for(let v=0;v<f;v++)d+=u[v]*m[v];t.update(d,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function my(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==si&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==er&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==tr&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:y,maxSamples:M}}function gy(i){let e=this,t=null,n=0,r=!1,s=!1,o=new fr,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let h=f.length!==0||m||n!==0||r;return r=m,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,m){t=u(f,m,0)},this.setState=function(f,m,h){let d=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!r||d===null||d.length===0||s&&!x)s?u(null):c();else{let b=s?0:n,S=b*4,g=p.clippingState||null;l.value=g,g=u(d,m,S,h);for(let y=0;y!==S;++y)g[y]=t[y];p.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,m,h,d){let v=f!==null?f.length:0,x=null;if(v!==0){if(x=l.value,d!==!0||x===null){let p=h+v*4,b=m.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<p)&&(x=new Float32Array(p));for(let S=0,g=h;S!==v;++S,g+=4)o.copy(f[S]).applyMatrix4(b,a),o.normal.toArray(x,g),x[g+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function xy(i){let e=new WeakMap;function t(o,a){return a===Qo?o.mapping=Ws:a===Rf&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qo||a===Rf)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $c(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var sa=4,Z0=[.125,.215,.35,.446,.526,.582],Ks=20,sd=new Hs,J0=new ot,od=null,ad=0,ld=0,cd=!1,$s=(1+Math.sqrt(5))/2,ra=1/$s,$0=[new X(-$s,ra,0),new X($s,ra,0),new X(-ra,0,$s),new X(ra,0,$s),new X(0,$s,-ra),new X(0,$s,ra),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],vy=new X,mu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=vy}=s;od=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=j0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(od,ad,ld),this._renderer.xr.enabled=cd,e.scissorTest=!1,du(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),od=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:ta,format:si,colorSpace:Ns,depthBuffer:!1},r=K0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yy(s)),this._blurMaterial=_y(s,e,t)}return r}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,sd)}_sceneToCubeUV(e,t,n,r,s){let l=new Gn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,h=f.toneMapping;f.getClearColor(J0),f.toneMapping=Or,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new Vt({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),x=new lt(new _n,v),p=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,p=!0):(v.color.copy(J0),p=!0);for(let S=0;S<6;S++){let g=S%3;g===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[S],s.y,s.z)):g===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[S]));let y=this._cubeSize;du(r,g*y,S>2?y:0,y,y),f.setRenderTarget(r),p&&f.render(x,l),f.render(e,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=h,f.autoClear=m,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ws||e.mapping===Xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=j0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;du(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,sd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$0[(r-s-1)%$0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new lt(this._lodPlanes[r],c),m=c.uniforms,h=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Ks-1),v=s/d,x=isFinite(s)?1+Math.floor(u*v):Ks;x>Ks&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ks}`);let p=[],b=0;for(let A=0;A<Ks;++A){let T=A/v,_=Math.exp(-T*T/2);p.push(_),A===0?b+=_:A<x&&(b+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;m.envMap.value=e.texture,m.samples.value=x,m.weights.value=p,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:S}=this;m.dTheta.value=d,m.mipInt.value=S-n;let g=this._sizeLods[r],y=3*g*(r>S-sa?r-S+sa:0),M=4*(this._cubeSize-g);du(t,y,M,3*g,2*g),l.setRenderTarget(t),l.render(f,sd)}};function yy(i){let e=[],t=[],n=[],r=i,s=i-sa+1+Z0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-sa?l=Z0[o-i+sa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,m=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,d=6,v=3,x=2,p=1,b=new Float32Array(v*d*h),S=new Float32Array(x*d*h),g=new Float32Array(p*d*h);for(let M=0;M<h;M++){let A=M%3*2/3-1,T=M>2?0:-1,_=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];b.set(_,v*d*M),S.set(m,x*d*M);let w=[M,M,M,M,M,M];g.set(w,p*d*M)}let y=new yt;y.setAttribute("position",new _t(b,v)),y.setAttribute("uv",new _t(S,x)),y.setAttribute("faceIndex",new _t(g,p)),e.push(y),r>sa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function K0(i,e,t){let n=new Ni(i,e,t);return n.texture.mapping=Sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function du(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function _y(i,e,t){let n=new Float32Array(Ks),r=new X(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yd(),fragmentShader:`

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
		`,blending:Br,depthTest:!1,depthWrite:!1})}function j0(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yd(),fragmentShader:`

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
		`,blending:Br,depthTest:!1,depthWrite:!1})}function Q0(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Br,depthTest:!1,depthWrite:!1})}function yd(){return`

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
	`}function by(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Qo||l===Rf,u=l===Ws||l===Xs;if(c||u){let f=e.get(a),m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new mu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new mu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function My(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Vo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function wy(i,e,t,n){let r={},s=new WeakMap;function o(f){let m=f.target;m.index!==null&&e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete r[m.id];let h=s.get(m);h&&(e.remove(h),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(f,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,t.memory.geometries++),m}function l(f){let m=f.attributes;for(let h in m)e.update(m[h],i.ARRAY_BUFFER)}function c(f){let m=[],h=f.index,d=f.attributes.position,v=0;if(h!==null){let b=h.array;v=h.version;for(let S=0,g=b.length;S<g;S+=3){let y=b[S+0],M=b[S+1],A=b[S+2];m.push(y,M,M,A,A,y)}}else if(d!==void 0){let b=d.array;v=d.version;for(let S=0,g=b.length/3-1;S<g;S+=3){let y=S+0,M=S+1,A=S+2;m.push(y,M,M,A,A,y)}}else return;let x=new(Qh(m)?fl:cl)(m,1);x.version=v;let p=s.get(f);p&&e.remove(p),s.set(f,x)}function u(f){let m=s.get(f);if(m){let h=f.index;h!==null&&m.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Sy(i,e,t){let n;function r(m){n=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,h){i.drawElements(n,h,s,m*o),t.update(h,n,1)}function c(m,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,m*o,d),t.update(h,n,d))}function u(m,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,m,0,d);let x=0;for(let p=0;p<d;p++)x+=h[p];t.update(x,n,1)}function f(m,h,d,v){if(d===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<m.length;p++)c(m[p]/o,h[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(n,h,0,s,m,0,v,0,d);let p=0;for(let b=0;b<d;b++)p+=h[b]*v[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Ty(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ay(i,e,t){let n=new WeakMap,r=new Ht;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==f){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};m!==void 0&&m.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;h===!0&&(S=1),d===!0&&(S=2),v===!0&&(S=3);let g=a.attributes.position.count*S,y=1;g>e.maxTextureSize&&(y=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*y*4*f),A=new al(M,g,y,f);A.type=tr,A.needsUpdate=!0;let T=S*4;for(let w=0;w<f;w++){let E=x[w],R=p[w],C=b[w],I=g*y*4*w;for(let F=0;F<E.count;F++){let L=F*T;h===!0&&(r.fromBufferAttribute(E,F),M[I+L+0]=r.x,M[I+L+1]=r.y,M[I+L+2]=r.z,M[I+L+3]=0),d===!0&&(r.fromBufferAttribute(R,F),M[I+L+4]=r.x,M[I+L+5]=r.y,M[I+L+6]=r.z,M[I+L+7]=0),v===!0&&(r.fromBufferAttribute(C,F),M[I+L+8]=r.x,M[I+L+9]=r.y,M[I+L+10]=r.z,M[I+L+11]=C.itemSize===4?r.w:1)}}m={count:f,texture:A,size:new qe(g,y)},n.set(a,m),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let d=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function Ey(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var v1=new $n,e1=new Bs(1,1),y1=new al,_1=new Zc,b1=new hl,t1=[],n1=[],i1=new Float32Array(16),r1=new Float32Array(9),s1=new Float32Array(4);function aa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=t1[r];if(s===void 0&&(s=new Float32Array(r),t1[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gu(i,e){let t=n1[e];t===void 0&&(t=new Int32Array(e),n1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2fv(this.addr,e),Dn(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;i.uniform3fv(this.addr,e),Dn(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4fv(this.addr,e),Dn(t,e)}}function Dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,n))return;s1.set(n),i.uniformMatrix2fv(this.addr,!1,s1),Dn(t,n)}}function Ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,n))return;r1.set(n),i.uniformMatrix3fv(this.addr,!1,r1),Dn(t,n)}}function Uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,n))return;i1.set(n),i.uniformMatrix4fv(this.addr,!1,i1),Dn(t,n)}}function Fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2iv(this.addr,e),Dn(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3iv(this.addr,e),Dn(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4iv(this.addr,e),Dn(t,e)}}function zy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2uiv(this.addr,e),Dn(t,e)}}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3uiv(this.addr,e),Dn(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4uiv(this.addr,e),Dn(t,e)}}function Hy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(e1.compareFunction=$h,s=e1):s=v1,t.setTexture2D(e||s,r)}function Wy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_1,r)}function Xy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||b1,r)}function qy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||y1,r)}function Yy(i){switch(i){case 5126:return Cy;case 35664:return Ry;case 35665:return Iy;case 35666:return Py;case 35674:return Dy;case 35675:return Ly;case 35676:return Uy;case 5124:case 35670:return Fy;case 35667:case 35671:return Ny;case 35668:case 35672:return By;case 35669:case 35673:return Oy;case 5125:return zy;case 36294:return ky;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}function Zy(i,e){i.uniform1fv(this.addr,e)}function Jy(i,e){let t=aa(e,this.size,2);i.uniform2fv(this.addr,t)}function $y(i,e){let t=aa(e,this.size,3);i.uniform3fv(this.addr,t)}function Ky(i,e){let t=aa(e,this.size,4);i.uniform4fv(this.addr,t)}function jy(i,e){let t=aa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qy(i,e){let t=aa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e3(i,e){let t=aa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t3(i,e){i.uniform1iv(this.addr,e)}function n3(i,e){i.uniform2iv(this.addr,e)}function i3(i,e){i.uniform3iv(this.addr,e)}function r3(i,e){i.uniform4iv(this.addr,e)}function s3(i,e){i.uniform1uiv(this.addr,e)}function o3(i,e){i.uniform2uiv(this.addr,e)}function a3(i,e){i.uniform3uiv(this.addr,e)}function l3(i,e){i.uniform4uiv(this.addr,e)}function c3(i,e,t){let n=this.cache,r=e.length,s=gu(t,r);Pn(n,s)||(i.uniform1iv(this.addr,s),Dn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||v1,s[o])}function f3(i,e,t){let n=this.cache,r=e.length,s=gu(t,r);Pn(n,s)||(i.uniform1iv(this.addr,s),Dn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||_1,s[o])}function u3(i,e,t){let n=this.cache,r=e.length,s=gu(t,r);Pn(n,s)||(i.uniform1iv(this.addr,s),Dn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||b1,s[o])}function h3(i,e,t){let n=this.cache,r=e.length,s=gu(t,r);Pn(n,s)||(i.uniform1iv(this.addr,s),Dn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||y1,s[o])}function d3(i){switch(i){case 5126:return Zy;case 35664:return Jy;case 35665:return $y;case 35666:return Ky;case 35674:return jy;case 35675:return Qy;case 35676:return e3;case 5124:case 35670:return t3;case 35667:case 35671:return n3;case 35668:case 35672:return i3;case 35669:case 35673:return r3;case 5125:return s3;case 36294:return o3;case 36295:return a3;case 36296:return l3;case 35678:case 36198:case 36298:case 36306:case 35682:return c3;case 35679:case 36299:case 36307:return f3;case 35680:case 36300:case 36308:case 36293:return u3;case 36289:case 36303:case 36311:case 36292:return h3}}var ud=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yy(t.type)}},hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d3(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},fd=/(\w+)(\])?(\[|\.)?/g;function o1(i,e){i.seq.push(e),i.map[e.id]=e}function p3(i,e,t){let n=i.name,r=n.length;for(fd.lastIndex=0;;){let s=fd.exec(n),o=fd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){o1(t,c===void 0?new ud(a,i,e):new hd(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new dd(a),o1(t,f)),t=f}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);p3(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function a1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var m3=37297,g3=0;function x3(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var l1=new bt;function v3(i){Nt._getMatrix(l1,Nt.workingColorSpace,i);let e=`mat3( ${l1.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(i)){case sl:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function c1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+x3(i.getShaderSource(e),a)}else return s}function y3(i,e){let t=v3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _3(i,e){let t;switch(e){case S0:t="Linear";break;case T0:t="Reinhard";break;case A0:t="Cineon";break;case E0:t="ACESFilmic";break;case R0:t="AgX";break;case I0:t="Neutral";break;case C0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pu=new X;function b3(){Nt.getLuminanceCoefficients(pu);let i=pu.x.toFixed(4),e=pu.y.toFixed(4),t=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pl).join(`
`)}function w3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function S3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Pl(i){return i!==""}function f1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function u1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var T3=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(i){return i.replace(T3,E3)}var A3=new Map;function E3(i,e){let t=Tt[e];if(t===void 0){let n=A3.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pd(t)}var C3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h1(i){return i.replace(C3,R3)}function R3(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function d1(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function I3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===i0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mr&&(e="SHADOWMAP_TYPE_VSM"),e}function P3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case Sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D3(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xs&&(e="ENVMAP_MODE_REFRACTION"),e}function L3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cf:e="ENVMAP_BLENDING_MULTIPLY";break;case M0:e="ENVMAP_BLENDING_MIX";break;case w0:e="ENVMAP_BLENDING_ADD";break}return e}function U3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function F3(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=I3(t),c=P3(t),u=D3(t),f=L3(t),m=U3(t),h=M3(t),d=w3(s),v=r.createProgram(),x,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pl).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pl).join(`
`),p.length>0&&(p+=`
`)):(x=[d1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pl).join(`
`),p=[d1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Or?"#define TONE_MAPPING":"",t.toneMapping!==Or?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Or?_3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,y3("linearToOutputTexel",t.outputColorSpace),b3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pl).join(`
`)),o=pd(o),o=f1(o,t),o=u1(o,t),a=pd(a),a=f1(a,t),a=u1(a,t),o=h1(o),a=h1(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+x+o,g=b+p+a,y=a1(r,r.VERTEX_SHADER,S),M=a1(r,r.FRAGMENT_SHADER,g);r.attachShader(v,y),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(E){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(v)||"",C=r.getShaderInfoLog(y)||"",I=r.getShaderInfoLog(M)||"",F=R.trim(),L=C.trim(),z=I.trim(),O=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,M);else{let B=c1(r,y,"vertex"),G=c1(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+B+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||z==="")&&(Q=!1);Q&&(E.diagnostics={runnable:O,programLog:F,vertexShader:{log:L,prefix:x},fragmentShader:{log:z,prefix:p}})}r.deleteShader(y),r.deleteShader(M),T=new oa(r,v),_=S3(r,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,m3)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=M,this}var N3=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=N3++,this.code=e,this.usedTimes=0}};function B3(i,e,t,n,r,s,o){let a=new ll,l=new md,c=new Set,u=[],f=r.logarithmicDepthBuffer,m=r.vertexTextures,h=r.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,w,E,R,C){let I=R.fog,F=C.geometry,L=_.isMeshStandardMaterial?R.environment:null,z=(_.isMeshStandardMaterial?t:e).get(_.envMap||L),O=z&&z.mapping===Sl?z.image.height:null,Q=d[_.type];_.precision!==null&&(h=r.getMaxPrecision(_.precision),h!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let B=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,G=B!==void 0?B.length:0,Z=0;F.morphAttributes.position!==void 0&&(Z=1),F.morphAttributes.normal!==void 0&&(Z=2),F.morphAttributes.color!==void 0&&(Z=3);let Y,ne,J,W;if(Q){let U=vr[Q];Y=U.vertexShader,ne=U.fragmentShader}else Y=_.vertexShader,ne=_.fragmentShader,l.update(_),J=l.getVertexShaderID(_),W=l.getFragmentShaderID(_);let k=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),fe=C.isInstancedMesh===!0,ge=C.isBatchedMesh===!0,Ee=!!_.map,pe=!!_.matcap,D=!!z,ce=!!_.aoMap,de=!!_.lightMap,Ce=!!_.bumpMap,Me=!!_.normalMap,Ue=!!_.displacementMap,ue=!!_.emissiveMap,ve=!!_.metalnessMap,Je=!!_.roughnessMap,rt=_.anisotropy>0,V=_.clearcoat>0,P=_.dispersion>0,j=_.iridescence>0,H=_.sheen>0,ie=_.transmission>0,$=rt&&!!_.anisotropyMap,Te=V&&!!_.clearcoatMap,be=V&&!!_.clearcoatNormalMap,Re=V&&!!_.clearcoatRoughnessMap,K=j&&!!_.iridescenceMap,re=j&&!!_.iridescenceThicknessMap,ye=H&&!!_.sheenColorMap,Xe=H&&!!_.sheenRoughnessMap,He=!!_.specularMap,Ne=!!_.specularColorMap,Qe=!!_.specularIntensityMap,ee=ie&&!!_.transmissionMap,ke=ie&&!!_.thicknessMap,Ge=!!_.gradientMap,je=!!_.alphaMap,ze=_.alphaTest>0,Le=!!_.alphaHash,st=!!_.extensions,xt=Or;_.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Zt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:ne,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:ge,batchingColor:ge&&C._colorsTexture!==null,instancing:fe,instancingColor:fe&&C.instanceColor!==null,instancingMorph:fe&&C.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ns,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:pe,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:O,aoMap:ce,lightMap:de,bumpMap:Ce,normalMap:Me,displacementMap:m&&Ue,emissiveMap:ue,normalMapObjectSpace:Me&&_.normalMapType===U0,normalMapTangentSpace:Me&&_.normalMapType===uu,metalnessMap:ve,roughnessMap:Je,anisotropy:rt,anisotropyMap:$,clearcoat:V,clearcoatMap:Te,clearcoatNormalMap:be,clearcoatRoughnessMap:Re,dispersion:P,iridescence:j,iridescenceMap:K,iridescenceThicknessMap:re,sheen:H,sheenColorMap:ye,sheenRoughnessMap:Xe,specularMap:He,specularColorMap:Ne,specularIntensityMap:Qe,transmission:ie,transmissionMap:ee,thicknessMap:ke,gradientMap:Ge,opaque:_.transparent===!1&&_.blending===Us&&_.alphaToCoverage===!1,alphaMap:je,alphaTest:ze,alphaHash:Le,combine:_.combine,mapUv:Ee&&v(_.map.channel),aoMapUv:ce&&v(_.aoMap.channel),lightMapUv:de&&v(_.lightMap.channel),bumpMapUv:Ce&&v(_.bumpMap.channel),normalMapUv:Me&&v(_.normalMap.channel),displacementMapUv:Ue&&v(_.displacementMap.channel),emissiveMapUv:ue&&v(_.emissiveMap.channel),metalnessMapUv:ve&&v(_.metalnessMap.channel),roughnessMapUv:Je&&v(_.roughnessMap.channel),anisotropyMapUv:$&&v(_.anisotropyMap.channel),clearcoatMapUv:Te&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:be&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&v(_.sheenRoughnessMap.channel),specularMapUv:He&&v(_.specularMap.channel),specularColorMapUv:Ne&&v(_.specularColorMap.channel),specularIntensityMapUv:Qe&&v(_.specularIntensityMap.channel),transmissionMapUv:ee&&v(_.transmissionMap.channel),thicknessMapUv:ke&&v(_.thicknessMap.channel),alphaMapUv:je&&v(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||rt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Ee||je),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:C.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:Z,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&Nt.getTransfer(_.map.colorSpace)===Qt,decodeVideoTextureEmissive:ue&&_.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(_.emissiveMap.colorSpace)===Qt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ct,flipSided:_.side===Hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function p(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)w.push(E),w.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(b(w,_),S(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function b(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function S(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),_.push(a.mask)}function g(_){let w=d[_.type],E;if(w){let R=vr[w];E=X0.clone(R.uniforms)}else E=_.uniforms;return E}function y(_,w){let E;for(let R=0,C=u.length;R<C;R++){let I=u[R];if(I.cacheKey===w){E=I,++E.usedTimes;break}}return E===void 0&&(E=new F3(i,w,_,s),u.push(E)),E}function M(_){if(--_.usedTimes===0){let w=u.indexOf(_);u[w]=u[u.length-1],u.pop(),_.destroy()}}function A(_){l.remove(_)}function T(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:g,acquireProgram:y,releaseProgram:M,releaseShaderCache:A,programs:u,dispose:T}}function O3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function z3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function p1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function m1(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,m,h,d,v,x){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:m,material:h,groupOrder:d,renderOrder:f.renderOrder,z:v,group:x},i[e]=p):(p.id=f.id,p.object=f,p.geometry=m,p.material=h,p.groupOrder=d,p.renderOrder=f.renderOrder,p.z=v,p.group=x),e++,p}function a(f,m,h,d,v,x){let p=o(f,m,h,d,v,x);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(f,m,h,d,v,x){let p=o(f,m,h,d,v,x);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,m){t.length>1&&t.sort(f||z3),n.length>1&&n.sort(m||p1),r.length>1&&r.sort(m||p1)}function u(){for(let f=e,m=i.length;f<m;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function k3(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new m1,i.set(n,[o])):r>=s.length?(o=new m1,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function V3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new ot};break;case"SpotLight":t={position:new X,direction:new X,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function G3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var H3=0;function W3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function X3(i){let e=new V3,t=G3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let r=new X,s=new Pt,o=new Pt;function a(c){let u=0,f=0,m=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let h=0,d=0,v=0,x=0,p=0,b=0,S=0,g=0,y=0,M=0,A=0;c.sort(W3);for(let _=0,w=c.length;_<w;_++){let E=c[_],R=E.color,C=E.intensity,I=E.distance,F=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=R.r*C,f+=R.g*C,m+=R.b*C;else if(E.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(E.sh.coefficients[L],C);A++}else if(E.isDirectionalLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[h]=O,n.directionalShadowMap[h]=F,n.directionalShadowMatrix[h]=E.shadow.matrix,b++}n.directional[h]=L,h++}else if(E.isSpotLight){let L=e.get(E);L.position.setFromMatrixPosition(E.matrixWorld),L.color.copy(R).multiplyScalar(C),L.distance=I,L.coneCos=Math.cos(E.angle),L.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),L.decay=E.decay,n.spot[v]=L;let z=E.shadow;if(E.map&&(n.spotLightMap[y]=E.map,y++,z.updateMatrices(E),E.castShadow&&M++),n.spotLightMatrix[v]=z.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=F,g++}v++}else if(E.isRectAreaLight){let L=e.get(E);L.color.copy(R).multiplyScalar(C),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),n.rectArea[x]=L,x++}else if(E.isPointLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),L.distance=E.distance,L.decay=E.decay,E.castShadow){let z=E.shadow,O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[d]=O,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=E.shadow.matrix,S++}n.point[d]=L,d++}else if(E.isHemisphereLight){let L=e.get(E);L.skyColor.copy(E.color).multiplyScalar(C),L.groundColor.copy(E.groundColor).multiplyScalar(C),n.hemi[p]=L,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=m;let T=n.hash;(T.directionalLength!==h||T.pointLength!==d||T.spotLength!==v||T.rectAreaLength!==x||T.hemiLength!==p||T.numDirectionalShadows!==b||T.numPointShadows!==S||T.numSpotShadows!==g||T.numSpotMaps!==y||T.numLightProbes!==A)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=x,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=g+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,T.directionalLength=h,T.pointLength=d,T.spotLength=v,T.rectAreaLength=x,T.hemiLength=p,T.numDirectionalShadows=b,T.numPointShadows=S,T.numSpotShadows=g,T.numSpotMaps=y,T.numLightProbes=A,n.version=H3++)}function l(c,u){let f=0,m=0,h=0,d=0,v=0,x=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let S=c[p];if(S.isDirectionalLight){let g=n.directional[f];g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(x),f++}else if(S.isSpotLight){let g=n.spot[h];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(x),g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(x),h++}else if(S.isRectAreaLight){let g=n.rectArea[d];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(x),o.identity(),s.copy(S.matrixWorld),s.premultiply(x),o.extractRotation(s),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),d++}else if(S.isPointLight){let g=n.point[m];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(x),m++}else if(S.isHemisphereLight){let g=n.hemi[v];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:n}}function g1(i){let e=new X3(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function q3(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new g1(i),e.set(r,[a])):s>=o.length?(a=new g1(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z3=`uniform sampler2D shadow_pass;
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
}`;function J3(i,e,t){let n=new Zo,r=new qe,s=new qe,o=new Ht,a=new lf({depthPacking:L0}),l=new cf,c={},u=t.maxTextureSize,f={[Qi]:Hn,[Hn]:Qi,[Ct]:Ct},m=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Y3,fragmentShader:Z3}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let d=new yt;d.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new lt(d,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let p=this.type;this.render=function(M,A,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let _=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Br),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==mr&&this.type===mr,I=p===mr&&this.type!==mr;for(let F=0,L=M.length;F<L;F++){let z=M[F],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Q=O.getFrameExtents();if(r.multiply(Q),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,O.mapSize.y=s.y)),O.map===null||C===!0||I===!0){let G=this.type!==mr?{minFilter:hi,magFilter:hi}:{};O.map!==null&&O.map.dispose(),O.map=new Ni(r.x,r.y,G),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let B=O.getViewportCount();for(let G=0;G<B;G++){let Z=O.getViewport(G);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),R.viewport(o),O.updateMatrices(z,G),n=O.getFrustum(),g(A,T,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===mr&&b(O,T),O.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(_,w,E)};function b(M,A){let T=e.update(v);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ni(r.x,r.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,T,m,v,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,T,h,v,null)}function S(M,A,T,_){let w=null,E=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)w=E;else if(w=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=w.uuid,C=A.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let F=I[C];F===void 0&&(F=w.clone(),I[C]=F,A.addEventListener("dispose",y)),w=F}if(w.visible=A.visible,w.wireframe=A.wireframe,_===mr?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=T}return w}function g(M,A,T,_,w){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===mr)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let C=e.update(M),I=M.material;if(Array.isArray(I)){let F=C.groups;for(let L=0,z=F.length;L<z;L++){let O=F[L],Q=I[O.materialIndex];if(Q&&Q.visible){let B=S(M,Q,_,w);M.onBeforeShadow(i,M,A,T,C,B,O),i.renderBufferDirect(T,null,C,B,M,O),M.onAfterShadow(i,M,A,T,C,B,O)}}}else if(I.visible){let F=S(M,I,_,w);M.onBeforeShadow(i,M,A,T,C,F,null),i.renderBufferDirect(T,null,C,F,M,null),M.onAfterShadow(i,M,A,T,C,F,null)}}let R=M.children;for(let C=0,I=R.length;C<I;C++)g(R[C],A,T,_,w)}function y(M){M.target.removeEventListener("dispose",y);for(let T in c){let _=c[T],w=M.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}var $3={[bf]:Mf,[wf]:Af,[Sf]:Ef,[Fs]:Tf,[Mf]:bf,[Af]:wf,[Ef]:Sf,[Tf]:Fs};function K3(i,e){function t(){let ee=!1,ke=new Ht,Ge=null,je=new Ht(0,0,0,0);return{setMask:function(ze){Ge!==ze&&!ee&&(i.colorMask(ze,ze,ze,ze),Ge=ze)},setLocked:function(ze){ee=ze},setClear:function(ze,Le,st,xt,Zt){Zt===!0&&(ze*=xt,Le*=xt,st*=xt),ke.set(ze,Le,st,xt),je.equals(ke)===!1&&(i.clearColor(ze,Le,st,xt),je.copy(ke))},reset:function(){ee=!1,Ge=null,je.set(-1,0,0,0)}}}function n(){let ee=!1,ke=!1,Ge=null,je=null,ze=null;return{setReversed:function(Le){if(ke!==Le){let st=e.get("EXT_clip_control");Le?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ke=Le;let xt=ze;ze=null,this.setClear(xt)}},getReversed:function(){return ke},setTest:function(Le){Le?k(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Le){Ge!==Le&&!ee&&(i.depthMask(Le),Ge=Le)},setFunc:function(Le){if(ke&&(Le=$3[Le]),je!==Le){switch(Le){case bf:i.depthFunc(i.NEVER);break;case Mf:i.depthFunc(i.ALWAYS);break;case wf:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Sf:i.depthFunc(i.EQUAL);break;case Tf:i.depthFunc(i.GEQUAL);break;case Af:i.depthFunc(i.GREATER);break;case Ef:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}je=Le}},setLocked:function(Le){ee=Le},setClear:function(Le){ze!==Le&&(ke&&(Le=1-Le),i.clearDepth(Le),ze=Le)},reset:function(){ee=!1,Ge=null,je=null,ze=null,ke=!1}}}function r(){let ee=!1,ke=null,Ge=null,je=null,ze=null,Le=null,st=null,xt=null,Zt=null;return{setTest:function(U){ee||(U?k(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(U){ke!==U&&!ee&&(i.stencilMask(U),ke=U)},setFunc:function(U,ae,q){(Ge!==U||je!==ae||ze!==q)&&(i.stencilFunc(U,ae,q),Ge=U,je=ae,ze=q)},setOp:function(U,ae,q){(Le!==U||st!==ae||xt!==q)&&(i.stencilOp(U,ae,q),Le=U,st=ae,xt=q)},setLocked:function(U){ee=U},setClear:function(U){Zt!==U&&(i.clearStencil(U),Zt=U)},reset:function(){ee=!1,ke=null,Ge=null,je=null,ze=null,Le=null,st=null,xt=null,Zt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},m=new WeakMap,h=[],d=null,v=!1,x=null,p=null,b=null,S=null,g=null,y=null,M=null,A=new ot(0,0,0),T=0,_=!1,w=null,E=null,R=null,C=null,I=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=z>=2);let Q=null,B={},G=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),Y=new Ht().fromArray(G),ne=new Ht().fromArray(Z);function J(ee,ke,Ge,je){let ze=new Uint8Array(4),Le=i.createTexture();i.bindTexture(ee,Le),i.texParameteri(ee,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ee,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<Ge;st++)ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?i.texImage3D(ke,0,i.RGBA,1,1,je,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(ke+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return Le}let W={};W[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(Fs),Ce(!1),Me(zh),k(i.CULL_FACE),ce(Br);function k(ee){u[ee]!==!0&&(i.enable(ee),u[ee]=!0)}function se(ee){u[ee]!==!1&&(i.disable(ee),u[ee]=!1)}function fe(ee,ke){return f[ee]!==ke?(i.bindFramebuffer(ee,ke),f[ee]=ke,ee===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ke),ee===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ke),!0):!1}function ge(ee,ke){let Ge=h,je=!1;if(ee){Ge=m.get(ke),Ge===void 0&&(Ge=[],m.set(ke,Ge));let ze=ee.textures;if(Ge.length!==ze.length||Ge[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,st=ze.length;Le<st;Le++)Ge[Le]=i.COLOR_ATTACHMENT0+Le;Ge.length=ze.length,je=!0}}else Ge[0]!==i.BACK&&(Ge[0]=i.BACK,je=!0);je&&i.drawBuffers(Ge)}function Ee(ee){return d!==ee?(i.useProgram(ee),d=ee,!0):!1}let pe={[ls]:i.FUNC_ADD,[s0]:i.FUNC_SUBTRACT,[o0]:i.FUNC_REVERSE_SUBTRACT};pe[a0]=i.MIN,pe[l0]=i.MAX;let D={[c0]:i.ZERO,[f0]:i.ONE,[u0]:i.SRC_COLOR,[Gc]:i.SRC_ALPHA,[x0]:i.SRC_ALPHA_SATURATE,[m0]:i.DST_COLOR,[d0]:i.DST_ALPHA,[h0]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[g0]:i.ONE_MINUS_DST_COLOR,[p0]:i.ONE_MINUS_DST_ALPHA,[v0]:i.CONSTANT_COLOR,[y0]:i.ONE_MINUS_CONSTANT_COLOR,[_0]:i.CONSTANT_ALPHA,[b0]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(ee,ke,Ge,je,ze,Le,st,xt,Zt,U){if(ee===Br){v===!0&&(se(i.BLEND),v=!1);return}if(v===!1&&(k(i.BLEND),v=!0),ee!==r0){if(ee!==x||U!==_){if((p!==ls||g!==ls)&&(i.blendEquation(i.FUNC_ADD),p=ls,g=ls),U)switch(ee){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}b=null,S=null,y=null,M=null,A.set(0,0,0),T=0,x=ee,_=U}return}ze=ze||ke,Le=Le||Ge,st=st||je,(ke!==p||ze!==g)&&(i.blendEquationSeparate(pe[ke],pe[ze]),p=ke,g=ze),(Ge!==b||je!==S||Le!==y||st!==M)&&(i.blendFuncSeparate(D[Ge],D[je],D[Le],D[st]),b=Ge,S=je,y=Le,M=st),(xt.equals(A)===!1||Zt!==T)&&(i.blendColor(xt.r,xt.g,xt.b,Zt),A.copy(xt),T=Zt),x=ee,_=!1}function de(ee,ke){ee.side===Ct?se(i.CULL_FACE):k(i.CULL_FACE);let Ge=ee.side===Hn;ke&&(Ge=!Ge),Ce(Ge),ee.blending===Us&&ee.transparent===!1?ce(Br):ce(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),o.setFunc(ee.depthFunc),o.setTest(ee.depthTest),o.setMask(ee.depthWrite),s.setMask(ee.colorWrite);let je=ee.stencilWrite;a.setTest(je),je&&(a.setMask(ee.stencilWriteMask),a.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),a.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),ue(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(ee){w!==ee&&(ee?i.frontFace(i.CW):i.frontFace(i.CCW),w=ee)}function Me(ee){ee!==t0?(k(i.CULL_FACE),ee!==E&&(ee===zh?i.cullFace(i.BACK):ee===n0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),E=ee}function Ue(ee){ee!==R&&(L&&i.lineWidth(ee),R=ee)}function ue(ee,ke,Ge){ee?(k(i.POLYGON_OFFSET_FILL),(C!==ke||I!==Ge)&&(i.polygonOffset(ke,Ge),C=ke,I=Ge)):se(i.POLYGON_OFFSET_FILL)}function ve(ee){ee?k(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Je(ee){ee===void 0&&(ee=i.TEXTURE0+F-1),Q!==ee&&(i.activeTexture(ee),Q=ee)}function rt(ee,ke,Ge){Ge===void 0&&(Q===null?Ge=i.TEXTURE0+F-1:Ge=Q);let je=B[Ge];je===void 0&&(je={type:void 0,texture:void 0},B[Ge]=je),(je.type!==ee||je.texture!==ke)&&(Q!==Ge&&(i.activeTexture(Ge),Q=Ge),i.bindTexture(ee,ke||W[ee]),je.type=ee,je.texture=ke)}function V(){let ee=B[Q];ee!==void 0&&ee.type!==void 0&&(i.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function H(){try{i.texSubImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ie(){try{i.texSubImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function be(){try{i.texStorage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Re(){try{i.texStorage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function K(){try{i.texImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function re(){try{i.texImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ye(ee){Y.equals(ee)===!1&&(i.scissor(ee.x,ee.y,ee.z,ee.w),Y.copy(ee))}function Xe(ee){ne.equals(ee)===!1&&(i.viewport(ee.x,ee.y,ee.z,ee.w),ne.copy(ee))}function He(ee,ke){let Ge=c.get(ke);Ge===void 0&&(Ge=new WeakMap,c.set(ke,Ge));let je=Ge.get(ee);je===void 0&&(je=i.getUniformBlockIndex(ke,ee.name),Ge.set(ee,je))}function Ne(ee,ke){let je=c.get(ke).get(ee);l.get(ke)!==je&&(i.uniformBlockBinding(ke,je,ee.__bindingPointIndex),l.set(ke,je))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,B={},f={},m=new WeakMap,h=[],d=null,v=!1,x=null,p=null,b=null,S=null,g=null,y=null,M=null,A=new ot(0,0,0),T=0,_=!1,w=null,E=null,R=null,C=null,I=null,Y.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:k,disable:se,bindFramebuffer:fe,drawBuffers:ge,useProgram:Ee,setBlending:ce,setMaterial:de,setFlipSided:Ce,setCullFace:Me,setLineWidth:Ue,setPolygonOffset:ue,setScissorTest:ve,activeTexture:Je,bindTexture:rt,unbindTexture:V,compressedTexImage2D:P,compressedTexImage3D:j,texImage2D:K,texImage3D:re,updateUBOMapping:He,uniformBlockBinding:Ne,texStorage2D:be,texStorage3D:Re,texSubImage2D:H,texSubImage3D:ie,compressedTexSubImage2D:$,compressedTexSubImage3D:Te,scissor:ye,viewport:Xe,reset:Qe}}function j3(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,f,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(V,P){return h?new OffscreenCanvas(V,P):ko("canvas")}function v(V,P,j){let H=1,ie=rt(V);if((ie.width>j||ie.height>j)&&(H=j/Math.max(ie.width,ie.height)),H<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let $=Math.floor(H*ie.width),Te=Math.floor(H*ie.height);f===void 0&&(f=d($,Te));let be=P?d($,Te):f;return be.width=$,be.height=Te,be.getContext("2d").drawImage(V,0,0,$,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+$+"x"+Te+")."),be}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),V;return V}function x(V){return V.generateMipmaps}function p(V){i.generateMipmap(V)}function b(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(V,P,j,H,ie=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let $=P;if(P===i.RED&&(j===i.FLOAT&&($=i.R32F),j===i.HALF_FLOAT&&($=i.R16F),j===i.UNSIGNED_BYTE&&($=i.R8)),P===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&($=i.R8UI),j===i.UNSIGNED_SHORT&&($=i.R16UI),j===i.UNSIGNED_INT&&($=i.R32UI),j===i.BYTE&&($=i.R8I),j===i.SHORT&&($=i.R16I),j===i.INT&&($=i.R32I)),P===i.RG&&(j===i.FLOAT&&($=i.RG32F),j===i.HALF_FLOAT&&($=i.RG16F),j===i.UNSIGNED_BYTE&&($=i.RG8)),P===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&($=i.RG8UI),j===i.UNSIGNED_SHORT&&($=i.RG16UI),j===i.UNSIGNED_INT&&($=i.RG32UI),j===i.BYTE&&($=i.RG8I),j===i.SHORT&&($=i.RG16I),j===i.INT&&($=i.RG32I)),P===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&($=i.RGB8UI),j===i.UNSIGNED_SHORT&&($=i.RGB16UI),j===i.UNSIGNED_INT&&($=i.RGB32UI),j===i.BYTE&&($=i.RGB8I),j===i.SHORT&&($=i.RGB16I),j===i.INT&&($=i.RGB32I)),P===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&($=i.RGBA8UI),j===i.UNSIGNED_SHORT&&($=i.RGBA16UI),j===i.UNSIGNED_INT&&($=i.RGBA32UI),j===i.BYTE&&($=i.RGBA8I),j===i.SHORT&&($=i.RGBA16I),j===i.INT&&($=i.RGBA32I)),P===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),P===i.RGBA){let Te=ie?sl:Nt.getTransfer(H);j===i.FLOAT&&($=i.RGBA32F),j===i.HALF_FLOAT&&($=i.RGBA16F),j===i.UNSIGNED_BYTE&&($=Te===Qt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(V,P){let j;return V?P===null||P===gr||P===na?j=i.DEPTH24_STENCIL8:P===tr?j=i.DEPTH32F_STENCIL8:P===ea&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===gr||P===na?j=i.DEPTH_COMPONENT24:P===tr?j=i.DEPTH_COMPONENT32F:P===ea&&(j=i.DEPTH_COMPONENT16),j}function y(V,P){return x(V)===!0||V.isFramebufferTexture&&V.minFilter!==hi&&V.minFilter!==kt?Math.log2(Math.max(P.width,P.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?P.mipmaps.length:1}function M(V){let P=V.target;P.removeEventListener("dispose",M),T(P),P.isVideoTexture&&u.delete(P)}function A(V){let P=V.target;P.removeEventListener("dispose",A),w(P)}function T(V){let P=n.get(V);if(P.__webglInit===void 0)return;let j=V.source,H=m.get(j);if(H){let ie=H[P.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&_(V),Object.keys(H).length===0&&m.delete(j)}n.remove(V)}function _(V){let P=n.get(V);i.deleteTexture(P.__webglTexture);let j=V.source,H=m.get(j);delete H[P.__cacheKey],o.memory.textures--}function w(V){let P=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(P.__webglFramebuffer[H]))for(let ie=0;ie<P.__webglFramebuffer[H].length;ie++)i.deleteFramebuffer(P.__webglFramebuffer[H][ie]);else i.deleteFramebuffer(P.__webglFramebuffer[H]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[H])}else{if(Array.isArray(P.__webglFramebuffer))for(let H=0;H<P.__webglFramebuffer.length;H++)i.deleteFramebuffer(P.__webglFramebuffer[H]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let H=0;H<P.__webglColorRenderbuffer.length;H++)P.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[H]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let j=V.textures;for(let H=0,ie=j.length;H<ie;H++){let $=n.get(j[H]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(j[H])}n.remove(V)}let E=0;function R(){E=0}function C(){let V=E;return V>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+r.maxTextures),E+=1,V}function I(V){let P=[];return P.push(V.wrapS),P.push(V.wrapT),P.push(V.wrapR||0),P.push(V.magFilter),P.push(V.minFilter),P.push(V.anisotropy),P.push(V.internalFormat),P.push(V.format),P.push(V.type),P.push(V.generateMipmaps),P.push(V.premultiplyAlpha),P.push(V.flipY),P.push(V.unpackAlignment),P.push(V.colorSpace),P.join()}function F(V,P){let j=n.get(V);if(V.isVideoTexture&&ve(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&j.__version!==V.version){let H=V.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(j,V,P);return}}else V.isExternalTexture&&(j.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+P)}function L(V,P){let j=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&j.__version!==V.version){W(j,V,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+P)}function z(V,P){let j=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&j.__version!==V.version){W(j,V,P);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+P)}function O(V,P){let j=n.get(V);if(V.version>0&&j.__version!==V.version){k(j,V,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+P)}let Q={[un]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},B={[hi]:i.NEAREST,[P0]:i.NEAREST_MIPMAP_NEAREST,[Tl]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[If]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},G={[F0]:i.NEVER,[V0]:i.ALWAYS,[N0]:i.LESS,[$h]:i.LEQUAL,[B0]:i.EQUAL,[k0]:i.GEQUAL,[O0]:i.GREATER,[z0]:i.NOTEQUAL};function Z(V,P){if(P.type===tr&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===kt||P.magFilter===If||P.magFilter===Tl||P.magFilter===dn||P.minFilter===kt||P.minFilter===If||P.minFilter===Tl||P.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,Q[P.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,Q[P.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,Q[P.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,B[P.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,B[P.minFilter]),P.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,G[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===hi||P.minFilter!==Tl&&P.minFilter!==dn||P.type===tr&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Y(V,P){let j=!1;V.__webglInit===void 0&&(V.__webglInit=!0,P.addEventListener("dispose",M));let H=P.source,ie=m.get(H);ie===void 0&&(ie={},m.set(H,ie));let $=I(P);if($!==V.__cacheKey){ie[$]===void 0&&(ie[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ie[$].usedTimes++;let Te=ie[V.__cacheKey];Te!==void 0&&(ie[V.__cacheKey].usedTimes--,Te.usedTimes===0&&_(P)),V.__cacheKey=$,V.__webglTexture=ie[$].texture}return j}function ne(V,P,j){return Math.floor(Math.floor(V/j)/P)}function J(V,P,j,H){let $=V.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,j,H,P.data);else{$.sort((re,ye)=>re.start-ye.start);let Te=0;for(let re=1;re<$.length;re++){let ye=$[Te],Xe=$[re],He=ye.start+ye.count,Ne=ne(Xe.start,P.width,4),Qe=ne(ye.start,P.width,4);Xe.start<=He+1&&Ne===Qe&&ne(Xe.start+Xe.count-1,P.width,4)===Ne?ye.count=Math.max(ye.count,Xe.start+Xe.count-ye.start):(++Te,$[Te]=Xe)}$.length=Te+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),K=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let re=0,ye=$.length;re<ye;re++){let Xe=$[re],He=Math.floor(Xe.start/4),Ne=Math.ceil(Xe.count/4),Qe=He%P.width,ee=Math.floor(He/P.width),ke=Ne,Ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(i.TEXTURE_2D,0,Qe,ee,ke,Ge,j,H,P.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,K)}}function W(V,P,j){let H=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(H=i.TEXTURE_3D);let ie=Y(V,P),$=P.source;t.bindTexture(H,V.__webglTexture,i.TEXTURE0+j);let Te=n.get($);if($.version!==Te.__version||ie===!0){t.activeTexture(i.TEXTURE0+j);let be=Nt.getPrimaries(Nt.workingColorSpace),Re=P.colorSpace===nr?null:Nt.getPrimaries(P.colorSpace),K=P.colorSpace===nr||be===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let re=v(P.image,!1,r.maxTextureSize);re=Je(P,re);let ye=s.convert(P.format,P.colorSpace),Xe=s.convert(P.type),He=S(P.internalFormat,ye,Xe,P.colorSpace,P.isVideoTexture);Z(H,P);let Ne,Qe=P.mipmaps,ee=P.isVideoTexture!==!0,ke=Te.__version===void 0||ie===!0,Ge=$.dataReady,je=y(P,re);if(P.isDepthTexture)He=g(P.format===ia,P.type),ke&&(ee?t.texStorage2D(i.TEXTURE_2D,1,He,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,He,re.width,re.height,0,ye,Xe,null));else if(P.isDataTexture)if(Qe.length>0){ee&&ke&&t.texStorage2D(i.TEXTURE_2D,je,He,Qe[0].width,Qe[0].height);for(let ze=0,Le=Qe.length;ze<Le;ze++)Ne=Qe[ze],ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,ze,0,0,Ne.width,Ne.height,ye,Xe,Ne.data):t.texImage2D(i.TEXTURE_2D,ze,He,Ne.width,Ne.height,0,ye,Xe,Ne.data);P.generateMipmaps=!1}else ee?(ke&&t.texStorage2D(i.TEXTURE_2D,je,He,re.width,re.height),Ge&&J(P,re,ye,Xe)):t.texImage2D(i.TEXTURE_2D,0,He,re.width,re.height,0,ye,Xe,re.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ee&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,He,Qe[0].width,Qe[0].height,re.depth);for(let ze=0,Le=Qe.length;ze<Le;ze++)if(Ne=Qe[ze],P.format!==si)if(ye!==null)if(ee){if(Ge)if(P.layerUpdates.size>0){let st=rd(Ne.width,Ne.height,P.format,P.type);for(let xt of P.layerUpdates){let Zt=Ne.data.subarray(xt*st/Ne.data.BYTES_PER_ELEMENT,(xt+1)*st/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ze,0,0,xt,Ne.width,Ne.height,1,ye,Zt)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ze,0,0,0,Ne.width,Ne.height,re.depth,ye,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ze,He,Ne.width,Ne.height,re.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ze,0,0,0,Ne.width,Ne.height,re.depth,ye,Xe,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ze,He,Ne.width,Ne.height,re.depth,0,ye,Xe,Ne.data)}else{ee&&ke&&t.texStorage2D(i.TEXTURE_2D,je,He,Qe[0].width,Qe[0].height);for(let ze=0,Le=Qe.length;ze<Le;ze++)Ne=Qe[ze],P.format!==si?ye!==null?ee?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ze,0,0,Ne.width,Ne.height,ye,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ze,He,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,ze,0,0,Ne.width,Ne.height,ye,Xe,Ne.data):t.texImage2D(i.TEXTURE_2D,ze,He,Ne.width,Ne.height,0,ye,Xe,Ne.data)}else if(P.isDataArrayTexture)if(ee){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,He,re.width,re.height,re.depth),Ge)if(P.layerUpdates.size>0){let ze=rd(re.width,re.height,P.format,P.type);for(let Le of P.layerUpdates){let st=re.data.subarray(Le*ze/re.data.BYTES_PER_ELEMENT,(Le+1)*ze/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,re.width,re.height,1,ye,Xe,st)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Xe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,re.width,re.height,re.depth,0,ye,Xe,re.data);else if(P.isData3DTexture)ee?(ke&&t.texStorage3D(i.TEXTURE_3D,je,He,re.width,re.height,re.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Xe,re.data)):t.texImage3D(i.TEXTURE_3D,0,He,re.width,re.height,re.depth,0,ye,Xe,re.data);else if(P.isFramebufferTexture){if(ke)if(ee)t.texStorage2D(i.TEXTURE_2D,je,He,re.width,re.height);else{let ze=re.width,Le=re.height;for(let st=0;st<je;st++)t.texImage2D(i.TEXTURE_2D,st,He,ze,Le,0,ye,Xe,null),ze>>=1,Le>>=1}}else if(Qe.length>0){if(ee&&ke){let ze=rt(Qe[0]);t.texStorage2D(i.TEXTURE_2D,je,He,ze.width,ze.height)}for(let ze=0,Le=Qe.length;ze<Le;ze++)Ne=Qe[ze],ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,ze,0,0,ye,Xe,Ne):t.texImage2D(i.TEXTURE_2D,ze,He,ye,Xe,Ne);P.generateMipmaps=!1}else if(ee){if(ke){let ze=rt(re);t.texStorage2D(i.TEXTURE_2D,je,He,ze.width,ze.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Xe,re)}else t.texImage2D(i.TEXTURE_2D,0,He,ye,Xe,re);x(P)&&p(H),Te.__version=$.version,P.onUpdate&&P.onUpdate(P)}V.__version=P.version}function k(V,P,j){if(P.image.length!==6)return;let H=Y(V,P),ie=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+j);let $=n.get(ie);if(ie.version!==$.__version||H===!0){t.activeTexture(i.TEXTURE0+j);let Te=Nt.getPrimaries(Nt.workingColorSpace),be=P.colorSpace===nr?null:Nt.getPrimaries(P.colorSpace),Re=P.colorSpace===nr||Te===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let K=P.isCompressedTexture||P.image[0].isCompressedTexture,re=P.image[0]&&P.image[0].isDataTexture,ye=[];for(let Le=0;Le<6;Le++)!K&&!re?ye[Le]=v(P.image[Le],!0,r.maxCubemapSize):ye[Le]=re?P.image[Le].image:P.image[Le],ye[Le]=Je(P,ye[Le]);let Xe=ye[0],He=s.convert(P.format,P.colorSpace),Ne=s.convert(P.type),Qe=S(P.internalFormat,He,Ne,P.colorSpace),ee=P.isVideoTexture!==!0,ke=$.__version===void 0||H===!0,Ge=ie.dataReady,je=y(P,Xe);Z(i.TEXTURE_CUBE_MAP,P);let ze;if(K){ee&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Qe,Xe.width,Xe.height);for(let Le=0;Le<6;Le++){ze=ye[Le].mipmaps;for(let st=0;st<ze.length;st++){let xt=ze[st];P.format!==si?He!==null?ee?Ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,st,0,0,xt.width,xt.height,He,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,st,Qe,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,st,0,0,xt.width,xt.height,He,Ne,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,st,Qe,xt.width,xt.height,0,He,Ne,xt.data)}}}else{if(ze=P.mipmaps,ee&&ke){ze.length>0&&je++;let Le=rt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Qe,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(re){ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ye[Le].width,ye[Le].height,He,Ne,ye[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Qe,ye[Le].width,ye[Le].height,0,He,Ne,ye[Le].data);for(let st=0;st<ze.length;st++){let Zt=ze[st].image[Le].image;ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,st+1,0,0,Zt.width,Zt.height,He,Ne,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,st+1,Qe,Zt.width,Zt.height,0,He,Ne,Zt.data)}}else{ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,He,Ne,ye[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Qe,He,Ne,ye[Le]);for(let st=0;st<ze.length;st++){let xt=ze[st];ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,st+1,0,0,He,Ne,xt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,st+1,Qe,He,Ne,xt.image[Le])}}}x(P)&&p(i.TEXTURE_CUBE_MAP),$.__version=ie.version,P.onUpdate&&P.onUpdate(P)}V.__version=P.version}function se(V,P,j,H,ie,$){let Te=s.convert(j.format,j.colorSpace),be=s.convert(j.type),Re=S(j.internalFormat,Te,be,j.colorSpace),K=n.get(P),re=n.get(j);if(re.__renderTarget=P,!K.__hasExternalTextures){let ye=Math.max(1,P.width>>$),Xe=Math.max(1,P.height>>$);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,$,Re,ye,Xe,P.depth,0,Te,be,null):t.texImage2D(ie,$,Re,ye,Xe,0,Te,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),ue(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,ie,re.__webglTexture,0,Ue(P)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,ie,re.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(V,P,j){if(i.bindRenderbuffer(i.RENDERBUFFER,V),P.depthBuffer){let H=P.depthTexture,ie=H&&H.isDepthTexture?H.type:null,$=g(P.stencilBuffer,ie),Te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Ue(P);ue(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,$,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,$,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,$,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,V)}else{let H=P.textures;for(let ie=0;ie<H.length;ie++){let $=H[ie],Te=s.convert($.format,$.colorSpace),be=s.convert($.type),Re=S($.internalFormat,Te,be,$.colorSpace),K=Ue(P);j&&ue(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,Re,P.width,P.height):ue(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,Re,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Re,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(V,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(P.depthTexture);H.__renderTarget=P,(!H.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),F(P.depthTexture,0);let ie=H.__webglTexture,$=Ue(P);if(P.depthTexture.format===Oo)ue(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(P.depthTexture.format===ia)ue(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ee(V){let P=n.get(V),j=V.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==V.depthTexture){let H=V.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),H){let ie=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,H.removeEventListener("dispose",ie)};H.addEventListener("dispose",ie),P.__depthDisposeCallback=ie}P.__boundDepthTexture=H}if(V.depthTexture&&!P.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let H=V.texture.mipmaps;H&&H.length>0?ge(P.__webglFramebuffer[0],V):ge(P.__webglFramebuffer,V)}else if(j){P.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[H]),P.__webglDepthbuffer[H]===void 0)P.__webglDepthbuffer[H]=i.createRenderbuffer(),fe(P.__webglDepthbuffer[H],V,!1);else{let ie=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=P.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,$)}}else{let H=V.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),fe(P.__webglDepthbuffer,V,!1);else{let ie=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(V,P,j){let H=n.get(V);P!==void 0&&se(H.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ee(V)}function D(V){let P=V.texture,j=n.get(V),H=n.get(P);V.addEventListener("dispose",A);let ie=V.textures,$=V.isWebGLCubeRenderTarget===!0,Te=ie.length>1;if(Te||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=P.version,o.memory.textures++),$){j.__webglFramebuffer=[];for(let be=0;be<6;be++)if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer[be]=[];for(let Re=0;Re<P.mipmaps.length;Re++)j.__webglFramebuffer[be][Re]=i.createFramebuffer()}else j.__webglFramebuffer[be]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer=[];for(let be=0;be<P.mipmaps.length;be++)j.__webglFramebuffer[be]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Te)for(let be=0,Re=ie.length;be<Re;be++){let K=n.get(ie[be]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&ue(V)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let be=0;be<ie.length;be++){let Re=ie[be];j.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[be]);let K=s.convert(Re.format,Re.colorSpace),re=s.convert(Re.type),ye=S(Re.internalFormat,K,re,Re.colorSpace,V.isXRRenderTarget===!0),Xe=Ue(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,ye,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,j.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(j.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Z(i.TEXTURE_CUBE_MAP,P);for(let be=0;be<6;be++)if(P.mipmaps&&P.mipmaps.length>0)for(let Re=0;Re<P.mipmaps.length;Re++)se(j.__webglFramebuffer[be][Re],V,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re);else se(j.__webglFramebuffer[be],V,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);x(P)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let be=0,Re=ie.length;be<Re;be++){let K=ie[be],re=n.get(K),ye=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(ye=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,re.__webglTexture),Z(ye,K),se(j.__webglFramebuffer,V,K,i.COLOR_ATTACHMENT0+be,ye,0),x(K)&&p(ye)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(be=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,H.__webglTexture),Z(be,P),P.mipmaps&&P.mipmaps.length>0)for(let Re=0;Re<P.mipmaps.length;Re++)se(j.__webglFramebuffer[Re],V,P,i.COLOR_ATTACHMENT0,be,Re);else se(j.__webglFramebuffer,V,P,i.COLOR_ATTACHMENT0,be,0);x(P)&&p(be),t.unbindTexture()}V.depthBuffer&&Ee(V)}function ce(V){let P=V.textures;for(let j=0,H=P.length;j<H;j++){let ie=P[j];if(x(ie)){let $=b(V),Te=n.get(ie).__webglTexture;t.bindTexture($,Te),p($),t.unbindTexture()}}}let de=[],Ce=[];function Me(V){if(V.samples>0){if(ue(V)===!1){let P=V.textures,j=V.width,H=V.height,ie=i.COLOR_BUFFER_BIT,$=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(V),be=P.length>1;if(be)for(let K=0;K<P.length;K++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Re=V.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let K=0;K<P.length;K++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[K]);let re=n.get(P[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,j,H,0,0,j,H,ie,i.NEAREST),l===!0&&(de.length=0,Ce.length=0,de.push(i.COLOR_ATTACHMENT0+K),V.depthBuffer&&V.resolveDepthBuffer===!1&&(de.push($),Ce.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let K=0;K<P.length;K++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,Te.__webglColorRenderbuffer[K]);let re=n.get(P[K]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&l){let P=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Ue(V){return Math.min(r.maxSamples,V.samples)}function ue(V){let P=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ve(V){let P=o.render.frame;u.get(V)!==P&&(u.set(V,P),V.update())}function Je(V,P){let j=V.colorSpace,H=V.format,ie=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||j!==Ns&&j!==nr&&(Nt.getTransfer(j)===Qt?(H!==si||ie!==er)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),P}function rt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=F,this.setTexture2DArray=L,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=pe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ue}function Q3(i,e){function t(n,r=nr){let s,o=Nt.getTransfer(r);if(n===er)return i.UNSIGNED_BYTE;if(n===Df)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Pf)return i.INT;if(n===gr)return i.UNSIGNED_INT;if(n===tr)return i.FLOAT;if(n===ta)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===si)return i.RGBA;if(n===Oo)return i.DEPTH_COMPONENT;if(n===ia)return i.DEPTH_STENCIL;if(n===xr)return i.RED;if(n===Uf)return i.RED_INTEGER;if(n===Al)return i.RG;if(n===Ff)return i.RG_INTEGER;if(n===Nf)return i.RGBA_INTEGER;if(n===El||n===Cl||n===Rl||n===Il)if(o===Qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===El)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===El)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Il)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bf||n===Of||n===zf||n===kf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Bf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Of)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vf||n===Gf||n===Hf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vf||n===Gf)return o===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wf||n===Xf||n===qf||n===Yf||n===Zf||n===Jf||n===$f||n===Kf||n===jf||n===Qf||n===eu||n===tu||n===nu||n===iu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$f)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qf)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===iu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ru||n===su||n===ou)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ru)return o===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===su)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ou)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===au||n===lu||n===cu||n===fu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===au)return s.COMPRESSED_RED_RGTC1_EXT;if(n===lu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===na?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:e_,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends Fr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,m=null,h=null,d=null,v=typeof XRWebGLBinding<"u",x=new xd,p={},b=t.getContextAttributes(),S=null,g=null,y=[],M=[],A=new qe,T=null,_=new Gn;_.viewport=new Ht;let w=new Gn;w.viewport=new Ht;let E=[_,w],R=new _f,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let k=y[W];return k===void 0&&(k=new Wo,y[W]=k),k.getTargetRaySpace()},this.getControllerGrip=function(W){let k=y[W];return k===void 0&&(k=new Wo,y[W]=k),k.getGripSpace()},this.getHand=function(W){let k=y[W];return k===void 0&&(k=new Wo,y[W]=k),k.getHandSpace()};function F(W){let k=M.indexOf(W.inputSource);if(k===-1)return;let se=y[k];se!==void 0&&(se.update(W.inputSource,W.frame,c||o),se.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",z);for(let W=0;W<y.length;W++){let k=M[W];k!==null&&(M[W]=null,y[W].disconnect(k))}C=null,I=null,x.reset();for(let W in p)delete p[W];e.setRenderTarget(S),h=null,m=null,f=null,r=null,g=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",L),r.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,fe=null,ge=null;b.depth&&(ge=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?ia:Oo,fe=b.stencil?na:gr);let Ee={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};f=this.getBinding(),m=f.createProjectionLayer(Ee),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),g=new Ni(m.textureWidth,m.textureHeight,{format:si,type:er,depthTexture:new Bs(m.textureWidth,m.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),g=new Ni(h.framebufferWidth,h.framebufferHeight,{format:si,type:er,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(W){for(let k=0;k<W.removed.length;k++){let se=W.removed[k],fe=M.indexOf(se);fe>=0&&(M[fe]=null,y[fe].disconnect(se))}for(let k=0;k<W.added.length;k++){let se=W.added[k],fe=M.indexOf(se);if(fe===-1){for(let Ee=0;Ee<y.length;Ee++)if(Ee>=M.length){M.push(se),fe=Ee;break}else if(M[Ee]===null){M[Ee]=se,fe=Ee;break}if(fe===-1)break}let ge=y[fe];ge&&ge.connect(se)}}let O=new X,Q=new X;function B(W,k,se){O.setFromMatrixPosition(k.matrixWorld),Q.setFromMatrixPosition(se.matrixWorld);let fe=O.distanceTo(Q),ge=k.projectionMatrix.elements,Ee=se.projectionMatrix.elements,pe=ge[14]/(ge[10]-1),D=ge[14]/(ge[10]+1),ce=(ge[9]+1)/ge[5],de=(ge[9]-1)/ge[5],Ce=(ge[8]-1)/ge[0],Me=(Ee[8]+1)/Ee[0],Ue=pe*Ce,ue=pe*Me,ve=fe/(-Ce+Me),Je=ve*-Ce;if(k.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Je),W.translateZ(ve),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ge[10]===-1)W.projectionMatrix.copy(k.projectionMatrix),W.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let rt=pe+ve,V=D+ve,P=Ue-Je,j=ue+(fe-Je),H=ce*D/V*rt,ie=de*D/V*rt;W.projectionMatrix.makePerspective(P,j,H,ie,rt,V),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function G(W,k){k===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(k.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let k=W.near,se=W.far;x.texture!==null&&(x.depthNear>0&&(k=x.depthNear),x.depthFar>0&&(se=x.depthFar)),R.near=w.near=_.near=k,R.far=w.far=_.far=se,(C!==R.near||I!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,I=R.far),R.layers.mask=W.layers.mask|6,_.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let fe=W.parent,ge=R.cameras;G(R,fe);for(let Ee=0;Ee<ge.length;Ee++)G(ge[Ee],fe);ge.length===2?B(R,_,w):R.projectionMatrix.copy(_.projectionMatrix),Z(W,R,fe)};function Z(W,k,se){se===null?W.matrix.copy(k.matrixWorld):(W.matrix.copy(se.matrixWorld),W.matrix.invert(),W.matrix.multiply(k.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(k.projectionMatrix),W.projectionMatrixInverse.copy(k.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=zo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(m===null&&h===null))return l},this.setFoveation=function(W){l=W,m!==null&&(m.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(W){return p[W]};let Y=null;function ne(W,k){if(u=k.getViewerPose(c||o),d=k,u!==null){let se=u.views;h!==null&&(e.setRenderTargetFramebuffer(g,h.framebuffer),e.setRenderTarget(g));let fe=!1;se.length!==R.cameras.length&&(R.cameras.length=0,fe=!0);for(let D=0;D<se.length;D++){let ce=se[D],de=null;if(h!==null)de=h.getViewport(ce);else{let Me=f.getViewSubImage(m,ce);de=Me.viewport,D===0&&(e.setRenderTargetTextures(g,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(g))}let Ce=E[D];Ce===void 0&&(Ce=new Gn,Ce.layers.enable(D),Ce.viewport=new Ht,E[D]=Ce),Ce.matrix.fromArray(ce.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(ce.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(de.x,de.y,de.width,de.height),D===0&&(R.matrix.copy(Ce.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),fe===!0&&R.cameras.push(Ce)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let D=f.getDepthInformation(se[0]);D&&D.isValid&&D.texture&&x.init(D,r.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let D=0;D<se.length;D++){let ce=se[D].camera;if(ce){let de=p[ce];de||(de=new xl,p[ce]=de);let Ce=f.getCameraImage(ce);de.sourceTexture=Ce}}}}for(let se=0;se<y.length;se++){let fe=M[se],ge=y[se];fe!==null&&ge!==void 0&&ge.update(fe,k,c||o)}Y&&Y(W,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),d=null}let J=new x1;J.setAnimationLoop(ne),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}},Js=new Nn,n_=new Pt;function i_(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,ed(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,b,S,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),f(x,p)):p.isMeshPhongMaterial?(s(x,p),u(x,p)):p.isMeshStandardMaterial?(s(x,p),m(x,p),p.isMeshPhysicalMaterial&&h(x,p,g)):p.isMeshMatcapMaterial?(s(x,p),d(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),v(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,b,S):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Hn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Hn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let b=e.get(p),S=b.envMap,g=b.envMapRotation;S&&(x.envMap.value=S,Js.copy(g),Js.x*=-1,Js.y*=-1,Js.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),x.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(Js)),x.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,b,S){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*b,x.scale.value=S*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function m(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function h(x,p,b){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let b=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function r_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let g=S.program;n.uniformBlockBinding(b,g)}function c(b,S){let g=r[b.id];g===void 0&&(d(b),g=u(b),r[b.id]=g,b.addEventListener("dispose",x));let y=S.program;n.updateUBOMapping(b,y);let M=e.render.frame;s[b.id]!==M&&(m(b),s[b.id]=M)}function u(b){let S=f();b.__bindingPointIndex=S;let g=i.createBuffer(),y=b.__size,M=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,g),g}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(b){let S=r[b.id],g=b.uniforms,y=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,A=g.length;M<A;M++){let T=Array.isArray(g[M])?g[M]:[g[M]];for(let _=0,w=T.length;_<w;_++){let E=T[_];if(h(E,M,_,y)===!0){let R=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],I=0;for(let F=0;F<C.length;F++){let L=C[F],z=v(L);typeof L=="number"||typeof L=="boolean"?(E.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,R+I,E.__data)):L.isMatrix3?(E.__data[0]=L.elements[0],E.__data[1]=L.elements[1],E.__data[2]=L.elements[2],E.__data[3]=0,E.__data[4]=L.elements[3],E.__data[5]=L.elements[4],E.__data[6]=L.elements[5],E.__data[7]=0,E.__data[8]=L.elements[6],E.__data[9]=L.elements[7],E.__data[10]=L.elements[8],E.__data[11]=0):(L.toArray(E.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,S,g,y){let M=b.value,A=S+"_"+g;if(y[A]===void 0)return typeof M=="number"||typeof M=="boolean"?y[A]=M:y[A]=M.clone(),!0;{let T=y[A];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return y[A]=M,!0}else if(T.equals(M)===!1)return T.copy(M),!0}return!1}function d(b){let S=b.uniforms,g=0,y=16;for(let A=0,T=S.length;A<T;A++){let _=Array.isArray(S[A])?S[A]:[S[A]];for(let w=0,E=_.length;w<E;w++){let R=_[w],C=Array.isArray(R.value)?R.value:[R.value];for(let I=0,F=C.length;I<F;I++){let L=C[I],z=v(L),O=g%y,Q=O%z.boundary,B=O+Q;g+=Q,B!==0&&y-B<z.storage&&(g+=y-B),R.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=g,g+=z.storage}}}let M=g%y;return M>0&&(g+=y-M),b.__size=g,b.__cache={},this}function v(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function x(b){let S=b.target;S.removeEventListener("dispose",x);let g=o.indexOf(S.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Dl=class{constructor(e={}){let{canvas:t=G0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let d=new Uint32Array(4),v=new Int32Array(4),x=null,p=null,b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,y=!1;this._outputColorSpace=$t;let M=0,A=0,T=null,_=-1,w=null,E=new Ht,R=new Ht,C=null,I=new ot(0),F=0,L=t.width,z=t.height,O=1,Q=null,B=null,G=new Ht(0,0,L,z),Z=new Ht(0,0,L,z),Y=!1,ne=new Zo,J=!1,W=!1,k=new Pt,se=new X,fe=new Ht,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function pe(){return T===null?O:1}let D=n;function ce(N,te){return t.getContext(N,te)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ze,!1),D===null){let te="webgl2";if(D=ce(te,N),D===null)throw ce(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let de,Ce,Me,Ue,ue,ve,Je,rt,V,P,j,H,ie,$,Te,be,Re,K,re,ye,Xe,He,Ne,Qe;function ee(){de=new My(D),de.init(),He=new Q3(D,de),Ce=new my(D,de,e,He),Me=new K3(D,de),Ce.reversedDepthBuffer&&m&&Me.buffers.depth.setReversed(!0),Ue=new Ty(D),ue=new O3,ve=new j3(D,de,Me,ue,Ce,He,Ue),Je=new xy(g),rt=new by(g),V=new P2(D),Ne=new dy(D,V),P=new wy(D,V,Ue,Ne),j=new Ey(D,P,V,Ue),re=new Ay(D,Ce,ve),be=new gy(ue),H=new B3(g,Je,rt,de,Ce,Ne,be),ie=new i_(g,ue),$=new k3,Te=new q3(de),K=new hy(g,Je,rt,Me,j,h,l),Re=new J3(g,j,Ce),Qe=new r_(D,Ue,Ce,Me),ye=new py(D,de,Ue),Xe=new Sy(D,de,Ue),Ue.programs=H.programs,g.capabilities=Ce,g.extensions=de,g.properties=ue,g.renderLists=$,g.shadowMap=Re,g.state=Me,g.info=Ue}ee();let ke=new vd(g,D);this.xr=ke,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let N=de.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=de.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(N){N!==void 0&&(O=N,this.setSize(L,z,!1))},this.getSize=function(N){return N.set(L,z)},this.setSize=function(N,te,me=!0){if(ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=N,z=te,t.width=Math.floor(N*O),t.height=Math.floor(te*O),me===!0&&(t.style.width=N+"px",t.style.height=te+"px"),this.setViewport(0,0,N,te)},this.getDrawingBufferSize=function(N){return N.set(L*O,z*O).floor()},this.setDrawingBufferSize=function(N,te,me){L=N,z=te,O=me,t.width=Math.floor(N*me),t.height=Math.floor(te*me),this.setViewport(0,0,N,te)},this.getCurrentViewport=function(N){return N.copy(E)},this.getViewport=function(N){return N.copy(G)},this.setViewport=function(N,te,me,he){N.isVector4?G.set(N.x,N.y,N.z,N.w):G.set(N,te,me,he),Me.viewport(E.copy(G).multiplyScalar(O).round())},this.getScissor=function(N){return N.copy(Z)},this.setScissor=function(N,te,me,he){N.isVector4?Z.set(N.x,N.y,N.z,N.w):Z.set(N,te,me,he),Me.scissor(R.copy(Z).multiplyScalar(O).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(N){Me.setScissorTest(Y=N)},this.setOpaqueSort=function(N){Q=N},this.setTransparentSort=function(N){B=N},this.getClearColor=function(N){return N.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(N=!0,te=!0,me=!0){let he=0;if(N){let oe=!1;if(T!==null){let Fe=T.texture.format;oe=Fe===Nf||Fe===Ff||Fe===Uf}if(oe){let Fe=T.texture.type,We=Fe===er||Fe===gr||Fe===ea||Fe===na||Fe===Df||Fe===Lf,Ke=K.getClearColor(),et=K.getClearAlpha(),dt=Ke.r,pt=Ke.g,ft=Ke.b;We?(d[0]=dt,d[1]=pt,d[2]=ft,d[3]=et,D.clearBufferuiv(D.COLOR,0,d)):(v[0]=dt,v[1]=pt,v[2]=ft,v[3]=et,D.clearBufferiv(D.COLOR,0,v))}else he|=D.COLOR_BUFFER_BIT}te&&(he|=D.DEPTH_BUFFER_BIT),me&&(he|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),K.dispose(),$.dispose(),Te.dispose(),ue.dispose(),Je.dispose(),rt.dispose(),j.dispose(),Ne.dispose(),Qe.dispose(),H.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",q),ke.removeEventListener("sessionend",xe),le.stop()};function Ge(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let N=Ue.autoReset,te=Re.enabled,me=Re.autoUpdate,he=Re.needsUpdate,oe=Re.type;ee(),Ue.autoReset=N,Re.enabled=te,Re.autoUpdate=me,Re.needsUpdate=he,Re.type=oe}function ze(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Le(N){let te=N.target;te.removeEventListener("dispose",Le),st(te)}function st(N){xt(N),ue.remove(N)}function xt(N){let te=ue.get(N).programs;te!==void 0&&(te.forEach(function(me){H.releaseProgram(me)}),N.isShaderMaterial&&H.releaseShaderCache(N))}this.renderBufferDirect=function(N,te,me,he,oe,Fe){te===null&&(te=ge);let We=oe.isMesh&&oe.matrixWorld.determinant()<0,Ke=Ie(N,te,me,he,oe);Me.setMaterial(he,We);let et=me.index,dt=1;if(he.wireframe===!0){if(et=P.getWireframeAttribute(me),et===void 0)return;dt=2}let pt=me.drawRange,ft=me.attributes.position,Mt=pt.start*dt,Ft=(pt.start+pt.count)*dt;Fe!==null&&(Mt=Math.max(Mt,Fe.start*dt),Ft=Math.min(Ft,(Fe.start+Fe.count)*dt)),et!==null?(Mt=Math.max(Mt,0),Ft=Math.min(Ft,et.count)):ft!=null&&(Mt=Math.max(Mt,0),Ft=Math.min(Ft,ft.count));let en=Ft-Mt;if(en<0||en===1/0)return;Ne.setup(oe,he,Ke,me,et);let Gt,Jt=ye;if(et!==null&&(Gt=V.get(et),Jt=Xe,Jt.setIndex(Gt)),oe.isMesh)he.wireframe===!0?(Me.setLineWidth(he.wireframeLinewidth*pe()),Jt.setMode(D.LINES)):Jt.setMode(D.TRIANGLES);else if(oe.isLine){let mt=he.linewidth;mt===void 0&&(mt=1),Me.setLineWidth(mt*pe()),oe.isLineSegments?Jt.setMode(D.LINES):oe.isLineLoop?Jt.setMode(D.LINE_LOOP):Jt.setMode(D.LINE_STRIP)}else oe.isPoints?Jt.setMode(D.POINTS):oe.isSprite&&Jt.setMode(D.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Jt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Jt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let mt=oe._multiDrawStarts,gn=oe._multiDrawCounts,zt=oe._multiDrawCount,xi=et?V.get(et).bytesPerElement:1,go=ue.get(he).currentProgram.getUniforms();for(let vi=0;vi<zt;vi++)go.setValue(D,"_gl_DrawID",vi),Jt.render(mt[vi]/xi,gn[vi])}else if(oe.isInstancedMesh)Jt.renderInstances(Mt,en,oe.count);else if(me.isInstancedBufferGeometry){let mt=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,gn=Math.min(me.instanceCount,mt);Jt.renderInstances(Mt,en,gn)}else Jt.render(Mt,en)};function Zt(N,te,me){N.transparent===!0&&N.side===Ct&&N.forceSinglePass===!1?(N.side=Hn,N.needsUpdate=!0,Be(N,te,me),N.side=Qi,N.needsUpdate=!0,Be(N,te,me),N.side=Ct):Be(N,te,me)}this.compile=function(N,te,me=null){me===null&&(me=N),p=Te.get(me),p.init(te),S.push(p),me.traverseVisible(function(oe){oe.isLight&&oe.layers.test(te.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),N!==me&&N.traverseVisible(function(oe){oe.isLight&&oe.layers.test(te.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();let he=new Set;return N.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Fe=oe.material;if(Fe)if(Array.isArray(Fe))for(let We=0;We<Fe.length;We++){let Ke=Fe[We];Zt(Ke,me,oe),he.add(Ke)}else Zt(Fe,me,oe),he.add(Fe)}),p=S.pop(),he},this.compileAsync=function(N,te,me=null){let he=this.compile(N,te,me);return new Promise(oe=>{function Fe(){if(he.forEach(function(We){ue.get(We).currentProgram.isReady()&&he.delete(We)}),he.size===0){oe(N);return}setTimeout(Fe,10)}de.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let U=null;function ae(N){U&&U(N)}function q(){le.stop()}function xe(){le.start()}let le=new x1;le.setAnimationLoop(ae),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(N){U=N,ke.setAnimationLoop(N),N===null?le.stop():le.start()},ke.addEventListener("sessionstart",q),ke.addEventListener("sessionend",xe),this.render=function(N,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(te),te=ke.getCamera()),N.isScene===!0&&N.onBeforeRender(g,N,te,T),p=Te.get(N,S.length),p.init(te),S.push(p),k.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),ne.setFromProjectionMatrix(k,ji,te.reversedDepth),W=this.localClippingEnabled,J=be.init(this.clippingPlanes,W),x=$.get(N,b.length),x.init(),b.push(x),ke.enabled===!0&&ke.isPresenting===!0){let Fe=g.xr.getDepthSensingMesh();Fe!==null&&_e(Fe,te,-1/0,g.sortObjects)}_e(N,te,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(Q,B),Ee=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,Ee&&K.addToRenderList(x,N),this.info.render.frame++,J===!0&&be.beginShadows();let me=p.state.shadowsArray;Re.render(me,N,te),J===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=x.opaque,oe=x.transmissive;if(p.setupLights(),te.isArrayCamera){let Fe=te.cameras;if(oe.length>0)for(let We=0,Ke=Fe.length;We<Ke;We++){let et=Fe[We];we(he,oe,N,et)}Ee&&K.render(N);for(let We=0,Ke=Fe.length;We<Ke;We++){let et=Fe[We];Se(x,N,et,et.viewport)}}else oe.length>0&&we(he,oe,N,te),Ee&&K.render(N),Se(x,N,te);T!==null&&A===0&&(ve.updateMultisampleRenderTarget(T),ve.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(g,N,te),Ne.resetDefaultState(),_=-1,w=null,S.pop(),S.length>0?(p=S[S.length-1],J===!0&&be.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function _e(N,te,me,he){if(N.visible===!1)return;if(N.layers.test(te.layers)){if(N.isGroup)me=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(te);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ne.intersectsSprite(N)){he&&fe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(k);let We=j.update(N),Ke=N.material;Ke.visible&&x.push(N,We,Ke,me,fe.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ne.intersectsObject(N))){let We=j.update(N),Ke=N.material;if(he&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),fe.copy(N.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),fe.copy(We.boundingSphere.center)),fe.applyMatrix4(N.matrixWorld).applyMatrix4(k)),Array.isArray(Ke)){let et=We.groups;for(let dt=0,pt=et.length;dt<pt;dt++){let ft=et[dt],Mt=Ke[ft.materialIndex];Mt&&Mt.visible&&x.push(N,We,Mt,me,fe.z,ft)}}else Ke.visible&&x.push(N,We,Ke,me,fe.z,null)}}let Fe=N.children;for(let We=0,Ke=Fe.length;We<Ke;We++)_e(Fe[We],te,me,he)}function Se(N,te,me,he){let oe=N.opaque,Fe=N.transmissive,We=N.transparent;p.setupLightsView(me),J===!0&&be.setGlobalState(g.clippingPlanes,me),he&&Me.viewport(E.copy(he)),oe.length>0&&tt(oe,te,me),Fe.length>0&&tt(Fe,te,me),We.length>0&&tt(We,te,me),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function we(N,te,me,he){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[he.id]===void 0&&(p.state.transmissionRenderTarget[he.id]=new Ni(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?ta:er,minFilter:dn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));let Fe=p.state.transmissionRenderTarget[he.id],We=he.viewport||E;Fe.setSize(We.z*g.transmissionResolutionScale,We.w*g.transmissionResolutionScale);let Ke=g.getRenderTarget(),et=g.getActiveCubeFace(),dt=g.getActiveMipmapLevel();g.setRenderTarget(Fe),g.getClearColor(I),F=g.getClearAlpha(),F<1&&g.setClearColor(16777215,.5),g.clear(),Ee&&K.render(me);let pt=g.toneMapping;g.toneMapping=Or;let ft=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),p.setupLightsView(he),J===!0&&be.setGlobalState(g.clippingPlanes,he),tt(N,me,he),ve.updateMultisampleRenderTarget(Fe),ve.updateRenderTargetMipmap(Fe),de.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Ft=0,en=te.length;Ft<en;Ft++){let Gt=te[Ft],Jt=Gt.object,mt=Gt.geometry,gn=Gt.material,zt=Gt.group;if(gn.side===Ct&&Jt.layers.test(he.layers)){let xi=gn.side;gn.side=Hn,gn.needsUpdate=!0,Ae(Jt,me,he,mt,gn,zt),gn.side=xi,gn.needsUpdate=!0,Mt=!0}}Mt===!0&&(ve.updateMultisampleRenderTarget(Fe),ve.updateRenderTargetMipmap(Fe))}g.setRenderTarget(Ke,et,dt),g.setClearColor(I,F),ft!==void 0&&(he.viewport=ft),g.toneMapping=pt}function tt(N,te,me){let he=te.isScene===!0?te.overrideMaterial:null;for(let oe=0,Fe=N.length;oe<Fe;oe++){let We=N[oe],Ke=We.object,et=We.geometry,dt=We.group,pt=We.material;pt.allowOverride===!0&&he!==null&&(pt=he),Ke.layers.test(me.layers)&&Ae(Ke,te,me,et,pt,dt)}}function Ae(N,te,me,he,oe,Fe){N.onBeforeRender(g,te,me,he,oe,Fe),N.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),oe.onBeforeRender(g,te,me,he,N,Fe),oe.transparent===!0&&oe.side===Ct&&oe.forceSinglePass===!1?(oe.side=Hn,oe.needsUpdate=!0,g.renderBufferDirect(me,te,he,oe,N,Fe),oe.side=Qi,oe.needsUpdate=!0,g.renderBufferDirect(me,te,he,oe,N,Fe),oe.side=Ct):g.renderBufferDirect(me,te,he,oe,N,Fe),N.onAfterRender(g,te,me,he,oe,Fe)}function Be(N,te,me){te.isScene!==!0&&(te=ge);let he=ue.get(N),oe=p.state.lights,Fe=p.state.shadowsArray,We=oe.state.version,Ke=H.getParameters(N,oe.state,Fe,te,me),et=H.getProgramCacheKey(Ke),dt=he.programs;he.environment=N.isMeshStandardMaterial?te.environment:null,he.fog=te.fog,he.envMap=(N.isMeshStandardMaterial?rt:Je).get(N.envMap||he.environment),he.envMapRotation=he.environment!==null&&N.envMap===null?te.environmentRotation:N.envMapRotation,dt===void 0&&(N.addEventListener("dispose",Le),dt=new Map,he.programs=dt);let pt=dt.get(et);if(pt!==void 0){if(he.currentProgram===pt&&he.lightsStateVersion===We)return Ze(N,Ke),pt}else Ke.uniforms=H.getUniforms(N),N.onBeforeCompile(Ke,g),pt=H.acquireProgram(Ke,et),dt.set(et,pt),he.uniforms=Ke.uniforms;let ft=he.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ft.clippingPlanes=be.uniform),Ze(N,Ke),he.needsLights=nt(N),he.lightsStateVersion=We,he.needsLights&&(ft.ambientLightColor.value=oe.state.ambient,ft.lightProbe.value=oe.state.probe,ft.directionalLights.value=oe.state.directional,ft.directionalLightShadows.value=oe.state.directionalShadow,ft.spotLights.value=oe.state.spot,ft.spotLightShadows.value=oe.state.spotShadow,ft.rectAreaLights.value=oe.state.rectArea,ft.ltc_1.value=oe.state.rectAreaLTC1,ft.ltc_2.value=oe.state.rectAreaLTC2,ft.pointLights.value=oe.state.point,ft.pointLightShadows.value=oe.state.pointShadow,ft.hemisphereLights.value=oe.state.hemi,ft.directionalShadowMap.value=oe.state.directionalShadowMap,ft.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,ft.spotShadowMap.value=oe.state.spotShadowMap,ft.spotLightMatrix.value=oe.state.spotLightMatrix,ft.spotLightMap.value=oe.state.spotLightMap,ft.pointShadowMap.value=oe.state.pointShadowMap,ft.pointShadowMatrix.value=oe.state.pointShadowMatrix),he.currentProgram=pt,he.uniformsList=null,pt}function Ye(N){if(N.uniformsList===null){let te=N.currentProgram.getUniforms();N.uniformsList=oa.seqWithValue(te.seq,N.uniforms)}return N.uniformsList}function Ze(N,te){let me=ue.get(N);me.outputColorSpace=te.outputColorSpace,me.batching=te.batching,me.batchingColor=te.batchingColor,me.instancing=te.instancing,me.instancingColor=te.instancingColor,me.instancingMorph=te.instancingMorph,me.skinning=te.skinning,me.morphTargets=te.morphTargets,me.morphNormals=te.morphNormals,me.morphColors=te.morphColors,me.morphTargetsCount=te.morphTargetsCount,me.numClippingPlanes=te.numClippingPlanes,me.numIntersection=te.numClipIntersection,me.vertexAlphas=te.vertexAlphas,me.vertexTangents=te.vertexTangents,me.toneMapping=te.toneMapping}function Ie(N,te,me,he,oe){te.isScene!==!0&&(te=ge),ve.resetTextureUnits();let Fe=te.fog,We=he.isMeshStandardMaterial?te.environment:null,Ke=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ns,et=(he.isMeshStandardMaterial?rt:Je).get(he.envMap||We),dt=he.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pt=!!me.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),ft=!!me.morphAttributes.position,Mt=!!me.morphAttributes.normal,Ft=!!me.morphAttributes.color,en=Or;he.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(en=g.toneMapping);let Gt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Jt=Gt!==void 0?Gt.length:0,mt=ue.get(he),gn=p.state.lights;if(J===!0&&(W===!0||N!==w)){let ii=N===w&&he.id===_;be.setState(he,N,ii)}let zt=!1;he.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==gn.state.version||mt.outputColorSpace!==Ke||oe.isBatchedMesh&&mt.batching===!1||!oe.isBatchedMesh&&mt.batching===!0||oe.isBatchedMesh&&mt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&mt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&mt.instancing===!1||!oe.isInstancedMesh&&mt.instancing===!0||oe.isSkinnedMesh&&mt.skinning===!1||!oe.isSkinnedMesh&&mt.skinning===!0||oe.isInstancedMesh&&mt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&mt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&mt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&mt.instancingMorph===!1&&oe.morphTexture!==null||mt.envMap!==et||he.fog===!0&&mt.fog!==Fe||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==be.numPlanes||mt.numIntersection!==be.numIntersection)||mt.vertexAlphas!==dt||mt.vertexTangents!==pt||mt.morphTargets!==ft||mt.morphNormals!==Mt||mt.morphColors!==Ft||mt.toneMapping!==en||mt.morphTargetsCount!==Jt)&&(zt=!0):(zt=!0,mt.__version=he.version);let xi=mt.currentProgram;zt===!0&&(xi=Be(he,te,oe));let go=!1,vi=!1,Ba=!1,xn=xi.getUniforms(),Ii=mt.uniforms;if(Me.useProgram(xi.program)&&(go=!0,vi=!0,Ba=!0),he.id!==_&&(_=he.id,vi=!0),go||w!==N){Me.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),xn.setValue(D,"projectionMatrix",N.projectionMatrix),xn.setValue(D,"viewMatrix",N.matrixWorldInverse);let ui=xn.map.cameraPosition;ui!==void 0&&ui.setValue(D,se.setFromMatrixPosition(N.matrixWorld)),Ce.logarithmicDepthBuffer&&xn.setValue(D,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&xn.setValue(D,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,vi=!0,Ba=!0)}if(oe.isSkinnedMesh){xn.setOptional(D,oe,"bindMatrix"),xn.setOptional(D,oe,"bindMatrixInverse");let ii=oe.skeleton;ii&&(ii.boneTexture===null&&ii.computeBoneTexture(),xn.setValue(D,"boneTexture",ii.boneTexture,ve))}oe.isBatchedMesh&&(xn.setOptional(D,oe,"batchingTexture"),xn.setValue(D,"batchingTexture",oe._matricesTexture,ve),xn.setOptional(D,oe,"batchingIdTexture"),xn.setValue(D,"batchingIdTexture",oe._indirectTexture,ve),xn.setOptional(D,oe,"batchingColorTexture"),oe._colorsTexture!==null&&xn.setValue(D,"batchingColorTexture",oe._colorsTexture,ve));let Pi=me.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&re.update(oe,me,xi),(vi||mt.receiveShadow!==oe.receiveShadow)&&(mt.receiveShadow=oe.receiveShadow,xn.setValue(D,"receiveShadow",oe.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Ii.envMap.value=et,Ii.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&te.environment!==null&&(Ii.envMapIntensity.value=te.environmentIntensity),vi&&(xn.setValue(D,"toneMappingExposure",g.toneMappingExposure),mt.needsLights&&Ve(Ii,Ba),Fe&&he.fog===!0&&ie.refreshFogUniforms(Ii,Fe),ie.refreshMaterialUniforms(Ii,he,O,z,p.state.transmissionRenderTarget[N.id]),oa.upload(D,Ye(mt),Ii,ve)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(oa.upload(D,Ye(mt),Ii,ve),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&xn.setValue(D,"center",oe.center),xn.setValue(D,"modelViewMatrix",oe.modelViewMatrix),xn.setValue(D,"normalMatrix",oe.normalMatrix),xn.setValue(D,"modelMatrix",oe.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let ii=he.uniformsGroups;for(let ui=0,Ku=ii.length;ui<Ku;ui++){let Ss=ii[ui];Qe.update(Ss,xi),Qe.bind(Ss,xi)}}return xi}function Ve(N,te){N.ambientLightColor.needsUpdate=te,N.lightProbe.needsUpdate=te,N.directionalLights.needsUpdate=te,N.directionalLightShadows.needsUpdate=te,N.pointLights.needsUpdate=te,N.pointLightShadows.needsUpdate=te,N.spotLights.needsUpdate=te,N.spotLightShadows.needsUpdate=te,N.rectAreaLights.needsUpdate=te,N.hemisphereLights.needsUpdate=te}function nt(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,te,me){let he=ue.get(N);he.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),ue.get(N.texture).__webglTexture=te,ue.get(N.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:me,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,te){let me=ue.get(N);me.__webglFramebuffer=te,me.__useDefaultFramebuffer=te===void 0};let ct=D.createFramebuffer();this.setRenderTarget=function(N,te=0,me=0){T=N,M=te,A=me;let he=!0,oe=null,Fe=!1,We=!1;if(N){let et=ue.get(N);if(et.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(D.FRAMEBUFFER,null),he=!1;else if(et.__webglFramebuffer===void 0)ve.setupRenderTarget(N);else if(et.__hasExternalTextures)ve.rebindTextures(N,ue.get(N.texture).__webglTexture,ue.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ft=N.depthTexture;if(et.__boundDepthTexture!==ft){if(ft!==null&&ue.has(ft)&&(N.width!==ft.image.width||N.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(N)}}let dt=N.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(We=!0);let pt=ue.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(pt[te])?oe=pt[te][me]:oe=pt[te],Fe=!0):N.samples>0&&ve.useMultisampledRTT(N)===!1?oe=ue.get(N).__webglMultisampledFramebuffer:Array.isArray(pt)?oe=pt[me]:oe=pt,E.copy(N.viewport),R.copy(N.scissor),C=N.scissorTest}else E.copy(G).multiplyScalar(O).floor(),R.copy(Z).multiplyScalar(O).floor(),C=Y;if(me!==0&&(oe=ct),Me.bindFramebuffer(D.FRAMEBUFFER,oe)&&he&&Me.drawBuffers(N,oe),Me.viewport(E),Me.scissor(R),Me.setScissorTest(C),Fe){let et=ue.get(N.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+te,et.__webglTexture,me)}else if(We){let et=te;for(let dt=0;dt<N.textures.length;dt++){let pt=ue.get(N.textures[dt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+dt,pt.__webglTexture,me,et)}}else if(N!==null&&me!==0){let et=ue.get(N.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,et.__webglTexture,me)}_=-1},this.readRenderTargetPixels=function(N,te,me,he,oe,Fe,We,Ke=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=ue.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&We!==void 0&&(et=et[We]),et){Me.bindFramebuffer(D.FRAMEBUFFER,et);try{let dt=N.textures[Ke],pt=dt.format,ft=dt.type;if(!Ce.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=N.width-he&&me>=0&&me<=N.height-oe&&(N.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ke),D.readPixels(te,me,he,oe,He.convert(pt),He.convert(ft),Fe))}finally{let dt=T!==null?ue.get(T).__webglFramebuffer:null;Me.bindFramebuffer(D.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(N,te,me,he,oe,Fe,We,Ke=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=ue.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&We!==void 0&&(et=et[We]),et)if(te>=0&&te<=N.width-he&&me>=0&&me<=N.height-oe){Me.bindFramebuffer(D.FRAMEBUFFER,et);let dt=N.textures[Ke],pt=dt.format,ft=dt.type;if(!Ce.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.bufferData(D.PIXEL_PACK_BUFFER,Fe.byteLength,D.STREAM_READ),N.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ke),D.readPixels(te,me,he,oe,He.convert(pt),He.convert(ft),0);let Ft=T!==null?ue.get(T).__webglFramebuffer:null;Me.bindFramebuffer(D.FRAMEBUFFER,Ft);let en=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await H0(D,en,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Fe),D.deleteBuffer(Mt),D.deleteSync(en),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,te=null,me=0){let he=Math.pow(2,-me),oe=Math.floor(N.image.width*he),Fe=Math.floor(N.image.height*he),We=te!==null?te.x:0,Ke=te!==null?te.y:0;ve.setTexture2D(N,0),D.copyTexSubImage2D(D.TEXTURE_2D,me,0,0,We,Ke,oe,Fe),Me.unbindTexture()};let at=D.createFramebuffer(),on=D.createFramebuffer();this.copyTextureToTexture=function(N,te,me=null,he=null,oe=0,Fe=null){Fe===null&&(oe!==0?(Vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=oe,oe=0):Fe=0);let We,Ke,et,dt,pt,ft,Mt,Ft,en,Gt=N.isCompressedTexture?N.mipmaps[Fe]:N.image;if(me!==null)We=me.max.x-me.min.x,Ke=me.max.y-me.min.y,et=me.isBox3?me.max.z-me.min.z:1,dt=me.min.x,pt=me.min.y,ft=me.isBox3?me.min.z:0;else{let Pi=Math.pow(2,-oe);We=Math.floor(Gt.width*Pi),Ke=Math.floor(Gt.height*Pi),N.isDataArrayTexture?et=Gt.depth:N.isData3DTexture?et=Math.floor(Gt.depth*Pi):et=1,dt=0,pt=0,ft=0}he!==null?(Mt=he.x,Ft=he.y,en=he.z):(Mt=0,Ft=0,en=0);let Jt=He.convert(te.format),mt=He.convert(te.type),gn;te.isData3DTexture?(ve.setTexture3D(te,0),gn=D.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(ve.setTexture2DArray(te,0),gn=D.TEXTURE_2D_ARRAY):(ve.setTexture2D(te,0),gn=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,te.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,te.unpackAlignment);let zt=D.getParameter(D.UNPACK_ROW_LENGTH),xi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),go=D.getParameter(D.UNPACK_SKIP_PIXELS),vi=D.getParameter(D.UNPACK_SKIP_ROWS),Ba=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Gt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Gt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,dt),D.pixelStorei(D.UNPACK_SKIP_ROWS,pt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ft);let xn=N.isDataArrayTexture||N.isData3DTexture,Ii=te.isDataArrayTexture||te.isData3DTexture;if(N.isDepthTexture){let Pi=ue.get(N),ii=ue.get(te),ui=ue.get(Pi.__renderTarget),Ku=ue.get(ii.__renderTarget);Me.bindFramebuffer(D.READ_FRAMEBUFFER,ui.__webglFramebuffer),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ku.__webglFramebuffer);for(let Ss=0;Ss<et;Ss++)xn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ue.get(N).__webglTexture,oe,ft+Ss),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ue.get(te).__webglTexture,Fe,en+Ss)),D.blitFramebuffer(dt,pt,We,Ke,Mt,Ft,We,Ke,D.DEPTH_BUFFER_BIT,D.NEAREST);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(oe!==0||N.isRenderTargetTexture||ue.has(N)){let Pi=ue.get(N),ii=ue.get(te);Me.bindFramebuffer(D.READ_FRAMEBUFFER,at),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,on);for(let ui=0;ui<et;ui++)xn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pi.__webglTexture,oe,ft+ui):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pi.__webglTexture,oe),Ii?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ii.__webglTexture,Fe,en+ui):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ii.__webglTexture,Fe),oe!==0?D.blitFramebuffer(dt,pt,We,Ke,Mt,Ft,We,Ke,D.COLOR_BUFFER_BIT,D.NEAREST):Ii?D.copyTexSubImage3D(gn,Fe,Mt,Ft,en+ui,dt,pt,We,Ke):D.copyTexSubImage2D(gn,Fe,Mt,Ft,dt,pt,We,Ke);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ii?N.isDataTexture||N.isData3DTexture?D.texSubImage3D(gn,Fe,Mt,Ft,en,We,Ke,et,Jt,mt,Gt.data):te.isCompressedArrayTexture?D.compressedTexSubImage3D(gn,Fe,Mt,Ft,en,We,Ke,et,Jt,Gt.data):D.texSubImage3D(gn,Fe,Mt,Ft,en,We,Ke,et,Jt,mt,Gt):N.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Fe,Mt,Ft,We,Ke,Jt,mt,Gt.data):N.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Fe,Mt,Ft,Gt.width,Gt.height,Jt,Gt.data):D.texSubImage2D(D.TEXTURE_2D,Fe,Mt,Ft,We,Ke,Jt,mt,Gt);D.pixelStorei(D.UNPACK_ROW_LENGTH,zt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,go),D.pixelStorei(D.UNPACK_SKIP_ROWS,vi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ba),Fe===0&&te.generateMipmaps&&D.generateMipmap(gn),Me.unbindTexture()},this.initRenderTarget=function(N){ue.get(N).__webglFramebuffer===void 0&&ve.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?ve.setTextureCube(N,0):N.isData3DTexture?ve.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?ve.setTexture2DArray(N,0):ve.setTexture2D(N,0),Me.unbindTexture()},this.resetState=function(){M=0,A=0,T=null,Me.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var Ll=i=>[1.223,1.37,1.327,1.2295,1.327][i];function M1(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new Rt,u=i===1||i===4,f=i===0,m=i===2,h=e(),d=e(),v=e(),x=e(),p=e(),b=e(),S=[5464426,1063218,16119803,13963809,14937846][i],g=[13168636,8974380,411851,15856107,35583][i],y=u?15398126:1384497,M=1250841,A=4277066,T=395531,_=12105130,w=1253930,E=Ll(i),{sin:R,cos:C,PI:I}=Math,F=(Z,Y,ne)=>Z.map((J,W)=>J+(Y[W]-J)*ne);function L(Z,Y,ne,...J){for(let W=1;W<J.length;W++)Z.bar(Y,ne,J[W-1],J[W],7)}function z(Z,Y,ne,J=!1){let W=[],k=ne[0].length;for(let fe=1;fe<ne.length;fe++)for(let ge=1;ge<k;ge++){let Ee=fe*k+ge;W.push(Ee-k-1,Ee-1,Ee,Ee-k-1,Ee,Ee-k)}let se=new yt;se.setAttribute("position",new ut(ne.flat(2),3)),se.setIndex(J?W.reverse():W),se.computeVertexNormals(),Z.put(se,Y,0,0,0)}function O(Z,Y,ne,J=!1,W=4){let k=ne[0].map((ge,Ee)=>new bi(ne.map(pe=>new X(...pe[Ee])),!1,"catmullrom",.42)),se=W*(ne.length-1),fe=Array.from({length:se+1},(ge,Ee)=>k.map(pe=>pe.getPoint(Ee/se).toArray()));return z(Z,Y,fe,J),fe}let Q=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];x.box(M,0,.762,0,1.27,.534,3.71),x.box(3093558,0,.479,0,1.2,.072,3.25),x.box(T,0,.937,.01,1.349,.344,1.676);let B=Q[0][0],G=Q[11][0];x.box(M,0,.851,B+.123,1.507,.45,.293),x.box(M,0,.91,G-.117,1.484,.572,.254),x.box(A,0,.582,B+.18,1.126,.088,.544,.18);for(let Z of[-1,1]){let Y=(H,ie,$)=>[H*Z,ie,$],ne=(H,ie,$,...Te)=>L(H,ie,$,...Te.map(be=>Y(...be))),J=(H,ie,$,Te,be,Re)=>z(H,ie,[[Y(...$),Y(...Te)],[Y(...Re),Y(...be)]],Z<0),W=Q.map(([H,ie,$,Te,be,Re],K)=>{let re=K===0?.031:K===11?-.043:0;return[Y(0,ie,H),Y($*.59,ie*.72+Te*.28+.006,H),Y($,Te,H+re*.46),Y($*.43+be*.57,Te*.51+Re*.49+.015,H+re*.76),Y(be,Re,H+re)]}),k=(H,ie,$,Te,be=0,Re=4)=>O(H,ie,W.slice($,Te+1).map(K=>K.slice(be,Re+1)),Z<0),se=k(h,S,0,3),fe=k(v,w,3,5),ge=k(h,u?M:S,5,8,0,2),Ee=k(v,659737,5,8,2,4),pe=k(v,w,8,10,0,2);k(h,u?M:S,8,10,2,4),k(h,S,10,11),L(x,M,.013,...W[3]),L(x,M,.016,...W[5].slice(0,3)),L(x,M,.012,...W[8].slice(0,3)),L(x,M,.012,...pe.map(H=>H[2])),L(x,M,.02,...fe.map(H=>H[2])),L(x,M,.02,...ge.map(H=>H[2])),L(x,M,.021,...Ee[Ee.length-1]),L(x,M,.016,...Ee[8]),L(x,M,.016,...Ee.map(H=>H[2])),L(x,A,.007,...se.map(H=>H[2]));let D=(H,ie,$)=>z(h,S,[H,H.map(([Te,be,Re])=>[Te,$,ie])]);if(D(W[0],B-.013,1.016),D(W[11],G+.012,u?1.12:1.057),u){let H=[...fe,...ge.slice(1),...pe.slice(1)].map(ie=>ie[2]);L(x,A,.025,...H),L(b,g,.008,...H.map(([ie,$,Te])=>[ie+Z*.012,$+.02,Te])),ne(x,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),x.box(M,Z*.933,1.517,-.482,.117,.062,.101)}else ne(x,M,.025,[.727,1.268,-.126],[.883,1.339,-.182]),h.put(new Cn(1,12,7).scale(.1,.056,.057),m?M:S,Z*.905,1.349,-.19),d.box(_,Z*.91,1.35,-.143,.136,.066,.012,0,-Z*.16);let ce=u?.931:.847,de=u?1.32:1.17,Me=W.map(H=>H[4]).map(([H,ie,$])=>{let Te=Math.abs($)<.793?ce:.635;return[[H,ie,$],Y(Te,ie-.06,$),Y(Te,.675,$),Y(Te-.054,.548,$)]});O(h,S,Me,Z<0,3);for(let H of[-1,1]){let ie=[],$=[],Te=[],be=u?1.62:1.45;for(let Re=0;Re<=26;Re++){let K=be*(2*Re/26-1),re=E*H+(.647+Math.max(0,1.327-E)*Math.max(0,H*R(K)))*R(K),ye=.62+.657*C(K),Xe=1.116+.046*C(K),He=.642+.179*C(K),Ne=.702+(u?.706:.604)*C(K);ie.push([Y(He-.043,Ne-.046,re),Y(He+.015,Ne,re),Y(.946,ye+.055,re),Y(Xe-.027,ye+.007,re),Y(Xe,ye-.024,re)]),$.push([Y(Xe,ye-.023,re),Y(Xe-.007,ye-.06,re),Y(Xe-.066,ye-.065,re),Y(.694,ye-.088,re)]),Te.push(Y(Xe,ye-.024,re))}if(z(h,m?H<0?S:g:u?S:2106408,ie,Z<0),m&&H<0){let Re=ie.slice(1,12).map((K,re)=>{let ye=F(K[3],K[4],.11),Xe=F(K[2],K[3],.43+re*.048);return[ye,Xe].map(([He,Ne,Qe])=>[He+.005*Z,Ne+.006,Qe-.005])});z(b,g,Re,Z<0)}z(h,T,$,Z<0),L(x,M,.011,...Te);for(let Re=3;Re<25;Re+=5){let[K,re,ye]=Te[Re];d.bar(_,.009,[K-.01*Z,re,ye],[K+.005*Z,re,ye],6)}}let Ue=(H,ie,$=0)=>[ce+$+.025*(ie-.646),ie,H];J(h,S,Ue(-.764,.645),Ue(.763,.645),Ue(.763,de),Ue(-.764,de));let ue=(H,ie,$,Te,be,Re)=>{J(b,H,Ue(ie,$,.006),Ue(ie+Re,$,.006),Ue(Te+Re,be,.006),Ue(Te,be,.006))};if(u){for(let H=0;H<3;H++){let ie=-.353+.088*H;ue(H===2?y:g,ie,.686,ie+.192,1.244,.057),ue(H===0?y:g,ie+.539,.774,ie+.67,1.112,.054)}J(b,g,Ue(-.255,.757,.009),Ue(.217,.907,.009),Ue(.245,1.007,.009),Ue(-.214,.866,.009)),J(b,y,Ue(.218,1.013,.009),Ue(.742,1.187,.009),Ue(.742,1.234,.009),Ue(.216,1.068,.009)),ne(x,T,.013,Ue(-.524,1.304,.015),Ue(-.476,.671,.015),Ue(.614,.671,.015),Ue(.567,1.323,.015))}else if(m){J(b,g,Ue(-.71,.658,.01),Ue(.72,.658,.01),Ue(.72,.974,.01),Ue(-.71,.775,.01)),ue(g,.301,.793,.609,1.169,.149),ue(6471423,.236,.819,.526,1.169,.022),ne(x,T,.007,Ue(.59,1.17,.013),Ue(.58,.676,.013),Ue(-.517,.676,.013),Ue(-.52,1.163,.013));for(let H=0;H<2;H++){let ie=(Te,be)=>Ue(-.23-Z*(Te+(H-.5)*.169+.024*be),1.003+be*.106,.018),$=(Te,be)=>[[-Te,-be*.67],[-Te,be*.67],[-Te*.53,be],[Te*.53,be],[Te,be*.67],[Te,-be*.67],[Te*.53,-be],[-Te*.53,-be],[-Te,-be*.67]].map(([Re,K])=>ie(Re,H?.395+.606*K:K));z(b,T,[$(.071,1),$(.04,H?.55:.734)].map(Te=>Te.map(be=>Y(...be)))),H&&J(b,T,ie(.035,.171),ie(.071,.171),ie(.017,-1),ie(-.022,-1))}x.box(T,Z*.486,1.715,.176,.044,.121,.16),J(b,g,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),J(b,g,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{ue(g,-.394,.659,-.067,1.172,.198),ue(y,-.172,.659,.155,1.172,.039);for(let H=0;H<4;H++)ue(T,-.702+H*.056,.73,-.643+H*.056,1.071,.036);ne(x,T,.01,Ue(.616,1.2,.014),Ue(.615,.67,.014),Ue(-.504,.67,.014))}x.box(M,Z*(ce+.018),de-.063,.47,.026,.034,.153),ne(x,M,.049,[ce,.58,-.708],[ce,.58,.707]),ne(d,_,.014,[ce+.04,.574,-.695],[ce+.04,.574,.695]);let ve=B-.047,Je=u?1.102:1.056,rt=u?.626:.884,V=u?.178:.135,j=(u?[[.042,Je-.055],[.124,Je],[.323,Je-.013],[.388,Je-.096],[.319,rt+.054],[.226,rt],[.078,rt+.036]]:[[.028,Je-.023],[.088,Je],[.281,Je-.014],[.294,Je-.06],[.266,rt+.016],[.106,rt],[.031,rt+.037]]).map(([H,ie])=>Y(H,ie,ve));j.push(j[0]),z(h,T,[j,j.map(()=>Y(V,(Je+rt)/2,ve-.002))]),L(m?b:d,m?g:u?A:_,u||m?.02:.011,...j);for(let H=0;H<7;H++){let ie=.07+H*(u?.041:.032);ne(x,u?M:A,.007,[ie,rt+.036,ve-.006],[ie,Je-.025,ve-.006])}if(u){ne(p,12124159,.016,[.433,1.092,ve],[.78,1.122,B-.017],[.88,1.165,-1.886]),ne(p,g,.008,[.462,1.063,ve],[.781,1.09,B-.017]),ne(x,M,.027,[.39,.668,ve],[.725,.737,ve],[.864,1.044,-1.928]);for(let H=0;H<3;H++)ne(x,A,.013,[.473,.766+H*.052,ve],[.689,.824+H*.052,ve])}else if(m){J(b,T,[.313,.917,ve-.012],[.715,.924,ve+.006],[.796,1.084,ve+.052],[.34,1.047,ve-.01]),x.box(T,Z*.529,.985,ve,.378,.118,.036);for(let $ of[.428,.588])d.bar(A,.043,Y($,.997,ve-.022),Y($,.997,ve-.027),20),x.bar(w,.032,Y($,.997,ve-.028),Y($,.997,ve-.031),16),p.bar(16773066,.012,Y($,.997,ve-.032),Y($,.997,ve-.033),12);for(let $ of[.354,.515])ne(p,16755466,.014,[$,1.005,ve-.036],[$+.04,.956,ve-.036],[$+.112,.961,ve-.036],[$+.166,1.024,ve-.036]);ne(p,16759066,.009,[.34,1.017,ve-.036],[.569,1.027,ve-.036],[.732,1.041,ve-.036]);let H=[[0,ve-.056,.83,.584],[.46,ve-.053,.849,.584],[.74,ve-.029,.884,.598],[.87,ve+.008,.922,.605],[1.013,ve+.061,.979,.639],[1.12,ve+.134,1.015,.703]],ie=H.map(([$,Te,be,Re])=>[Y($,be+.023,Te+.084),Y($,be,Te),Y($,be-.057,Te-.016),Y($,be-.079,Te+.014)]);O(h,S,ie,Z<0),O(h,S,H.slice(3).map(([$,Te,be,Re])=>[Y($,be-.05,Te-.006),Y($,Re+.041,Te-.008),Y($,Re,Te-.025)]),Z<0),O(x,T,H.map(([$,Te,be,Re])=>[Y($,Re+.035,Te+.074),Y($,Re+.031,Te-.056),Y($,Re,Te-.055),Y($,Re,Te+.13)]),Z<0),J(b,T,[.514,.6,ve-.021],[.873,.628,ve+.001],[.867,.865,ve+.015],[.548,.796,ve-.02]);for(let $=0;$<8;$++)x.box(M,Z*(.589+.027*$),.713,ve-.022,.01,.15,.012);ne(b,g,.017,[0,1.085,B-.012],[.29,1.084,B-.012],[.714,1.102,B+.028],[.88,1.149,B+.147]);for(let $ of[.278,.578])d.bar(_,.017,Y($,1.161,-1.811),Y($,1.177,-1.811),14);h.box(S,Z*.516,.701,B-.057,.058,.23,.099,0,0,Z*.126),h.box(S,Z*.851,.718,B-.057,.065,.246,.108,0,-Z*.22,-Z*.09),x.box(T,Z*.245,.712,B-.051,.489,.166,.02);for(let $=0;$<4;$++)x.box(A,Z*.249,.65+.033*$,B-.067,.391,.01,.014);ne(b,g,.024,[.713,.868,ve-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{O(h,S,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([H,ie])=>{let $=B+.317-ie;return[Y(H,.903,$+.031),Y(H,.88,$),Y(H,.853,$+.01),Y(H,.848,$+.067)]}),Z<0),x.box(T,Z*.525,.985,B-.036,.395,.157,.073);for(let H of[.444,.596])x.bar(A,.067,Y(H,.989,ve),Y(H,.989,ve-.034),18),p.put(new Kt(.048,.008,5,22),16773070,Z*H,.989,ve-.037),p.bar(16774374,.022,Y(H,.989,ve-.034),Y(H,.989,ve-.039),12);p.box(16756524,Z*.697,.984,ve-.027,.025,.082,.014),ne(x,M,.024,[.133,.675,ve],[.733,.7,ve]);for(let H=0;H<3;H++)ne(x,A,.008,[.13,.75+H*.036,ve],[.666,.75+H*.036,ve])}if(m||ne(d,_,.023,[.498,.533,B+.386],[.599,.634,B-.044],[.764,.684,B-.038]),u){x.box(T,Z*.558,.704,2.006,.228,.109,.065);for(let H of[.684,.715])ne(d,_,.006,[.47,H,2.041],[.646,H,2.041]);p.box(11726591,Z*.558,.739,2.041,.17,.008,.007)}else if(m)for(let H of[.487,.629])x.bar(T,.069,Y(H,.714,1.858),Y(H,.714,2.016),24),d.bar(_,.065,Y(H,.714,2.015),Y(H,.714,2.035),24),x.bar(T,.052,Y(H,.714,2.035),Y(H,.714,2.041),24);else ne(x,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),ne(d,_,.088,[.558,.714,1.931],[.558,.714,2.035]),ne(x,T,.07,[.558,.714,2.03],[.558,.714,2.041]);x.put(new Kt(.052,.014,6,14),16007439,Z*.331,.55,1.974);for(let H of[.074,.224,.369])x.box(M,H*Z,.528,1.819,.027,.133,.342,-.15);if(u){let H=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];ne(x,M,.066,...H),ne(p,16720392,.019,...H.map(([ie,$,Te])=>[ie,$,Te+.065])),ne(p,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let ie=0;ie<5;ie++)ne(x,A,.015,[.084,.792+ie*.063,2.014],[.603,.815+ie*.063,2.014]);ne(d,g,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),ne(x,M,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(m)x.box(T,Z*.566,1.081,1.93,.468,.159,.037),J(b,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),ne(p,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),ne(p,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),ne(p,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),ne(h,S,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),ne(p,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),x.box(M,Z*.422,1.707,.107,.052,.112,.094);else if(x.bar(T,.121,Y(.63,1.075,1.83),Y(.63,1.075,1.934),24),p.put(new Kt(.088,.019,6,24),16718089,Z*.63,1.075,1.943),p.box(16760183,Z*.63,1.074,1.947,.104,.017,.013),!f){for(let ie=0;ie<4;ie++)x.box(A,Z*.214,.809+.046*ie,1.924,.419,.012,.021);ne(h,S,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(ne(x,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),x.box(M,Z*.913,1.554,1.881,.032,.145,.21,-.095),ne(x,A,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){ne(x,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),ne(x,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let ie of[.189,.784])ne(x,A,.031,[.467,1.659,ie],[.467,1.795,ie]);for(let ie of[1.79,1.931])ne(x,M,.02,[.642,ie,.061],[.642,ie,.944]);for(let ie of[.061,.33,.65,.944])ne(x,M,.017,[.642,1.794,ie],[.642,1.932,ie]);x.box(6119492,.295*Z,1.977,.521,.542,.342,.664),x.box(3159597,.295*Z,2.086,.521,.558,.035,.688);for(let ie of[.103,.263,.423])x.box(M,ie*Z,1.972,.521,.04,.367,.682);for(let ie of[.241,.74])x.box(M,.298*Z,1.974,ie,.555,.37,.038);for(let ie of[.324,.63])x.box(_,.581*Z,2.078,ie,.017,.074,.051)}}}if(m){x.box(T,0,1.79,.108,1.198,.114,.139);for(let Z=-6;Z<=6;Z++)d.bar(_,.042,[Z*.086,1.79,.03],[Z*.086,1.79,.041],10),p.bar(14809087,.033,[Z*.086,1.79,.021],[Z*.086,1.79,.031],10);x.box(M,0,1.256,-.86,.667,.095,.611,.127),x.box(T,0,1.308,-1.168,.59,.065,.022),h.box(g,0,1.007,1.908,.683,.267,.058),x.box(T,0,.995,1.956,.598,.164,.034);for(let Z=-1;Z<=1;Z++)d.box(A,0,.995+Z*.041,1.978,.559,.009,.009)}if(u||(x.box(M,0,1.564,1.886,1.821,.045,.202,-.1),h.box(m?g:S,0,1.568,1.98,1.808,.042,.027),p.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let Z=l(3355444,!1,1,0);Z.rotation.y=-I/2,Z.position.set(0,1.004,2.028),c.add(Z);for(let Y of[1.79,1.931])for(let ne of[.061,.944])x.bar(M,.019,[-.649,Y,ne],[.649,Y,ne]);x.box(M,0,1.853,.027,1.236,.098,.059);for(let Y=-10;Y<=10;Y++)p.box(16772286,Y*.054,1.858,-.004,.041,.053,.014)}for(let[Z,Y]of[[x,n],[h,r],[d,t],[v,a],[p,o],[b,r]]){let ne=Z.finish(Y);ne.castShadow=Y!==o,ne.receiveShadow=Y!==o,m&&(ne.scale.y=.927),c.add(ne)}return c}var{sin:js,cos:s_,max:o_,min:w1,abs:S1}=Math,Ul=i=>(i=Oe(i,0,1),i*i*(3-2*i));function _d(i,e,t,n,r){let s=.382*n+1.87*t+.064*e+1.05*js(.094*e-.36*t),o=.64*n+2.46*t-.145*e+.5*js(.053*e+.4*t),a=.182*i+.053*e+1.32*t,l=.29*(js(s)+.32*js(2*s-1.35))+.128*js(o)+.23*js(a),c=xo(e,t);return c+(-.38-c)*Ul((r-.1)/25.9)+.024+Ul((r-.05)/11.95)*o_(l,-r*.041)}function la(i,e,t){let n=[];if(!i.beach||i.t<0)return n;for(let r of i.list){let s=r.i,o=e.i===s,a=r.v;if(r.out||r.done||r.reboot||a<1.4||r.air>0||r.y-De(r.x,r.s)>.18||!o&&(S1(e.s-r.s)>72||S1(e.x-r.x)>56))continue;let l=t?.[s]?.tires,c=js(r.yaw),u=s_(r.yaw),f=i.series===3?Ll(r.model):r.model===1||r.model===3?1.37:1.327;for(let m=0;m<4;m++){let h=m%2===0,d=m<2?-1:1,v=h?f:-f,x=l?.[m]?.contact;if(x&&x.gap>.12)continue;let p=x?.x??r.x+d*.93*u+v*c,b=x?.s??r.s-d*.93*c+v*u,S=p-vt(b),g=S-qi(b,i.t);if(g<=0)continue;let y=_d(p,b,i.t,S,g),M=Oe((r.vx-a*c)*d*.025,-.17,.17),A=w1(1.15,a/42),T=w1(1.25,A*(.18+.82*Ul(g/3.1))*Ul(g/.42)*(1+M)*(1-Ul((x?.gap||0)/.12)));n.push({i:s,k:m,x:p,s:b,y,dx:c,ds:u,side:d,front:h,reach:g,power:T,speed:a,local:o})}}return n}function a_(){let e=new Uint8Array(32768),t=242;for(let r=0;r<e.length;r++)e[r]=(t=Math.imul(t,1664525)+1013904223>>>0)>>>24;let n=new hn(e,128,128,Al);return n.wrapS=n.wrapT=un,n.generateMipmaps=!0,n.magFilter=kt,n.minFilter=dn,n.needsUpdate=!0,n}var l_=`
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
`,c_=`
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
`;function T1(i){let e;return(t,n)=>{if(!t.length){e&&(e.visible=!1);return}if(!e){let a=new Xt(1,1,64,12).translate(.5,.5,0),l=new Rn;l.setIndex(a.index),l.setAttribute("position",a.attributes.position);for(let u of["center","heading"])l.setAttribute(u,new nn(new Float32Array(80),4).setUsage(Dt));let c=new wt({uniforms:{clock:{value:n},grains:{value:a_()}},vertexShader:l_,fragmentShader:c_,transparent:!0,depthWrite:!1,side:Ct});c.forceSinglePass=!0,e=new lt(l,c),e.frustumCulled=!1,e.renderOrder=3,e.name="Breaking tire sheets",i.add(e)}e.material.uniforms.clock.value=n;let{center:r,heading:s}=e.geometry.attributes,o=0;for(let a of t)!a.front||a.power<.03||o>=20||(r.setXYZW(o,a.x,a.y,-a.s,a.power),s.setXYZW(o++,a.dx,a.ds,a.side,a.i*17.7+a.k*3.7));e.visible=o>0,e.geometry.instanceCount=o,o&&(r.needsUpdate=s.needsUpdate=!0)}}var f_=[16733472,16760107,2342074,13445445,13813921,7768388],u_=[3156521,2106411,6700328,3288116,2368549],h_=[9195576,14655082,6502700,11694413,10444094],zr=9012608,kr=1381658,Fl=15851441;function A1(i,e,t,n,r,s,o=null){let a=Math.imul(s+37,2654435761),l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;l(),l(),l();let c=L=>L[Math.floor(l()*L.length)],u=c(f_),f=c(u_),m=c([3554118,4932408,2170659]),h=c(h_),d=l()<.44?h:f,v=.94+l()*.14,x=Math.cos(r)*v,p=Math.sin(r)*v,b=(L,z,O,Q,B=1)=>i.pt(e+x*L+p*O,t+z*v,n+x*O-p*L,Q,B),S=(L,z,O,Q,B)=>i.quad(b(...L,B),b(...z,B),b(...O,B),b(...Q,B));function g(L,z,O,Q,B=6){let G=z[0]-L[0],Z=z[1]-L[1],Y=z[2]-L[2],ne=Math.hypot(G,Z),J=Math.hypot(ne,Y),W=ne?Z/ne:1,k=ne?-G/ne:0,se=k*Y/J,fe=-W*Y/J,ge=ne/J,Ee;for(let[pe,D,ce=D,de=1]of Q){let Ce=[];for(let Me=0;Me<B;Me++){let Ue=(Me+.5)*Math.PI*2/B,ue=D*Math.cos(Ue),ve=ce*Math.sin(Ue);Ce.push(b(L[0]+G*pe+W*ue+se*ve,L[1]+Z*pe+k*ue+fe*ve,L[2]+Y*pe+ge*ve,O,de))}if(Ee)for(let Me=0;Me<B;Me++){let Ue=(Me+1)%B;i.quad(Ee[Me],Ce[Me],Ce[Ue],Ee[Ue])}else for(let Me=1;Me<B-1;Me++)i.tri(Ce[0],Ce[Me],Ce[Me+1]);Ee=Ce}for(let pe=1;pe<B-1;pe++)i.tri(Ee[0],Ee[pe+1],Ee[pe])}let y=(L,z,O,Q,B,G,Z,Y=6)=>g([L,z,O],[L,z+G,O],Z,[[0,Q,B,.65],[1,Q,B]],Y),M=(L,z,O,Q,B,G)=>g(L,z,G,[[O,Q],[O+B,Q]],5),A=l()>.5?1:-1,T=A*l()*.09,_=.19+l()*.16,w=(l()-.5)*.27,E=Math.floor(l()*6);for(let L of[-1,1]){let z=L*_,O=L*w,Q=[z,.115,O],B=[z*.77,.53,O*.63+.082],G=[L*.108,.99,0];y(z,-.04,O+.049,.106,.171,.18,kr),g(Q,B,kr,[[0,.083],[.52,.102],[.87,.092]]),M(Q,B,.63,.113,.084,L===A?u:zr),g(B,G,m,[[-.16,.089],[.22,.115],[.77,.14],[1,.113]]),y(B[0],.456,B[2]+.08,.091,.049,.15,L===A?zr:f,5),L===A&&y(G[0]+L*.135,.728,.01,.065,.105,.154,f,4)}g([0,.89,0],[T,1.61,.07],f,[[0,.186,.134,.6],[.34,.195,.132],[.76,.286,.173],[.89,.283,.16],[1,.127,.105]],8),y(T*.2,1.014,.014,.237,.168,.09,kr,8),y(T*.2,1.024,.175,.082,.03,.062,zr,4),S([-.145,1.116,.176],[-.087,1.116,.18],[T*.6+.051,1.325,.219],[T*.6-.012,1.325,.218],10120776),S([T*.6-.012,1.325,.218],[T*.6+.051,1.325,.219],[T+.178,1.526,.212],[T+.116,1.526,.23],10120776),S([T-.186,1.391,.183],[T-.084,1.398,.228],[T-.101,1.503,.215],[T-.206,1.5,.174],u),S([T-.129,1.41,.222],[T-.101,1.415,.23],[T-.138,1.488,.21],[T-.166,1.49,.201],Fl);for(let L of[-1,1]){let z=L===A||E===1||E===4,O=[T+L*.244,1.487,.054],Q=z?[T+L*(.502+l()*.056),1.618+l()*.146,.119]:[T+L*.416,1.203,.067],B=z?[Q[0]+L*(l()*.33-.19),Q[1]+.318,.141+l()*.14]:E===0||E===3?[T+L*.206,1.081,.173]:[Q[0]+L*.062,.904,.234],G=i;o&&L===A&&(o.pivot=[e+x*O[0]+p*O[2],t+O[1]*v,n+x*O[2]-p*O[0]],i=o),g(O,Q,d,[[-.08,.091],[.42,.104],[1.1,.072]]),g(Q,B,kr,[[-.08,.072],[.26,.091],[.89,.058]]),M(Q,B,.64,.081,.114,L===A?u:zr),y(B[0],B[1]-.08,B[2],.083,.086,.167,f),y(B[0],B[1]+.009,B[2]+.047,.079,.044,.046,zr,4),y(B[0]-L*.07,B[1]-.033,B[2]+.026,.037,.046,.078,kr,5),i=G;let Z=O[0]+L*.036;if(g([Z,1.467,.06],[Z,1.635,.06],L===A?zr:kr,[[0,.147,.158,.44],[.76,.135,.147],[1,.081,.086]]),L===A)for(let Y of[-1,1]){let ne=Z+L*.057,J=.06+Y*.068;i.tri(b(ne-.035,1.599,J-.03,Fl),b(ne+.035,1.599,J+.03,Fl),b(ne+L*.078,1.763,J,zr))}}let I=T;y(I,1.556,.084,.166,.156,.106,u,8),S([I,1.556,-.035],[I,1.657,-.05],[I-.206,1.626,-.357],[I-.172,1.562,-.387],u),S([I-.172,1.562,-.387],[I-.206,1.626,-.357],[I-.243,1.552,-.576],[I-.215,1.528,-.52],u);let F=c([u,kr,zr,Fl]);g([I,1.624,.102],[I,1.952,.102],F,[[0,.097,.116,.7],[.38,.156,.167],[.76,.15,.168],[.94,.102,.118],[1,.052,.075]],8),y(I,1.752,.16,.159,.152,.087,kr,8);for(let L of[-1,1]){let z=I+L*.012,O=I+L*.123;S([z,1.774,.306],[O,1.779,.253],[O,1.823,.258],[z,1.823,.309],4762299),S([z,1.813,.308],[O,1.814,.259],[O,1.826,.264],[z,1.826,.31],Fl)}y(I,1.65,.226,.099,.081,.11,kr);for(let L=-1;L<=1;L++)y(I+.034*L,1.678,.301,.012,.01,.063,zr,4);if(s%3===1)for(let L=0;L<4;L++){let z=-.027+L*.071;g([I,1.893,z],[I,2.059-.024*L,z-.044],u,[[0,.04,.055],[1,.012,.031]],4)}}var{sin:Nl,cos:Bl,PI:bd}=Math,bn=3487290,hs=1250329,pi=7632503,Vr=13556449,Qs=9652264,Md=4467235,R1=15390628,d_=16749609,xu=[12993057,4489088,15049511,8923431,6911571,12235684],E1=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]];function C1(i){let e=Math.hypot(...i);return i.map(t=>t/e)}function I1(i,e,t,n,r,s=0){let o=Bl(r),a=Nl(r),l=(b,S)=>De(e+o*b+a*S,-n+a*b-o*S),c=b=>Math.max(-.55,Math.min(.55,b)),u=c((l(0,1)-l(0,-1))*.5),f=c(l(.5,0)-l(-.5,0));function m([b,S,g]){let y=b+S*s;return[e+o*y+a*g,t+S+f*y+u*g,n-a*y+o*g]}function h(b,S,g,y,M,A=.74,T=1){i.panel(m(b),m(S),m(g),m(y),M,A,T)}function d(b,S,g,y,M,A,T,_=0){let w=(Q,B,G)=>[b+Q*y*.5+_*B*.5,S+B*M*.5,g+G*A*.5],E=w(-1,-1,1),R=w(1,-1,1),C=w(1,-1,-1),I=w(-1,-1,-1),F=w(-1,1,1),L=w(1,1,1),z=w(1,1,-1),O=w(-1,1,-1);h(E,R,L,F,T),h(R,C,z,L,T),h(C,I,O,z,T),h(I,E,F,O,T),h(F,L,z,O,T,1.19,1.19),h(I,C,R,E,T,.43,.43)}function v(b,S,g,y){let M=C1(S),A=C1(E1(M,Math.abs(M[1])>.9?[1,0,0]:[0,1,0])),T=E1(M,A),_=g.map(([E,R,C,I=1])=>{let F=[];for(let L=0;L<y;L++){let z=L*2*bd/y,O=b.map((Q,B)=>Q+M[B]*E+R*(A[B]*Bl(z)+T[B]*Nl(z)));F.push(i.pt(...m(O),C,I))}return F});function w(E,R){for(let C=0;C<y;C++){let I=(C+1)%y;i.quad(E[C],E[I],R[I],R[C])}}for(let E=1;E<_.length;E++)w(_[E-1],_[E]);return{seal(){for(let E=1;E<y-1;E++){let R=_[0],C=_.at(-1);i.tri(R[0],R[E+1],R[E]),i.tri(C[0],C[E],C[E+1])}},close(){w(_.at(-1),_[0])}}}function x(b,S,g,y,M=4,A=!1){let T=S.map((w,E)=>w-b[E]),_=v(b,T,[[0,g,y,.77],[Math.hypot(...T),g,y,1.12]],M);A&&_.seal()}function p(b,S,g,y,M=12){v(b,S,[[-y,g*.51,pi],[-y,g*.85,hs],[-y*.66,g,bn,.65],[y*.66,g,bn,.66],[y,g*.85,hs],[y,g*.51,pi]],M).close()}return{bar:x,box:d,plate:h,lathe:v,tire:p}}function P1(i,e,t,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=I1(i,e,t-.032,n,r,s%2?.115:-.12),f=xu[s%xu.length],m=s%3===1?Vr:pi,h=s%3*.09;for(let d of[-1,1]){let v=d===1?1.06:-.92,x=d===1?.424:.463,p=d===1?.119:.176;u([0,x,v],[1,0,0],x,p),o([-.222,x,v],[.222,x,v],.093,pi,7,!0);for(let b=0;b<3;b++){let S=b*bd/3,g=Nl(S)*x*.55,y=Bl(S)*x*.55;o([0,x-g,v-y],[0,x+g,v+y],.027,Vr)}for(let b=0;b<12;b++){let S=b*bd/6,g=(y,M)=>[y*p,x+Nl(S+M)*x*1.014,v+Bl(S+M)*x*1.014];l(g(-.68,-.13),g(.68,-.03),g(.68,.14),g(-.68,.04),4801600)}for(let b=0;b<4;b++){let S=.83+b*.37,g=(y,M)=>[y*p*1.1,x+Nl(S+M)*(x+.052),v+Bl(S+M)*(x+.052)];l(g(-1,0),g(1,0),g(1,.37),g(-1,.37),d===1?bn:f)}}for(let d of[-1,1]){let v=d*.164;o([d*.18,.46,-.92],[v,.36,.31],.048,bn),o([d*.18,.46,-.92],[v,.82,-.41],.044,Vr),o([v,.36,.31],[v,1.04,.55],.057,bn),o([v,1.04,.55],[v,.82,-.41],.047,f),o([v,.82,-.41],[v,.36,-.16],.036,bn),o([v,.421,1.06],[v,.83,.812],.061,f,6),o([v,.83,.812],[v,1.25,.56],.039,m,6),o([v,1.25,.56],[.42*d,1.48+h,.36],.031,Vr),o([.42*d,1.48+h,.36],[.605*d,1.46+h,.275],.04,hs,5,!0),o([.42*d,1.48+h,.36],[.49*d,1.64+h,.39],.016,Vr),a(.49*d,1.65+h,.39,.133,.075,.036,pi);let x=[d*.25,.53,.13],p=[d*.286,.32,-.25];o(x,p,.066,Qs,6);let b=[d*.292,.57+h,-1.26];o(p,b,.068,pi,7),c(b,[0,.25+h,-1],[[-.51,.09,bn],[-.09,.107,bn],[-.03,.107,Vr],[0,.091,Vr],[.001,.073,hs],[-.1,.065,hs]],7),a(d*.275,.305,-.01,.21,.053,.123,bn)}o([-.36,.36,-.22],[-.48,-.04,-.44],.027,pi),a(0,.41,-.03,.43,.32,.52,bn);for(let d of[-1,1]){o([0,.42,0],[0,.765,.243*d],.153,hs,6,!0);for(let v=0;v<4;v++){let x=.555+.058*v,p=d*(.096+.047*v),b=v===3?Vr:pi;l([-.185,x,p+.094],[.185,x,p+.094],[.185,x,p-.094],[-.185,x,p-.094],b);for(let S of[-.185,.185])l([S,x-.019,p-.094],[S,x-.019,p+.094],[S,x,p+.094],[S,x,p-.094],b)}}if(o([-.25,.439,-.06],[.25,.439,-.06],.154,pi,8,!0),a(0,.847,-.482,.406,.115,.556,Md),o([-.192,.849,-.72],[.192,.849,-.72],.096,hs,5,!0),c([0,.996,0],[0,.16,1],[[-.28,.075,bn],[-.04,.215,f],[.29,.237,f],[.49,.12,f]],8).seal(),a(0,1.24,.199,.075,.037,.32,R1),o([-.22,1.198,.575],[.22,1.198,.575],.047,bn),c([0,1.139,.72],[0,0,1],[[-.09,.095,bn],[.096,.166,bn],[.119,.166,Vr],[.127,.128,16760649,2],[.151,.076,16773057,4]],9).seal(),a(0,.962,-1.125,.196,.077,.085,14956055),s%2)for(let d of[-1,1])a(d*.283,.755,-.782,.184,.24,.369,Md),a(d*.283,.815,-.782,.201,.066,.391,bn),a(d*.383,.771,-.782,.012,.072,.059,d_)}function D1(i,e,t,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=I1(i,e,t,n,r),f=s+1^298223,m=()=>((f=Math.imul(f,1664525)+1013904223|0)>>>0)/4294967296,h=xu[s%xu.length];if(s%3===0){a(0,.194,0,2.96,.38,1.24,Qs),a(-.944,.48,0,1.16,.245,1.3,h,-.11),a(1.057,.445,0,.78,.221,1.32,bn,.065),a(.25,1.035,0,1.26,.084,1.1,h);for(let d of[-1,1])o([-.89,.53,d*.618],[-.335,1.026,d*.526],.068,bn),o([1.023,.523,d*.614],[.807,1.025,d*.526],.077,Qs),o([.32,.28,d*.573],[.314,1.035,d*.526],.047,bn),o([-.98,.518,d*.616],[1.19,.525,d*.616],.037,pi),u([-1,.17,d*.64],[0,0,1],.358,.117,9);o([-1.6,.228,-.76],[-1.57,.312,.752],.086,pi),u([1.078,.108,.857],[0,1,.163],.365,.112,9)}else if(s%3===1){for(let d=0;d<3;d++){let v=d===0?h:Qs,x=d===2?[.936,.129,.18]:[m()*.47-.16,1,m()*.31-.13];c(d===2?[.293,.22,.26]:[-1+d*.807,-.148,-.123],x,[[0,.315,bn],[.252,.31,v],[.281,.334,pi],[.329,.31,v],[.604,.299,v],[.671,.331,R1],[.834,.292,v],[.92,.315,bn]],9).seal()}for(let d=0;d<4;d++)a(-.973,.033,.485+d*.156,1.215,.122,.127,Md);u([.21,.122,-.678],[0,1,.31],.413,.121,10)}else{a(-.235,.378,.056,1.641,.78,.552,bn,.21);for(let d=0;d<12;d++)a(-.91+.124*d,.416,.35,.057,.625,.077,d%3?pi:Qs,.16);a(-.132,.851,.101,1.751,.195,.711,h);for(let d of[-1,1])o([-.137+d*.598,.815,.415],[-.137+d*.598,.815,.482],.144,hs,8,!0),o([1+d*.167,.275,.12],[1+d*.25,1.328+.317*d,-.13],.077,Qs,6);u([1.05,.134,.213],[0,1,.316],.436,.146,10),u([1.097,.406,.057],[0,1,.212],.419,.129,10)}for(let d=0;d<8;d++){let v=m()*2.9-1.45,x=(d%2?1:-1)*(.6+m()*.51),p=.12+m()*.27;l([v,-.073,x],[v+.28,-.05,x+.18],[v+.381,p,x+.044],[v-.12,p*.47,x-.18],d%2?pi:Qs),d%3===0&&o([v-.26,.02,x+.135],[v+.181,p,x-.073],.04,bn)}}var{min:p_,max:eo,abs:Ti,sin:yn,cos:rr,PI:_u}=Math,Si=i=>(i=Oe(i,0,1),i*i*(3-2*i)),fa=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function m_(){let e=fa(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=Si(o-c),m=Si(a-u),h=l-1,d=c&h,v=c+1&h,x=(u&h)*32,p=(u+1&h)*32;return(n[x+d]*(1-f)+n[x+v]*f)*(1-m)+(n[p+d]*(1-f)+n[p+v]*f)*m}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),m=(o*22+a*4)*_u*2/512+c*14+u*1.3+f*.62,h=(o*19+a*7)*_u*2/512+c*11+u*2.2,d=m+.31*rr(m)+.33*yn(h-m);t[l]=e()*255,t[l+1]=Oe(125+yn(d)*83+rr(2*d+.7)*25+yn(h)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new hn(t,512,512,si);return s.wrapT=s.wrapS=un,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=kt,s.minFilter=dn,s.needsUpdate=!0,s}var g_=[.963,.963,1.036,.906,.897];function x_(i){let e=1.42*yn(.039*i)+.47*yn(.102*i);return[-2.65+e+.84*yn(.061*i),2.65+e-.76*yn(.084*i),-6.02+1.82*yn(.026*i+.9)+.63*yn(.124*i+.21),6.13+1.78*yn(.043*i+2.45)+.74*rr(.112*i),3.6*yn(.031*i+.17)+.56*rr(.106*i)]}function v_(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Oe(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),m=4*((a-1&r)*e+l),h=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(h,m,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(h,m,3,.72)}let o=new hn(n,e,e,si);return o.wrapS=o.wrapT=un,o.anisotropy=4,o.minFilter=dn,o.magFilter=kt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function y_(i,e){let t=new St({roughness:.97,vertexColors:!0}),n={value:0},r=v_(i),s=new Vs().load("sand.webp",()=>{n.value=1});return s.wrapT=s.wrapS=ur,s.anisotropy=8,t.onBeforeCompile=o=>{o.uniforms.driftAtlas={value:i},o.uniforms.sandPhoto={value:s},o.uniforms.driftSlopes={value:r},o.uniforms.photoReady=n,o.uniforms.coast=e,o.vertexShader=`
   ${ac}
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
  `)},t}function Ol(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,m,h=1){let d=i.length/3,v=n.get(m);return v||(v=new ot(m),n.set(m,v)),i.push(c,u,f),e.push(v.r*h,v.g*h,v.b*h),d}function s(c,u,f,m){t.push(c,u,f,c,f,m)}function o(c,u,f,m,h,d=1,v=1){s(r(...c,h,d),r(...u,h,d),r(...f,h,v),r(...m,h,v))}function a(c,u,f,m,h,d,v){let x=c-m/2,p=c+m/2,b=f-d/2,S=f+d/2,g=u+h;o([x,u,S],[p,u,S],[p,g,S],[x,g,S],v,.77),o([p,u,S],[p,u,b],[p,g,b],[p,g,S],v,.77),o([p,u,b],[x,u,b],[x,g,b],[p,g,b],v,.77),o([x,u,b],[x,u,S],[x,g,S],[x,g,b],v,.77),o([x,g,S],[p,g,S],[p,g,b],[x,g,b],v)}function l(c){let u=new yt;u.setAttribute("position",new ut(i,3)),u.setAttribute("color",new ut(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new lt(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var _r=[0];for(let i=1;i<=40;i++)_r.push(i*.3);for(let i=1;i<=7;i++)_r.push(12+i*6/7);for(let i=1;i<=72;i++)_r.push(18+i*1.75);for(let i=1;i<=31;i++)_r.push(144+i*2.4);for(let i=1;i<=6;i++)_r.push(218.4+i*3.6);for(let i=1;i<=12;i++)_r.push(240+8*2**i);_r.unshift(..._r.slice(1).reverse().map(i=>-i));var __=_r.filter(i=>i<48);function*b_(i,e,t,n){let r=n?__:_r,s=r.length,o=e/2,a=new yt,l=s*(o+1),c=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*4),m=new Float32Array(l),h=new Float32Array(l*3),d=new Uint16Array(o*(s-1)*6),v=0;for(let b=0;b<=o;b++){b%10===0&&(yield);let S=i+b*2,g=vt(S),y=tn(S),M=n?0:Ui(S),A=x_(S),T=S<500?46:1e3*Math.round(S/1e3),_=Ti(S-T)<2.5&&T<=Vn;for(let w=0;w<s;w++){let E=r[w],R=Ti(E),C=g+E,I=De(C,S);if(n&&E>16&&(I-=2.3*Si((E-16)/13)),R<y){let z=0;for(let O=0;O<5;O++){let Q=Ti(Ti(E-A[O])-g_[O]);z=eo(z,Si(1-Q/.48)*(O<2?1:.66))}I-=.019*z*Si(y-R)}let F=b*s+w;for(let z=0;z<4;z++)f[F*4+z]=A[z];m[F]=A[4],c[3*F]=C,c[3*F+1]=I,c[3*F+2]=-S,u[2*F]=E,u[2*F+1]=y;let L=.962+(1-Si((R-156)/84))*(.052*rr(C*.19+S*.1)+.079*yn(I*.32+C*.04));if(R>16&&R<178&&M<.95){let z=0;for(let O of[7,17,29]){let Q=C+O*.786,B=S+O*.618,G=De(Q,B)-I;z=eo(z,Si((G/O-.411)/.215))}L*=1-.44*z*Si((R-16)/12)*Si((178-R)/60)}if(_){let z=Ti(C-vt(T))-tn(T)-1.38;L*=1-.64*Si(1-Math.hypot(z*.57,(S-T)*.48))}if(h[3*F]=(.887-.076*M)*L,h[3*F+1]=(.484+.226*M)*L,h[3*F+2]=(.219+.328*M)*L,b&&w){let z=F-s-1,O=F-s,Q=F-1,B=!1;if(R>13&&R<240){let G=c[z*3+1]+I,Z=c[O*3+1]+c[Q*3+1];if(Ti(G-Z)>.01){let Y=2*De((C+c[z*3])*.5,S-1);B=Ti(G-Y)>Ti(Z-Y)}}B?(d[v++]=z,d[v++]=O,d[v++]=Q,d[v++]=O,d[v++]=F,d[v++]=Q):(d[v++]=z,d[v++]=O,d[v++]=F,d[v++]=z,d[v++]=F,d[v++]=Q)}}}yield,a.setAttribute("position",new _t(c,3)),a.setAttribute("uv",new _t(u,2)),a.setAttribute("color",new _t(h,3)),a.setAttribute("grooves",new _t(f,4)),a.setAttribute("skid",new _t(m,1)),a.setIndex(new _t(d,1)),a.computeVertexNormals();for(let b of[0,o]){let S=i+b*2;for(let g=0;g<s;g++){let y=b*s+g,M=c[y*3],A=De(M-.65,S)-De(M+.65,S),T=De(M,S+.65)-De(M,S-.65),_=1/Math.hypot(A,1.3,T);a.attributes.normal.setXYZ(y,_*A,_*1.3,_*T)}}let x=a.attributes.normal.array;for(let b=0;b<x.length;b+=3){let S=.69*x[b]+.48*x[b+1]-.54*x[b+2],g=Si((.43-S)/.48);h[b]*=1-.42*g,h[b+1]*=1-.43*g,h[b+2]*=1-.21*g}let p=new lt(a,t);return p.receiveShadow=!0,p}function M_(i,e){let t=new zs({vertexColors:!0});return t.onBeforeCompile=n=>{n.uniforms.scree={value:i},n.uniforms.coast=e,n.vertexShader=`varying vec3 vButte;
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
  `)},t}function vu(i,e,t,n,r,s,o=!1){let l=e()*6,c=[],u=.32+.54*e(),f=.83+.68*e(),m=e()*.42;for(let b=0;b<34;b++){let S=l+2*_u*(b+.34*e())/34,g=e()**4,y=.93+.078*yn(5*S)+.058*rr(7*S)+e()*.1-.17*g,M=.012*yn(S*3)+.03*e()-.08*g-m*Si((.46+yn(S))*.9);c.push([rr(S)*y,yn(S)*y*f,M,.91+.15*e()-.51*g])}let h=.43+.19*e(),d=fa(t*713+n*831|0),v=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[h-.11,.9,10703669],[h-.05,.8,8404528],[h,.81,11757121],[h+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],x;for(let b=0;b<v.length;b++){let[S,g,y]=v[b],M=[],A=b>=2&&b<=6?d:e;for(let T=0;T<34;T++){let[_,w,E,R]=c[T],C=g*(1+eo(0,S)*(u-.66))*(.96+.08*A())*s,I=r*(S+eo(0,S)**2*E)+.34*(d()-.5);if(o){let F=eo(0,S),L=C*(1-.91*F*F),z=[5786692,7496530,7694164,7496272,6509893,8943465][b%6];M.push(i.pt(t+_*L-F*r*.08,I,n+w*L+F*r*.12,z,R*(.84+d()*.32)))}else M.push(i.pt(t+_*C,I,n+w*C,y,R*(.84+d()*.32)))}if(b)for(let T=0;T<34;T++){let _=(T+1)%34;i.quad(x[_],x[T],M[T],M[_])}x=M}let p=o?i.pt(t-r*.08,r,n+r*.12,8877153):i.pt(t,r*(.998-m*.2),n,13074515);for(let b=0;b<34;b++)i.tri(x[b],p,x[(b+1)%34])}function L1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let m=0;m<5;m++){let h=l+m*2*_u/5,d=s*(.69+e()*.52),v=rr(h)*d,x=yn(h)*d,p=i.pt(t+v,n-.31*s,r+x,o,.39);m||(f=p),i.pt(t+.61*v,n+c*(.56+.43*e()),r+.61*x,o,.97+e()*.23)}for(let m=0;m<5;m++){let h=f+m*2,d=f+(m+1)%5*2;i.quad(d,h,h+1,d+1),i.tri(d+1,h+1,u)}}function w_(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=rr(a)*c,m=yn(a)*c,h=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+m*.16,h,.3),i.pt(t+f*.16+u,n-.09,r+m*.16+u,h,.42),i.pt(t+f+.18*l,n+l,r+m,h,1.55))}}var ir=1384744,ca=16774104,yr=16733964,yu=6709849;function S_(i,e,t){let n=vt(e)+t*(tn(e)+.3),r=De(n,e),s=-e,o=(Yi(e+16)-Yi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,ca),i.post(n,r+.79,s,.118,.31,.103,yr),i.post(n,r+.68,s,.111,.11,.105,ir),Ti(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,yu);let a=Math.atan(Yi(e-16))+.22*t,l=(c,u,f=0)=>[n+c*rr(a)-f*yn(a),r+u,s+c*yn(a)+f*rr(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),ca),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),ir);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,ir);let a=(u,f)=>{let m=Oe((u-3.52)*1.42,0,1),h=Oe((u-1.21)/3,0,1);return[n+t*(f?.85-m*m*.8:.018),r+u,s+.11*yn(4*h+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[ir,ca,ir,yr,ca,yr,yr,yr,yr,yr];for(let u=1;u<l.length;u++){let f=l[u-1],m=l[u];i.panel(a(f,0),a(f,1),a(m,1),a(m,0),c[u-1])}}}function T_(i,e,t){let n=vt(e),r=De(n,e),s=tn(e)+1.38,o=eo(r,De(n-s,e),De(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=De(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,ir),i.post(u,f-.94,a,1.39,1.19,1.19,ir),i.post(u,f-.94,a,1.13,1.38,.86,yu),i.post(u,f+.44,a,1.11,.84,.85,yr);for(let m=0;m<3;m++){let h=f+1.54+m*.66;i.panel([u-.51,h,a+.41],[u+.51,h+.41,a+.41],[u+.51,h+.72,a+.41],[u-.51,h+.31,a+.41],ca)}for(let m of[-1,1])i.post(u+m*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let m of[-1,1]){let h=u+c*m*1.39;i.post(h,De(h,e)-.7,a,.056,o-De(h,e)+3.4,.056,yu),i.post(h,De(h,e)-.7,a,.161,.884,.161,ir),i.panel([h,o+1.41,a],[h+c*1.53,o+1.16,a-.43],[h+c*1.53,o+2.11,a-.43],[h,o+2.7,a],m>0?yr:ir)}}i.post(n,o,a,2*s+1.05,1.91,1.04,ir),i.post(n,o-.11,a,2*s+1.05,.12,1.04,yr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,yu),i.post(n,o-.17,a,2*s+.25,.07,.77,ir);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,ca);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===Vn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new Bn(c);f.colorSpace=$t,f.anisotropy=4,t.set(e,new Vt({map:f}))}let l=new lt(new Xt(p_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function wd(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],m;for(let h=0;h<=o;h++){let d=e+h*s,v=tn(d)+r+.48*yn(h*.87),x=vt(d)+t*v,p=-d,b=De(x,d),S=h===u||h===o,g=.92-.36*n()-(S?.83:0),y=t*(.21*n()+(S?.57:0)),M=f.map(([A,T])=>[x+y*T-t*(A+.08),b+g+T,p+.18*T]);if(S||(i.post(x,b-.81,p,.143,g+1.23,.171,a),i.post(x,b+g+.306,p,.167,.095,.197,c),i.post(x-t*.134,b+g-.034,p,.142,.068,.072,2696997)),h&&h!==u+1){let A=n()>.5;for(let T=1;T<M.length;T++){let _=T===9||T===4?a:A&&T>5?c:l;i.panel(m[T-1],M[T-1],M[T],m[T],_,.64+.31*n(),.75+.33*n())}}m=M}}function A_(i){let e=new St({vertexColors:!0,roughness:.92,side:Ct});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function E_(i,e,t,n){let r=Ol(),s=fa(38708+i),o=n?0:Ui(i),a=i<2e3||i>5900&&i<8100,l=!1;if(n){let u=i+e*s(),f=vt(u)-205-77*s(),m=84+81*s()+43*yn(u/211);vu(r,s,f,-u,m,69+s()*33,!0),vu(r,s,f+61,-u-43,43+s()*45,36+s()*19,!0),s()<.74&&vu(r,s,vt(u)-117-s()*24,-u+26,23+s()*38,19+s()*14),l=!0}else for(let u of[-1,1])if(o<.5&&s()<(a?.81:.24)){let f=i+s()*e,m=vt(f)+u*(a?164+s()*51:184+s()*65),h=a?41+s()*44:22+s()*26,d=a?2+Math.floor(s()*3):2;for(let v=0;v<d;v++){let x=m+u*s()*25,p=-f+s()*90-45,b=v===0?34+s()*19:14+s()*19;vu(r,s,x,p,h*(1-v*.17)+s()*3,b),l=!0}}if(!l)return null;let c=r.finish(t);return c.castShadow=c.receiveShadow=!1,c.name="Skyline "+i,c}function*C_(i,e,t,n,r){let s=Ol(),o=fa(i+9476),a=fa(8517+i),l=[],c=r?0:Ui(i),u=i<2e3||i>5900&&i<8100,f=fa(11689+i*23);i>=0&&i<Vn&&c<.65&&(i===0?(r||wd(s,19,1,f),wd(s,74,-1,f)):f()<(u?.67:.32)&&wd(s,i+7+f()*67,!r&&f()>.5?1:-1,f));for(let m of r?[-1]:[-1,1]){for(let h=0;h<e;h+=12){let d=i+h;d>=0&&d<=Vn&&Ti(d-46)>4&&Ti(d-1e3*Math.round(d/1e3))>3&&S_(s,d,m)}yield;for(let h=0;h<48;h++){h%16===0&&(yield);let d=i+o()*e,v=tn(d)+.78+o()**2*19,x=vt(d)+v*m,p=.11+o()**2*(v<tn(d)+4?.29:.76);if(h%3===0&&c<.8){let b=2+o()*3;for(let S=0;S<b;S++){let g=x+o()-.5,y=d+o()-.5;w_(s,o,g,De(g,y)-.045,-y,.15+o()*.77)}}else if(c<.5||o()>.57){let b=1+o()*2.3;for(let S=0;S<b;S++){let g=x+o()-.5,y=d+o()-.5;L1(s,o,g,De(g,y)-p*.21,-y,p,o()>.42?10049332:12748883),p*=.47}}}}if(c<.7)for(let m=0;m<28;m++){m===14&&(yield);let h=i+a()*e,d=(r||a()>.5?-1:1)*(tn(h)-1.73+a()*5.26),v=.047+a()**2*.102,x=5+a()*12;for(let p=0;p<x;p++){let b=h+(a()-.5)*4.3,S=vt(b)+d+a()+a()-1,g=v*(.21+.81*a()**2);L1(s,a,S,De(S,b)-g*.34,-b,g,a()>.41?9133888:11501914)}}for(let m=Math.ceil(i/1e3)*1e3;m<i+e;m+=1e3)m>=0&&m<=Vn&&l.push(T_(s,m===0?46:m,n));return yield,l.push(s.finish(t)),l}function U1(i){let e={value:new qe},t=m_(),n=y_(t,e),r=M_(t,e),s=A_(t),o=120,a=new Map,l=new Map,c=new Map,u=new Map,f=!1;function*m(d,v){let x=d*o,p=yield*b_(x,o,n,v),b=yield*C_(x,o,s,l,v);return[p,...b]}function h(d){d&&(i.remove(d),d.geometry.dispose())}return(d,v=vt(d),x=!1,p=0)=>{let b=Math.floor(d/o),S=f!==x;f=x,e.value.set(x?1:0,p);for(let[T,_]of a)if(S||T<b-1||T>b+6){for(let w of _)h(w);a.delete(T)}for(let T of u.keys())(S||T<b-1||T>b+6)&&u.delete(T);for(let[T,_]of c)(S||T<b-2||T>b+9)&&(h(_),c.delete(T));let g=v-vt(d),y=Math.sign(g)*eo(0,Ti(g)-20)*Si((Ti(g)-20)/20);for(let T=b-2;T<=b+9;T++){if(!c.has(T)){let w=E_(T*o,o,r,x);c.set(T,w),w&&i.add(w)}let _=c.get(T);_&&(_.position.x=y)}let M=0,A;for(let T=b-1;T<=b+6;T++)if(!a.has(T)){u.has(T)||u.set(T,m(T,x));let _=u.get(T),w;do{if(T>b+3){if(M||(A=performance.now()+2),M>=2&&performance.now()>=A)return;M++}w=_.next()}while(!w.done);a.set(T,w.value),i.add(...w.value),u.delete(T)}}}function F1(i){let e=new zs({vertexColors:!0,side:Ct});e.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`
   #include <fog_fragment>
   #ifdef USE_FOG
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   if(smoothstep(158.,258.,vFogDepth)>stipple)discard;
   #endif
  `)};let t=new Map,n;function r(s){let o=Ol(),a=[];for(let{s:c,d:u,type:f,q:m,seed:h,hostile:d}of s){let v=vt(c)+u*(tn(c)+m),x=De(v,c),p=-c;if(f===3){let b=d?16724241:2630438;o.post(v,x-.23,p,.077,4.24,.077,6246982);for(let S=0;S<5;S++){let g=M=>[v+.37*u*M,x+3.99-.048*M,p+.16*Math.sin(M*1.5)],y=M=>{let A=g(M);return A[1]-=.99-.12*M+M%2*.16,A};o.panel(y(S),y(S+1),g(S+1),g(S),S===1?16376747:b,.55,1.22)}for(let S=0;S<3;S++)o.post(v,x+S*.32,p,.14,.17,.14,b)}else if(f)f===1?P1(o,v,x,p,-u*1.14,h):D1(o,v,x,p,h*2.39,h);else{let b=d?Ol():null;if(A1(o,v,x,p,-u*(.71+.27*Math.sin(h)),h,b),b){let S=b.finish(e);S.position.fromArray(b.pivot),S.geometry.translate(-S.position.x,-S.position.y,-S.position.z),S.userData={d:u,s:c},a.push(S)}}}let l=o.finish(e);for(let c of a)l.add(c);return i.add(l),l}return(s,o,a)=>{let l=Math.floor(s/60);for(let[c,u]of t)(c<l-1||c>l+6||n!==o)&&(u&&(i.remove(u),u.traverse(f=>f.geometry.dispose())),t.delete(c));n=o;for(let c=l-1;c<=l+6;c++){if(!t.has(c)){let f=Ts[+o].pieces.filter(m=>Math.floor(m.s/60)===c);t.set(c,f.length?r(f):null)}let u=t.get(c);if(u){u.visible=c*60<=s+260,u.castShadow=c*60<s+68;for(let f of u.children){let m=a.throws?.find(v=>v.s===f.userData.s+3),h=m?a.t-m.at:0,d=Math.sin(Math.min(1,Math.max(0,h)/.68)**.65*Math.PI);f.rotation.z=f.userData.d*d*1.48,f.rotation.x=.45*d}}}}}function ua(i,e){let t=Ts[+!!i.beach].ambushes[e.id],n=vt(t.s)+t.d*(tn(t.s)+1.95+.45*Math.sin(t.seed)),r=De(n,t.s)+1.92,s=i.t-e.at,o=Oe(s/1.35,0,1),a=e.x,l=De(a,e.s)+.06,c=-e.s;return{age:s,u:o,x:n+(a-n)*o,y:r+(l-r)*o+19*o*(1-o),z:-t.s+(c+t.s)*o,tx:a,ty:l,tz:c}}var{cos:Sd,sin:zl,PI:R_,max:aS,min:I_}=Math,N1=1.35,B1=2.6;function P_(i){let e=new Xt(2*B1,2*B1,14,14),t=e.attributes.position;e.rotateX(-R_/2);let n={value:0},r=new wt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{age:n},vertexShader:`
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
   }`}),s=new lt(e,r);s.renderOrder=2,i.add(s);let o,a,l;return{marker:s,update({tx:c,ty:u,tz:f,age:m}){if(s.visible=!0,c!==o||f!==a||u!==l){s.position.set(c,u,f);for(let h=0;h<t.count;h++)t.setY(h,De(c+t.getX(h),-f-t.getZ(h))-u+.09);t.needsUpdate=!0,e.computeBoundingSphere(),o=c,a=f,l=u}n.value=m}}}function D_(i){let e=[[0,-.29],[.116,-.29],[.139,-.254],[.139,-.186],[.139,.016],[.139,.072],[.055,.135],[.055,.283],[.067,.3],[.034,.321],[.028,.416],[0,.42]],t=new Mi(e.map(s=>new qe(...s)),12),n=[];for(let s=0;s<t.attributes.position.count;s++){let o=s%e.length,a=new ot(o>=9?16755252:o===4||o===3?16761945:o===8?13996355:3232314);n.push(a.r,a.g,a.b)}t.setAttribute("color",new ut(n,3));let r=new lt(t,new St({vertexColors:!0,roughness:.21,metalness:.26}));return i.add(r),r}function L_(i){let e=new Rn().copy(new Xt(2,2)),t=f=>{let m=new nn(new Float32Array(768),4).setUsage(Dt);return e.setAttribute(f,m),m},n=t("place"),r=t("fx"),s=new Uint8Array(16384),o=12;for(let f=0;f<s.length;f++)s[f]=(o=Math.imul(o,1664525)+1013904223>>>0)>>>24;let a=new hn(s,128,128,xr);a.generateMipmaps=!0,a.magFilter=kt,a.minFilter=dn,a.wrapS=a.wrapT=un,a.needsUpdate=!0;let l=new wt({uniforms:{tile:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),c=new lt(e,l);c.renderOrder=5,c.frustumCulled=!1,i.add(c);let u=0;return{add(f,m,h,d,v,x,p,b){u>=192||b<=0||(n.setXYZW(u,f,m,h,d),r.setXYZW(u++,v,x,p,b))},flush(){c.visible=u>0,e.instanceCount=u,u&&(n.needsUpdate=r.needsUpdate=!0),u=0}}}function O1(i){let e=new Rt,t=[];e.name="Roadside ambush",e.visible=!1,i.add(e);let n;return(r,s,o)=>{if(e.visible=!1,!r.throws?.length)return;let a=0;for(let l of r.throws){if(a>=3||l.s-s.s>150||l.s-s.s<-34)continue;let c=ua(r,l);if(c.age<0||c.age>=N1+3)continue;e.visible=!0,n??=L_(e);let u=t[a]??={ring:P_(e),object:D_(e)};a++,u.ring.update(c);let{x:f,y:m,z:h,tx:d,ty:v,tz:x,age:p}=c,b=p-N1,S=u.object;if(S.visible=b<0,b<0){S.position.set(f,m,h),S.rotation.set(p*5.2,l.id*.52,p*6.17);let g=S.localToWorld(new X(0,.403,0));for(let y=11;y>0;y--){let M=y*.028;if(M>p)continue;let A=ua(r,{...l,at:l.at+M});n.add(A.x,A.y+M*1.47,A.z,.13+.034*y,0,y*.22,p,.53*(1-y/12)),n.add(A.x,A.y+M,A.z,.39-y*.021,1,y*.11,p,1-y/12)}n.add(g.x,g.y+.124,g.z,.39,2,l.id,p,1),n.add(f,m,h,.89,1,.13,p,.24)}else{let g=I_(1,(3-b)*2.4);for(let y=0;y<12;y++){let M=(b*.69+y/12)%1;M>b*.69||n.add(d+M*M*2.1+zl(43*y)*.75,v+.51+5.6*M,x+Sd(11*y)*.72,1.12+M*1.39,0,y*.37,b,.75*(1-M)*g)}for(let y=0;y<15;y++){let M=y*2.4,A=Math.sqrt(y/15)*2.33,T=d+A*zl(M),_=x+A*Sd(M),w=(1.31-A*.22+.16*zl(y+18*b)+.13*zl(y*13+7*b))*g;n.add(T,De(T,-_)+w*.58,_,w,2,y*.31,b,.99)}for(let y=0;y<20;y++){let M=(b+y*.05)%1,A=y*2.4;M>b||n.add(d+zl(A)*(1+M)+M,v+.37+M*2.79,x+Sd(A)*(1+M),.043,1,y,b,(1-M)*g)}b<.32&&n.add(d,v+.68,x,1.62+b*6,1,0,b,1-b/.32)}}for(let l=a;l<t.length;l++)t[l].ring.marker.visible=t[l].object.visible=!1;n?.flush()}}function U_(){let t=new Uint8Array(262144),n=new Float32Array(256*256),r=1681,s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,o=Float32Array.from({length:256*256},s);function a(c,u,f){let m=c|0,h=u|0,d=c-m,v=u-h,x=d*d*(3-2*d),p=v*v*(3-2*v),b=m&f,S=m+1&f,g=(h&f)*256,y=(h+1&f)*256;return(o[g+b]*(1-x)+o[g+S]*x)*(1-p)+(o[y+b]*(1-x)+o[y+S]*x)*p}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=u+c*256,m=a(u/32,c/32,7),h=a(u/16,c/16,15),d=a(u/8,c/8,31),v=a(u/4,c/4,63),x=a(u/2,c/2,127);n[f]=m+.58*h+.31*d+.155*v+.072*x+.033*o[f],t[f*4+2]=255*(.35*m+.26*h+.19*d+.11*v+.06*x+.03*o[f]);let p=u/8+.53*h,b=c/8+.47*m,S=8,g=8;for(let y=(b|0)-1;y<=(b|0)+1;y++)for(let M=(p|0)-1;M<=(p|0)+1;M++){let A=(M&31)+(y&31)*32,T=p-M-o[A],_=b-y-o[A+1324],w=T*T+_*_;w<S?(g=S,S=w):w<g&&(g=w)}t[f*4+3]=255*Math.max(0,1-(Math.sqrt(g)-Math.sqrt(S))*4.7)}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=(u+c*256)*4;t[f]=qs.clamp(128+345*(n[(u+1&255)+c*256]-n[(u-1&255)+c*256]),0,255),t[f+1]=qs.clamp(128+345*(n[u+(c+1&255)*256]-n[u+(c-1&255)*256]),0,255)}let l=new hn(t,256,256);return l.generateMipmaps=!0,l.minFilter=dn,l.magFilter=kt,l.wrapS=l.wrapT=un,l.needsUpdate=!0,l}function F_(){let i=[-1.25,-.5,0,.25],e=[-1.25,-.5,-.125],t=[];for(let f=0;f<16;f+=.125)e.push(f);for(let f=.5;f<16;f+=.5)i.push(f);for(let f=16;f<34;f++)i.push(f),e.push(f);for(let f=34;f<94;f+=2.5)i.push(f),e.push(f);let n=[94,102,110,118,126,134,142,150,158,172,186,208,246,320,450,660,920,1200,1600];i.push(...n),e.push(...n);for(let f=-1600;f<-128;f+=128)t.push(f);for(let f=-128;f<-32;f+=4)t.push(f);for(let f=-32;f<-9;f++)t.push(f);for(let f=-9;f<15;f+=.125)t.push(f);for(let f=15;f<96;f++)t.push(f);for(let f=96;f<224;f+=2)t.push(f);for(let f=224;f<480;f+=8)t.push(f);t.push(480,520,576,640,768,960,1200,1600);let r=new yt,s=[],o=[0],a=t.map(f=>f>=-9&&f<=15?e:i);for(let f of a)o.push(o.at(-1)+f.length);let l=new Float32Array(o.at(-1)*3);for(let f=0;f<t.length;f++){let m=a[f],h=o[f];for(let b=0;b<m.length;b++)l[3*(h+b)]=m[b];if(!f)continue;let d=a[f-1],v=o[f-1],x=0,p=0;for(;x<d.length-1||p<m.length-1;)(d[x+1]??1/0)<=(m[p+1]??1/0)?(s.push(v+x,v+x+1,h+p),x++):(s.push(v+x,h+p+1,h+p),p++)}let c=new _t(l,3).setUsage(Dt);r.setAttribute("position",c),r.setIndex(s);let u;return{geo:r,move(f){let m=Math.floor(f/8)*8;if(m!==u){u=m;for(let h=0;h<t.length;h++){let d=m+t[h],v=vt(d);for(let x=o[h];x<o[h+1];x++)l[3*x+1]=v,l[3*x+2]=d}c.needsUpdate=!0}}}}var N_=`
uniform float seconds;
varying vec3 vSea;
varying vec3 vSurf;
varying vec4 vBow;
uniform vec4 wheel[4];
uniform vec2 heading[4];
uniform int wetCount;
${ac}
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
`,B_=`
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
`;function z1(i){let e,t,n=Array.from({length:4},()=>new Ht),r=Array.from({length:4},()=>new qe);return(s,o,a,l=[])=>{if(!a){e&&(e.visible=!1);return}if(!e){t=F_();let u=new wt({vertexShader:N_,fragmentShader:B_,side:Ct,uniforms:{chop:{value:U_()},seconds:{value:0},wheel:{value:n},heading:{value:r},wetCount:{value:0}}});e=new lt(t.geo,u),e.name="Tidal shelf",e.frustumCulled=!1,i.add(e)}e.visible=!0,t.move(s),e.material.uniforms.seconds.value=o;let c=0;for(let u=0;u<2;u++)for(let f of l){if(c===4)break;if(!f.front||!!f.local!=(u===0)||f.power<=0)continue;let m=f.power*qs.smoothstep(f.reach,0,.39)*(1-qs.smoothstep(f.reach,12.5,16))*(1-qs.smoothstep(Math.abs(f.s-s),4,7));m<=0||(n[c].set(f.x,f.s,f.side,m),r[c].set(f.dx,f.ds),c++)}e.material.uniforms.wetCount.value=c}}var{min:Td,max:k1,floor:O_}=Math;function z_(){let e=new Uint8Array(4096),t=245;for(let r=0;r<e.length;r++)e[r]=(t=Math.imul(t,1664525)+1013904223>>>0)>>>24;let n=new hn(e,64,64,xr);return n.wrapS=n.wrapT=un,n.generateMipmaps=!0,n.magFilter=kt,n.minFilter=dn,n.needsUpdate=!0,n}function V1(i){let e;return(t,n,r,s,o)=>{!e&&s&&(e=k_(i)),e?.(t,n,r,s,o)}}function k_(i){let e=[192,192,640,2560],t=[0,192,384,1024],n=3584,r=new Uint32Array(8),s=729,o=()=>((s=Math.imul(s,1664525)+1013904223>>>0)>>>0)/4294967296,a=new Rn;a.setAttribute("position",new ut([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);function l(M){let A=new nn(new Float32Array(n*4),4).setUsage(Dt);return a.setAttribute(M,A),A}let c=l("spawn"),u=l("flow"),f=l("style"),m={clock:{value:0},noiseMap:{value:z_()}},h=new wt({transparent:!0,depthWrite:!1,side:Ct,uniforms:m,vertexShader:`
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
   }`});h.forceSinglePass=!0,a.instanceCount=n;let d=new lt(a,h);d.name="Tire spray and foam",d.frustumCulled=!1,d.visible=!1,d.renderOrder=4,i.add(d);let v=null,x=-1/0,p=!1,b=new Uint8Array(40),S=new Uint8Array(40);function g(){s=729,u.array.fill(0),b.fill(0),r.fill(0),d.visible=!1,x=-1/0}function y(M,A,T,_,w,E,R,C,I,F,L,z){let O=e[A]>>2,Q=M?t[A]+r[A]++%(O*3):t[A]+O*3+r[A+4]++%O;c.setXYZW(Q,T,_,-w,E),u.setXYZW(Q,R,C,I,F),f.setXYZW(Q,A,L,z,o()),p=!0,x=k1(x,E+F)}return(M,A,T,_,w)=>{let E=M.t;if(!_||E<0){v!==null&&g(),v=null;return}v!==null&&(E<v||E-v>.45)&&g();let R=Td(.1,k1(0,v===null?T:E-v));if(v=E,m.clock.value=E,p=!1,E<x)for(let C=0;C<e[0];C++){let I=C*4;if(u.array[I+3]<=0||E-c.array[I+3]>=u.array[I+3])continue;let F=E-c.array[I+3],L=F*(1-.44*F/u.array[I+3]),z=-c.array[I+2]-u.array[I+2]*L,O=c.array[I]+u.array[I]*L,Q=O-vt(z),B=Q-qi(z,E);c.array[I+1]=_d(O,z,E,Q,B)+.032,B<-.2&&(u.array[I+3]=0),p=!0}if(R>0){S.fill(0);for(let I of w??la(M,A)){let{x:F,y:L,s:z,dx:O,ds:Q,side:B,front:G,power:Z,speed:Y,local:ne,i:J,k:W}=I,k=4*J+W,se=!b[k];S[k]=1;let fe=Y*R,ge=ne?1:.18,Ee=Oe(Z+(se?.16:0),.05,1.25),pe=Ee*(G?1.15:.78),D=Td(100,O_(o()+ge*((G?28:21)*fe*Ee+(se?21:0))));for(let ce=0;ce<D;ce++){let de=se?0:o()*R,Ce=o()<.19,Me=o(),Ue=o(),ue=(1.1+4.8*Me)*pe*(Ce?.83:1),ve=(2.9+Ue*6.5)*(1-.21*Me)*B*pe,Je=G&&o()<.45,rt=Y*(Je?.56+.35*o():G?.23+.37*o():.14+.24*o()),V=rt*O+ve*Q,P=-rt*Q+ve*O,j=Je?o():0,H=B*(.07+.18*o()+j*Ee*.74),ie=(Je?.63-.65*j*j:G?.27:-.12)+o()*.17-Y*de,$=F+Q*H+O*ie,Te=z-O*H+Q*ie,be=o(),Re=Ce?.068+be*.114:.003+be*be*.012;y(ne,Ce?2:3,$,L+.045+o()*.068+(Je?Ee*(.22+.36*j):0),Te,E-de,V,ue,P,Td(.39+o()*.34,.07+ue*.197),Re,Ce?.42+o()*.26:.55+o()*.39)}if(o()<fe*1.9*ge||se){let ce=B*pe*(2+3*o()),de=Y*.16;y(ne,1,F,L+.08,z,E,ce*Q+O*de,1+pe*2.3,ce*O-Q*de,.57+o()*.32,.18+o()*.24,.18*Ee)}if(!G&&(o()<fe*1.5*ge||se)){let ce=B*Ee*(1.2+1.52*o());y(ne,0,F,L+.032,z,E,Q*ce,Math.atan2(O,Q),O*ce,1.02,.87+o()*.49,.74*Ee)}}let C=b;b=S,S=C}d.visible=E<x,p&&(c.needsUpdate=u.needsUpdate=f.needsUpdate=!0)}}function bu(){let i=0,e=0,t=0,n=0,r=[1,.84,.7,.59,.53];function s(){i=e=t=n=0}function o(a){if(!(a>.001))return r[i];if(t+=Math.min(.1,a),e++,e>=8){let l=t/e;l>.031?(i=Math.min(r.length-1,i+(l>.06?2:1)),n=0):(n=l<.019?n+t:0,n>4&&(i=Math.max(0,i-1),n=0)),e=t=0}return r[i]}return{reset:s,sample:o}}var ha;function V_(){if(ha)return ha;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let m=0;m<8;m++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let h=n()*6.28,d=u+n()*8;e.moveTo(l+d*Math.cos(h),c+d*Math.sin(h)),e.lineTo(l+(d+5)*Math.cos(h),c+(d+3)*Math.sin(h)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return ha=new Bn(i),ha.wrapS=ha.wrapT=un,ha}var Ad=new WeakMap;function G_(i,e,t){if(Ad.has(i))return Ad.get(i);let n=[i],r=V_();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Ad.set(i,n),n}var da;function H_(i){if(da)return da.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new yt;f.setAttribute("position",new ut([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),da=e.finish(new St({vertexColors:!0,side:Ct,metalness:.51,roughness:.41})),da.castShadow=!0,da.name="Torn armor",da.clone()}function G1(i,e,t,n,r,s){let o=[];for(let m of i.children)!m.isMesh||m.material.map||o.push({node:m,slots:G_(m.material,m.material===r,m.material===s)});let a=H_(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(h,d,v){let x=h<=26?3:h<=53?2:h<=80?1:0;if(x!==f){for(let p=0;p<o.length;p++)o[p].node.material=o[p].slots[x];a.visible=x>=2,f=x}if(a.visible){let p=.037*Math.sin(d*18)+.059*Math.min(1,v/37)*Math.sin(d*33);a.rotation.set(-.16+p,.24+p,x===3?.92+p:.26+p)}}}var kl=new X;function zi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;kl.copy(e),kl[n]=0,kl.normalize();let c=.5*o/(o+a),u=1-kl.angleTo(i)/l;return Math.sign(kl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ki=class i extends _n{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new X,c=new X,u=new X(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,m=this.attributes.normal.array,h=this.attributes.uv.array,d=f.length/6,v=new X,x=.5/o;for(let p=0,b=0;p<f.length;p+=3,b+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*s,f[p+1]=u.y*Math.sign(l.y)+c.y*s,f[p+2]=u.z*Math.sign(l.z)+c.z*s,m[p+0]=c.x,m[p+1]=c.y,m[p+2]=c.z,Math.floor(p/d)){case 0:v.set(1,0,0),h[b+0]=zi(v,c,"z","y",s,n),h[b+1]=1-zi(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),h[b+0]=1-zi(v,c,"z","y",s,n),h[b+1]=1-zi(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),h[b+0]=1-zi(v,c,"x","z",s,e),h[b+1]=zi(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),h[b+0]=1-zi(v,c,"x","z",s,e),h[b+1]=1-zi(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),h[b+0]=1-zi(v,c,"x","y",s,e),h[b+1]=1-zi(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),h[b+0]=zi(v,c,"x","y",s,e),h[b+1]=1-zi(v,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Wn=9015448,oi=4605511,li=1777704,ai=593168,Mu=14603185,H1=13997636,to=16752147,ga=14825238,{sin:ds,cos:no,PI:xa}=Math,W1=xa*2,W_=new Vt({vertexColors:!0,toneMapped:!1}),wu=(i,e)=>(i.castShadow=!0,i.name=e,i),ma=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new ki(s,o,a,1,l),e,t,n,r),It=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),Ed=new Map;function pa(i,e){return Ed.has(i)||Ed.set(i,e()),Ed.get(i).clone()}function X_(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(li,u,o-.141,c,.093,.242,.101),s.box(Wn,u,o-.051,c,.117,.044,.129),s.bar(Mu,.023,[u,o,c],[u,o+.027,c],6)}s.box(oi,a*.251,o-.024,0,.112,.055,.64),s.bar(oi,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(Wn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}ma(s,li,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,Wn],[.19,.048,.085,ai],[.212,.023,.118,oi]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*ds(a*xa/6),c=.181*no(a*xa/6);s.bar(Wn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(li,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(oi,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar(li,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(Wn,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return wu(s.finish(e),"Hood cradle")}function q_(i,e){let t=i();ma(t,oi,0,0,.01,.34,.308,.656,.047),ma(t,li,0,.013,.327,.299,.23,.074),t.box(ai,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?ga:Wn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(Wn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(Mu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(ai,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(oi,0,.195,n*.046,.208,.021,.024);ma(t,li,0,.226,.131,.121,.114,.192),It(t,ai,.047,.234,.241,0,.226),It(t,ga,.028,.241,.244,0,.226),ma(t,li,-.293,-.041,-.028,.224,.247,.445),t.box(Wn,-.407,-.026,-.028,.016,.189,.329),t.box(ai,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(to,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*ds(xa*r);It(t,H1,.019,.105,-.072,s,o,.019,7),It(t,Mu,.021,.103,.116,s,o,.021,7),It(t,ga,.019,-.072,-.128,s,o,.002,7),t.box(li,s,o,.032,.034,.044,.029)}return t.box(ai,.169,.012,-.135,.028,.101,.174),t.box(H1,.186,.014,-.123,.009,.029,.118),It(t,ai,.179,-.286,-.419),It(t,Wn,.191,-.355,-.377),It(t,oi,.175,-.41,-.523),wu(t.finish(e),"Heavy receiver")}function Y_(i,e){let t=i();It(t,ai,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*ds(n*W1/6),s=.098*no(n*W1/6);It(t,Wn,.035,-.494,-1.396,r,s,.035,10),It(t,li,.039,-1.309,-1.442,r,s,.039,10),It(t,Wn,.041,-1.428,-1.453,r,s,.041,10),It(t,ai,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])It(t,li,.164,n+.046,n-.036),It(t,n<-1?to:oi,.17,n+.012,n-.019),It(t,Wn,.16,n-.036,n-.044);return wu(t.finish(e),"Rotating barrels")}function Z_(i,e){let t=i();It(t,li,.252,.324,-.932),It(t,oi,.26,.281,-.194),It(t,ai,.223,.324,.339),It(t,Wn,.189,.339,.348),It(t,li,.166,.348,.355);for(let n=0;n<5;n++)t.box(oi,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*xa/4;t.box(n%2===0?7695191:oi,-ds(r)*.247,no(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(Wn,.014,[-ds(r)*.261,no(r)*.261,s],[-ds(r)*.282,no(r)*.282,s],6)}for(let[n,r]of[[.241,Wn],[.168,to],[-.212,ai],[-.83,ai],[-.866,to],[-.934,oi]])It(t,r,.279,n+.024,n-.024);It(t,Wn,.258,-.955,-1.006),It(t,ai,.224,-1.006,-1.009),It(t,oi,.193,-1.009,-1.011),It(t,ai,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(li,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(to,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);It(t,Wn,.027,.257,-.926,n*.208,.203,.027,8)}return ma(t,ai,0,.279,.024,.173,.146,.253),It(t,oi,.058,.151,.168,0,.282),It(t,ga,.039,.168,.171,0,.282),t.box(Mu,0,.275,-.537,.057,.018,.279),wu(t.finish(e),"Siege launcher")}function X1(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=pa("base"+s+o,()=>X_(i,e,a,o,r));c.position.z=l;let u=r?pa("launcher",()=>Z_(i,e)):pa("receiver",()=>q_(i,e)),f=r?pa("nose",()=>{let m=i();return It(m,ga,.141,-1.014,-1.075,0,0,.108),It(m,to,.108,-1.075,-1.095,0,0,.093),It(m,li,.093,-1.095,-1.172,0,0,.026),m.finish(e)}):pa("rotor",()=>Y_(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var J_=new X(0,0,-1);function q1(i,e,t,n){let r=pa("missile",()=>{let f=e();It(f,oi,.136,1.09,.246),It(f,to,.141,.459,.366),It(f,ga,.137,.248,0,0,0,.012);for(let v=0;v<4;v++){let x=v*xa/2;f.box(li,-ds(x)*.145,no(x)*.145,.927,.037,.228,.281,0,0,x)}let m=f.finish(t),h=e();It(h,16741152,.124,1.084,2.42,0,0,.012),It(h,16773038,.144,1.09,1.83,0,0,.032),m.add(h.finish(W_));let d=n.clone();return d.position.z=1.26,d.scale.setScalar(2.8),m.add(d),m});r.name="Rocket flight";let s=new yt,o=new Float32Array(114);s.setAttribute("position",new _t(o,3).setUsage(Dt));let a=new Nr(s,new $o({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new X,c=new X,u=new X;return{dispose(){s.dispose(),a.material.dispose()},update(f,m,h){let d=(m-f.rocketT)/.32;if(a.visible=!!f.round&&d>=0&&d<2,r.visible=a.visible&&d<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,d).applyQuaternion(h),r.quaternion.setFromUnitVectors(J_,u.copy(c).normalize().applyQuaternion(h)),r.rotateZ(d*10)),a.material.opacity=.64*Math.min(1,2-d),a.material.size=1.17+d*.99;let v=Math.floor(Math.min(1,d)*38);s.setDrawRange(0,v);for(let x=0;x<v;x++){let p=d-x/38;u.copy(l).addScaledVector(c,x/38),u.x+=p*.42*ds(x*5),u.y+=p*(.43+.3*no(x*41)),u.applyQuaternion(h).toArray(o,x*3)}s.attributes.position.needsUpdate=!0}}}var Gr=X,sr=8947068,Vi=1250583,va=3290426,Rd=13155755,Vl=14062910,Y1=16767614,Z1=.866,Su=-.756,J1=[1.66,1.74,1.58,1.66],Cd=new Map,Gl,Id,$1,Pd,K1;function $_(i,e,t){if(!Cd.has(t)){let n=i(),r=J1[t];for(let o of[-1,1]){let a=o*Z1;n.box(va,a,r-.137,Su,.224,.068,.489),n.box(sr,a,r-.177,Su,.209,.024,.472);for(let l of[-1,1]){let c=Su+l*.16;n.bar(va,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(Vi,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(sr,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(Vi,a,r-.093,c,.211,.045,.055),n.bar(Rd,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,Cd.set(t,s)}return Cd.get(t).clone()}function K_(i,e){if(Gl)return;let t=i(),n=(f,m,h,d,v=12,x=m)=>t.bar(f,m,[0,0,h],[0,0,d],v,x);t.put(new ki(.193,.184,.623,1,.023),va,0,0,-.046),t.box(Vi,0,.088,-.059,.118,.043,.532),t.box(sr,0,.111,-.084,.07,.009,.452),t.box(Vi,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Vi,0,.011,.268,.139,.12,.045),t.box(sr,0,.015,.292,.11,.087,.012),t.box(Vi,0,.013,.301,.073,.049,.008),t.box(Vl,0,.009,.306,.05,.013,.005),t.box(sr,.1,0,-.026,.019,.104,.238),t.box(Vi,.112,.003,-.029,.01,.081,.19),t.box(Vl,.117,-.024,-.026,.006,.013,.139),t.box(va,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let m=f*.051-.123;t.bar(Vl,.018,[-.137,.093,m],[-.068,.093,m],6),t.box(Vi,-.117,.099,m,.023,.028,.027)}for(let f of[-1,1]){for(let m of[.187,-.252])t.bar(Rd,.014,[f*.099,.025,m],[f*.108,.025,m],6);t.box(sr,f*.098,.063,-.052,.01,.013,.52),t.box(Vi,f*.084,-.064,-.099,.037,.051,.448)}n(sr,.083,-.348,-.407),n(Vi,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?sr:va,.087,-.429-.054*f,-.46-.054*f,10);n(sr,.087,-.866,-.93,10,.056),n(va,.044,-.928,-1.361),n(Rd,.049,-1.021,-1.059),n(Vi,.066,-1.34,-1.539),n(sr,.07,-1.337,-1.374),n(Vl,.071,-1.38,-1.397),n(sr,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(Vi,0,0,-1.418-f*.033,.137,.045,.018);Gl=t.finish(e),Gl.castShadow=!0,Gl.name="Riot pod";let r=i();r.bar(Vl,.024,[0,-.059,0],[0,.051,0],8),r.bar(Y1,.026,[0,-.063,0],[0,-.055,0],8),r.bar(Y1,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Id=r.finish(new St({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let m=2.4*f,h=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[h*Math.cos(m),h*Math.sin(m),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),$1=s.finish(new Vt({vertexColors:!0,transparent:!0,blending:di,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,m]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,m);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new Bn(o);c.colorSpace=$t,Pd=new ml(new Yo({map:c,blending:di,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),K1=u.finish(new Vt({vertexColors:!0,transparent:!0,blending:di,depthWrite:!1,toneMapped:!1,side:Ct}))}function j1(i,e,t,n,r,s){K_(n,r);let o=Tr(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?X1(n,r,t,s,a):null,u=a?q1(i,n,r,Pd):null,f=c?.muzzle||1.566;e.add(c?.base||$_(n,r,t));let m=(c?[1]:[-1,1]).map(I=>{let F=new Rt,L=c?.gun||Gl.clone(),z=$1.clone(),O=Pd.clone();return c?F.position.set(0,c.y,c.z):F.position.set(I*Z1,J1[t],Su),F.rotation.order="YXZ",L.scale.x=I,F.add(L),e.add(F),L.add(z,O),z.position.z=-f,O.position.z=-f-.24,z.visible=O.visible=!1,{d:I,pivot:F,gun:L,spark:z,glow:O,age:5,gain:1}}),h=Array.from({length:14},()=>({life:0,p:new Gr,v:new Gr,spin:0})),d=new En(Id.geometry,Id.material,h.length);d.name="Spent brass",d.frustumCulled=!1,d.instanceMatrix.setUsage(Dt);let v=K1.clone(),x=new Wt,p=new Gr(0,1,0);v.visible=d.visible=!1,i.add(d,v);let b=0,S=0,g=1,y=0,M=new mn,A=new Gr,T=new Gr,_=new Gr,w=new Gr,E=new Gr,R=new Gr;function C(I,F,L){let z=I.round||0,O=z>b&&!I.out&&!I.reboot;if(z<b||I.reboot||I.out){g=1;for(let B of h)B.life=0;for(let B of m)B.age=1}b=z,g+=F,M.copy(i.quaternion).invert(),u&&(u.update(I,L,M),c.part.visible=!!I.ammo),O&&(g=0,a?_.set(I.ex,I.ey,-I.es):_.set(I.dx,1.91+I.dy,-I.beam).add(i.position),T.copy(_).sub(i.position).applyQuaternion(M).sub(e.position).applyQuaternion(x.quaternion.copy(e.quaternion).invert()));for(let B of m){let{pivot:G,gun:Z,d:Y,glow:ne,spark:J}=B;if(B.age+=F,O){let k=E.copy(T).sub(G.position),se=Math.max(3,-k.z);G.rotation.y=Oe(-Math.atan2(k.x,se),-.2,.2),G.rotation.x=Oe(Math.atan2(k.y,se),-.107,.158)}else if(g>.19){let k=Math.exp(-F*10);G.rotation.y*=k,G.rotation.x*=k}if(O&&(c||Y===(z%2?1:-1))&&(B.age=0,B.gain=.73+Math.random()*.59,J.rotation.z=Math.random()*6.28,!a)){let k=h[S++%h.length];k.life=1,k.spin=14+Math.random()*26,k.p.set(l?.192:.15*Y,.023,l?-.121:-.032).applyQuaternion(G.quaternion).add(G.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),k.v.set(Y*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),k.v.x+=I.vx,k.v.z-=I.v*Math.cos(I.yaw),k.v.y+=I.vy,w.set(0,0,-f).applyQuaternion(G.quaternion).add(G.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),A.copy(_).sub(w),y=A.length(),A.normalize()}l&&(c.part.rotation.z+=F*[0,23,40,57][Oa(I)]*Math.exp(-B.age*3.5)),Z.position.z=(a?.16:l?.117:.081)*Math.exp(-B.age*(a?9:26));let W=Math.max(0,1-B.age*(a?8:16))*B.gain*(a?1.7:l?1.36:1);J.visible=ne.visible=W>0,W>0&&(J.scale.setScalar(W),ne.scale.setScalar(1.32*W))}let Q=Oe(g/.078,0,1);if(v.visible=Q<1&&y>.3,v.visible){let B=Math.min(y,.5+Q*y),G=Math.max(0,B-Math.min(4.15,y*.32));v.position.copy(w).addScaledVector(A,(B+G)*.5).sub(i.position).applyQuaternion(M),v.scale.set(1,B-G,1),v.quaternion.setFromUnitVectors(p,R.copy(A).applyQuaternion(M))}d.count=0;for(let B of h)if(B.life>0){let G=O&&B===h[(S-1)%h.length]?0:F;if(B.life-=G,B.p.addScaledVector(B.v,G),B.v.multiplyScalar(Math.exp(-.44*G)),B.v.y-=9.81*G,B.p.y<=De(B.p.x,-B.p.z)){B.life=0;continue}x.position.copy(B.p).sub(i.position).applyQuaternion(M),x.rotation.set(B.life*B.spin,B.life*17,B.life*9),x.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*B.life))),x.updateMatrix(),d.setMatrixAt(d.count++,x.matrix)}d.visible=d.count>0,d.visible&&(d.instanceMatrix.needsUpdate=!0)}return{update:C,dispose(){d.dispose(),u?.dispose()}}}var{PI:Tu,sin:Hl,cos:Ma,sqrt:em,abs:j_,min:tm,max:Au}=Math,ya=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function wa(i,e){let t=0;for(;t<ya.length-2&&ya[t+1][0]<i;)t++;let n=ya[t],r=ya[t+1],s=ya[t-1]||n,o=ya[t+2]||r,a=r[0]-n[0],l=Au(0,tm(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function Q1(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new yt;return o.setAttribute("position",new ut(n,3)),o.setAttribute("uv",new ut(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function mi(i,e,t,n=0){let r=wa(e,2),s=wa(e,3),o=t>0?s*(1-.112*t)*em(Au(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?wa(e,1)-r:.746),e]}function Wl(i,e,t=0){let n=Ma(e*Tu/2),r=wa(i,2);return[Math.sign(e)*wa(i,3)*(1-.112*n)*em(Au(0,1-n**5)),r+(wa(i,1)-r)*n+t,i]}function Ai(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function In(i,e,t,n,r=6){let s=new bi(n.map(o=>new X(...o)));i.put(new cs(s,r,t,6,!1),e,0,0,0)}function Hr(i,e,t,n,r,s,o,a,l=0){i.put(new Cn(1,18,10).scale(s,o,a),e,t,n,r,l)}function _a(i,e,t,n,r,s,o,a,l=0){let c=new Kt(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var On=12630706,Wr=14868958,ci=921619,ba=2303272,or=4802631,Q_=[13555164,1053466,10790828,14248740,1255760],eb=[47103,16721184,16763648,16759884,16773071],tb=["526","71","13","27","88"];function nm(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new Rt,c=e(),u=e(),f=e(),m=e(),h=e(),d=e(),v=Q_[i],x=eb[i],p=i===1||i===4,b=i===1||i===3?1.37:1.327,S=(w,E,R,C,I)=>w.put(Q1(R,C,I),E,0,0,0);S(c,v,32,54,(w,E)=>Wl(-1.84+3.37*E,2*w-1));function g(w,E,R){S(h,1582127,E,R,w);for(let C of[I=>w(I,0),I=>w(I,1),I=>w(0,I),I=>w(1,I)]){let I=Ai(12,C);In(f,ci,.016,I,12),In(u,i===1?or:On,.007,I.map(([F,L,z])=>[F*1.01,L+.011,z*1.007]),12)}}for(let w of[-1,1]){let E=w>0;g((R,C)=>{let I=2*R-1,F=2*C-1,L=E?1.164+.191*F*(1-.23*I**6)-.077*I*I:-.578+.171*F*(1-.14*I**8)+.108*I*I;return Wl(L,I*(E?.367:.418)*(1-.068*F**6),.014)},24,10)}for(let w=-16;w<=16;w++){let E=w/16;In(f,ci,.009,Ai(4,R=>Wl(1.391-.063*E*E+.095*R,E*.37,.009)),4)}In(u,On,.009,Ai(14,w=>Wl(-1.836+1.03*w,0,.007)),18),f.box(ci,0,.606,-.071,1.08,.347,2.95),f.box(ba,0,.993,.012,1.02,.477,2.87),u.box(or,0,.419,-.12,.91,.053,2.86),S(c,v,20,6,(w,E)=>{let R=2*w-1;return[R*(.253+.112*E),.908-.068*E+.036*(1-R*R),-1.843+.048*R*R-.026*E]}),f.box(ci,0,.869,-1.691,.73,.154,.281),u.bar(On,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(ci,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(Wr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),S(c,v,18,5,(w,E)=>{let R=Wl(1.53,2*w-1);return[R[0],R[1]*(1-E)+E*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let M=y.getContext("2d");M.fillStyle=p?"#f7ebd5":"#10151b",M.translate(519,256),M.transform(1,-.035,-.09,1,0,0),M.textAlign="center",M.textBaseline="middle",M.font="900 484px Title, sans-serif",M.fillText(tb[i],0,13,972);let A=new Bn(y);A.colorSpace=$t,A.anisotropy=8;let T=new St({map:A,side:Ct,alphaTest:.47,roughness:.41,metalness:.31});for(let w of[-1,1]){if(S(c,v,40,10,(I,F)=>{let L=-1.84+3.37*I,z=tm(1,Au(0,(j_(L)-.61)/.48)),O=mi(w,L,-F*(1-.74*z));return O[0]-=w*z*F*.116,O}),f.box(ba,w*.548,.773,-.126,.065,.504,2.456),In(f,ba,.022,Ai(10,I=>mi(w,-.587+1.15*I,-.97,.003)),11),In(u,On,.009,Ai(10,I=>mi(w,-.587+1.15*I,-.915,.003)),11),i===2||i===3||i===4)for(let I=0;I<4;I++){let F=.054*I;In(f,ci,.021,Ai(5,L=>mi(w,.409+F+(.338-F)*L,-.083-1.66*F,.024)),7),In(u,or,.008,Ai(5,L=>mi(w,.409+F+(.338-F)*L,-.055-1.66*F,.025)),7)}g((I,F)=>{let L=.045*(2*F-1)**6,z=-.675+.882*I+(.319*F+L)*(1-I)-L*I;return mi(w,z,.064+.768*F-.025*(2*I-1)**8*(2*F-1),.013)},16,9),g((I,F)=>{let L=.067*(2*F-1)**6,z=.276+.698*I+(.048*F+L)*(1-I)-(.212*F*F+L)*I;return mi(w,z,.069+.734*F-.07*I*I*F,.013)},16,9);let E=(I,F,L,z,O,Q,B)=>S(m,I,24,2,(G,Z)=>mi(w,F+L*G,z+(O-z)*G+Q*(Z-.5)*(.2+.8*G),B));E(p?12501951:ci,-.61,1.42,-.895,-.122,.29,.006),E(x,-.62,1.465,-.94,-.31,.067,.009),E(p?or:ba,-.448,1.221,-.944,-.458,.086,.006);let R=new lt(Q1(14,7,(I,F)=>mi(w,-.21-w*(I-.5)*.63,-.525+F*.453,.012)),T);R.receiveShadow=!0,l.add(R);for(let I of[-.66,.236])In(f,1512730,.006,Ai(9,F=>mi(w,I,-.964*F,.012)),9);In(u,p?or:On,.009,Ai(22,I=>mi(w,-1.35+2.537*I,0,.005)),22),u.bar(Wr,.018,mi(w,.067,-.102,.034),mi(w,.19,-.102,.04)),u.bar(On,.014,mi(w,-.51,.122),[.945*w,1.464,-.527]),Hr(u,v,.971*w,1.48,-.527,.078,.061,.043),Hr(h,7506578,.971*w,1.48,-.494,.066,.051,.012),u.bar(On,.043,[w*.73,.512,-.757],[w*.73,.512,.757],12);for(let I of[-1,1]){let F=(L,z)=>{let O=(L-.5)*2.52,Q=.455+.523*z-.083*(2*L-1)**4;return[w*Q,.665+(.646-.082*z**4-.055*(1-z)**4)*Ma(O),I*(b+.628*Hl(O))]};S(c,v,26,10,F),In(u,p?or:On,.012,Ai(26,L=>F(L,1)),26),S(m,ci,21,5,(L,z)=>{let O=F(L,z);return O[1]-=.021,O}),In(u,or,.014,Ai(18,L=>F(L,.993)).map(([L,z,O])=>[L,z-.017,O]),18),In(f,ci,.023,Ai(26,L=>F(L,.02)),26);for(let L of[0,1])In(u,or,.014,Ai(10,z=>F(L,z)),10);u.bar(or,.032,[w*.5,.785,I*b],[w*.62,I<0?1.073:1.178,I*(b+.119)])}let C=.737*w;Hr(f,ci,C,1.015,-1.718,.14,.133,.158),Hr(c,v,C,1.045,-1.802,.193,.193,.193),Hr(u,Wr,C,1.05,-1.916,.181,.181,.094,.18),Hr(h,1382174,C,1.057,-1.955,.153,.153,.071,.18),_a(u,On,C,1.051,-1.98,.165,.165,.013,.18),_a(d,16775393,C,1.064,-2.001,.122,.122,.012,.18),d.bar(16775919,.009,[C-.096,1.07,-2.028],[C+.096,1.07,-2.028]),Hr(f,ci,C,1.017,1.722,.129,.126,.154,-.45),Hr(c,v,C,1.037,1.806,.141,.182,.149,-.45),Hr(f,3671045,C,1.059,1.948,.103,.166,.046,-.45),_a(d,16717576,C,1.077,1.987,.072,.117,.012,-.45),_a(d,16740676,C,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let w=-2;w<=2;w++)f.bar(ci,.045,[w*.152,.727,-1.942],[w*.152,.762,-2.001],14),u.bar(On,.012,[w*.152,.586,-1.837],[w*.152,.586,-1.886],6);In(u,On,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let w of[-1,1])In(u,On,.034,[[w*.413,.472,-1.314],[w*.448,.497,-1.759],[w*.474,.813,-2.01],[w*.46,1.005,-2.01]],13);f.box(ba,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let w=-5;w<=5;w++)u.box(On,w*.047,.632,1.751,.012,.305,.042);let _=(w,E,R,C,I,F=24)=>w.bar(E,R,[0,.99,C],[0,.99,C+I],F);_(u,or,.284,1.47,.236),_(f,ci,.257,1.694,.018),_a(u,Wr,0,.99,1.71,.27,.27,.014);for(let w=0;w<13;w++){let E=2*Tu*w/13;u.box(w%3?10392969:On,.157*Ma(E),.99+.157*Hl(E),1.725,.19,.018,.055,.61,0,E+.165)}_(u,8749176,.094,1.705,.077),_(f,ba,.068,1.776,.011),_(u,Wr,.041,1.78,.03,8);for(let w of[-1,1]){let E=w*.389;for(let R=0;R<4;R++){let C=Tu*(R+.5)/4;u.bar(Wr,.013,[w*.269*Hl(C),.99+.269*Ma(C),1.707],[w*.269*Hl(C),.99+.269*Ma(C),1.734],6)}for(let R=0;R<2;R++){let C=E+w*.038*R;In(f,1315348,.013,[[C,.698,1.731],[w*.501,.812,1.668],[w*.509,1.036,1.535],[w*.291,1.091+.025*R,1.511]],10)}for(let R=0;R<5;R++)u.box(9997182,.077*w,.427+R*.037,1.748,.138,.012,.088);u.box(5854548,E,.731,1.595,.226,.245,.22);for(let R=0;R<6;R++)u.box(On,E,.624+R*.041,1.606,.262,.013,.236);f.bar(ci,.104,[E,1.034,1.564],[E,1.211,1.564],16);for(let R=0;R<16;R++){let C=R*Tu/8,I=E+.102*Hl(C),F=1.564+.102*Ma(C);u.bar(7893092,.008,[I,1.039,F],[I,1.215,F],5)}for(let R of[1.038,1.215])u.bar(Wr,.115,[E,R,1.564],[E,R+.021,1.564],18);for(let R=0;R<2;R++){let C=w*(.427-.114*R);In(u,R?10583896:9926753,.04,[[C,.661,1.523],[C,.48,1.715],[C*.39,.453+.083*R,1.85],[C*.37,.645+.081*R,1.861],[E,.79,1.702],[E,.917,1.65]],22)}u.bar(7563614,.098,[E,.938,1.532],[w*.377,.937,1.877],20),_a(u,Wr,w*.377,.937,1.877,.092,.092,.012),f.bar(ci,.084,[w*.377,.937,1.86],[w*.377,.937,1.881],20),In(u,On,.034,[[w*.565,.795,1.345],[w*.531,.684,1.7],[w*.391,.463,1.941],[w*.27,.441,1.958],[0,.441,1.954]],13),u.bar(On,.035,[w*.48,.503,1.341],[w*.34,.442,1.944]),In(u,Wr,.028,[[w*.475,.588,1.822],[w*.362,.767,1.913],[w*.281,.79,1.925],[0,.79,1.932]],12),u.bar(or,.023,[w*.32,.791,1.925],[w*.359,.44,1.944]);for(let R=0;R<3;R++)u.bar(On,.013,[w*.44,.505+R*.11,1.681],[w*.44,.515+R*.11,1.71],6)}for(let[w,E]of[[c,i===0?s:r],[u,t],[f,n],[m,r],[h,a],[d,o]]){let R=w.finish(E);R.castShadow=w!==d&&w!==m,l.add(R)}return l}function im(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new Rt,u=e(),f=e(),m=e(),h=e(),d=e(),v=[12290396,3487805,15066335,12529691,15789798][i],x=[15255444,7567745,14276816,15556155,13750474][i],p=4472891,b=9733752,S=1053207,g=461068,y=1976886,M=i===1||i===3?1.37:1.327,{cos:A,sin:T,PI:_,abs:w}=Math,E=(J,W,k)=>J+(W-J)*k,R=(J,W,k)=>J.map((se,fe)=>E(se,W[fe],k));function C(J,W,k,se,fe=7){for(let ge=1;ge<se.length;ge++)J.bar(W,k,se[ge-1],se[ge],fe)}function I(J,W,k,se=!1){let fe=k[0].length,ge=[];for(let pe=1;pe<k.length;pe++)for(let D=1;D<fe;D++){let ce=pe*fe+D,de=ce-fe;ge.push(de-1,ce-1,ce,de-1,ce,de)}let Ee=new yt;Ee.setAttribute("position",new ut(k.flat(2),3)),Ee.setIndex(se?ge.reverse():ge),Ee.computeVertexNormals(),J.put(Ee,W,0,0,0)}function F(J,W,...k){let se=new yt,fe=[];for(let ge=2;ge<k.length;ge++)fe.push(...k[0],...k[ge-1],...k[ge]);se.setAttribute("position",new ut(fe,3)),se.computeVertexNormals(),J.put(se,W,0,0,0)}function L(J,W,k,se,fe=!1){let ge=k[0].map((pe,D)=>new bi(k.map(ce=>new X(...ce[D])),!1,"catmullrom",.37)),Ee=Array.from({length:se+1},(pe,D)=>ge.map(ce=>ce.getPoint(D/se).toArray()));return I(J,W,Ee,fe),Ee}function z(J,W,k,se,fe,ge=14){J.bar(W,fe,k,se,ge)}function O(J,W,k,se,fe,ge,Ee=8){z(J,W,[k,se,fe],[k,se,fe+Math.sign(fe)*.009],ge,Ee)}m.box(S,0,.696,.048,1.31,.418,3.38),m.box(2500394,0,.47,.015,1.19,.079,3.16),m.box(g,0,.975,.08,1.45,.31,1.88);let Q=J=>1.984-.119*J*J,B=J=>J<.22?.931:J<.43?.931-(J-.22)*.46:.835+(J-.43)*.24,G=J=>1.218+.047*Math.exp(-110*(J-.71)**2)-.126*Math.max(0,J-.8)*3.8,Z=e();for(let J=-15;J<=15;J++){let W=J*.059;for(let k=0;k<7;k++){let se=.825+.051*k,fe=W+.0295*(k%2);if(w(fe)>.949||se<B(w(fe))+.023||se>G(w(fe))-.018)continue;let ge=Array.from({length:7},(Ee,pe)=>{let D=(pe+.5)*_/3,ce=fe+.033*A(D);return[ce,se+.032*T(D),Q(ce)-.008]});C(Z,5460307,.0029,ge.slice(0,4),4)}}let Y=.133;for(let J of[-1,1]){let Ee=function(K,re,ye,Xe,He,Ne){return L(K,re,ge.slice(ye,Xe+1).map(Qe=>Qe.slice(He,Ne+1)),(Xe-ye)*5,J<0)},W=(K,re,ye)=>[J*K,re,ye],k=(K,re,...ye)=>F(K,re,...ye.map(([Xe,He,Ne])=>W(Xe,He,Ne))),se=(K,re,ye,Xe)=>L(K,re,ye.map(He=>He.map(Ne=>W(...Ne))),Xe,J<0),fe=(K,re,ye,...Xe)=>C(K,re,ye,Xe.map(He=>W(...He))),ge=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([K,re,ye,Xe,He,Ne],Qe)=>{let ee=Qe===0?.18:Qe===14?-.06:0,ke=W(0,re,K),Ge=W(ye,Xe,K+ee*.48),je=W(He,Ne,K+ee),ze=R(ke,Ge,.61);ze[1]+=.008;let Le=R(Ge,je,.43);return Le[1]+=Qe>4&&Qe<12?.038:.008,[ke,ze,Ge,Le,je]});Ee(u,v,0,4,0,2),Ee(u,v,0,4,2,4);let pe=Ee(d,y,4,7,0,4);Ee(u,v,7,10,0,2);let D=Ee(d,y,7,10,2,4);Ee(u,v,10,14,0,4),C(f,p,.011,[...pe,...D.slice(1)].map(K=>K.at(-1))),C(f,S,.018,ge[7].slice(2)),C(f,S,.025,ge.slice(7,11).map(K=>K[2])),C(f,x,.009,ge.slice(7,11).map(K=>K[2].map((re,ye)=>ye===1?re+.019:re)));for(let K=0;K<3;K++){let re=1.087+K*.026,ye=-1.47+K*.111;fe(m,S,.014,[.111,re,ye],[.288,re+.005,ye])}k(d,g,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let K=0;K<8;K++){let re=.823+K*.101,ye=1.506-(re-.823)*.259;fe(f,p,.014,[.126,ye,re],[.343+K*.019,ye-.01,re+.02])}let ce=se(u,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-M],[.914,1.299,-M],[1.116,1.244,-M]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,M],[.957,1.354,M],[1.128,1.255,M]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);I(u,v,ce.map(([K])=>{let re=K[2],ye=ge.findIndex(Qe=>Qe[4][2]>=re),Xe=ye<0?ge.length-1:Math.max(1,ye),He=ge[Xe-1][4],Ne=ge[Xe][4];return[R(He,Ne,(re-He[2])/(Ne[2]-He[2])),K]}),J>0);let de=ce.map(K=>K[2]);C(f,x,.009,de),I(u,2499361,de.map(([K,re,ye])=>[[K,re,ye],[K-J*.032,re-.028,ye],[K-J*.106,re-.036,ye]]),J<0);for(let K of[-1,1]){m.box(S,J*.53,.748,K*M,.16,.363,.771),fe(f,p,.021,[.584,.87,K*M-.33],[.59,1.065,K*M],[.582,.87,K*M+.33]),fe(f,9010019,.021,[.597,.999,K*M],[.595,1.196,K*M]);for(let re=0;re<3;re++)fe(f,i===2?b:14127647,.013,[.527,1.036+re*.043,K*M],[.604,1.042+re*.043,K*M+.059],[.665,1.05+re*.043,K*M])}let Ce=[.953,1.078,-.643],Me=[.964,1.144,.02],Ue=[.996,1.191,.677],ue=[.885,.626,-.713],ve=[.929,.689,.526],Je=[.891,.572,.726],rt=[.938,1.068,.24],V=[.922,.728,-.21];k(u,v,Ce,Me,rt,V,ue),k(u,v,Me,Ue,rt),k(u,v,Ue,Je,ve),k(u,2434086,ue,V,ve,Je),k(u,v,Ce,ue,[.698,.615,-.729],[.679,1.101,-.714]),k(u,v,Ue,[.664,1.157,.745],[.644,.596,.698],Je);let P=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],j=[rt,Ue,ve,V];for(let K=0;K<4;K++)k(u,K===3?3749945:2368553,j[K],j[(K+1)%4],P[(K+1)%4],P[K]);k(d,g,...P);for(let K=0;K<4;K++)fe(f,p,.009,[.777,.819+K*.048,.23+K*.023],[.775,.819+K*.048,.495+K*.021]);k(u,S,ue,Je,[.923,.45,.68],[.921,.458,-.692]),k(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),fe(f,p,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(b,J*.876,.494,0,.114,.091,1.346);for(let K=0;K<8;K++)f.bar(p,.014,W(.932,.498,-.611+K*.17),W(.946,.498,-.611+K*.17),6);fe(f,p,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let H=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let K=0;K<2;K++){let re=K?i+1:0;for(let ye of["012345","12","01643","01623","5612","05623"][re]){let[Xe,He,Ne,Qe]=H[ye],ee=(ke,Ge)=>[.941+Ge*.026,.833+.179*Ge,-.425-J*((K-.5)*.121+(ke-.5)*.078+.026*Ge)];fe(m,i===1?16770232:g,.018,ee(Xe,He),ee(Ne,Qe))}}let ie=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let K=0;K<3;K++){let re=ie[K],ye=ie[K+1];k(u,K===0?v:2368293,re,ye,[ye[0],.668,ye[2]+.063],[re[0],.668,re[2]+.063]),fe(f,x,.008,re,ye)}let $=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];k(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),fe(m,S,.024,...$);for(let K=0;K<3;K++){let re=R($[0],$[1],K/3+.025),ye=R($[0],$[1],(K+1)/3-.006);fe(h,16774623,.013,[re[0],re[1],re[2]-.032],[ye[0],ye[1],ye[2]-.032])}fe(h,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),k(u,S,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),k(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),fe(f,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let K=0;K<4;K++)fe(f,p,.012,[K*.081,.553,-1.953],[K*.081,.692,-2.046]);k(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),k(u,S,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let Te=[];for(let K=0;K<=24;K++){let re=K*.04,ye=Q(re);Te.push([W(re,G(re),ye-.021),W(re,B(re),ye-.021)])}I(d,g,Te,J<0),C(f,p,.022,Te.map(K=>K[1])),C(f,x,.009,Te.map(K=>K[0]));let be=Array.from({length:17},(K,re)=>W(.052*re,1.154+.003*T(re*.18),Q(.052*re)+.016));C(m,4196359,.029,be),C(h,16718603,.014,be.map(([K,re,ye])=>[K,re,ye+.022])),C(h,16738387,.005,be.map(([K,re,ye])=>[K,re,ye+.033]));let Re=W(.851,1.063,1.942);z(f,S,W(.851,1.063,1.84),Re,.105,28),h.put(new Kt(.073,.009,7,32),16717830,Re[0],Re[1],Re[2]+.006),f.put(new Kt(.095,.009,7,32),p,...Re),O(m,g,Re[0],Re[1],Re[2],.063,28),k(u,S,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),k(u,p,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),k(u,S,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),z(f,p,W(Y,.805,1.813),W(Y,.805,2.088),.104,28),z(m,g,W(Y,.805,2.088),W(Y,.805,2.102),.091,28),f.put(new Kt(.097,.008,7,32),b,J*Y,.805,2.1),k(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),fe(f,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),k(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let K of[.286,.476,.612]){let re=1.981-K*.081;k(u,p,[K,.682,re],[K,.417,re-.12],[K,.408,1.486],[K,.612,1.65]),fe(f,b,.011,[K,.674,re],[K,.412,re-.127])}for(let K=0;K<3;K++)O(f,S,J*(.079+K*.207),.687,1.999-.013*K,.012);k(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),O(f,p,J*.205,.594,1.98,.019)}let ne=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let J of[-1,1])L(u,v,ne.map(([W,k,se,fe])=>[[0,fe,W],[J*(se-.028),fe-.005,W],[J*se,fe-.024,W],[J*(se+.022),k,W]]),12,J<0),F(d,g,[0,1.581,0],[0,1.655,0],[J*.14,1.65,0],[J*.17,1.629,0],[J*.188,1.581,0]);for(let J=-4;J<=4;J++)f.box(p,J*.029,1.61,-.003,.006,.037,.018);for(let[J,W]of[[u,i===2?s:r],[f,t],[m,o],[Z,n],[d,l],[h,a]]){let k=J.finish(W);k.castShadow=W!==a&&J!==Z,c.add(k)}return c}var{sin:io,cos:Eu,PI:rm,min:PS,max:br}=Math,Cu=X,nb=new Cu(0,1,0);function ib(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(nb,n.normalize())}var sm=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function om(i,e,t){let n=new Cu,r=new Cu,s=new Cu,o=0,a=0,l=0,c=0,u=0,f=0,m,h=0,d=0,v=0;return(x,p)=>{if(!p&&m!==void 0)return;let b=sm[x.suspension]||sm[0],S=m===void 0||x.s<m-4||x.s>m+22;S&&(o=a=l=c=u=f=v=0,h=x.v,d=x.vy);let g=Oe(p,0,.075),y=io(x.yaw),M=Eu(x.yaw),A=io(x.pitch),T=Eu(x.pitch),_=io(x.roll),w=Eu(x.roll),E=Oe((x.v-h)/Math.max(.001,g),-29,23),R=Oe((x.vy-d)/br(.001,g),-10,24);h=x.v,d=x.vy,m=x.s;let C=w*M-_*A*y,I=-_*A*M-w*y,F=_*T,L=-_*M-w*A*y,z=-w*A*M+_*y,O=w*T,Q=0,B=0,G=0;for(let pe of e){let D=pe.d*.931,ce=pe.z;pe.baseX=x.x-ce*T*y,pe.baseS=x.s-ce*T*M;let de=pe.baseX+D*C+t*L,Ce=pe.baseS+D*I+t*z,Me=(De(de+.22,Ce)-De(de-.22,Ce))/.44,Ue=(De(de,Ce+.22)-De(de,Ce-.22))/.44;pe.radiusY=t/Math.sqrt(1+Me*Me+Ue*Ue),pe.baseX+=Me*pe.radiusY,pe.baseS+=Ue*pe.radiusY;let ue=De(de+Me*pe.radiusY,Ce+Ue*pe.radiusY);pe.axisY=br(.55,O-Me*L-Ue*z),pe.axisX=F-Me*C-Ue*I,pe.ground=(ue-x.y+pe.radiusY+ce*A-D*F-t*O)/pe.axisY,pe.bump=ce<0?b.front:b.rear,pe.contact??={x:0,s:0,y:0,gap:0,load:0};let ve=Oe(x.v/14,0,1)*(.019*io(Ce*.438+de*.63)+.012*io(Ce*.882-de*1.27)),Je=pe.ground+ve;ce<0?Q+=Je*.5:B+=Je*.5,G+=Je*pe.d*.25}let Z=Oe(1-x.air*9,0,1),ne=Oe((Q-B)*.32,-.155,.155)*Z+E*.00164*Z,J=Oe(G*.8+x.steer*Oe(x.v*.003,0,.103),-.16,.16)*Z,W=Oe((Q+B)*.47-R*.00275,-.071,.105)*Z;!S&&x.land>v+.06&&(a-=x.land*(5.25+7*b.ride),c+=Oe(Q-B,-.3,.3)*x.land*3),v=x.land;let k=Math.max(1,Math.ceil(g*180)),se=g/k;for(let pe=0;pe<k;pe++)a+=((W-o)*b.rate-a*b.damping)*se,o+=a*se,c+=((ne-l)*205-c*(14+b.damping*.42))*se,l+=c*se,f+=((J-u)*146-f*(10+b.damping*.39))*se,u+=f*se;let fe=-.3,ge=-.3;for(let pe of e){pe.bias=pe.d*.93*io(u)*Eu(l)-pe.z*io(l);let D=pe.ground-pe.bias-pe.bump;pe.z<0?fe=br(fe,D):ge=br(ge,D)}let Ee=br(fe,ge);if(o<Ee&&(o=Math.min(.33,Ee),a<0)){let pe=Oe((ge-fe)/.14,-1,1);c+=a*pe*.56/Math.abs(e[0].z),a*=.62*Math.abs(pe)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let pe of e){let{w:D,d:ce,z:de,lower:Ce,upper:Me,spring:Ue,sleeve:ue,blade:ve}=pe,Je=o+pe.bias,rt=Oe(pe.ground-Je,-b.drop,pe.bump)-b.ride,V=Math.sqrt(br(.18,.682**2+.068**2-(rt-.068)**2)),P=ce*(V-.682)*pe.axisX/pe.axisY,j=Oe(pe.ground-Je-P,-b.drop,pe.bump);S&&(pe.stroke=j,pe.rate=0,pe.spin=0);let H=pe.stroke;for(let He=0;He<k;He++)if(pe.rate+=((-b.drop-pe.stroke)*404-pe.rate*b.shock)*se,pe.stroke+=se*pe.rate,pe.stroke<=j){pe.stroke=j,pe.rate=Oe((j-H)/br(.001,g),-3,0);break}let ie=pe.stroke-b.ride,$=ce*(.931+Math.sqrt(br(.18,.682**2+.068**2-(ie-.068)**2))-.682),Te=t+Je+pe.stroke,be=pe.contact;be.x=pe.baseX+$*C+Te*L,be.s=pe.baseS+$*I+Te*z,be.y=De(be.x,be.s),be.gap=br(0,x.y+$*F+Te*O-de*A-pe.radiusY-be.y);let Re=(pe.stroke-H)/br(.001,g),K=1+pe.stroke*2.6+Re*.124;be.load=Oe(K,.03,2.15)*Oe(1-be.gap/.018,0,1),pe.spin=(pe.spin-ce*x.v*g/t)%(2*rm),D.position.set($,Te,de),D.rotation.set(pe.spin,(ce<0?rm:0)+(de<0?-x.steer*.37:0),ce*ie*.196,"ZYX");let re=(He,Ne,Qe,ee,ke,Ge,je,ze=!1)=>{n.set(ce*Ne,Qe,ee).applyMatrix4(i.matrix),r.set($-ce*ke,Te+Ge,de+je),ib(He,n,r,s,ze)};re(Ce,.159,.462,de,.09,-.054,0),re(Me,.291,.646,de,.128,.083,0),ve&&re(ve,.555,.497,.417,.119,-.066,.048);let ye=de<0?-1:1,Xe=de<0?1.043:1.167;re(Ue,.596,Xe,de+ye*.136,.194,-.036,ye*.114),re(ue,.596,Xe,de+ye*.136,.194,-.036,ye*.114,!0)}}}function Sa(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new yt,c=0;for(let u=0;u<i.length;++u){let f=i[u],m=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0,f=[];for(let m=0;m<i.length;++m){let h=i[m].index;for(let d=0;d<h.count;++d)f.push(h.getX(d)+u);u+=i[m].attributes.position.count}l.setIndex(f)}for(let u in s){let f=am(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<f;++m){let h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][m]);let d=am(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}return l}function am(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new _t(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let m=0,h=u.count;m<h;m++)for(let d=0;d<t;d++){let v=u.getComponent(m,d);a.setComponent(m+f,d,v)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var At=2106155,an=1053979,Xl=10266030,ps=16774607,ms=X,ql=new St({vertexColors:!0,roughness:.58,metalness:.13}),Ru=new Vt({vertexColors:!0});function rn(){let i=[];function e(s,o,a,l,c,u=0,f=0,m=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(m),s.translate(a,l,c);let h=new ot(o),d=new Float32Array(s.attributes.position.count*3);for(let v=0;v<d.length;v+=3)h.toArray(d,v);s.setAttribute("color",new _t(d,3)),i.push(s)}function t(s,o,a,l,c,u,f,...m){e(new _n(c,u,f),s,o,a,l,...m)}function n(s,o,a,l,c=7,u=o){let f=new ms(...l).sub(new ms(...a));e(new pr(u,o,f.length(),c),s,...a.map((m,h)=>(m+l[h])/2),new mn().setFromUnitVectors(new ms(0,1,0),f.normalize()))}function r(s=ql){let o=new lt(Sa(i),s);return o.castShadow=s===ql,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Dd=new Map,Ld=new Map,fm=["07","21","46","13","88"],Mr=new St({vertexColors:!0,metalness:.72,roughness:.243}),um=new St({vertexColors:!0,side:Ct,roughness:.208,metalness:.28}),Od=new St({vertexColors:!0,roughness:.94});var Ln=2369322,ht=4933961,Aa=1184535,ln=12105391,{PI:Ut,sin:cn,cos:zn}=Math,Ta={value:null};function rb(i){if(Ta.value&&(!i||Ta.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Iu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=ur,n.colorSpace=nr,Ta.value?.dispose(),Ta.value=n}function Ea(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Mr.onBeforeCompile=i=>Ea(i,".95");function Zl(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=Ta,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===um||i===Mr||i===ql)&&Ea(n,(i===ql?".39":i===Mr?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var zd=Zl(ql,.76),hm=Zl(Mr,.58),dm=Zl(um,.69),sb=Zl(Mr,.93),Yl=Zl(new St({vertexColors:!0,side:Ct,metalness:.83,roughness:.187}),.24),ob=Yl.onBeforeCompile;Yl.onBeforeCompile=i=>{ob(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Bd=new St({vertexColors:!0,metalness:.21,roughness:.24});Bd.onBeforeCompile=i=>{Ea(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function ro(i,e,t){let n=e.finish(t);return n.castShadow=t!==Ru,i.add(n),n}function Lt(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new yt;r.setAttribute("position",new ut(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Iu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Bn(n);return r.colorSpace=$t,r.anisotropy=4,r}function lm(i,e,t,n,r,s,o,a=0,l=0){let c=new lt(new Xt(s,o),new St({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Ea(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function ab(i,e){let t="#"+e.toString(16).padStart(6,"0");return Iu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,m,h,d,v,x=v)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,m),n.lineTo(f+h,m-d),n.lineTo(f+h+x,m-d),n.lineTo(f+v,m),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(fm[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Cs[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*Ut),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*Ut),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,m=a()*s;n.beginPath(),n.moveTo(f,m),n.lineTo(f+a()**4*133,m-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var Ud,pm=Od.clone();pm.onBeforeCompile=i=>{Ud||(Ud=Iu(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(Ut)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(Ut/36)})),i.uniforms.tireArtwork={value:Ud},i.uniforms.raidWearMap=Ta,i.vertexShader=`varying vec3 vTire;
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
 `)};function lb(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(v,x)=>i.put(new Mi(x.map(([p,b])=>new qe(b,p)),o),v,0,0,0,0,0,-Ut/2),f=(v,x,p,b,S=0,g=0,y=8)=>{let M=g*zn(S),A=g*cn(S);i.bar(v,x,[p,M,A],[b,M,A],y)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let m=e?5:t?12:8,h=e?12302512:t?11118498:1579292,d=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<m;v++){let x=v*Ut*2/m,p=zn(x),b=cn(x),S=(g,y,M)=>[y,g*p-M*b,g*b+M*p];for(let g=1;g<d.length;g++){let[y,M,A]=d[g-1],[T,_,w]=d[g];if(Lt(i,h,S(y,M,-A),S(T,_,-w),S(T,_,w),S(y,M,A)),!!n)for(let E of[-1,1]){let R=[S(y,M,A*E),S(T,_,w*E),S(T,_-.008,(w+.006)*E),S(y,M-.008,(A+.006)*E)],C=[R[3],R[2],S(T,_-.039,w*E),S(y,M-.039,A*E)];Lt(i,e?a:t?13420997:l,...E>0?R:R.reverse()),Lt(i,l,...E>0?C:C.reverse())}}n&&e&&Lt(i,l,S(.094,.114,-.005),S(.18,.146,-.004),S(.219,.147,0),S(.18,.146,.004),S(.094,.114,.005))}if(f(h,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let v=e?5:6;for(let x=0;x<v;x++){let p=(x+.5)*2*Ut/v;f(c,.012,.108,.128,p,.053,8),f(a,.008,.128,.139,p,.053,6)}for(let x=0;x<24;x++){let p=x*Ut/12;f(c,.005,.061,.062,p,s*.785,6)}}if(!e)for(let v=0;v<(n?24:12);v++){let x=v*2*Ut/(n?24:12);f(l,.008,.151,.156,x,.19,6),n&&f(a,.0055,.156,.161,x,.19,6)}}function kd(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Dd.has(o))return Dd.get(o).clone();let a=new Rt,l=rn(),c=rn(),u=rn(),f=r?.244:.196,m=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new Mi(m.map(y=>new qe(...y)),e?48:24),2697001,0,0,0,0,0,-Ut/2);let h=(y,M,A)=>{let T=[],_=y.length;for(let C of[0,1])for(let[I,F]of y){let L=C?.87:1.04;I=M+(I-M)*L,F=A+(F-A)*L;let z=.448-.86*Math.max(0,Math.abs(I)-.027)**2-5*Math.max(0,I-.109)**2-.041*(1-C);T.push(I,z*zn(F/.44),z*cn(F/.44))}let w=new yt,E=[];for(let C=0;C<_;C++){let I=(C+1)%_;E.push(C,I,_+I,C,_+I,_+C),C>1&&E.push(_,_+C-1,_+C)}w.setAttribute("position",new ut(T,3)),w.setIndex(E);let R=w.toNonIndexed();return R.computeVertexNormals(),R},d=h(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=h(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),x=h([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),p=r?e?32:23:t===1?e?28:20:e?30:21;for(let y=0;y<p;y++){let M=y*2*Ut/p;for(let A of[-1,1]){let T=M+(A===1?0:Ut/p),_=(w,E,R)=>{let C=new mn().setFromEuler(new Nn(R,A<0?Ut:0,0));u.put(w.clone(),E,0,0,0,C)};_(d,y%4===1?5260859:4340791,T),_(v,4209462,T+.058*A),e&&!(y%2)&&_(x,3617325,T-.035*A),(e||!(y%3))&&u.box(3552047,.153*A,.362*zn(T),.362*cn(T),.018,t===1?.092:.068,t===1?.046:.032,T)}}if(t)lb(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new Kt(.161,.009,6,36),1578777,.122,0,0,0,Ut/2),c.put(new Kt(.183,.013,6,36),3486258,.138,0,0,0,Ut/2),c.put(new Kt(.202,.006,6,44),ln,.152,0,0,0,Ut/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(Aa,.094,[.096,0,0],[.125,0,0],16),c.bar(ln,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let M=y*Ut/5;if(c.box(4472376,.124,.13*zn(M),.13*cn(M),.043,.134,.033,M),!!e){c.box(10062969,.147,.12*zn(M),.12*cn(M),.007,.111,.009,M),c.bar(Aa,.01,[.097,.121*zn(M+.29),.121*cn(M+.29)],[.102,.121*zn(M+.29),.121*cn(M+.29)],7);for(let A of[0,.5]){let T=M+A*Ut/5;c.bar(14931911,.007,[.151,.196*zn(T),.196*cn(T)],[.164,.196*zn(T),.196*cn(T)],5)}}}if(c.put(new Kt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,Ut/2),e){l.put(new Kt(.26,.006,4,36),6641740,.149,0,0,0,Ut/2),l.put(new Kt(.32,.005,4,36),5984840,.155,0,0,0,Ut/2);for(let y=0;y<6;y++){let M=y*Ut/3;c.bar(14538185,.011,[.126,.071*zn(M),.071*cn(M)],[.151,.071*zn(M),.071*cn(M)],6)}}}let b=ro(a,l,pm),S=u.finish(Od),g=b.geometry;return b.geometry=Sa([g,S.geometry]),g.dispose(),S.geometry.dispose(),ro(a,c,Mr),Dd.set(o,a),a.clone()}function cm(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[d,v,x,p,b,S]of u){let g=(w,E)=>[w*r,E,d],y=l?(d-.574)/1.153:-d-.753,M=(w,E)=>g(p+(v-p)*w,b+(x-b)*w+E),A=.27+.32*y,T=.11-.083*y,_=[g(p,b),M(A-T,.023),M(A,.028),M(A+.036,.033),M(.721,.033),g(v-.044,x+.008),g(v-.016,x-.006),g(v+.002,x-.033),g(v+.006,S+.036),g(v+.003,S),g(v-.036,S-.012),g(p-.015,S-.014)];if(f){let w=[s,At,o===2?ht:16378313,s,s,s,s,Ln,an,At,an,At];for(let E=0;E<_.length;E++){let R=(E+1)%_.length;Lt(i,w[E],f[E],_[E],_[R],f[R])}e.bar(ht,.011,f[9],_[9],6),e.bar(o===2?ln:16444624,.005,f[7],_[7],5),(l||y<.87)&&e.bar(ht,.007,f[4],_[4],6)}else Lt(i,Ln,..._);if(e.bar(ln,.01,g(v-.006,S+.032),g(v+.012,S+.032),6),y>.16&&y<.94){let[w,E,R]=_[4];e.bar(Aa,.016,[w,E-.004,R],[w,E+.003,R],9),e.bar(ln,.009,[w,E+.002,R],[w,E+.009,R],6)}f=_}if(Lt(i,s,...f),!l){Lt(i,an,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let m=1.754;Lt(i,At,[r*.462,1.209,m],[r*.77,1.253,m],[r*.961,1.231,m],[r*.922,1.092,m],[r*.682,1.029,m],[r*.46,1.107,m]),t.box(an,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let h=(d,v,x,p,b=.014,S=16720138)=>n.bar(S,b,[d*r,v,m+.01],[x*r,p,m+.01],7);if(h(.542,1.169,.898,1.202,.019),h(.898,1.202,.881,1.129,.018),a)h(.881,1.128,.716,1.077);else for(let d=0;d<4;d++)h(.65+.054*d,1.106+.005*d,.69+.054*d,1.11+.005*d,.011);for(let d=0;d<9;d++)n.box(16756096,r*(.566+.038*d),1.171+.00355*d,m+.03,.028,.009,.006,0,0,r*.096);h(.929,1.203,.912,1.149,.009,16747560),e.bar(ht,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(ht,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function mm(i){if(Ld.has(i))return Ld.get(i).clone();let e=new Rt,t=rn(),n=rn(),r=rn(),s=rn(),o=i===2?15857147:Cs[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,m=a?.774:.752,h=ab(i,o);t.box(an,0,.56,-.127,1.13,.25,2.64),t.box(ht,0,.424,-.12,.94,.04,2.74),t.box(Ln,0,.823,.14,1.39,.446,1.53),t.box(At,0,.965,-.713,1.32,.22,.39),t.box(Aa,0,.837,.985,.891,.498,.83),t.bar(ht,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(ht,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(ht,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(ht,0,.579,1.447,.53,.367,.43),t.box(Aa,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let g of[-1,1]){let y=g*m,M=g*c;cm(r,n,t,s,g,o,i,a,!1),i!==2&&cm(r,n,t,s,g,o,i,a,!0),Lt(r,9998985,[0,.391,-1.327],[g*.46,.409,-1.344],[g*.367,.619,-1.879],[0,.618,-1.901]),n.bar(ln,.014,[g*.371,.618,-1.882],[0,.618,-1.908],8);for(let C=0;C<3;C++){let I=g*(.056+.112*C);n.bar(ht,.014,[I,.597,-1.85],[I,.59,-1.871],6),n.bar(Xl,.01,[I,.59,-1.87],[I,.582,-1.879],6),t.bar(an,.02,[I,.568,-1.785],[I,.506,-1.642],7)}for(let C=0;C<7;C++)n.box(7829881,g*(.021+C*.045),.798,-1.794,.008,.226,.008);Lt(r,ht,[0,.384,1.351],[g*.384,.414,1.26],[g*.273,.521,1.796],[0,.508,1.808]),Lt(r,Ln,[0,.508,1.808],[g*.273,.521,1.796],[g*.406,.641,1.776],[0,.692,1.796]),Lt(r,8682608,[0,.478,1.811],[g*.243,.497,1.81],[g*.34,.588,1.828],[0,.591,1.836]);for(let C=0;C<3;C++){let I=g*(.047+C*.081);n.bar(an,.024,[I,.541,1.811],[I,.548,1.832],8),n.bar(14538690,.012,[I,.541,1.832],[I,.545,1.838],6)}n.bar(ht,.033,[g*.396,.61,1.843],[g*.58,.785,1.716],10),n.bar(ht,.033,[g*.578,.782,1.72],[g*.578,.877,1.407],10),t.box(Aa,g*.217,.601,1.85,.089,.097,.072),n.bar(ln,.019,[g*.157,.604,1.895],[g*.281,.604,1.895],8),t.put(new Kt(.054,.013,6,16),i===2?15832074:14233612,g*.219,.551,1.892,.111);for(let C=0;C<3;C++)t.box(an,.111*g,.677+.021*C,1.809,.195,.012,.023);n.bar(ht,.034,[.799*g,.502,-.714],[.799*g,.502,.718],8);for(let C of[-.737,.737])n.bar(ht,.031,[.802*g,.503,C],[.613*g,.527,C*1.103],8);t.bar(At,.045,[y*.77,.52,-.882],[y,.53,.869]),t.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),t.bar(At,.035,[y,1.09,-.957],[M,l,u]),t.bar(At,.033,[M,l,u],[M,l,f]),t.bar(At,.035,[M,l,f],[y,.78,.76]),t.bar(At,.032,[M,l,f],[y*.84,1.11,1.415]),t.bar(At,.026,[M,l,f],[-M,1.017,.582]),t.bar(At,.021,[y,1.017,-.76],[y,1.15,.602]),t.bar(At,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),Lt(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),Lt(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),Lt(r,At,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),Lt(r,Ln,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),lm(e,h,y+g*.004,.876,-.029,1.129,.469,g*Ut/2);for(let C=0;C<4;C++)n.bar(Xl,.012,[y,.623,C*.335-.58],[y+g*.018,.623,C*.335-.58],6);let A=(C,I)=>{let F=c+(m-c)*I,L=u+(f-u)*C;return[F*g,l-.006-(l-1.071-C*.123)*I,L+(C*.732+(1-C)*-.915-L)*I]};for(let C=1;C<8;C++)t.bar(2500136,.01,A(C/8,0),A(C/8,1),5);for(let C=1;C<5;C++)t.bar(2434087,.011,A(0,C/5),A(1,C/5),5);t.bar(At,.025,[y,1.204,.713],[y*.896,l-.018,f]),t.bar(At,.032,[y,1.07,-.92],[y,1.084,-.756]),t.bar(At,.023,[y*.862,.869,1.152],[y,1.193,.591]),Lt(r,Ln,[y,.673,.561],[g*.795,1.22,.691],[g*.886,1.18,.928],[g*.807,.94,.861]);for(let C=0;C<4;C++)n.bar(ht,.015,[g*(.776+C*.006),.919+C*.065,.638],[g*(.812+C*.021),.983+C*.065,.841],5);let T=a?.882:1.002;Lt(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[0,T,-1.79]),Lt(r,o,[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[.594*g,T+.055,-1.709],[.595*g,1.17,-.911]),Lt(r,At,[0,1.124,-.903],[g*.235,1.143,-.9],[g*.163,T+.033,-1.71],[0,T+.022,-1.8]),Lt(r,At,[y*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[y*.91,T-.121,-1.741]),t.bar(At,.023,[0,1.103,-.909],[y,1.132,-.9]),Lt(r,Ln,[y*.845,1.152,-.898],[g,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),Lt(r,Ln,[y*.92,T+.036,-1.72],[g*.36,T,-1.795],[g*.31,.658,-1.789],[g*.685,.867,-1.747]);let _=(C,I)=>[C*g,T+I,-1.855+.095*C];Lt(r,an,_(.368,-.046),_(.81,.069),_(.761,-.038),_(.484,-.154)),n.bar(ht,.015,_(.368,-.046),_(.81,.069),7),t.box(an,.591*g,T-.043,-1.729,.39,.124,.113,0,.109*g,.27*g),n.bar(ht,.018,[.396*g,T-.139,-1.825],[.793*g,T-.037,-1.786],9);for(let C=0;C<3;C++){let I=.555+C*.084;t.bar(6314326,.03,[g*I,T-.073+C*.022,-1.764],[g*I,T-.073+C*.022,-1.803+.009*C],10),s.bar(16774874,.019,[g*I,T-.072+C*.022,-1.803+.009*C],[g*I,T-.072+C*.022,-1.812+.009*C],9)}let w=Math.atan((1.113-T)/.896),E=(C,I,F)=>[g*C,1.112-(1.113-T)*I+F,-.896-.894*I];t.bar(ht,.014,E(.572,.03,.042),E(.591,.936,.037),7);for(let C of[.13,.802])n.bar(ln,.028,E(.498,C,.027),E(.498,C,.037),12),t.bar(an,.017,E(.498,C,.036),E(.498,C,.042),10);t.box(At,...E(.372,.456,.025),.184,.029,.319,-w);for(let C=0;C<5;C++)n.box(ht,...E(.372,.323+.066*C,.048),.16,.012,.041,-w-.358);if(s.bar(ps,.011,_(.41,-.05),_(.758,.04),7),s.bar(ps,.009,_(.759,.04),_(.724,-.027),7),s.bar(ps,.009,_(.424,-.056),_(.489,-.124),7),Lt(r,At,E(.537,.1,.057),E(.554,.83,.055),E(.272,.96,.045)),Lt(r,ps,E(.497,.742,.057),E(.527,.794,.058),E(.281,.96,.047)),t.bar(ht,.037,[g*.529,.636,-1.816],[g*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?ps:ht,.043,[g*.62,.59,-1.79],[g*.44,.93,-1.95],9),n.bar(i===2?ps:ht,.043,[g*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new Kt(.054,.014,6,13),15216141,g*.271,.59,-1.91,-.12)),i===1)for(let C=0;C<5;C++){let I=.425+.077*C;n.bar(ht,.014,[g*I,T-.186+.027*C,-1.846],[g*(I+.05),T+.012+.026*C,-1.838],5)}i===3&&(Lt(r,16775391,[g*.04,1.138,-.903],[g*.17,1.153,-.9],[g*.129,T+.049,-1.71],[g*.033,T+.034,-1.791]),n.bar(ln,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),t.bar(an,.021,[0,1.148,-.913],[m*g,1.148,-.913]),n.bar(ht,.012,[g*.54,1.15,-.938],[g*.33,1.224,-.887]),t.bar(an,.013,[g*.063,1.172,-.915],[g*.64,1.273,-.845],6),t.bar(At,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),t.box(an,y*1.226,1.292,-.71,.161,.106,.09,0,-g*.214),n.box(Xl,y*1.226,1.292,-.661,.125,.08,.01,0,-g*.214),t.box(1448734,.361*g,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*g,1.32,.384,.272,.456,.025,-.15),t.box(At,.365*g,1.131,.047,.42,.423,.311),t.put(new Cn(.166,16,12),g>0?ht:Ln,.345*g,1.407,.031),t.put(new Cn(.168,16,3,0,Ut*2,.89,.184),o,.345*g,1.407,.031),n.put(new Cn(.169,16,3,0,Ut*2,1.87,.087),ln,.345*g,1.407,.031),t.box(Ln,.345*g,1.329,-.088,.179,.067,.114,.14),n.put(new Cn(.17,16,5,-.16,Ut+.32,1.12,.67),2699835,.345*g,1.407,.031,0,Ut,0);for(let C of[-1,1])t.bar(C===1?o:Ln,.048,[g*.347+C*.16,1.274,.017],[g*.347+C*.137,1.141,-.382]);let R=new bi([new ms(g*.321,.773,1.633),new ms(g*.539,.811,1.691),new ms(g*.62,1.16,1.412),new ms(g*.568,1.321,1.104)]);t.put(new cs(R,14,.017,5,!1),2632493,0,0,0);for(let C=0;C<3;C++){let I=R.getPoint(C*.27+.24),F=R.getTangent(C*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,I.clone().sub(F).toArray(),I.clone().add(F).toArray(),6)}t.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let C of[-.64,.59]){n.box(ht,y+g*.008,.813,C,.032,.171,.073);for(let I of[.762,.867])n.bar(ln,.011,[y,I,C],[y+.029*g,I,C],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*g,1.121,.568],14),t.bar(1645596,.043,[y+.016*g,1.121,.568],[y+.022*g,1.121,.568],12),n.box(8750212,y+.026*g,1.121,.568,.018,.013,.058);for(let C=0;C<6;C++){let I=C*.052;n.bar(C%2?11707281:7362629,.083,[g*(.336+I*.1),.87+I*.155,1.445+I],[g*(.338+I*.1),.873+I*.155,1.464+I],12)}for(let C=0;C<4;C++){let I=C*Ut/2+.785;n.bar(15720647,.007,[g*.375+.078*zn(I),.931+.077*cn(I),1.856],[g*.377+.078*zn(I),.934+.077*cn(I),1.883],5)}n.bar(ht,.061,[g*.414,.497,.417],[g*.62,.497,.417],10),n.bar(ln,.024,[g*.616,.497,.417],[g*.65,.497,.417],6);for(let C of[-1,1]){let I=C*(a?1.37:1.327),F=I+C*.136,L=C<0?1.043:1.167;t.bar(At,.053,[g*.424,.666,I],[g*.538,L,F],8),n.bar(ht,.036,[g*.53,L,F],[g*.675,L,F],9),n.bar(ln,.022,[g*.676,L,F],[g*.703,L,F],6);for(let z of[-1,1])n.bar(ht,.041,[g*.177,.462,I+.173*z],[g*.378,.685,I+.174*z],7)}n.bar(12956826,.046,[g*.563,.907,1.146],[g*.555,1.403,1.083],10);for(let C of[.965,1.35])t.box(At,.558*g,C,1.114,.122,.04,.13);t.bar(2697516,.03,[g*.53,.636,1.592],[g*.48,1.192,1.799]),t.bar(2697516,.03,[g*.421,1.162,1.807],[g*.413,1.36,1.04]),t.bar(At,.026,[g*.45,1.156,1.397],[g*.48,1.155,1.79]),n.bar(ht,.03,[g*.223,.587,1.708],[g*.46,1.18,1.831]),n.bar(10718064,.079,[g*.327,.855,1.358],[g*.377,.934,1.862],14),n.bar(Xl,.084,[g*.372,.929,1.826],[g*.377,.935,1.874],14),n.put(new Kt(.078,.01,7,22),13351330,.377*g,.936,1.877,-.143,.077*g),t.bar(197638,.07,[g*.376,.935,1.871],[g*.378,.937,1.88],22)}let d=rn();Lt(d,7574687,[-m,1.135,-.928],[m,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let v=d.finish(new St({vertexColors:!0,side:Ct,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=g=>{Ea(g,"3.8"),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(v),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(an,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new Kt(.156,.017,7,24),ht,-.356,1.184,-.39,-.395),t.bar(ht,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(Ln,0,1.203,-.715,1.323,.127,.163,-.247);for(let g of[-1,1])t.bar(11352092,.026,[g*.327,1.338,.349],[g*.327,1.105,.577]),t.box(o,g*.259,.668,-1.877,.103,.037,.062),t.box(At,g*.259,.661,-1.902,.047,.022,.031);t.box(an,0,.796,-1.724,.756,.304,.126);for(let g=0;g<5;g++)n.box(ht,0,.695+.052*g,-1.795,.671,.016,.022);t.bar(At,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(At,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(At,.035,[-c,l,u],[c,l,u]),t.bar(At,.032,[-c,l,f],[c,l,f]),t.bar(At,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(At,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let g of[-1,1]){n.put(new Kt(.179,.012,5,22),8880765,g*.245,1.365,.812);for(let y=0;y<8;y++){let M=y*Ut/4;t.box(ht,g*.245+.105*zn(M),1.365+.105*cn(M),.801,.131,.052,.023,0,0,M+.29)}n.bar(2960946,.05,[g*.245,1.365,.81],[g*.245,1.365,.837],9)}t.box(Ln,0,1.362,.659,1.012,.556,.192,.104);for(let g=-8;g<=8;g++)n.box(ht,g*.057,1.356,.77,.01,.478,.018,.104);for(let g=-4;g<=4;g++)t.box(an,0,1.36+.051*g,.784+.005*g,.956,.018,.014);t.box(At,0,l-.115,.701,1.285,.102,.061);for(let g of[-1,1])t.bar(At,.026,[c*g,l,f],[.593*g,l-.106,.701]),n.bar(ht,.016,[c*g,l,f],[.591*g,l-.233,.692]);t.box(Ln,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let g=-8;g<=8;g++)n.box(ht,.065*g,l-.043,.715,.049,.014,.026);if(i===2&&t.box(At,0,l-.209,.711,1.129,.128,.036),a)for(let g of[-1,1])s.box(16719893,.489*g,l-.11,.737,.214,.065,.021),s.box(16759393,.283*g,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let g=-9;g<=9;g++)s.box(16747888,g*.059,l-.121,.752,.042,.017,.009)}let x=kd(o),p=a?.521:.239,b=a?1.51:1.659;x.rotation.set(p,0,Ut/2),x.position.set(0,1.363,b),e.add(x);for(let g of[-1,1]){let y=i===0?14907172:i===2?15247927:o,M=(_,w,E)=>[_*g,1.363+w*zn(p)-E*cn(p),b+w*cn(p)+E*zn(p)],A=[g*.188,1.197,b-.464];for(let _ of[M(.185,.118,-.422),M(.185,.168,-.352),M(.185,.168,.351),M(.185,.089,.414),M(.185,-.106,.415),[.185*g,.956,1.806]]){let[w,E,R]=A,[C,I,F]=_;n.box(y,w,(E+I)*.5,(R+F)*.5,.053,.012,Math.hypot(I-E,F-R)+.005,Math.atan2(E-I,F-R)),t.box(2631204,w+g*.013,(E+I)*.5,(R+F)*.5,.006,.014,Math.hypot(I-E,F-R)+.005,Math.atan2(E-I,F-R)),A=_}let T=M(.183,.183,.221);n.box(ht,...T,.077,.028,.097,p);for(let _ of[.179,.255])n.box(ln,...M(.183,.208,_),.087,.015,.019,p);n.box(14140075,...M(.183,.215,.217),.036,.015,.057,p),n.bar(ht,.026,[.277*g,1.151,b-.217],[.277*g,1.171,b+.221],8),n.bar(ht,.022,[.277*g,1.171,b+.221],[g*.144,.942,1.791],8)}let S=Iu(512,214,(g,y,M)=>{g.fillStyle="#191c1c",g.fillRect(0,0,y,M),g.fillStyle="#f7f1dc",g.font="italic 1000 195px sans-serif",g.textAlign="center",g.fillText("T"+fm[i],y/2,178,459);let A=g.createLinearGradient(0,37,0,M);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),g.fillStyle=A,g.fillRect(0,0,y,M),g.fillStyle="#dfab6c80";let T=191;for(let _=0;_<1985;_++)T=T*16807%2147483647,g.fillRect(T%y,M-(T%186)**2/187,1+_%4,2);for(let _ of[17,y-17])for(let w of[17,M-17])g.fillStyle="#b8b1a7",g.beginPath(),g.arc(_,w,8,0,2*Ut),g.fill()});t.box(At,0,.853,1.787,.495,.223,.085),lm(e,S,0,.857,1.834,.472,.197),t.box(an,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let g of[-1,1]){let y=[g*(c+.016),l+.049,u-.074],M=[g*(c+.016),l+.049,f+.074],A=[g*(c+.045),l+.011,u-.068],T=[g*(c+.045),l+.011,f+.068];Lt(r,o,y,M,T,A),n.bar(ht,.01,A,T,7);for(let _=0;_<4;_++){let w=u+_*(f-u)/3;n.bar(ln,.01,[g*(c-.014),l+.049,w],[g*(c-.014),l+.055,w],6)}}for(let g of[-1,1])t.box(Ln,g*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,g*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),Lt(r,At,[g*.41,l+.053,.453],[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[g*.385,l+.054,-.341]),Lt(r,ht,[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(an,g*.49,l-.141,.71,.262,.153,.044);t.box(an,0,l+.064,.161,.58,.083,.744),t.box(an,0,l+.084,.557,.536,.098,.078);for(let g=0;g<4;g++)n.box(ht,0,l+.061+g*.023,.598,.506,.011,.023,.412);t.box(At,0,l+.104,-.285,.492,.07,.157);for(let g of[-1,1]){n.bar(ht,.043,[g*.122,l+.124,.038],[g*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(ln,.048,[g*.122,l+.124,y],[g*.122,l+.124,y+.031],8);t.bar(an,.033,[g*.122,l+.124,-.635],[g*.122,l+.124,-.641],8)}t.box(an,0,l-.042,u-.114,1.083,.123,.127),n.bar(ht,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let g=0;g<6;g++){let y=(g-2.5)*.176;n.box(ht,y,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,u-.188,.14,.071,.012);for(let M=-1;M<=1;M++)s.box(i===0?16770197:ps,y+M*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(an,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let M=0;M<4;M++){let A=(M-1.5)*.268;t.bar(an,.131,[A,l+.149,u+.048],[A,l+.149,u-.128],16),n.bar(ps,.129,[A,l+.149,u-.129],[A,l+.149,u-.148],16),s.bar(16772036,.108,[A,l+.149,u-.148],[A,l+.149,u-.157],16)}let g=rn(),y=15199730;for(let M of[-1,1]){Lt(g,y,[M*.477,1.165,1.761],[M*.882,1.075,1.718],[M*.965,1.22,1.667],[M*.752,1.34,1.601],[M*.481,1.315,1.63]),Lt(g,12306386,[M*.965,1.22,1.667],[M*.988,1.258,1.095],[M*.811,1.38,.796],[M*.693,1.43,1.01],[M*.752,1.34,1.601]),Lt(g,y,[M*.965,1.22,1.667],[M*.988,1.258,1.095],[M*.823,1.147,.826],[M*.9,1.081,1.533],[M*.882,1.075,1.718]),Lt(g,ln,[M*.477,1.165,1.761],[M*.882,1.075,1.718],[M*.763,1.022,1.65],[M*.524,1.047,1.691]),t.box(an,M*.699,1.216,1.748,.353,.115,.053,0,0,-M*.103),s.box(12000013,M*.699,1.216,1.778,.32,.062,.025,0,0,-M*.103);for(let A=-3;A<=3;A++){let T=.699+.043*A;s.box(16738120,M*T,1.216-.0044*A,1.795,.033,.037,.011,0,0,-M*.103)}for(let A of[1.078,1.337,1.587])n.bar(ht,.012,[M*.937,1.196,A],[M*.991,1.196,A],6);g.bar(y,.035,[M*.476,1.16,1.787],[M*.33,.641,1.798],10),g.bar(y,.037,[M*.332,.628,1.811],[M*.493,.717,1.794],10),g.bar(y,.033,[M*.49,.714,1.793],[M*.78,1.112,1.717],10),g.bar(y,.028,[M*.684,l-.083,.71],[M*.541,1.297,1.561],10),g.bar(y,.034,[M*.692,l+.024,u],[M*.66,l+.036,f+.11],10),t.box(16757248,M*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])g.bar(y,.021,[M*.809,.561,A*.698],[M*.798,1.071,A*.718],8)}g.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),g.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),g.box(y,0,l+.018,.649,1.379,.061,.161),ro(e,g,Yl)}if(i===4){for(let g of[-1,1])n.bar(ht,.026,[g*.554,1.212,1.131],[g*.643,1.899,1.533],8),n.bar(ht,.021,[g*.552,1.302,1.582],[g*.643,1.887,1.533],7),t.box(Ln,g*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,g*.974,1.944,1.571,.031,.029,.298,-.176);t.box(Ln,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return ro(e,t,zd),ro(e,n,hm),ro(e,r,i===2?Yl:dm),ro(e,s,Ru),Ld.set(i,e),e.clone()}var Fd=new Map;function cb(i,e){let t=i+(e?16777216:0);if(Fd.has(t))return Fd.get(t);let n=rn(),r=rn(),s=rn(),o=rn(),a=rn(),l=[],c=e?144:72,u=9;for(let d=0;d<=c;d++){let v=d/c,x=v+.036*cn(v*Ut)-.012*cn(2*Ut*v),p=v*u*2*Ut;l.push(new ms(.069*zn(p),.117+.737*x,.069*cn(p)))}let f=new ot(i).multiplyScalar(1.47);n.put(new cs(new bi(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let d of[.075,.846])n.bar(2631722,.088,[0,d,0],[0,d+.047,0],10),n.bar(16768170,.089,[0,d+.015,0],[0,d+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let d of[.059,.274,.321])a.bar(3882049,.055,[0,d,0],[0,d+.019,0],10);a.bar(ln,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let m=(d,v,x,p)=>a.bar(p,x,[.12,d,0],[.12,d+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),m(.038,.293,.038,f),m(.072,.036,.041,Ln),m(.131,.124,.0395,15984335),m(.173,.019,.041,ln),m(.292,.034,.042,Ln),m(.331,.014,.031,ln),m(.345,.021,.015,i),a.bar(ln,.014,[0,.033,0],[.12,.033,0],8);for(let d of[-1,1])r.bar(8618627,.036,[0,0,d*.184],[0,1,0],7),r.bar(ln,.039,[0,0,d*.184],[0,.135,d*.159],7),s.bar(10197134,.027,[0,0,d*.156],[0,1,0],7),s.bar(f,.034,[0,.72,d*.044],[0,.91,d*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let d=0;d<5;d++)r.bar(2630954,.069,[0,.515+d*.061,0],[0,.569+d*.061,0],8,.045);r.bar(ln,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(ht,.042,[0,.84,-.128],[0,.84,.128],8);for(let d of[-1,1])r.bar(ln,.026,[0,.84,.115*d],[0,.975,.012*d],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(ln,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(ht,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let d of[-1,1])o.box(f,.036*d,.59,0,.004,.46,.036);for(let d of[-1,1])o.box(8815225,0,.502,.052*d,.093,.876,.014);for(let d of[.045,.944])o.bar(ht,.064,[-.056,d,0],[.056,d,0],8);let h=[r.finish(Mr),s.finish(Mr),n.finish(Bd),a.finish(Bd),o.finish(hm)];for(let d of h)d.castShadow=!0;return Fd.set(t,h),h}function fb(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new pr(.282,.282,2.52,16).rotateX(Ut/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new _t(f,1)),u}),o=Sa(s);for(let c of s)c.dispose();let a=new wt({transparent:!0,side:Qi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new lt(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function ub(){let e=new Float32Array(57),t=new Float32Array(19),n=new yt;n.setAttribute("position",new _t(e,3).setUsage(Dt)),n.setAttribute("phase",new _t(t,1).setUsage(Dt));let r=new wt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Nr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Oe((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let m=t[f]=(o*1.12+f/19)%1,h=.39+cn(12.39*f)*(.021+m*.35);e[f*3]=h+cn(o*3)*m*.25,e[f*3+1]=1.08+m*(1.67+.48*cn(f*35.81)),e[f*3+2]=1.85+m*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var Vd=new St({vertexColors:!0,metalness:.4,roughness:.136,side:Ct});Vd.onBeforeCompile=i=>Ea(i,".65");var hb=[mm,nm,im,M1],Nd=new Map;function db(i,e){if(!i)return mm(e);let t=i*5+e;if(!Nd.has(t)){let n=hb[i](e,{kit:rn,metal:Mr,paint:zd,lacquer:dm,nickel:Yl,rubber:Od,bulb:Ru,glass:Vd,tire:kd});Nd.set(t,n)}return Nd.get(t).clone()}function gm(i,e=!1,t=null,n=0,r=!1){let s=vo.includes(t)?t:vo[lc[n][i]];rb(e);let o=new Rt,a=db(n,i),l=[],c=[],u=.448,f=i===2?15857147:Cs[i].color,m=n===3?Ll(i):i===1||i===3?1.37:1.327;o.add(a);let h=G1(a,n,i,rn,Vd,Ru);for(let _ of[-1,1]){for(let I of[-m,m]){let F=kd(f,e,n,i),L=cb(s,e),[z,O,Q,B,G]=L.slice(0,I<0?4:5).map(Z=>Z.clone());B.scale.x=_,F.position.set(_*.93,u,I),F.rotation.y=_<0?Ut:0,F.name=(I<0?"front":"rear")+(_<0?"-left":"-right"),Q.name=F.name+"-spring",l.push({w:F,d:_,z:I,lower:z,upper:O,spring:Q,sleeve:B,blade:G}),o.add(F,z,O,Q,B),G&&o.add(G)}let w=rn();w.box(6579558,0,0,0,.082,.137,1.199),w.box(11247245,.046*_,-.066,0,.048,.033,1.187);for(let I of[-1,1])for(let F of[.16,.35,.547])w.bar(ln,.012,[.053*_,.048,I*F],[.071*_,.048,I*F],6);for(let I=-1;I<=1;I++)w.box(ht,.035*_,0,I*.508,.054,.139,.086);w.box(n?s:f,.051*_,0,0,.027,.037,.85);let E=w.finish(sb),R=rn();E.castShadow=!0;for(let I of[-1,1])R.bar(Xl,.027,[0,0,.38*I],[_,0,.38*I]);let C=R.finish(Mr);E.position.set(_*.791,.633,0),C.position.set(_*.544,.635,0),C.scale.x=.25,c.push({head:E,shaft:C,d:_}),a.add(E,C)}let d=r?{update(){},dispose(){}}:j1(o,a,n,rn,zd,i),v=fb(e,n);n===3&&i===2&&(v.position.y=.714*(.927-1)),a.add(v),v.visible=!1;let x=ub();o.add(x.points);let p=i===1||i===3?1.697:i===2?1.894:1.783,b=rn();for(let _ of[-1,1])b.bar(16777215,.014,[_*.719,.629,1.59],[_*.719,1.202,1.55]),b.bar(16777215,.018,[_*.738,1.245,.709],[_*.671,p-.038,.605]),b.box(16777215,.859*_,.62,0,.011,.025,1.002);b.box(16777215,0,p-.028,.728,1.305,.033,.016);let S=b.finish(new Vt({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:di}));n===2&&S.scale.set(1.1,.88,1.12),S.visible=!1,a.add(S);let g=om(a,l,u),y=0,M=!1,A=1.8,T=0;return{group:o,tires:l,dispose(){for(let{head:_,shaft:w}of c)_.geometry.dispose(),w.geometry.dispose();d.dispose();for(let _ of[v,x.points,S])_.geometry.dispose(),_.material.dispose();o.clear()},update(_,w,E){o.position.set(_.x,_.y,-_.s),o.rotation.set(_.pitch,-_.yaw,_.roll,"YXZ"),y+=w,_.shield>1&&!_.out&&(M=!0),(!_.shield||_.out)&&(M=!1),_.ram>T+.01&&(A=_.fury?.72:1.8),T=_.ram,S.visible=!!(M||_.fury||_.hit>.28)&&!_.out,S.visible&&(S.material.color.setHex(_.hit>.28?16751927:_.fury&&(!M||cn(y*5)>0)?16724e3:2018047),S.material.opacity=.76+.21*cn(y*9.5)),h(_.hp,y,_.v),x.update(_,w),g(_,w);for(let{head:R,shaft:C,d:I}of c){let F=_.dir===I&&_.ram>A-.46?2.6*cn((A-_.ram)*6.82):0;R.position.x=I*(.791+F),C.scale.x=.251+F}if(v.visible=!!_.boost&&!_.out,v.visible){let R=v.material.uniforms;R.time.value=y,R.thrust.value=.86+.26*Oe(_.v/78,0,1)+(_.nitro>0?.12:0)}d.update(_,w,E)}}}var{sin:gs,cos:so,PI:Gd,max:JS,min:pb}=Math,Pu=2*Gd;function mb(i){let e=rn(),t=2499110,n=16747275,r=9865850;e.put(new Cn(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new Kt(.198,.023,6,16),n,0,a*.155,0,Gd/2);for(let l=0;l<10;l++){let c=l*Pu/10;e.box(l%2?n:13127692,.235*gs(c),.069*a,.235*so(c),.126,.113,.039,0,c,0)}}e.put(new Kt(.248,.012,6,16),16771968,0,0,0,Gd/2);let s=new St({vertexColors:!0,roughness:.36,metalness:.32}),o=new En(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Dt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function gb(i){let e=new Rn().copy(new Xt(2,2)),t=2600,n=m=>{let h=new nn(new Float32Array(t*4),4);return h.setUsage(Dt),e.setAttribute(m,h),h},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new wt({transparent:!0,depthWrite:!1,side:Ct,vertexShader:`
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
   }`}),l=new lt(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(m,h,d,v,x,p,b,S,g){c>=t||S<.01||(r.setXYZW(c,m,h,d,b),s.setXYZW(c,v,x,p,S),o.setXYZW(c++,g.r,g.g,g.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let m of[r,s,o])m.clearUpdateRanges(),m.addUpdateRange(0,c*4),m.needsUpdate=!0;c=0}return{segment:u,flush:f}}function xm(i){let e=mb(i),t=new Wt,{segment:n,flush:r}=gb(i),s=new ot(16738568),o=new ot(16760103),a=new ot(8659455),l=new ot(11953663);function c(d,v){let x=d.tx-d.ox,p=d.ty-d.oy,b=d.ts-d.os,S=d.ox+v*x,g=d.oy+v*p+20*v*(1-v),y=-d.os-v*b;t.position.set(S,g,y),t.rotation.set(13*v,7*v+d.i,9*v),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let M=S,A=g,T=y;for(let w=1;w<=15;w++){let E=v-w*.009;if(E<0)break;let R=d.ox+E*x,C=d.oy+E*p+20*E*(1-E),I=-d.os-E*b;if(n(M,A,T,R,C,I,.25-.009*w,1-w/16,w<5?o:s),w%2===0){let F=E*54+d.i;n(R,C,I,R+gs(F)*.2,C+.22*so(F),I+.27,.048,1-w/16,o)}M=R,A=C,T=I}let _=1.24+2*(1-v);for(let w=0;w<=36;w++){let E=Pu*(w/36+v*.19),R=d.tx+_*gs(E),C=-d.ts+_*so(E),I=De(R,-C)+.13;w%9>0&&n(M,A,T,R,I,C,.12,.66+.24*gs(v*35),s),M=R,A=I,T=C}}function u(d,v){let x=25*(1-(1-v)**2),p=1-v*v,b,S,g;for(let y=0;y<=88;y++){let M=Pu*y/88,A=d.ox+x*gs(M),T=-d.os+x*so(M),_=De(A,-T)+.43+.21*so(23*M+v*39)+.12*gs(33*M-v*27);y&&(n(b,S,g,A,_,T,.44,p,a),n(b,S+.18,g,A,_+.18,T,1.79,p*.21,l)),b=A,S=_,g=T}}function f(d,v,x){let p=Math.floor(v*21)+d.i*107;for(let b=0;b<3;b++){let S,g,y;for(let M=0;M<=10;M++){let A=p*19+M*9+b*8,T=1.37+.21*so(A*5.54),_=M/10*2.74+b*Pu/3+p,w=d.x+gs(_)*T,E=-d.s+so(_)*T*1.46,R=d.y+1.27+.69*gs(A*4.31);M&&n(S,g,y,w,R,E,.116,x,b===2?l:a),S=w,g=R,y=E}}}function m(){e.visible=!1,e.count=0,r()}function h(d,v,x){e.count=0;for(let p of d.list){if(p.jam>0&&!p.out&&!p.reboot&&f(p,d.t,pb(1,p.jam*4)),!p.used)continue;let b=d.t-p.useT;b>=0&&b<.8&&(p.used===1&&e.count<10&&c(p,Oe(b/.8,0,1)),p.used===2&&b<.6&&u(p,b/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return m(),{update:h,reset:m}}var{sin:Jl,cos:Hd,max:vm,min:xb,exp:vb}=Math;function yb(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+vm(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*Jl(c),.55*Hd(c)-.36+l,a+(o===12?Jl(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*Jl(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new yt;return r.setAttribute("position",new ut(e,3)),r.setAttribute("color",new ut(t,3)),r.computeVertexNormals(),r}function ym(i){let e=new St({vertexColors:!0,side:Ct,metalness:.65,roughness:.38}),t=[1,2,10,14].map((m,h)=>{let d=new En(yb(h),e,m*6);d.instanceMatrix.setUsage(Dt),d.frustumCulled=!1,d.visible=!1,d.castShadow=h<2,i.add(d);let v=Array.from({length:d.count},()=>({life:0,axis:new X,quat:new mn,color:new ot}));return{mesh:d,pool:v,count:m,kind:h}}),n=new mn,r=new X(0,1,0),s=new X,o=new X,a=new Wt,l=0;function c(){l=0;for(let{mesh:m,pool:h}of t){m.visible=!1,m.count=0;for(let d of h)d.life=0}}function u(m,h,d,v,x,p,b){let S=b|0,g=0,y=()=>((S=Math.imul(S,1664525)+1013904223|0)>>>0)/4294967296,M=l++%6,A=y()*6.28;for(let{kind:T,count:_,pool:w}of t)for(let E=0;E<_;E++){let R=w[M*_+E],C=T<2,I=A+g++*2.4+y()*.35,F=(C?7+4*y():6+17*y())*x;R.x=m+Hd(I)*.82*x,R.z=d+Jl(I)*.82*x,R.y=h+y()*.57,R.dx=F*Hd(I),R.dz=F*Jl(I)-v*(C?.58:.2+.57*y()),R.dy=(C?7.5+y()*5:1.6+y()*17)*x,R.span=x*(T===0?1:T===1?.79+.38*y():T===2?.24+.28*y():.072+.17*y()),R.drag=C?.49:.87+y()*.68,R.spin=C?6+y()*6:10+24*y(),R.quat.setFromAxisAngle(r,I),R.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),R.age=0,R.life=(C?5:3)+y()*1.2,R.rest=!1,R.color.setHex(T===0?6511958:g%3===0?p:[3552313,6445651,10065554,2498332][E%4])}}function f(m){for(let{kind:h,mesh:d,pool:v}of t){let x=0;for(let p of v){if(!p.life||(p.age+=m)>=p.life)continue;if(!p.rest&&m>0){let S=vb(-p.drag*m),g=(1-S)/p.drag;p.x+=p.dx*g,p.z+=p.dz*g,p.y+=p.dy*g-4.905*m*m,p.dx*=S,p.dz*=S,p.dy=p.dy*S-9.81*m,p.quat.premultiply(n.setFromAxisAngle(p.axis,p.spin*m));let y=De(p.x,-p.z);if(p.y<y+.61*p.span){s.set(De(p.x-.5,-p.z)-De(p.x+.5,-p.z),1,De(p.x,-p.z+.5)-De(p.x,-p.z-.5)).normalize(),o.copy(r).applyQuaternion(p.quat);let M=s.dot(o),A=h===1?.205:h===0?.049:.069,T=y+p.span*(A+.38*Math.sqrt(vm(0,1-M*M)));if(p.y<=T){p.y=T;let _=p.dx*s.x+p.dy*s.y+p.dz*s.z;_<0&&(p.dx=(p.dx-1.39*_*s.x)*.56,p.dz=(p.dz-1.39*_*s.z)*.56,p.dy=(p.dy-1.39*_*s.y)*.65,p.spin*=-.52,_>-1.55&&(M<0&&o.negate(),p.quat.premultiply(n.setFromUnitVectors(o,s)),p.y=y+p.span*A,p.rest=!0))}}}let b=p.span*xb(1,3*(p.life-p.age));a.position.set(p.x,p.y,p.z),a.scale.setScalar(b),a.quaternion.copy(p.quat),a.updateMatrix(),d.setMatrixAt(x,a.matrix),d.setColorAt(x++,p.color)}d.count=x,d.visible=x>0,x&&(d.instanceMatrix.needsUpdate=d.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:Xr,cos:qr,exp:Wd,min:xs,max:$l,PI:Xd}=Math;function _b(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,m=u|0,h=f|0,d=(m+1)%o,v=(h+1)%o;u-=m,f-=h,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*h+m]+u*l[o*h+d])+f*((1-u)*l[o*v+m]+u*l[o*v+d]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=xs(255,e[o]*255),t[4*o+1]=xs(255,$l(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=xs(255,$l(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=xs(255,$l(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new hn(t,512,512);return s.wrapS=s.wrapT=un,s.generateMipmaps=!0,s.magFilter=kt,s.minFilter=dn,s.needsUpdate=!0,s}function bb(i){let t=new Rn().copy(new Xt(2,2)),n=new nn(new Float32Array(640*4),4).setUsage(Dt),r=new nn(new Float32Array(640*4),4).setUsage(Dt);t.setAttribute("place",n),t.setAttribute("state",r);let s=new wt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new lt(t,s),position:n,data:r,capacity:640}}function Mb(){let e=new Rn().copy(new Xt(1,1)),t=new nn(new Float32Array(1500*4),4).setUsage(Dt),n=new nn(new Float32Array(1500*4),4).setUsage(Dt);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new wt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:di,vertexShader:`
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
   }`});return{mesh:new lt(e,s),capacity:1500,start:t,velocity:n,clock:r}}function _m(i){let e=_b(),t=bb(e),n=Mb(),r=t.mesh,s=n.mesh,o=ym(i),a=new En(new Xt(1,1).rotateX(-Xd/2),new wt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let _ of l)_.frustumCulled=!1,i.add(_);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=_=>Array.from({length:_},()=>({life:0})),u=c(t.capacity),f=c(16),m=[],h=new ot,d=new Pt,v=0,x=0,p=0,b=0,S=0,g=!1,y=0;function M(){o.reset(),v=x=p=b=S=y=0,g=!1;for(let _ of[u,f])for(let w of _)w.life=0;for(let _ of l)_.visible=!1}M();function A(_,w,E,R=0,C="wreck",I=1,F=6645609){let L=-E,z=C==="wreck",O=z||C==="drum",Q=C==="sand",B=C==="crash",G=z?1:O?.66:B?.51:.21,Z=I*93211+_*91+E*357|0,Y=()=>((Z=Math.imul(Z,1664525)+1013904223|0)>>>0)/4294967296,ne=xs(72,$l(0,R));function J(W,k,se,fe,ge,Ee,pe,D,ce,de=0,Ce=0){let Me=u[ce===4?480+S++%160:x++%480];Me.x=W,Me.y=k,Me.z=se,Me.dx=fe,Me.dy=ge,Me.dz=Ee,Me.r=pe,Me.life=D,Me.jet=Ce,Me.heat=ce,Me.t=v+de,Me.seed=Y()}if(C==="smoke"){for(let W=0;W<16;W++){let k=W*2.4,se=W<5?.32:1.53,fe=W<8?0:(W-7)*.155;J(_+qr(k)*se,w+Y()*1.52,L+Xr(k)*se,qr(k)*5.3,.26+Y()*.44,Xr(k)*4,2.25+Y()*.83,4-fe,4,fe)}return}if(O){let W=De(_,E),k=f[b++%f.length];k.x=_,k.y=W+.047,k.z=L,k.t=v,k.life=10,k.size=G*13,k.dx=De(_+.5,E)-De(_-.5,E),k.dz=De(_,E-.5)-De(_,E+.5),o.burst(_,w,L,ne,G,F,I);for(let se=0;se<17;se++){let fe=se*2*Xd/17,ge=G*(18+Y()*13);J(_,W+.3,L,qr(fe)*ge,Y()*1.69,Xr(fe)*ge,1.62+Y()*1.59,1.24+Y()*.74,-1)}for(let se=0;se<19;se++){let fe=se*2.4,ge=se>6,Ee=G*(ge?.68:.28),pe=2.2+Y()*5,D=(ge?6:2)+Y()*4;J(_+qr(fe)*Ee,w+Y()*.37,L+Xr(fe)*Ee,qr(fe)*D*G,pe,Xr(fe)*D*G-ne*.26,G*(1.83+1.36*Y()),3.2+Y()*1.84,(ge?.99:1.51)+Y()*.54-.084*pe,Y()*.131)}for(let se=0;se<(z?9:5);se++){let fe=se*2.4,ge=G*(13+Y()*16),Ee=7+Y()*15;for(let pe=0;pe<9;pe++){let D=.5+pe*.069,ce=ge*D;J(_,w,L,qr(fe)*ce,Ee*D,Xr(fe)*ce-ne*.32,G*(1.12-.085*pe+Y()*.19),.81+Y()*.96,.18+Y()*.63,.018+Y()*.016,1)}}for(let se=0;se<13;se++){let fe=se*2.4;J(_+qr(fe)*G,W+.27,L+Xr(fe)*G,qr(fe)*3,1.97+Y()*2,Xr(fe)*3-1,G*(.87+.77*Y()),2.2,.88+.49*Y(),.125*se)}J(_,w,L,0,1,-ne*.28,8.9*G,.36,3)}else{for(let W=0;W<(B?4:2);W++)J(_,w,L,(Y()-.5)*6,1+Y()*2,(Y()-.5)*6-ne*.28,G*(1.9+Y()),.38+Y()*.34,Q?-.1:B?.43:.19);Q||J(_,w,L,0,0,-ne*.54,B?1.6:.77,.104,3)}for(let W=0;W<(O?176:B?40:Q?0:10);W++){let k=Y()*2*Xd,se=(O?9:3)+Y()*(O?29:13),fe=p++%n.capacity;n.start.setXYZW(fe,_,w,L,v);let ge=O&&W%4===0;n.velocity.setXYZW(fe,qr(k)*se*(ge?.31:1),(Y()-.13)*(ge?10:O?24:10),(Xr(k)*se-ne*.44)*(ge?.31:1),ge?1.5+Y()*1.4:(O?.37:.14)+Y()*(O?.93:.27)),g=!0,y=$l(y,v+(O?2.91:.42))}}function T(_,w){v+=_,n.clock.value=v;let E=w.position;m.length=0;for(let C of u){let I=v-C.t;if(!C.life||I<0||I>=C.life)continue;let F=(1-Wd(-3.6*I))*.278;C.px=C.x+C.dx*F+I*I*(C.heat===4?.047:.42),C.pz=C.z+C.dz*F,C.py=C.y+C.dy*(C.heat<0||C.jet?F:I*.71+.29*F),C.jet&&(C.py+=.51*I-.24*I*I),C.distance=(E.x-C.px)**2+(E.y-C.py)**2+(E.z-C.pz)**2,m.push(C)}m.sort((C,I)=>I.distance-C.distance);let R=0;for(let C of m){let I=v-C.t,F=I/C.life,L=C.heat===3,z=C.r*(L?.82+F:.21+.66*(1-Wd(-12*I))+.54*F),O=L?(1-F)**2:C.heat===4?.86*(1-F**6):.96*(1-F*F)*(C.heat<0?.79:1),Q=C.heat>=3||C.heat<0?C.heat:C.heat*(1-xs(1,I*(C.jet?1.71:.827)))**1.15;t.position.setXYZW(R,C.px,C.py,C.pz,z),t.data.setXYZW(R++,Q,I,C.seed,O)}r.geometry.instanceCount=R,r.visible=R>0,R&&(t.position.needsUpdate=t.data.needsUpdate=!0),g&&(s.geometry.instanceCount=xs(n.capacity,p),n.velocity.needsUpdate=n.start.needsUpdate=!0,g=!1),s.visible=v<y,R=0,o.update(_);for(let C of f){let I=v-C.t;if(!C.life||I>=C.life)continue;let F=C.size;d.set(F,0,0,C.x,F*C.dx,1,F*C.dz,C.y,0,0,F,C.z,0,0,0,1),a.setMatrixAt(R,d),a.setColorAt(R++,h.setRGB(Wd(-I*3.4),xs(1,C.life-I),0))}a.count=R,a.visible=R>0,R&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:M,burst:A,update:T}}var jn=X,jl=1/120,Ca=2567477,Gi=1053206,Ra=1841945,Du=12039341,oo=5264481,wr=16737552,qd=16772038,wb=332580,wm=[];function Jd(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new ot(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new _t(a,3)),wm.push(s)}function Sn(i,e,t,n,r,s,o){Jd(new Cn(1,12,8).scale(r,s,o),i,e,t,n)}function Sr(i,e,t,n,r,s,o,a=0){Jd(new _n(r,s,o).rotateZ(a),i,e,t,n)}function Un(i,e,t,n,r,s=1,o=1){Jd(new pr(t,n,r,12).scale(s,1,o),i,0,e,0)}function Ia(){return Sa(wm.splice(0))}function Sb(){Un(Ca,.05,.221,.162,.48,1,.755),Sn(Ca,0,.211,0,.223,.139,.158),Sn(Gi,0,-.185,0,.192,.146,.139),Un(Ra,-.11,.187,.194,.088,1,.78),Un(oo,.276,.186,.219,.083,1,.75),Un(Gi,.343,.116,.154,.105,1,.94),Sr(Ra,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Sr(oo,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])Sn(wr,.202*o,.256,.006,.114,.101,.127),Sn(Gi,.208*o,.231,.012,.114,.085,.128),Sr(wr,o*.105,.1,-.147,.056,.41,.031,-o*.257),Sr(wr,o*.102,.117,.151,.053,.396,.036,-o*.275),Sr(Du,o*.106,.067,-.17,.072,.055,.014),Sr(Du,o*.145,.26,.168,.044,.038,.011),Sr(Gi,o*.169,-.131,0,.065,.12,.158);Sr(Du,0,-.107,-.145,.083,.075,.025);let i=Ia();Sn(qd,0,.005,0,.156,.173,.17),Sn(Gi,0,-.112,0,.131,.056,.148),Sn(wr,0,-.081,-.046,.156,.07,.167),Sn(wb,0,.012,-.066,.164,.088,.147),Sn(4093333,0,.048,-.109,.138,.018,.101),Sn(Gi,0,.064,-.056,.171,.028,.163),Sr(Gi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])Sn(Gi,o*.151,.008,-.035,.025,.044,.041),Sn(Du,o*.164,.008,-.035,.018,.025,.023),Sn(wr,o*.069,.011,.071,.043,.16,.094);let e=Ia();Un(Ca,0,.093,.074,.304),Un(wr,.082,.099,.096,.095),Un(qd,.02,.089,.087,.021),Sn(Ra,0,-.15,0,.087,.086,.085);let t=Ia();Un(Ca,0,.081,.058,.294),Un(oo,.038,.086,.076,.149),Un(wr,-.063,.076,.073,.038),Un(Gi,-.105,.069,.071,.05),Sn(Gi,0,-.196,0,.071,.096,.067),Sn(wr,0,-.178,.036,.063,.066,.036),Sn(Gi,0,-.197,-.053,.05,.049,.039);let n=Ia();Un(Ca,0,.119,.092,.43,1,1.055),Un(oo,.038,.12,.109,.143),Un(wr,-.063,.108,.105,.031),Sn(Ra,0,-.206,0,.1,.108,.106),Sn(oo,0,-.203,-.067,.096,.107,.065);let r=Ia();Un(Ca,0,.093,.065,.42),Un(Ra,-.061,.096,.071,.302),Un(qd,.081,.101,.099,.029),Un(wr,.042,.099,.098,.035);for(let o of[-.02,-.092])Un(oo,o,.092,.088,.023);Sn(Ra,0,-.215,-.053,.087,.082,.155),Sr(Gi,0,-.265,-.053,.157,.046,.284),Sn(oo,0,-.211,-.152,.082,.054,.069);let s=Ia();return[i,e,t,n,r,s,t,n,r,s]}var Zr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],Sm=[];function Ei(i,e,t,n=t){Sm.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)Ei(i,e,new jn(...Zr[i]).distanceTo(new jn(...Zr[e])));for(let i=0;i<2;i++){Ei(i,4,.312,.325),Ei(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new jn(s,o,a).setLength(l).add(new jn(...Zr[r]));Ei(r,Zr.length,l),Zr.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),Ei(i,t+1,.235,.586),Ei(i+2,t+3,.33,.849),Ei(1-i,t,.398,.751),Ei(i,t+2,.537,.918),Ei(3-i,t+2,.36,.687),Ei(4,t+1,.219,2),Ei(4,t,.218,2)}Ei(7,11,.211,1.19);Ei(8,12,.196,1.91);var Tb=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Lu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],Xn=new jn,Pa=new jn,Da=new jn;function Ab(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];Xn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(Xn),r.y-=18.8*jl*jl}for(let n=0;n<6;n++){for(let[r,s,o,a]of Sm){let l=e[r],c=e[s],u=Xn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Oe(u,o,a)/u-1)/(Lu[r]+Lu[s]);l.addScaledVector(Xn,f*Lu[r]),c.addScaledVector(Xn,-f*Lu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=De(o,a),c=l+Tb[r]-s.y;if(c<=0)continue;Da.set(l-De(o+.08,a),.08,l-De(o,a-.08)).normalize(),Xn.subVectors(s,t[r]);let u=Math.min(0,Xn.dot(Da));s.addScaledVector(Da,Math.min(c,.24)*Da.y),Xn.addScaledVector(Da,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(Xn).addScaledVector(Da,u*.24)}}}var Kl=new jn,Yr=new jn,Uu=new jn,Yd=new jn,Zd=new jn,bm=new Pt;function Mm(i){let{p:e,group:t}=i,n=t.children;Yd.lerpVectors(e[0],e[1],.5),Zd.lerpVectors(e[2],e[3],.5),Kl.subVectors(e[1],e[0]).normalize(),Yr.subVectors(Yd,Zd).normalize(),Uu.crossVectors(Kl,Yr).normalize(),Kl.crossVectors(Yr,Uu).normalize(),n[0].position.lerpVectors(Yd,Zd,.542),n[0].quaternion.setFromRotationMatrix(bm.makeBasis(Kl,Yr,Uu)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Yr.subVectors(e[o],e[a]).normalize(),Pa.crossVectors(Yr,Uu),Pa.lengthSq()<.01&&Pa.crossVectors(Yr,Kl),Pa.normalize(),Xn.crossVectors(Pa,Yr),n[s].quaternion.setFromRotationMatrix(bm.makeBasis(Pa,Yr,Xn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function Tm(i){let e,t=[];function n(){e??=Sb();let a=new Rt;a.name="Rally driver";let l=new St({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new lt(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:Zr.map(()=>new jn),old:Zr.map(()=>new jn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,m,h){let d=t.find(b=>!b.group.visible);d||(t.length<10?(d=n(),t.push(d)):d=t.reduce((b,S)=>b.age>S.age?b:S)),d.age=d.acc=0,d.group.visible=!0,d.material.opacity=1,d.material.color.setHex(h??16777215).lerp(new ot(16777215),.81);let v=m&1?1:-1,x=new jn((m&4?-1:1)*(5.8+m%11*.127),v*2.9,-v*4.71),p=new jn(v*9.4+Oe(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<Zr.length;b++){let S=d.p[b].fromArray(Zr[b]);Xn.crossVectors(x,S).add(p),(b===6||b===10)&&(Xn.y+=3,Xn.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(Xn.y-=1.33,Xn.z+=b===8?-2:2),S.x+=a+v*.426,S.y+=l+1.65,S.z-=c,d.old[b].copy(S).addScaledVector(Xn,-jl)}Mm(d)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Oe((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=jl;)Ab(l),l.acc-=jl;Mm(l)}}}return{launch:s,update:o,reset:r}}function Am(i){let e=_m(i),t=Tm(i),n=xm(i),r=new Gs(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new mn,u=new X;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function m(p,b,S,g,y){let M=y/(1+.05*g);M>r.intensity&&(r.position.set(p,b,-S),r.intensity=M),l=Math.max(l,Math.min(1,M/310)/(1+g*.06))}function h(p,b,S,g){for(s=p,r.intensity*=Math.exp(-g*6),l*=Math.exp(-g*6.5);a<p.spent.length;a++){let y=qn[p.spent[a]],M=Math.hypot(y.x-b.x,y.s-b.s);if(M>112)continue;let A=De(y.x,y.s)+.74;e.burst(y.x,A,y.s,0,"drum",y.id+207,14498067),m(y.x,A+1.1,y.s,M,224)}for(let y of p.list){let M=o[y.i]??={round:0,wreck:0,hit:0},A=S[y.i],T=Math.hypot(y.x-b.x,y.s-b.s),_=yp[p.series||0][y.model].color;if(y.det&&(M.det||0)<y.det&&Math.hypot(y.tx-b.x,y.ts-b.s)<115&&(e.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),m(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-b.x,y.ts-b.s),346)),M.det=y.det,y.exploded>(M.exploded||0)){let w=Math.hypot(y.ex-b.x,y.es-b.s);w<120&&(e.burst(y.ex,y.ey,y.es,0,"wreck",y.i*137+y.exploded,16742935),m(y.ex,y.ey+1.4,y.es,w,330))}if(M.exploded=y.exploded,y.fogT>=0&&y.fogT!==M.fog&&T<110&&p.t-y.fogT<4&&e.burst(y.fx,De(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),M.fog=y.fogT,M.round<y.round&&T<100&&Tr(y.model)==="rocket")m(y.rx,y.ry,y.rs,T,39);else if(M.round<y.round&&T<100){let w=y.target>=0?p.list[y.target]:null;if(w){let E=w.x+Math.sin(y.round*14)*.56,R=w.s-1.82;e.burst(E,w.y+1.07+.23*Math.sin(y.round*2),R,w.v,"hit",y.round,_)}else if(y.target===-1){let E=y.x+y.dx,R=y.s+y.beam,C=De(E,R);y.y+1.91+y.dy<C+.25&&e.burst(E,C+.08,R,0,"sand",y.round,_)}T<18&&m(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,T,7)}if(M.wreck<y.wreck&&T<160&&(y.reboot||y.out)){let w=113*y.i+244*y.wreck+Math.round(y.s*3);A.update(y,0,p.t);let E=w&1?1:-1;M.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:E,base:A.group.quaternion.clone()},e.burst(y.x,y.y+1,y.s,y.launchV,"wreck",w,_),t.launch(y.x,y.y,y.s,y.launchV,y.launchX,w,_),m(y.x,y.y+1.85,y.s,T,462)}else y.hit>M.hit+.22&&T<80&&!y.out&&!y.reboot&&y.event!==3&&e.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(p.t*16),_);M.hit=y.hit,M.wreck=y.wreck,M.round=y.round,!y.out&&!y.reboot&&(M.toss=null)}}function d(p,b,S){let g=o[p.i].toss;if(!g||g.age>=3.5)return!1;let y=g.age=Math.min(3.5,g.age+S),M=(1-Math.exp(-y*1.78))*.39,A=g.x+M*(g.vx-9*g.sign),T=g.s+M*g.v,_=De(A,T),w=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,E=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),R=_+Math.max(0,g.y-_)*(1-Oe(y*2,0,1))+w+.92+.27*Math.abs(Math.sin(E));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-g.sign*M*2,g.sign*E,"YXZ")),b.group.quaternion.copy(g.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(A,R,-T).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(A,_+.06,-T),b.shade.material.opacity=.63/(1+w),y>=1.16&&!g.contact&&(g.contact=!0,e.burst(A,_+.42,T,0,"crash",p.i,7957847)),g.cx=A,g.cy=R,g.cs=T,!0}function v(p,b,S){let g=o[p.i]?.toss;if(!g)return!1;let y=g.age,M=Oe(y*1.6,0,1),A=g.cx+g.sign*(6.5+M*8.5),T=g.cs-12.8+M*17+Math.min(y,1.9)*2.6;return b.position.set(A,Math.max(De(A,T)+1.4,g.cy+3.4),-T),S.set(g.cx+g.sign*Math.min(y*5,3.5),g.cy+.94,-g.cs-1.4),!0}function x(p,b){n.update(s,p,b),e.update(p,b),t.update(p)}return{reset:f,step:h,tumble:d,follow:v,update:x,get shake(){return l}}}function Eb(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new Mi(e.map(s=>new qe(...s)),32),n=new wt({uniforms:i,vertexShader:`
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
   }`}),r=new En(t,n,48);return r.castShadow=!0,r}function Cb(i){let e=new Rn().copy(new Xt(1,1)),t=1392;e.setAttribute("source",new nn(new Float32Array(t*4),4)),e.setAttribute("kind",new nn(new Float32Array(t),1));let n=new wt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new lt(e,n);return r.renderOrder=3,r}function Rb(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,m=u+1&c-1,h=f+1&c-1,d=a-u,v=l-f;return d*=d*(3-2*d),v*=v*(3-2*v),(n[f*t+u]*(1-d)+n[f*t+m]*d)*(1-v)+(n[h*t+u]*(1-d)+n[h*t+m]*d)*v}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new hn(r,t,t);return o.wrapS=o.wrapT=un,o.generateMipmaps=!0,o.magFilter=kt,o.minFilter=dn,o.needsUpdate=!0,o}function Ib(i){let e=new wt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new En(new Xt(4,4).rotateX(-Math.PI/2),e,48)}function Em(i){let e={clock:{value:0},noiseMap:{value:Rb()}},t=Eb(e),n=Cb(e),r=Ib(e);for(let c of[t,n,r])c.frustumCulled=!1,i.add(c);let s=[],o,a=-1/0;function l(c,u,f){if(!(o&&u>0))for(let m=0;m<f;m++){let h=c+(m===2?-.82:m===1?.91:0),d=vt(h)+u*(tn(h)+.5+(m===1?.37:m===2?.72:0)),v=De(d,h),x=3.85*Math.sin(d*17.3+h*.8),p=new Pt().makeRotationY(x).setPosition(d,v,-h),b=De(d+.5,h)-De(d-.5,h),S=De(d,h-.5)-De(d,h+.5),g=new Pt().set(1,0,0,d,b,1,S,v+.055,0,0,1,-h,0,0,0,1);s.push({x:d,y:v,s:h,seed:x,drum:p,spill:g})}}return(c,u,f)=>{if(o!==!!c.beach){o=!!c.beach,a=-1/0,s.length=0;for(let x of[6,28,43,57.5,102,125,173])l(x,-1,x===6||x===102?3:2);for(let x of[14.25,32,42,80,124,185])l(x,1,x===14.25?3:2);for(let x=298;x<Vn;x+=Math.round(145+55*Math.sin(x*8)))Math.abs(x-Math.round(x/1e3)*1e3)>25&&l(x,x%2?1:-1,x%3===1?3:2);for(let x=1e3;x<=Vn;x+=1e3)for(let p of[-1,1])l(x-4,p,2);s.sort((x,p)=>x.s-p.s)}if(f>0&&(e.clock.value+=f),Math.abs(u.s-a)<8)return;a=u.s;let m=0,h=0,{source:d,kind:v}=n.geometry.attributes;for(let x of s){let{x:p,y:b,s:S,seed:g,drum:y,spill:M}=x;if(!(S<u.s-46)){if(S>u.s+168)break;t.setMatrixAt(m,y),r.setMatrixAt(m,M),m++;for(let A=-12;A<=16;A++)d.setXYZW(h,p,b+.99,-S,g),v.setX(h++,A)}}t.count=r.count=m,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=h,d.needsUpdate=v.needsUpdate=!0}}var{sin:$r,cos:vs,PI:Wi,abs:Pb,max:mT,min:Cm}=Math,Hi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},Db={4:Hi.nitro,5:Hi.repair,6:Hi.shield,7:Hi.fury,11:Hi.bomb,12:Hi.emp,13:Hi.smoke},Qn=1712163,Lb=2301983,Ub=3222569,Jr=9407875,ao=4999235,Ql=8799273,Fu=16759316;function Nu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new Bn(n);return r.colorSpace=$t,r.anisotropy=4,r}function Fb(){let i=Nu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,Wi*2),e.fill())}});return i.wrapS=i.wrapT=un,new St({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function Nb(i,e){let t=rn(),{box:n,bar:r,put:s}=t;function o(f,m,h,d){n(Qn,f,m,h,d,.22,.046);for(let v=0;v<5;v++)n(Fu,f+d*(v-2)*.188,m,h+.027,d*.091,.236,.013,0,0,-.48)}function a(f,m,h,d,v,x,p=0,b=0){s(new Kt(d,v,6,24),x,f,m,h,p,b)}if(i==="tires"){for(let f=0;f<3;f++){let m=f===2?.07:f===0?-.52:.53,h=f===2?.83:.23,d=f===2?.04:-.11,v=f===2?.57:Wi*.5;a(m,h,d,.374,.156,Lb,v);for(let x=0;x<20;x++){let p=2*Wi*x/20,b=vs(p)*.52,S=$r(p)*.52,g=new mn().setFromEuler(new Nn(v,0,p));s(new _n(.057,.111,.225),Ub,m+b,h+S*vs(v),d+S*$r(v),g)}a(m,h-.102*$r(v),d+.102*vs(v),.295,.019,ao,v)}o(0,.29,.473,1.86);for(let f of[-1,1])n(Ql,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let m=f===0?-.48:.46,h=f===0?-.17:.09,d=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[m,0,h],[m,d,h],24);for(let v of[.04,d*.31,d*.68,d-.02])a(m,v,h,.42,.023,ao,Wi*.5);r(16768925,.422,[m,d*.38,h],[m,d*.61,h],24),r(Qn,.083,[m+.21,d,h],[m+.21,d+.036,h],10),n(Qn,m,.49*d,h+.428,.212,.212,.02,0,0,Wi*.25),n(Fu,m,.49*d,h+.442,.162,.162,.015,0,0,Wi*.25),n(Qn,m,.51*d,h+.455,.042,.11,.012),n(Qn,m,.423*d,h+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?Ql:ao,m+.36*$r(v*.21),d*.21+.024*v,h+.415*vs(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(Ql,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Qn,0,.19,.04,1.78,.23,1.13),n(ao,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(Qn,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let m=0;m<4;m++){let h=m*.25-.39;r(Jr,.074,[.57*f,1.03,h],[.96*f,.69,h],8),r(ao,.077,[.96*f,.69,h],[.92*f,.41,h],8),r(Qn,.053,[.34*f,.78,h],[.34*f,1.18,h],8),r(Ql,.109,[.34*f,1.18,h],[.34*f,1.21,h],8)}for(let m=0;m<6;m++)n(m%2?Jr:Qn,.52*f,.75+m*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,m,h]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,h,[f,m,.51],[f,m,.646],16),a(f,m,.655,h-.021,.018,Jr),r(Jr,h*.32,[f,m,.66],[f,m,.705],8);r(Ql,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(ao,0,2,0,.08,4.28,.083),n(Qn,0,.27,0,.18,.61,.18),n(Fu,0,.55,0,.19,.102,.19),n(Jr,0,4.17,0,1.23,.045,.075);else{let f=Hi[i],m=i==="smoke"||i==="emp"||i==="bomb";if(n(Qn,0,.54,0,1.48,.94,1.11),m){n(3490643,0,.574,0,1.46,.612,1.192);for(let h of[-1,1]){r(Jr,.027,[.352*h,1.09,0],[.352*h,1.24,0]);for(let d=0;d<3;d++)n(f,.66*h,.429+d*.093,.627,.134,.05,.025,0,0,h*.25);for(let d of[.253,.848])n(f,0,d,.614*h,1.068,.039,.026)}r(Qn,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(ao,0,1.06,0,1.55,.124,1.14);for(let h of[-1,1]){n(Qn,0,.55,.586*h,.94,.538,.042),n(Qn,.767*h,.548,0,.09,.56,.68);for(let d of[-1,1])n(Qn,.65*h,.556,.5*d,.242,1.11,.24),n(Jr,.65*h,.873,.607*d,.146,.21,.054),r(Jr,.039,[h*.637,.238,.6*d],[h*.637,.238,.646*d],6);for(let d=-2;d<=2;d++)n(Jr,.627*h,1.15,d*.17,.165,.068,.112);n(Qn,0,.545+.484*h,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new _t(u,2)),l}function Bb(i){let e="#"+(Hi[i]??Fu).toString(16).padStart(6,"0");return Nu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*Wi),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*Wi),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?Wi:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*Wi),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function Ob(i,e,t,n=!1){let r=new En(e,t,64);return r.instanceMatrix.setUsage(Dt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function zb(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new yt;o.setAttribute("position",new _t(t,3)),o.setAttribute("color",new _t(n,3));let a=new gl(o,new Jo({vertexColors:!0,transparent:!0,depthWrite:!1,blending:di}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let h of c.list){let d=s.get(h.i)||[0,0],v=h.flash||0,x=h.hit||0;if(!c.test&&Pb(h.s-u.s)<70&&(v>d[0]+.15||x>d[1]+.08)){let p=v>d[0]&&Db[h.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let S=b%2?1:-1,g=Math.random;r.push({x:h.x+S*.92,y:h.y+.47+g()*.8,z:-h.s-.53,dx:S*(1+g()*10)+h.vx,dy:1+g()*9,dz:-h.v*(.32+g()*.81)+g()*6,life:.2+g()*.4,c:new ot(b%4?p:16776416)})}}s.set(h.i,[v,x])}let m=0;for(let h=0;h<r.length;h++){let d=r[h];if(d.life-=f,d.dy-=f*20,d.life<=0)continue;r[m]=d;let v=.006+.009*Cm(1,d.life*5);d.x+=d.dx*f,d.y+=d.dy*f,d.z+=d.dz*f;let x=Cm(1,d.life*5);t.set([d.x,d.y,d.z,d.x-d.dx*v,d.y-d.dy*v,d.z-d.dz*v],m*6),n.set([d.c.r*x*3,d.c.g*x*3,d.c.b*x*3,d.c.r*x*.1,d.c.g*x*.1,d.c.b*x*.1],m*6),m++}r.length=m,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function Rm(i){let e={},t={},n=[],r=Fb(),s=new Xt(1,1),o=(p,b,S=!1)=>{let g=Ob(i,p,b,S);return n.push(g),g};for(let p of["tires","barrel","wreck","jump",...Object.keys(Hi)])e[p]=o(Nb(p,r),r,!0);for(let p of["jump","danger",...Object.keys(Hi)])t[p]=o(s,new Vt({map:Bb(p),alphaTest:.37,side:Ct}));let a=Nu((p,b)=>{let S=p.createLinearGradient(0,0,b,0);for(let[y,M]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])S.addColorStop(y,"rgba(255,255,255,"+M+")");p.fillStyle=S,p.fillRect(0,0,b,b),p.globalCompositeOperation="destination-in";let g=p.createLinearGradient(0,0,0,b);g.addColorStop(0,"#fff0"),g.addColorStop(1,"#ffff"),p.fillStyle=g,p.fillRect(0,0,b,b)}),l=Nu((p,b)=>{let S=p.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);S.addColorStop(0,"#fff"),S.addColorStop(.39,"#ffffff6b"),S.addColorStop(.65,"#ffffff21"),S.addColorStop(1,"#ffffff00"),p.fillStyle=S,p.fillRect(0,0,b,b)});function c(p,b){return o(s,new Vt({map:p,transparent:!0,opacity:b,blending:di,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),m=o(s,new Vt({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),h=new Wt,d=new ot,v=zb(i);function x(p,b,S,g,y,M=1,A=1,T=0,_=0,w){h.position.set(b,S,g),h.rotation.set(T,y,_,"YXZ"),h.scale.set(M,A,1),h.updateMatrix(),w!==void 0&&p.setColorAt(p.count,d.setHex(w)),p.setMatrixAt(p.count++,h.matrix)}return(p,b,S)=>{for(let g of n)g.count=0;if(v(p,b,S),!p.test){for(let g=b.cursor||0;g<qn.length;g++){let{x:y,s:M,kind:A}=qn[g],T=M-b.s;if(T>196)break;if(T<0||A==="barrel"&&p.spent.includes(g))continue;let _=De(y,M),w=-Math.atan(Yi(M)),E=Hi[A],R=-M,C=vs(w),I=$r(w),F=Math.atan(De(y-I*.5,M+C*.5)-De(y+I*.5,M-C*.5)),L=Math.atan(De(y+C*.5,M+I*.5)-De(y-C*.5,M-I*.5));x(e[A],y,_,R,w,1,1,F,L),x(m,y,_+.048,R,w,3.65,2.72,-Wi*.5+F,L);let z=Math.atan2(b.x-y,T+9),O=Oe((T-30)/95,0,1),Q=Oe(T/9,.035,1);if(E){let B=1+.09*$r(p.t*6.3+g),G=2.61+O*1.16,Z=(1.44+O*1.5)*Q;x(f,y,_+1.05+3.6*Q,R,z,1.62*B*Q,7.2*Q,0,0,E),x(u,y,_+G,R,z,Z*2.9*B,Z*2.9*B,0,0,E),x(t[A],y+.15*$r(z),_+G,R+.15*vs(z),z,Z,Z),x(u,y,_+.075,R,w,4.5,4,-Wi*.5+F,L,E),x(t[A],y+.654*$r(w),_+.547,R+.654*vs(w),w,.522,.522)}else{let B=(.92+1.32*O)*Q;x(t.danger,y,_+1.98+O*.78,R,z,B,B)}}if(!p.beach)for(let[g,,y]of Li){let M=g-y*.57;if(!(M<b.s-12||M>b.s+212))for(let A of[-1,1]){let T=vt(M)+A*(tn(M)+.38),_=De(T,M),w=-Math.atan(Yi(M-27))-.18*A;x(e.jump,T,_,-M,w),x(t.jump,T+.068*$r(w),_+2.82,-M+.068*vs(w),w,1.32,2.64)}}}for(let g of n)g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0))}}function kb(){let e=new Uint8Array(16384),t=2389,n=Float32Array.from(e,()=>(t=t*16807%2147483647)/2147483647),r=(a,l,c)=>n[(l&c)*128+(a&c)],s=(a,l,c)=>a+(l-a)*c*c*(3-2*c);for(let a=0;a<e.length;a++){let l=0;for(let c=0;c<5;c++){let u=16>>c,f=a%128/u,m=(a>>7)/u,h=f|0,d=m|0,v=128/u-1;l+=s(s(r(h,d,v),r(h+1,d,v),f-h),s(r(h,d+1,v),r(h+1,d+1,v),f-h),m-d)*(.51/2**c)}e[a]=255*l}let o=new hn(e,128,128,xr);return o.wrapS=o.wrapT=un,o.magFilter=o.minFilter=kt,o.needsUpdate=!0,o}var Vb;function Im(){let i=Ar().points,e=24,t=3*e,n=new Rn().copy(new Xt(1,1)),r=new nn(new Float32Array(3*t),3),s=new nn(new Float32Array(4*t),4);n.setAttribute("centerPoint",r),n.setAttribute("info",s);let o=new wt({uniforms:{mist:{value:Vb??=kb()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new lt(n,o);a.frustumCulled=!1,a.renderOrder=5,a.name="Damage vent trails";let l=[0,0,0],c=null;function u(f,m,h){let d=c===null?1:Math.max(0,f.clock-c);c=f.clock,o.uniforms.hood.value=Number(h);let v=0;for(let x=0;x<3;x++){let[p,b,S]=i[x],g=x-1,y=Math.min(1,Math.max(0,(f.damage[x]-5)/19));l[x]+=(y-l[x])*(1-Math.exp(-d*8));let M=l[x];if(!(M<.015))for(let A=0;A<e;A++){let T=(f.clock*1.38+8+A/e+x*.34)%1,_=A*4.43+x*2.4,w=Math.sin(15*T+_)*.045+Math.cos(T*6+_)*.18*T,E=T*(.55+Math.min(5.8,m.v*.114))*(.33+.67*Math.min(1,T*2.5)),R=g*(.48*E+.29*T)-m.steer*T*.6+w,C=T*(1.21+M*1.72+.28*Math.sin(_))+.065*Math.sin(_+T*9)*T;r.setXYZ(v,p+R,b+.057+C,S+.018+E),s.setXYZW(v,.14+.11*M+T*(.6+1.2*M),T,_,(.15+.56*M)*Math.sqrt(M)),v++}}a.visible=!!v&&!m.out,n.instanceCount=v,r.needsUpdate=s.needsUpdate=!0}return{attach(f,m,h){i=Ar(m,h).points,c=null,l.fill(0),f.children[0].add(a)},detach(){a.removeFromParent()},update:u}}var Gb=new ki(1,1,1,1,.16),Hb=new St({roughness:.46,metalness:.32}),Wb=15266556,$d=1203656,Pm=9609137,La=1055014,Xb=new X(0,1,0),Dm=[-1,1];function Lm(){let i=new Rt,e=new En(Gb,Hb,38);i.name="42 \xB7 Rival",e.frustumCulled=!1,e.castShadow=!0,i.add(e);let t=new X,n=new X,r=new Wt,s=new ot,o=0;function a(f){r.updateMatrix(),e.setMatrixAt(o,r.matrix),e.setColorAt(o++,s.setHex(f))}function l(f,m,h,d,v,x,p){r.position.set(m,h,d),r.scale.set(v,x,p),r.quaternion.identity(),a(f)}function c(f,m,h,d,v,x,p,b){t.set(m,h,d),n.set(v,x,p),r.position.lerpVectors(t,n,.5),r.scale.set(b,t.distanceTo(n),b),r.quaternion.setFromUnitVectors(Xb,n.sub(t).normalize()),a(f)}function u(f,m,h,d){o=0;let v=.013*Math.sin(f*23)*d,x=.204+v-.028*m;l($d,0,x,0,.29,.135,.234),l(La,0,x,.098,.202,.117,.111),l(Wb,0,x+.11,-.019,.296,.127,.166),l(La,0,x+.11,-.105,.26,.088,.022),l(Pm,0,x+.11,.066,.18,.042,.014),c(La,-.11,x+.09,.035,-.168,x+.25,.095,.012),l(f%1.2<.46?16729105:6366484,-.168,x+.25,.095,.036,.036,.036);for(let S of Dm){l(7666943,S*.061,x+.117,-.12,.063,.035,.014);for(let g of Dm){let y=Math.sin(18*f)*S*g*d,M=S*.25,A=g*.183+.051*y,T=.025+.05*Math.max(0,y);c(La,S*.093,x,g*.057,M,x+.013,A,.051),l($d,M,x,A,.08,.064,.075),c(Pm,M,x,A,M*1.22,T,A,.042),l(La,M*1.22,T,A,.083,.062,.09)}}let p=-.196-.16*m,b=.396-.354*m;c($d,.136,x,0,.19,.174,-.105,.066),c(14129493,.19,.174,-.105,.04,b,p,.032),l(La,.04,b,p,.137,.097,.099),e.count=o,e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0}return{group:i,update:u}}var Bu=X,{sin:kn,cos:ys,PI:lo}=Math,Um=new Bu(0,1,0),ar=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function Ua(i,e){let t=Math.abs(i),n=1.132+.049*(e+1.32)-.022*ar((t-.25)/.31),r=ar((.355-t)/.055)*ar((e+1.2)/.062)*ar((-.51-e)/.08);return n+(1.216-n)*r+.71*Math.max(0,e+.43)*ar((.78-t)/.24)}function Ou(){let i=new Rt;i.name="42";function e(D,ce=.55,de=.34){return new St({color:D,metalness:ce,roughness:de})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new Vt({color:5303551}),f=new Vt({color:16121855}),m=new Vt({color:16731672}),h=new Map;function d(D,ce=0,de=0,Ce=0){let Me=new Rt;return Me.position.set(ce,de,Ce),D.add(Me),Me}function v(D,ce,de,Ce,Me,Ue){let ue=new lt(ce,de);return ue.position.set(Ce,Me,Ue),D.add(ue),ue.castShadow=!de.isMeshBasicMaterial,ue.receiveShadow=!0,ue}function x(D,ce){return h.has(D)||h.set(D,ce()),h.get(D)}function p(D,ce,de,Ce,Me,Ue,ue,ve,Je=0){let rt=Je?x([Ue,ue,ve,Je].join(),()=>new ki(Ue,ue,ve,2,Je)):x("cube",()=>new _n),V=v(D,rt,ce,de,Ce,Me);return Je||V.scale.set(Ue,ue,ve),V}function b(D,ce,de,Ce,Me,Ue,ue,ve="y",Je=16){let rt=v(D,x("tube"+Je,()=>new pr(1,1,1,Je)),ce,de,Ce,Me);return rt.scale.set(Ue,ue,Ue),ve==="x"&&(rt.rotation.z=lo/2),ve==="z"&&(rt.rotation.x=lo/2),rt}function S(D,ce,de,Ce,Me,Ue){let ue=v(D,x("sphere",()=>new Cn(1,18,12)),ce,de,Ce,Me);return ue.scale.setScalar(Ue),ue}function g(D,ce,de){D.position.copy(ce),D.scale.y=D.position.distanceTo(de),D.quaternion.setFromUnitVectors(Um,y.subVectors(de,ce).normalize())}let y=new Bu;function M(D,ce,de=t){let Ce=d(D);return b(Ce,s,0,.5,0,ce*.65,1),b(Ce,r,0,.42,0,ce,.67),b(Ce,de,0,.36,0,ce*1.08,.42),b(Ce,l,0,.68,0,ce*1.09,.065),Ce}let A=d(i),T=d(A),_=d(T,0,.148,-.028);b(T,r,0,-.101,0,.077,.081),b(T,s,0,-.114,0,.083,.015),p(T,o,0,0,0,.202,.185,.161,.042),p(T,t,0,.009,-.027,.211,.153,.148,.035),p(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let D=0;D<4;D++)p(T,D===3?n:u,-.029+.019*D,-.061,-.109,.011,.015,.003);p(T,r,0,.015,.081,.16,.14,.056,.012);for(let D=-2;D<=2;D++)p(T,s,0,.019+D*.018,.109,.113,.007,.013);for(let D of[-1,1])b(T,l,D*.076,.01,.084,.019,.143),b(T,o,D*.076,.054,.084,.022,.019),b(T,s,D*.112,.025,0,.039,.048,"x"),b(T,r,D*.14,.025,0,.035,.012,"x");b(T,r,0,.102,-.025,.058,.071),b(T,l,0,.105,-.025,.062,.016),p(_,r,0,.035,0,.291,.145,.143,.036),p(_,t,0,.059,.013,.31,.141,.142,.038),p(_,n,0,.108,-.041,.311,.026,.114,.012),p(_,r,0,.074,.083,.195,.052,.012,.005);for(let D=-3;D<=3;D++)p(_,D===-3?m:D===3?u:o,D*.023,.073,.09,.012,.026,.004);let w=[];for(let D of[-1,1]){let ce=d(_,D*.073,.032,-.066);b(ce,r,0,0,0,.072,.065,"z",32),b(ce,s,0,0,-.028,.065,.018,"z",32),b(ce,o,0,0,-.039,.059,.009,"z",32),b(ce,c,0,0,-.044,.053,.009,"z",32);let de=d(ce,0,0,-.049);w.push(de),b(de,u,0,0,0,.034,.006,"z",32),b(de,r,0,0,-.004,.026,.005,"z",32),b(de,c,0,0,-.007,.018,.005,"z"),S(de,f,-.011,.014,-.011,.008),S(de,f,.007,-.004,-.011,.003),p(ce,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=D*.089,b(_,o,D*.155,.038,.009,.042,.025,"x"),b(_,s,D*.17,.038,.009,.028,.013,"x"),b(_,r,D*.18,.038,.009,.012,.013,"x",6)}let E=d(T,-.095,.069,.108);b(E,s,0,.034,0,.018,.042);for(let D=0;D<6;D++)b(E,r,0,.061+D*.009,0,.013,.006);b(E,s,0,.202,0,.004,.222),b(E,r,0,.313,0,.012,.031);let R=new Vt({color:16729606}),C=S(E,R,0,.34,0,.019),I=S(E,new Vt({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),F=["101101111001001","111001111100111"];function L(D,ce,de,Ce,Me){for(let Ue=0;Ue<2;Ue++)for(let ue=0;ue<15;ue++)F[Ue][ue]==="1"&&p(D,f,ce-(Ue*4+ue%3-3)*Me,de+(2-Math.floor(ue/3))*Me,Ce,Me*1.02,Me*1.02,.002)}p(T,n,0,.021,-.102,.113,.091,.012,.004),L(T,0,.021,-.11,.012),p(_,n,0,.114,-.1,.081,.049,.009,.004),L(_,0,.114,-.106,.008);let z=[];for(let D of[-1,1])for(let ce of[-1,1]){let de=d(A);de.name="Grip "+D+" "+ce,de.rotation.y=-D*(ce<0?.54:2.43),p(de,a,0,.011,0,.083,.022,.103,.008),p(de,t,0,.027,0,.08,.028,.091,.009);for(let Me of[-1,1])p(de,s,.023*Me,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;S(de,r,0,.049,0,.023);let Ce=d(A);b(Ce,o,0,0,0,.033,.054,"x"),b(Ce,s,D*.028,0,0,.022,.013,"x"),b(Ce,r,D*.037,0,0,.011,.006,"x",6),z.push({s:D,front:ce,foot:de,knee:Ce,upper:M(A,.019,o),lower:M(A,.021)})}let O=.85;A.scale.setScalar(O);let Q=d(i),B=e(1645342,.025,.76),G=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];v(Q,new Mi(G.map(([D,ce])=>new qe(D,ce)),48),B,0,0,0);let Z=e(16777215,.02,.53),Y=256,ne=512,J=new Uint8Array(Y*ne*4);for(let D=0;D<ne;D++)for(let ce=0;ce<Y;ce++){let de=ce/Y*lo*2,Ce=(D*Y+ce)*4,Me=de*17+.74*kn(D*.021+2*de)+.12*ys(D*.013+6*de),Ue=9*kn(Me)+5*kn(Me*3+.38)+2*kn(Me*6)+4*ys(de*32+D*.014)+5*ys(de*87+D*.07);J.set([196+Ue,135+Ue,72+Ue,255],Ce)}Z.map=new hn(J,Y,ne),Z.map.colorSpace=$t,Z.map.magFilter=kt,Z.map.minFilter=Hh,Z.map.generateMipmaps=!0,Z.map.needsUpdate=!0;let W=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];v(Q,new Mi(W.map(([D,ce])=>new qe(D,ce)),32),Z,0,0,0).rotation.x=lo/2;let k=[];for(let D of[-1,1]){let ce=d(i),de=d(i);b(de,o,0,0,0,.032,.054,"x"),b(de,l,D*.03,0,0,.024,.012,"x"),p(ce,r,0,0,0,.069,.054,.061,.014);for(let Ce=-1;Ce<=1;Ce++)p(ce,s,-D*.014,.011,Ce*.023,.056,.031,.019,.005),p(ce,o,-D*.041,-.004,Ce*.023,.018,.027,.019,.005);p(ce,t,D*.029,0,0,.025,.05,.06,.009),p(ce,n,0,.034,0,.069,.02,.073,.009);for(let Ce=-1;Ce<=1;Ce++)p(ce,t,-D*.024,.03,Ce*.023,.033,.014,.019,.004),b(ce,r,D*.031,.016,.021*Ce,.006,.016,"x",8);p(ce,u,D*.018,.045,0,.006,.003,.05),b(de,n,D*.025,0,0,.034,.013,"x"),b(de,s,D*.036,0,0,.017,.008,"x",8),k.push({hand:ce,elbow:de,s:D,upper:M(i,.022,o),fore:M(i,.024)})}let se=[];for(let D=0;D<18;D++){let ce=p(i,D%3?n:f,0,0,0,.003,.025,.003);ce.material=D%3?m:f,ce.castShadow=!1,se.push(ce)}let fe=new Gs(16752949,0,.73,2);fe.position.set(.037,.075,-.36),i.add(fe);let ge=new Bu,Ee=new Bu;function pe(D,ce,de,Ce,Me=0,Ue){let{progress:ue=1,dx:ve=0,dz:Je=0}=Ue||{},rt=Math.hypot(ve,Je),V=Math.max(2,Math.round(rt/.176)),P=ue*V,j=Ce*ar(ue*8)*ar((1-ue)*8),H=de?kn(D*15)*Ce:kn(P*2*lo)*j,ie=rt?j*ve/rt:0;A.visible=!de,de?(T.position.set(.014*H,.342-.044*ce+.012*Ce*ys(D*30)+.003*kn(D*4),-.05*ce),T.rotation.set(-.13*ce-.08*Ce,.12*H,.058*H)):(T.position.set(.019*H+.022*ie,.215-.034*ce-.018*j+.006*j*ys(P*4*lo)+.003*kn(D*4),-.035*ce-.015*j),T.rotation.set(-.36-.1*ce-.1*j,.09*H-.24*ie,.078*H-.055*ie),_.position.set(0,.123,-.067),_.rotation.set(.25-.14*ce+.038*kn(D*5),.12*kn(D*3.4)-.26*ie,-.06*H+.04*kn(D*3)));let $=D%1.4,Te=$<.14||$>.24&&$<.35||Me>0;R.color.setHex(Te?16736272:7673607),I.visible=Te,C.scale.setScalar(Te?.021:.017),Me&&(T.position.y+=.016*Me,T.rotation.z+=.115*kn(D*13)*Me,_.rotation.y+=.27*ys(D*13)*Me),E.rotation.set(.86+.31*j+.12*kn(D*17),0,.15*kn(D*12));for(let Re of w)Re.position.x=.009*kn(D*3.4),Re.position.y=-.005-.006*ce,Re.scale.y=1-.92*Math.pow(Math.max(0,ys(D*2.6)),170);for(let{s:Re,front:K,foot:re,knee:ye,upper:Xe,lower:He}of z){let Ne=(Re*K>0?.5:0)+(K>0?.055:0),Qe=Math.floor(P-Ne),ee=(P-Ne-Qe)/.415,ke=Qe<=0?0:Qe>=V?1:ar((Qe+Ne-.29)/V),Ge=Qe<0?0:Qe>=V-1?1:ar((Qe+Ne+.71)/V),je=(ke+(Ge-ke)*ar(ee)-ar(ue))*i.scale.x,ze=Qe>=0&&Qe<V&&ee<1?.081*kn(lo*ee)**2:0,Le=.264*Re+je*ve,st=.169*K+je*Je,xt=i.position,Zt=Ua(xt.x+Le,xt.z+st)-xt.y;re.position.set(Le/O,Zt/O+ze,st/O),re.rotation.x=K*(.052+ze*3),ge.set(.072*Re,-.076,.05*K).applyQuaternion(T.quaternion).add(T.position),ye.position.lerpVectors(ge,re.position,.53),ye.position.x+=.132*Re,ye.position.z+=.085*K,ye.position.y+=.175+.42*ze-.022*ce-.014*j,g(Xe,ge,ye.position),Ee.copy(re.position),Ee.y+=.049,g(He,ye.position,Ee)}if(de)Q.position.set(.038+.087*(1-ce),.109+.286*(1-ce)+.008*H+.17*Me,-.364+.089*(1-ce)),Q.rotation.set(.96-1.04*ce+.59*Me,.41,0,"YXZ");else{let Re=1-ce;Q.position.set(.038+.135*Re,.109+(.201-.073*j)*Re+.008*H+.117*Me,-.364+.048*Re),Q.rotation.set((.77-.28*j)*Re-.08+.54*Me,.41,0,"YXZ")}for(let{s:Re,elbow:K,hand:re,upper:ye,fore:Xe}of k){if(ge.set(Re*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),de||ge.multiplyScalar(O),Re===1)re.position.set(.013,0,.215).applyQuaternion(Q.quaternion).add(Q.position),re.quaternion.copy(Q.quaternion),de?K.position.set(.231,.239-.091*ce,-.039+.024*H):K.position.set(.215,.18-.039*ce-.045*j,-.051+.02*H);else if(de)re.position.set(-.148,.058+.054*(1-ce)+.023*H,-.241+.048*H),re.rotation.set(-.24+.09*H,.4,.76),K.position.set(-.235,.216-.057*ce,-.071+.025*H);else{let Ne=-.226+.076*j,Qe=i.position;re.position.set(-.12,.036+Ua(Qe.x+-.12,Qe.z+Ne)-Qe.y+.072*j,Ne),re.rotation.set(-.08,.28,.15+.27*j),K.position.set(-.192,.149-.044*ce,-.067+.018*H)}g(ye,ge,K.position),g(Xe,K.position,re.position)}let be=Math.max(0,ce*10-9);fe.intensity=.19*be;for(let Re=0;Re<se.length;Re++){let K=se[Re],re=(D*7+.378*Re)%1,ye=Re*2.4;K.visible=be>.005,K.visible&&(y.set(ys(ye),.5+kn(Re*21)*.4,kn(ye)),K.position.copy(y).multiplyScalar(re*.19).add(ge.set(.038,.018-.049*re*re,-.365)),K.quaternion.setFromUnitVectors(Um,y.normalize()),K.scale.set(.003,.028,.003).multiplyScalar(be*(1-re)))}}return pe(0,0,!1,0),{group:i,update:pe}}var{sin:Kd,cos:Fm,PI:Nm}=Math,ku=12764614,qb=7767960,zu=1053978,jd=2632238,Yb=1394846,Bm=i=>i>=24?4:i>=16?3:i>=8?2:i>0?1:0;function Zb(){let i=new St({vertexColors:!0,metalness:.56,roughness:.33}),e=rn(),t=rn();e.box(jd,0,-.037,0,.294,.073,.216),e.box(zu,0,-.084,0,.239,.052,.174),e.box(zu,0,.003,0,.314,.015,.235);for(let o of[-1,1]){e.box(qb,o*.15,.014,0,.016,.014,.233),e.box(jd,0,.014,o*.111,.292,.014,.016),e.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let a=-1;a<=1;a++)e.box(ku,o*.087,.018,a*.07,.025,.014,.01),e.box(3618102,o*.12,.014,a*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)e.box(5985360,0,.014,o*.021,.134,.01,.009);e.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),e.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let n=e.finish(i);t.put(new ki(.304,.016,.225,1,.007),10794178,0,.031,0),t.box(zu,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)t.box(4016470,0,.046,o*.032,.174,.006,.027,.33),t.box(ku,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){t.box(Yb,o*.114,.04,0,.031,.003,.208);for(let a of[-.084,.084]){let l=o*.127;t.bar(jd,.014,[l,.04,a],[l,.043,a],12),t.bar(ku,.009,[l,.043,a],[l,.05,a],6),t.bar(zu,.004,[l,.05,a],[l,.0505,a],6)}for(let a=-1;a<=1;a++)t.box(16687665,o*.114,.043,.018*a,.028,.002,.008,0,-.36*o)}let r=t.finish(i);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let a=r.clone();a.geometry=r.geometry.clone();let{position:l,color:c}=a.geometry.attributes;for(let u=0;u<l.count;u++){let f=l.getX(u),m=l.getZ(u),h=Oe((f-m*.63-.015)/.19,0,1),d=Oe((-.04-f-m*.37)/.12,0,1),v=1-o*(.22+.47*h+.2*d);l.setXYZ(u,f-o*.045*h,l.getY(u)+o*(.132*h-.016*d),m+.014*o*h),c.setXYZ(u,c.getX(u)*v,c.getY(u)*v*v,c.getZ(u)*v*v)}a.geometry.computeVertexNormals(),s.push(a)}return{skins:s,coreMesh:n}}var Jb;function Om(i){let{skins:e,coreMesh:t}=Jb??=Zb(),n=[],r=new mn,s=new mn,o=new X,a=new X,l=new _n(.116,.006,.011),c=new Os(.193,.199,40).rotateX(-Nm/2),u=new _n(.026,.011,.187),f=new _n(.056,.023,.103),m=new St({color:ku,metalness:.65,roughness:.31});for(let p=0;p<3;p++)for(let b of[!1,!0]){let S=p-1,g=new Rt,y=e[0].clone();g.name=(b?"Tail guard ":"Hood armor ")+p;let M=new Vt({color:5701083}),A=new lt(l,M);A.position.set(0,.025,.111);let T=b?null:new lt(c,M);T&&(T.position.y=.088,g.add(T)),g.add(t.clone(),y,A);let _=[-1,1].map(E=>{let R=new lt(u,m);return R.position.set(.11*E,.032,0),R.rotation.y=.22*E,g.add(R),R});i.add(g);let w=[];for(let E=0;E<4;E++){let R=E?new lt(f,m):e[3].clone();R.visible=!1,R.scale.copy(g.scale),i.add(R),w.push({mesh:R,velocity:new X,origin:new X,born:-10})}n.push({i:p,rear:b,anchor:g,lid:y,led:A,halo:T,clamps:_,signal:M,debris:w,side:S||(b?1:-1),prior:null,change:-10,repair:!1})}function h(p,b,S,g){let{anchor:y,side:M,rear:A,debris:T}=p;for(let _=g?0:1;_<T.length;_++){let w=T[_];w.born=S,w.origin.copy(y.position).applyQuaternion(r).add(o),w.velocity.set(M*(A?1.74:3.14)*(1+.53*_),A?5.2+_*.84:8.5+_*.76,(A?5:3)+_*.7),w.velocity.applyQuaternion(r),w.velocity.x+=b.vx+Kd(b.yaw)*b.v*.69,w.velocity.y+=b.vy,w.velocity.z-=Fm(b.yaw)*b.v*.69}}function d(p,b){let S=p.clock;o.set(b.x,b.y,-b.s),r.setFromEuler(v.set(b.pitch,-b.yaw,b.roll,"YXZ")),s.copy(r).invert();for(let g of n){let{i:y,side:M,rear:A,anchor:T,lid:_,led:w,halo:E,signal:R,prior:C}=g,I=p.damage[y],F=Bm(I);C!==null&&I!==C&&(g.change=S,g.repair=I<C,I>C&&Bm(C)<F&&F>=2&&h(g,b,S,F===4)),g.prior=I;let L=S-g.change,z=Oe(1-L/.21,0,1),O=F===3;if(_.visible=F!==4,_.visible){_.geometry=e[F].geometry;let G=O?(.064+.044*Math.min(1,b.v/40))*Kd(S*32+y):0;_.rotation.z=M*(G+F*.014+z*.081*Fm(L*52)),_.rotation.x=O?-.101+G:0,_.position.y=(O?.025:F*.003)+z*.018,_.scale.x=M}let Q=Oe(1-(I-24)/(y===1?12:8),0,1);for(let G of g.clamps)G.visible=F===4&&Q>0,G.visible&&(G.scale.z=Q,G.position.z=.093*(1-Q),G.position.y=.032+z*.016);let B=p.active&&p.panel===y;E&&(E.visible=B,E.scale.setScalar(1+z*.075)),w.position.y=F===4?.025:.054,R.color.setHex(z>.4?g.repair?9109423:16775340:B?16755481:F>1?16728085:F?16757832:5629183),F>1&&!B&&R.color.multiplyScalar(.66+.34*Kd(14*S));for(let G=0;G<g.debris.length;G++){let{mesh:Z,origin:Y,velocity:ne,born:J}=g.debris[G],W=S-J;if(Z.visible=W>=0&&W<1.72,!!Z.visible){if(a.copy(Y).addScaledVector(ne,W),a.y-=7.2*W*W,a.y<De(a.x,-a.z)){Z.visible=!1;continue}Z.position.copy(a).sub(o).applyQuaternion(s),Z.rotation.set(T.rotation.x+W*(10+3*G),M*W*5,W*M*(8+G))}}}}let v=new Nn;function x(p=3,b=2){let{points:S,size:g,angle:y,tail:M}=Ar(p,b),[A,T,_,w,E,R,C]=M;for(let{i:I,rear:F,anchor:L,debris:z}of n){let O=I-1;F?(L.position.set(O*A,O?T:w,O?_:E),L.rotation.set(Nm/2,O*.085,0,"YXZ"),L.scale.set(O?R:R*1.116,1.3,O?C:C*1.19)):(L.position.set(...S[I]),L.rotation.x=(O?-.088:-.173)-y,L.scale.setScalar(g));for(let Q of z)Q.mesh.scale.copy(L.scale)}for(let I of n){I.prior=null,I.change=-10;for(let F of I.debris)F.mesh.visible=!1,F.born=-10}}return{reset:x,update:d}}function $b(i,e=3,t=2){let n=i.children[0],r=n.getObjectByName("Hood cradle");if(!r)return;let s=n.getObjectByName(t===2?"Siege launcher":"Heavy receiver");if(!s)return;let o=s.parent,a=Ar(e,t).roof;return r.userData.pivotY??=o.position.y,r.position.set(0,a-r.userData.pivotY,.62),o.position.set(0,a,.62),s}function zm(i=Ou){let e=new Rt,t=i(),n=Om(e),r=new Rt;e.name="Repair deck",r.add(t.group),e.add(r);let s=[[-.13,-.34],...Yn.map(([h,d])=>[h-.038,d+.36])],o,a,l,c;function u(h,d=3,v=2){o=$b(h,d,v),a=Ar(d,v),l=d===3&&v===2,c=d===0,s[0][1]=l?-.34:d===3&&(v===0||v===3)?-.56:-.79,r.position.set(...a.offset),r.rotation.x=-a.angle,r.scale.setScalar(a.size),n.reset(d,v),h.children[0].add(e),e.visible=!1}function f(h,d,v=!0){if(o&&(o.visible=!0),e.visible=v&&!d.out&&!d.reboot,!e.visible||(t.group.visible=h.active&&!d.done,n.update(h,d),!t.group.visible))return;let{panel:x,elapsed:p,travel:b,hit:S,from:g}=h,[y,M]=s[g+1],[A,T]=s[x+1],_=A-y,w=T-M,E=b*b*(3-2*b),R=y+_*E,C=M+w*E;t.group.position.set(R,Ua(R,C),C),t.update(p,S,!1,b<1?1:0,0,{progress:b,dx:_,dz:w})}function m(h,d,v,x){o&&(o.visible=!1);let p=Oe((1.32-v)/.9,0,1),b=1-Oe(x/.72,0,1),S=t.group.position.x*(.06+.94*p)+.1*(1-p);h.position.set(S,1.78+.04*b,-.25-(l?.18:.045)*b),r.localToWorld(h.position);let g=a.angle+(c?.074:0);d.set(S,1.78+.04*b-2.74+.64*b+a.angle*3.4,-10.25-(l?.18:.045)*b),r.localToWorld(d),c&&(e.worldToLocal(h.position),h.position.z=-.68,e.localToWorld(h.position)),h.fov=69+20*p+5*b+g*24}return{attach:u,detach(){o&&(o.visible=!0),o=null,e.removeFromParent()},update:f,view:m}}var{min:ec,max:Kb,abs:Qd,sin:Vu,cos:jb,hypot:Qb,random:gi}=Math;function e4(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),m=l-u,h=c-f;m=m*m*(3-2*m),h=h*h*(3-2*h);let d=u&255,v=u+1&255,x=(f&255)*256,p=(f+1&255)*256;return(s[x+d]*(1-m)+s[x+v]*m)*(1-h)+(s[p+d]*(1-m)+s[p+v]*m)*h}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,m=0,h=.77,d=2*u+o(u*3,f*3)*.62,v=2*f+o(f*3,u*3)*.62;for(let b=0;b<6;b++){m+=h*(o(d+23,v+16)-.5),h*=.57;let S=d;d=d*1.61-v*1.23,v=S*1.23+v*1.61}let x=u*u+f*f,p=Kb(0,1-x);t[l*256+c]=Oe((p+m*.92-.19)*p*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Oe(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Oe(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new hn(e,256,256);return a.magFilter=kt,a.minFilter=dn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function km(i,e,t){let n=t?9e3:1900,r=t?new yt:new Rn,s=t?_t:nn,o=new s(new Float32Array(n*4),4).setUsage(Dt),a=new s(new Float32Array(n*4),4).setUsage(Dt),l=new s(new Float32Array(n*4),4).setUsage(Dt);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new _t(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new ut([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new wt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new Nr(r,c):new lt(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,m=0;return{add(h,d,v,x,p,b,S,g,y,M,A){let T=f++%n;o.setXYZW(T,h,d,-v,e.clock.value-A),a.setXYZW(T,x,p,b,S),l.setXYZW(T,t?gi()**.68:gi(),g,y,M),m++},update(){if(!m)return;let h=ec(n,f);t?r.setDrawRange(0,h):r.instanceCount=h;for(let d of[o,a,l])d.needsUpdate=!0;m=0},clear(){f=m=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function t4(i,e){let n=new yt,r=new Uint16Array(2200*6),s=new _t(new Float32Array(2200*12),3).setUsage(Dt),o=new _t(new Float32Array(2200*16),4).setUsage(Dt);for(let m=0;m<2200;m++){let h=m*4;r.set([h,h+1,h+2,h+2,h+1,h+3],m*6)}n.setIndex(new _t(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new wt({transparent:!0,uniforms:e,depthWrite:!1,side:Ct,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new lt(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(m,h,d,v){let x=h.x+d*.302*h.cy,p=h.s-d*.302*h.sy;s.setXYZ(m,x,De(x,p)+.023,-p),o.setXYZW(m,d,h.travel,e.clock.value,v)}return{add(m,h,d){let v=c++%2200*4;f(v,m,-1,d),f(v+1,m,1,d),f(v+2,h,-1,d),f(v+3,h,1,d),u=!0},update(){u&&(n.setDrawRange(0,ec(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function Vm(i){let e={cloud:{value:e4()},clock:{value:0},px:{value:720},pace:{value:new X},sun:{value:new X(42,29,-33).normalize()}},t=km(i,e,!1),n=km(i,e,!0),r=t4(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,m,h,d,v=f.i===0){if(m<=0)return;let x=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let p=Vu(f.yaw),b=jb(f.yaw),S=f.model===1||f.model===3?1.37:1.327;v&&e.pace.value.set(f.vx,f.vy,-f.v*b);let g=Oe((Qd(f.x-vt(f.s))-tn(f.s)+2)/4,0,1),y=Oe((f.vx-f.v*p)/6,-1,1),M=Oe(Qd(y)+Qd(f.steer)*.42,0,1.35),T=Oe(f.v/46,0,1.19)*(.86+g*.64+f.boost*.33+M*.44)*(1-Ui(f.s)*.66);for(let _=0;_<4;_++){let w=d?.[_],E=f.i*4+_,R=w?.d??(_<2?-1:1),C=w?.z??(_%2?S:-S),I=C>0,F=w?.contact,L=F?.x??f.x+R*.93*b-C*p,z=F?.s??f.s-C*b-R*.93*p,O=F?.y??De(L,z),Q=F?.load??1;if((F?F.gap>.052||Q<=0:f.y-C*Vu(f.pitch)+R*.93*Vu(f.roll)-O>.237)||f.v<1.6&&!x){s[E]=null;continue}let G=s[E],Z=G?Qb(z-G.s,L-G.x):0;(Z>9||G&&z<G.s)&&(G=null);let Y=G?G.travel+Z:0,ne=(x||!G&&(f.land>.135||Q>1.48))&&e.clock.value-(a[E]??-1)>.16;ne&&(a[E]=e.clock.value);let J=s[E]={x:L,s:z,sy:p,cy:b,travel:Y,y:O},W=Oe(.42+.58*Q+.21*R*y,.33,1.38);G&&Z>.002&&r.add(G,J,(I?.84:.34)*(.78+g*.29+M*.21)*W);let k=(G?Z:ec(f.v*m,.6))*W,se=ec(1.65,(I?1:.56)*T*W),fe=Math.floor(gi()+k*(v?7.6:h?2.9:1.17)*(I?1:.42)+(ne?v?18:h?9:4:0)),ge=h?Math.floor(gi()+k*(v?68:7)*(I?1:.24)*(1+M*.33)+(ne?v?138:39:0)):0;for(let Ee=0;Ee<fe+ge;Ee++){let pe=Ee>=fe,D=pe||gi()<(v?.71:I?.52:.37),ce=G&&!ne?gi():0,de=(gi()-.5)*.36,Ce=L+(G?(G.x-L)*ce:0)+de*b,Me=z+(G?(G.s-z)*ce:0)-de*p,Ue=O+(G?(G.y-O)*ce:0),ue=gi(),ve=(ne?1.85:.5+se)*(.32+.68*ue),Je=D?(.17+.38*ue)*f.v:0,rt=(R*(I?3.2:3.85)+(gi()-.5)*4.2+y*2.9)*ve,V=(I?gi()*6:gi()*4-6)*ve-Je,P=rt*b-V*p,j=rt*p+V*b,H=(pe?5.14:D?4.2:3.25)*ve+Je*Vu(f.pitch),ie=pe?.23+.39*ue:D?.29+.31*ue:1.28+gi()*.84,$=pe?.007+.025*gi()**3:(D?.62:1.27)*(.64+gi()*.66)*(ne?1.38:1),Te=pe?.91:(D?.81:v?.263:.323)*ec(1.2,se+.14)*(h?1:1.18);(pe?n:t).add(Ce,Ue+.095,Me,P,H,j,ie,$,Te,+D,(ne?0:ce-1)*m)}}}return{emit:u,clear:c,update(f,m){l||(l=i.children.find(h=>h.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=m,t.update(),n.update(),r.update()}}}var{PI:ep,sin:_s,cos:tc,abs:Fa,random:n4,max:Kr,min:nc}=Math,Gm=X;function i4(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new Bn(t);return n.colorSpace=$t,n}function r4(i){let e={value:0},t=new Vs().load("sky.webp",s=>{e.value=1;let o=document.createElement("canvas");o.width=1024,o.height=512;let a=o.getContext("2d");a.drawImage(s.image,0,0,1024,301);let l=a.createRadialGradient(660,176,1,660,176,58);l.addColorStop(0,"#fffdea"),l.addColorStop(.17,"#fff4d6cd"),l.addColorStop(1,"#fff4d600"),a.fillStyle=l,a.fillRect(600,116,120,120);let c=a.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),a.fillStyle=c,a.fillRect(0,252,1024,260);let u=new Bn(o);u.mapping=Qo,u.colorSpace=$t,i.environmentIntensity=.24,i.environment=u});t.colorSpace=$t,t.wrapS=ur;let n=new wt({side:Hn,depthWrite:!1,uniforms:{loaded:e,photo:{value:t},beach:{value:0}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;uniform float beach,loaded;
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
 }`}),r=new lt(new Cn(1120,44,28),n);return r.renderOrder=-10,r.frustumCulled=!1,i.add(r),r}function s4(i){let e=new Bs(1,1,gr),t=new Ni(1,1,{depthTexture:e,samples:0,colorSpace:$t}),n=new Xo,r=new Hs(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new qe},focal:{value:0},motion:{value:0},seed:{value:0}},o=new wt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new lt(new Xt(2,2),o)),(a,l,c,u)=>{let{width:f,height:m}=i.domElement,h=f*m>36e5?0:nc(2,i.capabilities?.maxSamples||0);t.samples!==h&&(t.dispose(),t.samples=h),t.setSize(f,m),s.px.value.set(1/f,1/m),s.focal.value=.5*m*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function Hm(i,e,t=null){let n=new Xo,r=new Gn(63,1,.14,1500),s=r4(n),o=U1(n),a=Rm(n),l=Vm(n),c=Em(n),u=F1(n),f=O1(n),m=z1(n),h=V1(n),d=T1(n);n.fog=new dl(16766629,.00345);let v=new Ml(16771271,3.2);n.add(v,v.target,new bl(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=wl,v.castShadow=!0,v.shadow.mapSize.set(2048,2048),Object.assign(v.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),v.shadow.normalBias=.014,v.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let x=i4(64,B=>{let G=B.createRadialGradient(32,32,1,32,32,32);G.addColorStop(0,"#fff"),G.addColorStop(.55,"#ffffffb0"),G.addColorStop(1,"#ffffff00"),B.fillStyle=G,B.fillRect(0,0,64,64)}),p=new En(new Xt(1,1).rotateX(-ep/2),new Vt({map:x,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),b=new Wt;p.frustumCulled=!1,p.instanceMatrix.setUsage(Dt),p.renderOrder=-1,n.add(p);let S=s4(e),g=Am(n),y=[],M=0,A=0,T=0,_=1,w=bu(),E=!!globalThis.matchMedia?.("(pointer: coarse)").matches,R=E?1024:2048;v.shadow.mapSize.setScalar(R);let C=[],I=!1,F;function L(B,G=0,Z=!1){_=1,w.reset(),Z!==I&&(I=Z,v.shadow.mapSize.setScalar(nc(e.capabilities.maxTextureSize,Z?4096:R)),v.shadow.map?.dispose(),v.shadow.map=null);for(let Y of C)Y.bay.detach(),Y.steam.detach();for(let Y of y)n.remove(Y.group,Y.shade),Y.shade.geometry.dispose(),Y.shade.material.dispose(),Y.dispose?.();if(g.reset(),l.clear(),T=A=M=0,y=B.list.map(Y=>{let ne=gm(Y.model,Y.i===G,Y.i===G?Y.shockColor:null,B.series||0,!!t&&Y.i===G);return ne.shade=new lt(new Xt(3.8,5.85,5,8).rotateX(-ep/2),new Vt({color:4661526,map:x,depthWrite:!1,transparent:!0})),n.add(ne.group,ne.shade),ne}),B.service){let Y=1;for(let ne of B.list){if(!(B.services?.[ne.i]??(ne.i===G?B.service:null)))continue;let W=y[ne.i],k=ne.i===G?0:Y++,se=C[k]??={bay:zm(k?Lm:void 0),steam:Im()};se.bay.attach(W.group,B.series,ne.model),se.steam.attach(W.group,B.series,ne.model),W.crew=se}F=C[0].bay}}let z=new Gm,O=new Gm;function Q(B,G,Z,Y,ne=null){let J=innerWidth,W=innerHeight,k=nc(3840/J,2160/W,(e.capabilities.maxTextureSize||4096)/Kr(J,W)),se=I||ne?.capture?k:nc(Kr(1,devicePixelRatio),k,E?Math.sqrt(13e5/(J*W)):1/0)*_;(e.domElement.width!==Math.floor(J*se)||e.domElement.height!==Math.floor(W*se))&&e.setDrawingBufferSize(J,W,se);let fe=!!B.beach;s.material.uniforms.beach.value=+fe,n.fog.color.setHex(fe?13952747:16766629),o(G.s,G.x,fe,B.t),t||(a(B,G,Z),u(G.s,fe,B),f(B,G,Z)),c(B,G,Z);let ge=G.y,Ee=G.s,pe=G.x;v.position.set(pe+42,ge+29,-Ee-33),v.target.position.set(pe,ge,-Ee),g.step(B,G,y,Z),p.count=0;for(let ue of B.list){let ve=y[ue.i];if(ve.group.visible=ve.shade.visible=!ue.out&&Fa(ue.s-Ee)<290&&Fa(ue.x-pe)<290&&(!ue.done||ue===G),ue.reboot||ue.out){ve.group.visible=ve.shade.visible=!1,g.tumble(ue,ve,Z);continue}if(!ve.group.visible)continue;if(ve.update(ue,Z,B.t),ve.crew){let j=B.services?.[ue.i]??B.service,H=ue===G||(ue.x-pe)**2+(ue.s-Ee)**2<1764;ve.crew.bay.update(j,ue,H),ve.crew.steam.update(j,ue,ue===G&&!ne&&Y===0&&j.active)}let Je=De(ue.x,ue.s),rt=ve.shade.geometry.attributes.position,V=_s(ue.yaw),P=tc(ue.yaw);for(let j=0;j<rt.count;j++){let H=rt.getX(j),ie=rt.getZ(j);rt.setY(j,De(ue.x+H*P-ie*V,ue.s-H*V-ie*P)-Je)}if(rt.needsUpdate=!0,ve.shade.position.set(ue.x,Je+.048,-ue.s),ve.shade.rotation.y=-ue.yaw,ve.shade.material.opacity=.73/(1+Kr(0,ue.y-Je)*2.5),Fa(ue.s-Ee)<50)for(let j of ve.tires){let H=j.contact;if(!H||H.gap>.22)continue;let ie=Math.sqrt(1-H.gap/.22)*(.86+.14*nc(H.load,1.6));b.position.set(H.x,H.y+.035,-H.s);let $=Math.atan2(De(H.x,H.s+.38)-De(H.x,H.s-.38),.76),Te=Math.atan2(De(H.x+.27,H.s)-De(H.x-.27,H.s),.54);b.rotation.set($,-ue.yaw-(j.z<0?ue.steer*.37:0),Te,"XZY"),b.scale.set(.69*ie,1,.91*ie),b.updateMatrix(),p.setMatrixAt(p.count++,b.matrix)}Fa(ue.s-Ee)<130&&Fa(ue.x-pe)<130&&(!fe||ue.x-vt(ue.s)<qi(ue.s,B.t))&&l.emit(ue,Z,Fa(ue.s-Ee)<24,ve.tires,ue===G)}let D=fe?la(B,G,y):[];m(G.s,B.t,fe,D),d(D,B.t),h(B,G,Z,fe,D),p.instanceMatrix.needsUpdate=!0,l.update(Z,W*se*.89);let ce=1-Math.exp(-Z*7);T+=(G.yaw*.78+Math.atan2(G.vx,Math.max(G.v,4))*.13-T)*(1-Math.exp(-Z*11));let de=Oe((G.v-10)/55,0,1);M+=(G.boost-M)*ce;let Ce=Y===1?13.1:Y===4?7.35+.49*de+.4*M:10.36+.48*de+.29*M,Me=Y===1?6.07:Y===4?2.83+.25*de:3.98+.32*de,Ue=.091*g.shake+.049*G.hit+.034*G.land;if(ne){let ue=ne.angle-G.yaw,ve=ne.dist*Math.cos(ne.elev),Je=pe+ve*_s(ue),rt=Ee-ve*tc(ue);r.position.set(Je,Kr(ge+1.05+ne.dist*_s(ne.elev),De(Je,rt)+.22),-rt),ne.crew&&B.services[G.i].active?z.set(pe+Math.sin(G.yaw)*1.24,ge+1.27,-Ee-Math.cos(G.yaw)*1.24):z.set(pe,ge+1.03,-Ee)}else if(Y===2)r.position.set(pe+8.93,ge+1.33,-Ee+3.2+2.8*_s(B.t*1.12)),r.position.y=Kr(r.position.y,De(r.position.x,-r.position.z)+.32),z.set(pe,ge+1.03,-Ee+.55);else if(Y===3){let ue=Oe(B.t/5.8,0,1),ve=12+_s(ep*ue)*4;r.position.set(pe-ve,Kr(De(pe-ve,Ee+18-35*ue)+1.5,ge+1.45),-Ee-18+35*ue),z.set(pe,ge+1.02,-Ee-.47)}else{let ue=pe-Ce*_s(T),ve=Ee-Ce*tc(T),Je=Kr(ge+Me+.16*M,De(ue,ve)+1.34);for(let V=2;V<6;V++){let P=V/6,j=De(pe+P*(ue-pe),Ee+P*(ve-Ee));Je=Kr(Je,ge+1+(j+.48-ge-1)/P)}r.position.set(ue,Je,-ve);let rt=De(pe+_s(T)*14,Ee+14*tc(T))-De(pe,Ee);A+=(Oe(rt*.52,-1.12,1.07)-A)*ce,z.set(pe+_s(T)*11,ge+1.28+A-Kr(0,Je-ge-Me-.16*M)*11/Ce,-Ee-11*tc(T))}ne||g.follow(G,r,z),ne||(r.position.y+=Ue*(n4()-.5)*4),r.fov=ne?34:Y===3?23:Y===2?40:(Y===1?64:Y===4?54:58)+de*8.5+M*5.5,!ne&&Y===0&&B.service?.active&&!G.out&&!G.done&&!G.reboot&&F.view(r,z,J/W,B.service.elapsed),t&&(r.aspect=J/W,t.view(r,z,y[0].group,Z)),r.aspect=J/W,r.updateProjectionMatrix(),r.lookAt(z),!ne&&!t&&r.rotateZ(-G.steer*.022),s.position.copy(r.position),g.update(Z,r),ne||I||!E&&_>.72?S(n,r,ne||Y===2||Y===3?0:de*de*.009+M*.024,B.t):e.render(n,r),!I&&!ne&&(_=w.sample(Z))}return{quality:!0,canvas:e.domElement,reset:L,replay(){T=A=M=0,g.reset(),l.clear()},draw:Q,project(B){return O.set(B.x,B.y+3,-B.s).project(r),O.z<1&&O.z>0?[(O.x+1)*innerWidth/2,(1-O.y)*innerHeight/2]:null}}}function Wm(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=Yn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),m=Math.sin(e.pitch);function h(b,S){b-=e.x,S-=e.z;let g=u*b+c*S,y=c*b-u*S+.065,M=.51+e.bob,A=y*f+M*m;return[o*.5*A+l*g,a*.5*A+l*(M*f-y*m),0,A]}let d=h(-1.215,-2.16),v=(b,S)=>h(b-1.215,S-2.16).map((g,y)=>g-d[y]),x=[...v(.0025,0),...v(0,.0025),0,0,1,0,...d];t.style.transform="matrix3d("+x.join(",")+")",e.marks=Yn.map(([b,S],g)=>{r[g].className=e.fix[g]===3?"fixed":g===e.target?"hot":"";let[y,M,,A]=h(b,S);return[100*y/A/o,100*M/A/a,A<.01?2:.5]});let p=Math.round(e.hit*11);return n.style.backgroundPosition=p%3*50+"% "+Math.floor(p/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}var{sin:Ci,cos:tp,min:Na,max:ic,floor:rc}=Math;function ei(i){let e=Ci(i*39.719)*24318.57;return e-rc(e)}var np=(i,e,t)=>i+(e-i)*t;function Xm(i){let e,t,n,r,s,o=null,a=[],l=[];function c(v,x,p,b,S){e=p,t=b,n=S,r=v.t,s=x,o=null,a=la(v,x).filter(g=>g.local||g.s>=x.s-1&&g.s<=x.s+47),l=a.filter(g=>g.front);for(let g of l)g.row=v.list[g.i].s;l.sort((g,y)=>g.row-y.row)}function u(v){let x=qi(v,r);return e(vt(v)+x,xo(v,r),v)}function f(v,x){for(m(v,x);l.length&&l[l.length-1].row>=v;)h(l.pop())}function m(v,x){let p=o?.s===x?o.point:u(x),b=u(v);if(o={point:b,s:v},!b||!p)return;let[S,g,y]=b,[M,A,T]=p;if(Na(S,M)>t+2*y||Na(g,A)>n+3||ic(g,A)<-3)return;let _=v-s.s,w=(y+T)*.5,E=(S+M)*.5,R="#176687";if(_>162)R="#6ba1b1";else if(g-A>6&&y>T&&i.createConicGradient&&E+45*w>0){let G=S-y*(S-M)/(y-T),Z=g-y*(g-A)/(y-T),Y=i.createConicGradient(0,G,Z),ne=(J,W)=>Y.addColorStop(Math.atan2(g-Z,S+J*y-G)/(2*Math.PI),W);ne(45,"#155e82"),ne(22,"#157d9e"),ne(13,"#1b9ba9"),ne(8,"#20acae"),ne(4,"#64bdb7"),ne(2,"#7ec4bb"),ne(0,"#c4cab1"),R=Y}else if(E+45*w>0){let G=i.createLinearGradient(E,0,E+45*w,0);G.addColorStop(0,"#c4cab1"),G.addColorStop(.046,"#7ec4bb"),G.addColorStop(.18,"#20acae"),G.addColorStop(.49,"#157d9e"),G.addColorStop(1,"#155e82"),R=G}i.beginPath(),i.moveTo(S,g+1.2),i.lineTo(M,A-1.2),i.lineTo(t+1,A-1.2),i.lineTo(t+1,g+1.2),i.fillStyle=R,i.fill(),_>32&&_<=162&&(i.fillStyle="rgba(138,185,192,"+(_-32)/130*.74+")",i.fill());let C=Na(.42,ic(0,g-A)*.3),I=C/ic(.001,g-A),F=g+C,L=A-C;function z(G,Z,Y,ne,J){let W=S+y*G,k=M+T*Z;if(Na(W,k)>t||ic(W+Y*y,k+ne*T)<0)return;let se=W+(W-k)*I,fe=k-(W-k)*I;i.beginPath(),i.moveTo(se,F),i.lineTo(fe,L),i.lineTo(fe+ne*T+.5,L),i.lineTo(se+Y*y+.5,F),i.fillStyle=J,i.fill()}let O=G=>.082*Ci(G*1.82+r*2.16)+.054*Ci(G*3.83-r*1.28),Q=O(v),B=O(x);if(z(Q,B,.64+.25*Ci(.9*v+r),.64+.25*Ci(.9*x+r),"#e9fff9a1"),z(Q-.07,B-.07,.13,.13,"#fcfffff2"),!(_>150)){for(let G=0;G<2;G++){let Z=(r*.146+G*.5)%1,Y=(1-Z)*22,ne=se=>Y+.42*Ci(se*.44+r+G)+.95*tp(se*.19-r*.57+G)+.13*Ci(se*1.37-r),J=ne(v),W=ne(x),k=Na(1,Z*6,(1-Z)*8);z(J,W,1.04,1.04,"rgba(7,82,109,"+.46*k+")"),z(J-.36,W-.36,.82,.82,"rgba(197,247,238,"+.62*k+")"),z(J-.13,W-.13,.18+.22*ei(v),.18+.22*ei(x),"rgba(255,255,255,"+.87*k+")")}if(!(_>62)){i.beginPath();for(let G=0;G<(_<18?18:7);G++){let Z=v*23+G,Y=ei(Z+7)*1.67,ne=ei(Z-5),J=np(y,T,ne),W=np(S,M,ne)+J*(G%3?Y:.46+ei(Z+2)*22);if(W<0||W>t)continue;let k=np(g,A,ne)+Ci(Z+3*r)*J*.035;i.rect(W,k,.8+J*(.04+ei(Z*.32)*.23),.55+J*.021)}i.fillStyle="#f8ffff9f",i.fill()}}}function h(v){let{x,y:p,s:b,side:S,power:g,dx:y,ds:M,local:A}=v,T=e(x,p,b);if(!T||T[0]<-4*T[2]||T[0]>t+4*T[2]||T[1]<0)return;let _=A?26:9,w=[],E=[],R=[],C=[];for(let F=0;F<=_;F++){let L=F/_,z=L*L,O=.51-(1.07+g*.76)*z,Q=S*(-.18+L*(1.16+1.41*g)),B=e(x+M*Q+y*O,p,b-y*Q+M*O);if(!B)return;let[G,Z,Y]=B,ne=Math.pow(Ci(L*Math.PI),.74),J=Ci(21*L-r*11+v.k)*.029+Ci(53*L-16*r)*.018,W=g*Y*ne*(.82-.53*z+J),k=S*W*.35;E.push([G+k,Z+W*.2]),R.push([G,Z]),w.push([G+k,Z-W]),C.push([G+k*.55,Z-W*(.66+.12*tp(L*37-r*12))])}function I(F,L,z){i.beginPath(),i.moveTo(...F[0]);for(let O=1;O<=_;O++)i.lineTo(...F[O]);for(let O=_;O>=0;O--)i.lineTo(...L[O]);i.fillStyle=z,i.fill()}if(I(E,w,"#0c596b8c"),I(R,w,"#69cccda8"),I(C,w,"#edffffba"),!!A){i.beginPath();for(let F=1;F<_;F++){let[L,z]=w[F],O=T[2];for(let Q=0;Q<3;Q++){let B=ei(Q*_+F),G=.5+O*.035*B,Z=Ci(r*14+B*16)*.6,Y=L+S*O*Z*.14,ne=z+O*g*(Q*.12-Z*.24);i.moveTo(Y+G,ne),i.arc(Y,ne,G,0,2*Math.PI)}}i.fillStyle="#ffffff9f",i.fill()}}function d(v,x,p){if(!(!e||p<=0))for(let b of a){let{x:S,y:g,s:y,dx:M,ds:A,power:T,side:_,front:w,local:E,speed:R}=b,C=T*(w?1:.76),I=E?w?62:40:13,F=Na(w?3:4.2,.12*R),L=e(S,g,y);if(!(!L||L[0]<-5*L[2]||L[0]>t+5*L[2])){if(!w&&E)for(let z=0;z<3;z++){i.beginPath();for(let O=0;O<24;O++){let Q=y*.41+O*.38197,B=(Q-rc(Q)+z)*.333,G=O+rc(Q)-z+b.k*46,Z=_*(.08+C*(B*(1.33+ei(G))+.47*ei(G+2))),Y=e(S+A*Z-M*B*F,g+.05,y-M*Z-A*B*F);if(!Y||Y[1]>n+18)continue;let ne=C*Y[2]*(.023+.055*ei(G+3)),J=_*(.61+.28*ei(G+11));i.moveTo(Y[0]+ne*2*tp(J),Y[1]+ne*2*Ci(J)),i.ellipse(Y[0],Y[1],ne*2,ne*.72,J,0,2*Math.PI)}i.fillStyle=["#e0fffec9","#cbf8f68f","#e7fffe4d"][z],i.fill()}for(let z=0;z<2;z++){i.beginPath();for(let O=z;O<I;O+=2){let Q=r*(2.6+ei(O)*1.42)+O*.618+b.k*.31,B=Q-rc(Q),G=O*23+b.k*12+rc(Q)+b.i*41,Z=_*(.12+C*(.34+2.4*ei(G))*B),Y=(w?.41:.16)-F*B*(.51+.49*ei(G+1)),ne=C*(w?.4:.12)+C*(.37+ei(G+6))*B*(2.7-2.9*B),J=e(S+A*Z+M*Y,g+ne,y-M*Z+A*Y);if(!J)continue;let[W,k,se]=J;if(W<0||W>t||k>n||k<0)continue;let fe=ic(.43,se*(1-B)*C*(z?.031:.098)*(.48+.62*ei(G+3)));i.moveTo(W+fe,k),i.arc(W,k,fe,0,Math.PI*2)}i.fillStyle=z?"#ffffffcf":"#e5fafd70",i.fill()}}}}return{prepare:c,band:f,spray:d}}var{abs:co,cos:fo,sin:Ot,min:fi,max:Mn,PI:lr,random:Xi,floor:Tn}=Math,it="#10171d",pn="#37404a",Bt="#a6b0ac",ti="#fff4d4",bs="#ff4917",qm=Cs.map(i=>"#"+i.color.toString(16).padStart(6,"0")),ni=i=>{let e=Ot(i*834.127)*6173.54;return e-Tn(e)},Ym=["07","21","46","13","88"];function Zm(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=U=>"#"+(U.shockColor??vo[lc[n][U.model]]).toString(16).padStart(6,"0");function o(U,ae){let q=ae?1.06:1.23;l.drawImage(t,480*(n-1),280*(U.model+(ae?5:0)),480,280,-2.4*q,-2.65*q,4.8*q,2.8*q)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1}),c=Xm(l),u=new Image;u.src="road-art.png";let f=!1,m=0;i.replaceChildren(a);let h,d,v,x,p,b,S,g=0,y=!1,M,A,T,_=(U,ae,q,xe,le)=>{l.fillStyle=U,l.fillRect(ae,q,xe,le)};function w(U,...ae){l.beginPath(),l.moveTo(ae[0],ae[1]);for(let q=2;q<ae.length;q+=2)l.lineTo(ae[q],ae[q+1]);l.closePath(),l.fillStyle=U,l.fill()}function E(U,ae,...q){l.beginPath(),l.moveTo(q[0],q[1]);for(let xe=2;xe<q.length;xe+=2)l.lineTo(q[xe],q[xe+1]);l.lineWidth=ae,l.strokeStyle=U,l.stroke()}function R(U,ae,q,xe,le=xe){l.fillStyle=U,l.beginPath(),l.ellipse(ae,q,xe,le,0,0,2*lr),l.fill()}function C(U,ae,q,xe,le){l.save(),l.translate(ae,q),l.scale(xe/64,xe/64),l.fillStyle=le,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(U,0,0),l.restore()}function I(U,ae,...q){let xe=l.createLinearGradient(0,U,0,ae);return q.forEach((le,_e)=>xe.addColorStop(_e/(q.length-1),le)),xe}function F(){let U=document.createElement("canvas");U.width=U.height=96;let ae=U.getContext("2d");for(let q=0;q<44;q++){let xe=27+Xi()*42,le=27+Xi()*42,_e=6+Xi()*21,Se=ae.createRadialGradient(xe,le,0,xe,le,_e);Se.addColorStop(0,"#ffedc048"),Se.addColorStop(.6,"#ffcf8a20"),Se.addColorStop(1,"#ee994400"),ae.fillStyle=Se,ae.fillRect(xe-_e,le-_e,_e*2,_e*2)}return U}let L=F(),z=new Image;z.src="sky.webp";let O=new Image,Q=bu(),B,G,Z=1;O.onload=()=>{let U=document.createElement("canvas");U.width=U.height=512;let ae=U.getContext("2d");ae.drawImage(O,0,0,512,512);let q=ae.getImageData(0,0,512,512);for(let le=0;le<q.data.length;le+=4){let _e=127+(q.data[le+1]-174)*2;q.data[le]=q.data[le+1]=q.data[le+2]=_e}ae.putImageData(q,0,0),B=l.createPattern(U,"repeat");let xe=document.createElement("canvas");xe.width=xe.height=512;for(let le=0;le<q.data.length;le+=4){let _e=q.data[le]-127;q.data[le]=q.data[le+1]=q.data[le+2]=_e<0?0:255,q.data[le+3]=Math.min(120,Math.abs(_e)*1.45)}xe.getContext("2d").putImageData(q,0,0),G=l.createPattern(xe,"repeat")},O.src="sand.webp";function Y(){_(I(-d*.1,S+d*.015,"#216da4","#6ab6d9","#cde8e7","#ffeac5"),0,0,h,d);let U=h*.73-v*g*.26,ae=S-.23*d,q=l.createRadialGradient(U,ae,0,U,ae,d*.29);q.addColorStop(0,"#ffffed"),q.addColorStop(.13,"#fff5c882"),q.addColorStop(1,"#ffeed000"),_(q,0,0,h,d),R("#fffde7",U,ae,.034*d),_(I(S,S+.06*d,"#a1c9cf","#6ba1b1","#176687"),0,S,h,d);for(let xe=0;xe<3;xe++){let le=h*(.61-xe*.072)-v*g*.57;l.beginPath(),l.moveTo(0,S);for(let _e=0;_e<le+8;_e+=8){let Se=(_e-le)/d,we=Se*11+M.s*(8e-4+xe*5e-4)+xe*2.8,tt=(.155-.03*xe+.046*Ot(we)+.021*Ot(we*2.75)+.008*fo(we*8)+.004*Ot(we*15))*Oe(-Se*1.8,0,1);l.lineTo(_e,S-d*tt)}l.lineTo(le,S+d*.025),l.lineTo(0,S+d*.036),l.fillStyle=["#9daeb4","#827f87","#926c5b"][xe],l.fill()}_(I(S-.1*d,S+.025*d,"#ffdfb500","#ffe5ba56"),0,S-.1*d,h,.125*d)}function ne(){if(f&&!y)return Y();if(_(I(-d*.07,S+d*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,h,d),z.naturalWidth){let U=Mn(h*1.62,d*2.9),ae=U*z.naturalHeight/z.naturalWidth,q=y?.1+.04*Ot(M.s*.007):Oe(.08+g*.32,-.46,.46);l.drawImage(z,(h-U)*(.5+q),S-.844*ae,U,ae)}for(let U=0;U<3;U++){l.beginPath(),l.moveTo(0,d);for(let ae=0;ae<h+32;ae+=32){let q=ae/d+g*.83+(y?M.s*.007:M.x*.003);l.lineTo(ae,S+d*(.024*U+.023+.023*Ot(q*6+U*5)+.013*Ot(q*17+1.3*U)))}l.lineTo(h,d),l.fillStyle=["#da985e","#c18149","#e6a35c"][U],l.fill()}_(I(S-.13*d,S+.1*d,"#ffcc8c00","#ffd19a38","#ffc67500"),0,S-.13*d,h,.23*d)}function J(U,ae,q){if(y)return[h*.51+(q-M.s)*A,T+(M.y-ae)*A,A];let xe=q-p;if(xe<=.28)return null;let le=v/xe;return[h*.5+(U-x)*le-v*g,S+(b-ae)*le,le]}function W(U){return!M||U.s<M.s-2||U.s>M.s+240?null:J(U.x,U.y+2.91,U.s)?.slice(0,2)||null}function k(U){let ae=vt(U),q=tn(U);for(let xe of f?[-1]:[-1,1]){let le=ae+xe*q,[_e,Se,we]=J(le,De(le,U),U);_e<-we||_e>h+we||(_(it,_e-.072*we,Se-1.8*we,.144*we,1.8*we),_(ti,_e-.085*we,Se-1.56*we,.17*we,.38*we),_(bs,_e-.085*we,Se-1.84*we,.17*we,.31*we),U%48===0&&(_(it,_e-.04*we,Se-4.9*we,.08*we,3.46*we),w(bs,_e,Se-4.9*we,_e+xe*we,Se-4.75*we,_e+xe*we,Se-2.5*we,_e,Se-2.72*we),w(ti,_e,Se-4.26*we,_e+xe*we,Se-4.11*we,_e+xe*we,Se-3.46*we,_e,Se-3.61*we)))}}function se(U){let ae=vt(U),q=tn(U)+1,[xe,le,_e]=J(ae,De(ae,U),U);l.save(),l.translate(xe,le),l.scale(_e,_e),_(it,-q-.48,-9.8,q*2+.96,2.19),_(bs,-q-.48,-7.76,q*2+.96,.18);for(let Se of[-1,1]){_(it,Se*q-.48,-9.8,.96,11);for(let we=0;we<5;we++)_(bs,Se*q-.48,-7+we*1.54,.96,.66);for(let we=0;we<7;we++)for(let tt=0;tt<4;tt++)(we+tt)%2&&_(ti,Se*(q-.5*we)-.25,-9.8+tt*.51,.51,.51)}C(U===46?"DUST  RIOT":U===Vn?"FINISH":U/1e3+" KM",0,-8.12,1.71,ti),l.restore()}let fe=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],ge=!1;function Ee(U){let ae=vt(U),q=tn(U),xe=[],le=f?xo(U,m):-1/0,_e=we=>J(we,Mn(le,De(we,U)),U),Se=co(M.x-ae);for(let we of fe){let tt=co(we)<=16?we*q/16:we+Math.sign(we)*(q-16),Ae=ae+(co(we)===450?Math.sign(we)*Mn(450,Se+460):tt);xe.push(_e(Ae))}if(ge){let we=xe[22],tt=xe[0],Ae=[];for(let Be of[-1,1]){let Ye=[xe[11+Be*5]];for(let Ze=14;Ze<=246;Ze+=8){let Ie=ae+Be*Ze;Ye.push(_e(Ie))}Ye.push(Be<0?tt:we),Ae.push(Ye)}xe.bands=Ae}return xe}function pe(U,ae,q,xe,le,_e){let[Se,we,tt]=U[q],[Ae,Be,Ye]=ae[q];w(_e,Se+tt*xe,we,Se+tt*(xe+le),we,Ae+Ye*(xe+le),Be+.65,Ae+Ye*xe,Be+.65)}function D(U,ae,q,xe){let le=Ui(U),_e=vt(U),Se=De(_e,U+1)-De(_e,U),we=Oe((U-M.s)/270,0,.79);for(let Ae of ae.bands?[-1,0,1]:[-1]){let Be=Ae<0?ae:ae.bands[Ae],Ye=Ae<0?q:q.bands[Ae];for(let Ze=Ae<0&&ae.bands?6:0;Ze<(Ae<0&&ae.bands?16:Be.length-1);Ze++){let[Ie,Ve]=Be[Ze],[nt,ct]=Be[Ze+1],[at,on]=Ye[Ze],[N,te]=Ye[Ze+1];if(Mn(Ie,nt,at,N)<0||fi(Ie,nt,at,N)>h||fi(Ve,ct,on,te)>d)continue;let me=Ae<0&&Ze>=6&&Ze<16,he=nt===Ie?0:(ct-Ve)/(nt-Ie),oe=Oe(Se*-.54+he*.31+(me?-.135:.003)+.032*Ot(Ze*.83+U*.034)+.03*ni(U),-.3,.17),Fe="rgb("+Tn(236+oe*121+le*3)+","+Tn(166+oe*144+le*51+we*24)+","+Tn(93+oe*106+le*84+we*40)+")";if(f){let We=Oe((Ze-6)/5,0,1),Ke=oe*70+we*15;Fe="rgb("+Tn(242-57*We+Ke)+","+Tn(203-35*We+Ke)+","+Tn(148+3*We+Ke)+")"}w(Fe,Ie-.75,Ve-.35,nt+.75,ct-.35,N+.75,te+1,at-.75,on+1)}}if(B&&U-M.s<28&&ae[11][1]<d&&q[11][1]>0){let Ae=(ae[11][2]+q[11][2])*.5,Be=Mn(.2,q[11][1]-ae[11][1]);l.save(),l.beginPath();for(let[nt,ct]of ae)l.lineTo(nt,ct);for(let nt=q.length-1;nt>=0;nt--)l.lineTo(q[nt][0],q[nt][1]);l.clip(),Z>.72&&(l.globalCompositeOperation="overlay"),l.globalAlpha=.52*(1-Oe((U-M.s)/28,0,1));let Ye=h*.5-v*g-x%7*Ae,Ze=q[11][1]+U%7*Be,Ie=Ae*7/512,Ve=Be*7/512;l.translate(Ye,Ze),l.scale(Ie,Ve),_(Z>.72?B:G,-Ye/Ie,-Ze/Ve,h/Ie,d/Ve),l.restore()}if(U-M.s<95){for(let Ae of[8,11,14])for(let Be of[-1,1]){let Ye=1.02*Be+Ot(U*.023+Ae*.61)*.54;pe(ae,q,Ae,Ye,.42,"#64371f37"),pe(ae,q,Ae,Ye+.42,.081,"#ffe4a33f")}for(let Ae=0;Ae<(U-M.s<25?18:2);Ae++){let Be=7+Tn(ni(U*3+Ae)*9),[Ye,Ze,Ie]=ae[Be],Ve=ni(U+11*Ae)*3-.6;_(Ae%2?"#793c2833":"#ffe1a659",Ye+Ve*Ie,Ze,.11*Ie+.1,.022*Ie+.35)}}f&&c.band(U,xe);let tt=Oe((280-U+M.s)/92,0,1);if(l.globalAlpha=tt,U%5===0){let Ae=!f&&ni(U+3)>.5?1:-1,Be=_e+Ae*(tn(U)+1+ni(U+2)*18),[Ye,Ze,Ie]=J(Be,De(Be,U),U),Ve=Ie*(.22+ni(U)*1.25);Ye>-Ve&&Ye<h+Ve&&(R("#9f542a8c",Ye-Ve*.5,Ze,Ve*1.29,Ve*.18),w("#794736",Ye-Ve,Ze,Ye-.5*Ve,Ze-Ve*.71,Ye+Ve*.4,Ze-Ve*.82,Ye+Ve,Ze-.11*Ve,Ye+.47*Ve,Ze+Ve*.09),w("#c77d4f",Ye-.5*Ve,Ze-Ve*.71,Ye+.41*Ve,Ze-Ve*.83,Ye+Ve,Ze-.1*Ve,Ye-.03*Ve,Ze-.29*Ve))}U%16===0&&k(U),(U===46||U>0&&U<=Vn&&U%1e3===0)&&se(U),l.globalAlpha=1}let ce=[],de=[],Ce=0;function Me(U){for(let ae of U.list){let q=ce[ae.i]??={};ae.round>0&&q.round!==ae.round&&(q.fired=U.t),q.round=ae.round,q.age=ae.round&&!ae.reboot&&!ae.out?Mn(0,U.t-q.fired):1/0}}function Ue(U,ae,q,xe){if(!e||ae<8)return;let le=Tr(U.model),_e=le==="rocket",Se=le==="twin",we=ce[U.i].age,tt=Oa(U),Ae=U.ammo?tt===3?"#ffe955":tt===2?"#ff9222":"#a2edff":bs,Be=!_e&&we<.068?J(U.x+U.dx,U.y+1.91+U.dy,U.s+U.beam):null;for(let Ye of Se&&!y?[-1,1]:[0]){let Ze=!Ye||Ye===(U.round%2?1:-1),Ie=Ze?Mn(0,1-we/.103):0,Ve=y?1.04:q*.76+Ye*.99,nt=y?[-1.68,-1.56,-1.47,-1.48][n]:xe+(Se?.1:0);if(l.save(),l.translate(Ve,nt),y){if(E(it,.09,-.19,.32,.03,-.06,.49,.22),E(Bt,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Ie*.12,0),_e){_(it,-.21,-.227,1.4,.455),_(I(-.21,.2,Bt,pn,it),-.18,-.21,1.42,.42);for(let ct of[-.19,.16,.83,1.16])_(it,ct,-.25,.11,.5);for(let ct=0;ct<3;ct++)E("#ff9c22",.05,.39+ct*.14,.081,.5+ct*.14,-.081);_(Bt,1.2,-.24,.09,.48)}else{let ct=Se?.12:.19;_(it,-.22,-ct,.71,ct*2),_(Bt,-.19,-ct,.67,.036),_(it,.46,-ct*.42,.94,ct*.84),_(Bt,.59,-ct*.36,.8,.025);for(let at=0;at<5;at++)_(pn,.52+.086*at,-ct*.65,.05,ct*1.3);_(pn,1.29,-ct*.6,.19,ct*1.2);for(let at=0;at<4;at++)_("#c7934e",-.15+at*.069,-ct*.6,.042,ct)}_(Ae,.19,-.054,.057,.07),l.translate(_e?1.31:1.49,0)}else{let ct=Se?-.57*Ye:0;for(let at of[-1,1])E(it,.074,at*.063,0,ct+at*.086,.68),E(Bt,.021,at*.063,0,ct+at*.086,.68);if(l.translate(0,Ie*.082),_e){_(it,-.32,-.28,.64,.42),R(it,0,-.31,.24,.2),R(Bt,0,-.31,.203,.17),R(it,0,-.31,.165,.136),R(pn,0,-.11,.35,.31),R(Bt,0,-.11,.29,.265),R(it,0,-.11,.26,.233),R("#452621",0,-.11,.21,.179);for(let at=0;at<8;at++)R("#f6bd60",fo(at*lr/4)*.309,-.11+Ot(at*lr/4)*.273,.02);_(Ae,-.1,.071,.2,.039)}else{let at=Se?.124:.22;if(_(it,-.084,-.38,.168,.39),_(pn,-.11,-.43,.22,.118),_(Bt,-.108,-.43,.216,.025),_(it,-at,-.24,2*at,.41),_(pn,-at+.02,-.215,2*at-.04,.33),_(Bt,-at+.03,-.195,2*at-.06,.03),_(Ae,-at*.54,-.098,at*1.08,.046),!Se)for(let on=0;on<4;on++)_("#ddb45d",at+.01,-.15+on*.065,.101,.046)}l.translate(0,_e?-.51:-.435)}if(Ze&&we<.068){if(Be){let at=l.getTransform(),on=a.width/h;l.save(),l.setTransform(on,0,0,on,0,0),E("#ff7829c2",Se?3:5,at.e/on,at.f/on,Be[0],Be[1]),E("#fff9be",Se?1:2,at.e/on,at.f/on,Be[0],Be[1]),l.restore()}let ct=(_e?.44:Se?.19:.28)*(.66+Ie*.42);R("#ff862886",0,0,ct*1.32),R("#ffe05a",0,0,ct*.75),R(ti,0,0,ct*.46)}if(!_e&&Ze&&we<.28){let ct=we,at=Ye||1;l.translate(at*(.22+3*ct)*(y?-1:1),.4-3*ct+9*ct*ct),l.rotate(ct*29),_("#f1b954",-.069,-.027,.138,.054),_(ti,-.06,-.021,.1,.012)}l.restore()}}function ue(U,ae){let q=Ae=>J(U.rx+(U.ex-U.rx)*Ae,U.ry+(U.ey-U.ry)*Ae,U.rs+(U.es-U.rs)*Ae),xe=q(ae),le=q(Mn(0,ae-.07));if(!xe||!le)return;let[_e,Se,we]=xe;if(_e<-3*we||_e>h+3*we||Se<-3*we||Se>d+3*we)return;l.save();for(let Ae=10;Ae>0;Ae--){if(ae<Ae*.025)continue;let Be=q(ae-Ae*.025);if(!Be||Be[2]>d*.32)continue;let Ye=Be[2]*(.21+Ae*.065);l.globalAlpha=(11-Ae)*.066,l.drawImage(L,Be[0]-Ye,Be[1]-Ye,2*Ye,2*Ye)}l.globalAlpha=1,E("#ff622baf",Mn(2,we*.18),le[0],le[1],_e,Se),E("#fff496",Mn(1,we*.077),le[0],le[1],_e,Se),l.translate(_e,Se),l.rotate(Math.atan2(Se-le[1],_e-le[0]));let tt=Mn(we,10);l.scale(tt,tt),w(it,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),_(Bt,-.21,-.08,.33,.057),R("#ff782195",-.2,0,.25),R(ti,-.2,0,.105),l.restore()}function ve(U,ae){for(;Ce<U.spent.length;){let q=qn[U.spent[Ce++]];de.push({x:q.x,s:q.s,y:De(q.x,q.s),t:0})}for(let q of U.list){let xe=ce[q.i]??={};if(q.round&&q.rocketT>=0&&q.exploded!==q.round){let le=(U.t-q.rocketT)/.32;le>=0&&le<=1&&ue(q,le)}if(q.exploded&&q.exploded!==xe.exploded&&de.push({x:q.ex,y:q.ey,s:q.es,t:0}),xe.exploded=q.exploded,q.wreck&&xe.wreck!==q.wreck&&de.push({x:q.x,s:q.s,y:q.y,t:0,driver:!0}),q.det&&xe.det!==q.det&&de.push({x:q.tx,s:q.ts,y:q.ty,t:0}),q.use&&xe.use!==q.use&&q.used!==1&&de.push({x:q.ox,s:q.os,y:q.oy,t:0,kind:q.used}),q.used===1&&U.t-q.useT<.8){let le=Oe((U.t-q.useT)/.8,0,1),_e=J(q.ox+le*(q.tx-q.ox),q.oy+le*(q.ty-q.oy)+20*le*(1-le),q.os+le*(q.ts-q.os));_e&&(R(it,_e[0],_e[1],_e[2]*.24),R("#ff7821",_e[0],_e[1],_e[2]*.17))}xe.wreck=q.wreck,xe.det=q.det,xe.use=q.use}for(let q=de.length-1;q>=0;q--){let xe=de[q],le=xe.t+=ae,_e=xe.kind===3?4:xe.kind===2?.65:2.2;if(le>_e){de.splice(q,1);continue}let Se=J(xe.x,xe.y,xe.s);if(!Se)continue;let[we,tt,Ae]=Se;if(!(we<-6*Ae||we>h+6*Ae||Ae>d*.5)){if(l.save(),l.translate(we,tt),l.scale(Ae,Ae),l.globalAlpha=Oe((_e-le)*1.7,0,1),xe.kind===2)l.beginPath(),l.ellipse(0,0,22*le,4*le,0,0,lr*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let Be=0;Be<16;Be++){let Ye=(1+ni(23*Be))*fi(1,.2+4*le),Ze=fo(Be*2.4)*Ye*1.2,Ie=-Ye*(1+.6*Ot(Be))-le*2,Ve=l.createRadialGradient(Ze,Ie,0,Ze,Ie,Ye*1.8);!xe.kind&&le<.5+.18*ni(Be)?(Ve.addColorStop(0,"#fffadc"),Ve.addColorStop(.38,"#ffb911"),Ve.addColorStop(.72,"#fc4300bd")):(Ve.addColorStop(0,"#26242bd9"),Ve.addColorStop(.51,"#504b49b3")),Ve.addColorStop(1,"#52453700"),R(Ve,Ze,Ie,Ye*1.8)}if(xe.driver){l.translate(6*le,-1.3-Mn(0,le*(10-6*le))),l.rotate(le*6),E(it,.36,0,-.3,0,.37),R(Bt,0,-.57,.22);for(let Be of[-1,1])E(it,.145,0,-.21,Be*.52,-.36,Be*.73,.06),E(pn,.18,0,.27,Be*.32,.61,Be*.46,1.02)}}l.restore()}}}let Je=[[-.66,-1.045],[0,-.962],[.66,-1.045]],rt=[[0,-1.77],...Je.map(([U,ae])=>[U+.42,ae-.101])],V=U=>U<=0?0:U>=1?1:U*U*(3-2*U),P;function j(){let U=document.createElement("canvas");U.width=U.height=80;let ae=U.getContext("2d");for(let q=0;q<23;q++){let xe=19+ni(q+631)*42,le=19+ni(q+622)*42,_e=9+ni(q+618)*10,Se=ae.createRadialGradient(xe,le,0,xe,le,_e);Se.addColorStop(0,le<35?"#534e47ae":"#151418d4"),Se.addColorStop(.58,"#27242675"),Se.addColorStop(1,"#211d1f00"),ae.fillStyle=Se,ae.fillRect(xe-_e,le-_e,_e*2,_e*2)}return U}function H(U){let ae=U>1?.065:0,q=I(-.14,.145,...U>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);w(q,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-ae,-.16,.126,-.237,.126,-.29,.067),E("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let xe=-1;xe<=1;xe++){let le=.066*xe;E(it,.043,-.159,le-.014,.141,le-.014),E(Bt,.011,-.135,le+.01,.153,le+.01)}for(let xe of[-1,1]){_(U>1?"#71351a":"#0a3583",.206*xe-.024,-.101,.048,.202);for(let le of[-.075,.075])R(ti,.206*xe,le,.015)}U&&(R("#20141180",-.127,.007,.074,.063),E("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),E(ti,.012,-.2,-.13,-.098,-.03,-.138,.025))}let ie=[[.72,.81,-.25],[.65,.76,-.49],[.78,.84,-.53],[[.72,.76,-.65],[.84,.88,-.11],[1,1,0],[.81,.84,-.22],[.84,.88,-.11]]],$=[.72,.76,-.145],Te=(U,ae)=>U.services?.[ae.i]??(ae===M?U.service:null),be=[];function Re(U){for(let ae of U.list){let q=Te(U,ae);if(!q||ae.out||ae.reboot){be[ae.i]=null;continue}let xe=be[ae.i];(!xe||xe.job!==q)&&(xe=be[ae.i]={job:q,panels:q.damage.map(le=>({previous:le,lost:-10,fixed:-10}))});for(let le=0;le<3;le++){let _e=xe.panels[le],Se=q.damage[le];Se>=24&&_e.previous<24&&(_e.lost=q.clock),Se<_e.previous&&(_e.fixed=q.clock),_e.previous=Se}}}function K(U,ae,q){let{clock:xe,damage:le}=U,[_e,Se,we]=y?$:n===3?ie[3][ae.model]:ie[n],tt=ae!==M&&q*_e<17;l.save(),l.translate(0,we),l.scale(_e,Se);for(let Ae=0;Ae<3;Ae++){let[Be,Ye]=Je[Ae],Ze=le[Ae],Ie=be[ae.i].panels[Ae],Ve=Ae===0?-1:1,nt=Ze>=24?4:Ze>=16?3:Ze>=8?2:Ze?1:0,ct=xe-Ie.fixed,at=xe-Ie.lost;l.save(),l.translate(Be,Ye),l.lineJoin="round";let on=U.active&&U.panel===Ae;if(_("#07101b",-.311,-.153,.622,.306),on||ct<.29){let N=ct<.29?"#78ffbf":"#ffbd40";for(let te of[-1,1])E(N,.034,te*.2,-.16,te*.315,-.16,te*.315,.16,te*.2,.16)}if(tt){if(nt<4&&_(nt>1?pn:Bt,-.27,nt===3?-.26:-.11,.54,.22),nt>=2){P??=j();let N=(xe+5+Ae*.31+ae.i*.17)%1;l.globalAlpha=.3+.16*(nt-2),l.drawImage(P,-.5+Ve*N*.3,-.85-N*.64,1,1)}l.restore();continue}if(nt>=2){for(let N=-2;N<=2;N++)_(pn,.084*N-.024,-.126,.048,.248);E("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),E("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),R("#ff5c1488",0,0,.126+.03*Ot(xe*19),.084)}if(nt<4){l.save();let N=nt===3;l.translate(0,(N?-.144:nt===2?-.042:0)-.09*Mn(0,1-ct/.18)**2),l.rotate(Ve*(N?.46+.082*Ot(xe*27):nt===2?.108:0)),H(nt),l.restore()}if(nt>=2){P??=j();let N=.64+fi(1,ae.v/67)*.52;for(let te=0;te<9;te++){let me=(xe*N+8+te/9+Ae*.31+ae.i*.17)%1,he=.32+me*(.67+.21*nt),oe=(y?-.81-fi(2,ae.v*.037):Ae===1?-.33:Ve*.5)*me;l.save(),l.globalAlpha=(.176*(nt-1)+.08)*(1-me)**1.12,l.translate(Ve*.196+oe+me*.13*Ot(te*32+xe*6),-.055-me*(.91+nt*.32)),l.rotate(te*5.1+me*.8),l.drawImage(P,-he/2,-he/2,he,he),l.restore()}}if(at>=0&&at<.84){l.save(),l.globalAlpha=fi(1,(.84-at)*6),l.translate(Ve*at*(Ae===1?1.75:2.7),at*(6.3*at-3.8)),l.rotate(at*12*Ve);let N=1+at*1.6;l.scale(N,N*fo(at*16)),H(3),l.restore();for(let te=0;te<4;te++){let me=at*(te+1)*1.65;R(Bt,Ve*me*.8,at*at*7-me,.028)}}l.restore()}U.active&&!ae.done&&re(U),l.restore()}function re({elapsed:U,travel:ae,panel:q,hit:xe,from:le}){let[_e,Se]=rt[le+1],[we,tt]=rt[q+1],Ae=V(ae),Be=we-_e,Ye=tt-Se,Ze=le===-1?5:3,Ie=ae*Ze,Ve=Ot(Ie*2*lr)*.024,nt="#144dcc",ct="#eff7ff";l.save(),l.translate(_e+Be*Ae,Se+Ye*Ae),l.scale(.85,1),l.lineJoin=l.lineCap="round",R("#07102488",0,0,.44,.105);for(let he of[-1,1])for(let oe of[-1,1]){let Fe=he*oe>0?.5:0,We=Tn(Ie-Fe),Ke=(Ie-Fe-We)/.43,et=We<=0?0:We===Ze?1:V((We+Fe-.29)/Ze),dt=We<0?0:We>=Ze-1?1:V((We+Fe+.71)/Ze),pt=et+(dt-et)*V(Ke)-Ae,ft=We>=0&&We<Ze&&Ke<1?.085*Ot(lr*Ke)**2:0,Mt=fi(oe*(.36+.061*he)+pt*Be,(1.31-_e-Be*Ae)/.85),Ft=.096*he+pt*Ye-ft,en=oe*.386+pt*Be*.4,Gt=-.21+he*.069-ft*.55+xe*.029,Jt=[Ve,-.136,en,Gt,Mt,Ft];E(it,.085,...Jt),E(he<0?pn:Bt,.044,...Jt),E(he<0?Bt:ct,.042,en,Gt,en*.5+Mt*.5,(Gt+Ft)*.5),R(pn,en,Gt,.052),R(ct,en,Gt,.027),R(it,Mt,Ft,.068,.033),R(Bt,Mt,Ft-.018,.053,.02)}let at=.048*xe+.008*Ot(U*12),on=.268+.042*Ot(U*16),N=U%1.4;E(it,.022,.117,-.2,on,-.63+at);let te=N<.14||N>.24&&N<.35;te&&R("#ff520063",on,-.63+at,.094),R(te?"#ff4d08":"#611d11",on,-.63+at,.041),te&&R("#fff6ad",on,-.64+at,.022),l.save(),l.translate(Ve,at),l.rotate(Ve*3),_(it,-.142,-.27,.284,.208),_(nt,-.116,-.246,.232,.153),C("42",0,-.112,.142,ct);let me=I(-.467,-.23,ct,"#b9d3ec","#44546b");E(it,.25,-.114,-.341,.114,-.341),E(me,.21,-.114,-.35,.114,-.35),E(nt,.053,-.163,-.433,.163,-.433);for(let he of[-1,1]){let oe=he*.098,Fe=-.323;R(it,oe,Fe,.099),R("#56f1ff",oe,Fe,.066),R("#041023",oe,Fe,.042),R(ct,oe-.022,Fe-.019,.017)}if(l.restore(),E(it,.077,.13,-.18,.26,-.13,.172,.082),E(ct,.041,.13,-.18,.26,-.13,.172,.082),R(nt,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*xe),l.rotate(.97-1.24*xe),E("#663712",.06,.05,0,-.307,0),E("#ecbe7e",.038,.05,0,-.307,0),E("#10121a",.175,-.307,-.05,-.307,.05),E("#363b48",.139,-.307,-.051,-.307,.051),R("#171822",-.307,-.091,.082,.041),R(nt,0,0,.065),R(ct,0,-.023,.039,.023),l.restore(),xe>.88){for(let he=0;he<7;he++){let oe=he*.94,Fe=.11+.11*ni(he+Tn(U*24));E(he%2?ti:"#ff9c19",.025,-.5,.1,-.5+Fe*fo(oe),.1+Fe*Ot(oe))}R("#fff6c0",-.5,.1,.066)}l.restore()}function ye(U,ae){let[q,xe,le]=J(U.x,U.y,U.s),_e=qm[U.model],Se=De(U.x,U.s),we=J(U.x,Se,U.s);if(q<-4*le||q>h+4*le||xe<0||xe>d+4*le)return;l.save(),l.translate(...we.slice(0,2)),l.scale(le,le),l.globalAlpha=Oe(.71-(U.y-Se)*.11,.1,.7),R("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(q,xe),l.scale(le,le);let tt=Oe(U.roll,-.28,.28),Ae=U.model===2?.21:U.model===1||U.model===3?-.12:0,Be=Oe((U.vx/Mn(8,U.v)-g)*.58,-.33,.33),Ye=.27*U.land*Ot(U.land*14)+.025*Ot(U.s*1.9)-fi(.13,U.air*.7);for(let Ie of[-1,1]){l.save(),l.translate(Ie*1.24,-.53-tt*Ie),l.rotate(-tt*.55),_(it,-.34,-.45,.68,.96),_(pn,-.24,-.47,.49,.95);for(let Ve=0;Ve<10;Ve++){let nt=-.46+(U.s*.78+Ve*.1)%.98;w("#1a1a1e",-.35,nt,0,nt+.06,.35,nt,.35,nt+.064,0,nt+.117,-.35,nt+.064),E("#5f554a",.012,-.3,nt,0,nt+.06,.3,nt)}_("#c8995d6b",.26,-.41,.035,.82),l.restore(),E(it,.083,Ie*.35,-.45,Ie*1.29,-.51-tt*Ie,Ie*.67,-1.05),E(Bt,.033,Ie*.35,-.47,Ie*1.29,-.53-tt*Ie),E(it,.118,Ie*1.2,-.58-tt*Ie,Ie*.76,-1.25+Ye);for(let Ve=0;Ve<7;Ve++){let nt=Ve/7;E(Ve%3?s(U):Bt,.044,Ie*(1.14-.44*nt),-.58-tt*Ie*(1-nt)-nt*(.65-Ye),Ie*(1.25-.44*nt),-.65-tt*Ie*(1-nt)-nt*(.65-Ye))}}if(l.translate(0,Ye),l.rotate(-tt),n&&r){Ue(U,le,Be,n===1?-2.49:n===2?-2.02:U.model===0?-2.67:-2.31),o(U,!1),ae&&K(ae,U,le);for(let Ie of[-1,1]){let Ve=Ie*(n===1?.46:n===2?.164:.68);if(U.boost&&(w("#51e9ff",Ve-.09,-.81,Ve,.04+Ot(U.s)*.08,Ve+.09,-.81),w(ti,Ve-.05,-.81,Ve,-.32,Ve+.05,-.81)),U.ram>1.34&&U.dir===Ie){let nt=Ie*(1+2.6*Ot((1.8-U.ram)*6.82));_(pn,0,-.89,nt,.16),_(_e,nt-.19,-1.1,.38,.62)}}l.restore();return}let Ze=-1.88-Ae;Ue(U,le,Be,Ze-.07),_(it,-.88,-1.17,1.76,.74),w(_e,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),w("#112934",-.83,-1.27,Be-.69,Ze,Be+.69,Ze,.83,-1.27),w("#275063",Be-.67,Ze,Be+.4,Ze,-.78,-1.28);for(let Ie of[-1,1])if(E(it,.1,.86*Ie,-1.13,Be+Ie*.68,Ze),E(it,.065,-.66*Ie,-1.25,Be+Ie*.62,Ze),E(Bt,.019,.89*Ie,-1.21,Be+.71*Ie,Ze),_(it,Ie*.83-.2,-1.15,.4,.22),_("#ff2312",Ie*.83-.16,-1.11,.32,.105),_("#ffc477",Ie*.83-.14,-1.1,.25,.026),R(Bt,Ie*.6,-.71,.133),R(it,Ie*.6,-.71,.097),U.boost&&(w("#51e9ff",Ie*.69,-.7,Ie*.6,-.12+Ot(U.s)*.08,Ie*.49,-.7),w(ti,Ie*.65,-.7,Ie*.6,-.32,Ie*.55,-.7)),U.ram>1.34&&U.dir===Ie){let Ve=Ie*(1+2.6*Ot((1.8-U.ram)*6.82));_(pn,0,-.89,Ve,.16),_(_e,Ve-.19,-1.1,.38,.62)}_(it,-.54,-1.23,1.08,.39);for(let Ie=-4;Ie<=4;Ie++)_(Bt,Ie*.107-.014,-1.17,.029,.27);if(_(pn,-.84,-.61,1.68,.102),_(Bt,-.84,-.62,1.68,.028),_(it,Be-.82,Ze-.12,1.64,.17),_(_e,Be-.8,Ze-.099,1.6,.084),[1,3,4].includes(U.model)){for(let Ie of[-1,1])_(Ie===1?pn:it,Ie*.72,-1.64,.084,.33);_(it,-1.18,-1.76,2.36,.17),_(_e,-1.16,-1.75,2.32,.064)}_("#142535",-.28,-1.62,.56,.34),C(Ym[U.model],0,-1.33,.33,ti),E(Bt,.018,-.86,-1.37,-.22,-1.37),E("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Ie of[-1,1]){E(it,.032,Ie*.49,-.48,Ie*.79,-.78,Ie*1.11,-.78),E(Bt,.025,Ie*.53,-.48,Ie*.83,-.78),_("#e13a09",Ie*.84-.15,-1.04,.29,.032),_(pn,Be+Ie*.72-.06,Ze-.17,.12,.088);for(let Ve=0;Ve<4;Ve++)R(Bt,Ie*(.31+.08*Ve),-.53,.017)}if(E(it,.022,.82,-1.29,.97,-2.72),w(bs,.97,-2.72,1.51+Ot(U.s*.54)*.07,-2.49,.94,-2.38),U.model===0||U.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let Ie=I(-.5,.46,"#4f4842","#18181c","#352f2b");R(Ie,0,0,.49);for(let Ve=0;Ve<24;Ve++)l.rotate(lr/12),_(Ve%2?"#242429":"#393736",-.047,-.507,.093,.075);R(pn,0,0,.31),R(it,0,0,.253);for(let Ve=0;Ve<8;Ve++)l.rotate(lr/4),E(Bt,.023,0,0,0,.227);R("#676157",0,0,.112),R(it,0,0,.059);for(let Ve of[-1,1])E("#a0804e",.04,-.42,Ve*.41,.42,-Ve*.41);l.restore()}U.hit>.29&&(l.globalAlpha=.3,_("#ff5d0a",-.91,-1.26,1.82,.61)),ae&&(l.globalAlpha=1,K(ae,U,le)),l.restore()}function Xe(U,ae){let[q,xe,le]=J(U.x,U.y,U.s),_e=qm[U.model];l.save(),l.translate(q,xe),l.scale(le,le),l.rotate(-U.pitch);let Se=.42*U.land*Ot(U.land*14);for(let we of[-1,1]){let tt=1.45*we;E(it,.12,tt,-.58,we*.62,-1.29+Se);for(let Ae=0;Ae<7;Ae++)E(Ae%3?s(U):Bt,.06,tt-we*(Ae*.11),-.66-Ae*(.1-Se/7),tt-we*(Ae*.11+.11),-.51-Ae*(.1-Se/7))}l.save(),l.translate(0,Se),n&&r?o(U,!0):(w(it,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),w("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),E(it,.07,-.59,-1.96,.24,-1.34),w(_e,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),w(it,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),E(Bt,.06,-.91,-.69,.83,-.69),_(_e,-.86,-2.09,1.38,.092),_(ti,1.93,-1.2,.209,.122),_(bs,-1.91,-1.28,.14,.12),E(it,.026,-1.41,-1.14,-1.55,-2.93),w(bs,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),C(Ym[U.model],-.21,-.94,.41,ti)),Ue(U,le,0,0),ae&&!U.out&&!U.reboot&&K(ae,U,le),l.restore();for(let we of[-1,1]){l.save(),l.translate(we*1.45,-.56+fi(.1,U.air)),l.rotate(U.s*1.7),R(it,0,0,.58),R(pn,0,0,.47),R(it,0,0,.41),R(_e,0,0,.32),R(it,0,0,.27);for(let tt=0;tt<18;tt++)l.rotate(lr/9),_("#363338",-.079,-.61,.164,.08),tt%2===0&&E(Bt,.028,0,0,0,.26);R(_e,0,0,.088),l.restore()}l.restore()}let He=[],Ne=[];function Qe(U,ae){let q=U.land>.19&&U.land>(Ne[U.i]||0)+.035;if(Ne[U.i]=U.land,!ae||U.v<2||U.air>.06)return;let xe=co(U.s-M.s)<16,le=(1-Ui(U.s)*.52)*(.23+U.v/43+co(U.steer)*.6),_e=q?xe?95:13:Tn(Xi()+ae*(xe?122:25)*le);for(let Se=0;Se<_e;Se++){let we=Xi()>.5?1:-1,tt=xe&&Xi()<.69,Ae=(q?8.8:4.2*le)*Xi(),Be=U.x+we*1.23,Ye=U.s-1.38+Xi()*.39;f&&Be-vt(Ye)>qi(Ye,m)||He.push({x:Be,s:Ye,y:De(Be,Ye)+.15,vx:U.vx*.37+we*(1+Ae),vy:Ae*(tt?1:.38),vs:y?U.v*(q?.54:.34)-Xi()*5:-Xi()*3,t:0,r:tt?.014+Xi()*.045:.72+Xi()*.66,grit:tt})}}function ee(U){let ae=[];for(let q of He){if(q.t+=U,q.t>1.24||q.s<M.s-36||q.grit&&q.y<De(q.x,q.s))continue;q.x+=q.vx*U,q.y+=q.vy*U,q.s+=q.vs*U,q.vy-=U*(q.grit?9.81:1.25);let xe=J(q.x,q.y,q.s);if(!xe||q.s>M.s+164)continue;ae.push(q);let[le,_e,Se]=xe,we=Se*(q.r+(q.grit?0:q.t*2.51));_e-we>d||le+we<0||le-we>h||(q.grit?(l.globalAlpha=.8*(1-q.t/1.24),R("#8a441e",le,_e,fi(2.2,we*.47),fi(1.5,we*.3))):(l.globalAlpha=(1-q.t/1.24)**2*(y?.57:.42),l.drawImage(L,le-we,_e-we,2*we,2*we)))}He=ae,l.globalAlpha=1}function ke(U,ae){let q=Mn(0,U.y-De(U.x,U.s));A=fi(h/10.6,d/(7.25+.8*q)),T=d*(.68-.36*Oe(q/8,0,1)),S=d*.49-q*A*.29,ne();let xe=h/A;for(let le=Tn(U.s-xe);le<=U.s+xe;le++){let _e=J(U.x,De(U.x,le),le),Se=J(U.x,De(U.x,le+1),le+1),we=(_e[1]-Se[1])/A,tt=Oe(we*1.9,-.75,.75);w("rgb("+Tn(232+22*tt)+","+Tn(156+38*tt)+","+Tn(75+31*tt)+")",_e[0]-.6,_e[1],Se[0]+.6,Se[1],Se[0]+.6,d,_e[0]-.6,d),E("#ffdb8d",2,_e[0],_e[1],Se[0],Se[1]);for(let Ae=1;Ae<16;Ae++){let Be=ni(le+Ae*2.16);_(Ae%2?"#893d272c":"#ffcd7888",_e[0]+Be*A,_e[1]+(Se[1]-_e[1])*Be+ni(le*Ae*.06)*d*.44,A*.062,1.6)}}if(B){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let le=A*8/512,_e=U.s%8*A;l.translate(-_e,T),l.scale(le,le*.43),_(B,_e/le,0,h/le,(d-T)/(le*.43)),l.restore()}R("#59311d6e",h*.51,T+q*A,A*2.4,A*.092),Xe(U,ae)}function Ge(U){let ae=J(U.x,De(U.x,U.s),U.s);if(!ae)return;let[q,xe,le]=ae;if(q<-le*3||q>h+le*3||xe<-le*4)return;let _e={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[U.kind],Se=Oe((U.s-M.s)*.014,1,2.5);if(l.save(),l.translate(q,xe),l.scale(le,le),R("#491c1088",0,.04,1.45,.22),_e){_(_e+"33",-.49,-6,.98,5),_(it,-.8,-1.35,1.6,1.35);for(let we of[-1,1])_(pn,we*.66-.07,-1.33,.14,1.28),_(_e,we*.49-.035,-1.27,.07,1.16);_(_e,-.81,-1.3,1.62,.14),R(it,0,-2.4*Se,.75*Se),R(_e,0,-2.4*Se,.68*Se),C({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[U.kind],0,-2.09*Se,.87*Se,it)}else{if(U.kind==="tires")for(let we=0;we<3;we++)_(we===1?"#38373a":it,-.85,-.36*(we+1),1.7,.33),R(pn,0,-.36*(we+1),.85,.079);else if(U.kind==="barrel"){_("#a44129",-.56,-1.24,1.12,1.24),R(pn,0,-1.24,.56,.1);for(let we of[.3,.93])_(Bt,-.58,-we,1.16,.09)}else{_("#42342f",-1,-.94,2,.94),_(pn,-.66,-1.22,1,.42);for(let we=-3;we<=3;we++)_(Bt,we*.19,-.87,.06,.74)}w("#ffc756",0,-2.83*Se,.73*Se,-1.53*Se,-.73*Se,-1.53*Se),C("!",0,-1.71*Se,.91*Se,it)}l.restore()}function je(U){for(let ae of[-1,1]){let q=vt(U.s)+ae*tn(U.s),xe=J(q,De(q,U.s),U.s);if(!xe)continue;let[le,_e,Se]=xe;_(it,le-.12*Se,_e-4*Se,.24*Se,4*Se),_("#ffbb26",le-.65*Se,_e-4*Se,1.3*Se,2.3*Se);for(let we of[3.8,3])E(it,Se*.24,le-.54*Se,_e-(we-.52)*Se,le,_e-we*Se),E(it,Se*.24,le,_e-we*Se,le+.54*Se,_e-(we-.52)*Se)}}function ze(U,ae){if(U.t<ae.at||U.t-ae.at>4.35||ae.s<M.s-10||ae.s>M.s+160)return;let q=ua(U,ae),xe=q.age-1.35,le=J(q.tx,q.ty,-q.tz);if(le){let[Be,Ye,Ze]=le,Ie=2.6*Ze;if(Be+Ie>=0&&Be-Ie<=h&&Ye<d+2*Ze&&Ye>=0){if(l.save(),l.translate(Be,Ye),xe<0){let Ve=Mn(3,.25*Ie);R("#ff2d144d",0,0,Ie,Ve),l.lineWidth=Mn(2,.07*Ze),l.strokeStyle="#ff3d15",l.stroke(),R("#ffe15d22",0,0,Ie*(1-q.u),Ve*(1-q.u)),l.strokeStyle="#ffed96",l.stroke();let nt=Mn(Ze,10)*(1+.12*Ot(U.t*22));w("#fd3917",0,-2.6*nt,-nt,-.8*nt,nt,-.8*nt),C("!",0,-1.02*nt,1.3*nt,ti)}else{let Ve=Oe((3-xe)*2,0,1);l.globalAlpha=Ve,R("#e92e0e93",0,0,Ie,.24*Ie),R("#ffb30e9b",0,0,.8*Ie,.19*Ie);let nt=l.createRadialGradient(0,-.2*Ie,0,0,-.2*Ie,1.35*Ie);nt.addColorStop(0,"#ffdc47ed"),nt.addColorStop(.54,"#ff590698"),nt.addColorStop(1,"#ff440000"),_(nt,-1.35*Ie,-1.55*Ie,2.7*Ie,2.7*Ie);for(let ct=0;ct<22;ct++){let at=U.t*(1.39+ni(ct))+ct*.33,on=at-Tn(at),N=(ct/21-.5)*1.78*Ie,te=.12*Ie*Ot(ct*8.91),me=Ie*(1-on)*(.21+.07*ni(ct)),he=(.24+.68*Ot(on*lr)+Mn(0,.31-xe))*Ie,oe=Ot(ct*6.7+U.t*14)*.16*Ie,Fe=(We,Ke,et)=>{l.beginPath(),l.moveTo(N-Ke,te),l.quadraticCurveTo(N-1.1*Ke,te-.44*et,N+oe,te-et),l.quadraticCurveTo(N-.2*oe+1.72*Ke,te-.35*et,N+Ke,te),l.fillStyle=We,l.fill()};Fe("#ff570aca",me,he),Fe("#ffce28e8",me*.77,he*.65),Fe("#fff4cc",me*.55,he*.36),R("#ffe762",N+oe,te-he-on*Ie*.5,Mn(.6,.014*Ie))}}l.restore()}}if(xe>=0)return;let _e=J(q.x,q.y,-q.z);if(!_e)return;let[Se,we,tt]=_e,Ae=Mn(16,tt);for(let Be=5;Be>=1;Be--){if(q.age<Be*.032)continue;let Ye=ua(U,{...ae,at:ae.at+Be*.032}),Ze=J(Ye.x,Ye.y,-Ye.z);Ze&&R("#ff782487",Ze[0],Ze[1],Ae*(6-Be)*.046)}l.save(),l.translate(Se,we),l.scale(Ae,Ae),R("#ff531950",0,0,.58),R("#ffb52b",0,0,.33),l.rotate(q.age*15),_(it,-.135,-.18,.27,.44),_(it,-.06,-.34,.12,.18),_("#fefae7",-.106,-.067,.212,.18),R("#ff5212",0,-.39,.16,.27),R("#fff9bf",0,-.4,.098,.18),l.restore()}function Le(U,ae){let q=vt(U.s)+U.d*(tn(U.s)+U.q),xe=J(q,De(q,U.s),U.s);if(!xe)return;let[le,_e,Se]=xe;if(!(le<-Se*3||le>h+Se*3||_e<0||_e>d+Se*5)){if(l.save(),l.translate(le,_e),l.scale(-U.d*Se,Se),U.type===3){let we=U.hostile?"#f6421b":"#edb536";_(it,-.061,-4.88,.122,5),w(we,-.02,-4.84,-1.15,-4.49,-.88,-3.39,-1.17,-2.09,-.02,-2.35),E(it,.13,-.79,-3.29,-.5,-3.86,-.24,-3.29),U.hostile&&C("!",-.5,-2.67,.77,it);for(let tt=0;tt<3;tt++)R(it,0,-.24*tt-.15,.54,.15),_(pn,-.47,-.24*tt-.24,.92,.055)}else if(u.naturalWidth){let we=224/(U.type?43:60);if(R("#45241b88",-.25,.018,U.type?1.7:.63,U.type?.21:.093),l.drawImage(u,224*(U.seed%8),224*U.type,224,224,-.5*we,-.76*we,we,we),U.hostile){let tt=ae.throws?.find(Be=>Be.s===U.s+3),Ae=tt?m-tt.at:0;if(Ae>0&&Ae<.68){let Be=Math.sin((Ae/.68)**.65*lr)*1.6;E(it,.17,.18,-1.48,.18+.69*Ot(Be),-1.48-.69*fo(Be)),R(pn,.18+.69*Ot(Be),-1.48-.69*fo(Be),.11,.1)}}}l.restore()}}function st(U,ae,q){let xe=q===3?18:q===1?13.8:q===4?7.8:10.25,le=q===3?2.68:q===1?6.18:q===4?3.13:4.15;v=q===3?fi(h*1.66,d*2.18):fi(h*.89,d*.93)*(1-ae.v*.00155-ae.boost*.041),x=ae.x-xe*g,p=ae.s-xe;let _e=Oe(ae.pitch,-.25,.24)*.56;b=Mn(ae.y+le-_e*xe,De(x,p)+1.6),S=d*(q===3?.75:.787)-(b-ae.y)*v/xe,ne(),f&&c.prepare(U,ae,J,h,d);let Se=U.list.filter(Ae=>!Ae.out&&!Ae.reboot&&Ae.s>p+2.4&&Ae.s<M.s+278&&(!Ae.done||Ae===ae)).sort((Ae,Be)=>Ae.s-Be.s);if(!U.test){for(let Ae of Ts[+f].pieces){if(Ae.s>ae.s+275)break;Ae.s>p+1&&Se.push(Ae)}for(let Ae=ae.cursor;Ae<qn.length&&qn[Ae].s-ae.s<210;Ae++)U.spent.includes(Ae)||Se.push(qn[Ae]);if(!f)for(let[Ae,,Be]of Li){let Ye=Ae-Be*.57;Ye>ae.s-5&&Ye<ae.s+212&&Se.push({kind:"jump",s:Ye})}Se.sort((Ae,Be)=>Ae.s-Be.s)}ge=co(ae.x-vt(ae.s))>12;let we=Tn(ae.s+280),tt=Ee(we);for(let Ae=we-1;Ae>p+.29;Ae--){let Be=Ae-ae.s,Ye=Be>130?8:Be>60?4:Be>24?2:1;if(Z<.6&&Be>32&&(Ye*=2),Ae%Ye&&Ae!==46&&Ae%1e3&&Ae%16)continue;let Ze=Ee(Ae);for(D(Ae,tt,Ze,we),tt=Ze,we=Ae;Se.length&&Se[Se.length-1].s>=Ae;){let Ie=Se.pop(),Ve=Ie.kind?210:275;l.globalAlpha=Oe((Ve-Ie.s+ae.s)/72,0,1),typeof Ie.type=="number"?Le(Ie,U):Ie.kind==="jump"?je(Ie):Ie.kind?Ge(Ie):ye(Ie,Te(U,Ie)),l.globalAlpha=1}}}function xt(U,ae,q,xe){n=U.series||0,f=!!U.beach,m=U.t,h=innerWidth,d=innerHeight,Z=Q.sample(q);let le=fi(devicePixelRatio,1.6,2048/h)*Z;(a.width!==Tn(h*le)||a.height!==Tn(d*le))&&(a.width=Tn(h*le),a.height=Tn(d*le)),l.setTransform(le,0,0,le,0,0),M=ae,y=xe===2,g+=(Math.tan(ae.yaw*.89)-g)*(1-Math.exp(-q*11)),v=d*.91,l.save(),e&&Me(U),(U.services||U.service)&&Re(U),y?ke(ae,Te(U,ae)):st(U,ae,xe);for(let Se of U.list)!Se.out&&!Se.reboot&&(!y||Se===ae)&&co(Se.s-ae.s)<125&&Qe(Se,q);if(ee(q),f&&!y&&c.spray(U,ae,q),U.throws)for(let Se of U.throws)ze(U,Se);e&&ve(U,q);let _e=l.createRadialGradient(h*.5,d*.48,d*.25,h*.5,d*.48,Math.hypot(h,d)*.55);_e.addColorStop(0,"#06101d00"),_e.addColorStop(1,"#07101c55"),_(_e,0,0,h,d),l.restore()}function Zt(){Q.reset(),be.length=0,ce.length=de.length=Ce=0,g=0,He=[],Ne=[],M=null}return{draw:xt,project:W,reset:Zt}}var ip={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function Jm(i,e){let t=Zm(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let x of Object.keys(ip)){let p=s[x]=new Image;p.src=x+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(x){if(!l.length)for(let R=0;R<8;R++){let C=new Image;C.src="crawl-"+R+".webp?v=17",l.push(C)}let p=r.idx,b=r.time%1.4,S=b<.14||b>.24&&b<.35,g=0;r.deployed&&(r.done&&r.cheer>.05?g=89+Math.floor(r.time*11)%7:r.done?g=95:r.moving?g=o[p]+Math.floor(r.travel*(a[p]-o[p])):g=a[p]+(r.hit>.02?1+Math.round(r.hit*6):S?0:1)),l[Math.floor(g/12)]?.naturalWidth||(g=c);let y=l[Math.floor(g/12)];if(!y?.naturalWidth)return;c=g;let M=innerWidth,A=innerHeight,T=Math.min(Math.max(A,M*9/16),M*1.22),_=T*16/9,w=(M-_)*.5,E=A-T+Math.sin(x.s*.47)*A*.003;n.save(),n.setTransform(n.canvas.width/M,0,0,n.canvas.height/A,0,0),n.drawImage(y,g%3*864,Math.floor(g%12/3)*486,864,486,w,E,_,T),n.restore()}let f=Wm(i,r),m=e.sim.list.slice(1),h=null,d=1;function v(x,p,b){let S=r.mode==="eyes",g=r.mode==="drive";if(t.draw({...x,test:!0,list:g?x.list:m},p,b,g?0:4),f()){h=null;return}if(r.crew){r.marks=[],h=null,u(p);return}if(g){r.marks=[],h=null;return}let y=(S?"visor":"unit")+r.idx,M=s[y],A=innerWidth,T=innerHeight,_=Math.max(T,A*9/16),w=_*16/9,E=(A-w)*.5-(S?r.turn*A*.1:0),R=(T-_)*.5+Math.sin(p.s*.47)*T*.003+(S?r.look*T*.9:0);if(r.marks=ip[y].map(([I,F,L])=>[(E+w*I*.01)*100/A,(R+_*F*.01)*100/T,L]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/A,0,0,n.canvas.height/T,0,0),!M.naturalWidth){n.fillStyle="#101820",n.fillRect(A*.34,T*.4,A*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",A/2,T*.4+29),n.restore();return}let C=Math.round(r.hit*5);h!==y&&(d=0,h=y),d=Math.min(1,d+b*9),n.drawImage(M,C%2*800,Math.floor(C/2)*450,800,450,E,R+T*(1-d)*.028,w,_);for(let[I,[F,L]]of r.marks.entries())r.fix[I]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(F*A/100,L*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",F*A/100,L*T/100+6));n.restore()}return{draw:v,replay:t.reset,reset:t.reset}}function $m(i){let e,t,n,r,s,o=!1,a=0,l=1;function c(S){o=!!S,t&&!i&&t.gain.setTargetAtTime(o?0:.69,e.currentTime,.012)}function u(){!i||!i.bus||(e=i.ctx,t=i.bus,s=i.noise)}function f(){if(i){u();return}let S=globalThis.AudioContext||globalThis.webkitAudioContext;if(S){if(!e)try{e=new S({latencyHint:"interactive"});let g=e.createDynamicsCompressor();g.threshold.value=-13,g.knee.value=7,g.ratio.value=7,g.attack.value=.002,g.release.value=.095,t=e.createGain(),t.gain.value=0,t.connect(g).connect(e.destination);let y=(A,T)=>{let _=e.createBuffer(1,Math.round(A*e.sampleRate),e.sampleRate),w=_.getChannelData(0);for(let E=0;E<w.length;E++)w[E]=T(E/w.length);return _};s=y(2,()=>2*Math.random()-1);let M=(A,T)=>{let _=e.createBufferSource(),w=e.createBiquadFilter(),E=e.createGain();return E.gain.value=0,w.frequency.value=T,_.buffer=A,_.loop=!0,_.connect(w).connect(E).connect(t),_.start(),{gain:E.gain,rate:_.playbackRate,cut:w.frequency}};n=M(y(.32,A=>{let T=2*Math.PI*32*A+.105*Math.sin(A*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),r=M(s,830),c(o)}catch{e?.close().catch(()=>{}),e=t=null;return}e.state!=="running"&&e.resume().catch(()=>{})}}function m(S,g,y,M,A,T=0,_=0){if(!e||o||e.state!=="running")return;let w=e.currentTime+_,E=S==="bandpass",R=E?e.createBufferSource():e.createOscillator(),C=E?e.createBiquadFilter():R;E&&(R.buffer=s,R.connect(C)),C.type=S,C.frequency.setValueAtTime(g,w),C.frequency.exponentialRampToValueAtTime(y,w+A);let I=e.createGain(),F=e.createStereoPanner();F.pan.value=T,I.gain.setValueAtTime(0,w),I.gain.linearRampToValueAtTime(M,w+.002),I.gain.exponentialRampToValueAtTime(1e-4,w+A),C.connect(I).connect(F).connect(t),E?R.start(w,Math.random()):R.start(w),R.stop(w+A+.005)}function h(S,g,y,M,A=0,T=0,_=.084){if(!e||o||e.state!=="running")return;let w=e.currentTime+T,E=.965+Math.random()*.07,R=e.createGain(),C=e.createStereoPanner();R.connect(C).connect(t),C.pan.value=A,R.gain.setValueAtTime(1e-4,w),R.gain.linearRampToValueAtTime(_,w+.014),R.gain.exponentialRampToValueAtTime(_*.44,w+M*.68),R.gain.exponentialRampToValueAtTime(1e-4,w+M);for(let I of[1,2.06]){let F=e.createOscillator(),L=e.createGain();L.gain.value=I===1?1:.19,F.type=I===1?"sine":"triangle";let z=F.frequency;z.setValueAtTime(S*I*E,w),z.exponentialRampToValueAtTime(g*I*E,w+.38*M),z.exponentialRampToValueAtTime(y*I*E,w+M),F.connect(L).connect(R),F.start(w),F.stop(w+M+.01)}}function d(S){S==="out"?(m("bandpass",2200,420,.45,.13),h(490,1520,1190,.19,-.14,.042),h(1270,813,1880,.24,.15,.23)):S==="home"?h(1520,760,280,.35,.2):h(570,1040,640,.12,-.22,0,.054)}function v(S=0,g=0){if(!e||e.state!=="running")return;let y=e.currentTime,M=Math.min(1,Math.abs(S)/54);if(!i){let A=.54+1.29*M+.014*Math.sin(21*y)+.009*Math.sin(13*y);n.rate.setTargetAtTime(A,y,.06),n.cut.setTargetAtTime(205+M*610,y,.08),n.gain.setTargetAtTime(.069+.066*M,y,.05),r.cut.setTargetAtTime(460+M*1250,y,.12),r.gain.setTargetAtTime(.019+.245*M,y,.1)}if(g>.025&&y>=a){a=y+.28-.12*g,l*=-1;let A=.32*l,T=.38+.62*g;l>0&&h(620,920+Math.random()*440,490,.142,A,.014,.031*T),m("triangle",380+42*l,1130,.034*T,.175,A),m("bandpass",1220,3300,.094*T,.136,A),m("sine",413,191,.078*T,.088,A,.098),m("bandpass",3800,1840,.17*T,.074,A,.098)}}function x(){let S=.95+.1*Math.random();m("sine",157*S,47,.56,.174),m("bandpass",954,260,.48,.135),m("bandpass",2580,1080,.18,.068,.15);for(let[g,y,M,A]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])m("sine",g*S,g*S*.987,y,M,A);m("bandpass",3900,1560,.094,.079,-.22,.045),h(340,665,420,.1,.16,.073,.037)}function p(S){u();let g=(S-1)*.54;m("bandpass",4600,420,.51,.29,g),m("sawtooth",166,48,.078,.19,g,.024);for(let[y,M]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])m("sine",y,y*.82,.063,.23,g,M),m("bandpass",y*2,y,.21,.09,g,M)}function b(){h(890,1320,880,.112,-.17,.08),h(1080,1980,1680,.218,.15,.19)}return{start:f,update:v,hammer:x,success:b,mute:c,call:d,shear:p}}var{sin:Km,cos:a4}=Math;function jm(i){let e=new Rt,[t,n]=Yn[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,m,h,d,v,x){let p=new lt(new _n(f,m,h),new St({color:u,metalness:.62,roughness:.38}));return p.position.set(d,v,x),p.castShadow=p.receiveShadow=!0,e.add(p),p}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new Vt({color:16740373,transparent:!0,depthWrite:!1}),l=new lt(new Os(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,m){l.visible=m&&f<3,l.scale.setScalar(1+.056*Km(u*7)),a.color.setHex(f===3?5701083:m?16757270:16726018),a.opacity=m?.88+.12*a4(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((h,d)=>{h.rotation.y=Km(d*4)*(3-f)*.067,h.position.y=.047+.007*(3-f)})}}}var{sin:jr,cos:Qm,atan:rp,hypot:l4,exp:Gu,max:sp,min:op}=Math,Ri=i=>i<=0?0:i>=1?1:i*i*(3-2*i),ap=X;function eg(i){let e=_p([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=Ou(),r=Yn.map((B,G)=>jm(G)),s=new Rt;s.add(n.group,...r.map(B=>B.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,m=0,h=0,d=0,v=-1,x=0,p=0,b=0,S=!1,g=-1,y=0,M=0,A=0,T=0,_=0,w=Mp(o,t,i),E=[0,2,1];function R(B=!0){M=0,a=e.t=0,l=c=-10,v=-1,u=f=p=x=_=b=0,S=!1,w.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:B,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),A=-.11,T=-.675,t.s=38,t.hp=19,t.v=25,C(0)}function C(B){B<0||B>2||(M=0,v=-1,o.idx=B,h=A,d=T,m=a,f=.32+l4(Yn[B][0]-.11-A,Yn[B][1]+.36-T)*.71,x=a+f,o.turn=o.look=0)}function I(B){if(B==="demo"){R(!0);return}if(B==="restart"){R(!1);return}if(B==="standby"){R(!1),o.crew=!0,o.loop=1,u=0;return}if(B==="deploy"){if((o.demo||o.done)&&I("standby"),o.crew&&o.deployed){o.deployed=!1,M=0,v=-1,u=0,i.call?.("home");return}o.pilot&&(w.stop(),S=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,g=-1,o.look=o.turn=0,u=1,A=-.13,T=-.34,n.group.rotation.y=0,C(o.fix.findIndex(Z=>Z<3)),f=1.52,x=a+f,y=a,i.call?.("out");return}if(o.crew&&B!=="pilot"&&B!=="drive")return;if(B==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,w.init(),o.x=A,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&R(!1),o.pilot||w.init(),M=0,v=-1,u=1,w.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){B==="drive"?(w.stop(),o.mode="drive",n.group.visible=!1):B==="camera"?o.mode="eyes":B==="center"?w.center():B==="strike"&&o.mode==="eyes"&&w.strike();return}if(B==="strike"||B==="repair"){if(o.demo&&o.done&&R(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let Z=o.fix.findIndex(Y=>Y<3);if(Z<0)return;C(Z)}M=op(3-o.fix[o.idx],B==="repair"?3:M+1);return}if(B==="drive"){o.crew&&(o.pilot=!0,w.init(),w.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,M=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let G=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}G&&B!=="camera"&&(o.mode="eyes"),B==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(B==="left"||B==="right")&&C((o.idx+(B==="left"?2:1))%3),typeof B=="number"&&o.idx!==B&&C(B)}R();function F(B,G={}){a+=B,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?R(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=Ri((a-4.15)/.6)*(1-Ri((a-5.25)/.6)),(_===0&&a>5.72||_===1&&a>8.64)&&(_++,C(E[_]))):b=0;let Z=o.mode==="drive",Y=0;if(o.pilot)Z||(Y=w.walk(B,G,a,n));else{let k=o.crew&&o.deployed;k&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(C(o.fix.findIndex(ue=>ue<3)),f=1.06,x=a+f,i.call?.("move")),o.look+=((o.crew?0:G.look||b||0)-o.look)*(1-Gu(-B*9)),o.turn+=((o.crew?0:G.turn||0)-o.turn)*(1-Gu(-B*8)),u=Oe(u+(Z?-B:B)*1.38,0,1);let se=Yn[o.idx],fe=Oe((a-m)/f,0,1),ge=Ri(fe);A=h+(se[0]-.038-h)*ge,T=d+(se[1]+.36-d)*ge;let Ee=(!o.crew||k)&&!Z&&ge===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,pe=k?a>x+.24:o.demo?a>1.79&&a>x+.24:G.hit||M>0;Ee||(v=-1),Ee&&pe&&a-l>(k?.62:.354)&&o.fix[o.idx]<3&&v<0&&(v=a),v>=0&&a-v>=.127&&(v=-1,c=l=a,i.hammer(),M=sp(0,M-1),o.fix[o.idx]++,t.hp=op(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(S=!0,g=a));let D=v>=0?.88*Ri((a-v)/.127):1-Ri((a-c)/.276);o.busy=M>0||v>=0,o.hit=D,o.done=S,o.moving=ge<1||u<1,o.label=se[2],Y=o.moving?1:0;let ce=Ri(u),de=-.31+(T+.31)*ce,Ce=o.mode==="eyes"&&u>.8,Me=.102*(1-Ri((Math.abs(A)-.26)/.13))*(1-Ri((-de-1.03)/.22)),Ue=Ce?1.133+.063*(de+1.5)+Me+.012*Y*jr(24*a):Ua(A*ce,de);n.group.position.set(A*ce,Ue,de),o.travel=fe,o.cheer=k&&o.done?Ri((a-g-.28)*3)*(1-Ri((a-g-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!k&&(Y=0),n.group.visible=u>.015&&(!o.crew||k),n.group.scale.setScalar(sp(.01,ce)),n.update(a,D,Ce,Y,o.cheer,{progress:fe,dx:se[0]-.038-h,dz:se[1]+.36-d})}r.forEach((k,se)=>k.update(a,o.fix[se],se===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,Z&&!o.demo?(p=Oe(p+(G.steer||0)*B*7,-6.3,6.3),t.v=Oe(t.v+(G.gas?10:G.brake?-14:0)*B,12,39)):(p*=Gu(-B*1.5),t.v+=(25+2*jr(a*.85)-t.v)*(1-Gu(-B*1.5))),t.s+=B*t.v,o.distance=op(900,t.s-38);let ne=a%36,J=[p,-4.8,4.8,-4.4],W=[0,-35+ne*6,46-ne*4,28+ne*2];for(let k of e.list){let se=k.i;k.s=t.s+W[se],se&&(k.v=t.v+[0,6,-4,2][se]),k.x=vt(k.s)+J[se]+(se?.36*jr(a+se):0),k.y=De(k.x,k.s),k.yaw=rp(Yi(k.s))+(se||!Z?0:(G.steer||0)*.113),k.pitch=rp((De(k.x,k.s+1)-De(k.x,k.s-1))*.5),k.roll=rp((De(k.x+.9,k.s)-De(k.x-.9,k.s))*.556),k.vx=k.v*jr(k.yaw),k.steer=Oe(Yi(k.s+6)-Yi(k.s-6),-.5,.5)}i.update(t.v,Y*(Z?0:1))}let L=new ap,z=new ap,O=new ap;function Q(B,G,Z){let Y=Z.children[0];if(s.parent!==Y&&Y.add(s),Y.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let J=n.group.position;if(o.pilot){let W=jr(o.yaw),k=Qm(o.yaw),se=Qm(o.pitch);L.set(J.x-.065*W,J.y+.51,J.z+.065*k),z.set(L.x+W*se,L.y-jr(o.pitch),L.z-k*se)}else L.set(J.x,J.y+.51+.004*jr(a*19),J.z+.065),z.set(J.x+.032+.6*o.turn,J.y+.113+.455*o.look,J.z-.382);B.fov=70,B.near=.026}else if(o.crew){let J=o.deployed?Ri((a-y)/1.37):0,W=n.group.position,k=sp(0,.94-B.aspect)*1.85,se=W.x*J,fe=-1.06+(W.z+1.1)*J;L.set(se-1.43+.38*J+.15*jr(a*.71),2.39-.37*J+k*.39,fe-3.18+1.4*J-k),z.set(se*.89,1.43+J*.023,fe-.062),B.fov=35+k*7,B.near=.056}else if(o.mode==="drive")L.set(0,3.54,7.4),z.set(0,1.16,-7.8),B.fov=57,B.near=.14;else{let J=o.demo?1-Ri((a-.22)/2.04)+Ri((a-12.1)/2.6):.105,W=jr(a*.43)*.27;L.set(-1.71-1.7*J+W,2.03+.58*J,-3.33-2.72*J),z.set(-.075,1.395-.32*J,-1.03+.96*J),B.fov=37,B.near=.074}B.position.copy(Y.localToWorld(L)),G.copy(Y.localToWorld(z)),B.lookAt(G),B.updateProjectionMatrix(),B.updateMatrixWorld(),o.marks=r.map(({part:J})=>(O.set(0,.104,0),J.localToWorld(O).project(B),[(1+O.x)*50,(1-O.y)*50,O.z]))}return{sim:e,p:t,state:o,view:Q,update:F,act:I,bot:n}}var gt=i=>document.getElementById(i),Zu=[...document.querySelectorAll(".mark")],tg=[...document.querySelectorAll(".panelButton")],sc=new Set,uo=i=>sc.has(i),$u=$m(),sn=eg($u),Pe=sn.state,Wu=["Left intake","Nose plate","Right intake"],Ms=!1,cp=!1,fp=!1,po=!1,ws=!1,Xu=new URLSearchParams(location.search),c4=up(),cr=hp(gt,Pe,oc,Xu),mo,qu,Ju=!1,lp=0,Yu=0,Yt=(i,e)=>{gt(i).textContent!==String(e)&&(gt(i).textContent=e)};function oc(){if(!cp){cp=!0,Ms=!0;try{$u.start()}catch{Ms=!1}Yt("sound",Ms?"Sound on":"Sound off")}}function ho(){Ju||(Ju=!0,mo=Jm(gt("road"),sn),mo.reset(),qu?.dispose(),gt("quality").hidden=!0,Yt("renderer","Lite"))}function f4(){if(new URLSearchParams(location.search).has("lite"))return ho();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return ho();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return ho();i.addEventListener("webglcontextlost",ho),qu=new Dl({canvas:i,context:e,antialias:!1,alpha:!1}),qu.setSize(innerWidth,innerHeight,!1),mo=Hm(gt("road"),qu,sn),mo.reset(sn.sim)}catch{ho()}}function wn(i){oc(),ws=!1,Pe.crew&&i==="reset"?sn.act("standby"):Pe.crew&&i==="cycle"?sn.act("drive"):Pe.pilot&&i==="reset"?(sn.act("restart"),sn.act("pilot")):Pe.pilot&&typeof i=="number"?sn.act("strike"):i==="try"||i==="reset"?(sn.act("restart"),sn.act("camera"),i==="try"&&sn.act("repair")):i==="cycle"?sn.act(Pe.mode==="drive"?"camera":"drive"):typeof i=="number"?(Pe.mode==="drive"&&sn.act("camera"),sn.act(i),sn.act("repair")):sn.act(i),Yt("status",i==="demo"?"Replaying demo":i==="cycle"&&Pe.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+Wu[Pe.idx]:"Switching view")}gt("sound").onclick=()=>{if(!cp){oc();return}Ms=!Ms,$u.mute(!Ms),Yt("sound",Ms?"Sound on":"Sound off")};gt("deploy").onclick=()=>wn("deploy");gt("pilot").onclick=()=>wn("pilot");gt("replay").onclick=()=>wn("demo");gt("reset").onclick=()=>wn("reset");gt("eye").onclick=()=>wn("camera");gt("exit").onclick=()=>wn("cycle");gt("look").onclick=()=>{if(Pe.pilot)return wn("center");oc(),ws=!ws};var ng=-1/0;gt("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Pe.pilot||Pe.mode!=="eyes"||Pe.done||(i.preventDefault(),ng=performance.now(),wn("strike"))};gt("primary").onclick=i=>{i.detail&&performance.now()-ng<650||(Pe.crew?wn(Pe.done?"standby":"deploy"):Pe.pilot?wn(Pe.mode==="drive"?"pilot":Pe.done?"drive":"strike"):Pe.demo||Pe.mode==="drive"&&Pe.done?wn("try"):Pe.mode==="drive"?wn("camera"):Pe.done?wn("drive"):wn("repair"))};for(let i of[Zu,tg])i.forEach((e,t)=>e.onclick=()=>wn(t));gt("road").onclick=i=>{if(Pe.pilot||Pe.crew)return;if(Pe.demo){wn("try");return}if(Pe.mode==="drive"||Pe.done)return;if(ws){ws=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=Pe.idx;for(let[s,[o,a,l]]of(Pe.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?wn(r):wn("strike")};var Hu={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!Hu[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(sc.add(e),oc(),Pe.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&wn(t);return}if(Pe.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&wn(t);return}Pe.mode==="drive"&&["left","right"].includes(Hu[e])||Hu[e]&&wn(Hu[e])}});addEventListener("keyup",i=>sc.delete(i.code));addEventListener("blur",()=>{sc.clear(),cr.reset()});document.addEventListener("visibilitychange",()=>{fp=document.hidden,$u.mute(fp||!Ms),sc.clear(),cr.reset(),Yu=0});function u4(){let i;try{i=navigator.getGamepads?.()}catch{}let e=c4(i,Pe,wn),t=cr.axes;po=e.connected;let n=(l,c)=>Number(uo(l))-Number(uo(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:uo("Space")||e.hit,look:uo("KeyW")||uo("ArrowUp")||e.up||ws?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||uo("ArrowUp")||e.gas,brake:s>.23||uo("ArrowDown")||e.brake}}function h4(i){let e=cr.enabled;Yt("mode",i?"Manual drive":"Autodrive  /  "+(po?"Pad online":e?"Touch":"Manual bot")),Yt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=Pe.target>=0,n=i?"You have the wheel":Pe.done?"Armor restored":Pe.notice>0?Pe.feedback:Pe.label+"  \xB7  "+(t?Pe.fix[Pe.idx]+"/3  \xB7  In reach":Pe.pitch<=.32?"Look down":Pe.range<.45?"Step closer":"Follow the orange dots");Yt("status",n),Yt("help",i?e?"Move stick up for gas, down to brake":po?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Pe.done?"Take the wheel or reset to practice again":e?(cr.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":po?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),Yt("primary",i?"Pilot 42":Pe.done?"Drive":"Hammer"),gt("primary").disabled=!1,gt("primary").classList.toggle("armed",t&&!Pe.done&&!i),gt("primary").classList.toggle("swing",Pe.hit>.48),gt("eye").hidden=gt("stations").hidden=!0,gt("look").hidden=i,gt("exit").hidden=i||Pe.done,Yt("look","Center");let r=gt("pointer").style;r.left=50+Pe.x*53+"%",r.top=50+Pe.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Pe.yaw+"rad)",Yn.forEach(([s,o],a)=>{let l=gt("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Pe.fix[a]===3?"fixed":a===Pe.target?"hot":""}),gt("scope").hidden=i}function d4(){gt("scope").hidden=gt("stations").hidden=gt("eye").hidden=gt("look").hidden=!0,gt("exit").hidden=gt("reset").hidden=!1,gt("primary").disabled=!1;for(let i of Zu)i.hidden=!0;Yt("primary",Pe.done?"Reset track":Pe.deployed?"Recall 42":"Deploy 42"),Yt("exit","Drive"),Yt("view","42   /   Exterior"),Yt("mode","Autodrive  /  "+(Pe.deployed?Pe.done?"All clear":"Repairing":"Standby")),Yt("status",Pe.done?"42  /  Armor restored":Pe.deployed?Pe.label+"  \xB7  "+(Pe.moving?"Crawling":Pe.fix[Pe.idx]===3?"Repaired":Pe.fix[Pe.idx]+" / 3 hits"):"42 ready  /  "+(3-Pe.fix.filter(i=>i===3).length)+" panels left"),Yt("help",Pe.done?"Drive or reset the repair loop":po?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function p4(){let i=Pe.mode==="drive",e=Pe.mode==="eyes",t=Pe.fix.filter(r=>r===3).length;if(cr.refresh(),document.body.classList.toggle("crew",Pe.crew),gt("deploy").hidden=Pe.crew||Pe.done&&Pe.pilot,Yt("pilot","Pilot 42"),Yt("reset","Reset"),gt("pilot").hidden=Pe.pilot,gt("layout").hidden=!(Pe.pilot&&cr.enabled),gt("quality").href=Pe.pilot?"?lite=1&pilot=1"+(cr.enabled?"&layout="+cr.layout:""):Pe.crew?"?lite=1&crew=1":"?lite=1",Yt("hp",sn.p.hp),Yt("repaired",t+" / 3 repaired"),gt("bar").firstElementChild.style.cssText="width:"+sn.p.hp+"%;background:"+(Pe.done?"var(--mint)":"var(--orange)"),Yt("mph",Math.round(sn.p.v*2.237)),Yt("lap","Loop "+String(Pe.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Pe.distance)+" / 900 m"),Pe.crew){d4();return}if(Pe.pilot){gt("reset").hidden=!1,Yt("exit","Drive");for(let r of Zu)r.hidden=!0;h4(i);return}gt("scope").hidden=!0;let n=Pe.fix[Pe.idx]<3?Pe.idx:Pe.fix.findIndex(r=>r<3);Yt("mode",Pe.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),Yt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),Yt("status",Pe.done?"Armor restored":i?"You have the wheel":Pe.look>.55?"Road ahead":Pe.label+"   /   "+(Pe.moving?"Moving":Pe.fix[Pe.idx]===3?"Repaired":Pe.fix[Pe.idx]+" of 3 strikes")),Yt("help",Pe.demo?"Click Start repair to fix the first panel.":i?po?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Pe.done?"All panels repaired. Take the wheel or reset.":po?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),Yt("primary",Pe.demo||i&&Pe.done?"Start repair":i?"Pilot 42":Pe.done?"Drive":Pe.busy?"Repairing\u2026":"Repair "+Wu[n]),gt("primary").disabled=!!(Pe.busy&&!Pe.demo&&!i&&!Pe.done),gt("eye").hidden=i||Pe.demo,gt("look").hidden=!e||Pe.demo,gt("exit").hidden=i||Pe.done||Pe.demo,gt("reset").hidden=Pe.demo,gt("stations").hidden=Pe.demo||i||Pe.done,Yt("look",ws?"Look down":"Look up"),Yt("eye",e?"Exterior":"Bot view"),Yt("exit","Drive"),gt("primary").classList.remove("armed","swing"),tg.forEach((r,s)=>{r.textContent=Wu[s]+"  "+(Pe.fix[s]===3?"\u2713":Pe.fix[s]+"/3"),r.className="panelButton "+(Pe.fix[s]===3?"fixed":s===Pe.idx?"active":""),r.disabled=Pe.fix[s]===3}),Zu.forEach((r,s)=>{let[o,a,l]=Pe.marks?.[s]||[0,0,2];r.hidden=i||Pe.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Pe.fix[s]===3||Pe.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Pe.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Pe.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+Wu[s]))})}function ig(i){let e=Yu?(i-Yu)*.001:.016;if(Yu=i,!fp){Ju||(lp=e>.18?lp+1:0,(lp>=3||e>1.5)&&ho());let t=u4(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);sn.update(r,t),n-=r,(Pe.wrapped||Pe.time<.07)&&(ws=!1,mo.replay())}while(n>1e-5);try{mo.draw(sn.sim,sn.p,Math.min(e,.064),0)}catch(r){if(Ju)throw r;ho(),mo.draw(sn.sim,sn.p,.016,0)}p4(),gt("load").hidden=!0}requestAnimationFrame(ig)}Xu.has("pilot")||Xu.has("layout")?sn.act("pilot"):Xu.has("crew")&&sn.act("standby");gt("load").querySelector("a").href=Pe.pilot?"?lite=1&pilot=1"+(cr.enabled?"&layout="+cr.layout:""):Pe.crew?"?lite=1&crew=1":"?lite=1";f4();requestAnimationFrame(ig);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
