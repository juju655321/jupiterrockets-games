(()=>{function gp(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(p=>p?.connected),a=o.find(p=>/8bitdo|pro 2/i.test(p.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],p=>p.pressed||p.value>.52),u=p=>c[p]&&!i[p],f=t(a?.axes[0]),m=t(a?.axes[1]),h=t(a?.axes[2]),d=t(a?.axes[3]),v=c[14]?-1:c[15]?1:f,g=c[12]?-1:c[13]?1:m;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=v<-.65,c[18]=v>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:v,dy:g,pan:h,tilt:d,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function xp(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let g of u)g();a=null}for(let[g,p,_]of[["walk","dx","dy"],["aim","pan","tilt"]]){let M=function(){y=null,c[p]=c[_]=0,x.style.transform=""},E=function(T){if(y!==T.pointerId)return;let S=w.getBoundingClientRect(),b=S.width*.36,C=T.clientX-S.left-S.width/2,R=T.clientY-S.top-S.height/2,A=b/Math.max(b,Math.hypot(C,R));c[p]=C*A/b,c[_]=R*A/b,x.style.transform="translate("+C*A+"px,"+R*A+"px)"},w=i(g),x=w.firstElementChild,y;u.push(M),w.onpointerdown=T=>{y==null&&(T.preventDefault(),t(),y=T.pointerId,w.setPointerCapture?.(y),E(T))},w.onpointermove=E,w.onpointerup=w.onpointercancel=w.onlostpointercapture=T=>{T.pointerId===y&&M()}}let m=i("road");m.onpointerdown=g=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:g.pointerId,x:g.clientX,y:g.clientY},m.setPointerCapture?.(g.pointerId))},m.onpointermove=g=>{if(a?.id!==g.pointerId)return;let p=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(g.clientX-a.x)*p,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(g.clientY-a.y)*p)),a.x=g.clientX,a.y=g.clientY},m.onpointerup=m.onpointercancel=m.onlostpointercapture=g=>{a?.id===g.pointerId&&(a=null)};function h(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],h();try{localStorage.setItem("dust.repair.layout",o)}catch{}},h();let d="";function v(){let g=e.pilot?e.mode:"guided";d!==g&&(f(),d=g,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",g==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=g==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:v,reset:f,enabled:l,get layout(){return o}}}function yi(i,e){return 7+3.55*Math.sin(i*.013-e*.74+.6*Math.sin(i*.021+e*.22))+1.36*Math.sin(i*.047+e*1.09+1.1)+.64*Math.cos(i*.103-e*1.63)+.37*Math.sin(i*.28+e*1.52)}var _o=(i,e)=>-.055*yi(i,e),cc=`
 float swash(float s,float t){
  return 7.+3.55*sin(s*.013-t*.74+.6*sin(s*.021+t*.22))+
   1.36*sin(s*.047+t*1.09+1.1)+.64*cos(s*.103-t*1.63)+.37*sin(s*.28+t*1.52);
 }
 float waterY(float s,float t){return -.055*swash(s,t);}
`;function dg(i){let e=[347,1644,2303,3444,4754,5328,6388,7691,8526,9422,10770,11431],t=[];function n(r,s,o,a=!1){t.push({s:r,d:i?-1:s,n:o,hostile:a,seed:r*13+(s>0?1:0)})}n(22,-1,5),i||n(35,1,5),n(78,1,4),n(185,-1,5);for(let r=0;r<12;r++){let s=r*1e3,o=r%2?-1:1;r&&n(s+112,o,4);let a=r%3!==1;n(a?e[r]-3:s+321+r*79%127,-o,4+r%3,a),n(a?s+630+r*47%125:e[r]-3,o,3+r%4,!a),n(s+978,-o,6),i||n(s+965,o,4)}return t.sort((r,s)=>r.s-s.s)}var Cs=[!1,!0].map(i=>{let e=dg(i),t=[];for(let n of e){let{s:r,d:s,n:o,seed:a}=n;for(let l=0;l<o;l++)t.push({type:0,s:r+l*1.65,d:s,q:1.95+.45*Math.sin(l*17+a),seed:a+l,hostile:n.hostile&&!l});t.push({type:1,s:r-2.6,d:s,q:2.9,seed:a}),o>4&&t.push({type:1,s:r+o*1.65+1,d:s,q:2.75,seed:a+3}),t.push({type:3,s:r-.97,d:s,q:1.21,seed:a,hostile:n.hostile})}for(let n=0;n<147;n++){let r=62+n*81+n*17%31;e.some(s=>r>=s.s-8&&r<=s.s+16)||Math.abs(r-1e3*Math.round(r/1e3))<9||t.push({type:2,s:r,d:i||n%2?-1:1,q:1.72+n*23%14*.37,seed:n})}return{camps:e,pieces:t.sort((n,r)=>n.s-r.s),ambushes:e.filter(n=>n.hostile)}});var pg=["twin","heavy","rocket","twin","heavy"],Tr=i=>pg[i]||"twin";var vp=i=>Tr(i.model)==="rocket"?1:36;function ka(i){return Tr(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var mg=.127;var D4=.62+mg;var _p=[.521,.772,1.877,.688,1.892,1.33,.68],gg=[.353,.624,1.952,.63,1.963,1.01,.79],xg=[.545,1.012,1.95,.842,1.952,1.4,.65],vg=[.521,.958,2.062,.937,2.065,1.39,.91],bp=[.57,.816,1.963,.665,1.982,1.61,.79];function ts(i,e,t,n,r,s){let o=Math.cos(n),a=Math.sin(n),l=e-i*(o*1.123-a*1.48),c=t+i*(a*1.123+o*1.48),u=[0,e-i*(.021*o+.279*a),t+i*(.021*a-.279*o)],f=[[-.448*i,e,t],u,[.448*i,e,t]];return{size:i,offset:[0,l,c],angle:n,points:f,roof:r,tail:s}}var yg=ts(.78,1.109,-1.421,.061,2.36,_p),_g=ts(.78,1.041,-1.421,.199,2.21,_p),bg=ts(.69,1.354,-1.423,.222,2.48,gg),Mg=ts(.815,1.115,-1.501,.143,2.1,xg),yp=ts(.86,1.326,-1.506,.088,2.273,vg),wg=ts(.93,1.217,-1.48,.021,2.168,bp),Sg=ts(.93,1.217,-1.48,.021,2.168,[.595,.88,2.28,.683,2.322,1.12,.695]),Tg=ts(1,1.123,-1.48,0,2.1,bp);function Ar(i=3,e=2){return i===0?e===1||e===3?_g:yg:i===1?bg:i===2?Mg:[Sg,yp,Tg,wg,yp][e]}var fc=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var Ag=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Mp(i){return[i,...Ag.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var bo=[16735235,40959,16759809,16716581,13511935,63642];var Ps=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Sp=Mp(Ps),Vn=12e3;var{sin:vn,cos:Rs,abs:Ga,atan:nM,exp:iM,max:Eg,min:Ha}=Math,Be=(i,e,t)=>Eg(e,Ha(i,t));function ns(i){return i=Be(i,0,1),i*i*(3-2*i)}var Fi=i=>ns(Ha((i-3920)/260,(6110-i)/260)),rn=i=>9.64+.55*vn(i/131)+.32*vn(i/64)+Fi(i)*1.2-.79*ns(Ha((i-6e3)/250,(8050-i)/240)),Is=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],hc=new Float32Array(Vn+1);function wp(i){if(!i||i===Is.length-1)return 0;let[e,t]=Is[i],[n,r]=Is[i-1],[s,o]=Is[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Is.length;i++){let[e,t]=Is[i-1],[n,r]=Is[i],s=n-e,o=wp(i-1)*s,a=wp(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;hc[l]=t+(r-t)*ns(c)+c*(1-c)*(o*(1-c)-a*c)}}function mt(i){if(i<=0||i>=Vn)return 0;let e=Math.floor(i);return hc[e]+(i-e)*(hc[e+1]-hc[e])}var Zi=i=>(mt(i+2)-mt(i-2))*.25,Ui=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],uc=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],qn=[];function Li(i,e,t){qn.push({s:i,x:mt(i)+e,kind:t})}Li(65,-2.65,"nitro");Li(65,2.65,"shield");for(let i=0;i<Ui.length;i++){let[e]=Ui[i],t=i%2?1:-1,n=Ui[i+1]?.[0]??Vn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(Li(e+25,s,uc[i%3]),i%4===2&&Li(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);Li(o,-a,uc[(i+1)%3]),Li(o,a,uc[3+[2,3,1,0,1,3][i%6]])}i+1<Ui.length&&r>270&&Li(n-76,-t*(i%4===1?.25:2.8),uc[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;qn.every(t=>Ga(t.s-e)>14)&&Ui.every(t=>Ga(t[0]-e)>22)&&Li(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(qn.some(r=>Ga(r.s-n)<14)||Ui.some(r=>n>=r[0]-13&&n<r[0]+48))){Li(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Li(87,-1.2,"fury");Li(245,0,"fury");var Va=qn.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<Va.length;i++){let e=Math.round((Va[i]+Va[i-1])/2);if(!(Va[i]-Va[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(qn.some(r=>Ga(r.s-n)<18)||Ui.some(r=>n>=r[0]-15&&n<r[0]+70))){Li(n,0,"fury");break}}}qn.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var dc=new Float32Array(Vn+1);for(let[i,e,t]of Ui)for(let n=-t;n<=t;n++)dc[i+n]=e*.5*(1+Rs(n*Math.PI/t));function Cg(i){let e=Math.floor(i);return(i>0&&i<Vn?dc[e]+(i-e)*(dc[e+1]-dc[e]):0)+(1-Fi(i))*(3.5*vn(i*.011)+1.3*vn(i*.023)+.28*vn(i*.047))+.19*vn(i*.031)}var nh=!1;function Rg(i,e){nh=i.beach=!!e,i.throws=[],i.launched=0;for(let t of i.list)t.y=Ie(t.x,t.s);return i}function Ie(i,e){let t=i-mt(e),n=Ga(t);if(nh){if(t>=0)return-Ha(.99,t*.055);let d=ns((n-18)/66);return Ha(42,n)*.055+ns(n/12)*(.07*vn(e*.29+i*.43)+.05*vn(e*.087-i*.63))+d*(14+5*vn(i*.103+e*.037)+7*Rs(e*.057-i*.046)+1.8*vn(i*.53+e*.07))}if(n>=240)return 0;let r=1-Fi(e),s=0;if(n<84){s=Cg(e)+r*(t*.019*vn(e*.026)+.067*vn(e*.095+i*.22)+.028*Rs(e*.159-i*.16));let d=ns((n-rn(e)+1.1)/51);if(d&&(s+=d*(13+8*vn(e/48+i/26)+3*vn(i/11+e/17)+6*Rs(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*vn(.024*e-.013*i)+.15*vn(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Rs(e*.052+i*.017),l=.058*i-.019*e+.81*vn(.018*i+.027*e),c=vn(o+.24*Rs(2*o)+.065*vn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=vn(l*.73+vn(o)*1.23),m=1.1-1.09*Math.sqrt(f*f+.018),h=1.7+(.09+.91*r)*(u*(16.8+6.5*Rs(a))+5.2*vn(a*.73)+2.3*vn(.041*i+.023*e)+m*(2.3+2.8*u));return n<84?s+ns((n-20)/64)*(h-s):h*(1-ns((n-120)/120))}var Ig=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function Pg(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||Ig[i],model:n,bot:!e.name,x:s,s:r,y:Ie(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:vp({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Tp(i=[],e=!1){nh=!1;let t=e?1:Be(i.length,2,10),n=Array.from({length:t},(r,s)=>Pg(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),Rg({t:e?0:-3.2,test:e,list:n,spent:[]},!1)}var{sin:ih,cos:Dg,hypot:rh,abs:Ap,min:Wa,max:oh}=Math,Yn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],sh=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function Lg(i,e){let t=sh.findIndex(l=>l[0]>=e),[n,r]=sh[t-1],[s,o]=sh[t],a=Be((.39-Ap(i))*10,0,1)*Be(Wa(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*oh(0,1-Ap(e-.11)*6)}function Ep(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=Wa(2,r+1))}function c(u,f,m,h){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Be(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let d=ih(i.yaw),v=Dg(i.yaw),g=f.dx||0,p=f.dy||0,_=.78*u/oh(1,rh(g,p)),w=Be(i.z+_*(d*g+v*p),-1.66,1.52),x=.58-.16*Be(Wa(w+.44,1.53-w)*3,0,1),y=Be(i.x+_*(v*g-d*p),-x,x),M=Wa(1,rh(y-i.x,w-i.z)/_);i.x=y,i.z=w,i.moving=M>.03,i.notice-=u;let E=y+d*.364+v*.038,T=w-v*.364+d*.038,S=1/0;for(let[b,[C,R]]of Yn.entries()){let A=rh(C-E,R-T);i.fix[b]<3&&A<S&&(S=A,i.idx=b)}return i.target=S<=.198&&i.pitch>.32?i.idx:-1,i.label=Yn[i.idx][2],i.range=S,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=Wa(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:oh(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*M*ih(24*m)+.003*ih(m*19),h.group.position.set(y,Lg(y,w)+i.bob,w),h.group.rotation.y=-i.yaw,h.group.scale.setScalar(1),h.group.visible=!0,h.update(m,i.hit,!0,M),M}return{init:o,stop:a,center:s,strike:l,walk:c}}var o0=0,Hh=1,a0=2;var Tl=1,l0=2,mr=3,er=0,Hn=1,St=2,Or=0,Bs=1,di=2,Wh=3,Xh=4,c0=5,fs=100,f0=101,u0=102,h0=103,d0=104,p0=200,m0=201,g0=202,x0=203,Wc=204,Xc=205,v0=206,y0=207,_0=208,b0=209,M0=210,w0=211,S0=212,T0=213,A0=214,wf=0,Sf=1,Tf=2,Os=3,Af=4,Ef=5,Cf=6,Rf=7,If=0,E0=1,C0=2,zr=0,R0=1,I0=2,P0=3,D0=4,L0=5,U0=6,F0=7;var qh=300,Ys=301,Zs=302,ta=303,Pf=304,Al=306,un=1e3,cs=1001,hr=1002,hi=1003,N0=1004;var El=1005;var Xt=1006,Df=1007;var dn=1008,Yh=1008,tr=1009,Zh=1010,Jh=1011,na=1012,Lf=1013,gr=1014,nr=1015,ia=1016,Uf=1017,Ff=1018,ra=1020,$h=35902,Kh=35899,jh=1021,Qh=1022,si=1023,Vo=1026,sa=1027,xr=1028,Nf=1029,Cl=1030,Bf=1031;var Of=1033,Rl=33776,Il=33777,Pl=33778,Dl=33779,zf=35840,kf=35841,Vf=35842,Gf=35843,Hf=36196,Wf=37492,Xf=37496,qf=37808,Yf=37809,Zf=37810,Jf=37811,$f=37812,Kf=37813,jf=37814,Qf=37815,eu=37816,tu=37817,nu=37818,iu=37819,ru=37820,su=37821,ou=36492,au=36494,lu=36495,cu=36283,fu=36284,uu=36285,hu=36286;var ol=2300,qc=2301,Gc=2302,Fh=2400,Nh=2401,Bh=2402;var B0=3200,O0=3201;var du=0,z0=1,ir="",Kt="srgb",zs="srgb-linear",al="linear",en="srgb";var Ns=7680;var Oh=519,k0=512,V0=513,G0=514,ed=515,H0=516,W0=517,X0=518,q0=519,Yc=35044,Rt=35048;var td="300 es",Qi=2e3,ll=2001;var Fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cp=1234567,nl=Math.PI/180,Go=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function nd(i,e){return(i%e+e)%e}function Ug(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Fg(i,e,t){return i!==e?(t-i)/(e-i):0}function il(i,e,t){return(1-t)*i+t*e}function Ng(i,e,t,n){return il(i,e,1-Math.exp(-t*n))}function Bg(i,e=1){return e-Math.abs(nd(i,e*2)-e)}function Og(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vg(i,e){return i+Math.random()*(e-i)}function Gg(i){return i*(.5-Math.random())}function Hg(i){i!==void 0&&(Cp=i);let e=Cp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wg(i){return i*nl}function Xg(i){return i*Go}function qg(i){return(i&i-1)===0&&i!==0}function Yg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),m=o((e-n)/2),h=s((n-e)/2),d=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*f,l*m,a*c);break;case"YZY":i.set(l*m,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*m,a*u,a*c);break;case"XZX":i.set(a*u,l*d,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*d,a*c);break;case"ZYZ":i.set(l*d,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Js={DEG2RAD:nl,RAD2DEG:Go,generateUUID:Lr,clamp:Ct,euclideanModulo:nd,mapLinear:Ug,inverseLerp:Fg,lerp:il,damp:Ng,pingpong:Bg,smoothstep:Og,smootherstep:zg,randInt:kg,randFloat:Vg,randFloatSpread:Gg,seededRandom:Hg,degToRad:Wg,radToDeg:Xg,isPowerOfTwo:qg,ceilPowerOfTwo:Yg,floorPowerOfTwo:Zg,setQuaternionFromProperEuler:Jg,normalize:Qt,denormalize:ji},Ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],m=s[o+0],h=s[o+1],d=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=m,e[t+1]=h,e[t+2]=d,e[t+3]=v;return}if(f!==v||l!==m||c!==h||u!==d){let g=1-a,p=l*m+c*h+u*d+f*v,_=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let y=Math.sqrt(w),M=Math.atan2(y,p*_);g=Math.sin(g*M)/y,a=Math.sin(a*M)/y}let x=a*_;if(l=l*g+m*x,c=c*g+h*x,u=u*g+d*x,f=f*g+v*x,g===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],m=s[o+1],h=s[o+2],d=s[o+3];return e[t]=a*d+u*f+l*h-c*m,e[t+1]=l*d+u*m+c*f-a*h,e[t+2]=c*d+u*h+a*m-l*f,e[t+3]=u*d-a*f-l*m-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),m=l(n/2),h=l(r/2),d=l(s/2);switch(o){case"XYZ":this._x=m*u*f+c*h*d,this._y=c*h*f-m*u*d,this._z=c*u*d+m*h*f,this._w=c*u*f-m*h*d;break;case"YXZ":this._x=m*u*f+c*h*d,this._y=c*h*f-m*u*d,this._z=c*u*d-m*h*f,this._w=c*u*f+m*h*d;break;case"ZXY":this._x=m*u*f-c*h*d,this._y=c*h*f+m*u*d,this._z=c*u*d+m*h*f,this._w=c*u*f-m*h*d;break;case"ZYX":this._x=m*u*f-c*h*d,this._y=c*h*f+m*u*d,this._z=c*u*d-m*h*f,this._w=c*u*f+m*h*d;break;case"YZX":this._x=m*u*f+c*h*d,this._y=c*h*f+m*u*d,this._z=c*u*d-m*h*f,this._w=c*u*f-m*h*d;break;case"XZY":this._x=m*u*f-c*h*d,this._y=c*h*f-m*u*d,this._z=c*u*d+m*h*f,this._w=c*u*f+m*h*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],m=n+a+f;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,m=Math.sin(t*u)/c;return this._w=o*f+this._w*m,this._x=n*f+this._x*m,this._y=r*f+this._y*m,this._z=s*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new X,Rp=new mn,wt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],m=n[2],h=n[5],d=n[8],v=r[0],g=r[3],p=r[6],_=r[1],w=r[4],x=r[7],y=r[2],M=r[5],E=r[8];return s[0]=o*v+a*_+l*y,s[3]=o*g+a*w+l*M,s[6]=o*p+a*x+l*E,s[1]=c*v+u*_+f*y,s[4]=c*g+u*w+f*M,s[7]=c*p+u*x+f*E,s[2]=m*v+h*_+d*y,s[5]=m*g+h*w+d*M,s[8]=m*p+h*x+d*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,m=a*l-u*s,h=c*s-o*l,d=t*f+n*m+r*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=f*v,e[1]=(r*c-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=m*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new wt;function id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Y0(){let i=Ho("canvas");return i.style.display="block",i}var Ip={};function Wo(i){i in Ip||(Ip[i]=!0,console.warn(i))}function Z0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Pp=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dp=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $g(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===en&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(r.r=ko(r.r),r.g=ko(r.g),r.b=ko(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ir?al:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:al,toXYZ:Pp,fromXYZ:Dp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:en,toXYZ:Pp,fromXYZ:Dp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var zt=$g();function Ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ko(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mo,Zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mo===void 0&&(Mo=Ho("canvas")),Mo.width=e.width,Mo.height=e.height;let r=Mo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Mo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ur(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ur(t[n]/255)*255):t[n]=Ur(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kg=0,Xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ch(r[o].image)):s.push(ch(r[o]))}else s=ch(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jg=0,fh=new X,$n=class i extends Fr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=cs,r=cs,s=Xt,o=dn,a=si,l=tr,c=i.DEFAULT_ANISOTROPY,u=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Lr(),this.name="",this.source=new Xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=qh;$n.DEFAULT_ANISOTROPY=1;var Zt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],m=l[1],h=l[5],d=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-m)<.01&&Math.abs(f-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,x=(h+1)/2,y=(p+1)/2,M=(u+m)/4,E=(f+v)/4,T=(d+g)/4;return w>x&&w>y?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=M/n,s=E/n):x>y?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=M/r,s=T/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=E/s,r=T/s),this.set(n,r,s,t),this}let _=Math.sqrt((g-d)*(g-d)+(f-v)*(f-v)+(m-u)*(m-u));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(f-v)/_,this.z=(m-u)/_,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends Fr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new $n(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Xo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends Jc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cl=class extends $n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hi,this.minFilter=hi,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends $n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hi,this.minFilter=hi,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ji):Ji.fromBufferAttribute(s,o),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),gc.subVectors(this.max,Xa),wo.subVectors(e.a,Xa),So.subVectors(e.b,Xa),To.subVectors(e.c,Xa),is.subVectors(So,wo),rs.subVectors(To,So),Ds.subVectors(wo,To);let t=[0,-is.z,is.y,0,-rs.z,rs.y,0,-Ds.z,Ds.y,is.z,0,-is.x,rs.z,0,-rs.x,Ds.z,0,-Ds.x,-is.y,is.x,0,-rs.y,rs.x,0,-Ds.y,Ds.x,0];return!uh(t,wo,So,To,gc)||(t=[1,0,0,0,1,0,0,0,1],!uh(t,wo,So,To,gc))?!1:(xc.crossVectors(is,rs),t=[xc.x,xc.y,xc.z],uh(t,wo,So,To,gc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Er=[new X,new X,new X,new X,new X,new X,new X,new X],Ji=new X,mc=new dr,wo=new X,So=new X,To=new X,is=new X,rs=new X,Ds=new X,Xa=new X,gc=new X,xc=new X,Ls=new X;function uh(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ls.fromArray(i,s);let a=r.x*Math.abs(Ls.x)+r.y*Math.abs(Ls.y)+r.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),u=n.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Qg=new dr,qa=new X,hh=new X,pr=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qa.subVectors(e,this.center);let t=qa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(qa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qa.copy(e.center).add(hh)),this.expandByPoint(qa.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cr=new X,dh=new X,vc=new X,ss=new X,ph=new X,yc=new X,mh=new X,qo=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cr.copy(this.origin).addScaledVector(this.direction,t),Cr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){dh.copy(e).add(t).multiplyScalar(.5),vc.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(dh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(vc),a=ss.dot(this.direction),l=-ss.dot(vc),c=ss.lengthSq(),u=Math.abs(1-o*o),f,m,h,d;if(u>0)if(f=o*l-a,m=o*a-l,d=s*u,f>=0)if(m>=-d)if(m<=d){let v=1/u;f*=v,m*=v,h=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;else m=-s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;else m<=-d?(f=Math.max(0,-(-o*s+a)),m=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+m*(m+2*l)+c):m<=d?(f=0,m=Math.min(Math.max(-s,-l),s),h=m*(m+2*l)+c):(f=Math.max(0,-(o*s+a)),m=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+m*(m+2*l)+c);else m=o>0?-s:s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(dh).addScaledVector(vc,m),h}intersectSphere(e,t){Cr.subVectors(e.center,this.origin);let n=Cr.dot(this.direction),r=Cr.dot(Cr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(s=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(s=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-m.z)*f,l=(e.max.z-m.z)*f):(a=(e.max.z-m.z)*f,l=(e.min.z-m.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cr)!==null}intersectTriangle(e,t,n,r,s){ph.subVectors(t,e),yc.subVectors(n,e),mh.crossVectors(ph,yc);let o=this.direction.dot(mh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,e);let l=a*this.direction.dot(yc.crossVectors(ss,yc));if(l<0)return null;let c=a*this.direction.dot(ph.cross(ss));if(c<0||l+c>o)return null;let u=-a*ss.dot(mh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,m,h,d,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,m,h,d,v,g)}set(e,t,n,r,s,o,a,l,c,u,f,m,h,d,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=m,p[3]=h,p[7]=d,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ao.setFromMatrixColumn(e,0).length(),s=1/Ao.setFromMatrixColumn(e,1).length(),o=1/Ao.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let m=o*u,h=o*f,d=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+d*c,t[5]=m-v*c,t[9]=-a*l,t[2]=v-m*c,t[6]=d+h*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*u,h=l*f,d=c*u,v=c*f;t[0]=m+v*a,t[4]=d*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-d,t[6]=v+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*u,h=l*f,d=c*u,v=c*f;t[0]=m-v*a,t[4]=-o*f,t[8]=d+h*a,t[1]=h+d*a,t[5]=o*u,t[9]=v-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*u,h=o*f,d=a*u,v=a*f;t[0]=l*u,t[4]=d*c-h,t[8]=m*c+v,t[1]=l*f,t[5]=v*c+m,t[9]=h*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,h=o*c,d=a*l,v=a*c;t[0]=l*u,t[4]=v-m*f,t[8]=d*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+d,t[10]=m-v*f}else if(e.order==="XZY"){let m=o*l,h=o*c,d=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=m*f+v,t[5]=o*u,t[9]=h*f-d,t[2]=d*f-h,t[6]=a*u,t[10]=v*f+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e2,e,t2)}lookAt(e,t,n){let r=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),os.crossVectors(n,_i),os.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),os.crossVectors(n,_i)),os.normalize(),_c.crossVectors(_i,os),r[0]=os.x,r[4]=_c.x,r[8]=_i.x,r[1]=os.y,r[5]=_c.y,r[9]=_i.y,r[2]=os.z,r[6]=_c.z,r[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],m=n[9],h=n[13],d=n[2],v=n[6],g=n[10],p=n[14],_=n[3],w=n[7],x=n[11],y=n[15],M=r[0],E=r[4],T=r[8],S=r[12],b=r[1],C=r[5],R=r[9],A=r[13],I=r[2],L=r[6],U=r[10],G=r[14],B=r[3],Q=r[7],z=r[11],H=r[15];return s[0]=o*M+a*b+l*I+c*B,s[4]=o*E+a*C+l*L+c*Q,s[8]=o*T+a*R+l*U+c*z,s[12]=o*S+a*A+l*G+c*H,s[1]=u*M+f*b+m*I+h*B,s[5]=u*E+f*C+m*L+h*Q,s[9]=u*T+f*R+m*U+h*z,s[13]=u*S+f*A+m*G+h*H,s[2]=d*M+v*b+g*I+p*B,s[6]=d*E+v*C+g*L+p*Q,s[10]=d*T+v*R+g*U+p*z,s[14]=d*S+v*A+g*G+p*H,s[3]=_*M+w*b+x*I+y*B,s[7]=_*E+w*C+x*L+y*Q,s[11]=_*T+w*R+x*U+y*z,s[15]=_*S+w*A+x*G+y*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],m=e[10],h=e[14],d=e[3],v=e[7],g=e[11],p=e[15];return d*(+s*l*f-r*c*f-s*a*m+n*c*m+r*a*h-n*l*h)+v*(+t*l*h-t*c*m+s*o*m-r*o*h+r*c*u-s*l*u)+g*(+t*c*f-t*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+p*(-r*a*u-t*l*f+t*a*m+r*o*f-n*o*m+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],m=e[10],h=e[11],d=e[12],v=e[13],g=e[14],p=e[15],_=f*g*c-v*m*c+v*l*h-a*g*h-f*l*p+a*m*p,w=d*m*c-u*g*c-d*l*h+o*g*h+u*l*p-o*m*p,x=u*v*c-d*f*c+d*a*h-o*v*h-u*a*p+o*f*p,y=d*f*l-u*v*l-d*a*m+o*v*m+u*a*g-o*f*g,M=t*_+n*w+r*x+s*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=_*E,e[1]=(v*m*s-f*g*s-v*r*h+n*g*h+f*r*p-n*m*p)*E,e[2]=(a*g*s-v*l*s+v*r*c-n*g*c-a*r*p+n*l*p)*E,e[3]=(f*l*s-a*m*s-f*r*c+n*m*c+a*r*h-n*l*h)*E,e[4]=w*E,e[5]=(u*g*s-d*m*s+d*r*h-t*g*h-u*r*p+t*m*p)*E,e[6]=(d*l*s-o*g*s-d*r*c+t*g*c+o*r*p-t*l*p)*E,e[7]=(o*m*s-u*l*s+u*r*c-t*m*c-o*r*h+t*l*h)*E,e[8]=x*E,e[9]=(d*f*s-u*v*s-d*n*h+t*v*h+u*n*p-t*f*p)*E,e[10]=(o*v*s-d*a*s+d*n*c-t*v*c-o*n*p+t*a*p)*E,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*h-t*a*h)*E,e[12]=y*E,e[13]=(u*v*r-d*f*r+d*n*m-t*v*m-u*n*g+t*f*g)*E,e[14]=(d*a*r-o*v*r-d*n*l+t*v*l+o*n*g-t*a*g)*E,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*m+t*a*m)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,m=s*c,h=s*u,d=s*f,v=o*u,g=o*f,p=a*f,_=l*c,w=l*u,x=l*f,y=n.x,M=n.y,E=n.z;return r[0]=(1-(v+p))*y,r[1]=(h+x)*y,r[2]=(d-w)*y,r[3]=0,r[4]=(h-x)*M,r[5]=(1-(m+p))*M,r[6]=(g+_)*M,r[7]=0,r[8]=(d+w)*E,r[9]=(g-_)*E,r[10]=(1-(m+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ao.set(r[0],r[1],r[2]).length(),o=Ao.set(r[4],r[5],r[6]).length(),a=Ao.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$i.copy(this);let c=1/s,u=1/o,f=1/a;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=u,$i.elements[5]*=u,$i.elements[6]*=u,$i.elements[8]*=f,$i.elements[9]*=f,$i.elements[10]*=f,t.setFromRotationMatrix($i),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Qi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),m=(t+e)/(t-e),h=(n+r)/(n-r),d,v;if(l)d=s/(o-s),v=o*s/(o-s);else if(a===Qi)d=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ll)d=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Qi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),m=-(t+e)/(t-e),h=-(n+r)/(n-r),d,v;if(l)d=1/(o-s),v=o/(o-s);else if(a===Qi)d=-2/(o-s),v=-(o+s)/(o-s);else if(a===ll)d=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ao=new X,$i=new Dt,e2=new X(0,0,0),t2=new X(1,1,1),os=new X,_c=new X,_i=new X,Lp=new Dt,Up=new mn,Nn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],m=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Up.setFromEuler(this),this.setFromQuaternion(Up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var fl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},n2=0,Fp=new X,Eo=new mn,Rr=new Dt,bc=new X,Ya=new X,i2=new X,r2=new mn,Np=new X(1,0,0),Bp=new X(0,1,0),Op=new X(0,0,1),zp={type:"added"},s2={type:"removed"},Co={type:"childadded",child:null},gh={type:"childremoved",child:null},kt=class i extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Nn,n=new mn,r=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new wt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis(Np,e)}rotateY(e){return this.rotateOnAxis(Bp,e)}rotateZ(e){return this.rotateOnAxis(Op,e)}translateOnAxis(e,t){return Fp.copy(e).applyQuaternion(this.quaternion),this.position.add(Fp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Np,e)}translateY(e){return this.translateOnAxis(Bp,e)}translateZ(e){return this.translateOnAxis(Op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bc.copy(e):bc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(Ya,bc,this.up):Rr.lookAt(bc,Ya,this.up),this.quaternion.setFromRotationMatrix(Rr),r&&(Rr.extractRotation(r.matrixWorld),Eo.setFromRotationMatrix(Rr),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zp),Co.child=e,this.dispatchEvent(Co),Co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s2),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zp),Co.child=e,this.dispatchEvent(Co),Co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,i2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,r2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),m=o(e.skeletons),h=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),h.length>0&&(n.animations=h),d.length>0&&(n.nodes=d)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};kt.DEFAULT_UP=new X(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new X,Ir=new X,xh=new X,Pr=new X,Ro=new X,Io=new X,kp=new X,vh=new X,yh=new X,_h=new X,bh=new Zt,Mh=new Zt,wh=new Zt,Dr=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ki.subVectors(e,t),r.cross(Ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ki.subVectors(r,t),Ir.subVectors(n,t),xh.subVectors(e,t);let o=Ki.dot(Ki),a=Ki.dot(Ir),l=Ki.dot(xh),c=Ir.dot(Ir),u=Ir.dot(xh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let m=1/f,h=(c*l-a*u)*m,d=(o*u-a*l)*m;return s.set(1-h-d,d,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pr.x),l.addScaledVector(o,Pr.y),l.addScaledVector(a,Pr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return bh.setScalar(0),Mh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,n),wh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(bh,s.x),o.addScaledVector(Mh,s.y),o.addScaledVector(wh,s.z),o}static isFrontFacing(e,t,n,r){return Ki.subVectors(n,t),Ir.subVectors(e,t),Ki.cross(Ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Ir.subVectors(this.a,this.b),Ki.cross(Ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ro.subVectors(r,n),Io.subVectors(s,n),vh.subVectors(e,n);let l=Ro.dot(vh),c=Io.dot(vh);if(l<=0&&c<=0)return t.copy(n);yh.subVectors(e,r);let u=Ro.dot(yh),f=Io.dot(yh);if(u>=0&&f<=u)return t.copy(r);let m=l*f-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ro,o);_h.subVectors(e,s);let h=Ro.dot(_h),d=Io.dot(_h);if(d>=0&&h<=d)return t.copy(s);let v=h*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Io,a);let g=u*d-h*f;if(g<=0&&f-u>=0&&h-d>=0)return kp.subVectors(s,r),a=(f-u)/(f-u+(h-d)),t.copy(r).addScaledVector(kp,a);let p=1/(g+v+m);return o=v*p,a=m*p,t.copy(n).addScaledVector(Ro,o).addScaledVector(Io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function Sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=nd(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Sh(o,s,e+1/3),this.g=Sh(o,s,e),this.b=Sh(o,s,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=J0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}copyLinearToSRGB(e){return this.r=ko(e.r),this.g=ko(e.g),this.b=ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return zt.workingToColorSpace(Jn.copy(this),e),Math.round(Ct(Jn.r*255,0,255))*65536+Math.round(Ct(Jn.g*255,0,255))*256+Math.round(Ct(Jn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Jn.copy(this),t);let n=Jn.r,r=Jn.g,s=Jn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Kt){zt.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,n=Jn.g,r=Jn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Mc);let n=il(as.h,Mc.h,t),r=il(as.s,Mc.s,t),s=il(as.l,Mc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new st;st.NAMES=J0;var o2=0,Oi=class extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Bs,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==er&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wc&&(n.blendSrc=this.blendSrc),this.blendDst!==Xc&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Cn=new X,wc=new Ye,a2=0,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=nr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yc&&(e.usage=this.usage),e}};var ul=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hl=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},l2=0,Ni=new Dt,Th=new kt,Po=new X,bi=new dr,Za=new dr,Fn=new X,gt=class i extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(id(e)?hl:ul)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new wt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,n){return Ni.makeTranslation(e,t,n),this.applyMatrix4(Ni),this}scale(e,t,n){return Ni.makeScale(e,t,n),this.applyMatrix4(Ni),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];bi.setFromBufferAttribute(s),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Za.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(bi.min,Za.min),bi.expandByPoint(Fn),Fn.addVectors(bi.max,Za.max),bi.expandByPoint(Fn)):(bi.expandByPoint(Za.min),bi.expandByPoint(Za.max))}bi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Fn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Fn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Fn.fromBufferAttribute(a,c),l&&(Po.fromBufferAttribute(e,c),Fn.add(Po)),r=Math.max(r,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new X,l[T]=new X;let c=new X,u=new X,f=new X,m=new Ye,h=new Ye,d=new Ye,v=new X,g=new X;function p(T,S,b){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,b),m.fromBufferAttribute(s,T),h.fromBufferAttribute(s,S),d.fromBufferAttribute(s,b),u.sub(c),f.sub(c),h.sub(m),d.sub(m);let C=1/(h.x*d.y-d.x*h.y);isFinite(C)&&(v.copy(u).multiplyScalar(d.y).addScaledVector(f,-h.y).multiplyScalar(C),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-d.x).multiplyScalar(C),a[T].add(v),a[S].add(v),a[b].add(v),l[T].add(g),l[S].add(g),l[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,S=_.length;T<S;++T){let b=_[T],C=b.start,R=b.count;for(let A=C,I=C+R;A<I;A+=3)p(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let w=new X,x=new X,y=new X,M=new X;function E(T){y.fromBufferAttribute(r,T),M.copy(y);let S=a[T];w.copy(S),w.sub(y.multiplyScalar(y.dot(S))).normalize(),x.crossVectors(M,S);let C=x.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,C)}for(let T=0,S=_.length;T<S;++T){let b=_[T],C=b.start,R=b.count;for(let A=C,I=C+R;A<I;A+=3)E(e.getX(A+0)),E(e.getX(A+1)),E(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,h=n.count;m<h;m++)n.setXYZ(m,0,0,0);let r=new X,s=new X,o=new X,a=new X,l=new X,c=new X,u=new X,f=new X;if(e)for(let m=0,h=e.count;m<h;m+=3){let d=e.getX(m+0),v=e.getX(m+1),g=e.getX(m+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,h=t.count;m<h;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,m=new c.constructor(l.length*u),h=0,d=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let p=0;p<u;p++)m[d++]=c[h++]}return new _t(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let m=c[u],h=e(m,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,m=c.length;f<m;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let m=0,h=f.length;m<h;m++)u.push(f[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vp=new Dt,Us=new qo,Sc=new pr,Gp=new X,Tc=new X,Ac=new X,Ec=new X,Ah=new X,Cc=new X,Hp=new X,Rc=new X,lt=class extends kt{constructor(e=new gt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Cc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Ah.fromBufferAttribute(f,e),o?Cc.addScaledVector(Ah,u):Cc.addScaledVector(Ah.sub(t),u))}t.add(Cc)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(s),Us.copy(e.ray).recast(e.near),!(Sc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Sc,Gp)===null||Us.origin.distanceToSquared(Gp)>(e.far-e.near)**2))&&(Vp.copy(s).invert(),Us.copy(e.ray).applyMatrix4(Vp),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,m=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=m.length;d<v;d++){let g=m[d],p=o[g.materialIndex],_=Math.max(g.start,h.start),w=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let x=_,y=w;x<y;x+=3){let M=a.getX(x),E=a.getX(x+1),T=a.getX(x+2);r=Ic(this,p,e,n,c,u,f,M,E,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let g=d,p=v;g<p;g+=3){let _=a.getX(g),w=a.getX(g+1),x=a.getX(g+2);r=Ic(this,o,e,n,c,u,f,_,w,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=m.length;d<v;d++){let g=m[d],p=o[g.materialIndex],_=Math.max(g.start,h.start),w=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let x=_,y=w;x<y;x+=3){let M=x,E=x+1,T=x+2;r=Ic(this,p,e,n,c,u,f,M,E,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let g=d,p=v;g<p;g+=3){let _=g,w=g+1,x=g+2;r=Ic(this,o,e,n,c,u,f,_,w,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function c2(i,e,t,n,r,s,o,a){let l;if(e.side===Hn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===er,a),l===null)return null;Rc.copy(a),Rc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rc);return c<t.near||c>t.far?null:{distance:c,point:Rc.clone(),object:i}}function Ic(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Tc),i.getVertexPosition(l,Ac),i.getVertexPosition(c,Ec);let u=c2(i,e,t,n,Tc,Ac,Ec,Hp);if(u){let f=new X;Dr.getBarycoord(Hp,Tc,Ac,Ec,f),r&&(u.uv=Dr.getInterpolatedAttribute(r,a,l,c,f,new Ye)),s&&(u.uv1=Dr.getInterpolatedAttribute(s,a,l,c,f,new Ye)),o&&(u.normal=Dr.getInterpolatedAttribute(o,a,l,c,f,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new X,materialIndex:0};Dr.getNormal(Tc,Ac,Ec,m.normal),u.face=m,u.barycoord=f}return u}var _n=class i extends gt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],m=0,h=0;d("z","y","x",-1,-1,n,t,e,o,s,0),d("z","y","x",1,-1,n,t,-e,o,s,1),d("x","z","y",1,1,e,n,t,r,o,2),d("x","z","y",1,-1,e,n,-t,r,o,3),d("x","y","z",1,-1,e,t,n,r,s,4),d("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2));function d(v,g,p,_,w,x,y,M,E,T,S){let b=x/E,C=y/T,R=x/2,A=y/2,I=M/2,L=E+1,U=T+1,G=0,B=0,Q=new X;for(let z=0;z<U;z++){let H=z*C-A;for(let q=0;q<L;q++){let Z=q*b-R;Q[v]=Z*_,Q[g]=H*w,Q[p]=I,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[p]=M>0?1:-1,u.push(Q.x,Q.y,Q.z),f.push(q/E),f.push(1-z/T),G+=1}}for(let z=0;z<T;z++)for(let H=0;H<E;H++){let q=m+H+L*z,Z=m+H+L*(z+1),ie=m+(H+1)+L*(z+1),J=m+(H+1)+L*z;l.push(q,Z,J),l.push(Z,ie,J),B+=6}a.addGroup(h,B,S),h+=B,m+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Kn(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let r in n)e[r]=n[r]}return e}function f2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var $0={clone:$s,merge:Kn},u2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u2,this.fragmentShader=h2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=f2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dl=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new X,Wp=new Ye,Xp=new Ye,Gn=class extends dl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Wp,Xp),t.subVectors(Xp,Wp)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Do=-90,Lo=1,Kc=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(Do,Lo,e,t);r.layers=this.layers,this.add(r);let s=new Gn(Do,Lo,e,t);s.layers=this.layers,this.add(s);let o=new Gn(Do,Lo,e,t);o.layers=this.layers,this.add(o);let a=new Gn(Do,Lo,e,t);a.layers=this.layers,this.add(a);let l=new Gn(Do,Lo,e,t);l.layers=this.layers,this.add(l);let c=new Gn(Do,Lo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ll)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),m=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,m,h),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},pl=class extends $n{constructor(e=[],t=Ys,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jc=class extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _n(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Or});s.uniforms.tEquirect.value=t;let o=new lt(r,s),a=t.minFilter;return t.minFilter===dn&&(t.minFilter=Xt),new Kc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},It=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},d2={type:"move"},Yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=u.position.distanceTo(f.position),h=.02,d=.005;c.inputState.pinching&&m>h+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=h-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ml=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zo=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=Lr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new X,Jo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ji(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ji(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ji(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ji(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$o=class extends Oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uo,Ja=new X,Fo=new X,No=new X,Bo=new Ye,$a=new Ye,K0=new Dt,Pc=new X,Ka=new X,Dc=new X,qp=new Ye,Eh=new Ye,Yp=new Ye,xl=class extends kt{constructor(e=new $o){if(super(),this.isSprite=!0,this.type="Sprite",Uo===void 0){Uo=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gl(t,5);Uo.setIndex([0,1,2,0,2,3]),Uo.setAttribute("position",new Jo(n,3,0,!1)),Uo.setAttribute("uv",new Jo(n,2,3,!1))}this.geometry=Uo,this.material=e,this.center=new Ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fo.setFromMatrixScale(this.matrixWorld),K0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),No.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fo.multiplyScalar(-No.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Lc(Pc.set(-.5,-.5,0),No,o,Fo,r,s),Lc(Ka.set(.5,-.5,0),No,o,Fo,r,s),Lc(Dc.set(.5,.5,0),No,o,Fo,r,s),qp.set(0,0),Eh.set(1,0),Yp.set(1,1);let a=e.ray.intersectTriangle(Pc,Ka,Dc,!1,Ja);if(a===null&&(Lc(Ka.set(-.5,.5,0),No,o,Fo,r,s),Eh.set(0,1),a=e.ray.intersectTriangle(Pc,Dc,Ka,!1,Ja),a===null))return;let l=e.ray.origin.distanceTo(Ja);l<e.near||l>e.far||t.push({distance:l,point:Ja.clone(),uv:Dr.getInterpolation(Ja,Pc,Ka,Dc,qp,Eh,Yp,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Lc(i,e,t,n,r,s){Bo.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?($a.x=s*Bo.x-r*Bo.y,$a.y=r*Bo.x+s*Bo.y):$a.copy(Bo),i.copy(e),i.x+=$a.x,i.y+=$a.y,i.applyMatrix4(K0)}var hn=class extends $n{constructor(e=null,t=1,n=1,r,s,o,a,l,c=hi,u=hi,f,m){super(null,o,a,l,c,u,r,s,f,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class extends _t{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oo=new Dt,Zp=new Dt,Uc=[],Jp=new dr,p2=new Dt,ja=new lt,Qa=new pr,bn=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,p2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oo),Jp.copy(e.boundingBox).applyMatrix4(Oo),this.boundingBox.union(Jp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oo),Qa.copy(e.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(Qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(n),e.ray.intersectsSphere(Qa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Oo),Zp.multiplyMatrices(n,Oo),ja.matrixWorld=Zp,ja.raycast(e,Uc);for(let o=0,a=Uc.length;o<a;o++){let l=Uc[o];l.instanceId=s,l.object=this,t.push(l)}Uc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hn(new Float32Array(r*this.count),r,this.count,xr,nr));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ch=new X,m2=new X,g2=new wt,ur=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ch.subVectors(n,t).cross(m2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ch),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g2.getNormalMatrix(e),r=this.coplanarPoint(Ch).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new pr,x2=new Ye(.5,.5),Fc=new X,Ko=class{constructor(e=new ur,t=new ur,n=new ur,r=new ur,s=new ur,o=new ur){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],m=s[6],h=s[7],d=s[8],v=s[9],g=s[10],p=s[11],_=s[12],w=s[13],x=s[14],y=s[15];if(r[0].setComponents(c-o,h-u,p-d,y-_).normalize(),r[1].setComponents(c+o,h+u,p+d,y+_).normalize(),r[2].setComponents(c+a,h+f,p+v,y+w).normalize(),r[3].setComponents(c-a,h-f,p-v,y-w).normalize(),n)r[4].setComponents(l,m,g,x).normalize(),r[5].setComponents(c-l,h-m,p-g,y-x).normalize();else if(r[4].setComponents(c-l,h-m,p-g,y-x).normalize(),t===Qi)r[5].setComponents(c+l,h+m,p+g,y+x).normalize();else if(t===ll)r[5].setComponents(l,m,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=x2.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fc.x=r.normal.x>0?e.max.x:e.min.x,Fc.y=r.normal.y>0?e.max.y:e.min.y,Fc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qc=new X,ef=new X,$p=new Dt,el=new qo,Nc=new pr,Rh=new X,Kp=new X,tf=class extends kt{constructor(e=new gt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Qc.fromBufferAttribute(t,r-1),ef.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Qc.distanceTo(ef);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(r),Nc.radius+=s,e.ray.intersectsSphere(Nc)===!1)return;$p.copy(r).invert(),el.copy(e.ray).applyMatrix4($p);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=h,g=d-1;v<g;v+=c){let p=u.getX(v),_=u.getX(v+1),w=Bc(this,e,el,l,p,_,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(d-1),g=u.getX(h),p=Bc(this,e,el,l,v,g,d-1);p&&t.push(p)}}else{let h=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let v=h,g=d-1;v<g;v+=c){let p=Bc(this,e,el,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Bc(this,e,el,l,d-1,h,d-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Bc(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Qc.fromBufferAttribute(a,r),ef.fromBufferAttribute(a,s),t.distanceSqToSegment(Qc,ef,Rh,Kp)>n)return;Rh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rh);if(!(c<e.near||c>e.far))return{distance:c,point:Kp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var jp=new X,Qp=new X,ks=class extends tf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)jp.fromBufferAttribute(t,r),Qp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+jp.distanceTo(Qp);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jo=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},e0=new Dt,zh=new qo,Oc=new pr,zc=new X,Nr=class extends kt{constructor(e=new gt,t=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(r),Oc.radius+=s,e.ray.intersectsSphere(Oc)===!1)return;e0.copy(r).invert(),zh.copy(e.ray).applyMatrix4(e0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let m=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let d=m,v=h;d<v;d++){let g=c.getX(d);zc.fromBufferAttribute(f,g),t0(zc,g,l,r,e,t,this)}}else{let m=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let d=m,v=h;d<v;d++)zc.fromBufferAttribute(f,d),t0(zc,d,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function t0(i,e,t,n,r,s,o){let a=zh.distanceSqToPoint(i);if(a<t){let l=new X;zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Bn=class extends $n{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vs=class extends $n{constructor(e,t,n=gr,r,s,o,a=hi,l=hi,c,u=Vo,f=1){if(u!==Vo&&u!==sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:f};super(m,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vl=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var yl=class i extends gt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new X,u=new Ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,m=3;f<=t;f++,m+=3){let h=n+f/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zi=class i extends gt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],m=[],h=[],d=0,v=[],g=n/2,p=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(m,3)),this.setAttribute("uv",new ft(h,2));function _(){let x=new X,y=new X,M=0,E=(t-e)/n;for(let T=0;T<=s;T++){let S=[],b=T/s,C=b*(t-e)+e;for(let R=0;R<=r;R++){let A=R/r,I=A*l+a,L=Math.sin(I),U=Math.cos(I);y.x=C*L,y.y=-b*n+g,y.z=C*U,f.push(y.x,y.y,y.z),x.set(L,E,U).normalize(),m.push(x.x,x.y,x.z),h.push(A,1-b),S.push(d++)}v.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let b=v[S][T],C=v[S+1][T],R=v[S+1][T+1],A=v[S][T+1];(e>0||S!==0)&&(u.push(b,C,A),M+=3),(t>0||S!==s-1)&&(u.push(C,R,A),M+=3)}c.addGroup(p,M,0),p+=M}function w(x){let y=d,M=new Ye,E=new X,T=0,S=x===!0?e:t,b=x===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,g*b,0),m.push(0,b,0),h.push(.5,.5),d++;let C=d;for(let R=0;R<=r;R++){let I=R/r*l+a,L=Math.cos(I),U=Math.sin(I);E.x=S*U,E.y=g*b,E.z=S*L,f.push(E.x,E.y,E.z),m.push(0,b,0),M.x=L*.5+.5,M.y=U*.5*b+.5,h.push(M.x,M.y),d++}for(let R=0;R<r;R++){let A=y+R,I=C+R;x===!0?u.push(I,I+1,A):u.push(I+1,I,A),T+=3}c.addGroup(p,T,x===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],m=n[r+1]-u,h=(o-u)/m;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ye:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],s=[],o=[],a=new X,l=new Dt;for(let h=0;h<=e;h++){let d=h/e;r[h]=this.getTangentAt(d,new X)}s[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Ct(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,d))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(Ct(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let d=1;d<=e;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],h*d)),o[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_l=class extends ki{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ye){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,h=c-this.aY;l=m*u-h*f+this.aX,c=m*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nf=class extends _l{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sd(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let m=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;m*=u,h*=u,r(o,a,m,h)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var kc=new X,Ih=new sd,Ph=new sd,Dh=new sd,Mi=class extends ki{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(kc.subVectors(r[0],r[1]).add(r[0]),c=kc);let f=r[a%s],m=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(kc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=kc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(m),h),g=Math.pow(m.distanceToSquared(u),h);v<1e-4&&(v=1),d<1e-4&&(d=v),g<1e-4&&(g=v),Ih.initNonuniformCatmullRom(c.x,f.x,m.x,u.x,d,v,g),Ph.initNonuniformCatmullRom(c.y,f.y,m.y,u.y,d,v,g),Dh.initNonuniformCatmullRom(c.z,f.z,m.z,u.z,d,v,g)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,f.x,m.x,u.x,this.tension),Ph.initCatmullRom(c.y,f.y,m.y,u.y,this.tension),Dh.initCatmullRom(c.z,f.z,m.z,u.z,this.tension));return n.set(Ih.calc(l),Ph.calc(l),Dh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function n0(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function v2(i,e){let t=1-i;return t*t*e}function y2(i,e){return 2*(1-i)*i*e}function _2(i,e){return i*i*e}function rl(i,e,t,n){return v2(i,e)+y2(i,t)+_2(i,n)}function b2(i,e){let t=1-i;return t*t*t*e}function M2(i,e){let t=1-i;return 3*t*t*i*e}function w2(i,e){return 3*(1-i)*i*i*e}function S2(i,e){return i*i*i*e}function sl(i,e,t,n,r){return b2(i,e)+M2(i,t)+w2(i,n)+S2(i,r)}var rf=class extends ki{constructor(e=new Ye,t=new Ye,n=new Ye,r=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ye){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(sl(e,r.x,s.x,o.x,a.x),sl(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sf=class extends ki{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(sl(e,r.x,s.x,o.x,a.x),sl(e,r.y,s.y,o.y,a.y),sl(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},of=class extends ki{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},af=class extends ki{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lf=class extends ki{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(rl(e,r.x,s.x,o.x),rl(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends ki{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(rl(e,r.x,s.x,o.x),rl(e,r.y,s.y,o.y),rl(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cf=class extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(n0(a,l.x,c.x,u.x,f.x),n0(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ye().fromArray(r))}return this}},T2=Object.freeze({__proto__:null,ArcCurve:nf,CatmullRomCurve3:Mi,CubicBezierCurve:rf,CubicBezierCurve3:sf,EllipseCurve:_l,LineCurve:of,LineCurve3:af,QuadraticBezierCurve:lf,QuadraticBezierCurve3:bl,SplineCurve:cf});var wi=class i extends gt{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ct(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new X,m=new Ye,h=new X,d=new X,v=new X,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-g,h.z=p*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-g,h.z=p*0,d.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(d)}for(let _=0;_<=t;_++){let w=n+_*u*r,x=Math.sin(w),y=Math.cos(w);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*x,f.y=e[M].y,f.z=e[M].x*y,o.push(f.x,f.y,f.z),m.x=_/t,m.y=M/(e.length-1),a.push(m.x,m.y);let E=l[3*M+0]*x,T=l[3*M+1],S=l[3*M+0]*y;c.push(E,T,S)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let x=w+_*e.length,y=x,M=x+e.length,E=x+e.length+1,T=x+1;s.push(y,M,T),s.push(E,T,M)}this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Nt=class i extends gt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,m=t/l,h=[],d=[],v=[],g=[];for(let p=0;p<u;p++){let _=p*m-o;for(let w=0;w<c;w++){let x=w*f-s;d.push(x,-_,0),v.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let w=_+c*p,x=_+c*(p+1),y=_+1+c*(p+1),M=_+1+c*p;h.push(w,x,M),h.push(x,y,M)}this.setIndex(h),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Gs=class i extends gt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,m=(t-e)/r,h=new X,d=new Ye;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let p=s+g/n*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),d.x=(h.x/t+1)/2,d.y=(h.y/t+1)/2,u.push(d.x,d.y)}f+=m}for(let v=0;v<r;v++){let g=v*(n+1);for(let p=0;p<n;p++){let _=p+g,w=_,x=_+n+1,y=_+n+2,M=_+1;a.push(w,x,M),a.push(x,y,M)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Rn=class i extends gt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new X,m=new X,h=[],d=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],w=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let M=y/t;f.x=-e*Math.cos(r+M*s)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(r+M*s)*Math.sin(o+w*a),d.push(f.x,f.y,f.z),m.copy(f).normalize(),v.push(m.x,m.y,m.z),g.push(M+x,1-w),_.push(c++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let w=u[p][_+1],x=u[p][_],y=u[p+1][_],M=u[p+1][_+1];(p!==0||o>0)&&h.push(w,x,M),(p!==n-1||l<Math.PI)&&h.push(x,y,M)}this.setIndex(h),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jt=class i extends gt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new X,f=new X,m=new X;for(let h=0;h<=n;h++)for(let d=0;d<=r;d++){let v=d/r*s,g=h/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(f,u).normalize(),l.push(m.x,m.y,m.z),c.push(d/r),c.push(h/n)}for(let h=1;h<=n;h++)for(let d=1;d<=r;d++){let v=(r+1)*h+d-1,g=(r+1)*(h-1)+d-1,p=(r+1)*(h-1)+d,_=(r+1)*h+d;o.push(v,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var hs=class i extends gt{constructor(e=new bl(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,l=new X,c=new Ye,u=new X,f=[],m=[],h=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(m,3)),this.setAttribute("uv",new ft(h,2));function v(){for(let w=0;w<t;w++)g(w);g(s===!1?t:0),_(),p()}function g(w){u=e.getPointAt(w/t,u);let x=o.normals[w],y=o.binormals[w];for(let M=0;M<=r;M++){let E=M/r*Math.PI*2,T=Math.sin(E),S=-Math.cos(E);l.x=S*x.x+T*y.x,l.y=S*x.y+T*y.y,l.z=S*x.z+T*y.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let x=1;x<=r;x++){let y=(r+1)*(w-1)+(x-1),M=(r+1)*w+(x-1),E=(r+1)*w+x,T=(r+1)*(w-1)+x;d.push(y,M,T),d.push(M,E,T)}}function _(){for(let w=0;w<=t;w++)for(let x=0;x<=r;x++)c.x=w/t,c.y=x/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new T2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mt=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Br=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ff=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uf=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function A2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hf=class extends Hs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nh:s=e,a=2*t-n;break;case Bh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:o=e,l=2*n-t;break;case Bh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,h=this._weightNext,d=(n-t)/(r-t),v=d*d,g=v*d,p=-m*g+2*m*v-m*d,_=(1+m)*g+(-1.5-2*m)*v+(-.5+m)*d+1,w=(-1-h)*g+(1.5+h)*v+.5*d,x=h*g-h*v;for(let y=0;y!==a;++y)s[y]=p*o[u+y]+_*o[c+y]+w*o[l+y]+x*o[f+y];return s}},df=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let m=0;m!==a;++m)s[m]=o[c+m]*f+o[l+m]*u;return s}},pf=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Si=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vc(t,this.TimeBufferType),this.values=Vc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vc(e.times,Array),values:Vc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ol:t=this.InterpolantFactoryMethodDiscrete;break;case qc:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ol;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&A2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Gc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,m=f-n,h=f+n;for(let d=0;d!==n;++d){let v=t[f+d];if(v!==t[m+d]||v!==t[h+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,m=o*n;for(let h=0;h!==n;++h)t[m+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=qc;var ds=class extends Si{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ol;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}};mf.prototype.ValueTypeName="color";var gf=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}};gf.prototype.ValueTypeName="number";var xf=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)mn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ml=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}};Ml.prototype.ValueTypeName="quaternion";Ml.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Si{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ol;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName="vector";var Hc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yf=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=c.length;f<m;f+=2){let h=c[f],d=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},j0=new yf,Qo=class{constructor(e){this.manager=e!==void 0?e:j0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=new WeakMap,_f=class extends Qo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Hc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=zo.get(o);f===void 0&&(f=[],zo.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=Ho("img");function l(){u(),t&&t(this);let f=zo.get(this)||[];for(let m=0;m<f.length;m++){let h=f[m];h.onLoad&&h.onLoad(this)}zo.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),Hc.remove(`image:${e}`);let m=zo.get(this)||[];for(let h=0;h<m.length;h++){let d=m[h];d.onError&&d.onError(f)}zo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hc.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Ws=class extends Qo{constructor(e){super(e)}load(e,t,n,r){let s=new $n,o=new _f(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ea=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wl=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lh=new Dt,i0=new X,r0=new X,bf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=tr,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;i0.setFromMatrixPosition(e.matrixWorld),t.position.copy(i0),r0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(r0),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var s0=new Dt,tl=new X,Uh=new X,kh=class extends bf{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),tl.setFromMatrixPosition(e.matrixWorld),n.position.copy(tl),Uh.copy(n.position),Uh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uh),n.updateMatrixWorld(),r.makeTranslation(-tl.x,-tl.y,-tl.z),s0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(s0,n.coordinateSystem,n.reversedDepth)}},Xs=class extends ea{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qs=class extends dl{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vh=class extends bf{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sl=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mn=class extends gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Mf=class extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var od="\\[\\]\\.:\\/",E2=new RegExp("["+od+"]","g"),ad="[^"+od+"]",C2="[^"+od.replace("\\.","")+"]",R2=/((?:WC+[\/:])*)/.source.replace("WC",ad),I2=/(WCOD+)?/.source.replace("WCOD",C2),P2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),D2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),L2=new RegExp("^"+R2+I2+P2+D2+"$"),U2=["material","materials","bones","map"],Gh=class{constructor(e,t,n){let r=n||fn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E2,"")}static parseTrackName(e){let t=L2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);U2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Gh;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aM=new Float32Array(1);function ld(i,e,t,n){let r=F2(n);switch(t){case jh:return i*e;case xr:return i*e/r.components*r.byteLength;case Nf:return i*e/r.components*r.byteLength;case Cl:return i*e*2/r.components*r.byteLength;case Bf:return i*e*2/r.components*r.byteLength;case Qh:return i*e*3/r.components*r.byteLength;case si:return i*e*4/r.components*r.byteLength;case Of:return i*e*4/r.components*r.byteLength;case Rl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kf:case Gf:return Math.max(i,16)*Math.max(e,8)/4;case zf:case Vf:return Math.max(i,8)*Math.max(e,8)/2;case Hf:case Wf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $f:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ru:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ou:case au:case lu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cu:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uu:case hu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F2(i){switch(i){case tr:case Zh:return{byteLength:1,components:1};case na:case Jh:case ia:return{byteLength:2,components:1};case Uf:case Ff:return{byteLength:2,components:4};case gr:case Lf:case nr:return{byteLength:4,components:1};case $h:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function M1(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function k2(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,d)=>h.start-d.start);let m=0;for(let h=1;h<f.length;h++){let d=f[m],v=f[h];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++m,f[m]=v)}f.length=m+1;for(let h=0,d=f.length;h<d;h++){let v=f[h];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var V2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G2=`#ifdef USE_ALPHAHASH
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
#endif`,H2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y2=`#ifdef USE_AOMAP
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
#endif`,Z2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J2=`#ifdef USE_BATCHING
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
#endif`,$2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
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
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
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
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,zx=`struct PhysicalMaterial {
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
}`,kx=`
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ev=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`#ifdef USE_MORPHTARGETS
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
#endif`,iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cv=`#ifdef USE_NORMALMAP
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
#endif`,fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tv=`float getShadowMask() {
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
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vv=`uniform sampler2D t2D;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`#include <common>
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
}`,Yv=`#if DEPTH_PACKING == 3200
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
}`,Zv=`#define DISTANCE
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
}`,Jv=`#define DISTANCE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`uniform float scale;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define LAMBERT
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
}`,ry=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,oy=`#define NORMAL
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
}`,ay=`#define NORMAL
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
}`,ly=`#define PHONG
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
}`,cy=`#define PHONG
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
}`,fy=`#define STANDARD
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
}`,uy=`#define STANDARD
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
}`,hy=`#define TOON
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
}`,dy=`#define TOON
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
}`,py=`uniform float size;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:V2,alphahash_pars_fragment:G2,alphamap_fragment:H2,alphamap_pars_fragment:W2,alphatest_fragment:X2,alphatest_pars_fragment:q2,aomap_fragment:Y2,aomap_pars_fragment:Z2,batching_pars_vertex:J2,batching_vertex:$2,begin_vertex:K2,beginnormal_vertex:j2,bsdfs:Q2,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:rx,clipping_planes_vertex:sx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:lx,color_vertex:cx,common:fx,cube_uv_reflection_fragment:ux,defaultnormal_vertex:hx,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:vx,envmap_fragment:yx,envmap_common_pars_fragment:_x,envmap_pars_fragment:bx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Lx,envmap_vertex:wx,fog_vertex:Sx,fog_pars_vertex:Tx,fog_fragment:Ax,fog_pars_fragment:Ex,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Rx,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Px,lights_pars_begin:Dx,lights_toon_fragment:Ux,lights_toon_pars_fragment:Fx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Bx,lights_physical_fragment:Ox,lights_physical_pars_fragment:zx,lights_fragment_begin:kx,lights_fragment_maps:Vx,lights_fragment_end:Gx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:Yx,map_pars_fragment:Zx,map_particle_fragment:Jx,map_particle_pars_fragment:$x,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:jx,morphinstance_vertex:Qx,morphcolor_vertex:ev,morphnormal_vertex:tv,morphtarget_pars_vertex:nv,morphtarget_vertex:iv,normal_fragment_begin:rv,normal_fragment_maps:sv,normal_pars_fragment:ov,normal_pars_vertex:av,normal_vertex:lv,normalmap_pars_fragment:cv,clearcoat_normal_fragment_begin:fv,clearcoat_normal_fragment_maps:uv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:dv,opaque_fragment:pv,packing:mv,premultiplied_alpha_fragment:gv,project_vertex:xv,dithering_fragment:vv,dithering_pars_fragment:yv,roughnessmap_fragment:_v,roughnessmap_pars_fragment:bv,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:wv,shadowmap_vertex:Sv,shadowmask_pars_fragment:Tv,skinbase_vertex:Av,skinning_pars_vertex:Ev,skinning_vertex:Cv,skinnormal_vertex:Rv,specularmap_fragment:Iv,specularmap_pars_fragment:Pv,tonemapping_fragment:Dv,tonemapping_pars_fragment:Lv,transmission_fragment:Uv,transmission_pars_fragment:Fv,uv_pars_fragment:Nv,uv_pars_vertex:Bv,uv_vertex:Ov,worldpos_vertex:zv,background_vert:kv,background_frag:Vv,backgroundCube_vert:Gv,backgroundCube_frag:Hv,cube_vert:Wv,cube_frag:Xv,depth_vert:qv,depth_frag:Yv,distanceRGBA_vert:Zv,distanceRGBA_frag:Jv,equirect_vert:$v,equirect_frag:Kv,linedashed_vert:jv,linedashed_frag:Qv,meshbasic_vert:ey,meshbasic_frag:ty,meshlambert_vert:ny,meshlambert_frag:iy,meshmatcap_vert:ry,meshmatcap_frag:sy,meshnormal_vert:oy,meshnormal_frag:ay,meshphong_vert:ly,meshphong_frag:cy,meshphysical_vert:fy,meshphysical_frag:uy,meshtoon_vert:hy,meshtoon_frag:dy,points_vert:py,points_frag:my,shadow_vert:gy,shadow_frag:xy,sprite_vert:vy,sprite_frag:yy},je={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},vr={basic:{uniforms:Kn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Kn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new st(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Kn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Kn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Kn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new st(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Kn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Kn([je.points,je.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Kn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Kn([je.common,je.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Kn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Kn([je.sprite,je.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Kn([je.common,je.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Kn([je.lights,je.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};vr.physical={uniforms:Kn([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var pu={r:0,b:0,g:0},Ks=new Nn,_y=new Dt;function by(i,e,t,n,r,s,o){let a=new st(0),l=s===!0?0:1,c,u,f=null,m=0,h=null;function d(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function v(w){let x=!1,y=d(w);y===null?p(a,l):y&&y.isColor&&(p(y,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,x){let y=d(x);y&&(y.isCubeTexture||y.mapping===Al)?(u===void 0&&(u=new lt(new _n(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:$s(vr.backgroundCube.uniforms),vertexShader:vr.backgroundCube.vertexShader,fragmentShader:vr.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ks.copy(x.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(Ks)),u.material.toneMapped=zt.getTransfer(y.colorSpace)!==en,(f!==y||m!==y.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,m=y.version,h=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new lt(new Nt(2,2),new bt({name:"BackgroundMaterial",uniforms:$s(vr.background.uniforms),vertexShader:vr.background.vertexShader,fragmentShader:vr.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=zt.getTransfer(y.colorSpace)!==en,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||m!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,m=y.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(pu,rd(i)),n.buffers.color.setClear(pu.r,pu.g,pu.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:v,addToRenderList:g,dispose:_}}function My(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,o=!1;function a(b,C,R,A,I){let L=!1,U=f(A,R,C);s!==U&&(s=U,c(s.object)),L=h(b,A,R,I),L&&d(b,A,R,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(b,C,R,A),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function f(b,C,R){let A=R.wireframe===!0,I=n[b.id];I===void 0&&(I={},n[b.id]=I);let L=I[C.id];L===void 0&&(L={},I[C.id]=L);let U=L[A];return U===void 0&&(U=m(l()),L[A]=U),U}function m(b){let C=[],R=[],A=[];for(let I=0;I<t;I++)C[I]=0,R[I]=0,A[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:A,object:b,attributes:{},index:null}}function h(b,C,R,A){let I=s.attributes,L=C.attributes,U=0,G=R.getAttributes();for(let B in G)if(G[B].location>=0){let z=I[B],H=L[B];if(H===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),z===void 0||z.attribute!==H||H&&z.data!==H.data)return!0;U++}return s.attributesNum!==U||s.index!==A}function d(b,C,R,A){let I={},L=C.attributes,U=0,G=R.getAttributes();for(let B in G)if(G[B].location>=0){let z=L[B];z===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(z=b.instanceColor));let H={};H.attribute=z,z&&z.data&&(H.data=z.data),I[B]=H,U++}s.attributes=I,s.attributesNum=U,s.index=A}function v(){let b=s.newAttributes;for(let C=0,R=b.length;C<R;C++)b[C]=0}function g(b){p(b,0)}function p(b,C){let R=s.newAttributes,A=s.enabledAttributes,I=s.attributeDivisors;R[b]=1,A[b]===0&&(i.enableVertexAttribArray(b),A[b]=1),I[b]!==C&&(i.vertexAttribDivisor(b,C),I[b]=C)}function _(){let b=s.newAttributes,C=s.enabledAttributes;for(let R=0,A=C.length;R<A;R++)C[R]!==b[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function w(b,C,R,A,I,L,U){U===!0?i.vertexAttribIPointer(b,C,R,I,L):i.vertexAttribPointer(b,C,R,A,I,L)}function x(b,C,R,A){v();let I=A.attributes,L=R.getAttributes(),U=C.defaultAttributeValues;for(let G in L){let B=L[G];if(B.location>=0){let Q=I[G];if(Q===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){let z=Q.normalized,H=Q.itemSize,q=e.get(Q);if(q===void 0)continue;let Z=q.buffer,ie=q.type,J=q.bytesPerElement,V=ie===i.INT||ie===i.UNSIGNED_INT||Q.gpuType===Lf;if(Q.isInterleavedBufferAttribute){let O=Q.data,oe=O.stride,he=Q.offset;if(O.isInstancedInterleavedBuffer){for(let ve=0;ve<B.locationSize;ve++)p(B.location+ve,O.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ve=0;ve<B.locationSize;ve++)g(B.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ve=0;ve<B.locationSize;ve++)w(B.location+ve,H/B.locationSize,ie,z,oe*J,(he+H/B.locationSize*ve)*J,V)}else{if(Q.isInstancedBufferAttribute){for(let O=0;O<B.locationSize;O++)p(B.location+O,Q.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let O=0;O<B.locationSize;O++)g(B.location+O);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let O=0;O<B.locationSize;O++)w(B.location+O,H/B.locationSize,ie,z,H*J,H/B.locationSize*O*J,V)}}else if(U!==void 0){let z=U[G];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(B.location,z);break;case 3:i.vertexAttrib3fv(B.location,z);break;case 4:i.vertexAttrib4fv(B.location,z);break;default:i.vertexAttrib1fv(B.location,z)}}}}_()}function y(){T();for(let b in n){let C=n[b];for(let R in C){let A=C[R];for(let I in A)u(A[I].object),delete A[I];delete C[R]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let R in C){let A=C[R];for(let I in A)u(A[I].object),delete A[I];delete C[R]}delete n[b.id]}function E(b){for(let C in n){let R=n[C];if(R[b.id]===void 0)continue;let A=R[b.id];for(let I in A)u(A[I].object),delete A[I];delete R[b.id]}}function T(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function wy(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let d=0;d<f;d++)h+=u[d];t.update(h,n,1)}function l(c,u,f,m){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c.length;d++)o(c[d],u[d],m[d]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,f);let d=0;for(let v=0;v<f;v++)d+=u[v]*m[v];t.update(d,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sy(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==si&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===ia&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==tr&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==nr&&!T)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:y,maxSamples:M}}function Ty(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ur,a=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let h=f.length!==0||m||n!==0||r;return r=m,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,m){t=u(f,m,0)},this.setState=function(f,m,h){let d=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!r||d===null||d.length===0||s&&!g)s?u(null):c();else{let _=s?0:n,w=_*4,x=p.clippingState||null;l.value=x,x=u(d,m,w,h);for(let y=0;y!==w;++y)x[y]=t[y];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,m,h,d){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,d!==!0||g===null){let p=h+v*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,x=h;w!==v;++w,x+=4)o.copy(f[w]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Ay(i){let e=new WeakMap;function t(o,a){return a===ta?o.mapping=Ys:a===Pf&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ta||a===Pf)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new jc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var aa=4,Q0=[.125,.215,.35,.446,.526,.582],eo=20,cd=new qs,e1=new st,fd=null,ud=0,hd=0,dd=!1,Qs=(1+Math.sqrt(5))/2,oa=1/Qs,t1=[new X(-Qs,oa,0),new X(Qs,oa,0),new X(-oa,0,Qs),new X(oa,0,Qs),new X(0,Qs,-oa),new X(0,Qs,oa),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Ey=new X,xu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ey}=s;fd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fd,ud,hd),this._renderer.xr.enabled=dd,e.scissorTest=!1,mu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:ia,format:si,colorSpace:zs,depthBuffer:!1},r=n1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=n1(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cy(s)),this._blurMaterial=Ry(s,e,t)}return r}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,cd)}_sceneToCubeUV(e,t,n,r,s){let l=new Gn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,h=f.toneMapping;f.getClearColor(e1),f.toneMapping=zr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new Ft({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),g=new lt(new _n,v),p=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(e1),p=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let y=this._cubeSize;mu(r,x*y,w>2?y:0,y,y),f.setRenderTarget(r),p&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=m,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ys||e.mapping===Zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=r1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=i1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;mu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,cd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=t1[(r-s-1)%t1.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new lt(this._lodPlanes[r],c),m=c.uniforms,h=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*eo-1),v=s/d,g=isFinite(s)?1+Math.floor(u*v):eo;g>eo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${eo}`);let p=[],_=0;for(let E=0;E<eo;++E){let T=E/v,S=Math.exp(-T*T/2);p.push(S),E===0?_+=S:E<g&&(_+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=p,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:w}=this;m.dTheta.value=d,m.mipInt.value=w-n;let x=this._sizeLods[r],y=3*x*(r>w-aa?r-w+aa:0),M=4*(this._cubeSize-x);mu(t,y,M,3*x,2*x),l.setRenderTarget(t),l.render(f,cd)}};function Cy(i){let e=[],t=[],n=[],r=i,s=i-aa+1+Q0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-aa?l=Q0[o-i+aa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,m=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,d=6,v=3,g=2,p=1,_=new Float32Array(v*d*h),w=new Float32Array(g*d*h),x=new Float32Array(p*d*h);for(let M=0;M<h;M++){let E=M%3*2/3-1,T=M>2?0:-1,S=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];_.set(S,v*d*M),w.set(m,g*d*M);let b=[M,M,M,M,M,M];x.set(b,p*d*M)}let y=new gt;y.setAttribute("position",new _t(_,v)),y.setAttribute("uv",new _t(w,g)),y.setAttribute("faceIndex",new _t(x,p)),e.push(y),r>aa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function n1(i,e,t){let n=new Bi(i,e,t);return n.texture.mapping=Al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ry(i,e,t){let n=new Float32Array(eo),r=new X(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:eo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wd(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function i1(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wd(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function r1(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function wd(){return`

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
	`}function Iy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ta||l===Pf,u=l===Ys||l===Zs;if(c||u){let f=e.get(a),m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new xu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new xu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Py(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Wo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Dy(i,e,t,n){let r={},s=new WeakMap;function o(f){let m=f.target;m.index!==null&&e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete r[m.id];let h=s.get(m);h&&(e.remove(h),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(f,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,t.memory.geometries++),m}function l(f){let m=f.attributes;for(let h in m)e.update(m[h],i.ARRAY_BUFFER)}function c(f){let m=[],h=f.index,d=f.attributes.position,v=0;if(h!==null){let _=h.array;v=h.version;for(let w=0,x=_.length;w<x;w+=3){let y=_[w+0],M=_[w+1],E=_[w+2];m.push(y,M,M,E,E,y)}}else if(d!==void 0){let _=d.array;v=d.version;for(let w=0,x=_.length/3-1;w<x;w+=3){let y=w+0,M=w+1,E=w+2;m.push(y,M,M,E,E,y)}}else return;let g=new(id(m)?hl:ul)(m,1);g.version=v;let p=s.get(f);p&&e.remove(p),s.set(f,g)}function u(f){let m=s.get(f);if(m){let h=f.index;h!==null&&m.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Ly(i,e,t){let n;function r(m){n=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,h){i.drawElements(n,h,s,m*o),t.update(h,n,1)}function c(m,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,m*o,d),t.update(h,n,d))}function u(m,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,m,0,d);let g=0;for(let p=0;p<d;p++)g+=h[p];t.update(g,n,1)}function f(m,h,d,v){if(d===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<m.length;p++)c(m[p]/o,h[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,s,m,0,v,0,d);let p=0;for(let _=0;_<d;_++)p+=h[_]*v[_];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Uy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Fy(i,e,t){let n=new WeakMap,r=new Zt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==f){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;h===!0&&(w=1),d===!0&&(w=2),v===!0&&(w=3);let x=a.attributes.position.count*w,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*y*4*f),E=new cl(M,x,y,f);E.type=nr,E.needsUpdate=!0;let T=w*4;for(let b=0;b<f;b++){let C=g[b],R=p[b],A=_[b],I=x*y*4*b;for(let L=0;L<C.count;L++){let U=L*T;h===!0&&(r.fromBufferAttribute(C,L),M[I+U+0]=r.x,M[I+U+1]=r.y,M[I+U+2]=r.z,M[I+U+3]=0),d===!0&&(r.fromBufferAttribute(R,L),M[I+U+4]=r.x,M[I+U+5]=r.y,M[I+U+6]=r.z,M[I+U+7]=0),v===!0&&(r.fromBufferAttribute(A,L),M[I+U+8]=r.x,M[I+U+9]=r.y,M[I+U+10]=r.z,M[I+U+11]=A.itemSize===4?r.w:1)}}m={count:f,texture:E,size:new Ye(x,y)},n.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let d=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function Ny(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var w1=new $n,s1=new Vs(1,1),S1=new cl,T1=new $c,A1=new pl,o1=[],a1=[],l1=new Float32Array(16),c1=new Float32Array(9),f1=new Float32Array(4);function ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=o1[r];if(s===void 0&&(s=new Float32Array(r),o1[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vu(i,e){let t=a1[e];t===void 0&&(t=new Int32Array(e),a1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function By(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2fv(this.addr,e),Dn(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;i.uniform3fv(this.addr,e),Dn(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4fv(this.addr,e),Dn(t,e)}}function Vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,n))return;f1.set(n),i.uniformMatrix2fv(this.addr,!1,f1),Dn(t,n)}}function Gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,n))return;c1.set(n),i.uniformMatrix3fv(this.addr,!1,c1),Dn(t,n)}}function Hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,n))return;l1.set(n),i.uniformMatrix4fv(this.addr,!1,l1),Dn(t,n)}}function Wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2iv(this.addr,e),Dn(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3iv(this.addr,e),Dn(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4iv(this.addr,e),Dn(t,e)}}function Zy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2uiv(this.addr,e),Dn(t,e)}}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3uiv(this.addr,e),Dn(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4uiv(this.addr,e),Dn(t,e)}}function jy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(s1.compareFunction=ed,s=s1):s=w1,t.setTexture2D(e||s,r)}function Qy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||T1,r)}function e3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||A1,r)}function t3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||S1,r)}function n3(i){switch(i){case 5126:return By;case 35664:return Oy;case 35665:return zy;case 35666:return ky;case 35674:return Vy;case 35675:return Gy;case 35676:return Hy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return Jy;case 36295:return $y;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return e3;case 36289:case 36303:case 36311:case 36292:return t3}}function i3(i,e){i.uniform1fv(this.addr,e)}function r3(i,e){let t=ca(e,this.size,2);i.uniform2fv(this.addr,t)}function s3(i,e){let t=ca(e,this.size,3);i.uniform3fv(this.addr,t)}function o3(i,e){let t=ca(e,this.size,4);i.uniform4fv(this.addr,t)}function a3(i,e){let t=ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l3(i,e){let t=ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c3(i,e){let t=ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f3(i,e){i.uniform1iv(this.addr,e)}function u3(i,e){i.uniform2iv(this.addr,e)}function h3(i,e){i.uniform3iv(this.addr,e)}function d3(i,e){i.uniform4iv(this.addr,e)}function p3(i,e){i.uniform1uiv(this.addr,e)}function m3(i,e){i.uniform2uiv(this.addr,e)}function g3(i,e){i.uniform3uiv(this.addr,e)}function x3(i,e){i.uniform4uiv(this.addr,e)}function v3(i,e,t){let n=this.cache,r=e.length,s=vu(t,r);Pn(n,s)||(i.uniform1iv(this.addr,s),Dn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||w1,s[o])}function y3(i,e,t){let n=this.cache,r=e.length,s=vu(t,r);Pn(n,s)||(i.uniform1iv(this.addr,s),Dn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||T1,s[o])}function _3(i,e,t){let n=this.cache,r=e.length,s=vu(t,r);Pn(n,s)||(i.uniform1iv(this.addr,s),Dn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||A1,s[o])}function b3(i,e,t){let n=this.cache,r=e.length,s=vu(t,r);Pn(n,s)||(i.uniform1iv(this.addr,s),Dn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||S1,s[o])}function M3(i){switch(i){case 5126:return i3;case 35664:return r3;case 35665:return s3;case 35666:return o3;case 35674:return a3;case 35675:return l3;case 35676:return c3;case 5124:case 35670:return f3;case 35667:case 35671:return u3;case 35668:case 35672:return h3;case 35669:case 35673:return d3;case 5125:return p3;case 36294:return m3;case 36295:return g3;case 36296:return x3;case 35678:case 36198:case 36298:case 36306:case 35682:return v3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return _3;case 36289:case 36303:case 36311:case 36292:return b3}}var md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n3(t.type)}},gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M3(t.type)}},xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function u1(i,e){i.seq.push(e),i.map[e.id]=e}function w3(i,e,t){let n=i.name,r=n.length;for(pd.lastIndex=0;;){let s=pd.exec(n),o=pd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){u1(t,c===void 0?new md(a,i,e):new gd(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new xd(a),u1(t,f)),t=f}}}var la=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);w3(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function h1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var S3=37297,T3=0;function A3(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var d1=new wt;function E3(i){zt._getMatrix(d1,zt.workingColorSpace,i);let e=`mat3( ${d1.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case al:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function p1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+A3(i.getShaderSource(e),a)}else return s}function C3(i,e){let t=E3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function R3(i,e){let t;switch(e){case R0:t="Linear";break;case I0:t="Reinhard";break;case P0:t="Cineon";break;case D0:t="ACESFilmic";break;case U0:t="AgX";break;case F0:t="Neutral";break;case L0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gu=new X;function I3(){zt.getLuminanceCoefficients(gu);let i=gu.x.toFixed(4),e=gu.y.toFixed(4),t=gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function D3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ll(i){return i!==""}function m1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function g1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U3=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(i){return i.replace(U3,N3)}var F3=new Map;function N3(i,e){let t=Tt[e];if(t===void 0){let n=F3.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vd(t)}var B3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x1(i){return i.replace(B3,O3)}function O3(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function v1(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function z3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===l0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mr&&(e="SHADOWMAP_TYPE_VSM"),e}function k3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Zs:e="ENVMAP_TYPE_CUBE";break;case Al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V3(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zs&&(e="ENVMAP_MODE_REFRACTION"),e}function G3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case If:e="ENVMAP_BLENDING_MULTIPLY";break;case E0:e="ENVMAP_BLENDING_MIX";break;case C0:e="ENVMAP_BLENDING_ADD";break}return e}function H3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W3(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=z3(t),c=k3(t),u=V3(t),f=G3(t),m=H3(t),h=P3(t),d=D3(s),v=r.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ll).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ll).join(`
`),p.length>0&&(p+=`
`)):(g=[v1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),p=[v1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zr?"#define TONE_MAPPING":"",t.toneMapping!==zr?Tt.tonemapping_pars_fragment:"",t.toneMapping!==zr?R3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,C3("linearToOutputTexel",t.outputColorSpace),I3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ll).join(`
`)),o=vd(o),o=m1(o,t),o=g1(o,t),a=vd(a),a=m1(a,t),a=g1(a,t),o=x1(o),a=x1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=_+g+o,x=_+p+a,y=h1(r,r.VERTEX_SHADER,w),M=h1(r,r.FRAGMENT_SHADER,x);r.attachShader(v,y),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(C){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(v)||"",A=r.getShaderInfoLog(y)||"",I=r.getShaderInfoLog(M)||"",L=R.trim(),U=A.trim(),G=I.trim(),B=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,M);else{let z=p1(r,y,"vertex"),H=p1(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+z+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||G==="")&&(Q=!1);Q&&(C.diagnostics={runnable:B,programLog:L,vertexShader:{log:U,prefix:g},fragmentShader:{log:G,prefix:p}})}r.deleteShader(y),r.deleteShader(M),T=new la(r,v),S=L3(r,v)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,S3)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=M,this}var X3=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _d(e),t.set(e,n)),n}},_d=class{constructor(e){this.id=X3++,this.code=e,this.usedTimes=0}};function q3(i,e,t,n,r,s,o){let a=new fl,l=new yd,c=new Set,u=[],f=r.logarithmicDepthBuffer,m=r.vertexTextures,h=r.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,C,R,A){let I=R.fog,L=A.geometry,U=S.isMeshStandardMaterial?R.environment:null,G=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),B=G&&G.mapping===Al?G.image.height:null,Q=d[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,H=z!==void 0?z.length:0,q=0;L.morphAttributes.position!==void 0&&(q=1),L.morphAttributes.normal!==void 0&&(q=2),L.morphAttributes.color!==void 0&&(q=3);let Z,ie,J,V;if(Q){let Ht=vr[Q];Z=Ht.vertexShader,ie=Ht.fragmentShader}else Z=S.vertexShader,ie=S.fragmentShader,l.update(S),J=l.getVertexShaderID(S),V=l.getFragmentShaderID(S);let O=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),he=A.isInstancedMesh===!0,ve=A.isBatchedMesh===!0,Pe=!!S.map,de=!!S.matcap,P=!!G,fe=!!S.aoMap,ge=!!S.lightMap,Se=!!S.bumpMap,ye=!!S.normalMap,Fe=!!S.displacementMap,De=!!S.emissiveMap,ce=!!S.metalnessMap,We=!!S.roughnessMap,nt=S.anisotropy>0,k=S.clearcoat>0,D=S.dispersion>0,ne=S.iridescence>0,W=S.sheen>0,j=S.transmission>0,$=nt&&!!S.anisotropyMap,Ae=k&&!!S.clearcoatMap,_e=k&&!!S.clearcoatNormalMap,Ee=k&&!!S.clearcoatRoughnessMap,K=ne&&!!S.iridescenceMap,re=ne&&!!S.iridescenceThicknessMap,xe=W&&!!S.sheenColorMap,qe=W&&!!S.sheenRoughnessMap,Xe=!!S.specularMap,Ne=!!S.specularColorMap,Qe=!!S.specularIntensityMap,ee=j&&!!S.transmissionMap,ke=j&&!!S.thicknessMap,Ge=!!S.gradientMap,et=!!S.alphaMap,ze=S.alphaTest>0,Le=!!S.alphaHash,ot=!!S.extensions,vt=zr;S.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(vt=i.toneMapping);let $t={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Z,fragmentShader:ie,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:V,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:ve,batchingColor:ve&&A._colorsTexture!==null,instancing:he,instancingColor:he&&A.instanceColor!==null,instancingMorph:he&&A.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:zs,alphaToCoverage:!!S.alphaToCoverage,map:Pe,matcap:de,envMap:P,envMapMode:P&&G.mapping,envMapCubeUVHeight:B,aoMap:fe,lightMap:ge,bumpMap:Se,normalMap:ye,displacementMap:m&&Fe,emissiveMap:De,normalMapObjectSpace:ye&&S.normalMapType===z0,normalMapTangentSpace:ye&&S.normalMapType===du,metalnessMap:ce,roughnessMap:We,anisotropy:nt,anisotropyMap:$,clearcoat:k,clearcoatMap:Ae,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ee,dispersion:D,iridescence:ne,iridescenceMap:K,iridescenceThicknessMap:re,sheen:W,sheenColorMap:xe,sheenRoughnessMap:qe,specularMap:Xe,specularColorMap:Ne,specularIntensityMap:Qe,transmission:j,transmissionMap:ee,thicknessMap:ke,gradientMap:Ge,opaque:S.transparent===!1&&S.blending===Bs&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:ze,alphaHash:Le,combine:S.combine,mapUv:Pe&&v(S.map.channel),aoMapUv:fe&&v(S.aoMap.channel),lightMapUv:ge&&v(S.lightMap.channel),bumpMapUv:Se&&v(S.bumpMap.channel),normalMapUv:ye&&v(S.normalMap.channel),displacementMapUv:Fe&&v(S.displacementMap.channel),emissiveMapUv:De&&v(S.emissiveMap.channel),metalnessMapUv:ce&&v(S.metalnessMap.channel),roughnessMapUv:We&&v(S.roughnessMap.channel),anisotropyMapUv:$&&v(S.anisotropyMap.channel),clearcoatMapUv:Ae&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:qe&&v(S.sheenRoughnessMap.channel),specularMapUv:Xe&&v(S.specularMap.channel),specularColorMapUv:Ne&&v(S.specularColorMap.channel),specularIntensityMapUv:Qe&&v(S.specularIntensityMap.channel),transmissionMapUv:ee&&v(S.transmissionMap.channel),thicknessMapUv:ke&&v(S.thicknessMap.channel),alphaMapUv:et&&v(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||nt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(Pe||et),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:A.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:Pe&&S.map.isVideoTexture===!0&&zt.getTransfer(S.map.colorSpace)===en,decodeVideoTextureEmissive:De&&S.emissiveMap.isVideoTexture===!0&&zt.getTransfer(S.emissiveMap.colorSpace)===en,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===St,flipSided:S.side===Hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&S.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(_(b,S),w(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function _(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function w(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let b=d[S.type],C;if(b){let R=vr[b];C=$0.clone(R.uniforms)}else C=S.uniforms;return C}function y(S,b){let C;for(let R=0,A=u.length;R<A;R++){let I=u[R];if(I.cacheKey===b){C=I,++C.usedTimes;break}}return C===void 0&&(C=new W3(i,b,S,s),u.push(C)),C}function M(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function E(S){l.remove(S)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:T}}function Y3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Z3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function y1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _1(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,m,h,d,v,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:m,material:h,groupOrder:d,renderOrder:f.renderOrder,z:v,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=m,p.material=h,p.groupOrder=d,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function a(f,m,h,d,v,g){let p=o(f,m,h,d,v,g);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(f,m,h,d,v,g){let p=o(f,m,h,d,v,g);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,m){t.length>1&&t.sort(f||Z3),n.length>1&&n.sort(m||y1),r.length>1&&r.sort(m||y1)}function u(){for(let f=e,m=i.length;f<m;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function J3(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new _1,i.set(n,[o])):r>=s.length?(o=new _1,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new st};break;case"SpotLight":t={position:new X,direction:new X,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function K3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var j3=0;function Q3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e_(i){let e=new $3,t=K3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let r=new X,s=new Dt,o=new Dt;function a(c){let u=0,f=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,d=0,v=0,g=0,p=0,_=0,w=0,x=0,y=0,M=0,E=0;c.sort(Q3);for(let S=0,b=c.length;S<b;S++){let C=c[S],R=C.color,A=C.intensity,I=C.distance,L=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=R.r*A,f+=R.g*A,m+=R.b*A;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],A);E++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,B=t.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.directionalShadow[h]=B,n.directionalShadowMap[h]=L,n.directionalShadowMatrix[h]=C.shadow.matrix,_++}n.directional[h]=U,h++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(R).multiplyScalar(A),U.distance=I,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[v]=U;let G=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,G.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[v]=G.matrix,C.castShadow){let B=t.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=L,x++}v++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(R).multiplyScalar(A),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=U,g++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let G=C.shadow,B=t.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,n.pointShadow[d]=B,n.pointShadowMap[d]=L,n.pointShadowMatrix[d]=C.shadow.matrix,w++}n.point[d]=U,d++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(A),U.groundColor.copy(C.groundColor).multiplyScalar(A),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=m;let T=n.hash;(T.directionalLength!==h||T.pointLength!==d||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==w||T.numSpotShadows!==x||T.numSpotMaps!==y||T.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=g,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,T.directionalLength=h,T.pointLength=d,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=w,T.numSpotShadows=x,T.numSpotMaps=y,T.numLightProbes=E,n.version=j3++)}function l(c,u){let f=0,m=0,h=0,d=0,v=0,g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let w=c[p];if(w.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),f++}else if(w.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),h++}else if(w.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),d++}else if(w.isPointLight){let x=n.point[m];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function b1(i){let e=new e_(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function t_(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new b1(i),e.set(r,[a])):s>=o.length?(a=new b1(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`;function r_(i,e,t){let n=new Ko,r=new Ye,s=new Ye,o=new Zt,a=new ff({depthPacking:O0}),l=new uf,c={},u=t.maxTextureSize,f={[er]:Hn,[Hn]:er,[St]:St},m=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let d=new gt;d.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new lt(d,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let p=this.type;this.render=function(M,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Or),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=p!==mr&&this.type===mr,I=p===mr&&this.type!==mr;for(let L=0,U=M.length;L<U;L++){let G=M[L],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let Q=B.getFrameExtents();if(r.multiply(Q),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,B.mapSize.y=s.y)),B.map===null||A===!0||I===!0){let H=this.type!==mr?{minFilter:hi,magFilter:hi}:{};B.map!==null&&B.map.dispose(),B.map=new Bi(r.x,r.y,H),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let z=B.getViewportCount();for(let H=0;H<z;H++){let q=B.getViewport(H);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),R.viewport(o),B.updateMatrices(G,H),n=B.getFrustum(),x(E,T,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===mr&&_(B,T),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,C)};function _(M,E){let T=e.update(v);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Bi(r.x,r.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,T,m,v,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,T,h,v,null)}function w(M,E,T,S){let b=null,C=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=T.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=b.uuid,A=E.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let L=I[A];L===void 0&&(L=b.clone(),I[A]=L,E.addEventListener("dispose",y)),b=L}if(b.visible=E.visible,b.wireframe=E.wireframe,S===mr?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:f[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=i.properties.get(b);R.light=T}return b}function x(M,E,T,S,b){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===mr)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let A=e.update(M),I=M.material;if(Array.isArray(I)){let L=A.groups;for(let U=0,G=L.length;U<G;U++){let B=L[U],Q=I[B.materialIndex];if(Q&&Q.visible){let z=w(M,Q,S,b);M.onBeforeShadow(i,M,E,T,A,z,B),i.renderBufferDirect(T,null,A,z,M,B),M.onAfterShadow(i,M,E,T,A,z,B)}}}else if(I.visible){let L=w(M,I,S,b);M.onBeforeShadow(i,M,E,T,A,L,null),i.renderBufferDirect(T,null,A,L,M,null),M.onAfterShadow(i,M,E,T,A,L,null)}}let R=M.children;for(let A=0,I=R.length;A<I;A++)x(R[A],E,T,S,b)}function y(M){M.target.removeEventListener("dispose",y);for(let T in c){let S=c[T],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var s_={[wf]:Sf,[Tf]:Cf,[Af]:Rf,[Os]:Ef,[Sf]:wf,[Cf]:Tf,[Rf]:Af,[Ef]:Os};function o_(i,e){function t(){let ee=!1,ke=new Zt,Ge=null,et=new Zt(0,0,0,0);return{setMask:function(ze){Ge!==ze&&!ee&&(i.colorMask(ze,ze,ze,ze),Ge=ze)},setLocked:function(ze){ee=ze},setClear:function(ze,Le,ot,vt,$t){$t===!0&&(ze*=vt,Le*=vt,ot*=vt),ke.set(ze,Le,ot,vt),et.equals(ke)===!1&&(i.clearColor(ze,Le,ot,vt),et.copy(ke))},reset:function(){ee=!1,Ge=null,et.set(-1,0,0,0)}}}function n(){let ee=!1,ke=!1,Ge=null,et=null,ze=null;return{setReversed:function(Le){if(ke!==Le){let ot=e.get("EXT_clip_control");Le?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),ke=Le;let vt=ze;ze=null,this.setClear(vt)}},getReversed:function(){return ke},setTest:function(Le){Le?O(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Le){Ge!==Le&&!ee&&(i.depthMask(Le),Ge=Le)},setFunc:function(Le){if(ke&&(Le=s_[Le]),et!==Le){switch(Le){case wf:i.depthFunc(i.NEVER);break;case Sf:i.depthFunc(i.ALWAYS);break;case Tf:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Af:i.depthFunc(i.EQUAL);break;case Ef:i.depthFunc(i.GEQUAL);break;case Cf:i.depthFunc(i.GREATER);break;case Rf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=Le}},setLocked:function(Le){ee=Le},setClear:function(Le){ze!==Le&&(ke&&(Le=1-Le),i.clearDepth(Le),ze=Le)},reset:function(){ee=!1,Ge=null,et=null,ze=null,ke=!1}}}function r(){let ee=!1,ke=null,Ge=null,et=null,ze=null,Le=null,ot=null,vt=null,$t=null;return{setTest:function(Ht){ee||(Ht?O(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ht){ke!==Ht&&!ee&&(i.stencilMask(Ht),ke=Ht)},setFunc:function(Ht,N,ae){(Ge!==Ht||et!==N||ze!==ae)&&(i.stencilFunc(Ht,N,ae),Ge=Ht,et=N,ze=ae)},setOp:function(Ht,N,ae){(Le!==Ht||ot!==N||vt!==ae)&&(i.stencilOp(Ht,N,ae),Le=Ht,ot=N,vt=ae)},setLocked:function(Ht){ee=Ht},setClear:function(Ht){$t!==Ht&&(i.clearStencil(Ht),$t=Ht)},reset:function(){ee=!1,ke=null,Ge=null,et=null,ze=null,Le=null,ot=null,vt=null,$t=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},m=new WeakMap,h=[],d=null,v=!1,g=null,p=null,_=null,w=null,x=null,y=null,M=null,E=new st(0,0,0),T=0,S=!1,b=null,C=null,R=null,A=null,I=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=G>=2);let Q=null,z={},H=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),Z=new Zt().fromArray(H),ie=new Zt().fromArray(q);function J(ee,ke,Ge,et){let ze=new Uint8Array(4),Le=i.createTexture();i.bindTexture(ee,Le),i.texParameteri(ee,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ee,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<Ge;ot++)ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?i.texImage3D(ke,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(ke+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return Le}let V={};V[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(Os),Se(!1),ye(Hh),O(i.CULL_FACE),fe(Or);function O(ee){u[ee]!==!0&&(i.enable(ee),u[ee]=!0)}function oe(ee){u[ee]!==!1&&(i.disable(ee),u[ee]=!1)}function he(ee,ke){return f[ee]!==ke?(i.bindFramebuffer(ee,ke),f[ee]=ke,ee===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ke),ee===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ke),!0):!1}function ve(ee,ke){let Ge=h,et=!1;if(ee){Ge=m.get(ke),Ge===void 0&&(Ge=[],m.set(ke,Ge));let ze=ee.textures;if(Ge.length!==ze.length||Ge[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,ot=ze.length;Le<ot;Le++)Ge[Le]=i.COLOR_ATTACHMENT0+Le;Ge.length=ze.length,et=!0}}else Ge[0]!==i.BACK&&(Ge[0]=i.BACK,et=!0);et&&i.drawBuffers(Ge)}function Pe(ee){return d!==ee?(i.useProgram(ee),d=ee,!0):!1}let de={[fs]:i.FUNC_ADD,[f0]:i.FUNC_SUBTRACT,[u0]:i.FUNC_REVERSE_SUBTRACT};de[h0]=i.MIN,de[d0]=i.MAX;let P={[p0]:i.ZERO,[m0]:i.ONE,[g0]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[M0]:i.SRC_ALPHA_SATURATE,[_0]:i.DST_COLOR,[v0]:i.DST_ALPHA,[x0]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[b0]:i.ONE_MINUS_DST_COLOR,[y0]:i.ONE_MINUS_DST_ALPHA,[w0]:i.CONSTANT_COLOR,[S0]:i.ONE_MINUS_CONSTANT_COLOR,[T0]:i.CONSTANT_ALPHA,[A0]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(ee,ke,Ge,et,ze,Le,ot,vt,$t,Ht){if(ee===Or){v===!0&&(oe(i.BLEND),v=!1);return}if(v===!1&&(O(i.BLEND),v=!0),ee!==c0){if(ee!==g||Ht!==S){if((p!==fs||x!==fs)&&(i.blendEquation(i.FUNC_ADD),p=fs,x=fs),Ht)switch(ee){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}_=null,w=null,y=null,M=null,E.set(0,0,0),T=0,g=ee,S=Ht}return}ze=ze||ke,Le=Le||Ge,ot=ot||et,(ke!==p||ze!==x)&&(i.blendEquationSeparate(de[ke],de[ze]),p=ke,x=ze),(Ge!==_||et!==w||Le!==y||ot!==M)&&(i.blendFuncSeparate(P[Ge],P[et],P[Le],P[ot]),_=Ge,w=et,y=Le,M=ot),(vt.equals(E)===!1||$t!==T)&&(i.blendColor(vt.r,vt.g,vt.b,$t),E.copy(vt),T=$t),g=ee,S=!1}function ge(ee,ke){ee.side===St?oe(i.CULL_FACE):O(i.CULL_FACE);let Ge=ee.side===Hn;ke&&(Ge=!Ge),Se(Ge),ee.blending===Bs&&ee.transparent===!1?fe(Or):fe(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),o.setFunc(ee.depthFunc),o.setTest(ee.depthTest),o.setMask(ee.depthWrite),s.setMask(ee.colorWrite);let et=ee.stencilWrite;a.setTest(et),et&&(a.setMask(ee.stencilWriteMask),a.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),a.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),De(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(ee){b!==ee&&(ee?i.frontFace(i.CW):i.frontFace(i.CCW),b=ee)}function ye(ee){ee!==o0?(O(i.CULL_FACE),ee!==C&&(ee===Hh?i.cullFace(i.BACK):ee===a0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),C=ee}function Fe(ee){ee!==R&&(U&&i.lineWidth(ee),R=ee)}function De(ee,ke,Ge){ee?(O(i.POLYGON_OFFSET_FILL),(A!==ke||I!==Ge)&&(i.polygonOffset(ke,Ge),A=ke,I=Ge)):oe(i.POLYGON_OFFSET_FILL)}function ce(ee){ee?O(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function We(ee){ee===void 0&&(ee=i.TEXTURE0+L-1),Q!==ee&&(i.activeTexture(ee),Q=ee)}function nt(ee,ke,Ge){Ge===void 0&&(Q===null?Ge=i.TEXTURE0+L-1:Ge=Q);let et=z[Ge];et===void 0&&(et={type:void 0,texture:void 0},z[Ge]=et),(et.type!==ee||et.texture!==ke)&&(Q!==Ge&&(i.activeTexture(Ge),Q=Ge),i.bindTexture(ee,ke||V[ee]),et.type=ee,et.texture=ke)}function k(){let ee=z[Q];ee!==void 0&&ee.type!==void 0&&(i.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function W(){try{i.texSubImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function j(){try{i.texSubImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function _e(){try{i.texStorage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ee(){try{i.texStorage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function K(){try{i.texImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function re(){try{i.texImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function xe(ee){Z.equals(ee)===!1&&(i.scissor(ee.x,ee.y,ee.z,ee.w),Z.copy(ee))}function qe(ee){ie.equals(ee)===!1&&(i.viewport(ee.x,ee.y,ee.z,ee.w),ie.copy(ee))}function Xe(ee,ke){let Ge=c.get(ke);Ge===void 0&&(Ge=new WeakMap,c.set(ke,Ge));let et=Ge.get(ee);et===void 0&&(et=i.getUniformBlockIndex(ke,ee.name),Ge.set(ee,et))}function Ne(ee,ke){let et=c.get(ke).get(ee);l.get(ke)!==et&&(i.uniformBlockBinding(ke,et,ee.__bindingPointIndex),l.set(ke,et))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,z={},f={},m=new WeakMap,h=[],d=null,v=!1,g=null,p=null,_=null,w=null,x=null,y=null,M=null,E=new st(0,0,0),T=0,S=!1,b=null,C=null,R=null,A=null,I=null,Z.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:O,disable:oe,bindFramebuffer:he,drawBuffers:ve,useProgram:Pe,setBlending:fe,setMaterial:ge,setFlipSided:Se,setCullFace:ye,setLineWidth:Fe,setPolygonOffset:De,setScissorTest:ce,activeTexture:We,bindTexture:nt,unbindTexture:k,compressedTexImage2D:D,compressedTexImage3D:ne,texImage2D:K,texImage3D:re,updateUBOMapping:Xe,uniformBlockBinding:Ne,texStorage2D:_e,texStorage3D:Ee,texSubImage2D:W,texSubImage3D:j,compressedTexSubImage2D:$,compressedTexSubImage3D:Ae,scissor:xe,viewport:qe,reset:Qe}}function a_(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,f,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(k,D){return h?new OffscreenCanvas(k,D):Ho("canvas")}function v(k,D,ne){let W=1,j=nt(k);if((j.width>ne||j.height>ne)&&(W=ne/Math.max(j.width,j.height)),W<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let $=Math.floor(W*j.width),Ae=Math.floor(W*j.height);f===void 0&&(f=d($,Ae));let _e=D?d($,Ae):f;return _e.width=$,_e.height=Ae,_e.getContext("2d").drawImage(k,0,0,$,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+Ae+")."),_e}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),k;return k}function g(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function _(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(k,D,ne,W,j=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let $=D;if(D===i.RED&&(ne===i.FLOAT&&($=i.R32F),ne===i.HALF_FLOAT&&($=i.R16F),ne===i.UNSIGNED_BYTE&&($=i.R8)),D===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&($=i.R8UI),ne===i.UNSIGNED_SHORT&&($=i.R16UI),ne===i.UNSIGNED_INT&&($=i.R32UI),ne===i.BYTE&&($=i.R8I),ne===i.SHORT&&($=i.R16I),ne===i.INT&&($=i.R32I)),D===i.RG&&(ne===i.FLOAT&&($=i.RG32F),ne===i.HALF_FLOAT&&($=i.RG16F),ne===i.UNSIGNED_BYTE&&($=i.RG8)),D===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&($=i.RG8UI),ne===i.UNSIGNED_SHORT&&($=i.RG16UI),ne===i.UNSIGNED_INT&&($=i.RG32UI),ne===i.BYTE&&($=i.RG8I),ne===i.SHORT&&($=i.RG16I),ne===i.INT&&($=i.RG32I)),D===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&($=i.RGB8UI),ne===i.UNSIGNED_SHORT&&($=i.RGB16UI),ne===i.UNSIGNED_INT&&($=i.RGB32UI),ne===i.BYTE&&($=i.RGB8I),ne===i.SHORT&&($=i.RGB16I),ne===i.INT&&($=i.RGB32I)),D===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&($=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&($=i.RGBA16UI),ne===i.UNSIGNED_INT&&($=i.RGBA32UI),ne===i.BYTE&&($=i.RGBA8I),ne===i.SHORT&&($=i.RGBA16I),ne===i.INT&&($=i.RGBA32I)),D===i.RGB&&(ne===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),D===i.RGBA){let Ae=j?al:zt.getTransfer(W);ne===i.FLOAT&&($=i.RGBA32F),ne===i.HALF_FLOAT&&($=i.RGBA16F),ne===i.UNSIGNED_BYTE&&($=Ae===en?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(k,D){let ne;return k?D===null||D===gr||D===ra?ne=i.DEPTH24_STENCIL8:D===nr?ne=i.DEPTH32F_STENCIL8:D===na&&(ne=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===gr||D===ra?ne=i.DEPTH_COMPONENT24:D===nr?ne=i.DEPTH_COMPONENT32F:D===na&&(ne=i.DEPTH_COMPONENT16),ne}function y(k,D){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==hi&&k.minFilter!==Xt?Math.log2(Math.max(D.width,D.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?D.mipmaps.length:1}function M(k){let D=k.target;D.removeEventListener("dispose",M),T(D),D.isVideoTexture&&u.delete(D)}function E(k){let D=k.target;D.removeEventListener("dispose",E),b(D)}function T(k){let D=n.get(k);if(D.__webglInit===void 0)return;let ne=k.source,W=m.get(ne);if(W){let j=W[D.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(k),Object.keys(W).length===0&&m.delete(ne)}n.remove(k)}function S(k){let D=n.get(k);i.deleteTexture(D.__webglTexture);let ne=k.source,W=m.get(ne);delete W[D.__cacheKey],o.memory.textures--}function b(k){let D=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(D.__webglFramebuffer[W]))for(let j=0;j<D.__webglFramebuffer[W].length;j++)i.deleteFramebuffer(D.__webglFramebuffer[W][j]);else i.deleteFramebuffer(D.__webglFramebuffer[W]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[W])}else{if(Array.isArray(D.__webglFramebuffer))for(let W=0;W<D.__webglFramebuffer.length;W++)i.deleteFramebuffer(D.__webglFramebuffer[W]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let W=0;W<D.__webglColorRenderbuffer.length;W++)D.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[W]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let ne=k.textures;for(let W=0,j=ne.length;W<j;W++){let $=n.get(ne[W]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(ne[W])}n.remove(k)}let C=0;function R(){C=0}function A(){let k=C;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),C+=1,k}function I(k){let D=[];return D.push(k.wrapS),D.push(k.wrapT),D.push(k.wrapR||0),D.push(k.magFilter),D.push(k.minFilter),D.push(k.anisotropy),D.push(k.internalFormat),D.push(k.format),D.push(k.type),D.push(k.generateMipmaps),D.push(k.premultiplyAlpha),D.push(k.flipY),D.push(k.unpackAlignment),D.push(k.colorSpace),D.join()}function L(k,D){let ne=n.get(k);if(k.isVideoTexture&&ce(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ne.__version!==k.version){let W=k.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(ne,k,D);return}}else k.isExternalTexture&&(ne.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+D)}function U(k,D){let ne=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ne.__version!==k.version){V(ne,k,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+D)}function G(k,D){let ne=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ne.__version!==k.version){V(ne,k,D);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+D)}function B(k,D){let ne=n.get(k);if(k.version>0&&ne.__version!==k.version){O(ne,k,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+D)}let Q={[un]:i.REPEAT,[cs]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},z={[hi]:i.NEAREST,[N0]:i.NEAREST_MIPMAP_NEAREST,[El]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Df]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},H={[k0]:i.NEVER,[q0]:i.ALWAYS,[V0]:i.LESS,[ed]:i.LEQUAL,[G0]:i.EQUAL,[X0]:i.GEQUAL,[H0]:i.GREATER,[W0]:i.NOTEQUAL};function q(k,D){if(D.type===nr&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===Xt||D.magFilter===Df||D.magFilter===El||D.magFilter===dn||D.minFilter===Xt||D.minFilter===Df||D.minFilter===El||D.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,Q[D.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,Q[D.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,Q[D.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,z[D.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,z[D.minFilter]),D.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,H[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===hi||D.minFilter!==El&&D.minFilter!==dn||D.type===nr&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Z(k,D){let ne=!1;k.__webglInit===void 0&&(k.__webglInit=!0,D.addEventListener("dispose",M));let W=D.source,j=m.get(W);j===void 0&&(j={},m.set(W,j));let $=I(D);if($!==k.__cacheKey){j[$]===void 0&&(j[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),j[$].usedTimes++;let Ae=j[k.__cacheKey];Ae!==void 0&&(j[k.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(D)),k.__cacheKey=$,k.__webglTexture=j[$].texture}return ne}function ie(k,D,ne){return Math.floor(Math.floor(k/ne)/D)}function J(k,D,ne,W){let $=k.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,ne,W,D.data);else{$.sort((re,xe)=>re.start-xe.start);let Ae=0;for(let re=1;re<$.length;re++){let xe=$[Ae],qe=$[re],Xe=xe.start+xe.count,Ne=ie(qe.start,D.width,4),Qe=ie(xe.start,D.width,4);qe.start<=Xe+1&&Ne===Qe&&ie(qe.start+qe.count-1,D.width,4)===Ne?xe.count=Math.max(xe.count,qe.start+qe.count-xe.start):(++Ae,$[Ae]=qe)}$.length=Ae+1;let _e=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),K=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let re=0,xe=$.length;re<xe;re++){let qe=$[re],Xe=Math.floor(qe.start/4),Ne=Math.ceil(qe.count/4),Qe=Xe%D.width,ee=Math.floor(Xe/D.width),ke=Ne,Ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(i.TEXTURE_2D,0,Qe,ee,ke,Ge,ne,W,D.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,K)}}function V(k,D,ne){let W=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(W=i.TEXTURE_3D);let j=Z(k,D),$=D.source;t.bindTexture(W,k.__webglTexture,i.TEXTURE0+ne);let Ae=n.get($);if($.version!==Ae.__version||j===!0){t.activeTexture(i.TEXTURE0+ne);let _e=zt.getPrimaries(zt.workingColorSpace),Ee=D.colorSpace===ir?null:zt.getPrimaries(D.colorSpace),K=D.colorSpace===ir||_e===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let re=v(D.image,!1,r.maxTextureSize);re=We(D,re);let xe=s.convert(D.format,D.colorSpace),qe=s.convert(D.type),Xe=w(D.internalFormat,xe,qe,D.colorSpace,D.isVideoTexture);q(W,D);let Ne,Qe=D.mipmaps,ee=D.isVideoTexture!==!0,ke=Ae.__version===void 0||j===!0,Ge=$.dataReady,et=y(D,re);if(D.isDepthTexture)Xe=x(D.format===sa,D.type),ke&&(ee?t.texStorage2D(i.TEXTURE_2D,1,Xe,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Xe,re.width,re.height,0,xe,qe,null));else if(D.isDataTexture)if(Qe.length>0){ee&&ke&&t.texStorage2D(i.TEXTURE_2D,et,Xe,Qe[0].width,Qe[0].height);for(let ze=0,Le=Qe.length;ze<Le;ze++)Ne=Qe[ze],ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,ze,0,0,Ne.width,Ne.height,xe,qe,Ne.data):t.texImage2D(i.TEXTURE_2D,ze,Xe,Ne.width,Ne.height,0,xe,qe,Ne.data);D.generateMipmaps=!1}else ee?(ke&&t.texStorage2D(i.TEXTURE_2D,et,Xe,re.width,re.height),Ge&&J(D,re,xe,qe)):t.texImage2D(i.TEXTURE_2D,0,Xe,re.width,re.height,0,xe,qe,re.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){ee&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,Xe,Qe[0].width,Qe[0].height,re.depth);for(let ze=0,Le=Qe.length;ze<Le;ze++)if(Ne=Qe[ze],D.format!==si)if(xe!==null)if(ee){if(Ge)if(D.layerUpdates.size>0){let ot=ld(Ne.width,Ne.height,D.format,D.type);for(let vt of D.layerUpdates){let $t=Ne.data.subarray(vt*ot/Ne.data.BYTES_PER_ELEMENT,(vt+1)*ot/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ze,0,0,vt,Ne.width,Ne.height,1,xe,$t)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ze,0,0,0,Ne.width,Ne.height,re.depth,xe,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ze,Xe,Ne.width,Ne.height,re.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ze,0,0,0,Ne.width,Ne.height,re.depth,xe,qe,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ze,Xe,Ne.width,Ne.height,re.depth,0,xe,qe,Ne.data)}else{ee&&ke&&t.texStorage2D(i.TEXTURE_2D,et,Xe,Qe[0].width,Qe[0].height);for(let ze=0,Le=Qe.length;ze<Le;ze++)Ne=Qe[ze],D.format!==si?xe!==null?ee?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ze,0,0,Ne.width,Ne.height,xe,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ze,Xe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,ze,0,0,Ne.width,Ne.height,xe,qe,Ne.data):t.texImage2D(i.TEXTURE_2D,ze,Xe,Ne.width,Ne.height,0,xe,qe,Ne.data)}else if(D.isDataArrayTexture)if(ee){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,Xe,re.width,re.height,re.depth),Ge)if(D.layerUpdates.size>0){let ze=ld(re.width,re.height,D.format,D.type);for(let Le of D.layerUpdates){let ot=re.data.subarray(Le*ze/re.data.BYTES_PER_ELEMENT,(Le+1)*ze/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,re.width,re.height,1,xe,qe,ot)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,qe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,re.width,re.height,re.depth,0,xe,qe,re.data);else if(D.isData3DTexture)ee?(ke&&t.texStorage3D(i.TEXTURE_3D,et,Xe,re.width,re.height,re.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,qe,re.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,re.width,re.height,re.depth,0,xe,qe,re.data);else if(D.isFramebufferTexture){if(ke)if(ee)t.texStorage2D(i.TEXTURE_2D,et,Xe,re.width,re.height);else{let ze=re.width,Le=re.height;for(let ot=0;ot<et;ot++)t.texImage2D(i.TEXTURE_2D,ot,Xe,ze,Le,0,xe,qe,null),ze>>=1,Le>>=1}}else if(Qe.length>0){if(ee&&ke){let ze=nt(Qe[0]);t.texStorage2D(i.TEXTURE_2D,et,Xe,ze.width,ze.height)}for(let ze=0,Le=Qe.length;ze<Le;ze++)Ne=Qe[ze],ee?Ge&&t.texSubImage2D(i.TEXTURE_2D,ze,0,0,xe,qe,Ne):t.texImage2D(i.TEXTURE_2D,ze,Xe,xe,qe,Ne);D.generateMipmaps=!1}else if(ee){if(ke){let ze=nt(re);t.texStorage2D(i.TEXTURE_2D,et,Xe,ze.width,ze.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,qe,re)}else t.texImage2D(i.TEXTURE_2D,0,Xe,xe,qe,re);g(D)&&p(W),Ae.__version=$.version,D.onUpdate&&D.onUpdate(D)}k.__version=D.version}function O(k,D,ne){if(D.image.length!==6)return;let W=Z(k,D),j=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+ne);let $=n.get(j);if(j.version!==$.__version||W===!0){t.activeTexture(i.TEXTURE0+ne);let Ae=zt.getPrimaries(zt.workingColorSpace),_e=D.colorSpace===ir?null:zt.getPrimaries(D.colorSpace),Ee=D.colorSpace===ir||Ae===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let K=D.isCompressedTexture||D.image[0].isCompressedTexture,re=D.image[0]&&D.image[0].isDataTexture,xe=[];for(let Le=0;Le<6;Le++)!K&&!re?xe[Le]=v(D.image[Le],!0,r.maxCubemapSize):xe[Le]=re?D.image[Le].image:D.image[Le],xe[Le]=We(D,xe[Le]);let qe=xe[0],Xe=s.convert(D.format,D.colorSpace),Ne=s.convert(D.type),Qe=w(D.internalFormat,Xe,Ne,D.colorSpace),ee=D.isVideoTexture!==!0,ke=$.__version===void 0||W===!0,Ge=j.dataReady,et=y(D,qe);q(i.TEXTURE_CUBE_MAP,D);let ze;if(K){ee&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Qe,qe.width,qe.height);for(let Le=0;Le<6;Le++){ze=xe[Le].mipmaps;for(let ot=0;ot<ze.length;ot++){let vt=ze[ot];D.format!==si?Xe!==null?ee?Ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot,0,0,vt.width,vt.height,Xe,vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot,Qe,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot,0,0,vt.width,vt.height,Xe,Ne,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot,Qe,vt.width,vt.height,0,Xe,Ne,vt.data)}}}else{if(ze=D.mipmaps,ee&&ke){ze.length>0&&et++;let Le=nt(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Qe,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(re){ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,xe[Le].width,xe[Le].height,Xe,Ne,xe[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Qe,xe[Le].width,xe[Le].height,0,Xe,Ne,xe[Le].data);for(let ot=0;ot<ze.length;ot++){let $t=ze[ot].image[Le].image;ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot+1,0,0,$t.width,$t.height,Xe,Ne,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot+1,Qe,$t.width,$t.height,0,Xe,Ne,$t.data)}}else{ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Xe,Ne,xe[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Qe,Xe,Ne,xe[Le]);for(let ot=0;ot<ze.length;ot++){let vt=ze[ot];ee?Ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot+1,0,0,Xe,Ne,vt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot+1,Qe,Xe,Ne,vt.image[Le])}}}g(D)&&p(i.TEXTURE_CUBE_MAP),$.__version=j.version,D.onUpdate&&D.onUpdate(D)}k.__version=D.version}function oe(k,D,ne,W,j,$){let Ae=s.convert(ne.format,ne.colorSpace),_e=s.convert(ne.type),Ee=w(ne.internalFormat,Ae,_e,ne.colorSpace),K=n.get(D),re=n.get(ne);if(re.__renderTarget=D,!K.__hasExternalTextures){let xe=Math.max(1,D.width>>$),qe=Math.max(1,D.height>>$);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,$,Ee,xe,qe,D.depth,0,Ae,_e,null):t.texImage2D(j,$,Ee,xe,qe,0,Ae,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),De(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,j,re.__webglTexture,0,Fe(D)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,j,re.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(k,D,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,k),D.depthBuffer){let W=D.depthTexture,j=W&&W.isDepthTexture?W.type:null,$=x(D.stencilBuffer,j),Ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Fe(D);De(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,$,D.width,D.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,$,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,$,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,k)}else{let W=D.textures;for(let j=0;j<W.length;j++){let $=W[j],Ae=s.convert($.format,$.colorSpace),_e=s.convert($.type),Ee=w($.internalFormat,Ae,_e,$.colorSpace),K=Fe(D);ne&&De(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,Ee,D.width,D.height):De(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,Ee,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(k,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(D.depthTexture);W.__renderTarget=D,(!W.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),L(D.depthTexture,0);let j=W.__webglTexture,$=Fe(D);if(D.depthTexture.format===Vo)De(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(D.depthTexture.format===sa)De(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Pe(k){let D=n.get(k),ne=k.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==k.depthTexture){let W=k.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),W){let j=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,W.removeEventListener("dispose",j)};W.addEventListener("dispose",j),D.__depthDisposeCallback=j}D.__boundDepthTexture=W}if(k.depthTexture&&!D.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");let W=k.texture.mipmaps;W&&W.length>0?ve(D.__webglFramebuffer[0],k):ve(D.__webglFramebuffer,k)}else if(ne){D.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[W]),D.__webglDepthbuffer[W]===void 0)D.__webglDepthbuffer[W]=i.createRenderbuffer(),he(D.__webglDepthbuffer[W],k,!1);else{let j=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=D.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}}else{let W=k.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),he(D.__webglDepthbuffer,k,!1);else{let j=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(k,D,ne){let W=n.get(k);D!==void 0&&oe(W.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Pe(k)}function P(k){let D=k.texture,ne=n.get(k),W=n.get(D);k.addEventListener("dispose",E);let j=k.textures,$=k.isWebGLCubeRenderTarget===!0,Ae=j.length>1;if(Ae||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=D.version,o.memory.textures++),$){ne.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(D.mipmaps&&D.mipmaps.length>0){ne.__webglFramebuffer[_e]=[];for(let Ee=0;Ee<D.mipmaps.length;Ee++)ne.__webglFramebuffer[_e][Ee]=i.createFramebuffer()}else ne.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){ne.__webglFramebuffer=[];for(let _e=0;_e<D.mipmaps.length;_e++)ne.__webglFramebuffer[_e]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let _e=0,Ee=j.length;_e<Ee;_e++){let K=n.get(j[_e]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&De(k)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let _e=0;_e<j.length;_e++){let Ee=j[_e];ne.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[_e]);let K=s.convert(Ee.format,Ee.colorSpace),re=s.convert(Ee.type),xe=w(Ee.internalFormat,K,re,Ee.colorSpace,k.isXRRenderTarget===!0),qe=Fe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,xe,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ne.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),he(ne.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),q(i.TEXTURE_CUBE_MAP,D);for(let _e=0;_e<6;_e++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ee=0;Ee<D.mipmaps.length;Ee++)oe(ne.__webglFramebuffer[_e][Ee],k,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ee);else oe(ne.__webglFramebuffer[_e],k,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(D)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let _e=0,Ee=j.length;_e<Ee;_e++){let K=j[_e],re=n.get(K),xe=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(xe=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,re.__webglTexture),q(xe,K),oe(ne.__webglFramebuffer,k,K,i.COLOR_ATTACHMENT0+_e,xe,0),g(K)&&p(xe)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(_e=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,W.__webglTexture),q(_e,D),D.mipmaps&&D.mipmaps.length>0)for(let Ee=0;Ee<D.mipmaps.length;Ee++)oe(ne.__webglFramebuffer[Ee],k,D,i.COLOR_ATTACHMENT0,_e,Ee);else oe(ne.__webglFramebuffer,k,D,i.COLOR_ATTACHMENT0,_e,0);g(D)&&p(_e),t.unbindTexture()}k.depthBuffer&&Pe(k)}function fe(k){let D=k.textures;for(let ne=0,W=D.length;ne<W;ne++){let j=D[ne];if(g(j)){let $=_(k),Ae=n.get(j).__webglTexture;t.bindTexture($,Ae),p($),t.unbindTexture()}}}let ge=[],Se=[];function ye(k){if(k.samples>0){if(De(k)===!1){let D=k.textures,ne=k.width,W=k.height,j=i.COLOR_BUFFER_BIT,$=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(k),_e=D.length>1;if(_e)for(let K=0;K<D.length;K++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Ee=k.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let K=0;K<D.length;K++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[K]);let re=n.get(D[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,ne,W,0,0,ne,W,j,i.NEAREST),l===!0&&(ge.length=0,Se.length=0,ge.push(i.COLOR_ATTACHMENT0+K),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ge.push($),Se.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let K=0;K<D.length;K++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[K]);let re=n.get(D[K]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let D=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Fe(k){return Math.min(r.maxSamples,k.samples)}function De(k){let D=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ce(k){let D=o.render.frame;u.get(k)!==D&&(u.set(k,D),k.update())}function We(k,D){let ne=k.colorSpace,W=k.format,j=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ne!==zs&&ne!==ir&&(zt.getTransfer(ne)===en?(W!==si||j!==tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),D}function nt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=de,this.setupRenderTarget=P,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=De}function l_(i,e){function t(n,r=ir){let s,o=zt.getTransfer(r);if(n===tr)return i.UNSIGNED_BYTE;if(n===Uf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ff)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Lf)return i.INT;if(n===gr)return i.UNSIGNED_INT;if(n===nr)return i.FLOAT;if(n===ia)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===si)return i.RGBA;if(n===Vo)return i.DEPTH_COMPONENT;if(n===sa)return i.DEPTH_STENCIL;if(n===xr)return i.RED;if(n===Nf)return i.RED_INTEGER;if(n===Cl)return i.RG;if(n===Bf)return i.RG_INTEGER;if(n===Of)return i.RGBA_INTEGER;if(n===Rl||n===Il||n===Pl||n===Dl)if(o===en)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Il)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zf||n===kf||n===Vf||n===Gf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===zf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hf||n===Wf||n===Xf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Hf||n===Wf)return o===en?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qf||n===Yf||n===Zf||n===Jf||n===$f||n===Kf||n===jf||n===Qf||n===eu||n===tu||n===nu||n===iu||n===ru||n===su)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===qf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$f)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===iu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ru)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ou||n===au||n===lu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ou)return o===en?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===au)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===fu||n===uu||n===hu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===cu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ra?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:c_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Md=class extends Fr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,m=null,h=null,d=null,v=typeof XRWebGLBinding<"u",g=new bd,p={},_=t.getContextAttributes(),w=null,x=null,y=[],M=[],E=new Ye,T=null,S=new Gn;S.viewport=new Zt;let b=new Gn;b.viewport=new Zt;let C=[S,b],R=new Mf,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let O=y[V];return O===void 0&&(O=new Yo,y[V]=O),O.getTargetRaySpace()},this.getControllerGrip=function(V){let O=y[V];return O===void 0&&(O=new Yo,y[V]=O),O.getGripSpace()},this.getHand=function(V){let O=y[V];return O===void 0&&(O=new Yo,y[V]=O),O.getHandSpace()};function L(V){let O=M.indexOf(V.inputSource);if(O===-1)return;let oe=y[O];oe!==void 0&&(oe.update(V.inputSource,V.frame,c||o),oe.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let V=0;V<y.length;V++){let O=M[V];O!==null&&(M[V]=null,y[V].disconnect(O))}A=null,I=null,g.reset();for(let V in p)delete p[V];e.setRenderTarget(w),h=null,m=null,f=null,r=null,x=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,he=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?sa:Vo,he=_.stencil?ra:gr);let Pe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),m=f.createProjectionLayer(Pe),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new Bi(m.textureWidth,m.textureHeight,{format:si,type:tr,depthTexture:new Vs(m.textureWidth,m.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Bi(h.framebufferWidth,h.framebufferHeight,{format:si,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(V){for(let O=0;O<V.removed.length;O++){let oe=V.removed[O],he=M.indexOf(oe);he>=0&&(M[he]=null,y[he].disconnect(oe))}for(let O=0;O<V.added.length;O++){let oe=V.added[O],he=M.indexOf(oe);if(he===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=M.length){M.push(oe),he=Pe;break}else if(M[Pe]===null){M[Pe]=oe,he=Pe;break}if(he===-1)break}let ve=y[he];ve&&ve.connect(oe)}}let B=new X,Q=new X;function z(V,O,oe){B.setFromMatrixPosition(O.matrixWorld),Q.setFromMatrixPosition(oe.matrixWorld);let he=B.distanceTo(Q),ve=O.projectionMatrix.elements,Pe=oe.projectionMatrix.elements,de=ve[14]/(ve[10]-1),P=ve[14]/(ve[10]+1),fe=(ve[9]+1)/ve[5],ge=(ve[9]-1)/ve[5],Se=(ve[8]-1)/ve[0],ye=(Pe[8]+1)/Pe[0],Fe=de*Se,De=de*ye,ce=he/(-Se+ye),We=ce*-Se;if(O.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(We),V.translateZ(ce),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ve[10]===-1)V.projectionMatrix.copy(O.projectionMatrix),V.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let nt=de+ce,k=P+ce,D=Fe-We,ne=De+(he-We),W=fe*P/k*nt,j=ge*P/k*nt;V.projectionMatrix.makePerspective(D,ne,W,j,nt,k),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function H(V,O){O===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(O.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let O=V.near,oe=V.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),R.near=b.near=S.near=O,R.far=b.far=S.far=oe,(A!==R.near||I!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),A=R.near,I=R.far),R.layers.mask=V.layers.mask|6,S.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;let he=V.parent,ve=R.cameras;H(R,he);for(let Pe=0;Pe<ve.length;Pe++)H(ve[Pe],he);ve.length===2?z(R,S,b):R.projectionMatrix.copy(S.projectionMatrix),q(V,R,he)};function q(V,O,oe){oe===null?V.matrix.copy(O.matrixWorld):(V.matrix.copy(oe.matrixWorld),V.matrix.invert(),V.matrix.multiply(O.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(O.projectionMatrix),V.projectionMatrixInverse.copy(O.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Go*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(m===null&&h===null))return l},this.setFoveation=function(V){l=V,m!==null&&(m.fixedFoveation=V),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(V){return p[V]};let Z=null;function ie(V,O){if(u=O.getViewerPose(c||o),d=O,u!==null){let oe=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let he=!1;oe.length!==R.cameras.length&&(R.cameras.length=0,he=!0);for(let P=0;P<oe.length;P++){let fe=oe[P],ge=null;if(h!==null)ge=h.getViewport(fe);else{let ye=f.getViewSubImage(m,fe);ge=ye.viewport,P===0&&(e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x))}let Se=C[P];Se===void 0&&(Se=new Gn,Se.layers.enable(P),Se.viewport=new Zt,C[P]=Se),Se.matrix.fromArray(fe.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(fe.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(ge.x,ge.y,ge.width,ge.height),P===0&&(R.matrix.copy(Se.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),he===!0&&R.cameras.push(Se)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let P=f.getDepthInformation(oe[0]);P&&P.isValid&&P.texture&&g.init(P,r.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let P=0;P<oe.length;P++){let fe=oe[P].camera;if(fe){let ge=p[fe];ge||(ge=new vl,p[fe]=ge);let Se=f.getCameraImage(fe);ge.sourceTexture=Se}}}}for(let oe=0;oe<y.length;oe++){let he=M[oe],ve=y[oe];he!==null&&ve!==void 0&&ve.update(he,O,c||o)}Z&&Z(V,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),d=null}let J=new M1;J.setAnimationLoop(ie),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}},js=new Nn,u_=new Dt;function h_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,rd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,w,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),m(g,p),p.isMeshPhysicalMaterial&&h(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),d(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),w=_.envMap,x=_.envMapRotation;w&&(g.envMap.value=w,js.copy(x),js.x*=-1,js.y*=-1,js.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),g.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(js)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function m(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function d_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let x=w.program;n.uniformBlockBinding(_,x)}function c(_,w){let x=r[_.id];x===void 0&&(d(_),x=u(_),r[_.id]=x,_.addEventListener("dispose",g));let y=w.program;n.updateUBOMapping(_,y);let M=e.render.frame;s[_.id]!==M&&(m(_),s[_.id]=M)}function u(_){let w=f();_.__bindingPointIndex=w;let x=i.createBuffer(),y=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let w=r[_.id],x=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,E=x.length;M<E;M++){let T=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,b=T.length;S<b;S++){let C=T[S];if(h(C,M,S,y)===!0){let R=C.__offset,A=Array.isArray(C.value)?C.value:[C.value],I=0;for(let L=0;L<A.length;L++){let U=A[L],G=v(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,R+I,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,I),I+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,x,y){let M=_.value,E=w+"_"+x;if(y[E]===void 0)return typeof M=="number"||typeof M=="boolean"?y[E]=M:y[E]=M.clone(),!0;{let T=y[E];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return y[E]=M,!0}else if(T.equals(M)===!1)return T.copy(M),!0}return!1}function d(_){let w=_.uniforms,x=0,y=16;for(let E=0,T=w.length;E<T;E++){let S=Array.isArray(w[E])?w[E]:[w[E]];for(let b=0,C=S.length;b<C;b++){let R=S[b],A=Array.isArray(R.value)?R.value:[R.value];for(let I=0,L=A.length;I<L;I++){let U=A[I],G=v(U),B=x%y,Q=B%G.boundary,z=B+Q;x+=Q,z!==0&&y-z<G.storage&&(x+=y-z),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=G.storage}}}let M=x%y;return M>0&&(x+=y-M),_.__size=x,_.__cache={},this}function v(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function g(_){let w=_.target;w.removeEventListener("dispose",g);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Ul=class{constructor(e={}){let{canvas:t=Y0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let d=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,_=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,y=!1;this._outputColorSpace=Kt;let M=0,E=0,T=null,S=-1,b=null,C=new Zt,R=new Zt,A=null,I=new st(0),L=0,U=t.width,G=t.height,B=1,Q=null,z=null,H=new Zt(0,0,U,G),q=new Zt(0,0,U,G),Z=!1,ie=new Ko,J=!1,V=!1,O=new Dt,oe=new X,he=new Zt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function de(){return T===null?B:1}let P=n;function fe(F,te){return t.getContext(F,te)}try{let F={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",ze,!1),P===null){let te="webgl2";if(P=fe(te,F),P===null)throw fe(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let ge,Se,ye,Fe,De,ce,We,nt,k,D,ne,W,j,$,Ae,_e,Ee,K,re,xe,qe,Xe,Ne,Qe;function ee(){ge=new Py(P),ge.init(),Xe=new l_(P,ge),Se=new Sy(P,ge,e,Xe),ye=new o_(P,ge),Se.reversedDepthBuffer&&m&&ye.buffers.depth.setReversed(!0),Fe=new Uy(P),De=new Y3,ce=new a_(P,ge,ye,De,Se,Xe,Fe),We=new Ay(x),nt=new Iy(x),k=new k2(P),Ne=new My(P,k),D=new Dy(P,k,Fe,Ne),ne=new Ny(P,D,k,Fe),re=new Fy(P,Se,ce),_e=new Ty(De),W=new q3(x,We,nt,ge,Se,Ne,_e),j=new h_(x,De),$=new J3,Ae=new t_(ge),K=new by(x,We,nt,ye,ne,h,l),Ee=new r_(x,ne,Se),Qe=new d_(P,Fe,Se,ye),xe=new wy(P,ge,Fe),qe=new Ly(P,ge,Fe),Fe.programs=W.programs,x.capabilities=Se,x.extensions=ge,x.properties=De,x.renderLists=$,x.shadowMap=Ee,x.state=ye,x.info=Fe}ee();let ke=new Md(x,P);this.xr=ke,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let F=ge.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=ge.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(F){F!==void 0&&(B=F,this.setSize(U,G,!1))},this.getSize=function(F){return F.set(U,G)},this.setSize=function(F,te,ue=!0){if(ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=F,G=te,t.width=Math.floor(F*B),t.height=Math.floor(te*B),ue===!0&&(t.style.width=F+"px",t.style.height=te+"px"),this.setViewport(0,0,F,te)},this.getDrawingBufferSize=function(F){return F.set(U*B,G*B).floor()},this.setDrawingBufferSize=function(F,te,ue){U=F,G=te,B=ue,t.width=Math.floor(F*ue),t.height=Math.floor(te*ue),this.setViewport(0,0,F,te)},this.getCurrentViewport=function(F){return F.copy(C)},this.getViewport=function(F){return F.copy(H)},this.setViewport=function(F,te,ue,me){F.isVector4?H.set(F.x,F.y,F.z,F.w):H.set(F,te,ue,me),ye.viewport(C.copy(H).multiplyScalar(B).round())},this.getScissor=function(F){return F.copy(q)},this.setScissor=function(F,te,ue,me){F.isVector4?q.set(F.x,F.y,F.z,F.w):q.set(F,te,ue,me),ye.scissor(R.copy(q).multiplyScalar(B).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(F){ye.setScissorTest(Z=F)},this.setOpaqueSort=function(F){Q=F},this.setTransparentSort=function(F){z=F},this.getClearColor=function(F){return F.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(F=!0,te=!0,ue=!0){let me=0;if(F){let se=!1;if(T!==null){let Ue=T.texture.format;se=Ue===Of||Ue===Bf||Ue===Nf}if(se){let Ue=T.texture.type,He=Ue===tr||Ue===gr||Ue===na||Ue===ra||Ue===Uf||Ue===Ff,Ke=K.getClearColor(),$e=K.getClearAlpha(),ht=Ke.r,yt=Ke.g,ut=Ke.b;He?(d[0]=ht,d[1]=yt,d[2]=ut,d[3]=$e,P.clearBufferuiv(P.COLOR,0,d)):(v[0]=ht,v[1]=yt,v[2]=ut,v[3]=$e,P.clearBufferiv(P.COLOR,0,v))}else me|=P.COLOR_BUFFER_BIT}te&&(me|=P.DEPTH_BUFFER_BIT),ue&&(me|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),K.dispose(),$.dispose(),Ae.dispose(),De.dispose(),We.dispose(),nt.dispose(),ne.dispose(),Ne.dispose(),Qe.dispose(),W.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",ae),ke.removeEventListener("sessionend",Y),pe.stop()};function Ge(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let F=Fe.autoReset,te=Ee.enabled,ue=Ee.autoUpdate,me=Ee.needsUpdate,se=Ee.type;ee(),Fe.autoReset=F,Ee.enabled=te,Ee.autoUpdate=ue,Ee.needsUpdate=me,Ee.type=se}function ze(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Le(F){let te=F.target;te.removeEventListener("dispose",Le),ot(te)}function ot(F){vt(F),De.remove(F)}function vt(F){let te=De.get(F).programs;te!==void 0&&(te.forEach(function(ue){W.releaseProgram(ue)}),F.isShaderMaterial&&W.releaseShaderCache(F))}this.renderBufferDirect=function(F,te,ue,me,se,Ue){te===null&&(te=ve);let He=se.isMesh&&se.matrixWorld.determinant()<0,Ke=Je(F,te,ue,me,se);ye.setMaterial(me,He);let $e=ue.index,ht=1;if(me.wireframe===!0){if($e=D.getWireframeAttribute(ue),$e===void 0)return;ht=2}let yt=ue.drawRange,ut=ue.attributes.position,Et=yt.start*ht,Bt=(yt.start+yt.count)*ht;Ue!==null&&(Et=Math.max(Et,Ue.start*ht),Bt=Math.min(Bt,(Ue.start+Ue.count)*ht)),$e!==null?(Et=Math.max(Et,0),Bt=Math.min(Bt,$e.count)):ut!=null&&(Et=Math.max(Et,0),Bt=Math.min(Bt,ut.count));let nn=Bt-Et;if(nn<0||nn===1/0)return;Ne.setup(se,me,Ke,ue,$e);let Yt,Ot=xe;if($e!==null&&(Yt=k.get($e),Ot=qe,Ot.setIndex(Yt)),se.isMesh)me.wireframe===!0?(ye.setLineWidth(me.wireframeLinewidth*de()),Ot.setMode(P.LINES)):Ot.setMode(P.TRIANGLES);else if(se.isLine){let pt=me.linewidth;pt===void 0&&(pt=1),ye.setLineWidth(pt*de()),se.isLineSegments?Ot.setMode(P.LINES):se.isLineLoop?Ot.setMode(P.LINE_LOOP):Ot.setMode(P.LINE_STRIP)}else se.isPoints?Ot.setMode(P.POINTS):se.isSprite&&Ot.setMode(P.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)Wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))Ot.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let pt=se._multiDrawStarts,gn=se._multiDrawCounts,Wt=se._multiDrawCount,xi=$e?k.get($e).bytesPerElement:1,yo=De.get(me).currentProgram.getUniforms();for(let vi=0;vi<Wt;vi++)yo.setValue(P,"_gl_DrawID",vi),Ot.render(pt[vi]/xi,gn[vi])}else if(se.isInstancedMesh)Ot.renderInstances(Et,nn,se.count);else if(ue.isInstancedBufferGeometry){let pt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,gn=Math.min(ue.instanceCount,pt);Ot.renderInstances(Et,nn,gn)}else Ot.render(Et,nn)};function $t(F,te,ue){F.transparent===!0&&F.side===St&&F.forceSinglePass===!1?(F.side=Hn,F.needsUpdate=!0,Te(F,te,ue),F.side=er,F.needsUpdate=!0,Te(F,te,ue),F.side=St):Te(F,te,ue)}this.compile=function(F,te,ue=null){ue===null&&(ue=F),p=Ae.get(ue),p.init(te),w.push(p),ue.traverseVisible(function(se){se.isLight&&se.layers.test(te.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),F!==ue&&F.traverseVisible(function(se){se.isLight&&se.layers.test(te.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),p.setupLights();let me=new Set;return F.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ue=se.material;if(Ue)if(Array.isArray(Ue))for(let He=0;He<Ue.length;He++){let Ke=Ue[He];$t(Ke,ue,se),me.add(Ke)}else $t(Ue,ue,se),me.add(Ue)}),p=w.pop(),me},this.compileAsync=function(F,te,ue=null){let me=this.compile(F,te,ue);return new Promise(se=>{function Ue(){if(me.forEach(function(He){De.get(He).currentProgram.isReady()&&me.delete(He)}),me.size===0){se(F);return}setTimeout(Ue,10)}ge.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Ht=null;function N(F){Ht&&Ht(F)}function ae(){pe.stop()}function Y(){pe.start()}let pe=new M1;pe.setAnimationLoop(N),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(F){Ht=F,ke.setAnimationLoop(F),F===null?pe.stop():pe.start()},ke.addEventListener("sessionstart",ae),ke.addEventListener("sessionend",Y),this.render=function(F,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(te),te=ke.getCamera()),F.isScene===!0&&F.onBeforeRender(x,F,te,T),p=Ae.get(F,w.length),p.init(te),w.push(p),O.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),ie.setFromProjectionMatrix(O,Qi,te.reversedDepth),V=this.localClippingEnabled,J=_e.init(this.clippingPlanes,V),g=$.get(F,_.length),g.init(),_.push(g),ke.enabled===!0&&ke.isPresenting===!0){let Ue=x.xr.getDepthSensingMesh();Ue!==null&&le(Ue,te,-1/0,x.sortObjects)}le(F,te,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Q,z),Pe=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,Pe&&K.addToRenderList(g,F),this.info.render.frame++,J===!0&&_e.beginShadows();let ue=p.state.shadowsArray;Ee.render(ue,F,te),J===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=g.opaque,se=g.transmissive;if(p.setupLights(),te.isArrayCamera){let Ue=te.cameras;if(se.length>0)for(let He=0,Ke=Ue.length;He<Ke;He++){let $e=Ue[He];we(me,se,F,$e)}Pe&&K.render(F);for(let He=0,Ke=Ue.length;He<Ke;He++){let $e=Ue[He];be(g,F,$e,$e.viewport)}}else se.length>0&&we(me,se,F,te),Pe&&K.render(F),be(g,F,te);T!==null&&E===0&&(ce.updateMultisampleRenderTarget(T),ce.updateRenderTargetMipmap(T)),F.isScene===!0&&F.onAfterRender(x,F,te),Ne.resetDefaultState(),S=-1,b=null,w.pop(),w.length>0?(p=w[w.length-1],J===!0&&_e.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function le(F,te,ue,me){if(F.visible===!1)return;if(F.layers.test(te.layers)){if(F.isGroup)ue=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(te);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||ie.intersectsSprite(F)){me&&he.setFromMatrixPosition(F.matrixWorld).applyMatrix4(O);let He=ne.update(F),Ke=F.material;Ke.visible&&g.push(F,He,Ke,ue,he.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||ie.intersectsObject(F))){let He=ne.update(F),Ke=F.material;if(me&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),he.copy(F.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),he.copy(He.boundingSphere.center)),he.applyMatrix4(F.matrixWorld).applyMatrix4(O)),Array.isArray(Ke)){let $e=He.groups;for(let ht=0,yt=$e.length;ht<yt;ht++){let ut=$e[ht],Et=Ke[ut.materialIndex];Et&&Et.visible&&g.push(F,He,Et,ue,he.z,ut)}}else Ke.visible&&g.push(F,He,Ke,ue,he.z,null)}}let Ue=F.children;for(let He=0,Ke=Ue.length;He<Ke;He++)le(Ue[He],te,ue,me)}function be(F,te,ue,me){let se=F.opaque,Ue=F.transmissive,He=F.transparent;p.setupLightsView(ue),J===!0&&_e.setGlobalState(x.clippingPlanes,ue),me&&ye.viewport(C.copy(me)),se.length>0&&Me(se,te,ue),Ue.length>0&&Me(Ue,te,ue),He.length>0&&Me(He,te,ue),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function we(F,te,ue,me){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[me.id]===void 0&&(p.state.transmissionRenderTarget[me.id]=new Bi(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?ia:tr,minFilter:dn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let Ue=p.state.transmissionRenderTarget[me.id],He=me.viewport||C;Ue.setSize(He.z*x.transmissionResolutionScale,He.w*x.transmissionResolutionScale);let Ke=x.getRenderTarget(),$e=x.getActiveCubeFace(),ht=x.getActiveMipmapLevel();x.setRenderTarget(Ue),x.getClearColor(I),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),Pe&&K.render(ue);let yt=x.toneMapping;x.toneMapping=zr;let ut=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),p.setupLightsView(me),J===!0&&_e.setGlobalState(x.clippingPlanes,me),Me(F,ue,me),ce.updateMultisampleRenderTarget(Ue),ce.updateRenderTargetMipmap(Ue),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Bt=0,nn=te.length;Bt<nn;Bt++){let Yt=te[Bt],Ot=Yt.object,pt=Yt.geometry,gn=Yt.material,Wt=Yt.group;if(gn.side===St&&Ot.layers.test(me.layers)){let xi=gn.side;gn.side=Hn,gn.needsUpdate=!0,it(Ot,ue,me,pt,gn,Wt),gn.side=xi,gn.needsUpdate=!0,Et=!0}}Et===!0&&(ce.updateMultisampleRenderTarget(Ue),ce.updateRenderTargetMipmap(Ue))}x.setRenderTarget(Ke,$e,ht),x.setClearColor(I,L),ut!==void 0&&(me.viewport=ut),x.toneMapping=yt}function Me(F,te,ue){let me=te.isScene===!0?te.overrideMaterial:null;for(let se=0,Ue=F.length;se<Ue;se++){let He=F[se],Ke=He.object,$e=He.geometry,ht=He.group,yt=He.material;yt.allowOverride===!0&&me!==null&&(yt=me),Ke.layers.test(ue.layers)&&it(Ke,te,ue,$e,yt,ht)}}function it(F,te,ue,me,se,Ue){F.onBeforeRender(x,te,ue,me,se,Ue),F.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),se.onBeforeRender(x,te,ue,me,F,Ue),se.transparent===!0&&se.side===St&&se.forceSinglePass===!1?(se.side=Hn,se.needsUpdate=!0,x.renderBufferDirect(ue,te,me,se,F,Ue),se.side=er,se.needsUpdate=!0,x.renderBufferDirect(ue,te,me,se,F,Ue),se.side=St):x.renderBufferDirect(ue,te,me,se,F,Ue),F.onAfterRender(x,te,ue,me,se,Ue)}function Te(F,te,ue){te.isScene!==!0&&(te=ve);let me=De.get(F),se=p.state.lights,Ue=p.state.shadowsArray,He=se.state.version,Ke=W.getParameters(F,se.state,Ue,te,ue),$e=W.getProgramCacheKey(Ke),ht=me.programs;me.environment=F.isMeshStandardMaterial?te.environment:null,me.fog=te.fog,me.envMap=(F.isMeshStandardMaterial?nt:We).get(F.envMap||me.environment),me.envMapRotation=me.environment!==null&&F.envMap===null?te.environmentRotation:F.envMapRotation,ht===void 0&&(F.addEventListener("dispose",Le),ht=new Map,me.programs=ht);let yt=ht.get($e);if(yt!==void 0){if(me.currentProgram===yt&&me.lightsStateVersion===He)return Ze(F,Ke),yt}else Ke.uniforms=W.getUniforms(F),F.onBeforeCompile(Ke,x),yt=W.acquireProgram(Ke,$e),ht.set($e,yt),me.uniforms=Ke.uniforms;let ut=me.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(ut.clippingPlanes=_e.uniform),Ze(F,Ke),me.needsLights=Ve(F),me.lightsStateVersion=He,me.needsLights&&(ut.ambientLightColor.value=se.state.ambient,ut.lightProbe.value=se.state.probe,ut.directionalLights.value=se.state.directional,ut.directionalLightShadows.value=se.state.directionalShadow,ut.spotLights.value=se.state.spot,ut.spotLightShadows.value=se.state.spotShadow,ut.rectAreaLights.value=se.state.rectArea,ut.ltc_1.value=se.state.rectAreaLTC1,ut.ltc_2.value=se.state.rectAreaLTC2,ut.pointLights.value=se.state.point,ut.pointLightShadows.value=se.state.pointShadow,ut.hemisphereLights.value=se.state.hemi,ut.directionalShadowMap.value=se.state.directionalShadowMap,ut.directionalShadowMatrix.value=se.state.directionalShadowMatrix,ut.spotShadowMap.value=se.state.spotShadowMap,ut.spotLightMatrix.value=se.state.spotLightMatrix,ut.spotLightMap.value=se.state.spotLightMap,ut.pointShadowMap.value=se.state.pointShadowMap,ut.pointShadowMatrix.value=se.state.pointShadowMatrix),me.currentProgram=yt,me.uniformsList=null,yt}function Oe(F){if(F.uniformsList===null){let te=F.currentProgram.getUniforms();F.uniformsList=la.seqWithValue(te.seq,F.uniforms)}return F.uniformsList}function Ze(F,te){let ue=De.get(F);ue.outputColorSpace=te.outputColorSpace,ue.batching=te.batching,ue.batchingColor=te.batchingColor,ue.instancing=te.instancing,ue.instancingColor=te.instancingColor,ue.instancingMorph=te.instancingMorph,ue.skinning=te.skinning,ue.morphTargets=te.morphTargets,ue.morphNormals=te.morphNormals,ue.morphColors=te.morphColors,ue.morphTargetsCount=te.morphTargetsCount,ue.numClippingPlanes=te.numClippingPlanes,ue.numIntersection=te.numClipIntersection,ue.vertexAlphas=te.vertexAlphas,ue.vertexTangents=te.vertexTangents,ue.toneMapping=te.toneMapping}function Je(F,te,ue,me,se){te.isScene!==!0&&(te=ve),ce.resetTextureUnits();let Ue=te.fog,He=me.isMeshStandardMaterial?te.environment:null,Ke=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:zs,$e=(me.isMeshStandardMaterial?nt:We).get(me.envMap||He),ht=me.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,yt=!!ue.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),ut=!!ue.morphAttributes.position,Et=!!ue.morphAttributes.normal,Bt=!!ue.morphAttributes.color,nn=zr;me.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(nn=x.toneMapping);let Yt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ot=Yt!==void 0?Yt.length:0,pt=De.get(me),gn=p.state.lights;if(J===!0&&(V===!0||F!==b)){let ii=F===b&&me.id===S;_e.setState(me,F,ii)}let Wt=!1;me.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==gn.state.version||pt.outputColorSpace!==Ke||se.isBatchedMesh&&pt.batching===!1||!se.isBatchedMesh&&pt.batching===!0||se.isBatchedMesh&&pt.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&pt.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&pt.instancing===!1||!se.isInstancedMesh&&pt.instancing===!0||se.isSkinnedMesh&&pt.skinning===!1||!se.isSkinnedMesh&&pt.skinning===!0||se.isInstancedMesh&&pt.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&pt.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&pt.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&pt.instancingMorph===!1&&se.morphTexture!==null||pt.envMap!==$e||me.fog===!0&&pt.fog!==Ue||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==_e.numPlanes||pt.numIntersection!==_e.numIntersection)||pt.vertexAlphas!==ht||pt.vertexTangents!==yt||pt.morphTargets!==ut||pt.morphNormals!==Et||pt.morphColors!==Bt||pt.toneMapping!==nn||pt.morphTargetsCount!==Ot)&&(Wt=!0):(Wt=!0,pt.__version=me.version);let xi=pt.currentProgram;Wt===!0&&(xi=Te(me,te,se));let yo=!1,vi=!1,za=!1,xn=xi.getUniforms(),Pi=pt.uniforms;if(ye.useProgram(xi.program)&&(yo=!0,vi=!0,za=!0),me.id!==S&&(S=me.id,vi=!0),yo||b!==F){ye.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),xn.setValue(P,"projectionMatrix",F.projectionMatrix),xn.setValue(P,"viewMatrix",F.matrixWorldInverse);let ui=xn.map.cameraPosition;ui!==void 0&&ui.setValue(P,oe.setFromMatrixPosition(F.matrixWorld)),Se.logarithmicDepthBuffer&&xn.setValue(P,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&xn.setValue(P,"isOrthographic",F.isOrthographicCamera===!0),b!==F&&(b=F,vi=!0,za=!0)}if(se.isSkinnedMesh){xn.setOptional(P,se,"bindMatrix"),xn.setOptional(P,se,"bindMatrixInverse");let ii=se.skeleton;ii&&(ii.boneTexture===null&&ii.computeBoneTexture(),xn.setValue(P,"boneTexture",ii.boneTexture,ce))}se.isBatchedMesh&&(xn.setOptional(P,se,"batchingTexture"),xn.setValue(P,"batchingTexture",se._matricesTexture,ce),xn.setOptional(P,se,"batchingIdTexture"),xn.setValue(P,"batchingIdTexture",se._indirectTexture,ce),xn.setOptional(P,se,"batchingColorTexture"),se._colorsTexture!==null&&xn.setValue(P,"batchingColorTexture",se._colorsTexture,ce));let Di=ue.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&re.update(se,ue,xi),(vi||pt.receiveShadow!==se.receiveShadow)&&(pt.receiveShadow=se.receiveShadow,xn.setValue(P,"receiveShadow",se.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(Pi.envMap.value=$e,Pi.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),me.isMeshStandardMaterial&&me.envMap===null&&te.environment!==null&&(Pi.envMapIntensity.value=te.environmentIntensity),vi&&(xn.setValue(P,"toneMappingExposure",x.toneMappingExposure),pt.needsLights&&Ce(Pi,za),Ue&&me.fog===!0&&j.refreshFogUniforms(Pi,Ue),j.refreshMaterialUniforms(Pi,me,B,G,p.state.transmissionRenderTarget[F.id]),la.upload(P,Oe(pt),Pi,ce)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(la.upload(P,Oe(pt),Pi,ce),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&xn.setValue(P,"center",se.center),xn.setValue(P,"modelViewMatrix",se.modelViewMatrix),xn.setValue(P,"normalMatrix",se.normalMatrix),xn.setValue(P,"modelMatrix",se.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let ii=me.uniformsGroups;for(let ui=0,th=ii.length;ui<th;ui++){let Es=ii[ui];Qe.update(Es,xi),Qe.bind(Es,xi)}}return xi}function Ce(F,te){F.ambientLightColor.needsUpdate=te,F.lightProbe.needsUpdate=te,F.directionalLights.needsUpdate=te,F.directionalLightShadows.needsUpdate=te,F.pointLights.needsUpdate=te,F.pointLightShadows.needsUpdate=te,F.spotLights.needsUpdate=te,F.spotLightShadows.needsUpdate=te,F.rectAreaLights.needsUpdate=te,F.hemisphereLights.needsUpdate=te}function Ve(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(F,te,ue){let me=De.get(F);me.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),De.get(F.texture).__webglTexture=te,De.get(F.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:ue,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,te){let ue=De.get(F);ue.__webglFramebuffer=te,ue.__useDefaultFramebuffer=te===void 0};let tt=P.createFramebuffer();this.setRenderTarget=function(F,te=0,ue=0){T=F,M=te,E=ue;let me=!0,se=null,Ue=!1,He=!1;if(F){let $e=De.get(F);if($e.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(P.FRAMEBUFFER,null),me=!1;else if($e.__webglFramebuffer===void 0)ce.setupRenderTarget(F);else if($e.__hasExternalTextures)ce.rebindTextures(F,De.get(F.texture).__webglTexture,De.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let ut=F.depthTexture;if($e.__boundDepthTexture!==ut){if(ut!==null&&De.has(ut)&&(F.width!==ut.image.width||F.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(F)}}let ht=F.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(He=!0);let yt=De.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(yt[te])?se=yt[te][ue]:se=yt[te],Ue=!0):F.samples>0&&ce.useMultisampledRTT(F)===!1?se=De.get(F).__webglMultisampledFramebuffer:Array.isArray(yt)?se=yt[ue]:se=yt,C.copy(F.viewport),R.copy(F.scissor),A=F.scissorTest}else C.copy(H).multiplyScalar(B).floor(),R.copy(q).multiplyScalar(B).floor(),A=Z;if(ue!==0&&(se=tt),ye.bindFramebuffer(P.FRAMEBUFFER,se)&&me&&ye.drawBuffers(F,se),ye.viewport(C),ye.scissor(R),ye.setScissorTest(A),Ue){let $e=De.get(F.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+te,$e.__webglTexture,ue)}else if(He){let $e=te;for(let ht=0;ht<F.textures.length;ht++){let yt=De.get(F.textures[ht]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ht,yt.__webglTexture,ue,$e)}}else if(F!==null&&ue!==0){let $e=De.get(F.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$e.__webglTexture,ue)}S=-1},this.readRenderTargetPixels=function(F,te,ue,me,se,Ue,He,Ke=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=De.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&He!==void 0&&($e=$e[He]),$e){ye.bindFramebuffer(P.FRAMEBUFFER,$e);try{let ht=F.textures[Ke],yt=ht.format,ut=ht.type;if(!Se.textureFormatReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=F.width-me&&ue>=0&&ue<=F.height-se&&(F.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ke),P.readPixels(te,ue,me,se,Xe.convert(yt),Xe.convert(ut),Ue))}finally{let ht=T!==null?De.get(T).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(F,te,ue,me,se,Ue,He,Ke=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=De.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&He!==void 0&&($e=$e[He]),$e)if(te>=0&&te<=F.width-me&&ue>=0&&ue<=F.height-se){ye.bindFramebuffer(P.FRAMEBUFFER,$e);let ht=F.textures[Ke],yt=ht.format,ut=ht.type;if(!Se.textureFormatReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Et),P.bufferData(P.PIXEL_PACK_BUFFER,Ue.byteLength,P.STREAM_READ),F.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ke),P.readPixels(te,ue,me,se,Xe.convert(yt),Xe.convert(ut),0);let Bt=T!==null?De.get(T).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,Bt);let nn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Z0(P,nn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Et),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ue),P.deleteBuffer(Et),P.deleteSync(nn),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,te=null,ue=0){let me=Math.pow(2,-ue),se=Math.floor(F.image.width*me),Ue=Math.floor(F.image.height*me),He=te!==null?te.x:0,Ke=te!==null?te.y:0;ce.setTexture2D(F,0),P.copyTexSubImage2D(P.TEXTURE_2D,ue,0,0,He,Ke,se,Ue),ye.unbindTexture()};let ct=P.createFramebuffer(),at=P.createFramebuffer();this.copyTextureToTexture=function(F,te,ue=null,me=null,se=0,Ue=null){Ue===null&&(se!==0?(Wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ue=se,se=0):Ue=0);let He,Ke,$e,ht,yt,ut,Et,Bt,nn,Yt=F.isCompressedTexture?F.mipmaps[Ue]:F.image;if(ue!==null)He=ue.max.x-ue.min.x,Ke=ue.max.y-ue.min.y,$e=ue.isBox3?ue.max.z-ue.min.z:1,ht=ue.min.x,yt=ue.min.y,ut=ue.isBox3?ue.min.z:0;else{let Di=Math.pow(2,-se);He=Math.floor(Yt.width*Di),Ke=Math.floor(Yt.height*Di),F.isDataArrayTexture?$e=Yt.depth:F.isData3DTexture?$e=Math.floor(Yt.depth*Di):$e=1,ht=0,yt=0,ut=0}me!==null?(Et=me.x,Bt=me.y,nn=me.z):(Et=0,Bt=0,nn=0);let Ot=Xe.convert(te.format),pt=Xe.convert(te.type),gn;te.isData3DTexture?(ce.setTexture3D(te,0),gn=P.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(ce.setTexture2DArray(te,0),gn=P.TEXTURE_2D_ARRAY):(ce.setTexture2D(te,0),gn=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,te.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,te.unpackAlignment);let Wt=P.getParameter(P.UNPACK_ROW_LENGTH),xi=P.getParameter(P.UNPACK_IMAGE_HEIGHT),yo=P.getParameter(P.UNPACK_SKIP_PIXELS),vi=P.getParameter(P.UNPACK_SKIP_ROWS),za=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Yt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Yt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ht),P.pixelStorei(P.UNPACK_SKIP_ROWS,yt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ut);let xn=F.isDataArrayTexture||F.isData3DTexture,Pi=te.isDataArrayTexture||te.isData3DTexture;if(F.isDepthTexture){let Di=De.get(F),ii=De.get(te),ui=De.get(Di.__renderTarget),th=De.get(ii.__renderTarget);ye.bindFramebuffer(P.READ_FRAMEBUFFER,ui.__webglFramebuffer),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,th.__webglFramebuffer);for(let Es=0;Es<$e;Es++)xn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,De.get(F).__webglTexture,se,ut+Es),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,De.get(te).__webglTexture,Ue,nn+Es)),P.blitFramebuffer(ht,yt,He,Ke,Et,Bt,He,Ke,P.DEPTH_BUFFER_BIT,P.NEAREST);ye.bindFramebuffer(P.READ_FRAMEBUFFER,null),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(se!==0||F.isRenderTargetTexture||De.has(F)){let Di=De.get(F),ii=De.get(te);ye.bindFramebuffer(P.READ_FRAMEBUFFER,ct),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,at);for(let ui=0;ui<$e;ui++)xn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Di.__webglTexture,se,ut+ui):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Di.__webglTexture,se),Pi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ii.__webglTexture,Ue,nn+ui):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ii.__webglTexture,Ue),se!==0?P.blitFramebuffer(ht,yt,He,Ke,Et,Bt,He,Ke,P.COLOR_BUFFER_BIT,P.NEAREST):Pi?P.copyTexSubImage3D(gn,Ue,Et,Bt,nn+ui,ht,yt,He,Ke):P.copyTexSubImage2D(gn,Ue,Et,Bt,ht,yt,He,Ke);ye.bindFramebuffer(P.READ_FRAMEBUFFER,null),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Pi?F.isDataTexture||F.isData3DTexture?P.texSubImage3D(gn,Ue,Et,Bt,nn,He,Ke,$e,Ot,pt,Yt.data):te.isCompressedArrayTexture?P.compressedTexSubImage3D(gn,Ue,Et,Bt,nn,He,Ke,$e,Ot,Yt.data):P.texSubImage3D(gn,Ue,Et,Bt,nn,He,Ke,$e,Ot,pt,Yt):F.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ue,Et,Bt,He,Ke,Ot,pt,Yt.data):F.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ue,Et,Bt,Yt.width,Yt.height,Ot,Yt.data):P.texSubImage2D(P.TEXTURE_2D,Ue,Et,Bt,He,Ke,Ot,pt,Yt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Wt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xi),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yo),P.pixelStorei(P.UNPACK_SKIP_ROWS,vi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,za),Ue===0&&te.generateMipmaps&&P.generateMipmap(gn),ye.unbindTexture()},this.initRenderTarget=function(F){De.get(F).__webglFramebuffer===void 0&&ce.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ce.setTextureCube(F,0):F.isData3DTexture?ce.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ce.setTexture2DArray(F,0):ce.setTexture2D(F,0),ye.unbindTexture()},this.resetState=function(){M=0,E=0,T=null,ye.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var{abs:E1,cos:Sd,sin:kr,floor:C1,max:p_}=Math,yu=i=>{let e=Be(i,0,1);return e*e*(3-2*e)};function _u(i,e,t,n){let r=p_(0,C1((i-36)/62));for(let s=r;s<=r+3;s++){let o=28+s*62+9*kr(s*14.8),a=o-i;if(a>146||a<-24)continue;let l=yu((146-a)/52)*yu((a+24)/14),c=t||kr(.58*s+1)>0?1:-1,u=c*(9.8+2.2*Sd(s*7.42)),f=e*u+1.25*kr(e*1.83+s)+s*13.17;for(let m=0;m<20;m++){let h=39.3*s+m*12.83,d=m<2?"brush":m<4?"can":m<9?"tape":"dust",v=m>=14,g=-10+f*(v?1.56:d==="tape"?1.17:1)+m*20.14+4.6*kr(h+1),p=g-48*C1((g+24)/48),_=o+9*kr(h*7.35)+1.15*kr(h+e*2.14),w=t?yi(_,e):26,x=l*yu((23-E1(p))/6)*yu((w-p)/(d==="dust"?5:1.5));if(x<=.002)continue;let y=mt(_)+p,M=Ie(y,_),E=E1(kr(h+g*.74)),T=h-g*1.83;if(d==="dust"){let S=v?.29:.5;n(d,y,M+(v?.1:.42+.41*E),_,x*S,h,(v?12:9.6)+2*kr(h+e),v?.46:2.5+1.1*E,h+e*c*.68)}else if(d==="brush"){let S=.51+.13*Sd(h*5.1);n(d,y,M+S*.91+E*E*.28,_,x,T,S,S,M)}else d==="can"?n(d,y,M+.14+.32*E,_,x,T*2.72,.14,.3,M):n(d,y,M+.14+(1.35+.42*kr(h))*E*E,_,x,T*.48,.33+.12*Sd(h),.074,M)}}}function m_(){let i=[],e=[],t=137,n=()=>((t=Math.imul(t,1664525)+1013904223>>>0)>>>0)/4294967296,r=()=>new X(n()-.5,n()-.5,n()-.5).normalize();function s(a,l,c,u){let f=a.clone().addScaledVector(l,u);i.push(...a.toArray(),...f.toArray());let m=(1.05-c*.17)*(.54+n()*.58);if(e.push(.26*m,.104*m,.028*m,.51*m,.26*m,.072*m),c>0)for(let h=0;h<2;h++)s(f,l.clone().addScaledVector(r(),.84).normalize(),c-1,u*(.61+n()*.28))}for(let a=0;a<26;a++)s(new X,r(),4,.29+n()*.1);let o=new gt;return o.setAttribute("position",new ft(i,3)),o.setAttribute("color",new ft(e,3)),o}function g_(i,e){let t=new Mn,n=new Nt;t.setIndex(n.index),t.setAttribute("position",n.attributes.position);let r=()=>new tn(new Float32Array(176),4).setUsage(Rt),s=r(),o=r();t.setAttribute("center",s),t.setAttribute("shape",o);let a=new bt({uniforms:{mist:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),l=new lt(t,a);return l.frustumCulled=!1,l.renderOrder=2,l.name="Windblown sand",i.add(l),{add(c,u,f,m,h,d,v){let g=t.instanceCount++;s.setXYZW(g,c,u,-f,m),o.setXYZW(g,h,d,0,v)},reset(){t.instanceCount=0},flush(){l.visible=!!t.instanceCount,s.needsUpdate=o.needsUpdate=!0}}}function R1(i,e){let t=g_(i,e),n=m_(),r=[],s=new kt;function o(d,v,g,p){let _=new bn(d,v,g);return _.name=p,_.frustumCulled=!1,_.instanceMatrix.setUsage(Rt),i.add(_),_}let a=o(new zi(.94,.94,1,8),new Mt({metalness:.57,roughness:.42}),8,"Rolling scrap"),l=o(new Nt,new Br({side:St}),20,"Torn pennants"),c=o(new yl(1,12).rotateX(-Math.PI/2),new Ft({color:4399892,transparent:!0,opacity:.27,depthWrite:!1}),16,"Brush shadows"),u=new st,f=0;function m(d,v,g,p,_,w,x,y,M,E){s.position.set(v,g,-p),s.rotation.set(_,w,x),s.scale.set(y,M,E),s.updateMatrix(),d.setMatrixAt(d.count++,s.matrix)}function h(d,v,g,p,_,w,x,y,M){if(d==="dust"){t.add(v,g,p,_,x,y,M);return}if(d==="brush"){if(f>=r.length){let T=new ks(n,new us({vertexColors:!0,transparent:!0,depthWrite:!1}));T.name="Tumbleweed",i.add(T),r.push(T)}let E=r[f++];E.visible=!0,E.position.set(v,g,-p),E.material.opacity=_,E.rotation.set(.18*Math.cos(w),.33*Math.sin(w*.34),w,"ZXY"),E.scale.set(x,x*.94,x)}else if(d==="can")a.setColorAt(a.count,u.set(a.count%2?11355424:11380117)),m(a,v,g,p,w,.4,w*.72,x*_,y*_,x*_);else{l.setColorAt(l.count,u.set(l.count%3?4271908:15629857)),m(l,v,g,p,w*1.5,Math.sin(w),.55*Math.cos(w),x*_,y*_,1);return}m(c,v,M+.046,p,0,0,0,x*.86*_,1,x*.62*_)}return(d,v,g)=>{f=c.count=l.count=a.count=0,t.reset(),_u(d,v,g,h);for(let p=f;p<r.length;p++)r[p].visible=!1;for(let p of[c,a,l])p.visible=p.count>0,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0);t.flush()}}var Fl=i=>[1.223,1.37,1.327,1.2295,1.327][i];function I1(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new It,u=i===1||i===4,f=i===0,m=i===2,h=e(),d=e(),v=e(),g=e(),p=e(),_=e(),w=[5464426,1063218,16119803,13963809,14937846][i],x=[13168636,8974380,411851,15856107,35583][i],y=u?15398126:1384497,M=1250841,E=4277066,T=395531,S=12105130,b=1253930,C=Fl(i),{sin:R,cos:A,PI:I}=Math,L=(q,Z,ie)=>q.map((J,V)=>J+(Z[V]-J)*ie);function U(q,Z,ie,...J){for(let V=1;V<J.length;V++)q.bar(Z,ie,J[V-1],J[V],7)}function G(q,Z,ie,J=!1){let V=[],O=ie[0].length;for(let he=1;he<ie.length;he++)for(let ve=1;ve<O;ve++){let Pe=he*O+ve;V.push(Pe-O-1,Pe-1,Pe,Pe-O-1,Pe,Pe-O)}let oe=new gt;oe.setAttribute("position",new ft(ie.flat(2),3)),oe.setIndex(J?V.reverse():V),oe.computeVertexNormals(),q.put(oe,Z,0,0,0)}function B(q,Z,ie,J=!1,V=4){let O=ie[0].map((ve,Pe)=>new Mi(ie.map(de=>new X(...de[Pe])),!1,"catmullrom",.42)),oe=V*(ie.length-1),he=Array.from({length:oe+1},(ve,Pe)=>O.map(de=>de.getPoint(Pe/oe).toArray()));return G(q,Z,he,J),he}let Q=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];g.box(M,0,.762,0,1.27,.534,3.71),g.box(3093558,0,.479,0,1.2,.072,3.25),g.box(T,0,.937,.01,1.349,.344,1.676);let z=Q[0][0],H=Q[11][0];g.box(M,0,.851,z+.123,1.507,.45,.293),g.box(M,0,.91,H-.117,1.484,.572,.254),g.box(E,0,.582,z+.18,1.126,.088,.544,.18);for(let q of[-1,1]){let Z=(W,j,$)=>[W*q,j,$],ie=(W,j,$,...Ae)=>U(W,j,$,...Ae.map(_e=>Z(..._e))),J=(W,j,$,Ae,_e,Ee)=>G(W,j,[[Z(...$),Z(...Ae)],[Z(...Ee),Z(..._e)]],q<0),V=Q.map(([W,j,$,Ae,_e,Ee],K)=>{let re=K===0?.031:K===11?-.043:0;return[Z(0,j,W),Z($*.59,j*.72+Ae*.28+.006,W),Z($,Ae,W+re*.46),Z($*.43+_e*.57,Ae*.51+Ee*.49+.015,W+re*.76),Z(_e,Ee,W+re)]}),O=(W,j,$,Ae,_e=0,Ee=4)=>B(W,j,V.slice($,Ae+1).map(K=>K.slice(_e,Ee+1)),q<0),oe=O(h,w,0,3),he=O(v,b,3,5),ve=O(h,u?M:w,5,8,0,2),Pe=O(v,659737,5,8,2,4),de=O(v,b,8,10,0,2);O(h,u?M:w,8,10,2,4),O(h,w,10,11),U(g,M,.013,...V[3]),U(g,M,.016,...V[5].slice(0,3)),U(g,M,.012,...V[8].slice(0,3)),U(g,M,.012,...de.map(W=>W[2])),U(g,M,.02,...he.map(W=>W[2])),U(g,M,.02,...ve.map(W=>W[2])),U(g,M,.021,...Pe[Pe.length-1]),U(g,M,.016,...Pe[8]),U(g,M,.016,...Pe.map(W=>W[2])),U(g,E,.007,...oe.map(W=>W[2]));let P=(W,j,$)=>G(h,w,[W,W.map(([Ae,_e,Ee])=>[Ae,$,j])]);if(P(V[0],z-.013,1.016),P(V[11],H+.012,u?1.12:1.057),u){let W=[...he,...ve.slice(1),...de.slice(1)].map(j=>j[2]);U(g,E,.025,...W),U(_,x,.008,...W.map(([j,$,Ae])=>[j+q*.012,$+.02,Ae])),ie(g,E,.028,[.655,1.466,-.399],[.919,1.512,-.48]),g.box(M,q*.933,1.517,-.482,.117,.062,.101)}else ie(g,M,.025,[.727,1.268,-.126],[.883,1.339,-.182]),h.put(new Rn(1,12,7).scale(.1,.056,.057),m?M:w,q*.905,1.349,-.19),d.box(S,q*.91,1.35,-.143,.136,.066,.012,0,-q*.16);let fe=u?.931:.847,ge=u?1.32:1.17,ye=V.map(W=>W[4]).map(([W,j,$])=>{let Ae=Math.abs($)<.793?fe:.635;return[[W,j,$],Z(Ae,j-.06,$),Z(Ae,.675,$),Z(Ae-.054,.548,$)]});B(h,w,ye,q<0,3);for(let W of[-1,1]){let j=[],$=[],Ae=[],_e=u?1.62:1.45;for(let Ee=0;Ee<=26;Ee++){let K=_e*(2*Ee/26-1),re=C*W+(.647+Math.max(0,1.327-C)*Math.max(0,W*R(K)))*R(K),xe=.62+.657*A(K),qe=1.116+.046*A(K),Xe=.642+.179*A(K),Ne=.702+(u?.706:.604)*A(K);j.push([Z(Xe-.043,Ne-.046,re),Z(Xe+.015,Ne,re),Z(.946,xe+.055,re),Z(qe-.027,xe+.007,re),Z(qe,xe-.024,re)]),$.push([Z(qe,xe-.023,re),Z(qe-.007,xe-.06,re),Z(qe-.066,xe-.065,re),Z(.694,xe-.088,re)]),Ae.push(Z(qe,xe-.024,re))}if(G(h,m?W<0?w:x:u?w:2106408,j,q<0),m&&W<0){let Ee=j.slice(1,12).map((K,re)=>{let xe=L(K[3],K[4],.11),qe=L(K[2],K[3],.43+re*.048);return[xe,qe].map(([Xe,Ne,Qe])=>[Xe+.005*q,Ne+.006,Qe-.005])});G(_,x,Ee,q<0)}G(h,T,$,q<0),U(g,M,.011,...Ae);for(let Ee=3;Ee<25;Ee+=5){let[K,re,xe]=Ae[Ee];d.bar(S,.009,[K-.01*q,re,xe],[K+.005*q,re,xe],6)}}let Fe=(W,j,$=0)=>[fe+$+.025*(j-.646),j,W];J(h,w,Fe(-.764,.645),Fe(.763,.645),Fe(.763,ge),Fe(-.764,ge));let De=(W,j,$,Ae,_e,Ee)=>{J(_,W,Fe(j,$,.006),Fe(j+Ee,$,.006),Fe(Ae+Ee,_e,.006),Fe(Ae,_e,.006))};if(u){for(let W=0;W<3;W++){let j=-.353+.088*W;De(W===2?y:x,j,.686,j+.192,1.244,.057),De(W===0?y:x,j+.539,.774,j+.67,1.112,.054)}J(_,x,Fe(-.255,.757,.009),Fe(.217,.907,.009),Fe(.245,1.007,.009),Fe(-.214,.866,.009)),J(_,y,Fe(.218,1.013,.009),Fe(.742,1.187,.009),Fe(.742,1.234,.009),Fe(.216,1.068,.009)),ie(g,T,.013,Fe(-.524,1.304,.015),Fe(-.476,.671,.015),Fe(.614,.671,.015),Fe(.567,1.323,.015))}else if(m){J(_,x,Fe(-.71,.658,.01),Fe(.72,.658,.01),Fe(.72,.974,.01),Fe(-.71,.775,.01)),De(x,.301,.793,.609,1.169,.149),De(6471423,.236,.819,.526,1.169,.022),ie(g,T,.007,Fe(.59,1.17,.013),Fe(.58,.676,.013),Fe(-.517,.676,.013),Fe(-.52,1.163,.013));for(let W=0;W<2;W++){let j=(Ae,_e)=>Fe(-.23-q*(Ae+(W-.5)*.169+.024*_e),1.003+_e*.106,.018),$=(Ae,_e)=>[[-Ae,-_e*.67],[-Ae,_e*.67],[-Ae*.53,_e],[Ae*.53,_e],[Ae,_e*.67],[Ae,-_e*.67],[Ae*.53,-_e],[-Ae*.53,-_e],[-Ae,-_e*.67]].map(([Ee,K])=>j(Ee,W?.395+.606*K:K));G(_,T,[$(.071,1),$(.04,W?.55:.734)].map(Ae=>Ae.map(_e=>Z(..._e)))),W&&J(_,T,j(.035,.171),j(.071,.171),j(.017,-1),j(-.022,-1))}g.box(T,q*.486,1.715,.176,.044,.121,.16),J(_,x,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),J(_,x,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{De(x,-.394,.659,-.067,1.172,.198),De(y,-.172,.659,.155,1.172,.039);for(let W=0;W<4;W++)De(T,-.702+W*.056,.73,-.643+W*.056,1.071,.036);ie(g,T,.01,Fe(.616,1.2,.014),Fe(.615,.67,.014),Fe(-.504,.67,.014))}g.box(M,q*(fe+.018),ge-.063,.47,.026,.034,.153),ie(g,M,.049,[fe,.58,-.708],[fe,.58,.707]),ie(d,S,.014,[fe+.04,.574,-.695],[fe+.04,.574,.695]);let ce=z-.047,We=u?1.102:1.056,nt=u?.626:.884,k=u?.178:.135,ne=(u?[[.042,We-.055],[.124,We],[.323,We-.013],[.388,We-.096],[.319,nt+.054],[.226,nt],[.078,nt+.036]]:[[.028,We-.023],[.088,We],[.281,We-.014],[.294,We-.06],[.266,nt+.016],[.106,nt],[.031,nt+.037]]).map(([W,j])=>Z(W,j,ce));ne.push(ne[0]),G(h,T,[ne,ne.map(()=>Z(k,(We+nt)/2,ce-.002))]),U(m?_:d,m?x:u?E:S,u||m?.02:.011,...ne);for(let W=0;W<7;W++){let j=.07+W*(u?.041:.032);ie(g,u?M:E,.007,[j,nt+.036,ce-.006],[j,We-.025,ce-.006])}if(u){ie(p,12124159,.016,[.433,1.092,ce],[.78,1.122,z-.017],[.88,1.165,-1.886]),ie(p,x,.008,[.462,1.063,ce],[.781,1.09,z-.017]),ie(g,M,.027,[.39,.668,ce],[.725,.737,ce],[.864,1.044,-1.928]);for(let W=0;W<3;W++)ie(g,E,.013,[.473,.766+W*.052,ce],[.689,.824+W*.052,ce])}else if(m){J(_,T,[.313,.917,ce-.012],[.715,.924,ce+.006],[.796,1.084,ce+.052],[.34,1.047,ce-.01]),g.box(T,q*.529,.985,ce,.378,.118,.036);for(let $ of[.428,.588])d.bar(E,.043,Z($,.997,ce-.022),Z($,.997,ce-.027),20),g.bar(b,.032,Z($,.997,ce-.028),Z($,.997,ce-.031),16),p.bar(16773066,.012,Z($,.997,ce-.032),Z($,.997,ce-.033),12);for(let $ of[.354,.515])ie(p,16755466,.014,[$,1.005,ce-.036],[$+.04,.956,ce-.036],[$+.112,.961,ce-.036],[$+.166,1.024,ce-.036]);ie(p,16759066,.009,[.34,1.017,ce-.036],[.569,1.027,ce-.036],[.732,1.041,ce-.036]);let W=[[0,ce-.056,.83,.584],[.46,ce-.053,.849,.584],[.74,ce-.029,.884,.598],[.87,ce+.008,.922,.605],[1.013,ce+.061,.979,.639],[1.12,ce+.134,1.015,.703]],j=W.map(([$,Ae,_e,Ee])=>[Z($,_e+.023,Ae+.084),Z($,_e,Ae),Z($,_e-.057,Ae-.016),Z($,_e-.079,Ae+.014)]);B(h,w,j,q<0),B(h,w,W.slice(3).map(([$,Ae,_e,Ee])=>[Z($,_e-.05,Ae-.006),Z($,Ee+.041,Ae-.008),Z($,Ee,Ae-.025)]),q<0),B(g,T,W.map(([$,Ae,_e,Ee])=>[Z($,Ee+.035,Ae+.074),Z($,Ee+.031,Ae-.056),Z($,Ee,Ae-.055),Z($,Ee,Ae+.13)]),q<0),J(_,T,[.514,.6,ce-.021],[.873,.628,ce+.001],[.867,.865,ce+.015],[.548,.796,ce-.02]);for(let $=0;$<8;$++)g.box(M,q*(.589+.027*$),.713,ce-.022,.01,.15,.012);ie(_,x,.017,[0,1.085,z-.012],[.29,1.084,z-.012],[.714,1.102,z+.028],[.88,1.149,z+.147]);for(let $ of[.278,.578])d.bar(S,.017,Z($,1.161,-1.811),Z($,1.177,-1.811),14);h.box(w,q*.516,.701,z-.057,.058,.23,.099,0,0,q*.126),h.box(w,q*.851,.718,z-.057,.065,.246,.108,0,-q*.22,-q*.09),g.box(T,q*.245,.712,z-.051,.489,.166,.02);for(let $=0;$<4;$++)g.box(E,q*.249,.65+.033*$,z-.067,.391,.01,.014);ie(_,x,.024,[.713,.868,ce-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{B(h,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([W,j])=>{let $=z+.317-j;return[Z(W,.903,$+.031),Z(W,.88,$),Z(W,.853,$+.01),Z(W,.848,$+.067)]}),q<0),g.box(T,q*.525,.985,z-.036,.395,.157,.073);for(let W of[.444,.596])g.bar(E,.067,Z(W,.989,ce),Z(W,.989,ce-.034),18),p.put(new jt(.048,.008,5,22),16773070,q*W,.989,ce-.037),p.bar(16774374,.022,Z(W,.989,ce-.034),Z(W,.989,ce-.039),12);p.box(16756524,q*.697,.984,ce-.027,.025,.082,.014),ie(g,M,.024,[.133,.675,ce],[.733,.7,ce]);for(let W=0;W<3;W++)ie(g,E,.008,[.13,.75+W*.036,ce],[.666,.75+W*.036,ce])}if(m||ie(d,S,.023,[.498,.533,z+.386],[.599,.634,z-.044],[.764,.684,z-.038]),u){g.box(T,q*.558,.704,2.006,.228,.109,.065);for(let W of[.684,.715])ie(d,S,.006,[.47,W,2.041],[.646,W,2.041]);p.box(11726591,q*.558,.739,2.041,.17,.008,.007)}else if(m)for(let W of[.487,.629])g.bar(T,.069,Z(W,.714,1.858),Z(W,.714,2.016),24),d.bar(S,.065,Z(W,.714,2.015),Z(W,.714,2.035),24),g.bar(T,.052,Z(W,.714,2.035),Z(W,.714,2.041),24);else ie(g,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),ie(d,S,.088,[.558,.714,1.931],[.558,.714,2.035]),ie(g,T,.07,[.558,.714,2.03],[.558,.714,2.041]);g.put(new jt(.052,.014,6,14),16007439,q*.331,.55,1.974);for(let W of[.074,.224,.369])g.box(M,W*q,.528,1.819,.027,.133,.342,-.15);if(u){let W=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];ie(g,M,.066,...W),ie(p,16720392,.019,...W.map(([j,$,Ae])=>[j,$,Ae+.065])),ie(p,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let j=0;j<5;j++)ie(g,E,.015,[.084,.792+j*.063,2.014],[.603,.815+j*.063,2.014]);ie(d,x,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),ie(g,M,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(m)g.box(T,q*.566,1.081,1.93,.468,.159,.037),J(_,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),ie(p,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),ie(p,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),ie(p,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),ie(h,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),ie(p,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),g.box(M,q*.422,1.707,.107,.052,.112,.094);else if(g.bar(T,.121,Z(.63,1.075,1.83),Z(.63,1.075,1.934),24),p.put(new jt(.088,.019,6,24),16718089,q*.63,1.075,1.943),p.box(16760183,q*.63,1.074,1.947,.104,.017,.013),!f){for(let j=0;j<4;j++)g.box(E,q*.214,.809+.046*j,1.924,.419,.012,.021);ie(h,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(ie(g,E,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),g.box(M,q*.913,1.554,1.881,.032,.145,.21,-.095),ie(g,E,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){ie(g,E,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),ie(g,E,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let j of[.189,.784])ie(g,E,.031,[.467,1.659,j],[.467,1.795,j]);for(let j of[1.79,1.931])ie(g,M,.02,[.642,j,.061],[.642,j,.944]);for(let j of[.061,.33,.65,.944])ie(g,M,.017,[.642,1.794,j],[.642,1.932,j]);g.box(6119492,.295*q,1.977,.521,.542,.342,.664),g.box(3159597,.295*q,2.086,.521,.558,.035,.688);for(let j of[.103,.263,.423])g.box(M,j*q,1.972,.521,.04,.367,.682);for(let j of[.241,.74])g.box(M,.298*q,1.974,j,.555,.37,.038);for(let j of[.324,.63])g.box(S,.581*q,2.078,j,.017,.074,.051)}}}if(m){g.box(T,0,1.79,.108,1.198,.114,.139);for(let q=-6;q<=6;q++)d.bar(S,.042,[q*.086,1.79,.03],[q*.086,1.79,.041],10),p.bar(14809087,.033,[q*.086,1.79,.021],[q*.086,1.79,.031],10);g.box(M,0,1.256,-.86,.667,.095,.611,.127),g.box(T,0,1.308,-1.168,.59,.065,.022),h.box(x,0,1.007,1.908,.683,.267,.058),g.box(T,0,.995,1.956,.598,.164,.034);for(let q=-1;q<=1;q++)d.box(E,0,.995+q*.041,1.978,.559,.009,.009)}if(u||(g.box(M,0,1.564,1.886,1.821,.045,.202,-.1),h.box(m?x:w,0,1.568,1.98,1.808,.042,.027),p.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let q=l(3355444,!1,1,0);q.rotation.y=-I/2,q.position.set(0,1.004,2.028),c.add(q);for(let Z of[1.79,1.931])for(let ie of[.061,.944])g.bar(M,.019,[-.649,Z,ie],[.649,Z,ie]);g.box(M,0,1.853,.027,1.236,.098,.059);for(let Z=-10;Z<=10;Z++)p.box(16772286,Z*.054,1.858,-.004,.041,.053,.014)}for(let[q,Z]of[[g,n],[h,r],[d,t],[v,a],[p,o],[_,r]]){let ie=q.finish(Z);ie.castShadow=Z!==o,ie.receiveShadow=Z!==o,m&&(ie.scale.y=.927),c.add(ie)}return c}var{sin:to,cos:x_,max:v_,min:P1,abs:D1}=Math,Nl=i=>(i=Be(i,0,1),i*i*(3-2*i));function Td(i,e,t,n,r){let s=.382*n+1.87*t+.064*e+1.05*to(.094*e-.36*t),o=.64*n+2.46*t-.145*e+.5*to(.053*e+.4*t),a=.182*i+.053*e+1.32*t,l=.29*(to(s)+.32*to(2*s-1.35))+.128*to(o)+.23*to(a),c=_o(e,t);return c+(-.38-c)*Nl((r-.1)/25.9)+.024+Nl((r-.05)/11.95)*v_(l,-r*.041)}function fa(i,e,t){let n=[];if(!i.beach||i.t<0)return n;for(let r of i.list){let s=r.i,o=e.i===s,a=r.v;if(r.out||r.done||r.reboot||a<1.4||r.air>0||r.y-Ie(r.x,r.s)>.18||!o&&(D1(e.s-r.s)>72||D1(e.x-r.x)>56))continue;let l=t?.[s]?.tires,c=to(r.yaw),u=x_(r.yaw),f=i.series===3?Fl(r.model):r.model===1||r.model===3?1.37:1.327;for(let m=0;m<4;m++){let h=m%2===0,d=m<2?-1:1,v=h?f:-f,g=l?.[m]?.contact;if(g&&g.gap>.12)continue;let p=g?.x??r.x+d*.93*u+v*c,_=g?.s??r.s-d*.93*c+v*u,w=p-mt(_),x=w-yi(_,i.t);if(x<=0)continue;let y=Td(p,_,i.t,w,x),M=Be((r.vx-a*c)*d*.025,-.17,.17),E=P1(1.15,a/42),T=P1(1.25,E*(.18+.82*Nl(x/3.1))*Nl(x/.42)*(1+M)*(1-Nl((g?.gap||0)/.12)));n.push({i:s,k:m,x:p,s:_,y,dx:c,ds:u,side:d,front:h,reach:x,power:T,speed:a,local:o})}}return n}function y_(){let e=new Uint8Array(32768),t=242;for(let r=0;r<e.length;r++)e[r]=(t=Math.imul(t,1664525)+1013904223>>>0)>>>24;let n=new hn(e,128,128,Cl);return n.wrapS=n.wrapT=un,n.generateMipmaps=!0,n.magFilter=Xt,n.minFilter=dn,n.needsUpdate=!0,n}var __=`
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
`,b_=`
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
`;function L1(i){let e;return(t,n)=>{if(!t.length){e&&(e.visible=!1);return}if(!e){let a=new Nt(1,1,64,12).translate(.5,.5,0),l=new Mn;l.setIndex(a.index),l.setAttribute("position",a.attributes.position);for(let u of["center","heading"])l.setAttribute(u,new tn(new Float32Array(80),4).setUsage(Rt));let c=new bt({uniforms:{clock:{value:n},grains:{value:y_()}},vertexShader:__,fragmentShader:b_,transparent:!0,depthWrite:!1,side:St});c.forceSinglePass=!0,e=new lt(l,c),e.frustumCulled=!1,e.renderOrder=3,e.name="Breaking tire sheets",i.add(e)}e.material.uniforms.clock.value=n;let{center:r,heading:s}=e.geometry.attributes,o=0;for(let a of t)!a.front||a.power<.03||o>=20||(r.setXYZW(o,a.x,a.y,-a.s,a.power),s.setXYZW(o++,a.dx,a.ds,a.side,a.i*17.7+a.k*3.7));e.visible=o>0,e.geometry.instanceCount=o,o&&(r.needsUpdate=s.needsUpdate=!0)}}var M_=[16733472,16760107,2342074,13445445,13813921,7768388],w_=[3156521,2106411,6700328,3288116,2368549],S_=[9195576,14655082,6502700,11694413,10444094],Vr=9012608,Gr=1381658,Bl=15851441;function U1(i,e,t,n,r,s,o=null){let a=Math.imul(s+37,2654435761),l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;l(),l(),l();let c=U=>U[Math.floor(l()*U.length)],u=c(M_),f=c(w_),m=c([3554118,4932408,2170659]),h=c(S_),d=l()<.44?h:f,v=.94+l()*.14,g=Math.cos(r)*v,p=Math.sin(r)*v,_=(U,G,B,Q,z=1)=>i.pt(e+g*U+p*B,t+G*v,n+g*B-p*U,Q,z),w=(U,G,B,Q,z)=>i.quad(_(...U,z),_(...G,z),_(...B,z),_(...Q,z));function x(U,G,B,Q,z=6){let H=G[0]-U[0],q=G[1]-U[1],Z=G[2]-U[2],ie=Math.hypot(H,q),J=Math.hypot(ie,Z),V=ie?q/ie:1,O=ie?-H/ie:0,oe=O*Z/J,he=-V*Z/J,ve=ie/J,Pe;for(let[de,P,fe=P,ge=1]of Q){let Se=[];for(let ye=0;ye<z;ye++){let Fe=(ye+.5)*Math.PI*2/z,De=P*Math.cos(Fe),ce=fe*Math.sin(Fe);Se.push(_(U[0]+H*de+V*De+oe*ce,U[1]+q*de+O*De+he*ce,U[2]+Z*de+ve*ce,B,ge))}if(Pe)for(let ye=0;ye<z;ye++){let Fe=(ye+1)%z;i.quad(Pe[ye],Se[ye],Se[Fe],Pe[Fe])}else for(let ye=1;ye<z-1;ye++)i.tri(Se[0],Se[ye],Se[ye+1]);Pe=Se}for(let de=1;de<z-1;de++)i.tri(Pe[0],Pe[de+1],Pe[de])}let y=(U,G,B,Q,z,H,q,Z=6)=>x([U,G,B],[U,G+H,B],q,[[0,Q,z,.65],[1,Q,z]],Z),M=(U,G,B,Q,z,H)=>x(U,G,H,[[B,Q],[B+z,Q]],5),E=l()>.5?1:-1,T=E*l()*.09,S=.19+l()*.16,b=(l()-.5)*.27,C=Math.floor(l()*6);for(let U of[-1,1]){let G=U*S,B=U*b,Q=[G,.115,B],z=[G*.77,.53,B*.63+.082],H=[U*.108,.99,0];y(G,-.04,B+.049,.106,.171,.18,Gr),x(Q,z,Gr,[[0,.083],[.52,.102],[.87,.092]]),M(Q,z,.63,.113,.084,U===E?u:Vr),x(z,H,m,[[-.16,.089],[.22,.115],[.77,.14],[1,.113]]),y(z[0],.456,z[2]+.08,.091,.049,.15,U===E?Vr:f,5),U===E&&y(H[0]+U*.135,.728,.01,.065,.105,.154,f,4)}x([0,.89,0],[T,1.61,.07],f,[[0,.186,.134,.6],[.34,.195,.132],[.76,.286,.173],[.89,.283,.16],[1,.127,.105]],8),y(T*.2,1.014,.014,.237,.168,.09,Gr,8),y(T*.2,1.024,.175,.082,.03,.062,Vr,4),w([-.145,1.116,.176],[-.087,1.116,.18],[T*.6+.051,1.325,.219],[T*.6-.012,1.325,.218],10120776),w([T*.6-.012,1.325,.218],[T*.6+.051,1.325,.219],[T+.178,1.526,.212],[T+.116,1.526,.23],10120776),w([T-.186,1.391,.183],[T-.084,1.398,.228],[T-.101,1.503,.215],[T-.206,1.5,.174],u),w([T-.129,1.41,.222],[T-.101,1.415,.23],[T-.138,1.488,.21],[T-.166,1.49,.201],Bl);for(let U of[-1,1]){let G=U===E||C===1||C===4,B=[T+U*.244,1.487,.054],Q=G?[T+U*(.502+l()*.056),1.618+l()*.146,.119]:[T+U*.416,1.203,.067],z=G?[Q[0]+U*(l()*.33-.19),Q[1]+.318,.141+l()*.14]:C===0||C===3?[T+U*.206,1.081,.173]:[Q[0]+U*.062,.904,.234],H=i;o&&U===E&&(o.pivot=[e+g*B[0]+p*B[2],t+B[1]*v,n+g*B[2]-p*B[0]],i=o),x(B,Q,d,[[-.08,.091],[.42,.104],[1.1,.072]]),x(Q,z,Gr,[[-.08,.072],[.26,.091],[.89,.058]]),M(Q,z,.64,.081,.114,U===E?u:Vr),y(z[0],z[1]-.08,z[2],.083,.086,.167,f),y(z[0],z[1]+.009,z[2]+.047,.079,.044,.046,Vr,4),y(z[0]-U*.07,z[1]-.033,z[2]+.026,.037,.046,.078,Gr,5),i=H;let q=B[0]+U*.036;if(x([q,1.467,.06],[q,1.635,.06],U===E?Vr:Gr,[[0,.147,.158,.44],[.76,.135,.147],[1,.081,.086]]),U===E)for(let Z of[-1,1]){let ie=q+U*.057,J=.06+Z*.068;i.tri(_(ie-.035,1.599,J-.03,Bl),_(ie+.035,1.599,J+.03,Bl),_(ie+U*.078,1.763,J,Vr))}}let I=T;y(I,1.556,.084,.166,.156,.106,u,8),w([I,1.556,-.035],[I,1.657,-.05],[I-.206,1.626,-.357],[I-.172,1.562,-.387],u),w([I-.172,1.562,-.387],[I-.206,1.626,-.357],[I-.243,1.552,-.576],[I-.215,1.528,-.52],u);let L=c([u,Gr,Vr,Bl]);x([I,1.624,.102],[I,1.952,.102],L,[[0,.097,.116,.7],[.38,.156,.167],[.76,.15,.168],[.94,.102,.118],[1,.052,.075]],8),y(I,1.752,.16,.159,.152,.087,Gr,8);for(let U of[-1,1]){let G=I+U*.012,B=I+U*.123;w([G,1.774,.306],[B,1.779,.253],[B,1.823,.258],[G,1.823,.309],4762299),w([G,1.813,.308],[B,1.814,.259],[B,1.826,.264],[G,1.826,.31],Bl)}y(I,1.65,.226,.099,.081,.11,Gr);for(let U=-1;U<=1;U++)y(I+.034*U,1.678,.301,.012,.01,.063,Vr,4);if(s%3===1)for(let U=0;U<4;U++){let G=-.027+U*.071;x([I,1.893,G],[I,2.059-.024*U,G-.044],u,[[0,.04,.055],[1,.012,.031]],4)}}var{sin:Ol,cos:zl,PI:Ad}=Math,wn=3487290,ms=1250329,pi=7632503,Hr=13556449,no=9652264,Ed=4467235,B1=15390628,T_=16749609,bu=[12993057,4489088,15049511,8923431,6911571,12235684],F1=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]];function N1(i){let e=Math.hypot(...i);return i.map(t=>t/e)}function O1(i,e,t,n,r,s=0){let o=zl(r),a=Ol(r),l=(_,w)=>Ie(e+o*_+a*w,-n+a*_-o*w),c=_=>Math.max(-.55,Math.min(.55,_)),u=c((l(0,1)-l(0,-1))*.5),f=c(l(.5,0)-l(-.5,0));function m([_,w,x]){let y=_+w*s;return[e+o*y+a*x,t+w+f*y+u*x,n-a*y+o*x]}function h(_,w,x,y,M,E=.74,T=1){i.panel(m(_),m(w),m(x),m(y),M,E,T)}function d(_,w,x,y,M,E,T,S=0){let b=(Q,z,H)=>[_+Q*y*.5+S*z*.5,w+z*M*.5,x+H*E*.5],C=b(-1,-1,1),R=b(1,-1,1),A=b(1,-1,-1),I=b(-1,-1,-1),L=b(-1,1,1),U=b(1,1,1),G=b(1,1,-1),B=b(-1,1,-1);h(C,R,U,L,T),h(R,A,G,U,T),h(A,I,B,G,T),h(I,C,L,B,T),h(L,U,G,B,T,1.19,1.19),h(I,A,R,C,T,.43,.43)}function v(_,w,x,y){let M=N1(w),E=N1(F1(M,Math.abs(M[1])>.9?[1,0,0]:[0,1,0])),T=F1(M,E),S=x.map(([C,R,A,I=1])=>{let L=[];for(let U=0;U<y;U++){let G=U*2*Ad/y,B=_.map((Q,z)=>Q+M[z]*C+R*(E[z]*zl(G)+T[z]*Ol(G)));L.push(i.pt(...m(B),A,I))}return L});function b(C,R){for(let A=0;A<y;A++){let I=(A+1)%y;i.quad(C[A],C[I],R[I],R[A])}}for(let C=1;C<S.length;C++)b(S[C-1],S[C]);return{seal(){for(let C=1;C<y-1;C++){let R=S[0],A=S.at(-1);i.tri(R[0],R[C+1],R[C]),i.tri(A[0],A[C],A[C+1])}},close(){b(S.at(-1),S[0])}}}function g(_,w,x,y,M=4,E=!1){let T=w.map((b,C)=>b-_[C]),S=v(_,T,[[0,x,y,.77],[Math.hypot(...T),x,y,1.12]],M);E&&S.seal()}function p(_,w,x,y,M=12){v(_,w,[[-y,x*.51,pi],[-y,x*.85,ms],[-y*.66,x,wn,.65],[y*.66,x,wn,.66],[y,x*.85,ms],[y,x*.51,pi]],M).close()}return{bar:g,box:d,plate:h,lathe:v,tire:p}}function z1(i,e,t,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=O1(i,e,t-.032,n,r,s%2?.115:-.12),f=bu[s%bu.length],m=s%3===1?Hr:pi,h=s%3*.09;for(let d of[-1,1]){let v=d===1?1.06:-.92,g=d===1?.424:.463,p=d===1?.119:.176;u([0,g,v],[1,0,0],g,p),o([-.222,g,v],[.222,g,v],.093,pi,7,!0);for(let _=0;_<3;_++){let w=_*Ad/3,x=Ol(w)*g*.55,y=zl(w)*g*.55;o([0,g-x,v-y],[0,g+x,v+y],.027,Hr)}for(let _=0;_<12;_++){let w=_*Ad/6,x=(y,M)=>[y*p,g+Ol(w+M)*g*1.014,v+zl(w+M)*g*1.014];l(x(-.68,-.13),x(.68,-.03),x(.68,.14),x(-.68,.04),4801600)}for(let _=0;_<4;_++){let w=.83+_*.37,x=(y,M)=>[y*p*1.1,g+Ol(w+M)*(g+.052),v+zl(w+M)*(g+.052)];l(x(-1,0),x(1,0),x(1,.37),x(-1,.37),d===1?wn:f)}}for(let d of[-1,1]){let v=d*.164;o([d*.18,.46,-.92],[v,.36,.31],.048,wn),o([d*.18,.46,-.92],[v,.82,-.41],.044,Hr),o([v,.36,.31],[v,1.04,.55],.057,wn),o([v,1.04,.55],[v,.82,-.41],.047,f),o([v,.82,-.41],[v,.36,-.16],.036,wn),o([v,.421,1.06],[v,.83,.812],.061,f,6),o([v,.83,.812],[v,1.25,.56],.039,m,6),o([v,1.25,.56],[.42*d,1.48+h,.36],.031,Hr),o([.42*d,1.48+h,.36],[.605*d,1.46+h,.275],.04,ms,5,!0),o([.42*d,1.48+h,.36],[.49*d,1.64+h,.39],.016,Hr),a(.49*d,1.65+h,.39,.133,.075,.036,pi);let g=[d*.25,.53,.13],p=[d*.286,.32,-.25];o(g,p,.066,no,6);let _=[d*.292,.57+h,-1.26];o(p,_,.068,pi,7),c(_,[0,.25+h,-1],[[-.51,.09,wn],[-.09,.107,wn],[-.03,.107,Hr],[0,.091,Hr],[.001,.073,ms],[-.1,.065,ms]],7),a(d*.275,.305,-.01,.21,.053,.123,wn)}o([-.36,.36,-.22],[-.48,-.04,-.44],.027,pi),a(0,.41,-.03,.43,.32,.52,wn);for(let d of[-1,1]){o([0,.42,0],[0,.765,.243*d],.153,ms,6,!0);for(let v=0;v<4;v++){let g=.555+.058*v,p=d*(.096+.047*v),_=v===3?Hr:pi;l([-.185,g,p+.094],[.185,g,p+.094],[.185,g,p-.094],[-.185,g,p-.094],_);for(let w of[-.185,.185])l([w,g-.019,p-.094],[w,g-.019,p+.094],[w,g,p+.094],[w,g,p-.094],_)}}if(o([-.25,.439,-.06],[.25,.439,-.06],.154,pi,8,!0),a(0,.847,-.482,.406,.115,.556,Ed),o([-.192,.849,-.72],[.192,.849,-.72],.096,ms,5,!0),c([0,.996,0],[0,.16,1],[[-.28,.075,wn],[-.04,.215,f],[.29,.237,f],[.49,.12,f]],8).seal(),a(0,1.24,.199,.075,.037,.32,B1),o([-.22,1.198,.575],[.22,1.198,.575],.047,wn),c([0,1.139,.72],[0,0,1],[[-.09,.095,wn],[.096,.166,wn],[.119,.166,Hr],[.127,.128,16760649,2],[.151,.076,16773057,4]],9).seal(),a(0,.962,-1.125,.196,.077,.085,14956055),s%2)for(let d of[-1,1])a(d*.283,.755,-.782,.184,.24,.369,Ed),a(d*.283,.815,-.782,.201,.066,.391,wn),a(d*.383,.771,-.782,.012,.072,.059,T_)}function k1(i,e,t,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=O1(i,e,t,n,r),f=s+1^298223,m=()=>((f=Math.imul(f,1664525)+1013904223|0)>>>0)/4294967296,h=bu[s%bu.length];if(s%3===0){a(0,.194,0,2.96,.38,1.24,no),a(-.944,.48,0,1.16,.245,1.3,h,-.11),a(1.057,.445,0,.78,.221,1.32,wn,.065),a(.25,1.035,0,1.26,.084,1.1,h);for(let d of[-1,1])o([-.89,.53,d*.618],[-.335,1.026,d*.526],.068,wn),o([1.023,.523,d*.614],[.807,1.025,d*.526],.077,no),o([.32,.28,d*.573],[.314,1.035,d*.526],.047,wn),o([-.98,.518,d*.616],[1.19,.525,d*.616],.037,pi),u([-1,.17,d*.64],[0,0,1],.358,.117,9);o([-1.6,.228,-.76],[-1.57,.312,.752],.086,pi),u([1.078,.108,.857],[0,1,.163],.365,.112,9)}else if(s%3===1){for(let d=0;d<3;d++){let v=d===0?h:no,g=d===2?[.936,.129,.18]:[m()*.47-.16,1,m()*.31-.13];c(d===2?[.293,.22,.26]:[-1+d*.807,-.148,-.123],g,[[0,.315,wn],[.252,.31,v],[.281,.334,pi],[.329,.31,v],[.604,.299,v],[.671,.331,B1],[.834,.292,v],[.92,.315,wn]],9).seal()}for(let d=0;d<4;d++)a(-.973,.033,.485+d*.156,1.215,.122,.127,Ed);u([.21,.122,-.678],[0,1,.31],.413,.121,10)}else{a(-.235,.378,.056,1.641,.78,.552,wn,.21);for(let d=0;d<12;d++)a(-.91+.124*d,.416,.35,.057,.625,.077,d%3?pi:no,.16);a(-.132,.851,.101,1.751,.195,.711,h);for(let d of[-1,1])o([-.137+d*.598,.815,.415],[-.137+d*.598,.815,.482],.144,ms,8,!0),o([1+d*.167,.275,.12],[1+d*.25,1.328+.317*d,-.13],.077,no,6);u([1.05,.134,.213],[0,1,.316],.436,.146,10),u([1.097,.406,.057],[0,1,.212],.419,.129,10)}for(let d=0;d<8;d++){let v=m()*2.9-1.45,g=(d%2?1:-1)*(.6+m()*.51),p=.12+m()*.27;l([v,-.073,g],[v+.28,-.05,g+.18],[v+.381,p,g+.044],[v-.12,p*.47,g-.18],d%2?pi:no),d%3===0&&o([v-.26,.02,g+.135],[v+.181,p,g-.073],.04,wn)}}var{min:A_,max:io,abs:Ai,sin:yn,cos:sr,PI:Su}=Math,Ti=i=>(i=Be(i,0,1),i*i*(3-2*i)),ha=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function E_(){let e=ha(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=Ti(o-c),m=Ti(a-u),h=l-1,d=c&h,v=c+1&h,g=(u&h)*32,p=(u+1&h)*32;return(n[g+d]*(1-f)+n[g+v]*f)*(1-m)+(n[p+d]*(1-f)+n[p+v]*f)*m}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),m=(o*22+a*4)*Su*2/512+c*14+u*1.3+f*.62,h=(o*19+a*7)*Su*2/512+c*11+u*2.2,d=m+.31*sr(m)+.33*yn(h-m);t[l]=e()*255,t[l+1]=Be(125+yn(d)*83+sr(2*d+.7)*25+yn(h)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new hn(t,512,512,si);return s.wrapT=s.wrapS=un,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Xt,s.minFilter=dn,s.needsUpdate=!0,s}var C_=[.963,.963,1.036,.906,.897];function R_(i){let e=1.42*yn(.039*i)+.47*yn(.102*i);return[-2.65+e+.84*yn(.061*i),2.65+e-.76*yn(.084*i),-6.02+1.82*yn(.026*i+.9)+.63*yn(.124*i+.21),6.13+1.78*yn(.043*i+2.45)+.74*sr(.112*i),3.6*yn(.031*i+.17)+.56*sr(.106*i)]}function I_(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Be(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),m=4*((a-1&r)*e+l),h=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(h,m,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(h,m,3,.72)}let o=new hn(n,e,e,si);return o.wrapS=o.wrapT=un,o.anisotropy=4,o.minFilter=dn,o.magFilter=Xt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function P_(i,e){let t=new Mt({roughness:.97,vertexColors:!0}),n={value:0},r=I_(i),s=new Ws().load("sand.webp",()=>{n.value=1});return s.wrapT=s.wrapS=hr,s.anisotropy=8,t.onBeforeCompile=o=>{o.uniforms.driftAtlas={value:i},o.uniforms.sandPhoto={value:s},o.uniforms.driftSlopes={value:r},o.uniforms.photoReady=n,o.uniforms.coast=e,o.vertexShader=`
   ${cc}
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
  `)},t}function kl(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,m,h=1){let d=i.length/3,v=n.get(m);return v||(v=new st(m),n.set(m,v)),i.push(c,u,f),e.push(v.r*h,v.g*h,v.b*h),d}function s(c,u,f,m){t.push(c,u,f,c,f,m)}function o(c,u,f,m,h,d=1,v=1){s(r(...c,h,d),r(...u,h,d),r(...f,h,v),r(...m,h,v))}function a(c,u,f,m,h,d,v){let g=c-m/2,p=c+m/2,_=f-d/2,w=f+d/2,x=u+h;o([g,u,w],[p,u,w],[p,x,w],[g,x,w],v,.77),o([p,u,w],[p,u,_],[p,x,_],[p,x,w],v,.77),o([p,u,_],[g,u,_],[g,x,_],[p,x,_],v,.77),o([g,u,_],[g,u,w],[g,x,w],[g,x,_],v,.77),o([g,x,w],[p,x,w],[p,x,_],[g,x,_],v)}function l(c){let u=new gt;u.setAttribute("position",new ft(i,3)),u.setAttribute("color",new ft(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new lt(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var _r=[0];for(let i=1;i<=40;i++)_r.push(i*.3);for(let i=1;i<=7;i++)_r.push(12+i*6/7);for(let i=1;i<=72;i++)_r.push(18+i*1.75);for(let i=1;i<=31;i++)_r.push(144+i*2.4);for(let i=1;i<=6;i++)_r.push(218.4+i*3.6);for(let i=1;i<=12;i++)_r.push(240+8*2**i);_r.unshift(..._r.slice(1).reverse().map(i=>-i));var D_=_r.filter(i=>i<48);function*L_(i,e,t,n){let r=n?D_:_r,s=r.length,o=e/2,a=new gt,l=s*(o+1),c=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*4),m=new Float32Array(l),h=new Float32Array(l*3),d=new Uint16Array(o*(s-1)*6),v=0;for(let _=0;_<=o;_++){_%10===0&&(yield);let w=i+_*2,x=mt(w),y=rn(w),M=n?0:Fi(w),E=R_(w),T=w<500?46:1e3*Math.round(w/1e3),S=Ai(w-T)<2.5&&T<=Vn;for(let b=0;b<s;b++){let C=r[b],R=Ai(C),A=x+C,I=Ie(A,w);if(n&&C>16&&(I-=2.3*Ti((C-16)/13)),R<y){let G=0;for(let B=0;B<5;B++){let Q=Ai(Ai(C-E[B])-C_[B]);G=io(G,Ti(1-Q/.48)*(B<2?1:.66))}I-=.019*G*Ti(y-R)}let L=_*s+b;for(let G=0;G<4;G++)f[L*4+G]=E[G];m[L]=E[4],c[3*L]=A,c[3*L+1]=I,c[3*L+2]=-w,u[2*L]=C,u[2*L+1]=y;let U=.962+(1-Ti((R-156)/84))*(.052*sr(A*.19+w*.1)+.079*yn(I*.32+A*.04));if(R>16&&R<178&&M<.95){let G=0;for(let B of[7,17,29]){let Q=A+B*.786,z=w+B*.618,H=Ie(Q,z)-I;G=io(G,Ti((H/B-.411)/.215))}U*=1-.44*G*Ti((R-16)/12)*Ti((178-R)/60)}if(S){let G=Ai(A-mt(T))-rn(T)-1.38;U*=1-.64*Ti(1-Math.hypot(G*.57,(w-T)*.48))}if(h[3*L]=(.887-.076*M)*U,h[3*L+1]=(.484+.226*M)*U,h[3*L+2]=(.219+.328*M)*U,_&&b){let G=L-s-1,B=L-s,Q=L-1,z=!1;if(R>13&&R<240){let H=c[G*3+1]+I,q=c[B*3+1]+c[Q*3+1];if(Ai(H-q)>.01){let Z=2*Ie((A+c[G*3])*.5,w-1);z=Ai(H-Z)>Ai(q-Z)}}z?(d[v++]=G,d[v++]=B,d[v++]=Q,d[v++]=B,d[v++]=L,d[v++]=Q):(d[v++]=G,d[v++]=B,d[v++]=L,d[v++]=G,d[v++]=L,d[v++]=Q)}}}yield,a.setAttribute("position",new _t(c,3)),a.setAttribute("uv",new _t(u,2)),a.setAttribute("color",new _t(h,3)),a.setAttribute("grooves",new _t(f,4)),a.setAttribute("skid",new _t(m,1)),a.setIndex(new _t(d,1)),a.computeVertexNormals();for(let _ of[0,o]){let w=i+_*2;for(let x=0;x<s;x++){let y=_*s+x,M=c[y*3],E=Ie(M-.65,w)-Ie(M+.65,w),T=Ie(M,w+.65)-Ie(M,w-.65),S=1/Math.hypot(E,1.3,T);a.attributes.normal.setXYZ(y,S*E,S*1.3,S*T)}}let g=a.attributes.normal.array;for(let _=0;_<g.length;_+=3){let w=.69*g[_]+.48*g[_+1]-.54*g[_+2],x=Ti((.43-w)/.48);h[_]*=1-.42*x,h[_+1]*=1-.43*x,h[_+2]*=1-.21*x}let p=new lt(a,t);return p.receiveShadow=!0,p}function U_(i,e){let t=new Br({vertexColors:!0});return t.onBeforeCompile=n=>{n.uniforms.scree={value:i},n.uniforms.coast=e,n.vertexShader=`varying vec3 vButte;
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
  `)},t}function Mu(i,e,t,n,r,s,o=!1){let l=e()*6,c=[],u=.32+.54*e(),f=.83+.68*e(),m=e()*.42;for(let _=0;_<34;_++){let w=l+2*Su*(_+.34*e())/34,x=e()**4,y=.93+.078*yn(5*w)+.058*sr(7*w)+e()*.1-.17*x,M=.012*yn(w*3)+.03*e()-.08*x-m*Ti((.46+yn(w))*.9);c.push([sr(w)*y,yn(w)*y*f,M,.91+.15*e()-.51*x])}let h=.43+.19*e(),d=ha(t*713+n*831|0),v=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[h-.11,.9,10703669],[h-.05,.8,8404528],[h,.81,11757121],[h+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],g;for(let _=0;_<v.length;_++){let[w,x,y]=v[_],M=[],E=_>=2&&_<=6?d:e;for(let T=0;T<34;T++){let[S,b,C,R]=c[T],A=x*(1+io(0,w)*(u-.66))*(.96+.08*E())*s,I=r*(w+io(0,w)**2*C)+.34*(d()-.5);if(o){let L=io(0,w),U=A*(1-.91*L*L),G=[5786692,7496530,7694164,7496272,6509893,8943465][_%6];M.push(i.pt(t+S*U-L*r*.08,I,n+b*U+L*r*.12,G,R*(.84+d()*.32)))}else M.push(i.pt(t+S*A,I,n+b*A,y,R*(.84+d()*.32)))}if(_)for(let T=0;T<34;T++){let S=(T+1)%34;i.quad(g[S],g[T],M[T],M[S])}g=M}let p=o?i.pt(t-r*.08,r,n+r*.12,8877153):i.pt(t,r*(.998-m*.2),n,13074515);for(let _=0;_<34;_++)i.tri(g[_],p,g[(_+1)%34])}function V1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let m=0;m<5;m++){let h=l+m*2*Su/5,d=s*(.69+e()*.52),v=sr(h)*d,g=yn(h)*d,p=i.pt(t+v,n-.31*s,r+g,o,.39);m||(f=p),i.pt(t+.61*v,n+c*(.56+.43*e()),r+.61*g,o,.97+e()*.23)}for(let m=0;m<5;m++){let h=f+m*2,d=f+(m+1)%5*2;i.quad(d,h,h+1,d+1),i.tri(d+1,h+1,u)}}function F_(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=sr(a)*c,m=yn(a)*c,h=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+m*.16,h,.3),i.pt(t+f*.16+u,n-.09,r+m*.16+u,h,.42),i.pt(t+f+.18*l,n+l,r+m,h,1.55))}}var rr=1384744,ua=16774104,yr=16733964,wu=6709849;function N_(i,e,t){let n=mt(e)+t*(rn(e)+.3),r=Ie(n,e),s=-e,o=(Zi(e+16)-Zi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,ua),i.post(n,r+.79,s,.118,.31,.103,yr),i.post(n,r+.68,s,.111,.11,.105,rr),Ai(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,wu);let a=Math.atan(Zi(e-16))+.22*t,l=(c,u,f=0)=>[n+c*sr(a)-f*yn(a),r+u,s+c*yn(a)+f*sr(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),ua),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),rr);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,rr);let a=(u,f)=>{let m=Be((u-3.52)*1.42,0,1),h=Be((u-1.21)/3,0,1);return[n+t*(f?.85-m*m*.8:.018),r+u,s+.11*yn(4*h+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[rr,ua,rr,yr,ua,yr,yr,yr,yr,yr];for(let u=1;u<l.length;u++){let f=l[u-1],m=l[u];i.panel(a(f,0),a(f,1),a(m,1),a(m,0),c[u-1])}}}function B_(i,e,t){let n=mt(e),r=Ie(n,e),s=rn(e)+1.38,o=io(r,Ie(n-s,e),Ie(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=Ie(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,rr),i.post(u,f-.94,a,1.39,1.19,1.19,rr),i.post(u,f-.94,a,1.13,1.38,.86,wu),i.post(u,f+.44,a,1.11,.84,.85,yr);for(let m=0;m<3;m++){let h=f+1.54+m*.66;i.panel([u-.51,h,a+.41],[u+.51,h+.41,a+.41],[u+.51,h+.72,a+.41],[u-.51,h+.31,a+.41],ua)}for(let m of[-1,1])i.post(u+m*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let m of[-1,1]){let h=u+c*m*1.39;i.post(h,Ie(h,e)-.7,a,.056,o-Ie(h,e)+3.4,.056,wu),i.post(h,Ie(h,e)-.7,a,.161,.884,.161,rr),i.panel([h,o+1.41,a],[h+c*1.53,o+1.16,a-.43],[h+c*1.53,o+2.11,a-.43],[h,o+2.7,a],m>0?yr:rr)}}i.post(n,o,a,2*s+1.05,1.91,1.04,rr),i.post(n,o-.11,a,2*s+1.05,.12,1.04,yr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,wu),i.post(n,o-.17,a,2*s+.25,.07,.77,rr);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,ua);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===Vn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new Bn(c);f.colorSpace=Kt,f.anisotropy=4,t.set(e,new Ft({map:f}))}let l=new lt(new Nt(A_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function Cd(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],m;for(let h=0;h<=o;h++){let d=e+h*s,v=rn(d)+r+.48*yn(h*.87),g=mt(d)+t*v,p=-d,_=Ie(g,d),w=h===u||h===o,x=.92-.36*n()-(w?.83:0),y=t*(.21*n()+(w?.57:0)),M=f.map(([E,T])=>[g+y*T-t*(E+.08),_+x+T,p+.18*T]);if(w||(i.post(g,_-.81,p,.143,x+1.23,.171,a),i.post(g,_+x+.306,p,.167,.095,.197,c),i.post(g-t*.134,_+x-.034,p,.142,.068,.072,2696997)),h&&h!==u+1){let E=n()>.5;for(let T=1;T<M.length;T++){let S=T===9||T===4?a:E&&T>5?c:l;i.panel(m[T-1],M[T-1],M[T],m[T],S,.64+.31*n(),.75+.33*n())}}m=M}}function O_(i){let e=new Mt({vertexColors:!0,roughness:.92,side:St});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function z_(i,e,t,n){let r=kl(),s=ha(38708+i),o=n?0:Fi(i),a=i<2e3||i>5900&&i<8100,l=!1;if(n){let u=i+e*s(),f=mt(u)-205-77*s(),m=84+81*s()+43*yn(u/211);Mu(r,s,f,-u,m,69+s()*33,!0),Mu(r,s,f+61,-u-43,43+s()*45,36+s()*19,!0),s()<.74&&Mu(r,s,mt(u)-117-s()*24,-u+26,23+s()*38,19+s()*14),l=!0}else for(let u of[-1,1])if(o<.5&&s()<(a?.81:.24)){let f=i+s()*e,m=mt(f)+u*(a?164+s()*51:184+s()*65),h=a?41+s()*44:22+s()*26,d=a?2+Math.floor(s()*3):2;for(let v=0;v<d;v++){let g=m+u*s()*25,p=-f+s()*90-45,_=v===0?34+s()*19:14+s()*19;Mu(r,s,g,p,h*(1-v*.17)+s()*3,_),l=!0}}if(!l)return null;let c=r.finish(t);return c.castShadow=c.receiveShadow=!1,c.name="Skyline "+i,c}function*k_(i,e,t,n,r){let s=kl(),o=ha(i+9476),a=ha(8517+i),l=[],c=r?0:Fi(i),u=i<2e3||i>5900&&i<8100,f=ha(11689+i*23);i>=0&&i<Vn&&c<.65&&(i===0?(r||Cd(s,19,1,f),Cd(s,74,-1,f)):f()<(u?.67:.32)&&Cd(s,i+7+f()*67,!r&&f()>.5?1:-1,f));for(let m of r?[-1]:[-1,1]){for(let h=0;h<e;h+=12){let d=i+h;d>=0&&d<=Vn&&Ai(d-46)>4&&Ai(d-1e3*Math.round(d/1e3))>3&&N_(s,d,m)}yield;for(let h=0;h<48;h++){h%16===0&&(yield);let d=i+o()*e,v=rn(d)+.78+o()**2*19,g=mt(d)+v*m,p=.11+o()**2*(v<rn(d)+4?.29:.76);if(h%3===0&&c<.8){let _=2+o()*3;for(let w=0;w<_;w++){let x=g+o()-.5,y=d+o()-.5;F_(s,o,x,Ie(x,y)-.045,-y,.15+o()*.77)}}else if(c<.5||o()>.57){let _=1+o()*2.3;for(let w=0;w<_;w++){let x=g+o()-.5,y=d+o()-.5;V1(s,o,x,Ie(x,y)-p*.21,-y,p,o()>.42?10049332:12748883),p*=.47}}}}if(c<.7)for(let m=0;m<28;m++){m===14&&(yield);let h=i+a()*e,d=(r||a()>.5?-1:1)*(rn(h)-1.73+a()*5.26),v=.047+a()**2*.102,g=5+a()*12;for(let p=0;p<g;p++){let _=h+(a()-.5)*4.3,w=mt(_)+d+a()+a()-1,x=v*(.21+.81*a()**2);V1(s,a,w,Ie(w,_)-x*.34,-_,x,a()>.41?9133888:11501914)}}for(let m=Math.ceil(i/1e3)*1e3;m<i+e;m+=1e3)m>=0&&m<=Vn&&l.push(B_(s,m===0?46:m,n));return yield,l.push(s.finish(t)),l}function G1(i){let e={value:new Ye},t=E_(),n=P_(t,e),r=U_(t,e),s=O_(t),o=120,a=new Map,l=new Map,c=new Map,u=new Map,f=!1;function*m(d,v){let g=d*o,p=yield*L_(g,o,n,v),_=yield*k_(g,o,s,l,v);return[p,..._]}function h(d){d&&(i.remove(d),d.geometry.dispose())}return(d,v=mt(d),g=!1,p=0)=>{let _=Math.floor(d/o),w=f!==g;f=g,e.value.set(g?1:0,p);for(let[T,S]of a)if(w||T<_-1||T>_+6){for(let b of S)h(b);a.delete(T)}for(let T of u.keys())(w||T<_-1||T>_+6)&&u.delete(T);for(let[T,S]of c)(w||T<_-2||T>_+9)&&(h(S),c.delete(T));let x=v-mt(d),y=Math.sign(x)*io(0,Ai(x)-20)*Ti((Ai(x)-20)/20);for(let T=_-2;T<=_+9;T++){if(!c.has(T)){let b=z_(T*o,o,r,g);c.set(T,b),b&&i.add(b)}let S=c.get(T);S&&(S.position.x=y)}let M=0,E;for(let T=_-1;T<=_+6;T++)if(!a.has(T)){u.has(T)||u.set(T,m(T,g));let S=u.get(T),b;do{if(T>_+3){if(M||(E=performance.now()+2),M>=2&&performance.now()>=E)return;M++}b=S.next()}while(!b.done);a.set(T,b.value),i.add(...b.value),u.delete(T)}}}function H1(i){let e=new Br({vertexColors:!0,side:St});e.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`
   #include <fog_fragment>
   #ifdef USE_FOG
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   if(smoothstep(158.,258.,vFogDepth)>stipple)discard;
   #endif
  `)};let t=new Map,n;function r(s){let o=kl(),a=[];for(let{s:c,d:u,type:f,q:m,seed:h,hostile:d}of s){let v=mt(c)+u*(rn(c)+m),g=Ie(v,c),p=-c;if(f===3){let _=d?16724241:2630438;o.post(v,g-.23,p,.077,4.24,.077,6246982);for(let w=0;w<5;w++){let x=M=>[v+.37*u*M,g+3.99-.048*M,p+.16*Math.sin(M*1.5)],y=M=>{let E=x(M);return E[1]-=.99-.12*M+M%2*.16,E};o.panel(y(w),y(w+1),x(w+1),x(w),w===1?16376747:_,.55,1.22)}for(let w=0;w<3;w++)o.post(v,g+w*.32,p,.14,.17,.14,_)}else if(f)f===1?z1(o,v,g,p,-u*1.14,h):k1(o,v,g,p,h*2.39,h);else{let _=d?kl():null;if(U1(o,v,g,p,-u*(.71+.27*Math.sin(h)),h,_),_){let w=_.finish(e);w.position.fromArray(_.pivot),w.geometry.translate(-w.position.x,-w.position.y,-w.position.z),w.userData={d:u,s:c},a.push(w)}}}let l=o.finish(e);for(let c of a)l.add(c);return i.add(l),l}return(s,o,a)=>{let l=Math.floor(s/60);for(let[c,u]of t)(c<l-1||c>l+6||n!==o)&&(u&&(i.remove(u),u.traverse(f=>f.geometry.dispose())),t.delete(c));n=o;for(let c=l-1;c<=l+6;c++){if(!t.has(c)){let f=Cs[+o].pieces.filter(m=>Math.floor(m.s/60)===c);t.set(c,f.length?r(f):null)}let u=t.get(c);if(u){u.visible=c*60<=s+260,u.castShadow=c*60<s+68;for(let f of u.children){let m=a.throws?.find(v=>v.s===f.userData.s+3),h=m?a.t-m.at:0,d=Math.sin(Math.min(1,Math.max(0,h)/.68)**.65*Math.PI);f.rotation.z=f.userData.d*d*1.48,f.rotation.x=.45*d}}}}}function da(i,e){let t=Cs[+!!i.beach].ambushes[e.id],n=mt(t.s)+t.d*(rn(t.s)+1.95+.45*Math.sin(t.seed)),r=Ie(n,t.s)+1.92,s=i.t-e.at,o=Be(s/1.35,0,1),a=e.x,l=Ie(a,e.s)+.06,c=-e.s;return{age:s,u:o,x:n+(a-n)*o,y:r+(l-r)*o+19*o*(1-o),z:-t.s+(c+t.s)*o,tx:a,ty:l,tz:c}}var{cos:Rd,sin:Vl,PI:V_,max:wS,min:G_}=Math,W1=1.35,X1=2.6;function H_(i){let e=new Nt(2*X1,2*X1,14,14),t=e.attributes.position;e.rotateX(-V_/2);let n={value:0},r=new bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{age:n},vertexShader:`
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
   }`}),s=new lt(e,r);s.renderOrder=2,i.add(s);let o,a,l;return{marker:s,update({tx:c,ty:u,tz:f,age:m}){if(s.visible=!0,c!==o||f!==a||u!==l){s.position.set(c,u,f);for(let h=0;h<t.count;h++)t.setY(h,Ie(c+t.getX(h),-f-t.getZ(h))-u+.09);t.needsUpdate=!0,e.computeBoundingSphere(),o=c,a=f,l=u}n.value=m}}}function W_(i){let e=[[0,-.29],[.116,-.29],[.139,-.254],[.139,-.186],[.139,.016],[.139,.072],[.055,.135],[.055,.283],[.067,.3],[.034,.321],[.028,.416],[0,.42]],t=new wi(e.map(s=>new Ye(...s)),12),n=[];for(let s=0;s<t.attributes.position.count;s++){let o=s%e.length,a=new st(o>=9?16755252:o===4||o===3?16761945:o===8?13996355:3232314);n.push(a.r,a.g,a.b)}t.setAttribute("color",new ft(n,3));let r=new lt(t,new Mt({vertexColors:!0,roughness:.21,metalness:.26}));return i.add(r),r}function X_(i){let e=new Mn().copy(new Nt(2,2)),t=f=>{let m=new tn(new Float32Array(768),4).setUsage(Rt);return e.setAttribute(f,m),m},n=t("place"),r=t("fx"),s=new Uint8Array(16384),o=12;for(let f=0;f<s.length;f++)s[f]=(o=Math.imul(o,1664525)+1013904223>>>0)>>>24;let a=new hn(s,128,128,xr);a.generateMipmaps=!0,a.magFilter=Xt,a.minFilter=dn,a.wrapS=a.wrapT=un,a.needsUpdate=!0;let l=new bt({uniforms:{tile:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),c=new lt(e,l);c.renderOrder=5,c.frustumCulled=!1,i.add(c);let u=0;return{add(f,m,h,d,v,g,p,_){u>=192||_<=0||(n.setXYZW(u,f,m,h,d),r.setXYZW(u++,v,g,p,_))},flush(){c.visible=u>0,e.instanceCount=u,u&&(n.needsUpdate=r.needsUpdate=!0),u=0}}}function q1(i){let e=new It,t=[];e.name="Roadside ambush",e.visible=!1,i.add(e);let n;return(r,s,o)=>{if(e.visible=!1,!r.throws?.length)return;let a=0;for(let l of r.throws){if(a>=3||l.s-s.s>150||l.s-s.s<-34)continue;let c=da(r,l);if(c.age<0||c.age>=W1+3)continue;e.visible=!0,n??=X_(e);let u=t[a]??={ring:H_(e),object:W_(e)};a++,u.ring.update(c);let{x:f,y:m,z:h,tx:d,ty:v,tz:g,age:p}=c,_=p-W1,w=u.object;if(w.visible=_<0,_<0){w.position.set(f,m,h),w.rotation.set(p*5.2,l.id*.52,p*6.17);let x=w.localToWorld(new X(0,.403,0));for(let y=11;y>0;y--){let M=y*.028;if(M>p)continue;let E=da(r,{...l,at:l.at+M});n.add(E.x,E.y+M*1.47,E.z,.13+.034*y,0,y*.22,p,.53*(1-y/12)),n.add(E.x,E.y+M,E.z,.39-y*.021,1,y*.11,p,1-y/12)}n.add(x.x,x.y+.124,x.z,.39,2,l.id,p,1),n.add(f,m,h,.89,1,.13,p,.24)}else{let x=G_(1,(3-_)*2.4);for(let y=0;y<12;y++){let M=(_*.69+y/12)%1;M>_*.69||n.add(d+M*M*2.1+Vl(43*y)*.75,v+.51+5.6*M,g+Rd(11*y)*.72,1.12+M*1.39,0,y*.37,_,.75*(1-M)*x)}for(let y=0;y<15;y++){let M=y*2.4,E=Math.sqrt(y/15)*2.33,T=d+E*Vl(M),S=g+E*Rd(M),b=(1.31-E*.22+.16*Vl(y+18*_)+.13*Vl(y*13+7*_))*x;n.add(T,Ie(T,-S)+b*.58,S,b,2,y*.31,_,.99)}for(let y=0;y<20;y++){let M=(_+y*.05)%1,E=y*2.4;M>_||n.add(d+Vl(E)*(1+M)+M,v+.37+M*2.79,g+Rd(E)*(1+M),.043,1,y,_,(1-M)*x)}_<.32&&n.add(d,v+.68,g,1.62+_*6,1,0,_,1-_/.32)}}for(let l=a;l<t.length;l++)t[l].ring.marker.visible=t[l].object.visible=!1;n?.flush()}}function q_(){let t=new Uint8Array(262144),n=new Float32Array(256*256),r=1681,s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,o=Float32Array.from({length:256*256},s);function a(c,u,f){let m=c|0,h=u|0,d=c-m,v=u-h,g=d*d*(3-2*d),p=v*v*(3-2*v),_=m&f,w=m+1&f,x=(h&f)*256,y=(h+1&f)*256;return(o[x+_]*(1-g)+o[x+w]*g)*(1-p)+(o[y+_]*(1-g)+o[y+w]*g)*p}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=u+c*256,m=a(u/32,c/32,7),h=a(u/16,c/16,15),d=a(u/8,c/8,31),v=a(u/4,c/4,63),g=a(u/2,c/2,127);n[f]=m+.58*h+.31*d+.155*v+.072*g+.033*o[f],t[f*4+2]=255*(.35*m+.26*h+.19*d+.11*v+.06*g+.03*o[f]);let p=u/8+.53*h,_=c/8+.47*m,w=8,x=8;for(let y=(_|0)-1;y<=(_|0)+1;y++)for(let M=(p|0)-1;M<=(p|0)+1;M++){let E=(M&31)+(y&31)*32,T=p-M-o[E],S=_-y-o[E+1324],b=T*T+S*S;b<w?(x=w,w=b):b<x&&(x=b)}t[f*4+3]=255*Math.max(0,1-(Math.sqrt(x)-Math.sqrt(w))*4.7)}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=(u+c*256)*4;t[f]=Js.clamp(128+345*(n[(u+1&255)+c*256]-n[(u-1&255)+c*256]),0,255),t[f+1]=Js.clamp(128+345*(n[u+(c+1&255)*256]-n[u+(c-1&255)*256]),0,255)}let l=new hn(t,256,256);return l.generateMipmaps=!0,l.minFilter=dn,l.magFilter=Xt,l.wrapS=l.wrapT=un,l.needsUpdate=!0,l}function Y_(){let i=[-1.25,-.5,0,.25],e=[-1.25,-.5,-.125],t=[];for(let f=0;f<16;f+=.125)e.push(f);for(let f=.5;f<16;f+=.5)i.push(f);for(let f=16;f<34;f++)i.push(f),e.push(f);for(let f=34;f<94;f+=2.5)i.push(f),e.push(f);let n=[94,102,110,118,126,134,142,150,158,172,186,208,246,320,450,660,920,1200,1600];i.push(...n),e.push(...n);for(let f=-1600;f<-128;f+=128)t.push(f);for(let f=-128;f<-32;f+=4)t.push(f);for(let f=-32;f<-9;f++)t.push(f);for(let f=-9;f<15;f+=.125)t.push(f);for(let f=15;f<96;f++)t.push(f);for(let f=96;f<224;f+=2)t.push(f);for(let f=224;f<480;f+=8)t.push(f);t.push(480,520,576,640,768,960,1200,1600);let r=new gt,s=[],o=[0],a=t.map(f=>f>=-9&&f<=15?e:i);for(let f of a)o.push(o.at(-1)+f.length);let l=new Float32Array(o.at(-1)*3);for(let f=0;f<t.length;f++){let m=a[f],h=o[f];for(let _=0;_<m.length;_++)l[3*(h+_)]=m[_];if(!f)continue;let d=a[f-1],v=o[f-1],g=0,p=0;for(;g<d.length-1||p<m.length-1;)(d[g+1]??1/0)<=(m[p+1]??1/0)?(s.push(v+g,v+g+1,h+p),g++):(s.push(v+g,h+p+1,h+p),p++)}let c=new _t(l,3).setUsage(Rt);r.setAttribute("position",c),r.setIndex(s);let u;return{geo:r,move(f){let m=Math.floor(f/8)*8;if(m!==u){u=m;for(let h=0;h<t.length;h++){let d=m+t[h],v=mt(d);for(let g=o[h];g<o[h+1];g++)l[3*g+1]=v,l[3*g+2]=d}c.needsUpdate=!0}}}}var Z_=`
uniform float seconds;
varying vec3 vSea;
varying vec3 vSurf;
varying vec4 vBow;
uniform vec4 wheel[4];
uniform vec2 heading[4];
uniform int wetCount;
${cc}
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
`,J_=`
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
`;function Y1(i){let e,t,n=Array.from({length:4},()=>new Zt),r=Array.from({length:4},()=>new Ye);return(s,o,a,l=[])=>{if(!a){e&&(e.visible=!1);return}if(!e){t=Y_();let u=new bt({vertexShader:Z_,fragmentShader:J_,side:St,uniforms:{chop:{value:q_()},seconds:{value:0},wheel:{value:n},heading:{value:r},wetCount:{value:0}}});e=new lt(t.geo,u),e.name="Tidal shelf",e.frustumCulled=!1,i.add(e)}e.visible=!0,t.move(s),e.material.uniforms.seconds.value=o;let c=0;for(let u=0;u<2;u++)for(let f of l){if(c===4)break;if(!f.front||!!f.local!=(u===0)||f.power<=0)continue;let m=f.power*Js.smoothstep(f.reach,0,.39)*(1-Js.smoothstep(f.reach,12.5,16))*(1-Js.smoothstep(Math.abs(f.s-s),4,7));m<=0||(n[c].set(f.x,f.s,f.side,m),r[c].set(f.dx,f.ds),c++)}e.material.uniforms.wetCount.value=c}}var{min:Id,max:Z1,floor:$_}=Math;function K_(){let e=new Uint8Array(4096),t=245;for(let r=0;r<e.length;r++)e[r]=(t=Math.imul(t,1664525)+1013904223>>>0)>>>24;let n=new hn(e,64,64,xr);return n.wrapS=n.wrapT=un,n.generateMipmaps=!0,n.magFilter=Xt,n.minFilter=dn,n.needsUpdate=!0,n}function J1(i){let e;return(t,n,r,s,o)=>{!e&&s&&(e=j_(i)),e?.(t,n,r,s,o)}}function j_(i){let e=[192,192,640,2560],t=[0,192,384,1024],n=3584,r=new Uint32Array(8),s=729,o=()=>((s=Math.imul(s,1664525)+1013904223>>>0)>>>0)/4294967296,a=new Mn;a.setAttribute("position",new ft([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);function l(M){let E=new tn(new Float32Array(n*4),4).setUsage(Rt);return a.setAttribute(M,E),E}let c=l("spawn"),u=l("flow"),f=l("style"),m={clock:{value:0},noiseMap:{value:K_()}},h=new bt({transparent:!0,depthWrite:!1,side:St,uniforms:m,vertexShader:`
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
   }`});h.forceSinglePass=!0,a.instanceCount=n;let d=new lt(a,h);d.name="Tire spray and foam",d.frustumCulled=!1,d.visible=!1,d.renderOrder=4,i.add(d);let v=null,g=-1/0,p=!1,_=new Uint8Array(40),w=new Uint8Array(40);function x(){s=729,u.array.fill(0),_.fill(0),r.fill(0),d.visible=!1,g=-1/0}function y(M,E,T,S,b,C,R,A,I,L,U,G){let B=e[E]>>2,Q=M?t[E]+r[E]++%(B*3):t[E]+B*3+r[E+4]++%B;c.setXYZW(Q,T,S,-b,C),u.setXYZW(Q,R,A,I,L),f.setXYZW(Q,E,U,G,o()),p=!0,g=Z1(g,C+L)}return(M,E,T,S,b)=>{let C=M.t;if(!S||C<0){v!==null&&x(),v=null;return}v!==null&&(C<v||C-v>.45)&&x();let R=Id(.1,Z1(0,v===null?T:C-v));if(v=C,m.clock.value=C,p=!1,C<g)for(let A=0;A<e[0];A++){let I=A*4;if(u.array[I+3]<=0||C-c.array[I+3]>=u.array[I+3])continue;let L=C-c.array[I+3],U=L*(1-.44*L/u.array[I+3]),G=-c.array[I+2]-u.array[I+2]*U,B=c.array[I]+u.array[I]*U,Q=B-mt(G),z=Q-yi(G,C);c.array[I+1]=Td(B,G,C,Q,z)+.032,z<-.2&&(u.array[I+3]=0),p=!0}if(R>0){w.fill(0);for(let I of b??fa(M,E)){let{x:L,y:U,s:G,dx:B,ds:Q,side:z,front:H,power:q,speed:Z,local:ie,i:J,k:V}=I,O=4*J+V,oe=!_[O];w[O]=1;let he=Z*R,ve=ie?1:.18,Pe=Be(q+(oe?.16:0),.05,1.25),de=Pe*(H?1.15:.78),P=Id(100,$_(o()+ve*((H?28:21)*he*Pe+(oe?21:0))));for(let fe=0;fe<P;fe++){let ge=oe?0:o()*R,Se=o()<.19,ye=o(),Fe=o(),De=(1.1+4.8*ye)*de*(Se?.83:1),ce=(2.9+Fe*6.5)*(1-.21*ye)*z*de,We=H&&o()<.45,nt=Z*(We?.56+.35*o():H?.23+.37*o():.14+.24*o()),k=nt*B+ce*Q,D=-nt*Q+ce*B,ne=We?o():0,W=z*(.07+.18*o()+ne*Pe*.74),j=(We?.63-.65*ne*ne:H?.27:-.12)+o()*.17-Z*ge,$=L+Q*W+B*j,Ae=G-B*W+Q*j,_e=o(),Ee=Se?.068+_e*.114:.003+_e*_e*.012;y(ie,Se?2:3,$,U+.045+o()*.068+(We?Pe*(.22+.36*ne):0),Ae,C-ge,k,De,D,Id(.39+o()*.34,.07+De*.197),Ee,Se?.42+o()*.26:.55+o()*.39)}if(o()<he*1.9*ve||oe){let fe=z*de*(2+3*o()),ge=Z*.16;y(ie,1,L,U+.08,G,C,fe*Q+B*ge,1+de*2.3,fe*B-Q*ge,.57+o()*.32,.18+o()*.24,.18*Pe)}if(!H&&(o()<he*1.5*ve||oe)){let fe=z*Pe*(1.2+1.52*o());y(ie,0,L,U+.032,G,C,Q*fe,Math.atan2(B,Q),B*fe,1.02,.87+o()*.49,.74*Pe)}}let A=_;_=w,w=A}d.visible=C<g,p&&(c.needsUpdate=u.needsUpdate=f.needsUpdate=!0)}}function Tu(){let i=0,e=0,t=0,n=0,r=[1,.84,.7,.59,.53];function s(){i=e=t=n=0}function o(a){if(!(a>.001))return r[i];if(t+=Math.min(.1,a),e++,e>=8){let l=t/e;l>.031?(i=Math.min(r.length-1,i+(l>.06?2:1)),n=0):(n=l<.019?n+t:0,n>4&&(i=Math.max(0,i-1),n=0)),e=t=0}return r[i]}return{reset:s,sample:o}}var pa;function Q_(){if(pa)return pa;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let m=0;m<8;m++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let h=n()*6.28,d=u+n()*8;e.moveTo(l+d*Math.cos(h),c+d*Math.sin(h)),e.lineTo(l+(d+5)*Math.cos(h),c+(d+3)*Math.sin(h)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return pa=new Bn(i),pa.wrapS=pa.wrapT=un,pa}var Pd=new WeakMap;function eb(i,e,t){if(Pd.has(i))return Pd.get(i);let n=[i],r=Q_();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Pd.set(i,n),n}var ma;function tb(i){if(ma)return ma.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new gt;f.setAttribute("position",new ft([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),ma=e.finish(new Mt({vertexColors:!0,side:St,metalness:.51,roughness:.41})),ma.castShadow=!0,ma.name="Torn armor",ma.clone()}function $1(i,e,t,n,r,s){let o=[];for(let m of i.children)!m.isMesh||m.material.map||o.push({node:m,slots:eb(m.material,m.material===r,m.material===s)});let a=tb(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(h,d,v){let g=h<=26?3:h<=53?2:h<=80?1:0;if(g!==f){for(let p=0;p<o.length;p++)o[p].node.material=o[p].slots[g];a.visible=g>=2,f=g}if(a.visible){let p=.037*Math.sin(d*18)+.059*Math.min(1,v/37)*Math.sin(d*33);a.rotation.set(-.16+p,.24+p,g===3?.92+p:.26+p)}}}var Gl=new X;function Vi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Gl.copy(e),Gl[n]=0,Gl.normalize();let c=.5*o/(o+a),u=1-Gl.angleTo(i)/l;return Math.sign(Gl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Gi=class i extends _n{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new X,c=new X,u=new X(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,m=this.attributes.normal.array,h=this.attributes.uv.array,d=f.length/6,v=new X,g=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*s,f[p+1]=u.y*Math.sign(l.y)+c.y*s,f[p+2]=u.z*Math.sign(l.z)+c.z*s,m[p+0]=c.x,m[p+1]=c.y,m[p+2]=c.z,Math.floor(p/d)){case 0:v.set(1,0,0),h[_+0]=Vi(v,c,"z","y",s,n),h[_+1]=1-Vi(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),h[_+0]=1-Vi(v,c,"z","y",s,n),h[_+1]=1-Vi(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),h[_+0]=1-Vi(v,c,"x","z",s,e),h[_+1]=Vi(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),h[_+0]=1-Vi(v,c,"x","z",s,e),h[_+1]=1-Vi(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),h[_+0]=1-Vi(v,c,"x","y",s,e),h[_+1]=1-Vi(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),h[_+0]=Vi(v,c,"x","y",s,e),h[_+1]=1-Vi(v,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Wn=9015448,oi=4605511,li=1777704,ai=593168,Au=14603185,K1=13997636,ro=16752147,va=14825238,{sin:gs,cos:so,PI:ya}=Math,j1=ya*2,nb=new Ft({vertexColors:!0,toneMapped:!1}),Eu=(i,e)=>(i.castShadow=!0,i.name=e,i),xa=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new Gi(s,o,a,1,l),e,t,n,r),Pt=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),Dd=new Map;function ga(i,e){return Dd.has(i)||Dd.set(i,e()),Dd.get(i).clone()}function ib(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(li,u,o-.141,c,.093,.242,.101),s.box(Wn,u,o-.051,c,.117,.044,.129),s.bar(Au,.023,[u,o,c],[u,o+.027,c],6)}s.box(oi,a*.251,o-.024,0,.112,.055,.64),s.bar(oi,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(Wn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}xa(s,li,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,Wn],[.19,.048,.085,ai],[.212,.023,.118,oi]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*gs(a*ya/6),c=.181*so(a*ya/6);s.bar(Wn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(li,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(oi,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar(li,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(Wn,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return Eu(s.finish(e),"Hood cradle")}function rb(i,e){let t=i();xa(t,oi,0,0,.01,.34,.308,.656,.047),xa(t,li,0,.013,.327,.299,.23,.074),t.box(ai,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?va:Wn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(Wn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(Au,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(ai,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(oi,0,.195,n*.046,.208,.021,.024);xa(t,li,0,.226,.131,.121,.114,.192),Pt(t,ai,.047,.234,.241,0,.226),Pt(t,va,.028,.241,.244,0,.226),xa(t,li,-.293,-.041,-.028,.224,.247,.445),t.box(Wn,-.407,-.026,-.028,.016,.189,.329),t.box(ai,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(ro,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*gs(ya*r);Pt(t,K1,.019,.105,-.072,s,o,.019,7),Pt(t,Au,.021,.103,.116,s,o,.021,7),Pt(t,va,.019,-.072,-.128,s,o,.002,7),t.box(li,s,o,.032,.034,.044,.029)}return t.box(ai,.169,.012,-.135,.028,.101,.174),t.box(K1,.186,.014,-.123,.009,.029,.118),Pt(t,ai,.179,-.286,-.419),Pt(t,Wn,.191,-.355,-.377),Pt(t,oi,.175,-.41,-.523),Eu(t.finish(e),"Heavy receiver")}function sb(i,e){let t=i();Pt(t,ai,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*gs(n*j1/6),s=.098*so(n*j1/6);Pt(t,Wn,.035,-.494,-1.396,r,s,.035,10),Pt(t,li,.039,-1.309,-1.442,r,s,.039,10),Pt(t,Wn,.041,-1.428,-1.453,r,s,.041,10),Pt(t,ai,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])Pt(t,li,.164,n+.046,n-.036),Pt(t,n<-1?ro:oi,.17,n+.012,n-.019),Pt(t,Wn,.16,n-.036,n-.044);return Eu(t.finish(e),"Rotating barrels")}function ob(i,e){let t=i();Pt(t,li,.252,.324,-.932),Pt(t,oi,.26,.281,-.194),Pt(t,ai,.223,.324,.339),Pt(t,Wn,.189,.339,.348),Pt(t,li,.166,.348,.355);for(let n=0;n<5;n++)t.box(oi,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*ya/4;t.box(n%2===0?7695191:oi,-gs(r)*.247,so(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(Wn,.014,[-gs(r)*.261,so(r)*.261,s],[-gs(r)*.282,so(r)*.282,s],6)}for(let[n,r]of[[.241,Wn],[.168,ro],[-.212,ai],[-.83,ai],[-.866,ro],[-.934,oi]])Pt(t,r,.279,n+.024,n-.024);Pt(t,Wn,.258,-.955,-1.006),Pt(t,ai,.224,-1.006,-1.009),Pt(t,oi,.193,-1.009,-1.011),Pt(t,ai,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(li,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(ro,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);Pt(t,Wn,.027,.257,-.926,n*.208,.203,.027,8)}return xa(t,ai,0,.279,.024,.173,.146,.253),Pt(t,oi,.058,.151,.168,0,.282),Pt(t,va,.039,.168,.171,0,.282),t.box(Au,0,.275,-.537,.057,.018,.279),Eu(t.finish(e),"Siege launcher")}function Q1(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=ga("base"+s+o,()=>ib(i,e,a,o,r));c.position.z=l;let u=r?ga("launcher",()=>ob(i,e)):ga("receiver",()=>rb(i,e)),f=r?ga("nose",()=>{let m=i();return Pt(m,va,.141,-1.014,-1.075,0,0,.108),Pt(m,ro,.108,-1.075,-1.095,0,0,.093),Pt(m,li,.093,-1.095,-1.172,0,0,.026),m.finish(e)}):ga("rotor",()=>sb(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var ab=new X(0,0,-1);function em(i,e,t,n){let r=ga("missile",()=>{let f=e();Pt(f,oi,.136,1.09,.246),Pt(f,ro,.141,.459,.366),Pt(f,va,.137,.248,0,0,0,.012);for(let v=0;v<4;v++){let g=v*ya/2;f.box(li,-gs(g)*.145,so(g)*.145,.927,.037,.228,.281,0,0,g)}let m=f.finish(t),h=e();Pt(h,16741152,.124,1.084,2.42,0,0,.012),Pt(h,16773038,.144,1.09,1.83,0,0,.032),m.add(h.finish(nb));let d=n.clone();return d.position.z=1.26,d.scale.setScalar(2.8),m.add(d),m});r.name="Rocket flight";let s=new gt,o=new Float32Array(114);s.setAttribute("position",new _t(o,3).setUsage(Rt));let a=new Nr(s,new jo({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new X,c=new X,u=new X;return{dispose(){s.dispose(),a.material.dispose()},update(f,m,h){let d=(m-f.rocketT)/.32;if(a.visible=!!f.round&&d>=0&&d<2,r.visible=a.visible&&d<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,d).applyQuaternion(h),r.quaternion.setFromUnitVectors(ab,u.copy(c).normalize().applyQuaternion(h)),r.rotateZ(d*10)),a.material.opacity=.64*Math.min(1,2-d),a.material.size=1.17+d*.99;let v=Math.floor(Math.min(1,d)*38);s.setDrawRange(0,v);for(let g=0;g<v;g++){let p=d-g/38;u.copy(l).addScaledVector(c,g/38),u.x+=p*.42*gs(g*5),u.y+=p*(.43+.3*so(g*41)),u.applyQuaternion(h).toArray(o,g*3)}s.attributes.position.needsUpdate=!0}}}var Wr=X,or=8947068,Hi=1250583,_a=3290426,Ud=13155755,Hl=14062910,tm=16767614,nm=.866,Cu=-.756,im=[1.66,1.74,1.58,1.66],Ld=new Map,Wl,Fd,rm,Nd,sm;function lb(i,e,t){if(!Ld.has(t)){let n=i(),r=im[t];for(let o of[-1,1]){let a=o*nm;n.box(_a,a,r-.137,Cu,.224,.068,.489),n.box(or,a,r-.177,Cu,.209,.024,.472);for(let l of[-1,1]){let c=Cu+l*.16;n.bar(_a,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(Hi,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(or,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(Hi,a,r-.093,c,.211,.045,.055),n.bar(Ud,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,Ld.set(t,s)}return Ld.get(t).clone()}function cb(i,e){if(Wl)return;let t=i(),n=(f,m,h,d,v=12,g=m)=>t.bar(f,m,[0,0,h],[0,0,d],v,g);t.put(new Gi(.193,.184,.623,1,.023),_a,0,0,-.046),t.box(Hi,0,.088,-.059,.118,.043,.532),t.box(or,0,.111,-.084,.07,.009,.452),t.box(Hi,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Hi,0,.011,.268,.139,.12,.045),t.box(or,0,.015,.292,.11,.087,.012),t.box(Hi,0,.013,.301,.073,.049,.008),t.box(Hl,0,.009,.306,.05,.013,.005),t.box(or,.1,0,-.026,.019,.104,.238),t.box(Hi,.112,.003,-.029,.01,.081,.19),t.box(Hl,.117,-.024,-.026,.006,.013,.139),t.box(_a,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let m=f*.051-.123;t.bar(Hl,.018,[-.137,.093,m],[-.068,.093,m],6),t.box(Hi,-.117,.099,m,.023,.028,.027)}for(let f of[-1,1]){for(let m of[.187,-.252])t.bar(Ud,.014,[f*.099,.025,m],[f*.108,.025,m],6);t.box(or,f*.098,.063,-.052,.01,.013,.52),t.box(Hi,f*.084,-.064,-.099,.037,.051,.448)}n(or,.083,-.348,-.407),n(Hi,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?or:_a,.087,-.429-.054*f,-.46-.054*f,10);n(or,.087,-.866,-.93,10,.056),n(_a,.044,-.928,-1.361),n(Ud,.049,-1.021,-1.059),n(Hi,.066,-1.34,-1.539),n(or,.07,-1.337,-1.374),n(Hl,.071,-1.38,-1.397),n(or,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(Hi,0,0,-1.418-f*.033,.137,.045,.018);Wl=t.finish(e),Wl.castShadow=!0,Wl.name="Riot pod";let r=i();r.bar(Hl,.024,[0,-.059,0],[0,.051,0],8),r.bar(tm,.026,[0,-.063,0],[0,-.055,0],8),r.bar(tm,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Fd=r.finish(new Mt({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let m=2.4*f,h=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[h*Math.cos(m),h*Math.sin(m),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),rm=s.finish(new Ft({vertexColors:!0,transparent:!0,blending:di,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,m]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,m);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new Bn(o);c.colorSpace=Kt,Nd=new xl(new $o({map:c,blending:di,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),sm=u.finish(new Ft({vertexColors:!0,transparent:!0,blending:di,depthWrite:!1,toneMapped:!1,side:St}))}function om(i,e,t,n,r,s){cb(n,r);let o=Tr(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?Q1(n,r,t,s,a):null,u=a?em(i,n,r,Nd):null,f=c?.muzzle||1.566;e.add(c?.base||lb(n,r,t));let m=(c?[1]:[-1,1]).map(I=>{let L=new It,U=c?.gun||Wl.clone(),G=rm.clone(),B=Nd.clone();return c?L.position.set(0,c.y,c.z):L.position.set(I*nm,im[t],Cu),L.rotation.order="YXZ",U.scale.x=I,L.add(U),e.add(L),U.add(G,B),G.position.z=-f,B.position.z=-f-.24,G.visible=B.visible=!1,{d:I,pivot:L,gun:U,spark:G,glow:B,age:5,gain:1}}),h=Array.from({length:14},()=>({life:0,p:new Wr,v:new Wr,spin:0})),d=new bn(Fd.geometry,Fd.material,h.length);d.name="Spent brass",d.frustumCulled=!1,d.instanceMatrix.setUsage(Rt);let v=sm.clone(),g=new kt,p=new Wr(0,1,0);v.visible=d.visible=!1,i.add(d,v);let _=0,w=0,x=1,y=0,M=new mn,E=new Wr,T=new Wr,S=new Wr,b=new Wr,C=new Wr,R=new Wr;function A(I,L,U){let G=I.round||0,B=G>_&&!I.out&&!I.reboot;if(G<_||I.reboot||I.out){x=1;for(let z of h)z.life=0;for(let z of m)z.age=1}_=G,x+=L,M.copy(i.quaternion).invert(),u&&(u.update(I,U,M),c.part.visible=!!I.ammo),B&&(x=0,a?S.set(I.ex,I.ey,-I.es):S.set(I.dx,1.91+I.dy,-I.beam).add(i.position),T.copy(S).sub(i.position).applyQuaternion(M).sub(e.position).applyQuaternion(g.quaternion.copy(e.quaternion).invert()));for(let z of m){let{pivot:H,gun:q,d:Z,glow:ie,spark:J}=z;if(z.age+=L,B){let O=C.copy(T).sub(H.position),oe=Math.max(3,-O.z);H.rotation.y=Be(-Math.atan2(O.x,oe),-.2,.2),H.rotation.x=Be(Math.atan2(O.y,oe),-.107,.158)}else if(x>.19){let O=Math.exp(-L*10);H.rotation.y*=O,H.rotation.x*=O}if(B&&(c||Z===(G%2?1:-1))&&(z.age=0,z.gain=.73+Math.random()*.59,J.rotation.z=Math.random()*6.28,!a)){let O=h[w++%h.length];O.life=1,O.spin=14+Math.random()*26,O.p.set(l?.192:.15*Z,.023,l?-.121:-.032).applyQuaternion(H.quaternion).add(H.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),O.v.set(Z*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),O.v.x+=I.vx,O.v.z-=I.v*Math.cos(I.yaw),O.v.y+=I.vy,b.set(0,0,-f).applyQuaternion(H.quaternion).add(H.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),E.copy(S).sub(b),y=E.length(),E.normalize()}l&&(c.part.rotation.z+=L*[0,23,40,57][ka(I)]*Math.exp(-z.age*3.5)),q.position.z=(a?.16:l?.117:.081)*Math.exp(-z.age*(a?9:26));let V=Math.max(0,1-z.age*(a?8:16))*z.gain*(a?1.7:l?1.36:1);J.visible=ie.visible=V>0,V>0&&(J.scale.setScalar(V),ie.scale.setScalar(1.32*V))}let Q=Be(x/.078,0,1);if(v.visible=Q<1&&y>.3,v.visible){let z=Math.min(y,.5+Q*y),H=Math.max(0,z-Math.min(4.15,y*.32));v.position.copy(b).addScaledVector(E,(z+H)*.5).sub(i.position).applyQuaternion(M),v.scale.set(1,z-H,1),v.quaternion.setFromUnitVectors(p,R.copy(E).applyQuaternion(M))}d.count=0;for(let z of h)if(z.life>0){let H=B&&z===h[(w-1)%h.length]?0:L;if(z.life-=H,z.p.addScaledVector(z.v,H),z.v.multiplyScalar(Math.exp(-.44*H)),z.v.y-=9.81*H,z.p.y<=Ie(z.p.x,-z.p.z)){z.life=0;continue}g.position.copy(z.p).sub(i.position).applyQuaternion(M),g.rotation.set(z.life*z.spin,z.life*17,z.life*9),g.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*z.life))),g.updateMatrix(),d.setMatrixAt(d.count++,g.matrix)}d.visible=d.count>0,d.visible&&(d.instanceMatrix.needsUpdate=!0)}return{update:A,dispose(){d.dispose(),u?.dispose()}}}var{PI:Ru,sin:Xl,cos:Sa,sqrt:lm,abs:fb,min:cm,max:Iu}=Math,ba=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Ta(i,e){let t=0;for(;t<ba.length-2&&ba[t+1][0]<i;)t++;let n=ba[t],r=ba[t+1],s=ba[t-1]||n,o=ba[t+2]||r,a=r[0]-n[0],l=Iu(0,cm(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function am(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new gt;return o.setAttribute("position",new ft(n,3)),o.setAttribute("uv",new ft(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function mi(i,e,t,n=0){let r=Ta(e,2),s=Ta(e,3),o=t>0?s*(1-.112*t)*lm(Iu(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?Ta(e,1)-r:.746),e]}function ql(i,e,t=0){let n=Sa(e*Ru/2),r=Ta(i,2);return[Math.sign(e)*Ta(i,3)*(1-.112*n)*lm(Iu(0,1-n**5)),r+(Ta(i,1)-r)*n+t,i]}function Ei(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function In(i,e,t,n,r=6){let s=new Mi(n.map(o=>new X(...o)));i.put(new hs(s,r,t,6,!1),e,0,0,0)}function Xr(i,e,t,n,r,s,o,a,l=0){i.put(new Rn(1,18,10).scale(s,o,a),e,t,n,r,l)}function Ma(i,e,t,n,r,s,o,a,l=0){let c=new jt(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var On=12630706,qr=14868958,ci=921619,wa=2303272,ar=4802631,ub=[13555164,1053466,10790828,14248740,1255760],hb=[47103,16721184,16763648,16759884,16773071],db=["526","71","13","27","88"];function fm(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new It,c=e(),u=e(),f=e(),m=e(),h=e(),d=e(),v=ub[i],g=hb[i],p=i===1||i===4,_=i===1||i===3?1.37:1.327,w=(b,C,R,A,I)=>b.put(am(R,A,I),C,0,0,0);w(c,v,32,54,(b,C)=>ql(-1.84+3.37*C,2*b-1));function x(b,C,R){w(h,1582127,C,R,b);for(let A of[I=>b(I,0),I=>b(I,1),I=>b(0,I),I=>b(1,I)]){let I=Ei(12,A);In(f,ci,.016,I,12),In(u,i===1?ar:On,.007,I.map(([L,U,G])=>[L*1.01,U+.011,G*1.007]),12)}}for(let b of[-1,1]){let C=b>0;x((R,A)=>{let I=2*R-1,L=2*A-1,U=C?1.164+.191*L*(1-.23*I**6)-.077*I*I:-.578+.171*L*(1-.14*I**8)+.108*I*I;return ql(U,I*(C?.367:.418)*(1-.068*L**6),.014)},24,10)}for(let b=-16;b<=16;b++){let C=b/16;In(f,ci,.009,Ei(4,R=>ql(1.391-.063*C*C+.095*R,C*.37,.009)),4)}In(u,On,.009,Ei(14,b=>ql(-1.836+1.03*b,0,.007)),18),f.box(ci,0,.606,-.071,1.08,.347,2.95),f.box(wa,0,.993,.012,1.02,.477,2.87),u.box(ar,0,.419,-.12,.91,.053,2.86),w(c,v,20,6,(b,C)=>{let R=2*b-1;return[R*(.253+.112*C),.908-.068*C+.036*(1-R*R),-1.843+.048*R*R-.026*C]}),f.box(ci,0,.869,-1.691,.73,.154,.281),u.bar(On,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(ci,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(qr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,v,18,5,(b,C)=>{let R=ql(1.53,2*b-1);return[R[0],R[1]*(1-C)+C*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let M=y.getContext("2d");M.fillStyle=p?"#f7ebd5":"#10151b",M.translate(519,256),M.transform(1,-.035,-.09,1,0,0),M.textAlign="center",M.textBaseline="middle",M.font="900 484px Title, sans-serif",M.fillText(db[i],0,13,972);let E=new Bn(y);E.colorSpace=Kt,E.anisotropy=8;let T=new Mt({map:E,side:St,alphaTest:.47,roughness:.41,metalness:.31});for(let b of[-1,1]){if(w(c,v,40,10,(I,L)=>{let U=-1.84+3.37*I,G=cm(1,Iu(0,(fb(U)-.61)/.48)),B=mi(b,U,-L*(1-.74*G));return B[0]-=b*G*L*.116,B}),f.box(wa,b*.548,.773,-.126,.065,.504,2.456),In(f,wa,.022,Ei(10,I=>mi(b,-.587+1.15*I,-.97,.003)),11),In(u,On,.009,Ei(10,I=>mi(b,-.587+1.15*I,-.915,.003)),11),i===2||i===3||i===4)for(let I=0;I<4;I++){let L=.054*I;In(f,ci,.021,Ei(5,U=>mi(b,.409+L+(.338-L)*U,-.083-1.66*L,.024)),7),In(u,ar,.008,Ei(5,U=>mi(b,.409+L+(.338-L)*U,-.055-1.66*L,.025)),7)}x((I,L)=>{let U=.045*(2*L-1)**6,G=-.675+.882*I+(.319*L+U)*(1-I)-U*I;return mi(b,G,.064+.768*L-.025*(2*I-1)**8*(2*L-1),.013)},16,9),x((I,L)=>{let U=.067*(2*L-1)**6,G=.276+.698*I+(.048*L+U)*(1-I)-(.212*L*L+U)*I;return mi(b,G,.069+.734*L-.07*I*I*L,.013)},16,9);let C=(I,L,U,G,B,Q,z)=>w(m,I,24,2,(H,q)=>mi(b,L+U*H,G+(B-G)*H+Q*(q-.5)*(.2+.8*H),z));C(p?12501951:ci,-.61,1.42,-.895,-.122,.29,.006),C(g,-.62,1.465,-.94,-.31,.067,.009),C(p?ar:wa,-.448,1.221,-.944,-.458,.086,.006);let R=new lt(am(14,7,(I,L)=>mi(b,-.21-b*(I-.5)*.63,-.525+L*.453,.012)),T);R.receiveShadow=!0,l.add(R);for(let I of[-.66,.236])In(f,1512730,.006,Ei(9,L=>mi(b,I,-.964*L,.012)),9);In(u,p?ar:On,.009,Ei(22,I=>mi(b,-1.35+2.537*I,0,.005)),22),u.bar(qr,.018,mi(b,.067,-.102,.034),mi(b,.19,-.102,.04)),u.bar(On,.014,mi(b,-.51,.122),[.945*b,1.464,-.527]),Xr(u,v,.971*b,1.48,-.527,.078,.061,.043),Xr(h,7506578,.971*b,1.48,-.494,.066,.051,.012),u.bar(On,.043,[b*.73,.512,-.757],[b*.73,.512,.757],12);for(let I of[-1,1]){let L=(U,G)=>{let B=(U-.5)*2.52,Q=.455+.523*G-.083*(2*U-1)**4;return[b*Q,.665+(.646-.082*G**4-.055*(1-G)**4)*Sa(B),I*(_+.628*Xl(B))]};w(c,v,26,10,L),In(u,p?ar:On,.012,Ei(26,U=>L(U,1)),26),w(m,ci,21,5,(U,G)=>{let B=L(U,G);return B[1]-=.021,B}),In(u,ar,.014,Ei(18,U=>L(U,.993)).map(([U,G,B])=>[U,G-.017,B]),18),In(f,ci,.023,Ei(26,U=>L(U,.02)),26);for(let U of[0,1])In(u,ar,.014,Ei(10,G=>L(U,G)),10);u.bar(ar,.032,[b*.5,.785,I*_],[b*.62,I<0?1.073:1.178,I*(_+.119)])}let A=.737*b;Xr(f,ci,A,1.015,-1.718,.14,.133,.158),Xr(c,v,A,1.045,-1.802,.193,.193,.193),Xr(u,qr,A,1.05,-1.916,.181,.181,.094,.18),Xr(h,1382174,A,1.057,-1.955,.153,.153,.071,.18),Ma(u,On,A,1.051,-1.98,.165,.165,.013,.18),Ma(d,16775393,A,1.064,-2.001,.122,.122,.012,.18),d.bar(16775919,.009,[A-.096,1.07,-2.028],[A+.096,1.07,-2.028]),Xr(f,ci,A,1.017,1.722,.129,.126,.154,-.45),Xr(c,v,A,1.037,1.806,.141,.182,.149,-.45),Xr(f,3671045,A,1.059,1.948,.103,.166,.046,-.45),Ma(d,16717576,A,1.077,1.987,.072,.117,.012,-.45),Ma(d,16740676,A,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let b=-2;b<=2;b++)f.bar(ci,.045,[b*.152,.727,-1.942],[b*.152,.762,-2.001],14),u.bar(On,.012,[b*.152,.586,-1.837],[b*.152,.586,-1.886],6);In(u,On,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let b of[-1,1])In(u,On,.034,[[b*.413,.472,-1.314],[b*.448,.497,-1.759],[b*.474,.813,-2.01],[b*.46,1.005,-2.01]],13);f.box(wa,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let b=-5;b<=5;b++)u.box(On,b*.047,.632,1.751,.012,.305,.042);let S=(b,C,R,A,I,L=24)=>b.bar(C,R,[0,.99,A],[0,.99,A+I],L);S(u,ar,.284,1.47,.236),S(f,ci,.257,1.694,.018),Ma(u,qr,0,.99,1.71,.27,.27,.014);for(let b=0;b<13;b++){let C=2*Ru*b/13;u.box(b%3?10392969:On,.157*Sa(C),.99+.157*Xl(C),1.725,.19,.018,.055,.61,0,C+.165)}S(u,8749176,.094,1.705,.077),S(f,wa,.068,1.776,.011),S(u,qr,.041,1.78,.03,8);for(let b of[-1,1]){let C=b*.389;for(let R=0;R<4;R++){let A=Ru*(R+.5)/4;u.bar(qr,.013,[b*.269*Xl(A),.99+.269*Sa(A),1.707],[b*.269*Xl(A),.99+.269*Sa(A),1.734],6)}for(let R=0;R<2;R++){let A=C+b*.038*R;In(f,1315348,.013,[[A,.698,1.731],[b*.501,.812,1.668],[b*.509,1.036,1.535],[b*.291,1.091+.025*R,1.511]],10)}for(let R=0;R<5;R++)u.box(9997182,.077*b,.427+R*.037,1.748,.138,.012,.088);u.box(5854548,C,.731,1.595,.226,.245,.22);for(let R=0;R<6;R++)u.box(On,C,.624+R*.041,1.606,.262,.013,.236);f.bar(ci,.104,[C,1.034,1.564],[C,1.211,1.564],16);for(let R=0;R<16;R++){let A=R*Ru/8,I=C+.102*Xl(A),L=1.564+.102*Sa(A);u.bar(7893092,.008,[I,1.039,L],[I,1.215,L],5)}for(let R of[1.038,1.215])u.bar(qr,.115,[C,R,1.564],[C,R+.021,1.564],18);for(let R=0;R<2;R++){let A=b*(.427-.114*R);In(u,R?10583896:9926753,.04,[[A,.661,1.523],[A,.48,1.715],[A*.39,.453+.083*R,1.85],[A*.37,.645+.081*R,1.861],[C,.79,1.702],[C,.917,1.65]],22)}u.bar(7563614,.098,[C,.938,1.532],[b*.377,.937,1.877],20),Ma(u,qr,b*.377,.937,1.877,.092,.092,.012),f.bar(ci,.084,[b*.377,.937,1.86],[b*.377,.937,1.881],20),In(u,On,.034,[[b*.565,.795,1.345],[b*.531,.684,1.7],[b*.391,.463,1.941],[b*.27,.441,1.958],[0,.441,1.954]],13),u.bar(On,.035,[b*.48,.503,1.341],[b*.34,.442,1.944]),In(u,qr,.028,[[b*.475,.588,1.822],[b*.362,.767,1.913],[b*.281,.79,1.925],[0,.79,1.932]],12),u.bar(ar,.023,[b*.32,.791,1.925],[b*.359,.44,1.944]);for(let R=0;R<3;R++)u.bar(On,.013,[b*.44,.505+R*.11,1.681],[b*.44,.515+R*.11,1.71],6)}for(let[b,C]of[[c,i===0?s:r],[u,t],[f,n],[m,r],[h,a],[d,o]]){let R=b.finish(C);R.castShadow=b!==d&&b!==m,l.add(R)}return l}function um(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new It,u=e(),f=e(),m=e(),h=e(),d=e(),v=[12290396,3487805,15066335,12529691,15789798][i],g=[15255444,7567745,14276816,15556155,13750474][i],p=4472891,_=9733752,w=1053207,x=461068,y=1976886,M=i===1||i===3?1.37:1.327,{cos:E,sin:T,PI:S,abs:b}=Math,C=(J,V,O)=>J+(V-J)*O,R=(J,V,O)=>J.map((oe,he)=>C(oe,V[he],O));function A(J,V,O,oe,he=7){for(let ve=1;ve<oe.length;ve++)J.bar(V,O,oe[ve-1],oe[ve],he)}function I(J,V,O,oe=!1){let he=O[0].length,ve=[];for(let de=1;de<O.length;de++)for(let P=1;P<he;P++){let fe=de*he+P,ge=fe-he;ve.push(ge-1,fe-1,fe,ge-1,fe,ge)}let Pe=new gt;Pe.setAttribute("position",new ft(O.flat(2),3)),Pe.setIndex(oe?ve.reverse():ve),Pe.computeVertexNormals(),J.put(Pe,V,0,0,0)}function L(J,V,...O){let oe=new gt,he=[];for(let ve=2;ve<O.length;ve++)he.push(...O[0],...O[ve-1],...O[ve]);oe.setAttribute("position",new ft(he,3)),oe.computeVertexNormals(),J.put(oe,V,0,0,0)}function U(J,V,O,oe,he=!1){let ve=O[0].map((de,P)=>new Mi(O.map(fe=>new X(...fe[P])),!1,"catmullrom",.37)),Pe=Array.from({length:oe+1},(de,P)=>ve.map(fe=>fe.getPoint(P/oe).toArray()));return I(J,V,Pe,he),Pe}function G(J,V,O,oe,he,ve=14){J.bar(V,he,O,oe,ve)}function B(J,V,O,oe,he,ve,Pe=8){G(J,V,[O,oe,he],[O,oe,he+Math.sign(he)*.009],ve,Pe)}m.box(w,0,.696,.048,1.31,.418,3.38),m.box(2500394,0,.47,.015,1.19,.079,3.16),m.box(x,0,.975,.08,1.45,.31,1.88);let Q=J=>1.984-.119*J*J,z=J=>J<.22?.931:J<.43?.931-(J-.22)*.46:.835+(J-.43)*.24,H=J=>1.218+.047*Math.exp(-110*(J-.71)**2)-.126*Math.max(0,J-.8)*3.8,q=e();for(let J=-15;J<=15;J++){let V=J*.059;for(let O=0;O<7;O++){let oe=.825+.051*O,he=V+.0295*(O%2);if(b(he)>.949||oe<z(b(he))+.023||oe>H(b(he))-.018)continue;let ve=Array.from({length:7},(Pe,de)=>{let P=(de+.5)*S/3,fe=he+.033*E(P);return[fe,oe+.032*T(P),Q(fe)-.008]});A(q,5460307,.0029,ve.slice(0,4),4)}}let Z=.133;for(let J of[-1,1]){let Pe=function(K,re,xe,qe,Xe,Ne){return U(K,re,ve.slice(xe,qe+1).map(Qe=>Qe.slice(Xe,Ne+1)),(qe-xe)*5,J<0)},V=(K,re,xe)=>[J*K,re,xe],O=(K,re,...xe)=>L(K,re,...xe.map(([qe,Xe,Ne])=>V(qe,Xe,Ne))),oe=(K,re,xe,qe)=>U(K,re,xe.map(Xe=>Xe.map(Ne=>V(...Ne))),qe,J<0),he=(K,re,xe,...qe)=>A(K,re,xe,qe.map(Xe=>V(...Xe))),ve=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([K,re,xe,qe,Xe,Ne],Qe)=>{let ee=Qe===0?.18:Qe===14?-.06:0,ke=V(0,re,K),Ge=V(xe,qe,K+ee*.48),et=V(Xe,Ne,K+ee),ze=R(ke,Ge,.61);ze[1]+=.008;let Le=R(Ge,et,.43);return Le[1]+=Qe>4&&Qe<12?.038:.008,[ke,ze,Ge,Le,et]});Pe(u,v,0,4,0,2),Pe(u,v,0,4,2,4);let de=Pe(d,y,4,7,0,4);Pe(u,v,7,10,0,2);let P=Pe(d,y,7,10,2,4);Pe(u,v,10,14,0,4),A(f,p,.011,[...de,...P.slice(1)].map(K=>K.at(-1))),A(f,w,.018,ve[7].slice(2)),A(f,w,.025,ve.slice(7,11).map(K=>K[2])),A(f,g,.009,ve.slice(7,11).map(K=>K[2].map((re,xe)=>xe===1?re+.019:re)));for(let K=0;K<3;K++){let re=1.087+K*.026,xe=-1.47+K*.111;he(m,w,.014,[.111,re,xe],[.288,re+.005,xe])}O(d,x,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let K=0;K<8;K++){let re=.823+K*.101,xe=1.506-(re-.823)*.259;he(f,p,.014,[.126,xe,re],[.343+K*.019,xe-.01,re+.02])}let fe=oe(u,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-M],[.914,1.299,-M],[1.116,1.244,-M]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,M],[.957,1.354,M],[1.128,1.255,M]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);I(u,v,fe.map(([K])=>{let re=K[2],xe=ve.findIndex(Qe=>Qe[4][2]>=re),qe=xe<0?ve.length-1:Math.max(1,xe),Xe=ve[qe-1][4],Ne=ve[qe][4];return[R(Xe,Ne,(re-Xe[2])/(Ne[2]-Xe[2])),K]}),J>0);let ge=fe.map(K=>K[2]);A(f,g,.009,ge),I(u,2499361,ge.map(([K,re,xe])=>[[K,re,xe],[K-J*.032,re-.028,xe],[K-J*.106,re-.036,xe]]),J<0);for(let K of[-1,1]){m.box(w,J*.53,.748,K*M,.16,.363,.771),he(f,p,.021,[.584,.87,K*M-.33],[.59,1.065,K*M],[.582,.87,K*M+.33]),he(f,9010019,.021,[.597,.999,K*M],[.595,1.196,K*M]);for(let re=0;re<3;re++)he(f,i===2?_:14127647,.013,[.527,1.036+re*.043,K*M],[.604,1.042+re*.043,K*M+.059],[.665,1.05+re*.043,K*M])}let Se=[.953,1.078,-.643],ye=[.964,1.144,.02],Fe=[.996,1.191,.677],De=[.885,.626,-.713],ce=[.929,.689,.526],We=[.891,.572,.726],nt=[.938,1.068,.24],k=[.922,.728,-.21];O(u,v,Se,ye,nt,k,De),O(u,v,ye,Fe,nt),O(u,v,Fe,We,ce),O(u,2434086,De,k,ce,We),O(u,v,Se,De,[.698,.615,-.729],[.679,1.101,-.714]),O(u,v,Fe,[.664,1.157,.745],[.644,.596,.698],We);let D=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],ne=[nt,Fe,ce,k];for(let K=0;K<4;K++)O(u,K===3?3749945:2368553,ne[K],ne[(K+1)%4],D[(K+1)%4],D[K]);O(d,x,...D);for(let K=0;K<4;K++)he(f,p,.009,[.777,.819+K*.048,.23+K*.023],[.775,.819+K*.048,.495+K*.021]);O(u,w,De,We,[.923,.45,.68],[.921,.458,-.692]),O(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),he(f,p,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(_,J*.876,.494,0,.114,.091,1.346);for(let K=0;K<8;K++)f.bar(p,.014,V(.932,.498,-.611+K*.17),V(.946,.498,-.611+K*.17),6);he(f,p,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let W=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let K=0;K<2;K++){let re=K?i+1:0;for(let xe of["012345","12","01643","01623","5612","05623"][re]){let[qe,Xe,Ne,Qe]=W[xe],ee=(ke,Ge)=>[.941+Ge*.026,.833+.179*Ge,-.425-J*((K-.5)*.121+(ke-.5)*.078+.026*Ge)];he(m,i===1?16770232:x,.018,ee(qe,Xe),ee(Ne,Qe))}}let j=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let K=0;K<3;K++){let re=j[K],xe=j[K+1];O(u,K===0?v:2368293,re,xe,[xe[0],.668,xe[2]+.063],[re[0],.668,re[2]+.063]),he(f,g,.008,re,xe)}let $=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];O(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),he(m,w,.024,...$);for(let K=0;K<3;K++){let re=R($[0],$[1],K/3+.025),xe=R($[0],$[1],(K+1)/3-.006);he(h,16774623,.013,[re[0],re[1],re[2]-.032],[xe[0],xe[1],xe[2]-.032])}he(h,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),O(u,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),O(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),he(f,_,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let K=0;K<4;K++)he(f,p,.012,[K*.081,.553,-1.953],[K*.081,.692,-2.046]);O(u,_,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),O(u,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let Ae=[];for(let K=0;K<=24;K++){let re=K*.04,xe=Q(re);Ae.push([V(re,H(re),xe-.021),V(re,z(re),xe-.021)])}I(d,x,Ae,J<0),A(f,p,.022,Ae.map(K=>K[1])),A(f,g,.009,Ae.map(K=>K[0]));let _e=Array.from({length:17},(K,re)=>V(.052*re,1.154+.003*T(re*.18),Q(.052*re)+.016));A(m,4196359,.029,_e),A(h,16718603,.014,_e.map(([K,re,xe])=>[K,re,xe+.022])),A(h,16738387,.005,_e.map(([K,re,xe])=>[K,re,xe+.033]));let Ee=V(.851,1.063,1.942);G(f,w,V(.851,1.063,1.84),Ee,.105,28),h.put(new jt(.073,.009,7,32),16717830,Ee[0],Ee[1],Ee[2]+.006),f.put(new jt(.095,.009,7,32),p,...Ee),B(m,x,Ee[0],Ee[1],Ee[2],.063,28),O(u,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),O(u,p,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),O(u,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),G(f,p,V(Z,.805,1.813),V(Z,.805,2.088),.104,28),G(m,x,V(Z,.805,2.088),V(Z,.805,2.102),.091,28),f.put(new jt(.097,.008,7,32),_,J*Z,.805,2.1),O(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),he(f,_,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),O(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let K of[.286,.476,.612]){let re=1.981-K*.081;O(u,p,[K,.682,re],[K,.417,re-.12],[K,.408,1.486],[K,.612,1.65]),he(f,_,.011,[K,.674,re],[K,.412,re-.127])}for(let K=0;K<3;K++)B(f,w,J*(.079+K*.207),.687,1.999-.013*K,.012);O(u,_,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),B(f,p,J*.205,.594,1.98,.019)}let ie=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let J of[-1,1])U(u,v,ie.map(([V,O,oe,he])=>[[0,he,V],[J*(oe-.028),he-.005,V],[J*oe,he-.024,V],[J*(oe+.022),O,V]]),12,J<0),L(d,x,[0,1.581,0],[0,1.655,0],[J*.14,1.65,0],[J*.17,1.629,0],[J*.188,1.581,0]);for(let J=-4;J<=4;J++)f.box(p,J*.029,1.61,-.003,.006,.037,.018);for(let[J,V]of[[u,i===2?s:r],[f,t],[m,o],[q,n],[d,l],[h,a]]){let O=J.finish(V);O.castShadow=V!==a&&J!==q,c.add(O)}return c}var{sin:oo,cos:Pu,PI:hm,min:YS,max:br}=Math,Du=X,pb=new Du(0,1,0);function mb(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(pb,n.normalize())}var dm=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function pm(i,e,t){let n=new Du,r=new Du,s=new Du,o=0,a=0,l=0,c=0,u=0,f=0,m,h=0,d=0,v=0;return(g,p)=>{if(!p&&m!==void 0)return;let _=dm[g.suspension]||dm[0],w=m===void 0||g.s<m-4||g.s>m+22;w&&(o=a=l=c=u=f=v=0,h=g.v,d=g.vy);let x=Be(p,0,.075),y=oo(g.yaw),M=Pu(g.yaw),E=oo(g.pitch),T=Pu(g.pitch),S=oo(g.roll),b=Pu(g.roll),C=Be((g.v-h)/Math.max(.001,x),-29,23),R=Be((g.vy-d)/br(.001,x),-10,24);h=g.v,d=g.vy,m=g.s;let A=b*M-S*E*y,I=-S*E*M-b*y,L=S*T,U=-S*M-b*E*y,G=-b*E*M+S*y,B=b*T,Q=0,z=0,H=0;for(let de of e){let P=de.d*.931,fe=de.z;de.baseX=g.x-fe*T*y,de.baseS=g.s-fe*T*M;let ge=de.baseX+P*A+t*U,Se=de.baseS+P*I+t*G,ye=(Ie(ge+.22,Se)-Ie(ge-.22,Se))/.44,Fe=(Ie(ge,Se+.22)-Ie(ge,Se-.22))/.44;de.radiusY=t/Math.sqrt(1+ye*ye+Fe*Fe),de.baseX+=ye*de.radiusY,de.baseS+=Fe*de.radiusY;let De=Ie(ge+ye*de.radiusY,Se+Fe*de.radiusY);de.axisY=br(.55,B-ye*U-Fe*G),de.axisX=L-ye*A-Fe*I,de.ground=(De-g.y+de.radiusY+fe*E-P*L-t*B)/de.axisY,de.bump=fe<0?_.front:_.rear,de.contact??={x:0,s:0,y:0,gap:0,load:0};let ce=Be(g.v/14,0,1)*(.019*oo(Se*.438+ge*.63)+.012*oo(Se*.882-ge*1.27)),We=de.ground+ce;fe<0?Q+=We*.5:z+=We*.5,H+=We*de.d*.25}let q=Be(1-g.air*9,0,1),ie=Be((Q-z)*.32,-.155,.155)*q+C*.00164*q,J=Be(H*.8+g.steer*Be(g.v*.003,0,.103),-.16,.16)*q,V=Be((Q+z)*.47-R*.00275,-.071,.105)*q;!w&&g.land>v+.06&&(a-=g.land*(5.25+7*_.ride),c+=Be(Q-z,-.3,.3)*g.land*3),v=g.land;let O=Math.max(1,Math.ceil(x*180)),oe=x/O;for(let de=0;de<O;de++)a+=((V-o)*_.rate-a*_.damping)*oe,o+=a*oe,c+=((ie-l)*205-c*(14+_.damping*.42))*oe,l+=c*oe,f+=((J-u)*146-f*(10+_.damping*.39))*oe,u+=f*oe;let he=-.3,ve=-.3;for(let de of e){de.bias=de.d*.93*oo(u)*Pu(l)-de.z*oo(l);let P=de.ground-de.bias-de.bump;de.z<0?he=br(he,P):ve=br(ve,P)}let Pe=br(he,ve);if(o<Pe&&(o=Math.min(.33,Pe),a<0)){let de=Be((ve-he)/.14,-1,1);c+=a*de*.56/Math.abs(e[0].z),a*=.62*Math.abs(de)-.13}i.position.y=o+_.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let de of e){let{w:P,d:fe,z:ge,lower:Se,upper:ye,spring:Fe,sleeve:De,blade:ce}=de,We=o+de.bias,nt=Be(de.ground-We,-_.drop,de.bump)-_.ride,k=Math.sqrt(br(.18,.682**2+.068**2-(nt-.068)**2)),D=fe*(k-.682)*de.axisX/de.axisY,ne=Be(de.ground-We-D,-_.drop,de.bump);w&&(de.stroke=ne,de.rate=0,de.spin=0);let W=de.stroke;for(let Xe=0;Xe<O;Xe++)if(de.rate+=((-_.drop-de.stroke)*404-de.rate*_.shock)*oe,de.stroke+=oe*de.rate,de.stroke<=ne){de.stroke=ne,de.rate=Be((ne-W)/br(.001,x),-3,0);break}let j=de.stroke-_.ride,$=fe*(.931+Math.sqrt(br(.18,.682**2+.068**2-(j-.068)**2))-.682),Ae=t+We+de.stroke,_e=de.contact;_e.x=de.baseX+$*A+Ae*U,_e.s=de.baseS+$*I+Ae*G,_e.y=Ie(_e.x,_e.s),_e.gap=br(0,g.y+$*L+Ae*B-ge*E-de.radiusY-_e.y);let Ee=(de.stroke-W)/br(.001,x),K=1+de.stroke*2.6+Ee*.124;_e.load=Be(K,.03,2.15)*Be(1-_e.gap/.018,0,1),de.spin=(de.spin-fe*g.v*x/t)%(2*hm),P.position.set($,Ae,ge),P.rotation.set(de.spin,(fe<0?hm:0)+(ge<0?-g.steer*.37:0),fe*j*.196,"ZYX");let re=(Xe,Ne,Qe,ee,ke,Ge,et,ze=!1)=>{n.set(fe*Ne,Qe,ee).applyMatrix4(i.matrix),r.set($-fe*ke,Ae+Ge,ge+et),mb(Xe,n,r,s,ze)};re(Se,.159,.462,ge,.09,-.054,0),re(ye,.291,.646,ge,.128,.083,0),ce&&re(ce,.555,.497,.417,.119,-.066,.048);let xe=ge<0?-1:1,qe=ge<0?1.043:1.167;re(Fe,.596,qe,ge+xe*.136,.194,-.036,xe*.114),re(De,.596,qe,ge+xe*.136,.194,-.036,xe*.114,!0)}}}function Aa(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new gt,c=0;for(let u=0;u<i.length;++u){let f=i[u],m=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0,f=[];for(let m=0;m<i.length;++m){let h=i[m].index;for(let d=0;d<h.count;++d)f.push(h.getX(d)+u);u+=i[m].attributes.position.count}l.setIndex(f)}for(let u in s){let f=mm(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<f;++m){let h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][m]);let d=mm(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}return l}function mm(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new _t(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let m=0,h=u.count;m<h;m++)for(let d=0;d<t;d++){let v=u.getComponent(m,d);a.setComponent(m+f,d,v)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var At=2106155,an=1053979,Yl=10266030,xs=16774607,vs=X,Zl=new Mt({vertexColors:!0,roughness:.58,metalness:.13}),Lu=new Ft({vertexColors:!0});function sn(){let i=[];function e(s,o,a,l,c,u=0,f=0,m=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(m),s.translate(a,l,c);let h=new st(o),d=new Float32Array(s.attributes.position.count*3);for(let v=0;v<d.length;v+=3)h.toArray(d,v);s.setAttribute("color",new _t(d,3)),i.push(s)}function t(s,o,a,l,c,u,f,...m){e(new _n(c,u,f),s,o,a,l,...m)}function n(s,o,a,l,c=7,u=o){let f=new vs(...l).sub(new vs(...a));e(new zi(u,o,f.length(),c),s,...a.map((m,h)=>(m+l[h])/2),new mn().setFromUnitVectors(new vs(0,1,0),f.normalize()))}function r(s=Zl){let o=new lt(Aa(i),s);return o.castShadow=s===Zl,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Bd=new Map,Od=new Map,vm=["07","21","46","13","88"],Mr=new Mt({vertexColors:!0,metalness:.72,roughness:.243}),ym=new Mt({vertexColors:!0,side:St,roughness:.208,metalness:.28}),Hd=new Mt({vertexColors:!0,roughness:.94});var Ln=2369322,dt=4933961,Ca=1184535,ln=12105391,{PI:Ut,sin:cn,cos:zn}=Math,Ea={value:null};function gb(i){if(Ea.value&&(!i||Ea.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Uu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=hr,n.colorSpace=ir,Ea.value?.dispose(),Ea.value=n}function Ra(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Mr.onBeforeCompile=i=>Ra(i,".95");function $l(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=Ea,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===ym||i===Mr||i===Zl)&&Ra(n,(i===Zl?".39":i===Mr?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var Wd=$l(Zl,.76),_m=$l(Mr,.58),bm=$l(ym,.69),xb=$l(Mr,.93),Jl=$l(new Mt({vertexColors:!0,side:St,metalness:.83,roughness:.187}),.24),vb=Jl.onBeforeCompile;Jl.onBeforeCompile=i=>{vb(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Gd=new Mt({vertexColors:!0,metalness:.21,roughness:.24});Gd.onBeforeCompile=i=>{Ra(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function ao(i,e,t){let n=e.finish(t);return n.castShadow=t!==Lu,i.add(n),n}function Lt(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new gt;r.setAttribute("position",new ft(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Uu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Bn(n);return r.colorSpace=Kt,r.anisotropy=4,r}function gm(i,e,t,n,r,s,o,a=0,l=0){let c=new lt(new Nt(s,o),new Mt({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Ra(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function yb(i,e){let t="#"+e.toString(16).padStart(6,"0");return Uu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,m,h,d,v,g=v)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,m),n.lineTo(f+h,m-d),n.lineTo(f+h+g,m-d),n.lineTo(f+v,m),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(vm[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Ps[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*Ut),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*Ut),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,m=a()*s;n.beginPath(),n.moveTo(f,m),n.lineTo(f+a()**4*133,m-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var zd,Mm=Hd.clone();Mm.onBeforeCompile=i=>{zd||(zd=Uu(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(Ut)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(Ut/36)})),i.uniforms.tireArtwork={value:zd},i.uniforms.raidWearMap=Ea,i.vertexShader=`varying vec3 vTire;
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
 `)};function _b(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(v,g)=>i.put(new wi(g.map(([p,_])=>new Ye(_,p)),o),v,0,0,0,0,0,-Ut/2),f=(v,g,p,_,w=0,x=0,y=8)=>{let M=x*zn(w),E=x*cn(w);i.bar(v,g,[p,M,E],[_,M,E],y)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let m=e?5:t?12:8,h=e?12302512:t?11118498:1579292,d=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<m;v++){let g=v*Ut*2/m,p=zn(g),_=cn(g),w=(x,y,M)=>[y,x*p-M*_,x*_+M*p];for(let x=1;x<d.length;x++){let[y,M,E]=d[x-1],[T,S,b]=d[x];if(Lt(i,h,w(y,M,-E),w(T,S,-b),w(T,S,b),w(y,M,E)),!!n)for(let C of[-1,1]){let R=[w(y,M,E*C),w(T,S,b*C),w(T,S-.008,(b+.006)*C),w(y,M-.008,(E+.006)*C)],A=[R[3],R[2],w(T,S-.039,b*C),w(y,M-.039,E*C)];Lt(i,e?a:t?13420997:l,...C>0?R:R.reverse()),Lt(i,l,...C>0?A:A.reverse())}}n&&e&&Lt(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(f(h,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let v=e?5:6;for(let g=0;g<v;g++){let p=(g+.5)*2*Ut/v;f(c,.012,.108,.128,p,.053,8),f(a,.008,.128,.139,p,.053,6)}for(let g=0;g<24;g++){let p=g*Ut/12;f(c,.005,.061,.062,p,s*.785,6)}}if(!e)for(let v=0;v<(n?24:12);v++){let g=v*2*Ut/(n?24:12);f(l,.008,.151,.156,g,.19,6),n&&f(a,.0055,.156,.161,g,.19,6)}}function Xd(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Bd.has(o))return Bd.get(o).clone();let a=new It,l=sn(),c=sn(),u=sn(),f=r?.244:.196,m=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new wi(m.map(y=>new Ye(...y)),e?48:24),2697001,0,0,0,0,0,-Ut/2);let h=(y,M,E)=>{let T=[],S=y.length;for(let A of[0,1])for(let[I,L]of y){let U=A?.87:1.04;I=M+(I-M)*U,L=E+(L-E)*U;let G=.448-.86*Math.max(0,Math.abs(I)-.027)**2-5*Math.max(0,I-.109)**2-.041*(1-A);T.push(I,G*zn(L/.44),G*cn(L/.44))}let b=new gt,C=[];for(let A=0;A<S;A++){let I=(A+1)%S;C.push(A,I,S+I,A,S+I,S+A),A>1&&C.push(S,S+A-1,S+A)}b.setAttribute("position",new ft(T,3)),b.setIndex(C);let R=b.toNonIndexed();return R.computeVertexNormals(),R},d=h(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=h(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),g=h([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),p=r?e?32:23:t===1?e?28:20:e?30:21;for(let y=0;y<p;y++){let M=y*2*Ut/p;for(let E of[-1,1]){let T=M+(E===1?0:Ut/p),S=(b,C,R)=>{let A=new mn().setFromEuler(new Nn(R,E<0?Ut:0,0));u.put(b.clone(),C,0,0,0,A)};S(d,y%4===1?5260859:4340791,T),S(v,4209462,T+.058*E),e&&!(y%2)&&S(g,3617325,T-.035*E),(e||!(y%3))&&u.box(3552047,.153*E,.362*zn(T),.362*cn(T),.018,t===1?.092:.068,t===1?.046:.032,T)}}if(t)_b(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new jt(.161,.009,6,36),1578777,.122,0,0,0,Ut/2),c.put(new jt(.183,.013,6,36),3486258,.138,0,0,0,Ut/2),c.put(new jt(.202,.006,6,44),ln,.152,0,0,0,Ut/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(Ca,.094,[.096,0,0],[.125,0,0],16),c.bar(ln,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let M=y*Ut/5;if(c.box(4472376,.124,.13*zn(M),.13*cn(M),.043,.134,.033,M),!!e){c.box(10062969,.147,.12*zn(M),.12*cn(M),.007,.111,.009,M),c.bar(Ca,.01,[.097,.121*zn(M+.29),.121*cn(M+.29)],[.102,.121*zn(M+.29),.121*cn(M+.29)],7);for(let E of[0,.5]){let T=M+E*Ut/5;c.bar(14931911,.007,[.151,.196*zn(T),.196*cn(T)],[.164,.196*zn(T),.196*cn(T)],5)}}}if(c.put(new jt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,Ut/2),e){l.put(new jt(.26,.006,4,36),6641740,.149,0,0,0,Ut/2),l.put(new jt(.32,.005,4,36),5984840,.155,0,0,0,Ut/2);for(let y=0;y<6;y++){let M=y*Ut/3;c.bar(14538185,.011,[.126,.071*zn(M),.071*cn(M)],[.151,.071*zn(M),.071*cn(M)],6)}}}let _=ao(a,l,Mm),w=u.finish(Hd),x=_.geometry;return _.geometry=Aa([x,w.geometry]),x.dispose(),w.geometry.dispose(),ao(a,c,Mr),Bd.set(o,a),a.clone()}function xm(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[d,v,g,p,_,w]of u){let x=(b,C)=>[b*r,C,d],y=l?(d-.574)/1.153:-d-.753,M=(b,C)=>x(p+(v-p)*b,_+(g-_)*b+C),E=.27+.32*y,T=.11-.083*y,S=[x(p,_),M(E-T,.023),M(E,.028),M(E+.036,.033),M(.721,.033),x(v-.044,g+.008),x(v-.016,g-.006),x(v+.002,g-.033),x(v+.006,w+.036),x(v+.003,w),x(v-.036,w-.012),x(p-.015,w-.014)];if(f){let b=[s,At,o===2?dt:16378313,s,s,s,s,Ln,an,At,an,At];for(let C=0;C<S.length;C++){let R=(C+1)%S.length;Lt(i,b[C],f[C],S[C],S[R],f[R])}e.bar(dt,.011,f[9],S[9],6),e.bar(o===2?ln:16444624,.005,f[7],S[7],5),(l||y<.87)&&e.bar(dt,.007,f[4],S[4],6)}else Lt(i,Ln,...S);if(e.bar(ln,.01,x(v-.006,w+.032),x(v+.012,w+.032),6),y>.16&&y<.94){let[b,C,R]=S[4];e.bar(Ca,.016,[b,C-.004,R],[b,C+.003,R],9),e.bar(ln,.009,[b,C+.002,R],[b,C+.009,R],6)}f=S}if(Lt(i,s,...f),!l){Lt(i,an,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let m=1.754;Lt(i,At,[r*.462,1.209,m],[r*.77,1.253,m],[r*.961,1.231,m],[r*.922,1.092,m],[r*.682,1.029,m],[r*.46,1.107,m]),t.box(an,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let h=(d,v,g,p,_=.014,w=16720138)=>n.bar(w,_,[d*r,v,m+.01],[g*r,p,m+.01],7);if(h(.542,1.169,.898,1.202,.019),h(.898,1.202,.881,1.129,.018),a)h(.881,1.128,.716,1.077);else for(let d=0;d<4;d++)h(.65+.054*d,1.106+.005*d,.69+.054*d,1.11+.005*d,.011);for(let d=0;d<9;d++)n.box(16756096,r*(.566+.038*d),1.171+.00355*d,m+.03,.028,.009,.006,0,0,r*.096);h(.929,1.203,.912,1.149,.009,16747560),e.bar(dt,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(dt,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function wm(i){if(Od.has(i))return Od.get(i).clone();let e=new It,t=sn(),n=sn(),r=sn(),s=sn(),o=i===2?15857147:Ps[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,m=a?.774:.752,h=yb(i,o);t.box(an,0,.56,-.127,1.13,.25,2.64),t.box(dt,0,.424,-.12,.94,.04,2.74),t.box(Ln,0,.823,.14,1.39,.446,1.53),t.box(At,0,.965,-.713,1.32,.22,.39),t.box(Ca,0,.837,.985,.891,.498,.83),t.bar(dt,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(dt,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(dt,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(dt,0,.579,1.447,.53,.367,.43),t.box(Ca,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let x of[-1,1]){let y=x*m,M=x*c;xm(r,n,t,s,x,o,i,a,!1),i!==2&&xm(r,n,t,s,x,o,i,a,!0),Lt(r,9998985,[0,.391,-1.327],[x*.46,.409,-1.344],[x*.367,.619,-1.879],[0,.618,-1.901]),n.bar(ln,.014,[x*.371,.618,-1.882],[0,.618,-1.908],8);for(let A=0;A<3;A++){let I=x*(.056+.112*A);n.bar(dt,.014,[I,.597,-1.85],[I,.59,-1.871],6),n.bar(Yl,.01,[I,.59,-1.87],[I,.582,-1.879],6),t.bar(an,.02,[I,.568,-1.785],[I,.506,-1.642],7)}for(let A=0;A<7;A++)n.box(7829881,x*(.021+A*.045),.798,-1.794,.008,.226,.008);Lt(r,dt,[0,.384,1.351],[x*.384,.414,1.26],[x*.273,.521,1.796],[0,.508,1.808]),Lt(r,Ln,[0,.508,1.808],[x*.273,.521,1.796],[x*.406,.641,1.776],[0,.692,1.796]),Lt(r,8682608,[0,.478,1.811],[x*.243,.497,1.81],[x*.34,.588,1.828],[0,.591,1.836]);for(let A=0;A<3;A++){let I=x*(.047+A*.081);n.bar(an,.024,[I,.541,1.811],[I,.548,1.832],8),n.bar(14538690,.012,[I,.541,1.832],[I,.545,1.838],6)}n.bar(dt,.033,[x*.396,.61,1.843],[x*.58,.785,1.716],10),n.bar(dt,.033,[x*.578,.782,1.72],[x*.578,.877,1.407],10),t.box(Ca,x*.217,.601,1.85,.089,.097,.072),n.bar(ln,.019,[x*.157,.604,1.895],[x*.281,.604,1.895],8),t.put(new jt(.054,.013,6,16),i===2?15832074:14233612,x*.219,.551,1.892,.111);for(let A=0;A<3;A++)t.box(an,.111*x,.677+.021*A,1.809,.195,.012,.023);n.bar(dt,.034,[.799*x,.502,-.714],[.799*x,.502,.718],8);for(let A of[-.737,.737])n.bar(dt,.031,[.802*x,.503,A],[.613*x,.527,A*1.103],8);t.bar(At,.045,[y*.77,.52,-.882],[y,.53,.869]),t.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),t.bar(At,.035,[y,1.09,-.957],[M,l,u]),t.bar(At,.033,[M,l,u],[M,l,f]),t.bar(At,.035,[M,l,f],[y,.78,.76]),t.bar(At,.032,[M,l,f],[y*.84,1.11,1.415]),t.bar(At,.026,[M,l,f],[-M,1.017,.582]),t.bar(At,.021,[y,1.017,-.76],[y,1.15,.602]),t.bar(At,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),Lt(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),Lt(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),Lt(r,At,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),Lt(r,Ln,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),gm(e,h,y+x*.004,.876,-.029,1.129,.469,x*Ut/2);for(let A=0;A<4;A++)n.bar(Yl,.012,[y,.623,A*.335-.58],[y+x*.018,.623,A*.335-.58],6);let E=(A,I)=>{let L=c+(m-c)*I,U=u+(f-u)*A;return[L*x,l-.006-(l-1.071-A*.123)*I,U+(A*.732+(1-A)*-.915-U)*I]};for(let A=1;A<8;A++)t.bar(2500136,.01,E(A/8,0),E(A/8,1),5);for(let A=1;A<5;A++)t.bar(2434087,.011,E(0,A/5),E(1,A/5),5);t.bar(At,.025,[y,1.204,.713],[y*.896,l-.018,f]),t.bar(At,.032,[y,1.07,-.92],[y,1.084,-.756]),t.bar(At,.023,[y*.862,.869,1.152],[y,1.193,.591]),Lt(r,Ln,[y,.673,.561],[x*.795,1.22,.691],[x*.886,1.18,.928],[x*.807,.94,.861]);for(let A=0;A<4;A++)n.bar(dt,.015,[x*(.776+A*.006),.919+A*.065,.638],[x*(.812+A*.021),.983+A*.065,.841],5);let T=a?.882:1.002;Lt(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[0,T,-1.79]),Lt(r,o,[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[.594*x,T+.055,-1.709],[.595*x,1.17,-.911]),Lt(r,At,[0,1.124,-.903],[x*.235,1.143,-.9],[x*.163,T+.033,-1.71],[0,T+.022,-1.8]),Lt(r,At,[y*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[y*.91,T-.121,-1.741]),t.bar(At,.023,[0,1.103,-.909],[y,1.132,-.9]),Lt(r,Ln,[y*.845,1.152,-.898],[x,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),Lt(r,Ln,[y*.92,T+.036,-1.72],[x*.36,T,-1.795],[x*.31,.658,-1.789],[x*.685,.867,-1.747]);let S=(A,I)=>[A*x,T+I,-1.855+.095*A];Lt(r,an,S(.368,-.046),S(.81,.069),S(.761,-.038),S(.484,-.154)),n.bar(dt,.015,S(.368,-.046),S(.81,.069),7),t.box(an,.591*x,T-.043,-1.729,.39,.124,.113,0,.109*x,.27*x),n.bar(dt,.018,[.396*x,T-.139,-1.825],[.793*x,T-.037,-1.786],9);for(let A=0;A<3;A++){let I=.555+A*.084;t.bar(6314326,.03,[x*I,T-.073+A*.022,-1.764],[x*I,T-.073+A*.022,-1.803+.009*A],10),s.bar(16774874,.019,[x*I,T-.072+A*.022,-1.803+.009*A],[x*I,T-.072+A*.022,-1.812+.009*A],9)}let b=Math.atan((1.113-T)/.896),C=(A,I,L)=>[x*A,1.112-(1.113-T)*I+L,-.896-.894*I];t.bar(dt,.014,C(.572,.03,.042),C(.591,.936,.037),7);for(let A of[.13,.802])n.bar(ln,.028,C(.498,A,.027),C(.498,A,.037),12),t.bar(an,.017,C(.498,A,.036),C(.498,A,.042),10);t.box(At,...C(.372,.456,.025),.184,.029,.319,-b);for(let A=0;A<5;A++)n.box(dt,...C(.372,.323+.066*A,.048),.16,.012,.041,-b-.358);if(s.bar(xs,.011,S(.41,-.05),S(.758,.04),7),s.bar(xs,.009,S(.759,.04),S(.724,-.027),7),s.bar(xs,.009,S(.424,-.056),S(.489,-.124),7),Lt(r,At,C(.537,.1,.057),C(.554,.83,.055),C(.272,.96,.045)),Lt(r,xs,C(.497,.742,.057),C(.527,.794,.058),C(.281,.96,.047)),t.bar(dt,.037,[x*.529,.636,-1.816],[x*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?xs:dt,.043,[x*.62,.59,-1.79],[x*.44,.93,-1.95],9),n.bar(i===2?xs:dt,.043,[x*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new jt(.054,.014,6,13),15216141,x*.271,.59,-1.91,-.12)),i===1)for(let A=0;A<5;A++){let I=.425+.077*A;n.bar(dt,.014,[x*I,T-.186+.027*A,-1.846],[x*(I+.05),T+.012+.026*A,-1.838],5)}i===3&&(Lt(r,16775391,[x*.04,1.138,-.903],[x*.17,1.153,-.9],[x*.129,T+.049,-1.71],[x*.033,T+.034,-1.791]),n.bar(ln,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),t.bar(an,.021,[0,1.148,-.913],[m*x,1.148,-.913]),n.bar(dt,.012,[x*.54,1.15,-.938],[x*.33,1.224,-.887]),t.bar(an,.013,[x*.063,1.172,-.915],[x*.64,1.273,-.845],6),t.bar(At,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),t.box(an,y*1.226,1.292,-.71,.161,.106,.09,0,-x*.214),n.box(Yl,y*1.226,1.292,-.661,.125,.08,.01,0,-x*.214),t.box(1448734,.361*x,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*x,1.32,.384,.272,.456,.025,-.15),t.box(At,.365*x,1.131,.047,.42,.423,.311),t.put(new Rn(.166,16,12),x>0?dt:Ln,.345*x,1.407,.031),t.put(new Rn(.168,16,3,0,Ut*2,.89,.184),o,.345*x,1.407,.031),n.put(new Rn(.169,16,3,0,Ut*2,1.87,.087),ln,.345*x,1.407,.031),t.box(Ln,.345*x,1.329,-.088,.179,.067,.114,.14),n.put(new Rn(.17,16,5,-.16,Ut+.32,1.12,.67),2699835,.345*x,1.407,.031,0,Ut,0);for(let A of[-1,1])t.bar(A===1?o:Ln,.048,[x*.347+A*.16,1.274,.017],[x*.347+A*.137,1.141,-.382]);let R=new Mi([new vs(x*.321,.773,1.633),new vs(x*.539,.811,1.691),new vs(x*.62,1.16,1.412),new vs(x*.568,1.321,1.104)]);t.put(new hs(R,14,.017,5,!1),2632493,0,0,0);for(let A=0;A<3;A++){let I=R.getPoint(A*.27+.24),L=R.getTangent(A*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,I.clone().sub(L).toArray(),I.clone().add(L).toArray(),6)}t.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let A of[-.64,.59]){n.box(dt,y+x*.008,.813,A,.032,.171,.073);for(let I of[.762,.867])n.bar(ln,.011,[y,I,A],[y+.029*x,I,A],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*x,1.121,.568],14),t.bar(1645596,.043,[y+.016*x,1.121,.568],[y+.022*x,1.121,.568],12),n.box(8750212,y+.026*x,1.121,.568,.018,.013,.058);for(let A=0;A<6;A++){let I=A*.052;n.bar(A%2?11707281:7362629,.083,[x*(.336+I*.1),.87+I*.155,1.445+I],[x*(.338+I*.1),.873+I*.155,1.464+I],12)}for(let A=0;A<4;A++){let I=A*Ut/2+.785;n.bar(15720647,.007,[x*.375+.078*zn(I),.931+.077*cn(I),1.856],[x*.377+.078*zn(I),.934+.077*cn(I),1.883],5)}n.bar(dt,.061,[x*.414,.497,.417],[x*.62,.497,.417],10),n.bar(ln,.024,[x*.616,.497,.417],[x*.65,.497,.417],6);for(let A of[-1,1]){let I=A*(a?1.37:1.327),L=I+A*.136,U=A<0?1.043:1.167;t.bar(At,.053,[x*.424,.666,I],[x*.538,U,L],8),n.bar(dt,.036,[x*.53,U,L],[x*.675,U,L],9),n.bar(ln,.022,[x*.676,U,L],[x*.703,U,L],6);for(let G of[-1,1])n.bar(dt,.041,[x*.177,.462,I+.173*G],[x*.378,.685,I+.174*G],7)}n.bar(12956826,.046,[x*.563,.907,1.146],[x*.555,1.403,1.083],10);for(let A of[.965,1.35])t.box(At,.558*x,A,1.114,.122,.04,.13);t.bar(2697516,.03,[x*.53,.636,1.592],[x*.48,1.192,1.799]),t.bar(2697516,.03,[x*.421,1.162,1.807],[x*.413,1.36,1.04]),t.bar(At,.026,[x*.45,1.156,1.397],[x*.48,1.155,1.79]),n.bar(dt,.03,[x*.223,.587,1.708],[x*.46,1.18,1.831]),n.bar(10718064,.079,[x*.327,.855,1.358],[x*.377,.934,1.862],14),n.bar(Yl,.084,[x*.372,.929,1.826],[x*.377,.935,1.874],14),n.put(new jt(.078,.01,7,22),13351330,.377*x,.936,1.877,-.143,.077*x),t.bar(197638,.07,[x*.376,.935,1.871],[x*.378,.937,1.88],22)}let d=sn();Lt(d,7574687,[-m,1.135,-.928],[m,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let v=d.finish(new Mt({vertexColors:!0,side:St,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=x=>{Ra(x,"3.8"),x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(v),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(an,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new jt(.156,.017,7,24),dt,-.356,1.184,-.39,-.395),t.bar(dt,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(Ln,0,1.203,-.715,1.323,.127,.163,-.247);for(let x of[-1,1])t.bar(11352092,.026,[x*.327,1.338,.349],[x*.327,1.105,.577]),t.box(o,x*.259,.668,-1.877,.103,.037,.062),t.box(At,x*.259,.661,-1.902,.047,.022,.031);t.box(an,0,.796,-1.724,.756,.304,.126);for(let x=0;x<5;x++)n.box(dt,0,.695+.052*x,-1.795,.671,.016,.022);t.bar(At,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(At,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(At,.035,[-c,l,u],[c,l,u]),t.bar(At,.032,[-c,l,f],[c,l,f]),t.bar(At,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(At,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let x of[-1,1]){n.put(new jt(.179,.012,5,22),8880765,x*.245,1.365,.812);for(let y=0;y<8;y++){let M=y*Ut/4;t.box(dt,x*.245+.105*zn(M),1.365+.105*cn(M),.801,.131,.052,.023,0,0,M+.29)}n.bar(2960946,.05,[x*.245,1.365,.81],[x*.245,1.365,.837],9)}t.box(Ln,0,1.362,.659,1.012,.556,.192,.104);for(let x=-8;x<=8;x++)n.box(dt,x*.057,1.356,.77,.01,.478,.018,.104);for(let x=-4;x<=4;x++)t.box(an,0,1.36+.051*x,.784+.005*x,.956,.018,.014);t.box(At,0,l-.115,.701,1.285,.102,.061);for(let x of[-1,1])t.bar(At,.026,[c*x,l,f],[.593*x,l-.106,.701]),n.bar(dt,.016,[c*x,l,f],[.591*x,l-.233,.692]);t.box(Ln,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let x=-8;x<=8;x++)n.box(dt,.065*x,l-.043,.715,.049,.014,.026);if(i===2&&t.box(At,0,l-.209,.711,1.129,.128,.036),a)for(let x of[-1,1])s.box(16719893,.489*x,l-.11,.737,.214,.065,.021),s.box(16759393,.283*x,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let x=-9;x<=9;x++)s.box(16747888,x*.059,l-.121,.752,.042,.017,.009)}let g=Xd(o),p=a?.521:.239,_=a?1.51:1.659;g.rotation.set(p,0,Ut/2),g.position.set(0,1.363,_),e.add(g);for(let x of[-1,1]){let y=i===0?14907172:i===2?15247927:o,M=(S,b,C)=>[S*x,1.363+b*zn(p)-C*cn(p),_+b*cn(p)+C*zn(p)],E=[x*.188,1.197,_-.464];for(let S of[M(.185,.118,-.422),M(.185,.168,-.352),M(.185,.168,.351),M(.185,.089,.414),M(.185,-.106,.415),[.185*x,.956,1.806]]){let[b,C,R]=E,[A,I,L]=S;n.box(y,b,(C+I)*.5,(R+L)*.5,.053,.012,Math.hypot(I-C,L-R)+.005,Math.atan2(C-I,L-R)),t.box(2631204,b+x*.013,(C+I)*.5,(R+L)*.5,.006,.014,Math.hypot(I-C,L-R)+.005,Math.atan2(C-I,L-R)),E=S}let T=M(.183,.183,.221);n.box(dt,...T,.077,.028,.097,p);for(let S of[.179,.255])n.box(ln,...M(.183,.208,S),.087,.015,.019,p);n.box(14140075,...M(.183,.215,.217),.036,.015,.057,p),n.bar(dt,.026,[.277*x,1.151,_-.217],[.277*x,1.171,_+.221],8),n.bar(dt,.022,[.277*x,1.171,_+.221],[x*.144,.942,1.791],8)}let w=Uu(512,214,(x,y,M)=>{x.fillStyle="#191c1c",x.fillRect(0,0,y,M),x.fillStyle="#f7f1dc",x.font="italic 1000 195px sans-serif",x.textAlign="center",x.fillText("T"+vm[i],y/2,178,459);let E=x.createLinearGradient(0,37,0,M);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),x.fillStyle=E,x.fillRect(0,0,y,M),x.fillStyle="#dfab6c80";let T=191;for(let S=0;S<1985;S++)T=T*16807%2147483647,x.fillRect(T%y,M-(T%186)**2/187,1+S%4,2);for(let S of[17,y-17])for(let b of[17,M-17])x.fillStyle="#b8b1a7",x.beginPath(),x.arc(S,b,8,0,2*Ut),x.fill()});t.box(At,0,.853,1.787,.495,.223,.085),gm(e,w,0,.857,1.834,.472,.197),t.box(an,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let x of[-1,1]){let y=[x*(c+.016),l+.049,u-.074],M=[x*(c+.016),l+.049,f+.074],E=[x*(c+.045),l+.011,u-.068],T=[x*(c+.045),l+.011,f+.068];Lt(r,o,y,M,T,E),n.bar(dt,.01,E,T,7);for(let S=0;S<4;S++){let b=u+S*(f-u)/3;n.bar(ln,.01,[x*(c-.014),l+.049,b],[x*(c-.014),l+.055,b],6)}}for(let x of[-1,1])t.box(Ln,x*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,x*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),Lt(r,At,[x*.41,l+.053,.453],[x*.29,l+.154,.518],[x*.29,l+.116,-.258],[x*.385,l+.054,-.341]),Lt(r,dt,[x*.29,l+.154,.518],[x*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(an,x*.49,l-.141,.71,.262,.153,.044);t.box(an,0,l+.064,.161,.58,.083,.744),t.box(an,0,l+.084,.557,.536,.098,.078);for(let x=0;x<4;x++)n.box(dt,0,l+.061+x*.023,.598,.506,.011,.023,.412);t.box(At,0,l+.104,-.285,.492,.07,.157);for(let x of[-1,1]){n.bar(dt,.043,[x*.122,l+.124,.038],[x*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(ln,.048,[x*.122,l+.124,y],[x*.122,l+.124,y+.031],8);t.bar(an,.033,[x*.122,l+.124,-.635],[x*.122,l+.124,-.641],8)}t.box(an,0,l-.042,u-.114,1.083,.123,.127),n.bar(dt,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let x=0;x<6;x++){let y=(x-2.5)*.176;n.box(dt,y,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,u-.188,.14,.071,.012);for(let M=-1;M<=1;M++)s.box(i===0?16770197:xs,y+M*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(an,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let M=0;M<4;M++){let E=(M-1.5)*.268;t.bar(an,.131,[E,l+.149,u+.048],[E,l+.149,u-.128],16),n.bar(xs,.129,[E,l+.149,u-.129],[E,l+.149,u-.148],16),s.bar(16772036,.108,[E,l+.149,u-.148],[E,l+.149,u-.157],16)}let x=sn(),y=15199730;for(let M of[-1,1]){Lt(x,y,[M*.477,1.165,1.761],[M*.882,1.075,1.718],[M*.965,1.22,1.667],[M*.752,1.34,1.601],[M*.481,1.315,1.63]),Lt(x,12306386,[M*.965,1.22,1.667],[M*.988,1.258,1.095],[M*.811,1.38,.796],[M*.693,1.43,1.01],[M*.752,1.34,1.601]),Lt(x,y,[M*.965,1.22,1.667],[M*.988,1.258,1.095],[M*.823,1.147,.826],[M*.9,1.081,1.533],[M*.882,1.075,1.718]),Lt(x,ln,[M*.477,1.165,1.761],[M*.882,1.075,1.718],[M*.763,1.022,1.65],[M*.524,1.047,1.691]),t.box(an,M*.699,1.216,1.748,.353,.115,.053,0,0,-M*.103),s.box(12000013,M*.699,1.216,1.778,.32,.062,.025,0,0,-M*.103);for(let E=-3;E<=3;E++){let T=.699+.043*E;s.box(16738120,M*T,1.216-.0044*E,1.795,.033,.037,.011,0,0,-M*.103)}for(let E of[1.078,1.337,1.587])n.bar(dt,.012,[M*.937,1.196,E],[M*.991,1.196,E],6);x.bar(y,.035,[M*.476,1.16,1.787],[M*.33,.641,1.798],10),x.bar(y,.037,[M*.332,.628,1.811],[M*.493,.717,1.794],10),x.bar(y,.033,[M*.49,.714,1.793],[M*.78,1.112,1.717],10),x.bar(y,.028,[M*.684,l-.083,.71],[M*.541,1.297,1.561],10),x.bar(y,.034,[M*.692,l+.024,u],[M*.66,l+.036,f+.11],10),t.box(16757248,M*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])x.bar(y,.021,[M*.809,.561,E*.698],[M*.798,1.071,E*.718],8)}x.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),x.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),x.box(y,0,l+.018,.649,1.379,.061,.161),ao(e,x,Jl)}if(i===4){for(let x of[-1,1])n.bar(dt,.026,[x*.554,1.212,1.131],[x*.643,1.899,1.533],8),n.bar(dt,.021,[x*.552,1.302,1.582],[x*.643,1.887,1.533],7),t.box(Ln,x*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,x*.974,1.944,1.571,.031,.029,.298,-.176);t.box(Ln,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return ao(e,t,Wd),ao(e,n,_m),ao(e,r,i===2?Jl:bm),ao(e,s,Lu),Od.set(i,e),e.clone()}var kd=new Map;function bb(i,e){let t=i+(e?16777216:0);if(kd.has(t))return kd.get(t);let n=sn(),r=sn(),s=sn(),o=sn(),a=sn(),l=[],c=e?144:72,u=9;for(let d=0;d<=c;d++){let v=d/c,g=v+.036*cn(v*Ut)-.012*cn(2*Ut*v),p=v*u*2*Ut;l.push(new vs(.069*zn(p),.117+.737*g,.069*cn(p)))}let f=new st(i).multiplyScalar(1.47);n.put(new hs(new Mi(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let d of[.075,.846])n.bar(2631722,.088,[0,d,0],[0,d+.047,0],10),n.bar(16768170,.089,[0,d+.015,0],[0,d+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let d of[.059,.274,.321])a.bar(3882049,.055,[0,d,0],[0,d+.019,0],10);a.bar(ln,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let m=(d,v,g,p)=>a.bar(p,g,[.12,d,0],[.12,d+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),m(.038,.293,.038,f),m(.072,.036,.041,Ln),m(.131,.124,.0395,15984335),m(.173,.019,.041,ln),m(.292,.034,.042,Ln),m(.331,.014,.031,ln),m(.345,.021,.015,i),a.bar(ln,.014,[0,.033,0],[.12,.033,0],8);for(let d of[-1,1])r.bar(8618627,.036,[0,0,d*.184],[0,1,0],7),r.bar(ln,.039,[0,0,d*.184],[0,.135,d*.159],7),s.bar(10197134,.027,[0,0,d*.156],[0,1,0],7),s.bar(f,.034,[0,.72,d*.044],[0,.91,d*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let d=0;d<5;d++)r.bar(2630954,.069,[0,.515+d*.061,0],[0,.569+d*.061,0],8,.045);r.bar(ln,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(dt,.042,[0,.84,-.128],[0,.84,.128],8);for(let d of[-1,1])r.bar(ln,.026,[0,.84,.115*d],[0,.975,.012*d],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(ln,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(dt,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let d of[-1,1])o.box(f,.036*d,.59,0,.004,.46,.036);for(let d of[-1,1])o.box(8815225,0,.502,.052*d,.093,.876,.014);for(let d of[.045,.944])o.bar(dt,.064,[-.056,d,0],[.056,d,0],8);let h=[r.finish(Mr),s.finish(Mr),n.finish(Gd),a.finish(Gd),o.finish(_m)];for(let d of h)d.castShadow=!0;return kd.set(t,h),h}function Mb(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new zi(.282,.282,2.52,16).rotateX(Ut/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new _t(f,1)),u}),o=Aa(s);for(let c of s)c.dispose();let a=new bt({transparent:!0,side:er,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new lt(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function wb(){let e=new Float32Array(57),t=new Float32Array(19),n=new gt;n.setAttribute("position",new _t(e,3).setUsage(Rt)),n.setAttribute("phase",new _t(t,1).setUsage(Rt));let r=new bt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Nr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Be((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let m=t[f]=(o*1.12+f/19)%1,h=.39+cn(12.39*f)*(.021+m*.35);e[f*3]=h+cn(o*3)*m*.25,e[f*3+1]=1.08+m*(1.67+.48*cn(f*35.81)),e[f*3+2]=1.85+m*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var qd=new Mt({vertexColors:!0,metalness:.4,roughness:.136,side:St});qd.onBeforeCompile=i=>Ra(i,".65");var Sb=[wm,fm,um,I1],Vd=new Map;function Tb(i,e){if(!i)return wm(e);let t=i*5+e;if(!Vd.has(t)){let n=Sb[i](e,{kit:sn,metal:Mr,paint:Wd,lacquer:bm,nickel:Jl,rubber:Hd,bulb:Lu,glass:qd,tire:Xd});Vd.set(t,n)}return Vd.get(t).clone()}function Sm(i,e=!1,t=null,n=0,r=!1){let s=bo.includes(t)?t:bo[fc[n][i]];gb(e);let o=new It,a=Tb(n,i),l=[],c=[],u=.448,f=i===2?15857147:Ps[i].color,m=n===3?Fl(i):i===1||i===3?1.37:1.327;o.add(a);let h=$1(a,n,i,sn,qd,Lu);for(let S of[-1,1]){for(let I of[-m,m]){let L=Xd(f,e,n,i),U=bb(s,e),[G,B,Q,z,H]=U.slice(0,I<0?4:5).map(q=>q.clone());z.scale.x=S,L.position.set(S*.93,u,I),L.rotation.y=S<0?Ut:0,L.name=(I<0?"front":"rear")+(S<0?"-left":"-right"),Q.name=L.name+"-spring",l.push({w:L,d:S,z:I,lower:G,upper:B,spring:Q,sleeve:z,blade:H}),o.add(L,G,B,Q,z),H&&o.add(H)}let b=sn();b.box(6579558,0,0,0,.082,.137,1.199),b.box(11247245,.046*S,-.066,0,.048,.033,1.187);for(let I of[-1,1])for(let L of[.16,.35,.547])b.bar(ln,.012,[.053*S,.048,I*L],[.071*S,.048,I*L],6);for(let I=-1;I<=1;I++)b.box(dt,.035*S,0,I*.508,.054,.139,.086);b.box(n?s:f,.051*S,0,0,.027,.037,.85);let C=b.finish(xb),R=sn();C.castShadow=!0;for(let I of[-1,1])R.bar(Yl,.027,[0,0,.38*I],[S,0,.38*I]);let A=R.finish(Mr);C.position.set(S*.791,.633,0),A.position.set(S*.544,.635,0),A.scale.x=.25,c.push({head:C,shaft:A,d:S}),a.add(C,A)}let d=r?{update(){},dispose(){}}:om(o,a,n,sn,Wd,i),v=Mb(e,n);n===3&&i===2&&(v.position.y=.714*(.927-1)),a.add(v),v.visible=!1;let g=wb();o.add(g.points);let p=i===1||i===3?1.697:i===2?1.894:1.783,_=sn();for(let S of[-1,1])_.bar(16777215,.014,[S*.719,.629,1.59],[S*.719,1.202,1.55]),_.bar(16777215,.018,[S*.738,1.245,.709],[S*.671,p-.038,.605]),_.box(16777215,.859*S,.62,0,.011,.025,1.002);_.box(16777215,0,p-.028,.728,1.305,.033,.016);let w=_.finish(new Ft({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:di}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let x=pm(a,l,u),y=0,M=!1,E=1.8,T=0;return{group:o,tires:l,dispose(){for(let{head:S,shaft:b}of c)S.geometry.dispose(),b.geometry.dispose();d.dispose();for(let S of[v,g.points,w])S.geometry.dispose(),S.material.dispose();o.clear()},update(S,b,C){o.position.set(S.x,S.y,-S.s),o.rotation.set(S.pitch,-S.yaw,S.roll,"YXZ"),y+=b,S.shield>1&&!S.out&&(M=!0),(!S.shield||S.out)&&(M=!1),S.ram>T+.01&&(E=S.fury?.72:1.8),T=S.ram,w.visible=!!(M||S.fury||S.hit>.28)&&!S.out,w.visible&&(w.material.color.setHex(S.hit>.28?16751927:S.fury&&(!M||cn(y*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*cn(y*9.5)),h(S.hp,y,S.v),g.update(S,b),x(S,b);for(let{head:R,shaft:A,d:I}of c){let L=S.dir===I&&S.ram>E-.46?2.6*cn((E-S.ram)*6.82):0;R.position.x=I*(.791+L),A.scale.x=.251+L}if(v.visible=!!S.boost&&!S.out,v.visible){let R=v.material.uniforms;R.time.value=y,R.thrust.value=.86+.26*Be(S.v/78,0,1)+(S.nitro>0?.12:0)}d.update(S,b,C)}}}var{sin:ys,cos:lo,PI:Yd,max:uT,min:Ab}=Math,Fu=2*Yd;function Eb(i){let e=sn(),t=2499110,n=16747275,r=9865850;e.put(new Rn(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new jt(.198,.023,6,16),n,0,a*.155,0,Yd/2);for(let l=0;l<10;l++){let c=l*Fu/10;e.box(l%2?n:13127692,.235*ys(c),.069*a,.235*lo(c),.126,.113,.039,0,c,0)}}e.put(new jt(.248,.012,6,16),16771968,0,0,0,Yd/2);let s=new Mt({vertexColors:!0,roughness:.36,metalness:.32}),o=new bn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Rt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function Cb(i){let e=new Mn().copy(new Nt(2,2)),t=2600,n=m=>{let h=new tn(new Float32Array(t*4),4);return h.setUsage(Rt),e.setAttribute(m,h),h},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new bt({transparent:!0,depthWrite:!1,side:St,vertexShader:`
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
   }`}),l=new lt(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(m,h,d,v,g,p,_,w,x){c>=t||w<.01||(r.setXYZW(c,m,h,d,_),s.setXYZW(c,v,g,p,w),o.setXYZW(c++,x.r,x.g,x.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let m of[r,s,o])m.clearUpdateRanges(),m.addUpdateRange(0,c*4),m.needsUpdate=!0;c=0}return{segment:u,flush:f}}function Tm(i){let e=Eb(i),t=new kt,{segment:n,flush:r}=Cb(i),s=new st(16738568),o=new st(16760103),a=new st(8659455),l=new st(11953663);function c(d,v){let g=d.tx-d.ox,p=d.ty-d.oy,_=d.ts-d.os,w=d.ox+v*g,x=d.oy+v*p+20*v*(1-v),y=-d.os-v*_;t.position.set(w,x,y),t.rotation.set(13*v,7*v+d.i,9*v),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let M=w,E=x,T=y;for(let b=1;b<=15;b++){let C=v-b*.009;if(C<0)break;let R=d.ox+C*g,A=d.oy+C*p+20*C*(1-C),I=-d.os-C*_;if(n(M,E,T,R,A,I,.25-.009*b,1-b/16,b<5?o:s),b%2===0){let L=C*54+d.i;n(R,A,I,R+ys(L)*.2,A+.22*lo(L),I+.27,.048,1-b/16,o)}M=R,E=A,T=I}let S=1.24+2*(1-v);for(let b=0;b<=36;b++){let C=Fu*(b/36+v*.19),R=d.tx+S*ys(C),A=-d.ts+S*lo(C),I=Ie(R,-A)+.13;b%9>0&&n(M,E,T,R,I,A,.12,.66+.24*ys(v*35),s),M=R,E=I,T=A}}function u(d,v){let g=25*(1-(1-v)**2),p=1-v*v,_,w,x;for(let y=0;y<=88;y++){let M=Fu*y/88,E=d.ox+g*ys(M),T=-d.os+g*lo(M),S=Ie(E,-T)+.43+.21*lo(23*M+v*39)+.12*ys(33*M-v*27);y&&(n(_,w,x,E,S,T,.44,p,a),n(_,w+.18,x,E,S+.18,T,1.79,p*.21,l)),_=E,w=S,x=T}}function f(d,v,g){let p=Math.floor(v*21)+d.i*107;for(let _=0;_<3;_++){let w,x,y;for(let M=0;M<=10;M++){let E=p*19+M*9+_*8,T=1.37+.21*lo(E*5.54),S=M/10*2.74+_*Fu/3+p,b=d.x+ys(S)*T,C=-d.s+lo(S)*T*1.46,R=d.y+1.27+.69*ys(E*4.31);M&&n(w,x,y,b,R,C,.116,g,_===2?l:a),w=b,x=R,y=C}}}function m(){e.visible=!1,e.count=0,r()}function h(d,v,g){e.count=0;for(let p of d.list){if(p.jam>0&&!p.out&&!p.reboot&&f(p,d.t,Ab(1,p.jam*4)),!p.used)continue;let _=d.t-p.useT;_>=0&&_<.8&&(p.used===1&&e.count<10&&c(p,Be(_/.8,0,1)),p.used===2&&_<.6&&u(p,_/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return m(),{update:h,reset:m}}var{sin:Kl,cos:Zd,max:Am,min:Rb,exp:Ib}=Math;function Pb(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+Am(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*Kl(c),.55*Zd(c)-.36+l,a+(o===12?Kl(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*Kl(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new gt;return r.setAttribute("position",new ft(e,3)),r.setAttribute("color",new ft(t,3)),r.computeVertexNormals(),r}function Em(i){let e=new Mt({vertexColors:!0,side:St,metalness:.65,roughness:.38}),t=[1,2,10,14].map((m,h)=>{let d=new bn(Pb(h),e,m*6);d.instanceMatrix.setUsage(Rt),d.frustumCulled=!1,d.visible=!1,d.castShadow=h<2,i.add(d);let v=Array.from({length:d.count},()=>({life:0,axis:new X,quat:new mn,color:new st}));return{mesh:d,pool:v,count:m,kind:h}}),n=new mn,r=new X(0,1,0),s=new X,o=new X,a=new kt,l=0;function c(){l=0;for(let{mesh:m,pool:h}of t){m.visible=!1,m.count=0;for(let d of h)d.life=0}}function u(m,h,d,v,g,p,_){let w=_|0,x=0,y=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,M=l++%6,E=y()*6.28;for(let{kind:T,count:S,pool:b}of t)for(let C=0;C<S;C++){let R=b[M*S+C],A=T<2,I=E+x++*2.4+y()*.35,L=(A?7+4*y():6+17*y())*g;R.x=m+Zd(I)*.82*g,R.z=d+Kl(I)*.82*g,R.y=h+y()*.57,R.dx=L*Zd(I),R.dz=L*Kl(I)-v*(A?.58:.2+.57*y()),R.dy=(A?7.5+y()*5:1.6+y()*17)*g,R.span=g*(T===0?1:T===1?.79+.38*y():T===2?.24+.28*y():.072+.17*y()),R.drag=A?.49:.87+y()*.68,R.spin=A?6+y()*6:10+24*y(),R.quat.setFromAxisAngle(r,I),R.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),R.age=0,R.life=(A?5:3)+y()*1.2,R.rest=!1,R.color.setHex(T===0?6511958:x%3===0?p:[3552313,6445651,10065554,2498332][C%4])}}function f(m){for(let{kind:h,mesh:d,pool:v}of t){let g=0;for(let p of v){if(!p.life||(p.age+=m)>=p.life)continue;if(!p.rest&&m>0){let w=Ib(-p.drag*m),x=(1-w)/p.drag;p.x+=p.dx*x,p.z+=p.dz*x,p.y+=p.dy*x-4.905*m*m,p.dx*=w,p.dz*=w,p.dy=p.dy*w-9.81*m,p.quat.premultiply(n.setFromAxisAngle(p.axis,p.spin*m));let y=Ie(p.x,-p.z);if(p.y<y+.61*p.span){s.set(Ie(p.x-.5,-p.z)-Ie(p.x+.5,-p.z),1,Ie(p.x,-p.z+.5)-Ie(p.x,-p.z-.5)).normalize(),o.copy(r).applyQuaternion(p.quat);let M=s.dot(o),E=h===1?.205:h===0?.049:.069,T=y+p.span*(E+.38*Math.sqrt(Am(0,1-M*M)));if(p.y<=T){p.y=T;let S=p.dx*s.x+p.dy*s.y+p.dz*s.z;S<0&&(p.dx=(p.dx-1.39*S*s.x)*.56,p.dz=(p.dz-1.39*S*s.z)*.56,p.dy=(p.dy-1.39*S*s.y)*.65,p.spin*=-.52,S>-1.55&&(M<0&&o.negate(),p.quat.premultiply(n.setFromUnitVectors(o,s)),p.y=y+p.span*E,p.rest=!0))}}}let _=p.span*Rb(1,3*(p.life-p.age));a.position.set(p.x,p.y,p.z),a.scale.setScalar(_),a.quaternion.copy(p.quat),a.updateMatrix(),d.setMatrixAt(g,a.matrix),d.setColorAt(g++,p.color)}d.count=g,d.visible=g>0,g&&(d.instanceMatrix.needsUpdate=d.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:Yr,cos:Zr,exp:Jd,min:_s,max:jl,PI:$d}=Math;function Db(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,m=u|0,h=f|0,d=(m+1)%o,v=(h+1)%o;u-=m,f-=h,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*h+m]+u*l[o*h+d])+f*((1-u)*l[o*v+m]+u*l[o*v+d]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=_s(255,e[o]*255),t[4*o+1]=_s(255,jl(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=_s(255,jl(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=_s(255,jl(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new hn(t,512,512);return s.wrapS=s.wrapT=un,s.generateMipmaps=!0,s.magFilter=Xt,s.minFilter=dn,s.needsUpdate=!0,s}function Lb(i){let t=new Mn().copy(new Nt(2,2)),n=new tn(new Float32Array(640*4),4).setUsage(Rt),r=new tn(new Float32Array(640*4),4).setUsage(Rt);t.setAttribute("place",n),t.setAttribute("state",r);let s=new bt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new lt(t,s),position:n,data:r,capacity:640}}function Ub(){let e=new Mn().copy(new Nt(1,1)),t=new tn(new Float32Array(1500*4),4).setUsage(Rt),n=new tn(new Float32Array(1500*4),4).setUsage(Rt);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new bt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:di,vertexShader:`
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
   }`});return{mesh:new lt(e,s),capacity:1500,start:t,velocity:n,clock:r}}function Cm(i){let e=Db(),t=Lb(e),n=Ub(),r=t.mesh,s=n.mesh,o=Em(i),a=new bn(new Nt(1,1).rotateX(-$d/2),new bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let S of l)S.frustumCulled=!1,i.add(S);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=S=>Array.from({length:S},()=>({life:0})),u=c(t.capacity),f=c(16),m=[],h=new st,d=new Dt,v=0,g=0,p=0,_=0,w=0,x=!1,y=0;function M(){o.reset(),v=g=p=_=w=y=0,x=!1;for(let S of[u,f])for(let b of S)b.life=0;for(let S of l)S.visible=!1}M();function E(S,b,C,R=0,A="wreck",I=1,L=6645609){let U=-C,G=A==="wreck",B=G||A==="drum",Q=A==="sand",z=A==="crash",H=G?1:B?.66:z?.51:.21,q=I*93211+S*91+C*357|0,Z=()=>((q=Math.imul(q,1664525)+1013904223|0)>>>0)/4294967296,ie=_s(72,jl(0,R));function J(V,O,oe,he,ve,Pe,de,P,fe,ge=0,Se=0){let ye=u[fe===4?480+w++%160:g++%480];ye.x=V,ye.y=O,ye.z=oe,ye.dx=he,ye.dy=ve,ye.dz=Pe,ye.r=de,ye.life=P,ye.jet=Se,ye.heat=fe,ye.t=v+ge,ye.seed=Z()}if(A==="smoke"){for(let V=0;V<16;V++){let O=V*2.4,oe=V<5?.32:1.53,he=V<8?0:(V-7)*.155;J(S+Zr(O)*oe,b+Z()*1.52,U+Yr(O)*oe,Zr(O)*5.3,.26+Z()*.44,Yr(O)*4,2.25+Z()*.83,4-he,4,he)}return}if(B){let V=Ie(S,C),O=f[_++%f.length];O.x=S,O.y=V+.047,O.z=U,O.t=v,O.life=10,O.size=H*13,O.dx=Ie(S+.5,C)-Ie(S-.5,C),O.dz=Ie(S,C-.5)-Ie(S,C+.5),o.burst(S,b,U,ie,H,L,I);for(let oe=0;oe<17;oe++){let he=oe*2*$d/17,ve=H*(18+Z()*13);J(S,V+.3,U,Zr(he)*ve,Z()*1.69,Yr(he)*ve,1.62+Z()*1.59,1.24+Z()*.74,-1)}for(let oe=0;oe<19;oe++){let he=oe*2.4,ve=oe>6,Pe=H*(ve?.68:.28),de=2.2+Z()*5,P=(ve?6:2)+Z()*4;J(S+Zr(he)*Pe,b+Z()*.37,U+Yr(he)*Pe,Zr(he)*P*H,de,Yr(he)*P*H-ie*.26,H*(1.83+1.36*Z()),3.2+Z()*1.84,(ve?.99:1.51)+Z()*.54-.084*de,Z()*.131)}for(let oe=0;oe<(G?9:5);oe++){let he=oe*2.4,ve=H*(13+Z()*16),Pe=7+Z()*15;for(let de=0;de<9;de++){let P=.5+de*.069,fe=ve*P;J(S,b,U,Zr(he)*fe,Pe*P,Yr(he)*fe-ie*.32,H*(1.12-.085*de+Z()*.19),.81+Z()*.96,.18+Z()*.63,.018+Z()*.016,1)}}for(let oe=0;oe<13;oe++){let he=oe*2.4;J(S+Zr(he)*H,V+.27,U+Yr(he)*H,Zr(he)*3,1.97+Z()*2,Yr(he)*3-1,H*(.87+.77*Z()),2.2,.88+.49*Z(),.125*oe)}J(S,b,U,0,1,-ie*.28,8.9*H,.36,3)}else{for(let V=0;V<(z?4:2);V++)J(S,b,U,(Z()-.5)*6,1+Z()*2,(Z()-.5)*6-ie*.28,H*(1.9+Z()),.38+Z()*.34,Q?-.1:z?.43:.19);Q||J(S,b,U,0,0,-ie*.54,z?1.6:.77,.104,3)}for(let V=0;V<(B?176:z?40:Q?0:10);V++){let O=Z()*2*$d,oe=(B?9:3)+Z()*(B?29:13),he=p++%n.capacity;n.start.setXYZW(he,S,b,U,v);let ve=B&&V%4===0;n.velocity.setXYZW(he,Zr(O)*oe*(ve?.31:1),(Z()-.13)*(ve?10:B?24:10),(Yr(O)*oe-ie*.44)*(ve?.31:1),ve?1.5+Z()*1.4:(B?.37:.14)+Z()*(B?.93:.27)),x=!0,y=jl(y,v+(B?2.91:.42))}}function T(S,b){v+=S,n.clock.value=v;let C=b.position;m.length=0;for(let A of u){let I=v-A.t;if(!A.life||I<0||I>=A.life)continue;let L=(1-Jd(-3.6*I))*.278;A.px=A.x+A.dx*L+I*I*(A.heat===4?.047:.42),A.pz=A.z+A.dz*L,A.py=A.y+A.dy*(A.heat<0||A.jet?L:I*.71+.29*L),A.jet&&(A.py+=.51*I-.24*I*I),A.distance=(C.x-A.px)**2+(C.y-A.py)**2+(C.z-A.pz)**2,m.push(A)}m.sort((A,I)=>I.distance-A.distance);let R=0;for(let A of m){let I=v-A.t,L=I/A.life,U=A.heat===3,G=A.r*(U?.82+L:.21+.66*(1-Jd(-12*I))+.54*L),B=U?(1-L)**2:A.heat===4?.86*(1-L**6):.96*(1-L*L)*(A.heat<0?.79:1),Q=A.heat>=3||A.heat<0?A.heat:A.heat*(1-_s(1,I*(A.jet?1.71:.827)))**1.15;t.position.setXYZW(R,A.px,A.py,A.pz,G),t.data.setXYZW(R++,Q,I,A.seed,B)}r.geometry.instanceCount=R,r.visible=R>0,R&&(t.position.needsUpdate=t.data.needsUpdate=!0),x&&(s.geometry.instanceCount=_s(n.capacity,p),n.velocity.needsUpdate=n.start.needsUpdate=!0,x=!1),s.visible=v<y,R=0,o.update(S);for(let A of f){let I=v-A.t;if(!A.life||I>=A.life)continue;let L=A.size;d.set(L,0,0,A.x,L*A.dx,1,L*A.dz,A.y,0,0,L,A.z,0,0,0,1),a.setMatrixAt(R,d),a.setColorAt(R++,h.setRGB(Jd(-I*3.4),_s(1,A.life-I),0))}a.count=R,a.visible=R>0,R&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:M,burst:E,update:T}}var jn=X,ec=1/120,Ia=2567477,Wi=1053206,Pa=1841945,Nu=12039341,co=5264481,wr=16737552,Kd=16772038,Fb=332580,Pm=[];function ep(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new st(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new _t(a,3)),Pm.push(s)}function An(i,e,t,n,r,s,o){ep(new Rn(1,12,8).scale(r,s,o),i,e,t,n)}function Sr(i,e,t,n,r,s,o,a=0){ep(new _n(r,s,o).rotateZ(a),i,e,t,n)}function Un(i,e,t,n,r,s=1,o=1){ep(new zi(t,n,r,12).scale(s,1,o),i,0,e,0)}function Da(){return Aa(Pm.splice(0))}function Nb(){Un(Ia,.05,.221,.162,.48,1,.755),An(Ia,0,.211,0,.223,.139,.158),An(Wi,0,-.185,0,.192,.146,.139),Un(Pa,-.11,.187,.194,.088,1,.78),Un(co,.276,.186,.219,.083,1,.75),Un(Wi,.343,.116,.154,.105,1,.94),Sr(Pa,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Sr(co,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])An(wr,.202*o,.256,.006,.114,.101,.127),An(Wi,.208*o,.231,.012,.114,.085,.128),Sr(wr,o*.105,.1,-.147,.056,.41,.031,-o*.257),Sr(wr,o*.102,.117,.151,.053,.396,.036,-o*.275),Sr(Nu,o*.106,.067,-.17,.072,.055,.014),Sr(Nu,o*.145,.26,.168,.044,.038,.011),Sr(Wi,o*.169,-.131,0,.065,.12,.158);Sr(Nu,0,-.107,-.145,.083,.075,.025);let i=Da();An(Kd,0,.005,0,.156,.173,.17),An(Wi,0,-.112,0,.131,.056,.148),An(wr,0,-.081,-.046,.156,.07,.167),An(Fb,0,.012,-.066,.164,.088,.147),An(4093333,0,.048,-.109,.138,.018,.101),An(Wi,0,.064,-.056,.171,.028,.163),Sr(Wi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])An(Wi,o*.151,.008,-.035,.025,.044,.041),An(Nu,o*.164,.008,-.035,.018,.025,.023),An(wr,o*.069,.011,.071,.043,.16,.094);let e=Da();Un(Ia,0,.093,.074,.304),Un(wr,.082,.099,.096,.095),Un(Kd,.02,.089,.087,.021),An(Pa,0,-.15,0,.087,.086,.085);let t=Da();Un(Ia,0,.081,.058,.294),Un(co,.038,.086,.076,.149),Un(wr,-.063,.076,.073,.038),Un(Wi,-.105,.069,.071,.05),An(Wi,0,-.196,0,.071,.096,.067),An(wr,0,-.178,.036,.063,.066,.036),An(Wi,0,-.197,-.053,.05,.049,.039);let n=Da();Un(Ia,0,.119,.092,.43,1,1.055),Un(co,.038,.12,.109,.143),Un(wr,-.063,.108,.105,.031),An(Pa,0,-.206,0,.1,.108,.106),An(co,0,-.203,-.067,.096,.107,.065);let r=Da();Un(Ia,0,.093,.065,.42),Un(Pa,-.061,.096,.071,.302),Un(Kd,.081,.101,.099,.029),Un(wr,.042,.099,.098,.035);for(let o of[-.02,-.092])Un(co,o,.092,.088,.023);An(Pa,0,-.215,-.053,.087,.082,.155),Sr(Wi,0,-.265,-.053,.157,.046,.284),An(co,0,-.211,-.152,.082,.054,.069);let s=Da();return[i,e,t,n,r,s,t,n,r,s]}var $r=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],Dm=[];function Ci(i,e,t,n=t){Dm.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)Ci(i,e,new jn(...$r[i]).distanceTo(new jn(...$r[e])));for(let i=0;i<2;i++){Ci(i,4,.312,.325),Ci(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new jn(s,o,a).setLength(l).add(new jn(...$r[r]));Ci(r,$r.length,l),$r.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),Ci(i,t+1,.235,.586),Ci(i+2,t+3,.33,.849),Ci(1-i,t,.398,.751),Ci(i,t+2,.537,.918),Ci(3-i,t+2,.36,.687),Ci(4,t+1,.219,2),Ci(4,t,.218,2)}Ci(7,11,.211,1.19);Ci(8,12,.196,1.91);var Bb=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Bu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],Xn=new jn,La=new jn,Ua=new jn;function Ob(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];Xn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(Xn),r.y-=18.8*ec*ec}for(let n=0;n<6;n++){for(let[r,s,o,a]of Dm){let l=e[r],c=e[s],u=Xn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Be(u,o,a)/u-1)/(Bu[r]+Bu[s]);l.addScaledVector(Xn,f*Bu[r]),c.addScaledVector(Xn,-f*Bu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Ie(o,a),c=l+Bb[r]-s.y;if(c<=0)continue;Ua.set(l-Ie(o+.08,a),.08,l-Ie(o,a-.08)).normalize(),Xn.subVectors(s,t[r]);let u=Math.min(0,Xn.dot(Ua));s.addScaledVector(Ua,Math.min(c,.24)*Ua.y),Xn.addScaledVector(Ua,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(Xn).addScaledVector(Ua,u*.24)}}}var Ql=new jn,Jr=new jn,Ou=new jn,jd=new jn,Qd=new jn,Rm=new Dt;function Im(i){let{p:e,group:t}=i,n=t.children;jd.lerpVectors(e[0],e[1],.5),Qd.lerpVectors(e[2],e[3],.5),Ql.subVectors(e[1],e[0]).normalize(),Jr.subVectors(jd,Qd).normalize(),Ou.crossVectors(Ql,Jr).normalize(),Ql.crossVectors(Jr,Ou).normalize(),n[0].position.lerpVectors(jd,Qd,.542),n[0].quaternion.setFromRotationMatrix(Rm.makeBasis(Ql,Jr,Ou)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Jr.subVectors(e[o],e[a]).normalize(),La.crossVectors(Jr,Ou),La.lengthSq()<.01&&La.crossVectors(Jr,Ql),La.normalize(),Xn.crossVectors(La,Jr),n[s].quaternion.setFromRotationMatrix(Rm.makeBasis(La,Jr,Xn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function Lm(i){let e,t=[];function n(){e??=Nb();let a=new It;a.name="Rally driver";let l=new Mt({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new lt(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:$r.map(()=>new jn),old:$r.map(()=>new jn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,m,h){let d=t.find(_=>!_.group.visible);d||(t.length<10?(d=n(),t.push(d)):d=t.reduce((_,w)=>_.age>w.age?_:w)),d.age=d.acc=0,d.group.visible=!0,d.material.opacity=1,d.material.color.setHex(h??16777215).lerp(new st(16777215),.81);let v=m&1?1:-1,g=new jn((m&4?-1:1)*(5.8+m%11*.127),v*2.9,-v*4.71),p=new jn(v*9.4+Be(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let _=0;_<$r.length;_++){let w=d.p[_].fromArray($r[_]);Xn.crossVectors(g,w).add(p),(_===6||_===10)&&(Xn.y+=3,Xn.x+=(_===6?-1:1)*1.48),(_===8||_===12)&&(Xn.y-=1.33,Xn.z+=_===8?-2:2),w.x+=a+v*.426,w.y+=l+1.65,w.z-=c,d.old[_].copy(w).addScaledVector(Xn,-ec)}Im(d)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Be((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=ec;)Ob(l),l.acc-=ec;Im(l)}}}return{launch:s,update:o,reset:r}}function Um(i){let e=Cm(i),t=Lm(i),n=Tm(i),r=new Xs(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new mn,u=new X;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function m(p,_,w,x,y){let M=y/(1+.05*x);M>r.intensity&&(r.position.set(p,_,-w),r.intensity=M),l=Math.max(l,Math.min(1,M/310)/(1+x*.06))}function h(p,_,w,x){for(s=p,r.intensity*=Math.exp(-x*6),l*=Math.exp(-x*6.5);a<p.spent.length;a++){let y=qn[p.spent[a]],M=Math.hypot(y.x-_.x,y.s-_.s);if(M>112)continue;let E=Ie(y.x,y.s)+.74;e.burst(y.x,E,y.s,0,"drum",y.id+207,14498067),m(y.x,E+1.1,y.s,M,224)}for(let y of p.list){let M=o[y.i]??={round:0,wreck:0,hit:0},E=w[y.i],T=Math.hypot(y.x-_.x,y.s-_.s),S=Sp[p.series||0][y.model].color;if(y.det&&(M.det||0)<y.det&&Math.hypot(y.tx-_.x,y.ts-_.s)<115&&(e.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),m(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-_.x,y.ts-_.s),346)),M.det=y.det,y.exploded>(M.exploded||0)){let b=Math.hypot(y.ex-_.x,y.es-_.s);b<120&&(e.burst(y.ex,y.ey,y.es,0,"wreck",y.i*137+y.exploded,16742935),m(y.ex,y.ey+1.4,y.es,b,330))}if(M.exploded=y.exploded,y.fogT>=0&&y.fogT!==M.fog&&T<110&&p.t-y.fogT<4&&e.burst(y.fx,Ie(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),M.fog=y.fogT,M.round<y.round&&T<100&&Tr(y.model)==="rocket")m(y.rx,y.ry,y.rs,T,39);else if(M.round<y.round&&T<100){let b=y.target>=0?p.list[y.target]:null;if(b){let C=b.x+Math.sin(y.round*14)*.56,R=b.s-1.82;e.burst(C,b.y+1.07+.23*Math.sin(y.round*2),R,b.v,"hit",y.round,S)}else if(y.target===-1){let C=y.x+y.dx,R=y.s+y.beam,A=Ie(C,R);y.y+1.91+y.dy<A+.25&&e.burst(C,A+.08,R,0,"sand",y.round,S)}T<18&&m(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,T,7)}if(M.wreck<y.wreck&&T<160&&(y.reboot||y.out)){let b=113*y.i+244*y.wreck+Math.round(y.s*3);E.update(y,0,p.t);let C=b&1?1:-1;M.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:C,base:E.group.quaternion.clone()},e.burst(y.x,y.y+1,y.s,y.launchV,"wreck",b,S),t.launch(y.x,y.y,y.s,y.launchV,y.launchX,b,S),m(y.x,y.y+1.85,y.s,T,462)}else y.hit>M.hit+.22&&T<80&&!y.out&&!y.reboot&&y.event!==3&&e.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(p.t*16),S);M.hit=y.hit,M.wreck=y.wreck,M.round=y.round,!y.out&&!y.reboot&&(M.toss=null)}}function d(p,_,w){let x=o[p.i].toss;if(!x||x.age>=3.5)return!1;let y=x.age=Math.min(3.5,x.age+w),M=(1-Math.exp(-y*1.78))*.39,E=x.x+M*(x.vx-9*x.sign),T=x.s+M*x.v,S=Ie(E,T),b=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,C=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),R=S+Math.max(0,x.y-S)*(1-Be(y*2,0,1))+b+.92+.27*Math.abs(Math.sin(C));return c.setFromEuler(_.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-x.sign*M*2,x.sign*C,"YXZ")),_.group.quaternion.copy(x.base).multiply(c),u.set(0,.92,0).applyQuaternion(_.group.quaternion),_.group.position.set(E,R,-T).sub(u),_.group.visible=_.shade.visible=!0,_.shade.position.set(E,S+.06,-T),_.shade.material.opacity=.63/(1+b),y>=1.16&&!x.contact&&(x.contact=!0,e.burst(E,S+.42,T,0,"crash",p.i,7957847)),x.cx=E,x.cy=R,x.cs=T,!0}function v(p,_,w){let x=o[p.i]?.toss;if(!x)return!1;let y=x.age,M=Be(y*1.6,0,1),E=x.cx+x.sign*(6.5+M*8.5),T=x.cs-12.8+M*17+Math.min(y,1.9)*2.6;return _.position.set(E,Math.max(Ie(E,T)+1.4,x.cy+3.4),-T),w.set(x.cx+x.sign*Math.min(y*5,3.5),x.cy+.94,-x.cs-1.4),!0}function g(p,_){n.update(s,p,_),e.update(p,_),t.update(p)}return{reset:f,step:h,tumble:d,follow:v,update:g,get shake(){return l}}}function zb(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new wi(e.map(s=>new Ye(...s)),32),n=new bt({uniforms:i,vertexShader:`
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
   }`}),r=new bn(t,n,48);return r.castShadow=!0,r}function kb(i){let e=new Mn().copy(new Nt(1,1)),t=1392;e.setAttribute("source",new tn(new Float32Array(t*4),4)),e.setAttribute("kind",new tn(new Float32Array(t),1));let n=new bt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new lt(e,n);return r.renderOrder=3,r}function Vb(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,m=u+1&c-1,h=f+1&c-1,d=a-u,v=l-f;return d*=d*(3-2*d),v*=v*(3-2*v),(n[f*t+u]*(1-d)+n[f*t+m]*d)*(1-v)+(n[h*t+u]*(1-d)+n[h*t+m]*d)*v}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new hn(r,t,t);return o.wrapS=o.wrapT=un,o.generateMipmaps=!0,o.magFilter=Xt,o.minFilter=dn,o.needsUpdate=!0,o}function Gb(i){let e=new bt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new bn(new Nt(4,4).rotateX(-Math.PI/2),e,48)}function Fm(i){let e={clock:{value:0},noiseMap:{value:Vb()}},t=zb(e),n=kb(e),r=Gb(e);for(let c of[t,n,r])c.frustumCulled=!1,i.add(c);let s=[],o,a=-1/0;function l(c,u,f){if(!(o&&u>0))for(let m=0;m<f;m++){let h=c+(m===2?-.82:m===1?.91:0),d=mt(h)+u*(rn(h)+.5+(m===1?.37:m===2?.72:0)),v=Ie(d,h),g=3.85*Math.sin(d*17.3+h*.8),p=new Dt().makeRotationY(g).setPosition(d,v,-h),_=Ie(d+.5,h)-Ie(d-.5,h),w=Ie(d,h-.5)-Ie(d,h+.5),x=new Dt().set(1,0,0,d,_,1,w,v+.055,0,0,1,-h,0,0,0,1);s.push({x:d,y:v,s:h,seed:g,drum:p,spill:x})}}return(c,u,f)=>{if(o!==!!c.beach){o=!!c.beach,a=-1/0,s.length=0;for(let g of[6,28,43,57.5,102,125,173])l(g,-1,g===6||g===102?3:2);for(let g of[14.25,32,42,80,124,185])l(g,1,g===14.25?3:2);for(let g=298;g<Vn;g+=Math.round(145+55*Math.sin(g*8)))Math.abs(g-Math.round(g/1e3)*1e3)>25&&l(g,g%2?1:-1,g%3===1?3:2);for(let g=1e3;g<=Vn;g+=1e3)for(let p of[-1,1])l(g-4,p,2);s.sort((g,p)=>g.s-p.s)}if(f>0&&(e.clock.value+=f),Math.abs(u.s-a)<8)return;a=u.s;let m=0,h=0,{source:d,kind:v}=n.geometry.attributes;for(let g of s){let{x:p,y:_,s:w,seed:x,drum:y,spill:M}=g;if(!(w<u.s-46)){if(w>u.s+168)break;t.setMatrixAt(m,y),r.setMatrixAt(m,M),m++;for(let E=-12;E<=16;E++)d.setXYZW(h,p,_+.99,-w,x),v.setX(h++,E)}}t.count=r.count=m,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=h,d.needsUpdate=v.needsUpdate=!0}}var{sin:jr,cos:bs,PI:qi,abs:Hb,max:PT,min:Nm}=Math,Xi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},Wb={4:Xi.nitro,5:Xi.repair,6:Xi.shield,7:Xi.fury,11:Xi.bomb,12:Xi.emp,13:Xi.smoke},Qn=1712163,Xb=2301983,qb=3222569,Kr=9407875,fo=4999235,tc=8799273,zu=16759316;function ku(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new Bn(n);return r.colorSpace=Kt,r.anisotropy=4,r}function Yb(){let i=ku((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,qi*2),e.fill())}});return i.wrapS=i.wrapT=un,new Mt({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function Zb(i,e){let t=sn(),{box:n,bar:r,put:s}=t;function o(f,m,h,d){n(Qn,f,m,h,d,.22,.046);for(let v=0;v<5;v++)n(zu,f+d*(v-2)*.188,m,h+.027,d*.091,.236,.013,0,0,-.48)}function a(f,m,h,d,v,g,p=0,_=0){s(new jt(d,v,6,24),g,f,m,h,p,_)}if(i==="tires"){for(let f=0;f<3;f++){let m=f===2?.07:f===0?-.52:.53,h=f===2?.83:.23,d=f===2?.04:-.11,v=f===2?.57:qi*.5;a(m,h,d,.374,.156,Xb,v);for(let g=0;g<20;g++){let p=2*qi*g/20,_=bs(p)*.52,w=jr(p)*.52,x=new mn().setFromEuler(new Nn(v,0,p));s(new _n(.057,.111,.225),qb,m+_,h+w*bs(v),d+w*jr(v),x)}a(m,h-.102*jr(v),d+.102*bs(v),.295,.019,fo,v)}o(0,.29,.473,1.86);for(let f of[-1,1])n(tc,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let m=f===0?-.48:.46,h=f===0?-.17:.09,d=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[m,0,h],[m,d,h],24);for(let v of[.04,d*.31,d*.68,d-.02])a(m,v,h,.42,.023,fo,qi*.5);r(16768925,.422,[m,d*.38,h],[m,d*.61,h],24),r(Qn,.083,[m+.21,d,h],[m+.21,d+.036,h],10),n(Qn,m,.49*d,h+.428,.212,.212,.02,0,0,qi*.25),n(zu,m,.49*d,h+.442,.162,.162,.015,0,0,qi*.25),n(Qn,m,.51*d,h+.455,.042,.11,.012),n(Qn,m,.423*d,h+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?tc:fo,m+.36*jr(v*.21),d*.21+.024*v,h+.415*bs(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(tc,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Qn,0,.19,.04,1.78,.23,1.13),n(fo,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(Qn,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let m=0;m<4;m++){let h=m*.25-.39;r(Kr,.074,[.57*f,1.03,h],[.96*f,.69,h],8),r(fo,.077,[.96*f,.69,h],[.92*f,.41,h],8),r(Qn,.053,[.34*f,.78,h],[.34*f,1.18,h],8),r(tc,.109,[.34*f,1.18,h],[.34*f,1.21,h],8)}for(let m=0;m<6;m++)n(m%2?Kr:Qn,.52*f,.75+m*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,m,h]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,h,[f,m,.51],[f,m,.646],16),a(f,m,.655,h-.021,.018,Kr),r(Kr,h*.32,[f,m,.66],[f,m,.705],8);r(tc,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(fo,0,2,0,.08,4.28,.083),n(Qn,0,.27,0,.18,.61,.18),n(zu,0,.55,0,.19,.102,.19),n(Kr,0,4.17,0,1.23,.045,.075);else{let f=Xi[i],m=i==="smoke"||i==="emp"||i==="bomb";if(n(Qn,0,.54,0,1.48,.94,1.11),m){n(3490643,0,.574,0,1.46,.612,1.192);for(let h of[-1,1]){r(Kr,.027,[.352*h,1.09,0],[.352*h,1.24,0]);for(let d=0;d<3;d++)n(f,.66*h,.429+d*.093,.627,.134,.05,.025,0,0,h*.25);for(let d of[.253,.848])n(f,0,d,.614*h,1.068,.039,.026)}r(Qn,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(fo,0,1.06,0,1.55,.124,1.14);for(let h of[-1,1]){n(Qn,0,.55,.586*h,.94,.538,.042),n(Qn,.767*h,.548,0,.09,.56,.68);for(let d of[-1,1])n(Qn,.65*h,.556,.5*d,.242,1.11,.24),n(Kr,.65*h,.873,.607*d,.146,.21,.054),r(Kr,.039,[h*.637,.238,.6*d],[h*.637,.238,.646*d],6);for(let d=-2;d<=2;d++)n(Kr,.627*h,1.15,d*.17,.165,.068,.112);n(Qn,0,.545+.484*h,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new _t(u,2)),l}function Jb(i){let e="#"+(Xi[i]??zu).toString(16).padStart(6,"0");return ku(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*qi),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*qi),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?qi:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*qi),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function $b(i,e,t,n=!1){let r=new bn(e,t,64);return r.instanceMatrix.setUsage(Rt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function Kb(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new gt;o.setAttribute("position",new _t(t,3)),o.setAttribute("color",new _t(n,3));let a=new ks(o,new us({vertexColors:!0,transparent:!0,depthWrite:!1,blending:di}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let h of c.list){let d=s.get(h.i)||[0,0],v=h.flash||0,g=h.hit||0;if(!c.test&&Hb(h.s-u.s)<70&&(v>d[0]+.15||g>d[1]+.08)){let p=v>d[0]&&Wb[h.event]||16747044;for(let _=0;_<42&&r.length<210;_++){let w=_%2?1:-1,x=Math.random;r.push({x:h.x+w*.92,y:h.y+.47+x()*.8,z:-h.s-.53,dx:w*(1+x()*10)+h.vx,dy:1+x()*9,dz:-h.v*(.32+x()*.81)+x()*6,life:.2+x()*.4,c:new st(_%4?p:16776416)})}}s.set(h.i,[v,g])}let m=0;for(let h=0;h<r.length;h++){let d=r[h];if(d.life-=f,d.dy-=f*20,d.life<=0)continue;r[m]=d;let v=.006+.009*Nm(1,d.life*5);d.x+=d.dx*f,d.y+=d.dy*f,d.z+=d.dz*f;let g=Nm(1,d.life*5);t.set([d.x,d.y,d.z,d.x-d.dx*v,d.y-d.dy*v,d.z-d.dz*v],m*6),n.set([d.c.r*g*3,d.c.g*g*3,d.c.b*g*3,d.c.r*g*.1,d.c.g*g*.1,d.c.b*g*.1],m*6),m++}r.length=m,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function Bm(i){let e={},t={},n=[],r=Yb(),s=new Nt(1,1),o=(p,_,w=!1)=>{let x=$b(i,p,_,w);return n.push(x),x};for(let p of["tires","barrel","wreck","jump",...Object.keys(Xi)])e[p]=o(Zb(p,r),r,!0);for(let p of["jump","danger",...Object.keys(Xi)])t[p]=o(s,new Ft({map:Jb(p),alphaTest:.37,side:St}));let a=ku((p,_)=>{let w=p.createLinearGradient(0,0,_,0);for(let[y,M]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(y,"rgba(255,255,255,"+M+")");p.fillStyle=w,p.fillRect(0,0,_,_),p.globalCompositeOperation="destination-in";let x=p.createLinearGradient(0,0,0,_);x.addColorStop(0,"#fff0"),x.addColorStop(1,"#ffff"),p.fillStyle=x,p.fillRect(0,0,_,_)}),l=ku((p,_)=>{let w=p.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),p.fillStyle=w,p.fillRect(0,0,_,_)});function c(p,_){return o(s,new Ft({map:p,transparent:!0,opacity:_,blending:di,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),m=o(s,new Ft({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),h=new kt,d=new st,v=Kb(i);function g(p,_,w,x,y,M=1,E=1,T=0,S=0,b){h.position.set(_,w,x),h.rotation.set(T,y,S,"YXZ"),h.scale.set(M,E,1),h.updateMatrix(),b!==void 0&&p.setColorAt(p.count,d.setHex(b)),p.setMatrixAt(p.count++,h.matrix)}return(p,_,w)=>{for(let x of n)x.count=0;if(v(p,_,w),!p.test){for(let x=_.cursor||0;x<qn.length;x++){let{x:y,s:M,kind:E}=qn[x],T=M-_.s;if(T>196)break;if(T<0||E==="barrel"&&p.spent.includes(x))continue;let S=Ie(y,M),b=-Math.atan(Zi(M)),C=Xi[E],R=-M,A=bs(b),I=jr(b),L=Math.atan(Ie(y-I*.5,M+A*.5)-Ie(y+I*.5,M-A*.5)),U=Math.atan(Ie(y+A*.5,M+I*.5)-Ie(y-A*.5,M-I*.5));g(e[E],y,S,R,b,1,1,L,U),g(m,y,S+.048,R,b,3.65,2.72,-qi*.5+L,U);let G=Math.atan2(_.x-y,T+9),B=Be((T-30)/95,0,1),Q=Be(T/9,.035,1);if(C){let z=1+.09*jr(p.t*6.3+x),H=2.61+B*1.16,q=(1.44+B*1.5)*Q;g(f,y,S+1.05+3.6*Q,R,G,1.62*z*Q,7.2*Q,0,0,C),g(u,y,S+H,R,G,q*2.9*z,q*2.9*z,0,0,C),g(t[E],y+.15*jr(G),S+H,R+.15*bs(G),G,q,q),g(u,y,S+.075,R,b,4.5,4,-qi*.5+L,U,C),g(t[E],y+.654*jr(b),S+.547,R+.654*bs(b),b,.522,.522)}else{let z=(.92+1.32*B)*Q;g(t.danger,y,S+1.98+B*.78,R,G,z,z)}}if(!p.beach)for(let[x,,y]of Ui){let M=x-y*.57;if(!(M<_.s-12||M>_.s+212))for(let E of[-1,1]){let T=mt(M)+E*(rn(M)+.38),S=Ie(T,M),b=-Math.atan(Zi(M-27))-.18*E;g(e.jump,T,S,-M,b),g(t.jump,T+.068*jr(b),S+2.82,-M+.068*bs(b),b,1.32,2.64)}}}for(let x of n)x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0))}}function jb(){let e=new Uint8Array(16384),t=2389,n=Float32Array.from(e,()=>(t=t*16807%2147483647)/2147483647),r=(a,l,c)=>n[(l&c)*128+(a&c)],s=(a,l,c)=>a+(l-a)*c*c*(3-2*c);for(let a=0;a<e.length;a++){let l=0;for(let c=0;c<5;c++){let u=16>>c,f=a%128/u,m=(a>>7)/u,h=f|0,d=m|0,v=128/u-1;l+=s(s(r(h,d,v),r(h+1,d,v),f-h),s(r(h,d+1,v),r(h+1,d+1,v),f-h),m-d)*(.51/2**c)}e[a]=255*l}let o=new hn(e,128,128,xr);return o.wrapS=o.wrapT=un,o.magFilter=o.minFilter=Xt,o.needsUpdate=!0,o}var Qb;function Om(){let i=Ar().points,e=24,t=3*e,n=new Mn().copy(new Nt(1,1)),r=new tn(new Float32Array(3*t),3),s=new tn(new Float32Array(4*t),4);n.setAttribute("centerPoint",r),n.setAttribute("info",s);let o=new bt({uniforms:{mist:{value:Qb??=jb()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new lt(n,o);a.frustumCulled=!1,a.renderOrder=5,a.name="Damage vent trails";let l=[0,0,0],c=null;function u(f,m,h){let d=c===null?1:Math.max(0,f.clock-c);c=f.clock,o.uniforms.hood.value=Number(h);let v=0;for(let g=0;g<3;g++){let[p,_,w]=i[g],x=g-1,y=Math.min(1,Math.max(0,(f.damage[g]-5)/19));l[g]+=(y-l[g])*(1-Math.exp(-d*8));let M=l[g];if(!(M<.015))for(let E=0;E<e;E++){let T=(f.clock*1.38+8+E/e+g*.34)%1,S=E*4.43+g*2.4,b=Math.sin(15*T+S)*.045+Math.cos(T*6+S)*.18*T,C=T*(.55+Math.min(5.8,m.v*.114))*(.33+.67*Math.min(1,T*2.5)),R=x*(.48*C+.29*T)-m.steer*T*.6+b,A=T*(1.21+M*1.72+.28*Math.sin(S))+.065*Math.sin(S+T*9)*T;r.setXYZ(v,p+R,_+.057+A,w+.018+C),s.setXYZW(v,.14+.11*M+T*(.6+1.2*M),T,S,(.15+.56*M)*Math.sqrt(M)),v++}}a.visible=!!v&&!m.out,n.instanceCount=v,r.needsUpdate=s.needsUpdate=!0}return{attach(f,m,h){i=Ar(m,h).points,c=null,l.fill(0),f.children[0].add(a)},detach(){a.removeFromParent()},update:u}}var e4=new Gi(1,1,1,1,.16),t4=new Mt({roughness:.46,metalness:.32}),n4=15266556,tp=1203656,zm=9609137,Fa=1055014,i4=new X(0,1,0),km=[-1,1];function Vm(){let i=new It,e=new bn(e4,t4,38);i.name="42 \xB7 Rival",e.frustumCulled=!1,e.castShadow=!0,i.add(e);let t=new X,n=new X,r=new kt,s=new st,o=0;function a(f){r.updateMatrix(),e.setMatrixAt(o,r.matrix),e.setColorAt(o++,s.setHex(f))}function l(f,m,h,d,v,g,p){r.position.set(m,h,d),r.scale.set(v,g,p),r.quaternion.identity(),a(f)}function c(f,m,h,d,v,g,p,_){t.set(m,h,d),n.set(v,g,p),r.position.lerpVectors(t,n,.5),r.scale.set(_,t.distanceTo(n),_),r.quaternion.setFromUnitVectors(i4,n.sub(t).normalize()),a(f)}function u(f,m,h,d){o=0;let v=.013*Math.sin(f*23)*d,g=.204+v-.028*m;l(tp,0,g,0,.29,.135,.234),l(Fa,0,g,.098,.202,.117,.111),l(n4,0,g+.11,-.019,.296,.127,.166),l(Fa,0,g+.11,-.105,.26,.088,.022),l(zm,0,g+.11,.066,.18,.042,.014),c(Fa,-.11,g+.09,.035,-.168,g+.25,.095,.012),l(f%1.2<.46?16729105:6366484,-.168,g+.25,.095,.036,.036,.036);for(let w of km){l(7666943,w*.061,g+.117,-.12,.063,.035,.014);for(let x of km){let y=Math.sin(18*f)*w*x*d,M=w*.25,E=x*.183+.051*y,T=.025+.05*Math.max(0,y);c(Fa,w*.093,g,x*.057,M,g+.013,E,.051),l(tp,M,g,E,.08,.064,.075),c(zm,M,g,E,M*1.22,T,E,.042),l(Fa,M*1.22,T,E,.083,.062,.09)}}let p=-.196-.16*m,_=.396-.354*m;c(tp,.136,g,0,.19,.174,-.105,.066),c(14129493,.19,.174,-.105,.04,_,p,.032),l(Fa,.04,_,p,.137,.097,.099),e.count=o,e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0}return{group:i,update:u}}var Vu=X,{sin:kn,cos:Ms,PI:uo}=Math,Gm=new Vu(0,1,0),lr=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function Na(i,e){let t=Math.abs(i),n=1.132+.049*(e+1.32)-.022*lr((t-.25)/.31),r=lr((.355-t)/.055)*lr((e+1.2)/.062)*lr((-.51-e)/.08);return n+(1.216-n)*r+.71*Math.max(0,e+.43)*lr((.78-t)/.24)}function Gu(){let i=new It;i.name="42";function e(P,fe=.55,ge=.34){return new Mt({color:P,metalness:fe,roughness:ge})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new Ft({color:5303551}),f=new Ft({color:16121855}),m=new Ft({color:16731672}),h=new Map;function d(P,fe=0,ge=0,Se=0){let ye=new It;return ye.position.set(fe,ge,Se),P.add(ye),ye}function v(P,fe,ge,Se,ye,Fe){let De=new lt(fe,ge);return De.position.set(Se,ye,Fe),P.add(De),De.castShadow=!ge.isMeshBasicMaterial,De.receiveShadow=!0,De}function g(P,fe){return h.has(P)||h.set(P,fe()),h.get(P)}function p(P,fe,ge,Se,ye,Fe,De,ce,We=0){let nt=We?g([Fe,De,ce,We].join(),()=>new Gi(Fe,De,ce,2,We)):g("cube",()=>new _n),k=v(P,nt,fe,ge,Se,ye);return We||k.scale.set(Fe,De,ce),k}function _(P,fe,ge,Se,ye,Fe,De,ce="y",We=16){let nt=v(P,g("tube"+We,()=>new zi(1,1,1,We)),fe,ge,Se,ye);return nt.scale.set(Fe,De,Fe),ce==="x"&&(nt.rotation.z=uo/2),ce==="z"&&(nt.rotation.x=uo/2),nt}function w(P,fe,ge,Se,ye,Fe){let De=v(P,g("sphere",()=>new Rn(1,18,12)),fe,ge,Se,ye);return De.scale.setScalar(Fe),De}function x(P,fe,ge){P.position.copy(fe),P.scale.y=P.position.distanceTo(ge),P.quaternion.setFromUnitVectors(Gm,y.subVectors(ge,fe).normalize())}let y=new Vu;function M(P,fe,ge=t){let Se=d(P);return _(Se,s,0,.5,0,fe*.65,1),_(Se,r,0,.42,0,fe,.67),_(Se,ge,0,.36,0,fe*1.08,.42),_(Se,l,0,.68,0,fe*1.09,.065),Se}let E=d(i),T=d(E),S=d(T,0,.148,-.028);_(T,r,0,-.101,0,.077,.081),_(T,s,0,-.114,0,.083,.015),p(T,o,0,0,0,.202,.185,.161,.042),p(T,t,0,.009,-.027,.211,.153,.148,.035),p(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let P=0;P<4;P++)p(T,P===3?n:u,-.029+.019*P,-.061,-.109,.011,.015,.003);p(T,r,0,.015,.081,.16,.14,.056,.012);for(let P=-2;P<=2;P++)p(T,s,0,.019+P*.018,.109,.113,.007,.013);for(let P of[-1,1])_(T,l,P*.076,.01,.084,.019,.143),_(T,o,P*.076,.054,.084,.022,.019),_(T,s,P*.112,.025,0,.039,.048,"x"),_(T,r,P*.14,.025,0,.035,.012,"x");_(T,r,0,.102,-.025,.058,.071),_(T,l,0,.105,-.025,.062,.016),p(S,r,0,.035,0,.291,.145,.143,.036),p(S,t,0,.059,.013,.31,.141,.142,.038),p(S,n,0,.108,-.041,.311,.026,.114,.012),p(S,r,0,.074,.083,.195,.052,.012,.005);for(let P=-3;P<=3;P++)p(S,P===-3?m:P===3?u:o,P*.023,.073,.09,.012,.026,.004);let b=[];for(let P of[-1,1]){let fe=d(S,P*.073,.032,-.066);_(fe,r,0,0,0,.072,.065,"z",32),_(fe,s,0,0,-.028,.065,.018,"z",32),_(fe,o,0,0,-.039,.059,.009,"z",32),_(fe,c,0,0,-.044,.053,.009,"z",32);let ge=d(fe,0,0,-.049);b.push(ge),_(ge,u,0,0,0,.034,.006,"z",32),_(ge,r,0,0,-.004,.026,.005,"z",32),_(ge,c,0,0,-.007,.018,.005,"z"),w(ge,f,-.011,.014,-.011,.008),w(ge,f,.007,-.004,-.011,.003),p(fe,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=P*.089,_(S,o,P*.155,.038,.009,.042,.025,"x"),_(S,s,P*.17,.038,.009,.028,.013,"x"),_(S,r,P*.18,.038,.009,.012,.013,"x",6)}let C=d(T,-.095,.069,.108);_(C,s,0,.034,0,.018,.042);for(let P=0;P<6;P++)_(C,r,0,.061+P*.009,0,.013,.006);_(C,s,0,.202,0,.004,.222),_(C,r,0,.313,0,.012,.031);let R=new Ft({color:16729606}),A=w(C,R,0,.34,0,.019),I=w(C,new Ft({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),L=["101101111001001","111001111100111"];function U(P,fe,ge,Se,ye){for(let Fe=0;Fe<2;Fe++)for(let De=0;De<15;De++)L[Fe][De]==="1"&&p(P,f,fe-(Fe*4+De%3-3)*ye,ge+(2-Math.floor(De/3))*ye,Se,ye*1.02,ye*1.02,.002)}p(T,n,0,.021,-.102,.113,.091,.012,.004),U(T,0,.021,-.11,.012),p(S,n,0,.114,-.1,.081,.049,.009,.004),U(S,0,.114,-.106,.008);let G=[];for(let P of[-1,1])for(let fe of[-1,1]){let ge=d(E);ge.name="Grip "+P+" "+fe,ge.rotation.y=-P*(fe<0?.54:2.43),p(ge,a,0,.011,0,.083,.022,.103,.008),p(ge,t,0,.027,0,.08,.028,.091,.009);for(let ye of[-1,1])p(ge,s,.023*ye,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(ge,r,0,.049,0,.023);let Se=d(E);_(Se,o,0,0,0,.033,.054,"x"),_(Se,s,P*.028,0,0,.022,.013,"x"),_(Se,r,P*.037,0,0,.011,.006,"x",6),G.push({s:P,front:fe,foot:ge,knee:Se,upper:M(E,.019,o),lower:M(E,.021)})}let B=.85;E.scale.setScalar(B);let Q=d(i),z=e(1645342,.025,.76),H=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];v(Q,new wi(H.map(([P,fe])=>new Ye(P,fe)),48),z,0,0,0);let q=e(16777215,.02,.53),Z=256,ie=512,J=new Uint8Array(Z*ie*4);for(let P=0;P<ie;P++)for(let fe=0;fe<Z;fe++){let ge=fe/Z*uo*2,Se=(P*Z+fe)*4,ye=ge*17+.74*kn(P*.021+2*ge)+.12*Ms(P*.013+6*ge),Fe=9*kn(ye)+5*kn(ye*3+.38)+2*kn(ye*6)+4*Ms(ge*32+P*.014)+5*Ms(ge*87+P*.07);J.set([196+Fe,135+Fe,72+Fe,255],Se)}q.map=new hn(J,Z,ie),q.map.colorSpace=Kt,q.map.magFilter=Xt,q.map.minFilter=Yh,q.map.generateMipmaps=!0,q.map.needsUpdate=!0;let V=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];v(Q,new wi(V.map(([P,fe])=>new Ye(P,fe)),32),q,0,0,0).rotation.x=uo/2;let O=[];for(let P of[-1,1]){let fe=d(i),ge=d(i);_(ge,o,0,0,0,.032,.054,"x"),_(ge,l,P*.03,0,0,.024,.012,"x"),p(fe,r,0,0,0,.069,.054,.061,.014);for(let Se=-1;Se<=1;Se++)p(fe,s,-P*.014,.011,Se*.023,.056,.031,.019,.005),p(fe,o,-P*.041,-.004,Se*.023,.018,.027,.019,.005);p(fe,t,P*.029,0,0,.025,.05,.06,.009),p(fe,n,0,.034,0,.069,.02,.073,.009);for(let Se=-1;Se<=1;Se++)p(fe,t,-P*.024,.03,Se*.023,.033,.014,.019,.004),_(fe,r,P*.031,.016,.021*Se,.006,.016,"x",8);p(fe,u,P*.018,.045,0,.006,.003,.05),_(ge,n,P*.025,0,0,.034,.013,"x"),_(ge,s,P*.036,0,0,.017,.008,"x",8),O.push({hand:fe,elbow:ge,s:P,upper:M(i,.022,o),fore:M(i,.024)})}let oe=[];for(let P=0;P<18;P++){let fe=p(i,P%3?n:f,0,0,0,.003,.025,.003);fe.material=P%3?m:f,fe.castShadow=!1,oe.push(fe)}let he=new Xs(16752949,0,.73,2);he.position.set(.037,.075,-.36),i.add(he);let ve=new Vu,Pe=new Vu;function de(P,fe,ge,Se,ye=0,Fe){let{progress:De=1,dx:ce=0,dz:We=0}=Fe||{},nt=Math.hypot(ce,We),k=Math.max(2,Math.round(nt/.176)),D=De*k,ne=Se*lr(De*8)*lr((1-De)*8),W=ge?kn(P*15)*Se:kn(D*2*uo)*ne,j=nt?ne*ce/nt:0;E.visible=!ge,ge?(T.position.set(.014*W,.342-.044*fe+.012*Se*Ms(P*30)+.003*kn(P*4),-.05*fe),T.rotation.set(-.13*fe-.08*Se,.12*W,.058*W)):(T.position.set(.019*W+.022*j,.215-.034*fe-.018*ne+.006*ne*Ms(D*4*uo)+.003*kn(P*4),-.035*fe-.015*ne),T.rotation.set(-.36-.1*fe-.1*ne,.09*W-.24*j,.078*W-.055*j),S.position.set(0,.123,-.067),S.rotation.set(.25-.14*fe+.038*kn(P*5),.12*kn(P*3.4)-.26*j,-.06*W+.04*kn(P*3)));let $=P%1.4,Ae=$<.14||$>.24&&$<.35||ye>0;R.color.setHex(Ae?16736272:7673607),I.visible=Ae,A.scale.setScalar(Ae?.021:.017),ye&&(T.position.y+=.016*ye,T.rotation.z+=.115*kn(P*13)*ye,S.rotation.y+=.27*Ms(P*13)*ye),C.rotation.set(.86+.31*ne+.12*kn(P*17),0,.15*kn(P*12));for(let Ee of b)Ee.position.x=.009*kn(P*3.4),Ee.position.y=-.005-.006*fe,Ee.scale.y=1-.92*Math.pow(Math.max(0,Ms(P*2.6)),170);for(let{s:Ee,front:K,foot:re,knee:xe,upper:qe,lower:Xe}of G){let Ne=(Ee*K>0?.5:0)+(K>0?.055:0),Qe=Math.floor(D-Ne),ee=(D-Ne-Qe)/.415,ke=Qe<=0?0:Qe>=k?1:lr((Qe+Ne-.29)/k),Ge=Qe<0?0:Qe>=k-1?1:lr((Qe+Ne+.71)/k),et=(ke+(Ge-ke)*lr(ee)-lr(De))*i.scale.x,ze=Qe>=0&&Qe<k&&ee<1?.081*kn(uo*ee)**2:0,Le=.264*Ee+et*ce,ot=.169*K+et*We,vt=i.position,$t=Na(vt.x+Le,vt.z+ot)-vt.y;re.position.set(Le/B,$t/B+ze,ot/B),re.rotation.x=K*(.052+ze*3),ve.set(.072*Ee,-.076,.05*K).applyQuaternion(T.quaternion).add(T.position),xe.position.lerpVectors(ve,re.position,.53),xe.position.x+=.132*Ee,xe.position.z+=.085*K,xe.position.y+=.175+.42*ze-.022*fe-.014*ne,x(qe,ve,xe.position),Pe.copy(re.position),Pe.y+=.049,x(Xe,xe.position,Pe)}if(ge)Q.position.set(.038+.087*(1-fe),.109+.286*(1-fe)+.008*W+.17*ye,-.364+.089*(1-fe)),Q.rotation.set(.96-1.04*fe+.59*ye,.41,0,"YXZ");else{let Ee=1-fe;Q.position.set(.038+.135*Ee,.109+(.201-.073*ne)*Ee+.008*W+.117*ye,-.364+.048*Ee),Q.rotation.set((.77-.28*ne)*Ee-.08+.54*ye,.41,0,"YXZ")}for(let{s:Ee,elbow:K,hand:re,upper:xe,fore:qe}of O){if(ve.set(Ee*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),ge||ve.multiplyScalar(B),Ee===1)re.position.set(.013,0,.215).applyQuaternion(Q.quaternion).add(Q.position),re.quaternion.copy(Q.quaternion),ge?K.position.set(.231,.239-.091*fe,-.039+.024*W):K.position.set(.215,.18-.039*fe-.045*ne,-.051+.02*W);else if(ge)re.position.set(-.148,.058+.054*(1-fe)+.023*W,-.241+.048*W),re.rotation.set(-.24+.09*W,.4,.76),K.position.set(-.235,.216-.057*fe,-.071+.025*W);else{let Ne=-.226+.076*ne,Qe=i.position;re.position.set(-.12,.036+Na(Qe.x+-.12,Qe.z+Ne)-Qe.y+.072*ne,Ne),re.rotation.set(-.08,.28,.15+.27*ne),K.position.set(-.192,.149-.044*fe,-.067+.018*W)}x(xe,ve,K.position),x(qe,K.position,re.position)}let _e=Math.max(0,fe*10-9);he.intensity=.19*_e;for(let Ee=0;Ee<oe.length;Ee++){let K=oe[Ee],re=(P*7+.378*Ee)%1,xe=Ee*2.4;K.visible=_e>.005,K.visible&&(y.set(Ms(xe),.5+kn(Ee*21)*.4,kn(xe)),K.position.copy(y).multiplyScalar(re*.19).add(ve.set(.038,.018-.049*re*re,-.365)),K.quaternion.setFromUnitVectors(Gm,y.normalize()),K.scale.set(.003,.028,.003).multiplyScalar(_e*(1-re)))}}return de(0,0,!1,0),{group:i,update:de}}var{sin:np,cos:Hm,PI:Wm}=Math,Wu=12764614,r4=7767960,Hu=1053978,ip=2632238,s4=1394846,Xm=i=>i>=24?4:i>=16?3:i>=8?2:i>0?1:0;function o4(){let i=new Mt({vertexColors:!0,metalness:.56,roughness:.33}),e=sn(),t=sn();e.box(ip,0,-.037,0,.294,.073,.216),e.box(Hu,0,-.084,0,.239,.052,.174),e.box(Hu,0,.003,0,.314,.015,.235);for(let o of[-1,1]){e.box(r4,o*.15,.014,0,.016,.014,.233),e.box(ip,0,.014,o*.111,.292,.014,.016),e.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let a=-1;a<=1;a++)e.box(Wu,o*.087,.018,a*.07,.025,.014,.01),e.box(3618102,o*.12,.014,a*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)e.box(5985360,0,.014,o*.021,.134,.01,.009);e.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),e.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let n=e.finish(i);t.put(new Gi(.304,.016,.225,1,.007),10794178,0,.031,0),t.box(Hu,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)t.box(4016470,0,.046,o*.032,.174,.006,.027,.33),t.box(Wu,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){t.box(s4,o*.114,.04,0,.031,.003,.208);for(let a of[-.084,.084]){let l=o*.127;t.bar(ip,.014,[l,.04,a],[l,.043,a],12),t.bar(Wu,.009,[l,.043,a],[l,.05,a],6),t.bar(Hu,.004,[l,.05,a],[l,.0505,a],6)}for(let a=-1;a<=1;a++)t.box(16687665,o*.114,.043,.018*a,.028,.002,.008,0,-.36*o)}let r=t.finish(i);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let a=r.clone();a.geometry=r.geometry.clone();let{position:l,color:c}=a.geometry.attributes;for(let u=0;u<l.count;u++){let f=l.getX(u),m=l.getZ(u),h=Be((f-m*.63-.015)/.19,0,1),d=Be((-.04-f-m*.37)/.12,0,1),v=1-o*(.22+.47*h+.2*d);l.setXYZ(u,f-o*.045*h,l.getY(u)+o*(.132*h-.016*d),m+.014*o*h),c.setXYZ(u,c.getX(u)*v,c.getY(u)*v*v,c.getZ(u)*v*v)}a.geometry.computeVertexNormals(),s.push(a)}return{skins:s,coreMesh:n}}var a4;function qm(i){let{skins:e,coreMesh:t}=a4??=o4(),n=[],r=new mn,s=new mn,o=new X,a=new X,l=new _n(.116,.006,.011),c=new Gs(.193,.199,40).rotateX(-Wm/2),u=new _n(.026,.011,.187),f=new _n(.056,.023,.103),m=new Mt({color:Wu,metalness:.65,roughness:.31});for(let p=0;p<3;p++)for(let _ of[!1,!0]){let w=p-1,x=new It,y=e[0].clone();x.name=(_?"Tail guard ":"Hood armor ")+p;let M=new Ft({color:5701083}),E=new lt(l,M);E.position.set(0,.025,.111);let T=_?null:new lt(c,M);T&&(T.position.y=.088,x.add(T)),x.add(t.clone(),y,E);let S=[-1,1].map(C=>{let R=new lt(u,m);return R.position.set(.11*C,.032,0),R.rotation.y=.22*C,x.add(R),R});i.add(x);let b=[];for(let C=0;C<4;C++){let R=C?new lt(f,m):e[3].clone();R.visible=!1,R.scale.copy(x.scale),i.add(R),b.push({mesh:R,velocity:new X,origin:new X,born:-10})}n.push({i:p,rear:_,anchor:x,lid:y,led:E,halo:T,clamps:S,signal:M,debris:b,side:w||(_?1:-1),prior:null,change:-10,repair:!1})}function h(p,_,w,x){let{anchor:y,side:M,rear:E,debris:T}=p;for(let S=x?0:1;S<T.length;S++){let b=T[S];b.born=w,b.origin.copy(y.position).applyQuaternion(r).add(o),b.velocity.set(M*(E?1.74:3.14)*(1+.53*S),E?5.2+S*.84:8.5+S*.76,(E?5:3)+S*.7),b.velocity.applyQuaternion(r),b.velocity.x+=_.vx+np(_.yaw)*_.v*.69,b.velocity.y+=_.vy,b.velocity.z-=Hm(_.yaw)*_.v*.69}}function d(p,_){let w=p.clock;o.set(_.x,_.y,-_.s),r.setFromEuler(v.set(_.pitch,-_.yaw,_.roll,"YXZ")),s.copy(r).invert();for(let x of n){let{i:y,side:M,rear:E,anchor:T,lid:S,led:b,halo:C,signal:R,prior:A}=x,I=p.damage[y],L=Xm(I);A!==null&&I!==A&&(x.change=w,x.repair=I<A,I>A&&Xm(A)<L&&L>=2&&h(x,_,w,L===4)),x.prior=I;let U=w-x.change,G=Be(1-U/.21,0,1),B=L===3;if(S.visible=L!==4,S.visible){S.geometry=e[L].geometry;let H=B?(.064+.044*Math.min(1,_.v/40))*np(w*32+y):0;S.rotation.z=M*(H+L*.014+G*.081*Hm(U*52)),S.rotation.x=B?-.101+H:0,S.position.y=(B?.025:L*.003)+G*.018,S.scale.x=M}let Q=Be(1-(I-24)/(y===1?12:8),0,1);for(let H of x.clamps)H.visible=L===4&&Q>0,H.visible&&(H.scale.z=Q,H.position.z=.093*(1-Q),H.position.y=.032+G*.016);let z=p.active&&p.panel===y;C&&(C.visible=z,C.scale.setScalar(1+G*.075)),b.position.y=L===4?.025:.054,R.color.setHex(G>.4?x.repair?9109423:16775340:z?16755481:L>1?16728085:L?16757832:5629183),L>1&&!z&&R.color.multiplyScalar(.66+.34*np(14*w));for(let H=0;H<x.debris.length;H++){let{mesh:q,origin:Z,velocity:ie,born:J}=x.debris[H],V=w-J;if(q.visible=V>=0&&V<1.72,!!q.visible){if(a.copy(Z).addScaledVector(ie,V),a.y-=7.2*V*V,a.y<Ie(a.x,-a.z)){q.visible=!1;continue}q.position.copy(a).sub(o).applyQuaternion(s),q.rotation.set(T.rotation.x+V*(10+3*H),M*V*5,V*M*(8+H))}}}}let v=new Nn;function g(p=3,_=2){let{points:w,size:x,angle:y,tail:M}=Ar(p,_),[E,T,S,b,C,R,A]=M;for(let{i:I,rear:L,anchor:U,debris:G}of n){let B=I-1;L?(U.position.set(B*E,B?T:b,B?S:C),U.rotation.set(Wm/2,B*.085,0,"YXZ"),U.scale.set(B?R:R*1.116,1.3,B?A:A*1.19)):(U.position.set(...w[I]),U.rotation.x=(B?-.088:-.173)-y,U.scale.setScalar(x));for(let Q of G)Q.mesh.scale.copy(U.scale)}for(let I of n){I.prior=null,I.change=-10;for(let L of I.debris)L.mesh.visible=!1,L.born=-10}}return{reset:g,update:d}}function l4(i,e=3,t=2){let n=i.children[0],r=n.getObjectByName("Hood cradle");if(!r)return;let s=n.getObjectByName(t===2?"Siege launcher":"Heavy receiver");if(!s)return;let o=s.parent,a=Ar(e,t).roof;return r.userData.pivotY??=o.position.y,r.position.set(0,a-r.userData.pivotY,.62),o.position.set(0,a,.62),s}function Ym(i=Gu){let e=new It,t=i(),n=qm(e),r=new It;e.name="Repair deck",r.add(t.group),e.add(r);let s=[[-.13,-.34],...Yn.map(([h,d])=>[h-.038,d+.36])],o,a,l,c;function u(h,d=3,v=2){o=l4(h,d,v),a=Ar(d,v),l=d===3&&v===2,c=d===0,s[0][1]=l?-.34:d===3&&(v===0||v===3)?-.56:-.79,r.position.set(...a.offset),r.rotation.x=-a.angle,r.scale.setScalar(a.size),n.reset(d,v),h.children[0].add(e),e.visible=!1}function f(h,d,v=!0){if(o&&(o.visible=!0),e.visible=v&&!d.out&&!d.reboot,!e.visible||(t.group.visible=h.active&&!d.done,n.update(h,d),!t.group.visible))return;let{panel:g,elapsed:p,travel:_,hit:w,from:x}=h,[y,M]=s[x+1],[E,T]=s[g+1],S=E-y,b=T-M,C=_*_*(3-2*_),R=y+S*C,A=M+b*C;t.group.position.set(R,Na(R,A),A),t.update(p,w,!1,_<1?1:0,0,{progress:_,dx:S,dz:b})}function m(h,d,v,g){o&&(o.visible=!1);let p=Be((1.32-v)/.9,0,1),_=1-Be(g/.72,0,1),w=t.group.position.x*(.06+.94*p)+.1*(1-p);h.position.set(w,1.78+.04*_,-.25-(l?.18:.045)*_),r.localToWorld(h.position);let x=a.angle+(c?.074:0);d.set(w,1.78+.04*_-2.74+.64*_+a.angle*3.4,-10.25-(l?.18:.045)*_),r.localToWorld(d),c&&(e.worldToLocal(h.position),h.position.z=-.68,e.localToWorld(h.position)),h.fov=69+20*p+5*_+x*24}return{attach:u,detach(){o&&(o.visible=!0),o=null,e.removeFromParent()},update:f,view:m}}var{min:nc,max:c4,abs:rp,sin:Xu,cos:f4,hypot:u4,random:gi}=Math;function h4(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),m=l-u,h=c-f;m=m*m*(3-2*m),h=h*h*(3-2*h);let d=u&255,v=u+1&255,g=(f&255)*256,p=(f+1&255)*256;return(s[g+d]*(1-m)+s[g+v]*m)*(1-h)+(s[p+d]*(1-m)+s[p+v]*m)*h}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,m=0,h=.77,d=2*u+o(u*3,f*3)*.62,v=2*f+o(f*3,u*3)*.62;for(let _=0;_<6;_++){m+=h*(o(d+23,v+16)-.5),h*=.57;let w=d;d=d*1.61-v*1.23,v=w*1.23+v*1.61}let g=u*u+f*f,p=c4(0,1-g);t[l*256+c]=Be((p+m*.92-.19)*p*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Be(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Be(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new hn(e,256,256);return a.magFilter=Xt,a.minFilter=dn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Zm(i,e,t){let n=t?9e3:1900,r=t?new gt:new Mn,s=t?_t:tn,o=new s(new Float32Array(n*4),4).setUsage(Rt),a=new s(new Float32Array(n*4),4).setUsage(Rt),l=new s(new Float32Array(n*4),4).setUsage(Rt);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new _t(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new ft([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new bt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new Nr(r,c):new lt(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,m=0;return{add(h,d,v,g,p,_,w,x,y,M,E){let T=f++%n;o.setXYZW(T,h,d,-v,e.clock.value-E),a.setXYZW(T,g,p,_,w),l.setXYZW(T,t?gi()**.68:gi(),x,y,M),m++},update(){if(!m)return;let h=nc(n,f);t?r.setDrawRange(0,h):r.instanceCount=h;for(let d of[o,a,l])d.needsUpdate=!0;m=0},clear(){f=m=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function d4(i,e){let n=new gt,r=new Uint16Array(2200*6),s=new _t(new Float32Array(2200*12),3).setUsage(Rt),o=new _t(new Float32Array(2200*16),4).setUsage(Rt);for(let m=0;m<2200;m++){let h=m*4;r.set([h,h+1,h+2,h+2,h+1,h+3],m*6)}n.setIndex(new _t(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new bt({transparent:!0,uniforms:e,depthWrite:!1,side:St,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new lt(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(m,h,d,v){let g=h.x+d*.302*h.cy,p=h.s-d*.302*h.sy;s.setXYZ(m,g,Ie(g,p)+.023,-p),o.setXYZW(m,d,h.travel,e.clock.value,v)}return{add(m,h,d){let v=c++%2200*4;f(v,m,-1,d),f(v+1,m,1,d),f(v+2,h,-1,d),f(v+3,h,1,d),u=!0},update(){u&&(n.setDrawRange(0,nc(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function Jm(i){let e={cloud:{value:h4()},clock:{value:0},px:{value:720},pace:{value:new X},sun:{value:new X(42,29,-33).normalize()}},t=Zm(i,e,!1),n=Zm(i,e,!0),r=d4(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,m,h,d,v=f.i===0){if(m<=0)return;let g=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let p=Xu(f.yaw),_=f4(f.yaw),w=f.model===1||f.model===3?1.37:1.327;v&&e.pace.value.set(f.vx,f.vy,-f.v*_);let x=Be((rp(f.x-mt(f.s))-rn(f.s)+2)/4,0,1),y=Be((f.vx-f.v*p)/6,-1,1),M=Be(rp(y)+rp(f.steer)*.42,0,1.35),T=Be(f.v/46,0,1.19)*(.86+x*.64+f.boost*.33+M*.44)*(1-Fi(f.s)*.66);for(let S=0;S<4;S++){let b=d?.[S],C=f.i*4+S,R=b?.d??(S<2?-1:1),A=b?.z??(S%2?w:-w),I=A>0,L=b?.contact,U=L?.x??f.x+R*.93*_-A*p,G=L?.s??f.s-A*_-R*.93*p,B=L?.y??Ie(U,G),Q=L?.load??1;if((L?L.gap>.052||Q<=0:f.y-A*Xu(f.pitch)+R*.93*Xu(f.roll)-B>.237)||f.v<1.6&&!g){s[C]=null;continue}let H=s[C],q=H?u4(G-H.s,U-H.x):0;(q>9||H&&G<H.s)&&(H=null);let Z=H?H.travel+q:0,ie=(g||!H&&(f.land>.135||Q>1.48))&&e.clock.value-(a[C]??-1)>.16;ie&&(a[C]=e.clock.value);let J=s[C]={x:U,s:G,sy:p,cy:_,travel:Z,y:B},V=Be(.42+.58*Q+.21*R*y,.33,1.38);H&&q>.002&&r.add(H,J,(I?.84:.34)*(.78+x*.29+M*.21)*V);let O=(H?q:nc(f.v*m,.6))*V,oe=nc(1.65,(I?1:.56)*T*V),he=Math.floor(gi()+O*(v?7.6:h?2.9:1.17)*(I?1:.42)+(ie?v?18:h?9:4:0)),ve=h?Math.floor(gi()+O*(v?68:7)*(I?1:.24)*(1+M*.33)+(ie?v?138:39:0)):0;for(let Pe=0;Pe<he+ve;Pe++){let de=Pe>=he,P=de||gi()<(v?.71:I?.52:.37),fe=H&&!ie?gi():0,ge=(gi()-.5)*.36,Se=U+(H?(H.x-U)*fe:0)+ge*_,ye=G+(H?(H.s-G)*fe:0)-ge*p,Fe=B+(H?(H.y-B)*fe:0),De=gi(),ce=(ie?1.85:.5+oe)*(.32+.68*De),We=P?(.17+.38*De)*f.v:0,nt=(R*(I?3.2:3.85)+(gi()-.5)*4.2+y*2.9)*ce,k=(I?gi()*6:gi()*4-6)*ce-We,D=nt*_-k*p,ne=nt*p+k*_,W=(de?5.14:P?4.2:3.25)*ce+We*Xu(f.pitch),j=de?.23+.39*De:P?.29+.31*De:1.28+gi()*.84,$=de?.007+.025*gi()**3:(P?.62:1.27)*(.64+gi()*.66)*(ie?1.38:1),Ae=de?.91:(P?.81:v?.263:.323)*nc(1.2,oe+.14)*(h?1:1.18);(de?n:t).add(Se,Fe+.095,ye,D,W,ne,j,$,Ae,+P,(ie?0:fe-1)*m)}}}return{cloud:e.cloud.value,emit:u,clear:c,update(f,m){l||(l=i.children.find(h=>h.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=m,t.update(),n.update(),r.update()}}}var{PI:sp,sin:ws,cos:ic,abs:Ba,random:p4,max:Qr,min:rc}=Math,$m=X;function m4(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new Bn(t);return n.colorSpace=Kt,n}function g4(i){let e={value:0},t=new Ws().load("sky.webp",s=>{e.value=1;let o=document.createElement("canvas");o.width=1024,o.height=512;let a=o.getContext("2d");a.drawImage(s.image,0,0,1024,301);let l=a.createRadialGradient(660,176,1,660,176,58);l.addColorStop(0,"#fffdea"),l.addColorStop(.17,"#fff4d6cd"),l.addColorStop(1,"#fff4d600"),a.fillStyle=l,a.fillRect(600,116,120,120);let c=a.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),a.fillStyle=c,a.fillRect(0,252,1024,260);let u=new Bn(o);u.mapping=ta,u.colorSpace=Kt,i.environmentIntensity=.24,i.environment=u});t.colorSpace=Kt,t.wrapS=hr;let n=new bt({side:Hn,depthWrite:!1,uniforms:{loaded:e,photo:{value:t},beach:{value:0}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;uniform float beach,loaded;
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
 }`}),r=new lt(new Rn(1120,44,28),n);return r.renderOrder=-10,r.frustumCulled=!1,i.add(r),r}function x4(i){let e=new Vs(1,1,gr),t=new Bi(1,1,{depthTexture:e,samples:0,colorSpace:Kt}),n=new Zo,r=new qs(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Ye},focal:{value:0},motion:{value:0},seed:{value:0}},o=new bt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new lt(new Nt(2,2),o)),(a,l,c,u)=>{let{width:f,height:m}=i.domElement,h=f*m>36e5?0:rc(2,i.capabilities?.maxSamples||0);t.samples!==h&&(t.dispose(),t.samples=h),t.setSize(f,m),s.px.value.set(1/f,1/m),s.focal.value=.5*m*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function Km(i,e,t=null){let n=new Zo,r=new Gn(63,1,.14,1500),s=g4(n),o=G1(n),a=Bm(n),l=Jm(n),c=Fm(n),u=t?null:R1(n,l.cloud),f=H1(n),m=q1(n),h=Y1(n),d=J1(n),v=L1(n);n.fog=new ml(16766629,.00345);let g=new Sl(16771271,3.2);n.add(g,g.target,new wl(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=Tl,g.castShadow=!0,g.shadow.mapSize.set(2048,2048),Object.assign(g.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),g.shadow.normalBias=.014,g.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let p=m4(64,H=>{let q=H.createRadialGradient(32,32,1,32,32,32);q.addColorStop(0,"#fff"),q.addColorStop(.55,"#ffffffb0"),q.addColorStop(1,"#ffffff00"),H.fillStyle=q,H.fillRect(0,0,64,64)}),_=new bn(new Nt(1,1).rotateX(-sp/2),new Ft({map:p,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),w=new kt;_.frustumCulled=!1,_.instanceMatrix.setUsage(Rt),_.renderOrder=-1,n.add(_);let x=x4(e),y=Um(n),M=[],E=0,T=0,S=0,b=1,C=Tu(),R=!!globalThis.matchMedia?.("(pointer: coarse)").matches,A=R?1024:2048;g.shadow.mapSize.setScalar(A);let I=[],L=!1,U;function G(H,q=0,Z=!1){b=1,C.reset(),Z!==L&&(L=Z,g.shadow.mapSize.setScalar(rc(e.capabilities.maxTextureSize,Z?4096:A)),g.shadow.map?.dispose(),g.shadow.map=null);for(let ie of I)ie.bay.detach(),ie.steam.detach();for(let ie of M)n.remove(ie.group,ie.shade),ie.shade.geometry.dispose(),ie.shade.material.dispose(),ie.dispose?.();if(y.reset(),l.clear(),S=T=E=0,M=H.list.map(ie=>{let J=Sm(ie.model,ie.i===q,ie.i===q?ie.shockColor:null,H.series||0,!!t&&ie.i===q);return J.shade=new lt(new Nt(3.8,5.85,5,8).rotateX(-sp/2),new Ft({color:4661526,map:p,depthWrite:!1,transparent:!0})),n.add(J.group,J.shade),J}),H.service){let ie=1;for(let J of H.list){if(!(H.services?.[J.i]??(J.i===q?H.service:null)))continue;let O=M[J.i],oe=J.i===q?0:ie++,he=I[oe]??={bay:Ym(oe?Vm:void 0),steam:Om()};he.bay.attach(O.group,H.series,J.model),he.steam.attach(O.group,H.series,J.model),O.crew=he}U=I[0].bay}}let B=new $m,Q=new $m;function z(H,q,Z,ie,J=null){let V=innerWidth,O=innerHeight,oe=rc(3840/V,2160/O,(e.capabilities.maxTextureSize||4096)/Qr(V,O)),he=L||J?.capture?oe:rc(Qr(1,devicePixelRatio),oe,R?Math.sqrt(13e5/(V*O)):1/0)*b;(e.domElement.width!==Math.floor(V*he)||e.domElement.height!==Math.floor(O*he))&&e.setDrawingBufferSize(V,O,he);let ve=!!H.beach;s.material.uniforms.beach.value=+ve,n.fog.color.setHex(ve?13952747:16766629),o(q.s,q.x,ve,H.t),t||(u(q.s,H.t,ve),a(H,q,Z),f(q.s,ve,H),m(H,q,Z)),c(H,q,Z);let Pe=q.y,de=q.s,P=q.x;g.position.set(P+42,Pe+29,-de-33),g.target.position.set(P,Pe,-de),y.step(H,q,M,Z),_.count=0;for(let ce of H.list){let We=M[ce.i];if(We.group.visible=We.shade.visible=!ce.out&&Ba(ce.s-de)<290&&Ba(ce.x-P)<290&&(!ce.done||ce===q),ce.reboot||ce.out){We.group.visible=We.shade.visible=!1,y.tumble(ce,We,Z);continue}if(!We.group.visible)continue;if(We.update(ce,Z,H.t),We.crew){let W=H.services?.[ce.i]??H.service,j=ce===q||(ce.x-P)**2+(ce.s-de)**2<1764;We.crew.bay.update(W,ce,j),We.crew.steam.update(W,ce,ce===q&&!J&&ie===0&&W.active)}let nt=Ie(ce.x,ce.s),k=We.shade.geometry.attributes.position,D=ws(ce.yaw),ne=ic(ce.yaw);for(let W=0;W<k.count;W++){let j=k.getX(W),$=k.getZ(W);k.setY(W,Ie(ce.x+j*ne-$*D,ce.s-j*D-$*ne)-nt)}if(k.needsUpdate=!0,We.shade.position.set(ce.x,nt+.048,-ce.s),We.shade.rotation.y=-ce.yaw,We.shade.material.opacity=.73/(1+Qr(0,ce.y-nt)*2.5),Ba(ce.s-de)<50)for(let W of We.tires){let j=W.contact;if(!j||j.gap>.22)continue;let $=Math.sqrt(1-j.gap/.22)*(.86+.14*rc(j.load,1.6));w.position.set(j.x,j.y+.035,-j.s);let Ae=Math.atan2(Ie(j.x,j.s+.38)-Ie(j.x,j.s-.38),.76),_e=Math.atan2(Ie(j.x+.27,j.s)-Ie(j.x-.27,j.s),.54);w.rotation.set(Ae,-ce.yaw-(W.z<0?ce.steer*.37:0),_e,"XZY"),w.scale.set(.69*$,1,.91*$),w.updateMatrix(),_.setMatrixAt(_.count++,w.matrix)}Ba(ce.s-de)<130&&Ba(ce.x-P)<130&&(!ve||ce.x-mt(ce.s)<yi(ce.s,H.t))&&l.emit(ce,Z,Ba(ce.s-de)<24,We.tires,ce===q)}let fe=ve?fa(H,q,M):[];h(q.s,H.t,ve,fe),v(fe,H.t),d(H,q,Z,ve,fe),_.instanceMatrix.needsUpdate=!0,l.update(Z,O*he*.89);let ge=1-Math.exp(-Z*7);S+=(q.yaw*.78+Math.atan2(q.vx,Math.max(q.v,4))*.13-S)*(1-Math.exp(-Z*11));let Se=Be((q.v-10)/55,0,1);E+=(q.boost-E)*ge;let ye=ie===1?13.1:ie===4?7.35+.49*Se+.4*E:10.36+.48*Se+.29*E,Fe=ie===1?6.07:ie===4?2.83+.25*Se:3.98+.32*Se,De=.091*y.shake+.049*q.hit+.034*q.land;if(J){let ce=J.angle-q.yaw,We=J.dist*Math.cos(J.elev),nt=P+We*ws(ce),k=de-We*ic(ce);r.position.set(nt,Qr(Pe+1.05+J.dist*ws(J.elev),Ie(nt,k)+.22),-k),J.crew&&H.services[q.i].active?B.set(P+Math.sin(q.yaw)*1.24,Pe+1.27,-de-Math.cos(q.yaw)*1.24):B.set(P,Pe+1.03,-de)}else if(ie===2)r.position.set(P+8.93,Pe+1.33,-de+3.2+2.8*ws(H.t*1.12)),r.position.y=Qr(r.position.y,Ie(r.position.x,-r.position.z)+.32),B.set(P,Pe+1.03,-de+.55);else if(ie===3){let ce=Be(H.t/5.8,0,1),We=12+ws(sp*ce)*4;r.position.set(P-We,Qr(Ie(P-We,de+18-35*ce)+1.5,Pe+1.45),-de-18+35*ce),B.set(P,Pe+1.02,-de-.47)}else{let ce=P-ye*ws(S),We=de-ye*ic(S),nt=Qr(Pe+Fe+.16*E,Ie(ce,We)+1.34);for(let D=2;D<6;D++){let ne=D/6,W=Ie(P+ne*(ce-P),de+ne*(We-de));nt=Qr(nt,Pe+1+(W+.48-Pe-1)/ne)}r.position.set(ce,nt,-We);let k=Ie(P+ws(S)*14,de+14*ic(S))-Ie(P,de);T+=(Be(k*.52,-1.12,1.07)-T)*ge,B.set(P+ws(S)*11,Pe+1.28+T-Qr(0,nt-Pe-Fe-.16*E)*11/ye,-de-11*ic(S))}J||y.follow(q,r,B),J||(r.position.y+=De*(p4()-.5)*4),r.fov=J?34:ie===3?23:ie===2?40:(ie===1?64:ie===4?54:58)+Se*8.5+E*5.5,!J&&ie===0&&H.service?.active&&!q.out&&!q.done&&!q.reboot&&U.view(r,B,V/O,H.service.elapsed),t&&(r.aspect=V/O,t.view(r,B,M[0].group,Z)),r.aspect=V/O,r.updateProjectionMatrix(),r.lookAt(B),!J&&!t&&r.rotateZ(-q.steer*.022),s.position.copy(r.position),y.update(Z,r),J||L||!R&&b>.72?x(n,r,J||ie===2||ie===3?0:Se*Se*.009+E*.024,H.t):e.render(n,r),!L&&!J&&(b=C.sample(Z))}return{quality:!0,canvas:e.domElement,reset:G,replay(){S=T=E=0,y.reset(),l.clear()},draw:z,project(H){return Q.set(H.x,H.y+3,-H.s).project(r),Q.z<1&&Q.z>0?[(Q.x+1)*innerWidth/2,(1-Q.y)*innerHeight/2]:null}}}function jm(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=Yn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),m=Math.sin(e.pitch);function h(_,w){_-=e.x,w-=e.z;let x=u*_+c*w,y=c*_-u*w+.065,M=.51+e.bob,E=y*f+M*m;return[o*.5*E+l*x,a*.5*E+l*(M*f-y*m),0,E]}let d=h(-1.215,-2.16),v=(_,w)=>h(_-1.215,w-2.16).map((x,y)=>x-d[y]),g=[...v(.0025,0),...v(0,.0025),0,0,1,0,...d];t.style.transform="matrix3d("+g.join(",")+")",e.marks=Yn.map(([_,w],x)=>{r[x].className=e.fix[x]===3?"fixed":x===e.target?"hot":"";let[y,M,,E]=h(_,w);return[100*y/E/o,100*M/E/a,E<.01?2:.5]});let p=Math.round(e.hit*11);return n.style.backgroundPosition=p%3*50+"% "+Math.floor(p/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}function Qm(i,e){return t=>{let n=e(t.x,t.y,t.s);if(!n)return;let[r,s,o]=n;if(o>250||r<-o*6||r>i.canvas.width+6*o)return;let{kind:a,spin:l,w:c,h:u,base:f}=t;if(i.save(),i.globalAlpha*=t.alpha,i.translate(r,s),a==="dust"){i.scale(c*o,u*o);let m=i.createRadialGradient(0,0,.015,0,0,.5);m.addColorStop(0,"#ffe3bc"),m.addColorStop(.42,"#eeb268aa"),m.addColorStop(1,"#d88d3e00"),i.fillStyle=m,i.fillRect(-.5,-.5,1,1),i.translate(.13*Math.cos(f),.17*Math.sin(f)),i.scale(.7,.87),i.fillRect(-.5,-.5,1,1)}else if(a!=="tape"&&(i.fillStyle="#34190f55",i.beginPath(),i.ellipse(0,(t.y-f)*o,c*o,.25*c*o,0,0,Math.PI*2),i.fill()),i.rotate(a==="tape"?.45*Math.sin(l):l),a==="brush"){let m=c*o;i.lineWidth=Math.min(1.9,.68+m*.018);for(let h=0;h<2;h++){i.strokeStyle=h?"#916036":"#4c2915",i.beginPath();for(let d=h;d<34;d+=2){let v=d*1.85,g=m*Math.cos(v),p=m*Math.sin(v);i.moveTo(.17*g,.17*p),i.lineTo(.64*g-.21*p,.64*p+.21*g),i.lineTo(g,p),i.lineTo(.83*g-.28*p,.83*p+.28*g)}i.stroke()}}else i.fillStyle=a==="can"?"#605249":"#d66819",i.fillRect(-c*o*.5,-u*o*.5,c*o,u*o),a==="can"&&(i.fillStyle="#d5ac77",i.fillRect(-c*o*.5,-u*o*.5,c*o,u*o*.21));i.restore()}}var{sin:Ri,cos:op,min:Oa,max:sc,floor:oc}=Math;function ei(i){let e=Ri(i*39.719)*24318.57;return e-oc(e)}var ap=(i,e,t)=>i+(e-i)*t;function eg(i){let e,t,n,r,s,o=null,a=[],l=[];function c(v,g,p,_,w){e=p,t=_,n=w,r=v.t,s=g,o=null,a=fa(v,g).filter(x=>x.local||x.s>=g.s-1&&x.s<=g.s+47),l=a.filter(x=>x.front);for(let x of l)x.row=v.list[x.i].s;l.sort((x,y)=>x.row-y.row)}function u(v){let g=yi(v,r);return e(mt(v)+g,_o(v,r),v)}function f(v,g){for(m(v,g);l.length&&l[l.length-1].row>=v;)h(l.pop())}function m(v,g){let p=o?.s===g?o.point:u(g),_=u(v);if(o={point:_,s:v},!_||!p)return;let[w,x,y]=_,[M,E,T]=p;if(Oa(w,M)>t+2*y||Oa(x,E)>n+3||sc(x,E)<-3)return;let S=v-s.s,b=(y+T)*.5,C=(w+M)*.5,R="#176687";if(S>162)R="#6ba1b1";else if(x-E>6&&y>T&&i.createConicGradient&&C+45*b>0){let H=w-y*(w-M)/(y-T),q=x-y*(x-E)/(y-T),Z=i.createConicGradient(0,H,q),ie=(J,V)=>Z.addColorStop(Math.atan2(x-q,w+J*y-H)/(2*Math.PI),V);ie(45,"#155e82"),ie(22,"#157d9e"),ie(13,"#1b9ba9"),ie(8,"#20acae"),ie(4,"#64bdb7"),ie(2,"#7ec4bb"),ie(0,"#c4cab1"),R=Z}else if(C+45*b>0){let H=i.createLinearGradient(C,0,C+45*b,0);H.addColorStop(0,"#c4cab1"),H.addColorStop(.046,"#7ec4bb"),H.addColorStop(.18,"#20acae"),H.addColorStop(.49,"#157d9e"),H.addColorStop(1,"#155e82"),R=H}i.beginPath(),i.moveTo(w,x+1.2),i.lineTo(M,E-1.2),i.lineTo(t+1,E-1.2),i.lineTo(t+1,x+1.2),i.fillStyle=R,i.fill(),S>32&&S<=162&&(i.fillStyle="rgba(138,185,192,"+(S-32)/130*.74+")",i.fill());let A=Oa(.42,sc(0,x-E)*.3),I=A/sc(.001,x-E),L=x+A,U=E-A;function G(H,q,Z,ie,J){let V=w+y*H,O=M+T*q;if(Oa(V,O)>t||sc(V+Z*y,O+ie*T)<0)return;let oe=V+(V-O)*I,he=O-(V-O)*I;i.beginPath(),i.moveTo(oe,L),i.lineTo(he,U),i.lineTo(he+ie*T+.5,U),i.lineTo(oe+Z*y+.5,L),i.fillStyle=J,i.fill()}let B=H=>.082*Ri(H*1.82+r*2.16)+.054*Ri(H*3.83-r*1.28),Q=B(v),z=B(g);if(G(Q,z,.64+.25*Ri(.9*v+r),.64+.25*Ri(.9*g+r),"#e9fff9a1"),G(Q-.07,z-.07,.13,.13,"#fcfffff2"),!(S>150)){for(let H=0;H<2;H++){let q=(r*.146+H*.5)%1,Z=(1-q)*22,ie=oe=>Z+.42*Ri(oe*.44+r+H)+.95*op(oe*.19-r*.57+H)+.13*Ri(oe*1.37-r),J=ie(v),V=ie(g),O=Oa(1,q*6,(1-q)*8);G(J,V,1.04,1.04,"rgba(7,82,109,"+.46*O+")"),G(J-.36,V-.36,.82,.82,"rgba(197,247,238,"+.62*O+")"),G(J-.13,V-.13,.18+.22*ei(v),.18+.22*ei(g),"rgba(255,255,255,"+.87*O+")")}if(!(S>62)){i.beginPath();for(let H=0;H<(S<18?18:7);H++){let q=v*23+H,Z=ei(q+7)*1.67,ie=ei(q-5),J=ap(y,T,ie),V=ap(w,M,ie)+J*(H%3?Z:.46+ei(q+2)*22);if(V<0||V>t)continue;let O=ap(x,E,ie)+Ri(q+3*r)*J*.035;i.rect(V,O,.8+J*(.04+ei(q*.32)*.23),.55+J*.021)}i.fillStyle="#f8ffff9f",i.fill()}}}function h(v){let{x:g,y:p,s:_,side:w,power:x,dx:y,ds:M,local:E}=v,T=e(g,p,_);if(!T||T[0]<-4*T[2]||T[0]>t+4*T[2]||T[1]<0)return;let S=E?26:9,b=[],C=[],R=[],A=[];for(let L=0;L<=S;L++){let U=L/S,G=U*U,B=.51-(1.07+x*.76)*G,Q=w*(-.18+U*(1.16+1.41*x)),z=e(g+M*Q+y*B,p,_-y*Q+M*B);if(!z)return;let[H,q,Z]=z,ie=Math.pow(Ri(U*Math.PI),.74),J=Ri(21*U-r*11+v.k)*.029+Ri(53*U-16*r)*.018,V=x*Z*ie*(.82-.53*G+J),O=w*V*.35;C.push([H+O,q+V*.2]),R.push([H,q]),b.push([H+O,q-V]),A.push([H+O*.55,q-V*(.66+.12*op(U*37-r*12))])}function I(L,U,G){i.beginPath(),i.moveTo(...L[0]);for(let B=1;B<=S;B++)i.lineTo(...L[B]);for(let B=S;B>=0;B--)i.lineTo(...U[B]);i.fillStyle=G,i.fill()}if(I(C,b,"#0c596b8c"),I(R,b,"#69cccda8"),I(A,b,"#edffffba"),!!E){i.beginPath();for(let L=1;L<S;L++){let[U,G]=b[L],B=T[2];for(let Q=0;Q<3;Q++){let z=ei(Q*S+L),H=.5+B*.035*z,q=Ri(r*14+z*16)*.6,Z=U+w*B*q*.14,ie=G+B*x*(Q*.12-q*.24);i.moveTo(Z+H,ie),i.arc(Z,ie,H,0,2*Math.PI)}}i.fillStyle="#ffffff9f",i.fill()}}function d(v,g,p){if(!(!e||p<=0))for(let _ of a){let{x:w,y:x,s:y,dx:M,ds:E,power:T,side:S,front:b,local:C,speed:R}=_,A=T*(b?1:.76),I=C?b?62:40:13,L=Oa(b?3:4.2,.12*R),U=e(w,x,y);if(!(!U||U[0]<-5*U[2]||U[0]>t+5*U[2])){if(!b&&C)for(let G=0;G<3;G++){i.beginPath();for(let B=0;B<24;B++){let Q=y*.41+B*.38197,z=(Q-oc(Q)+G)*.333,H=B+oc(Q)-G+_.k*46,q=S*(.08+A*(z*(1.33+ei(H))+.47*ei(H+2))),Z=e(w+E*q-M*z*L,x+.05,y-M*q-E*z*L);if(!Z||Z[1]>n+18)continue;let ie=A*Z[2]*(.023+.055*ei(H+3)),J=S*(.61+.28*ei(H+11));i.moveTo(Z[0]+ie*2*op(J),Z[1]+ie*2*Ri(J)),i.ellipse(Z[0],Z[1],ie*2,ie*.72,J,0,2*Math.PI)}i.fillStyle=["#e0fffec9","#cbf8f68f","#e7fffe4d"][G],i.fill()}for(let G=0;G<2;G++){i.beginPath();for(let B=G;B<I;B+=2){let Q=r*(2.6+ei(B)*1.42)+B*.618+_.k*.31,z=Q-oc(Q),H=B*23+_.k*12+oc(Q)+_.i*41,q=S*(.12+A*(.34+2.4*ei(H))*z),Z=(b?.41:.16)-L*z*(.51+.49*ei(H+1)),ie=A*(b?.4:.12)+A*(.37+ei(H+6))*z*(2.7-2.9*z),J=e(w+E*q+M*Z,x+ie,y-M*q+E*Z);if(!J)continue;let[V,O,oe]=J;if(V<0||V>t||O>n||O<0)continue;let he=sc(.43,oe*(1-z)*A*(G?.031:.098)*(.48+.62*ei(H+3)));i.moveTo(V+he,O),i.arc(V,O,he,0,Math.PI*2)}i.fillStyle=G?"#ffffffcf":"#e5fafd70",i.fill()}}}}return{prepare:c,band:f,spray:d}}var{abs:ho,cos:po,sin:Gt,min:fi,max:Sn,PI:cr,random:Yi,floor:En}=Math,rt="#10171d",pn="#37404a",Vt="#a6b0ac",ti="#fff4d4",Ss="#ff4917",tg=Ps.map(i=>"#"+i.color.toString(16).padStart(6,"0")),ni=i=>{let e=Gt(i*834.127)*6173.54;return e-En(e)},ng=["07","21","46","13","88"];function ig(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=N=>"#"+(N.shockColor??bo[fc[n][N.model]]).toString(16).padStart(6,"0");function o(N,ae){let Y=ae?1.06:1.23;l.drawImage(t,480*(n-1),280*(N.model+(ae?5:0)),480,280,-2.4*Y,-2.65*Y,4.8*Y,2.8*Y)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1}),c=Qm(l,V),u=eg(l),f=new Image;f.src="road-art.png";let m=!1,h=0;i.replaceChildren(a);let d,v,g,p,_,w,x,y=0,M=!1,E,T,S,b=(N,ae,Y,pe,le)=>{l.fillStyle=N,l.fillRect(ae,Y,pe,le)};function C(N,...ae){l.beginPath(),l.moveTo(ae[0],ae[1]);for(let Y=2;Y<ae.length;Y+=2)l.lineTo(ae[Y],ae[Y+1]);l.closePath(),l.fillStyle=N,l.fill()}function R(N,ae,...Y){l.beginPath(),l.moveTo(Y[0],Y[1]);for(let pe=2;pe<Y.length;pe+=2)l.lineTo(Y[pe],Y[pe+1]);l.lineWidth=ae,l.strokeStyle=N,l.stroke()}function A(N,ae,Y,pe,le=pe){l.fillStyle=N,l.beginPath(),l.ellipse(ae,Y,pe,le,0,0,2*cr),l.fill()}function I(N,ae,Y,pe,le){l.save(),l.translate(ae,Y),l.scale(pe/64,pe/64),l.fillStyle=le,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(N,0,0),l.restore()}function L(N,ae,...Y){let pe=l.createLinearGradient(0,N,0,ae);return Y.forEach((le,be)=>pe.addColorStop(be/(Y.length-1),le)),pe}function U(){let N=document.createElement("canvas");N.width=N.height=96;let ae=N.getContext("2d");for(let Y=0;Y<44;Y++){let pe=27+Yi()*42,le=27+Yi()*42,be=6+Yi()*21,we=ae.createRadialGradient(pe,le,0,pe,le,be);we.addColorStop(0,"#ffedc048"),we.addColorStop(.6,"#ffcf8a20"),we.addColorStop(1,"#ee994400"),ae.fillStyle=we,ae.fillRect(pe-be,le-be,be*2,be*2)}return N}let G=U(),B=new Image;B.src="sky.webp";let Q=new Image,z=Tu(),H,q,Z=1;Q.onload=()=>{let N=document.createElement("canvas");N.width=N.height=512;let ae=N.getContext("2d");ae.drawImage(Q,0,0,512,512);let Y=ae.getImageData(0,0,512,512);for(let le=0;le<Y.data.length;le+=4){let be=127+(Y.data[le+1]-174)*2;Y.data[le]=Y.data[le+1]=Y.data[le+2]=be}ae.putImageData(Y,0,0),H=l.createPattern(N,"repeat");let pe=document.createElement("canvas");pe.width=pe.height=512;for(let le=0;le<Y.data.length;le+=4){let be=Y.data[le]-127;Y.data[le]=Y.data[le+1]=Y.data[le+2]=be<0?0:255,Y.data[le+3]=Math.min(120,Math.abs(be)*1.45)}pe.getContext("2d").putImageData(Y,0,0),q=l.createPattern(pe,"repeat")},Q.src="sand.webp";function ie(){b(L(-v*.1,x+v*.015,"#216da4","#6ab6d9","#cde8e7","#ffeac5"),0,0,d,v);let N=d*.73-g*y*.26,ae=x-.23*v,Y=l.createRadialGradient(N,ae,0,N,ae,v*.29);Y.addColorStop(0,"#ffffed"),Y.addColorStop(.13,"#fff5c882"),Y.addColorStop(1,"#ffeed000"),b(Y,0,0,d,v),A("#fffde7",N,ae,.034*v),b(L(x,x+.06*v,"#a1c9cf","#6ba1b1","#176687"),0,x,d,v);for(let pe=0;pe<3;pe++){let le=d*(.61-pe*.072)-g*y*.57;l.beginPath(),l.moveTo(0,x);for(let be=0;be<le+8;be+=8){let we=(be-le)/v,Me=we*11+E.s*(8e-4+pe*5e-4)+pe*2.8,it=(.155-.03*pe+.046*Gt(Me)+.021*Gt(Me*2.75)+.008*po(Me*8)+.004*Gt(Me*15))*Be(-we*1.8,0,1);l.lineTo(be,x-v*it)}l.lineTo(le,x+v*.025),l.lineTo(0,x+v*.036),l.fillStyle=["#9daeb4","#827f87","#926c5b"][pe],l.fill()}b(L(x-.1*v,x+.025*v,"#ffdfb500","#ffe5ba56"),0,x-.1*v,d,.125*v)}function J(){if(m&&!M)return ie();if(b(L(-v*.07,x+v*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,d,v),B.naturalWidth){let N=Sn(d*1.62,v*2.9),ae=N*B.naturalHeight/B.naturalWidth,Y=M?.1+.04*Gt(E.s*.007):Be(.08+y*.32,-.46,.46);l.drawImage(B,(d-N)*(.5+Y),x-.844*ae,N,ae)}for(let N=0;N<3;N++){l.beginPath(),l.moveTo(0,v);for(let ae=0;ae<d+32;ae+=32){let Y=ae/v+y*.83+(M?E.s*.007:E.x*.003);l.lineTo(ae,x+v*(.024*N+.023+.023*Gt(Y*6+N*5)+.013*Gt(Y*17+1.3*N)))}l.lineTo(d,v),l.fillStyle=["#da985e","#c18149","#e6a35c"][N],l.fill()}b(L(x-.13*v,x+.1*v,"#ffcc8c00","#ffd19a38","#ffc67500"),0,x-.13*v,d,.23*v)}function V(N,ae,Y){if(M)return[d*.51+(Y-E.s)*T,S+(E.y-ae)*T,T];let pe=Y-_;if(pe<=.28)return null;let le=g/pe;return[d*.5+(N-p)*le-g*y,x+(w-ae)*le,le]}function O(N){return!E||N.s<E.s-2||N.s>E.s+240?null:V(N.x,N.y+2.91,N.s)?.slice(0,2)||null}function oe(N){let ae=mt(N),Y=rn(N);for(let pe of m?[-1]:[-1,1]){let le=ae+pe*Y,[be,we,Me]=V(le,Ie(le,N),N);be<-Me||be>d+Me||(b(rt,be-.072*Me,we-1.8*Me,.144*Me,1.8*Me),b(ti,be-.085*Me,we-1.56*Me,.17*Me,.38*Me),b(Ss,be-.085*Me,we-1.84*Me,.17*Me,.31*Me),N%48===0&&(b(rt,be-.04*Me,we-4.9*Me,.08*Me,3.46*Me),C(Ss,be,we-4.9*Me,be+pe*Me,we-4.75*Me,be+pe*Me,we-2.5*Me,be,we-2.72*Me),C(ti,be,we-4.26*Me,be+pe*Me,we-4.11*Me,be+pe*Me,we-3.46*Me,be,we-3.61*Me)))}}function he(N){let ae=mt(N),Y=rn(N)+1,[pe,le,be]=V(ae,Ie(ae,N),N);l.save(),l.translate(pe,le),l.scale(be,be),b(rt,-Y-.48,-9.8,Y*2+.96,2.19),b(Ss,-Y-.48,-7.76,Y*2+.96,.18);for(let we of[-1,1]){b(rt,we*Y-.48,-9.8,.96,11);for(let Me=0;Me<5;Me++)b(Ss,we*Y-.48,-7+Me*1.54,.96,.66);for(let Me=0;Me<7;Me++)for(let it=0;it<4;it++)(Me+it)%2&&b(ti,we*(Y-.5*Me)-.25,-9.8+it*.51,.51,.51)}I(N===46?"DUST  RIOT":N===Vn?"FINISH":N/1e3+" KM",0,-8.12,1.71,ti),l.restore()}let ve=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],Pe=!1;function de(N){let ae=mt(N),Y=rn(N),pe=[],le=m?_o(N,h):-1/0,be=Me=>V(Me,Sn(le,Ie(Me,N)),N),we=ho(E.x-ae);for(let Me of ve){let it=ho(Me)<=16?Me*Y/16:Me+Math.sign(Me)*(Y-16),Te=ae+(ho(Me)===450?Math.sign(Me)*Sn(450,we+460):it);pe.push(be(Te))}if(Pe){let Me=pe[22],it=pe[0],Te=[];for(let Oe of[-1,1]){let Ze=[pe[11+Oe*5]];for(let Je=14;Je<=246;Je+=8){let Ce=ae+Oe*Je;Ze.push(be(Ce))}Ze.push(Oe<0?it:Me),Te.push(Ze)}pe.bands=Te}return pe}function P(N,ae,Y,pe,le,be){let[we,Me,it]=N[Y],[Te,Oe,Ze]=ae[Y];C(be,we+it*pe,Me,we+it*(pe+le),Me,Te+Ze*(pe+le),Oe+.65,Te+Ze*pe,Oe+.65)}function fe(N,ae,Y,pe){let le=Fi(N),be=mt(N),we=Ie(be,N+1)-Ie(be,N),Me=Be((N-E.s)/270,0,.79);for(let Te of ae.bands?[-1,0,1]:[-1]){let Oe=Te<0?ae:ae.bands[Te],Ze=Te<0?Y:Y.bands[Te];for(let Je=Te<0&&ae.bands?6:0;Je<(Te<0&&ae.bands?16:Oe.length-1);Je++){let[Ce,Ve]=Oe[Je],[tt,ct]=Oe[Je+1],[at,F]=Ze[Je],[te,ue]=Ze[Je+1];if(Sn(Ce,tt,at,te)<0||fi(Ce,tt,at,te)>d||fi(Ve,ct,F,ue)>v)continue;let me=Te<0&&Je>=6&&Je<16,se=tt===Ce?0:(ct-Ve)/(tt-Ce),Ue=Be(we*-.54+se*.31+(me?-.135:.003)+.032*Gt(Je*.83+N*.034)+.03*ni(N),-.3,.17),He="rgb("+En(236+Ue*121+le*3)+","+En(166+Ue*144+le*51+Me*24)+","+En(93+Ue*106+le*84+Me*40)+")";if(m){let Ke=Be((Je-6)/5,0,1),$e=Ue*70+Me*15;He="rgb("+En(242-57*Ke+$e)+","+En(203-35*Ke+$e)+","+En(148+3*Ke+$e)+")"}C(He,Ce-.75,Ve-.35,tt+.75,ct-.35,te+.75,ue+1,at-.75,F+1)}}if(H&&N-E.s<28&&ae[11][1]<v&&Y[11][1]>0){let Te=(ae[11][2]+Y[11][2])*.5,Oe=Sn(.2,Y[11][1]-ae[11][1]);l.save(),l.beginPath();for(let[tt,ct]of ae)l.lineTo(tt,ct);for(let tt=Y.length-1;tt>=0;tt--)l.lineTo(Y[tt][0],Y[tt][1]);l.clip(),Z>.72&&(l.globalCompositeOperation="overlay"),l.globalAlpha=.52*(1-Be((N-E.s)/28,0,1));let Ze=d*.5-g*y-p%7*Te,Je=Y[11][1]+N%7*Oe,Ce=Te*7/512,Ve=Oe*7/512;l.translate(Ze,Je),l.scale(Ce,Ve),b(Z>.72?H:q,-Ze/Ce,-Je/Ve,d/Ce,v/Ve),l.restore()}if(N-E.s<95){for(let Te of[8,11,14])for(let Oe of[-1,1]){let Ze=1.02*Oe+Gt(N*.023+Te*.61)*.54;P(ae,Y,Te,Ze,.42,"#64371f37"),P(ae,Y,Te,Ze+.42,.081,"#ffe4a33f")}for(let Te=0;Te<(N-E.s<25?18:2);Te++){let Oe=7+En(ni(N*3+Te)*9),[Ze,Je,Ce]=ae[Oe],Ve=ni(N+11*Te)*3-.6;b(Te%2?"#793c2833":"#ffe1a659",Ze+Ve*Ce,Je,.11*Ce+.1,.022*Ce+.35)}}m&&u.band(N,pe);let it=Be((280-N+E.s)/92,0,1);if(l.globalAlpha=it,N%5===0){let Te=!m&&ni(N+3)>.5?1:-1,Oe=be+Te*(rn(N)+1+ni(N+2)*18),[Ze,Je,Ce]=V(Oe,Ie(Oe,N),N),Ve=Ce*(.22+ni(N)*1.25);Ze>-Ve&&Ze<d+Ve&&(A("#9f542a8c",Ze-Ve*.5,Je,Ve*1.29,Ve*.18),C("#794736",Ze-Ve,Je,Ze-.5*Ve,Je-Ve*.71,Ze+Ve*.4,Je-Ve*.82,Ze+Ve,Je-.11*Ve,Ze+.47*Ve,Je+Ve*.09),C("#c77d4f",Ze-.5*Ve,Je-Ve*.71,Ze+.41*Ve,Je-Ve*.83,Ze+Ve,Je-.1*Ve,Ze-.03*Ve,Je-.29*Ve))}N%16===0&&oe(N),(N===46||N>0&&N<=Vn&&N%1e3===0)&&he(N),l.globalAlpha=1}let ge=[],Se=[],ye=0;function Fe(N){for(let ae of N.list){let Y=ge[ae.i]??={};ae.round>0&&Y.round!==ae.round&&(Y.fired=N.t),Y.round=ae.round,Y.age=ae.round&&!ae.reboot&&!ae.out?Sn(0,N.t-Y.fired):1/0}}function De(N,ae,Y,pe){if(!e||ae<8)return;let le=Tr(N.model),be=le==="rocket",we=le==="twin",Me=ge[N.i].age,it=ka(N),Te=N.ammo?it===3?"#ffe955":it===2?"#ff9222":"#a2edff":Ss,Oe=!be&&Me<.068?V(N.x+N.dx,N.y+1.91+N.dy,N.s+N.beam):null;for(let Ze of we&&!M?[-1,1]:[0]){let Je=!Ze||Ze===(N.round%2?1:-1),Ce=Je?Sn(0,1-Me/.103):0,Ve=M?1.04:Y*.76+Ze*.99,tt=M?[-1.68,-1.56,-1.47,-1.48][n]:pe+(we?.1:0);if(l.save(),l.translate(Ve,tt),M){if(R(rt,.09,-.19,.32,.03,-.06,.49,.22),R(Vt,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Ce*.12,0),be){b(rt,-.21,-.227,1.4,.455),b(L(-.21,.2,Vt,pn,rt),-.18,-.21,1.42,.42);for(let ct of[-.19,.16,.83,1.16])b(rt,ct,-.25,.11,.5);for(let ct=0;ct<3;ct++)R("#ff9c22",.05,.39+ct*.14,.081,.5+ct*.14,-.081);b(Vt,1.2,-.24,.09,.48)}else{let ct=we?.12:.19;b(rt,-.22,-ct,.71,ct*2),b(Vt,-.19,-ct,.67,.036),b(rt,.46,-ct*.42,.94,ct*.84),b(Vt,.59,-ct*.36,.8,.025);for(let at=0;at<5;at++)b(pn,.52+.086*at,-ct*.65,.05,ct*1.3);b(pn,1.29,-ct*.6,.19,ct*1.2);for(let at=0;at<4;at++)b("#c7934e",-.15+at*.069,-ct*.6,.042,ct)}b(Te,.19,-.054,.057,.07),l.translate(be?1.31:1.49,0)}else{let ct=we?-.57*Ze:0;for(let at of[-1,1])R(rt,.074,at*.063,0,ct+at*.086,.68),R(Vt,.021,at*.063,0,ct+at*.086,.68);if(l.translate(0,Ce*.082),be){b(rt,-.32,-.28,.64,.42),A(rt,0,-.31,.24,.2),A(Vt,0,-.31,.203,.17),A(rt,0,-.31,.165,.136),A(pn,0,-.11,.35,.31),A(Vt,0,-.11,.29,.265),A(rt,0,-.11,.26,.233),A("#452621",0,-.11,.21,.179);for(let at=0;at<8;at++)A("#f6bd60",po(at*cr/4)*.309,-.11+Gt(at*cr/4)*.273,.02);b(Te,-.1,.071,.2,.039)}else{let at=we?.124:.22;if(b(rt,-.084,-.38,.168,.39),b(pn,-.11,-.43,.22,.118),b(Vt,-.108,-.43,.216,.025),b(rt,-at,-.24,2*at,.41),b(pn,-at+.02,-.215,2*at-.04,.33),b(Vt,-at+.03,-.195,2*at-.06,.03),b(Te,-at*.54,-.098,at*1.08,.046),!we)for(let F=0;F<4;F++)b("#ddb45d",at+.01,-.15+F*.065,.101,.046)}l.translate(0,be?-.51:-.435)}if(Je&&Me<.068){if(Oe){let at=l.getTransform(),F=a.width/d;l.save(),l.setTransform(F,0,0,F,0,0),R("#ff7829c2",we?3:5,at.e/F,at.f/F,Oe[0],Oe[1]),R("#fff9be",we?1:2,at.e/F,at.f/F,Oe[0],Oe[1]),l.restore()}let ct=(be?.44:we?.19:.28)*(.66+Ce*.42);A("#ff862886",0,0,ct*1.32),A("#ffe05a",0,0,ct*.75),A(ti,0,0,ct*.46)}if(!be&&Je&&Me<.28){let ct=Me,at=Ze||1;l.translate(at*(.22+3*ct)*(M?-1:1),.4-3*ct+9*ct*ct),l.rotate(ct*29),b("#f1b954",-.069,-.027,.138,.054),b(ti,-.06,-.021,.1,.012)}l.restore()}}function ce(N,ae){let Y=Te=>V(N.rx+(N.ex-N.rx)*Te,N.ry+(N.ey-N.ry)*Te,N.rs+(N.es-N.rs)*Te),pe=Y(ae),le=Y(Sn(0,ae-.07));if(!pe||!le)return;let[be,we,Me]=pe;if(be<-3*Me||be>d+3*Me||we<-3*Me||we>v+3*Me)return;l.save();for(let Te=10;Te>0;Te--){if(ae<Te*.025)continue;let Oe=Y(ae-Te*.025);if(!Oe||Oe[2]>v*.32)continue;let Ze=Oe[2]*(.21+Te*.065);l.globalAlpha=(11-Te)*.066,l.drawImage(G,Oe[0]-Ze,Oe[1]-Ze,2*Ze,2*Ze)}l.globalAlpha=1,R("#ff622baf",Sn(2,Me*.18),le[0],le[1],be,we),R("#fff496",Sn(1,Me*.077),le[0],le[1],be,we),l.translate(be,we),l.rotate(Math.atan2(we-le[1],be-le[0]));let it=Sn(Me,10);l.scale(it,it),C(rt,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),b(Vt,-.21,-.08,.33,.057),A("#ff782195",-.2,0,.25),A(ti,-.2,0,.105),l.restore()}function We(N,ae){for(;ye<N.spent.length;){let Y=qn[N.spent[ye++]];Se.push({x:Y.x,s:Y.s,y:Ie(Y.x,Y.s),t:0})}for(let Y of N.list){let pe=ge[Y.i]??={};if(Y.round&&Y.rocketT>=0&&Y.exploded!==Y.round){let le=(N.t-Y.rocketT)/.32;le>=0&&le<=1&&ce(Y,le)}if(Y.exploded&&Y.exploded!==pe.exploded&&Se.push({x:Y.ex,y:Y.ey,s:Y.es,t:0}),pe.exploded=Y.exploded,Y.wreck&&pe.wreck!==Y.wreck&&Se.push({x:Y.x,s:Y.s,y:Y.y,t:0,driver:!0}),Y.det&&pe.det!==Y.det&&Se.push({x:Y.tx,s:Y.ts,y:Y.ty,t:0}),Y.use&&pe.use!==Y.use&&Y.used!==1&&Se.push({x:Y.ox,s:Y.os,y:Y.oy,t:0,kind:Y.used}),Y.used===1&&N.t-Y.useT<.8){let le=Be((N.t-Y.useT)/.8,0,1),be=V(Y.ox+le*(Y.tx-Y.ox),Y.oy+le*(Y.ty-Y.oy)+20*le*(1-le),Y.os+le*(Y.ts-Y.os));be&&(A(rt,be[0],be[1],be[2]*.24),A("#ff7821",be[0],be[1],be[2]*.17))}pe.wreck=Y.wreck,pe.det=Y.det,pe.use=Y.use}for(let Y=Se.length-1;Y>=0;Y--){let pe=Se[Y],le=pe.t+=ae,be=pe.kind===3?4:pe.kind===2?.65:2.2;if(le>be){Se.splice(Y,1);continue}let we=V(pe.x,pe.y,pe.s);if(!we)continue;let[Me,it,Te]=we;if(!(Me<-6*Te||Me>d+6*Te||Te>v*.5)){if(l.save(),l.translate(Me,it),l.scale(Te,Te),l.globalAlpha=Be((be-le)*1.7,0,1),pe.kind===2)l.beginPath(),l.ellipse(0,0,22*le,4*le,0,0,cr*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let Oe=0;Oe<16;Oe++){let Ze=(1+ni(23*Oe))*fi(1,.2+4*le),Je=po(Oe*2.4)*Ze*1.2,Ce=-Ze*(1+.6*Gt(Oe))-le*2,Ve=l.createRadialGradient(Je,Ce,0,Je,Ce,Ze*1.8);!pe.kind&&le<.5+.18*ni(Oe)?(Ve.addColorStop(0,"#fffadc"),Ve.addColorStop(.38,"#ffb911"),Ve.addColorStop(.72,"#fc4300bd")):(Ve.addColorStop(0,"#26242bd9"),Ve.addColorStop(.51,"#504b49b3")),Ve.addColorStop(1,"#52453700"),A(Ve,Je,Ce,Ze*1.8)}if(pe.driver){l.translate(6*le,-1.3-Sn(0,le*(10-6*le))),l.rotate(le*6),R(rt,.36,0,-.3,0,.37),A(Vt,0,-.57,.22);for(let Oe of[-1,1])R(rt,.145,0,-.21,Oe*.52,-.36,Oe*.73,.06),R(pn,.18,0,.27,Oe*.32,.61,Oe*.46,1.02)}}l.restore()}}}let nt=[[-.66,-1.045],[0,-.962],[.66,-1.045]],k=[[0,-1.77],...nt.map(([N,ae])=>[N+.42,ae-.101])],D=N=>N<=0?0:N>=1?1:N*N*(3-2*N),ne;function W(){let N=document.createElement("canvas");N.width=N.height=80;let ae=N.getContext("2d");for(let Y=0;Y<23;Y++){let pe=19+ni(Y+631)*42,le=19+ni(Y+622)*42,be=9+ni(Y+618)*10,we=ae.createRadialGradient(pe,le,0,pe,le,be);we.addColorStop(0,le<35?"#534e47ae":"#151418d4"),we.addColorStop(.58,"#27242675"),we.addColorStop(1,"#211d1f00"),ae.fillStyle=we,ae.fillRect(pe-be,le-be,be*2,be*2)}return N}function j(N){let ae=N>1?.065:0,Y=L(-.14,.145,...N>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);C(Y,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-ae,-.16,.126,-.237,.126,-.29,.067),R("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let pe=-1;pe<=1;pe++){let le=.066*pe;R(rt,.043,-.159,le-.014,.141,le-.014),R(Vt,.011,-.135,le+.01,.153,le+.01)}for(let pe of[-1,1]){b(N>1?"#71351a":"#0a3583",.206*pe-.024,-.101,.048,.202);for(let le of[-.075,.075])A(ti,.206*pe,le,.015)}N&&(A("#20141180",-.127,.007,.074,.063),R("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),R(ti,.012,-.2,-.13,-.098,-.03,-.138,.025))}let $=[[.72,.81,-.25],[.65,.76,-.49],[.78,.84,-.53],[[.72,.76,-.65],[.84,.88,-.11],[1,1,0],[.81,.84,-.22],[.84,.88,-.11]]],Ae=[.72,.76,-.145],_e=(N,ae)=>N.services?.[ae.i]??(ae===E?N.service:null),Ee=[];function K(N){for(let ae of N.list){let Y=_e(N,ae);if(!Y||ae.out||ae.reboot){Ee[ae.i]=null;continue}let pe=Ee[ae.i];(!pe||pe.job!==Y)&&(pe=Ee[ae.i]={job:Y,panels:Y.damage.map(le=>({previous:le,lost:-10,fixed:-10}))});for(let le=0;le<3;le++){let be=pe.panels[le],we=Y.damage[le];we>=24&&be.previous<24&&(be.lost=Y.clock),we<be.previous&&(be.fixed=Y.clock),be.previous=we}}}function re(N,ae,Y){let{clock:pe,damage:le}=N,[be,we,Me]=M?Ae:n===3?$[3][ae.model]:$[n],it=ae!==E&&Y*be<17;l.save(),l.translate(0,Me),l.scale(be,we);for(let Te=0;Te<3;Te++){let[Oe,Ze]=nt[Te],Je=le[Te],Ce=Ee[ae.i].panels[Te],Ve=Te===0?-1:1,tt=Je>=24?4:Je>=16?3:Je>=8?2:Je?1:0,ct=pe-Ce.fixed,at=pe-Ce.lost;l.save(),l.translate(Oe,Ze),l.lineJoin="round";let F=N.active&&N.panel===Te;if(b("#07101b",-.311,-.153,.622,.306),F||ct<.29){let te=ct<.29?"#78ffbf":"#ffbd40";for(let ue of[-1,1])R(te,.034,ue*.2,-.16,ue*.315,-.16,ue*.315,.16,ue*.2,.16)}if(it){if(tt<4&&b(tt>1?pn:Vt,-.27,tt===3?-.26:-.11,.54,.22),tt>=2){ne??=W();let te=(pe+5+Te*.31+ae.i*.17)%1;l.globalAlpha=.3+.16*(tt-2),l.drawImage(ne,-.5+Ve*te*.3,-.85-te*.64,1,1)}l.restore();continue}if(tt>=2){for(let te=-2;te<=2;te++)b(pn,.084*te-.024,-.126,.048,.248);R("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),R("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),A("#ff5c1488",0,0,.126+.03*Gt(pe*19),.084)}if(tt<4){l.save();let te=tt===3;l.translate(0,(te?-.144:tt===2?-.042:0)-.09*Sn(0,1-ct/.18)**2),l.rotate(Ve*(te?.46+.082*Gt(pe*27):tt===2?.108:0)),j(tt),l.restore()}if(tt>=2){ne??=W();let te=.64+fi(1,ae.v/67)*.52;for(let ue=0;ue<9;ue++){let me=(pe*te+8+ue/9+Te*.31+ae.i*.17)%1,se=.32+me*(.67+.21*tt),Ue=(M?-.81-fi(2,ae.v*.037):Te===1?-.33:Ve*.5)*me;l.save(),l.globalAlpha=(.176*(tt-1)+.08)*(1-me)**1.12,l.translate(Ve*.196+Ue+me*.13*Gt(ue*32+pe*6),-.055-me*(.91+tt*.32)),l.rotate(ue*5.1+me*.8),l.drawImage(ne,-se/2,-se/2,se,se),l.restore()}}if(at>=0&&at<.84){l.save(),l.globalAlpha=fi(1,(.84-at)*6),l.translate(Ve*at*(Te===1?1.75:2.7),at*(6.3*at-3.8)),l.rotate(at*12*Ve);let te=1+at*1.6;l.scale(te,te*po(at*16)),j(3),l.restore();for(let ue=0;ue<4;ue++){let me=at*(ue+1)*1.65;A(Vt,Ve*me*.8,at*at*7-me,.028)}}l.restore()}N.active&&!ae.done&&xe(N),l.restore()}function xe({elapsed:N,travel:ae,panel:Y,hit:pe,from:le}){let[be,we]=k[le+1],[Me,it]=k[Y+1],Te=D(ae),Oe=Me-be,Ze=it-we,Je=le===-1?5:3,Ce=ae*Je,Ve=Gt(Ce*2*cr)*.024,tt="#144dcc",ct="#eff7ff";l.save(),l.translate(be+Oe*Te,we+Ze*Te),l.scale(.85,1),l.lineJoin=l.lineCap="round",A("#07102488",0,0,.44,.105);for(let se of[-1,1])for(let Ue of[-1,1]){let He=se*Ue>0?.5:0,Ke=En(Ce-He),$e=(Ce-He-Ke)/.43,ht=Ke<=0?0:Ke===Je?1:D((Ke+He-.29)/Je),yt=Ke<0?0:Ke>=Je-1?1:D((Ke+He+.71)/Je),ut=ht+(yt-ht)*D($e)-Te,Et=Ke>=0&&Ke<Je&&$e<1?.085*Gt(cr*$e)**2:0,Bt=fi(Ue*(.36+.061*se)+ut*Oe,(1.31-be-Oe*Te)/.85),nn=.096*se+ut*Ze-Et,Yt=Ue*.386+ut*Oe*.4,Ot=-.21+se*.069-Et*.55+pe*.029,pt=[Ve,-.136,Yt,Ot,Bt,nn];R(rt,.085,...pt),R(se<0?pn:Vt,.044,...pt),R(se<0?Vt:ct,.042,Yt,Ot,Yt*.5+Bt*.5,(Ot+nn)*.5),A(pn,Yt,Ot,.052),A(ct,Yt,Ot,.027),A(rt,Bt,nn,.068,.033),A(Vt,Bt,nn-.018,.053,.02)}let at=.048*pe+.008*Gt(N*12),F=.268+.042*Gt(N*16),te=N%1.4;R(rt,.022,.117,-.2,F,-.63+at);let ue=te<.14||te>.24&&te<.35;ue&&A("#ff520063",F,-.63+at,.094),A(ue?"#ff4d08":"#611d11",F,-.63+at,.041),ue&&A("#fff6ad",F,-.64+at,.022),l.save(),l.translate(Ve,at),l.rotate(Ve*3),b(rt,-.142,-.27,.284,.208),b(tt,-.116,-.246,.232,.153),I("42",0,-.112,.142,ct);let me=L(-.467,-.23,ct,"#b9d3ec","#44546b");R(rt,.25,-.114,-.341,.114,-.341),R(me,.21,-.114,-.35,.114,-.35),R(tt,.053,-.163,-.433,.163,-.433);for(let se of[-1,1]){let Ue=se*.098,He=-.323;A(rt,Ue,He,.099),A("#56f1ff",Ue,He,.066),A("#041023",Ue,He,.042),A(ct,Ue-.022,He-.019,.017)}if(l.restore(),R(rt,.077,.13,-.18,.26,-.13,.172,.082),R(ct,.041,.13,-.18,.26,-.13,.172,.082),A(tt,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*pe),l.rotate(.97-1.24*pe),R("#663712",.06,.05,0,-.307,0),R("#ecbe7e",.038,.05,0,-.307,0),R("#10121a",.175,-.307,-.05,-.307,.05),R("#363b48",.139,-.307,-.051,-.307,.051),A("#171822",-.307,-.091,.082,.041),A(tt,0,0,.065),A(ct,0,-.023,.039,.023),l.restore(),pe>.88){for(let se=0;se<7;se++){let Ue=se*.94,He=.11+.11*ni(se+En(N*24));R(se%2?ti:"#ff9c19",.025,-.5,.1,-.5+He*po(Ue),.1+He*Gt(Ue))}A("#fff6c0",-.5,.1,.066)}l.restore()}function qe(N,ae){let[Y,pe,le]=V(N.x,N.y,N.s),be=tg[N.model],we=Ie(N.x,N.s),Me=V(N.x,we,N.s);if(Y<-4*le||Y>d+4*le||pe<0||pe>v+4*le)return;l.save(),l.translate(...Me.slice(0,2)),l.scale(le,le),l.globalAlpha=Be(.71-(N.y-we)*.11,.1,.7),A("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(Y,pe),l.scale(le,le);let it=Be(N.roll,-.28,.28),Te=N.model===2?.21:N.model===1||N.model===3?-.12:0,Oe=Be((N.vx/Sn(8,N.v)-y)*.58,-.33,.33),Ze=.27*N.land*Gt(N.land*14)+.025*Gt(N.s*1.9)-fi(.13,N.air*.7);for(let Ce of[-1,1]){l.save(),l.translate(Ce*1.24,-.53-it*Ce),l.rotate(-it*.55),b(rt,-.34,-.45,.68,.96),b(pn,-.24,-.47,.49,.95);for(let Ve=0;Ve<10;Ve++){let tt=-.46+(N.s*.78+Ve*.1)%.98;C("#1a1a1e",-.35,tt,0,tt+.06,.35,tt,.35,tt+.064,0,tt+.117,-.35,tt+.064),R("#5f554a",.012,-.3,tt,0,tt+.06,.3,tt)}b("#c8995d6b",.26,-.41,.035,.82),l.restore(),R(rt,.083,Ce*.35,-.45,Ce*1.29,-.51-it*Ce,Ce*.67,-1.05),R(Vt,.033,Ce*.35,-.47,Ce*1.29,-.53-it*Ce),R(rt,.118,Ce*1.2,-.58-it*Ce,Ce*.76,-1.25+Ze);for(let Ve=0;Ve<7;Ve++){let tt=Ve/7;R(Ve%3?s(N):Vt,.044,Ce*(1.14-.44*tt),-.58-it*Ce*(1-tt)-tt*(.65-Ze),Ce*(1.25-.44*tt),-.65-it*Ce*(1-tt)-tt*(.65-Ze))}}if(l.translate(0,Ze),l.rotate(-it),n&&r){De(N,le,Oe,n===1?-2.49:n===2?-2.02:N.model===0?-2.67:-2.31),o(N,!1),ae&&re(ae,N,le);for(let Ce of[-1,1]){let Ve=Ce*(n===1?.46:n===2?.164:.68);if(N.boost&&(C("#51e9ff",Ve-.09,-.81,Ve,.04+Gt(N.s)*.08,Ve+.09,-.81),C(ti,Ve-.05,-.81,Ve,-.32,Ve+.05,-.81)),N.ram>1.34&&N.dir===Ce){let tt=Ce*(1+2.6*Gt((1.8-N.ram)*6.82));b(pn,0,-.89,tt,.16),b(be,tt-.19,-1.1,.38,.62)}}l.restore();return}let Je=-1.88-Te;De(N,le,Oe,Je-.07),b(rt,-.88,-1.17,1.76,.74),C(be,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),C("#112934",-.83,-1.27,Oe-.69,Je,Oe+.69,Je,.83,-1.27),C("#275063",Oe-.67,Je,Oe+.4,Je,-.78,-1.28);for(let Ce of[-1,1])if(R(rt,.1,.86*Ce,-1.13,Oe+Ce*.68,Je),R(rt,.065,-.66*Ce,-1.25,Oe+Ce*.62,Je),R(Vt,.019,.89*Ce,-1.21,Oe+.71*Ce,Je),b(rt,Ce*.83-.2,-1.15,.4,.22),b("#ff2312",Ce*.83-.16,-1.11,.32,.105),b("#ffc477",Ce*.83-.14,-1.1,.25,.026),A(Vt,Ce*.6,-.71,.133),A(rt,Ce*.6,-.71,.097),N.boost&&(C("#51e9ff",Ce*.69,-.7,Ce*.6,-.12+Gt(N.s)*.08,Ce*.49,-.7),C(ti,Ce*.65,-.7,Ce*.6,-.32,Ce*.55,-.7)),N.ram>1.34&&N.dir===Ce){let Ve=Ce*(1+2.6*Gt((1.8-N.ram)*6.82));b(pn,0,-.89,Ve,.16),b(be,Ve-.19,-1.1,.38,.62)}b(rt,-.54,-1.23,1.08,.39);for(let Ce=-4;Ce<=4;Ce++)b(Vt,Ce*.107-.014,-1.17,.029,.27);if(b(pn,-.84,-.61,1.68,.102),b(Vt,-.84,-.62,1.68,.028),b(rt,Oe-.82,Je-.12,1.64,.17),b(be,Oe-.8,Je-.099,1.6,.084),[1,3,4].includes(N.model)){for(let Ce of[-1,1])b(Ce===1?pn:rt,Ce*.72,-1.64,.084,.33);b(rt,-1.18,-1.76,2.36,.17),b(be,-1.16,-1.75,2.32,.064)}b("#142535",-.28,-1.62,.56,.34),I(ng[N.model],0,-1.33,.33,ti),R(Vt,.018,-.86,-1.37,-.22,-1.37),R("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Ce of[-1,1]){R(rt,.032,Ce*.49,-.48,Ce*.79,-.78,Ce*1.11,-.78),R(Vt,.025,Ce*.53,-.48,Ce*.83,-.78),b("#e13a09",Ce*.84-.15,-1.04,.29,.032),b(pn,Oe+Ce*.72-.06,Je-.17,.12,.088);for(let Ve=0;Ve<4;Ve++)A(Vt,Ce*(.31+.08*Ve),-.53,.017)}if(R(rt,.022,.82,-1.29,.97,-2.72),C(Ss,.97,-2.72,1.51+Gt(N.s*.54)*.07,-2.49,.94,-2.38),N.model===0||N.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let Ce=L(-.5,.46,"#4f4842","#18181c","#352f2b");A(Ce,0,0,.49);for(let Ve=0;Ve<24;Ve++)l.rotate(cr/12),b(Ve%2?"#242429":"#393736",-.047,-.507,.093,.075);A(pn,0,0,.31),A(rt,0,0,.253);for(let Ve=0;Ve<8;Ve++)l.rotate(cr/4),R(Vt,.023,0,0,0,.227);A("#676157",0,0,.112),A(rt,0,0,.059);for(let Ve of[-1,1])R("#a0804e",.04,-.42,Ve*.41,.42,-Ve*.41);l.restore()}N.hit>.29&&(l.globalAlpha=.3,b("#ff5d0a",-.91,-1.26,1.82,.61)),ae&&(l.globalAlpha=1,re(ae,N,le)),l.restore()}function Xe(N,ae){let[Y,pe,le]=V(N.x,N.y,N.s),be=tg[N.model];l.save(),l.translate(Y,pe),l.scale(le,le),l.rotate(-N.pitch);let we=.42*N.land*Gt(N.land*14);for(let Me of[-1,1]){let it=1.45*Me;R(rt,.12,it,-.58,Me*.62,-1.29+we);for(let Te=0;Te<7;Te++)R(Te%3?s(N):Vt,.06,it-Me*(Te*.11),-.66-Te*(.1-we/7),it-Me*(Te*.11+.11),-.51-Te*(.1-we/7))}l.save(),l.translate(0,we),n&&r?o(N,!0):(C(rt,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),C("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),R(rt,.07,-.59,-1.96,.24,-1.34),C(be,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),C(rt,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),R(Vt,.06,-.91,-.69,.83,-.69),b(be,-.86,-2.09,1.38,.092),b(ti,1.93,-1.2,.209,.122),b(Ss,-1.91,-1.28,.14,.12),R(rt,.026,-1.41,-1.14,-1.55,-2.93),C(Ss,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),I(ng[N.model],-.21,-.94,.41,ti)),De(N,le,0,0),ae&&!N.out&&!N.reboot&&re(ae,N,le),l.restore();for(let Me of[-1,1]){l.save(),l.translate(Me*1.45,-.56+fi(.1,N.air)),l.rotate(N.s*1.7),A(rt,0,0,.58),A(pn,0,0,.47),A(rt,0,0,.41),A(be,0,0,.32),A(rt,0,0,.27);for(let it=0;it<18;it++)l.rotate(cr/9),b("#363338",-.079,-.61,.164,.08),it%2===0&&R(Vt,.028,0,0,0,.26);A(be,0,0,.088),l.restore()}l.restore()}let Ne=[],Qe=[];function ee(N,ae){let Y=N.land>.19&&N.land>(Qe[N.i]||0)+.035;if(Qe[N.i]=N.land,!ae||N.v<2||N.air>.06)return;let pe=ho(N.s-E.s)<16,le=(1-Fi(N.s)*.52)*(.23+N.v/43+ho(N.steer)*.6),be=Y?pe?95:13:En(Yi()+ae*(pe?122:25)*le);for(let we=0;we<be;we++){let Me=Yi()>.5?1:-1,it=pe&&Yi()<.69,Te=(Y?8.8:4.2*le)*Yi(),Oe=N.x+Me*1.23,Ze=N.s-1.38+Yi()*.39;m&&Oe-mt(Ze)>yi(Ze,h)||Ne.push({x:Oe,s:Ze,y:Ie(Oe,Ze)+.15,vx:N.vx*.37+Me*(1+Te),vy:Te*(it?1:.38),vs:M?N.v*(Y?.54:.34)-Yi()*5:-Yi()*3,t:0,r:it?.014+Yi()*.045:.72+Yi()*.66,grit:it})}}function ke(N){let ae=[];for(let Y of Ne){if(Y.t+=N,Y.t>1.24||Y.s<E.s-36||Y.grit&&Y.y<Ie(Y.x,Y.s))continue;Y.x+=Y.vx*N,Y.y+=Y.vy*N,Y.s+=Y.vs*N,Y.vy-=N*(Y.grit?9.81:1.25);let pe=V(Y.x,Y.y,Y.s);if(!pe||Y.s>E.s+164)continue;ae.push(Y);let[le,be,we]=pe,Me=we*(Y.r+(Y.grit?0:Y.t*2.51));be-Me>v||le+Me<0||le-Me>d||(Y.grit?(l.globalAlpha=.8*(1-Y.t/1.24),A("#8a441e",le,be,fi(2.2,Me*.47),fi(1.5,Me*.3))):(l.globalAlpha=(1-Y.t/1.24)**2*(M?.57:.42),l.drawImage(G,le-Me,be-Me,2*Me,2*Me)))}Ne=ae,l.globalAlpha=1}function Ge(N,ae){let Y=Sn(0,N.y-Ie(N.x,N.s));T=fi(d/10.6,v/(7.25+.8*Y)),S=v*(.68-.36*Be(Y/8,0,1)),x=v*.49-Y*T*.29,J();let pe=d/T;for(let le=En(N.s-pe);le<=N.s+pe;le++){let be=V(N.x,Ie(N.x,le),le),we=V(N.x,Ie(N.x,le+1),le+1),Me=(be[1]-we[1])/T,it=Be(Me*1.9,-.75,.75);C("rgb("+En(232+22*it)+","+En(156+38*it)+","+En(75+31*it)+")",be[0]-.6,be[1],we[0]+.6,we[1],we[0]+.6,v,be[0]-.6,v),R("#ffdb8d",2,be[0],be[1],we[0],we[1]);for(let Te=1;Te<16;Te++){let Oe=ni(le+Te*2.16);b(Te%2?"#893d272c":"#ffcd7888",be[0]+Oe*T,be[1]+(we[1]-be[1])*Oe+ni(le*Te*.06)*v*.44,T*.062,1.6)}}if(H){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let le=T*8/512,be=N.s%8*T;l.translate(-be,S),l.scale(le,le*.43),b(H,be/le,0,d/le,(v-S)/(le*.43)),l.restore()}A("#59311d6e",d*.51,S+Y*T,T*2.4,T*.092),Xe(N,ae)}function et(N){let ae=V(N.x,Ie(N.x,N.s),N.s);if(!ae)return;let[Y,pe,le]=ae;if(Y<-le*3||Y>d+le*3||pe<-le*4)return;let be={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[N.kind],we=Be((N.s-E.s)*.014,1,2.5);if(l.save(),l.translate(Y,pe),l.scale(le,le),A("#491c1088",0,.04,1.45,.22),be){b(be+"33",-.49,-6,.98,5),b(rt,-.8,-1.35,1.6,1.35);for(let Me of[-1,1])b(pn,Me*.66-.07,-1.33,.14,1.28),b(be,Me*.49-.035,-1.27,.07,1.16);b(be,-.81,-1.3,1.62,.14),A(rt,0,-2.4*we,.75*we),A(be,0,-2.4*we,.68*we),I({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[N.kind],0,-2.09*we,.87*we,rt)}else{if(N.kind==="tires")for(let Me=0;Me<3;Me++)b(Me===1?"#38373a":rt,-.85,-.36*(Me+1),1.7,.33),A(pn,0,-.36*(Me+1),.85,.079);else if(N.kind==="barrel"){b("#a44129",-.56,-1.24,1.12,1.24),A(pn,0,-1.24,.56,.1);for(let Me of[.3,.93])b(Vt,-.58,-Me,1.16,.09)}else{b("#42342f",-1,-.94,2,.94),b(pn,-.66,-1.22,1,.42);for(let Me=-3;Me<=3;Me++)b(Vt,Me*.19,-.87,.06,.74)}C("#ffc756",0,-2.83*we,.73*we,-1.53*we,-.73*we,-1.53*we),I("!",0,-1.71*we,.91*we,rt)}l.restore()}function ze(N){for(let ae of[-1,1]){let Y=mt(N.s)+ae*rn(N.s),pe=V(Y,Ie(Y,N.s),N.s);if(!pe)continue;let[le,be,we]=pe;b(rt,le-.12*we,be-4*we,.24*we,4*we),b("#ffbb26",le-.65*we,be-4*we,1.3*we,2.3*we);for(let Me of[3.8,3])R(rt,we*.24,le-.54*we,be-(Me-.52)*we,le,be-Me*we),R(rt,we*.24,le,be-Me*we,le+.54*we,be-(Me-.52)*we)}}function Le(N,ae){if(N.t<ae.at||N.t-ae.at>4.35||ae.s<E.s-10||ae.s>E.s+160)return;let Y=da(N,ae),pe=Y.age-1.35,le=V(Y.tx,Y.ty,-Y.tz);if(le){let[Oe,Ze,Je]=le,Ce=2.6*Je;if(Oe+Ce>=0&&Oe-Ce<=d&&Ze<v+2*Je&&Ze>=0){if(l.save(),l.translate(Oe,Ze),pe<0){let Ve=Sn(3,.25*Ce);A("#ff2d144d",0,0,Ce,Ve),l.lineWidth=Sn(2,.07*Je),l.strokeStyle="#ff3d15",l.stroke(),A("#ffe15d22",0,0,Ce*(1-Y.u),Ve*(1-Y.u)),l.strokeStyle="#ffed96",l.stroke();let tt=Sn(Je,10)*(1+.12*Gt(N.t*22));C("#fd3917",0,-2.6*tt,-tt,-.8*tt,tt,-.8*tt),I("!",0,-1.02*tt,1.3*tt,ti)}else{let Ve=Be((3-pe)*2,0,1);l.globalAlpha=Ve,A("#e92e0e93",0,0,Ce,.24*Ce),A("#ffb30e9b",0,0,.8*Ce,.19*Ce);let tt=l.createRadialGradient(0,-.2*Ce,0,0,-.2*Ce,1.35*Ce);tt.addColorStop(0,"#ffdc47ed"),tt.addColorStop(.54,"#ff590698"),tt.addColorStop(1,"#ff440000"),b(tt,-1.35*Ce,-1.55*Ce,2.7*Ce,2.7*Ce);for(let ct=0;ct<22;ct++){let at=N.t*(1.39+ni(ct))+ct*.33,F=at-En(at),te=(ct/21-.5)*1.78*Ce,ue=.12*Ce*Gt(ct*8.91),me=Ce*(1-F)*(.21+.07*ni(ct)),se=(.24+.68*Gt(F*cr)+Sn(0,.31-pe))*Ce,Ue=Gt(ct*6.7+N.t*14)*.16*Ce,He=(Ke,$e,ht)=>{l.beginPath(),l.moveTo(te-$e,ue),l.quadraticCurveTo(te-1.1*$e,ue-.44*ht,te+Ue,ue-ht),l.quadraticCurveTo(te-.2*Ue+1.72*$e,ue-.35*ht,te+$e,ue),l.fillStyle=Ke,l.fill()};He("#ff570aca",me,se),He("#ffce28e8",me*.77,se*.65),He("#fff4cc",me*.55,se*.36),A("#ffe762",te+Ue,ue-se-F*Ce*.5,Sn(.6,.014*Ce))}}l.restore()}}if(pe>=0)return;let be=V(Y.x,Y.y,-Y.z);if(!be)return;let[we,Me,it]=be,Te=Sn(16,it);for(let Oe=5;Oe>=1;Oe--){if(Y.age<Oe*.032)continue;let Ze=da(N,{...ae,at:ae.at+Oe*.032}),Je=V(Ze.x,Ze.y,-Ze.z);Je&&A("#ff782487",Je[0],Je[1],Te*(6-Oe)*.046)}l.save(),l.translate(we,Me),l.scale(Te,Te),A("#ff531950",0,0,.58),A("#ffb52b",0,0,.33),l.rotate(Y.age*15),b(rt,-.135,-.18,.27,.44),b(rt,-.06,-.34,.12,.18),b("#fefae7",-.106,-.067,.212,.18),A("#ff5212",0,-.39,.16,.27),A("#fff9bf",0,-.4,.098,.18),l.restore()}function ot(N,ae){let Y=mt(N.s)+N.d*(rn(N.s)+N.q),pe=V(Y,Ie(Y,N.s),N.s);if(!pe)return;let[le,be,we]=pe;if(!(le<-we*3||le>d+we*3||be<0||be>v+we*5)){if(l.save(),l.translate(le,be),l.scale(-N.d*we,we),N.type===3){let Me=N.hostile?"#f6421b":"#edb536";b(rt,-.061,-4.88,.122,5),C(Me,-.02,-4.84,-1.15,-4.49,-.88,-3.39,-1.17,-2.09,-.02,-2.35),R(rt,.13,-.79,-3.29,-.5,-3.86,-.24,-3.29),N.hostile&&I("!",-.5,-2.67,.77,rt);for(let it=0;it<3;it++)A(rt,0,-.24*it-.15,.54,.15),b(pn,-.47,-.24*it-.24,.92,.055)}else if(f.naturalWidth){let Me=224/(N.type?43:60);if(A("#45241b88",-.25,.018,N.type?1.7:.63,N.type?.21:.093),l.drawImage(f,224*(N.seed%8),224*N.type,224,224,-.5*Me,-.76*Me,Me,Me),N.hostile){let it=ae.throws?.find(Oe=>Oe.s===N.s+3),Te=it?h-it.at:0;if(Te>0&&Te<.68){let Oe=Math.sin((Te/.68)**.65*cr)*1.6;R(rt,.17,.18,-1.48,.18+.69*Gt(Oe),-1.48-.69*po(Oe)),A(pn,.18+.69*Gt(Oe),-1.48-.69*po(Oe),.11,.1)}}}l.restore()}}function vt(N,ae,Y){let pe=Y===3?18:Y===1?13.8:Y===4?7.8:10.25,le=Y===3?2.68:Y===1?6.18:Y===4?3.13:4.15;g=Y===3?fi(d*1.66,v*2.18):fi(d*.89,v*.93)*(1-ae.v*.00155-ae.boost*.041),p=ae.x-pe*y,_=ae.s-pe;let be=Be(ae.pitch,-.25,.24)*.56;w=Sn(ae.y+le-be*pe,Ie(p,_)+1.6),x=v*(Y===3?.75:.787)-(w-ae.y)*g/pe,J(),m&&u.prepare(N,ae,V,d,v);let we=N.list.filter(Te=>!Te.out&&!Te.reboot&&Te.s>_+2.4&&Te.s<E.s+278&&(!Te.done||Te===ae)).sort((Te,Oe)=>Te.s-Oe.s);if(_u(ae.s,N.t,m,(Te,Oe,Ze,Je,Ce,Ve,tt,ct,at)=>{Je>_+2&&we.push({wind:!0,kind:Te,x:Oe,y:Ze,s:Je,alpha:Ce,spin:Ve,w:tt,h:ct,base:at})}),!N.test){for(let Te of Cs[+m].pieces){if(Te.s>ae.s+275)break;Te.s>_+1&&we.push(Te)}for(let Te=ae.cursor;Te<qn.length&&qn[Te].s-ae.s<210;Te++)N.spent.includes(Te)||we.push(qn[Te]);if(!m)for(let[Te,,Oe]of Ui){let Ze=Te-Oe*.57;Ze>ae.s-5&&Ze<ae.s+212&&we.push({kind:"jump",s:Ze})}}we.sort((Te,Oe)=>Te.s-Oe.s),Pe=ho(ae.x-mt(ae.s))>12;let Me=En(ae.s+280),it=de(Me);for(let Te=Me-1;Te>_+.29;Te--){let Oe=Te-ae.s,Ze=Oe>130?8:Oe>60?4:Oe>24?2:1;if(Z<.6&&Oe>32&&(Ze*=2),Te%Ze&&Te!==46&&Te%1e3&&Te%16)continue;let Je=de(Te);for(fe(Te,it,Je,Me),it=Je,Me=Te;we.length&&we[we.length-1].s>=Te;){let Ce=we.pop(),Ve=Ce.kind?210:275;l.globalAlpha=Be((Ve-Ce.s+ae.s)/72,0,1),Ce.wind?c(Ce):typeof Ce.type=="number"?ot(Ce,N):Ce.kind==="jump"?ze(Ce):Ce.kind?et(Ce):qe(Ce,_e(N,Ce)),l.globalAlpha=1}}}function $t(N,ae,Y,pe){n=N.series||0,m=!!N.beach,h=N.t,d=innerWidth,v=innerHeight,Z=z.sample(Y);let le=fi(devicePixelRatio,1.6,2048/d)*Z;(a.width!==En(d*le)||a.height!==En(v*le))&&(a.width=En(d*le),a.height=En(v*le)),l.setTransform(le,0,0,le,0,0),E=ae,M=pe===2,y+=(Math.tan(ae.yaw*.89)-y)*(1-Math.exp(-Y*11)),g=v*.91,l.save(),e&&Fe(N),(N.services||N.service)&&K(N),M?Ge(ae,_e(N,ae)):vt(N,ae,pe);for(let we of N.list)!we.out&&!we.reboot&&(!M||we===ae)&&ho(we.s-ae.s)<125&&ee(we,Y);if(ke(Y),m&&!M&&u.spray(N,ae,Y),N.throws)for(let we of N.throws)Le(N,we);e&&We(N,Y);let be=l.createRadialGradient(d*.5,v*.48,v*.25,d*.5,v*.48,Math.hypot(d,v)*.55);be.addColorStop(0,"#06101d00"),be.addColorStop(1,"#07101c55"),b(be,0,0,d,v),l.restore()}function Ht(){z.reset(),Ee.length=0,ge.length=Se.length=ye=0,y=0,Ne=[],Qe=[],E=null}return{draw:$t,project:O,reset:Ht}}var lp={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function rg(i,e){let t=ig(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let g of Object.keys(lp)){let p=s[g]=new Image;p.src=g+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(g){if(!l.length)for(let R=0;R<8;R++){let A=new Image;A.src="crawl-"+R+".webp?v=17",l.push(A)}let p=r.idx,_=r.time%1.4,w=_<.14||_>.24&&_<.35,x=0;r.deployed&&(r.done&&r.cheer>.05?x=89+Math.floor(r.time*11)%7:r.done?x=95:r.moving?x=o[p]+Math.floor(r.travel*(a[p]-o[p])):x=a[p]+(r.hit>.02?1+Math.round(r.hit*6):w?0:1)),l[Math.floor(x/12)]?.naturalWidth||(x=c);let y=l[Math.floor(x/12)];if(!y?.naturalWidth)return;c=x;let M=innerWidth,E=innerHeight,T=Math.min(Math.max(E,M*9/16),M*1.22),S=T*16/9,b=(M-S)*.5,C=E-T+Math.sin(g.s*.47)*E*.003;n.save(),n.setTransform(n.canvas.width/M,0,0,n.canvas.height/E,0,0),n.drawImage(y,x%3*864,Math.floor(x%12/3)*486,864,486,b,C,S,T),n.restore()}let f=jm(i,r),m=e.sim.list.slice(1),h=null,d=1;function v(g,p,_){let w=r.mode==="eyes",x=r.mode==="drive";if(t.draw({...g,test:!0,list:x?g.list:m},p,_,x?0:4),f()){h=null;return}if(r.crew){r.marks=[],h=null,u(p);return}if(x){r.marks=[],h=null;return}let y=(w?"visor":"unit")+r.idx,M=s[y],E=innerWidth,T=innerHeight,S=Math.max(T,E*9/16),b=S*16/9,C=(E-b)*.5-(w?r.turn*E*.1:0),R=(T-S)*.5+Math.sin(p.s*.47)*T*.003+(w?r.look*T*.9:0);if(r.marks=lp[y].map(([I,L,U])=>[(C+b*I*.01)*100/E,(R+S*L*.01)*100/T,U]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/E,0,0,n.canvas.height/T,0,0),!M.naturalWidth){n.fillStyle="#101820",n.fillRect(E*.34,T*.4,E*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",E/2,T*.4+29),n.restore();return}let A=Math.round(r.hit*5);h!==y&&(d=0,h=y),d=Math.min(1,d+_*9),n.drawImage(M,A%2*800,Math.floor(A/2)*450,800,450,C,R+T*(1-d)*.028,b,S);for(let[I,[L,U]]of r.marks.entries())r.fix[I]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(L*E/100,U*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",L*E/100,U*T/100+6));n.restore()}return{draw:v,replay:t.reset,reset:t.reset}}function sg(i){let e,t,n,r,s,o=!1,a=0,l=1;function c(w){o=!!w,t&&!i&&t.gain.setTargetAtTime(o?0:.69,e.currentTime,.012)}function u(){!i||!i.bus||(e=i.ctx,t=i.bus,s=i.noise)}function f(){if(i){u();return}let w=globalThis.AudioContext||globalThis.webkitAudioContext;if(w){if(!e)try{e=new w({latencyHint:"interactive"});let x=e.createDynamicsCompressor();x.threshold.value=-13,x.knee.value=7,x.ratio.value=7,x.attack.value=.002,x.release.value=.095,t=e.createGain(),t.gain.value=0,t.connect(x).connect(e.destination);let y=(E,T)=>{let S=e.createBuffer(1,Math.round(E*e.sampleRate),e.sampleRate),b=S.getChannelData(0);for(let C=0;C<b.length;C++)b[C]=T(C/b.length);return S};s=y(2,()=>2*Math.random()-1);let M=(E,T)=>{let S=e.createBufferSource(),b=e.createBiquadFilter(),C=e.createGain();return C.gain.value=0,b.frequency.value=T,S.buffer=E,S.loop=!0,S.connect(b).connect(C).connect(t),S.start(),{gain:C.gain,rate:S.playbackRate,cut:b.frequency}};n=M(y(.32,E=>{let T=2*Math.PI*32*E+.105*Math.sin(E*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),r=M(s,830),c(o)}catch{e?.close().catch(()=>{}),e=t=null;return}e.state!=="running"&&e.resume().catch(()=>{})}}function m(w,x,y,M,E,T=0,S=0){if(!e||o||e.state!=="running")return;let b=e.currentTime+S,C=w==="bandpass",R=C?e.createBufferSource():e.createOscillator(),A=C?e.createBiquadFilter():R;C&&(R.buffer=s,R.connect(A)),A.type=w,A.frequency.setValueAtTime(x,b),A.frequency.exponentialRampToValueAtTime(y,b+E);let I=e.createGain(),L=e.createStereoPanner();L.pan.value=T,I.gain.setValueAtTime(0,b),I.gain.linearRampToValueAtTime(M,b+.002),I.gain.exponentialRampToValueAtTime(1e-4,b+E),A.connect(I).connect(L).connect(t),C?R.start(b,Math.random()):R.start(b),R.stop(b+E+.005)}function h(w,x,y,M,E=0,T=0,S=.084){if(!e||o||e.state!=="running")return;let b=e.currentTime+T,C=.965+Math.random()*.07,R=e.createGain(),A=e.createStereoPanner();R.connect(A).connect(t),A.pan.value=E,R.gain.setValueAtTime(1e-4,b),R.gain.linearRampToValueAtTime(S,b+.014),R.gain.exponentialRampToValueAtTime(S*.44,b+M*.68),R.gain.exponentialRampToValueAtTime(1e-4,b+M);for(let I of[1,2.06]){let L=e.createOscillator(),U=e.createGain();U.gain.value=I===1?1:.19,L.type=I===1?"sine":"triangle";let G=L.frequency;G.setValueAtTime(w*I*C,b),G.exponentialRampToValueAtTime(x*I*C,b+.38*M),G.exponentialRampToValueAtTime(y*I*C,b+M),L.connect(U).connect(R),L.start(b),L.stop(b+M+.01)}}function d(w){w==="out"?(m("bandpass",2200,420,.45,.13),h(490,1520,1190,.19,-.14,.042),h(1270,813,1880,.24,.15,.23)):w==="home"?h(1520,760,280,.35,.2):h(570,1040,640,.12,-.22,0,.054)}function v(w=0,x=0){if(!e||e.state!=="running")return;let y=e.currentTime,M=Math.min(1,Math.abs(w)/54);if(!i){let E=.54+1.29*M+.014*Math.sin(21*y)+.009*Math.sin(13*y);n.rate.setTargetAtTime(E,y,.06),n.cut.setTargetAtTime(205+M*610,y,.08),n.gain.setTargetAtTime(.069+.066*M,y,.05),r.cut.setTargetAtTime(460+M*1250,y,.12),r.gain.setTargetAtTime(.019+.245*M,y,.1)}if(x>.025&&y>=a){a=y+.28-.12*x,l*=-1;let E=.32*l,T=.38+.62*x;l>0&&h(620,920+Math.random()*440,490,.142,E,.014,.031*T),m("triangle",380+42*l,1130,.034*T,.175,E),m("bandpass",1220,3300,.094*T,.136,E),m("sine",413,191,.078*T,.088,E,.098),m("bandpass",3800,1840,.17*T,.074,E,.098)}}function g(){let w=.95+.1*Math.random();m("sine",157*w,47,.56,.174),m("bandpass",954,260,.48,.135),m("bandpass",2580,1080,.18,.068,.15);for(let[x,y,M,E]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])m("sine",x*w,x*w*.987,y,M,E);m("bandpass",3900,1560,.094,.079,-.22,.045),h(340,665,420,.1,.16,.073,.037)}function p(w){u();let x=(w-1)*.54;m("bandpass",4600,420,.51,.29,x),m("sawtooth",166,48,.078,.19,x,.024);for(let[y,M]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])m("sine",y,y*.82,.063,.23,x,M),m("bandpass",y*2,y,.21,.09,x,M)}function _(){h(890,1320,880,.112,-.17,.08),h(1080,1980,1680,.218,.15,.19)}return{start:f,update:v,hammer:g,success:_,mute:c,call:d,shear:p}}var{sin:og,cos:y4}=Math;function ag(i){let e=new It,[t,n]=Yn[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,m,h,d,v,g){let p=new lt(new _n(f,m,h),new Mt({color:u,metalness:.62,roughness:.38}));return p.position.set(d,v,g),p.castShadow=p.receiveShadow=!0,e.add(p),p}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new Ft({color:16740373,transparent:!0,depthWrite:!1}),l=new lt(new Gs(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,m){l.visible=m&&f<3,l.scale.setScalar(1+.056*og(u*7)),a.color.setHex(f===3?5701083:m?16757270:16726018),a.opacity=m?.88+.12*y4(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((h,d)=>{h.rotation.y=og(d*4)*(3-f)*.067,h.position.y=.047+.007*(3-f)})}}}var{sin:es,cos:lg,atan:cp,hypot:_4,exp:qu,max:fp,min:up}=Math,Ii=i=>i<=0?0:i>=1?1:i*i*(3-2*i),hp=X;function cg(i){let e=Tp([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=Gu(),r=Yn.map((z,H)=>ag(H)),s=new It;s.add(n.group,...r.map(z=>z.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,m=0,h=0,d=0,v=-1,g=0,p=0,_=0,w=!1,x=-1,y=0,M=0,E=0,T=0,S=0,b=Ep(o,t,i),C=[0,2,1];function R(z=!0){M=0,a=e.t=0,l=c=-10,v=-1,u=f=p=g=S=_=0,w=!1,b.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:z,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),E=-.11,T=-.675,t.s=38,t.hp=19,t.v=25,A(0)}function A(z){z<0||z>2||(M=0,v=-1,o.idx=z,h=E,d=T,m=a,f=.32+_4(Yn[z][0]-.11-E,Yn[z][1]+.36-T)*.71,g=a+f,o.turn=o.look=0)}function I(z){if(z==="demo"){R(!0);return}if(z==="restart"){R(!1);return}if(z==="standby"){R(!1),o.crew=!0,o.loop=1,u=0;return}if(z==="deploy"){if((o.demo||o.done)&&I("standby"),o.crew&&o.deployed){o.deployed=!1,M=0,v=-1,u=0,i.call?.("home");return}o.pilot&&(b.stop(),w=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,x=-1,o.look=o.turn=0,u=1,E=-.13,T=-.34,n.group.rotation.y=0,A(o.fix.findIndex(q=>q<3)),f=1.52,g=a+f,y=a,i.call?.("out");return}if(o.crew&&z!=="pilot"&&z!=="drive")return;if(z==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,b.init(),o.x=E,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&R(!1),o.pilot||b.init(),M=0,v=-1,u=1,b.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){z==="drive"?(b.stop(),o.mode="drive",n.group.visible=!1):z==="camera"?o.mode="eyes":z==="center"?b.center():z==="strike"&&o.mode==="eyes"&&b.strike();return}if(z==="strike"||z==="repair"){if(o.demo&&o.done&&R(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let q=o.fix.findIndex(Z=>Z<3);if(q<0)return;A(q)}M=up(3-o.fix[o.idx],z==="repair"?3:M+1);return}if(z==="drive"){o.crew&&(o.pilot=!0,b.init(),b.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,M=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let H=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}H&&z!=="camera"&&(o.mode="eyes"),z==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(z==="left"||z==="right")&&A((o.idx+(z==="left"?2:1))%3),typeof z=="number"&&o.idx!==z&&A(z)}R();function L(z,H={}){a+=z,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?R(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",_=Ii((a-4.15)/.6)*(1-Ii((a-5.25)/.6)),(S===0&&a>5.72||S===1&&a>8.64)&&(S++,A(C[S]))):_=0;let q=o.mode==="drive",Z=0;if(o.pilot)q||(Z=b.walk(z,H,a,n));else{let O=o.crew&&o.deployed;O&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(A(o.fix.findIndex(De=>De<3)),f=1.06,g=a+f,i.call?.("move")),o.look+=((o.crew?0:H.look||_||0)-o.look)*(1-qu(-z*9)),o.turn+=((o.crew?0:H.turn||0)-o.turn)*(1-qu(-z*8)),u=Be(u+(q?-z:z)*1.38,0,1);let oe=Yn[o.idx],he=Be((a-m)/f,0,1),ve=Ii(he);E=h+(oe[0]-.038-h)*ve,T=d+(oe[1]+.36-d)*ve;let Pe=(!o.crew||O)&&!q&&ve===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,de=O?a>g+.24:o.demo?a>1.79&&a>g+.24:H.hit||M>0;Pe||(v=-1),Pe&&de&&a-l>(O?.62:.354)&&o.fix[o.idx]<3&&v<0&&(v=a),v>=0&&a-v>=.127&&(v=-1,c=l=a,i.hammer(),M=fp(0,M-1),o.fix[o.idx]++,t.hp=up(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(w=!0,x=a));let P=v>=0?.88*Ii((a-v)/.127):1-Ii((a-c)/.276);o.busy=M>0||v>=0,o.hit=P,o.done=w,o.moving=ve<1||u<1,o.label=oe[2],Z=o.moving?1:0;let fe=Ii(u),ge=-.31+(T+.31)*fe,Se=o.mode==="eyes"&&u>.8,ye=.102*(1-Ii((Math.abs(E)-.26)/.13))*(1-Ii((-ge-1.03)/.22)),Fe=Se?1.133+.063*(ge+1.5)+ye+.012*Z*es(24*a):Na(E*fe,ge);n.group.position.set(E*fe,Fe,ge),o.travel=he,o.cheer=O&&o.done?Ii((a-x-.28)*3)*(1-Ii((a-x-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!O&&(Z=0),n.group.visible=u>.015&&(!o.crew||O),n.group.scale.setScalar(fp(.01,fe)),n.update(a,P,Se,Z,o.cheer,{progress:he,dx:oe[0]-.038-h,dz:oe[1]+.36-d})}r.forEach((O,oe)=>O.update(a,o.fix[oe],oe===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,q&&!o.demo?(p=Be(p+(H.steer||0)*z*7,-6.3,6.3),t.v=Be(t.v+(H.gas?10:H.brake?-14:0)*z,12,39)):(p*=qu(-z*1.5),t.v+=(25+2*es(a*.85)-t.v)*(1-qu(-z*1.5))),t.s+=z*t.v,o.distance=up(900,t.s-38);let ie=a%36,J=[p,-4.8,4.8,-4.4],V=[0,-35+ie*6,46-ie*4,28+ie*2];for(let O of e.list){let oe=O.i;O.s=t.s+V[oe],oe&&(O.v=t.v+[0,6,-4,2][oe]),O.x=mt(O.s)+J[oe]+(oe?.36*es(a+oe):0),O.y=Ie(O.x,O.s),O.yaw=cp(Zi(O.s))+(oe||!q?0:(H.steer||0)*.113),O.pitch=cp((Ie(O.x,O.s+1)-Ie(O.x,O.s-1))*.5),O.roll=cp((Ie(O.x+.9,O.s)-Ie(O.x-.9,O.s))*.556),O.vx=O.v*es(O.yaw),O.steer=Be(Zi(O.s+6)-Zi(O.s-6),-.5,.5)}i.update(t.v,Z*(q?0:1))}let U=new hp,G=new hp,B=new hp;function Q(z,H,q){let Z=q.children[0];if(s.parent!==Z&&Z.add(s),Z.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let J=n.group.position;if(o.pilot){let V=es(o.yaw),O=lg(o.yaw),oe=lg(o.pitch);U.set(J.x-.065*V,J.y+.51,J.z+.065*O),G.set(U.x+V*oe,U.y-es(o.pitch),U.z-O*oe)}else U.set(J.x,J.y+.51+.004*es(a*19),J.z+.065),G.set(J.x+.032+.6*o.turn,J.y+.113+.455*o.look,J.z-.382);z.fov=70,z.near=.026}else if(o.crew){let J=o.deployed?Ii((a-y)/1.37):0,V=n.group.position,O=fp(0,.94-z.aspect)*1.85,oe=V.x*J,he=-1.06+(V.z+1.1)*J;U.set(oe-1.43+.38*J+.15*es(a*.71),2.39-.37*J+O*.39,he-3.18+1.4*J-O),G.set(oe*.89,1.43+J*.023,he-.062),z.fov=35+O*7,z.near=.056}else if(o.mode==="drive")U.set(0,3.54,7.4),G.set(0,1.16,-7.8),z.fov=57,z.near=.14;else{let J=o.demo?1-Ii((a-.22)/2.04)+Ii((a-12.1)/2.6):.105,V=es(a*.43)*.27;U.set(-1.71-1.7*J+V,2.03+.58*J,-3.33-2.72*J),G.set(-.075,1.395-.32*J,-1.03+.96*J),z.fov=37,z.near=.074}z.position.copy(Z.localToWorld(U)),H.copy(Z.localToWorld(G)),z.lookAt(H),z.updateProjectionMatrix(),z.updateMatrixWorld(),o.marks=r.map(({part:J})=>(B.set(0,.104,0),J.localToWorld(B).project(z),[(1+B.x)*50,(1-B.y)*50,B.z]))}return{sim:e,p:t,state:o,view:Q,update:L,act:I,bot:n}}var xt=i=>document.getElementById(i),ju=[...document.querySelectorAll(".mark")],fg=[...document.querySelectorAll(".panelButton")],ac=new Set,mo=i=>ac.has(i),eh=sg(),on=cg(eh),Re=on.state,Zu=["Left intake","Nose plate","Right intake"],Ts=!1,pp=!1,mp=!1,xo=!1,As=!1,Ju=new URLSearchParams(location.search),b4=gp(),fr=xp(xt,Re,lc,Ju),vo,$u,Qu=!1,dp=0,Ku=0,Jt=(i,e)=>{xt(i).textContent!==String(e)&&(xt(i).textContent=e)};function lc(){if(!pp){pp=!0,Ts=!0;try{eh.start()}catch{Ts=!1}Jt("sound",Ts?"Sound on":"Sound off")}}function go(){Qu||(Qu=!0,vo=rg(xt("road"),on),vo.reset(),$u?.dispose(),xt("quality").hidden=!0,Jt("renderer","Lite"))}function M4(){if(new URLSearchParams(location.search).has("lite"))return go();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return go();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return go();i.addEventListener("webglcontextlost",go),$u=new Ul({canvas:i,context:e,antialias:!1,alpha:!1}),$u.setSize(innerWidth,innerHeight,!1),vo=Km(xt("road"),$u,on),vo.reset(on.sim)}catch{go()}}function Tn(i){lc(),As=!1,Re.crew&&i==="reset"?on.act("standby"):Re.crew&&i==="cycle"?on.act("drive"):Re.pilot&&i==="reset"?(on.act("restart"),on.act("pilot")):Re.pilot&&typeof i=="number"?on.act("strike"):i==="try"||i==="reset"?(on.act("restart"),on.act("camera"),i==="try"&&on.act("repair")):i==="cycle"?on.act(Re.mode==="drive"?"camera":"drive"):typeof i=="number"?(Re.mode==="drive"&&on.act("camera"),on.act(i),on.act("repair")):on.act(i),Jt("status",i==="demo"?"Replaying demo":i==="cycle"&&Re.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+Zu[Re.idx]:"Switching view")}xt("sound").onclick=()=>{if(!pp){lc();return}Ts=!Ts,eh.mute(!Ts),Jt("sound",Ts?"Sound on":"Sound off")};xt("deploy").onclick=()=>Tn("deploy");xt("pilot").onclick=()=>Tn("pilot");xt("replay").onclick=()=>Tn("demo");xt("reset").onclick=()=>Tn("reset");xt("eye").onclick=()=>Tn("camera");xt("exit").onclick=()=>Tn("cycle");xt("look").onclick=()=>{if(Re.pilot)return Tn("center");lc(),As=!As};var ug=-1/0;xt("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Re.pilot||Re.mode!=="eyes"||Re.done||(i.preventDefault(),ug=performance.now(),Tn("strike"))};xt("primary").onclick=i=>{i.detail&&performance.now()-ug<650||(Re.crew?Tn(Re.done?"standby":"deploy"):Re.pilot?Tn(Re.mode==="drive"?"pilot":Re.done?"drive":"strike"):Re.demo||Re.mode==="drive"&&Re.done?Tn("try"):Re.mode==="drive"?Tn("camera"):Re.done?Tn("drive"):Tn("repair"))};for(let i of[ju,fg])i.forEach((e,t)=>e.onclick=()=>Tn(t));xt("road").onclick=i=>{if(Re.pilot||Re.crew)return;if(Re.demo){Tn("try");return}if(Re.mode==="drive"||Re.done)return;if(As){As=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=Re.idx;for(let[s,[o,a,l]]of(Re.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?Tn(r):Tn("strike")};var Yu={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!Yu[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(ac.add(e),lc(),Re.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&Tn(t);return}if(Re.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&Tn(t);return}Re.mode==="drive"&&["left","right"].includes(Yu[e])||Yu[e]&&Tn(Yu[e])}});addEventListener("keyup",i=>ac.delete(i.code));addEventListener("blur",()=>{ac.clear(),fr.reset()});document.addEventListener("visibilitychange",()=>{mp=document.hidden,eh.mute(mp||!Ts),ac.clear(),fr.reset(),Ku=0});function w4(){let i;try{i=navigator.getGamepads?.()}catch{}let e=b4(i,Re,Tn),t=fr.axes;xo=e.connected;let n=(l,c)=>Number(mo(l))-Number(mo(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:mo("Space")||e.hit,look:mo("KeyW")||mo("ArrowUp")||e.up||As?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||mo("ArrowUp")||e.gas,brake:s>.23||mo("ArrowDown")||e.brake}}function S4(i){let e=fr.enabled;Jt("mode",i?"Manual drive":"Autodrive  /  "+(xo?"Pad online":e?"Touch":"Manual bot")),Jt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=Re.target>=0,n=i?"You have the wheel":Re.done?"Armor restored":Re.notice>0?Re.feedback:Re.label+"  \xB7  "+(t?Re.fix[Re.idx]+"/3  \xB7  In reach":Re.pitch<=.32?"Look down":Re.range<.45?"Step closer":"Follow the orange dots");Jt("status",n),Jt("help",i?e?"Move stick up for gas, down to brake":xo?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Re.done?"Take the wheel or reset to practice again":e?(fr.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":xo?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),Jt("primary",i?"Pilot 42":Re.done?"Drive":"Hammer"),xt("primary").disabled=!1,xt("primary").classList.toggle("armed",t&&!Re.done&&!i),xt("primary").classList.toggle("swing",Re.hit>.48),xt("eye").hidden=xt("stations").hidden=!0,xt("look").hidden=i,xt("exit").hidden=i||Re.done,Jt("look","Center");let r=xt("pointer").style;r.left=50+Re.x*53+"%",r.top=50+Re.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Re.yaw+"rad)",Yn.forEach(([s,o],a)=>{let l=xt("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Re.fix[a]===3?"fixed":a===Re.target?"hot":""}),xt("scope").hidden=i}function T4(){xt("scope").hidden=xt("stations").hidden=xt("eye").hidden=xt("look").hidden=!0,xt("exit").hidden=xt("reset").hidden=!1,xt("primary").disabled=!1;for(let i of ju)i.hidden=!0;Jt("primary",Re.done?"Reset track":Re.deployed?"Recall 42":"Deploy 42"),Jt("exit","Drive"),Jt("view","42   /   Exterior"),Jt("mode","Autodrive  /  "+(Re.deployed?Re.done?"All clear":"Repairing":"Standby")),Jt("status",Re.done?"42  /  Armor restored":Re.deployed?Re.label+"  \xB7  "+(Re.moving?"Crawling":Re.fix[Re.idx]===3?"Repaired":Re.fix[Re.idx]+" / 3 hits"):"42 ready  /  "+(3-Re.fix.filter(i=>i===3).length)+" panels left"),Jt("help",Re.done?"Drive or reset the repair loop":xo?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function A4(){let i=Re.mode==="drive",e=Re.mode==="eyes",t=Re.fix.filter(r=>r===3).length;if(fr.refresh(),document.body.classList.toggle("crew",Re.crew),xt("deploy").hidden=Re.crew||Re.done&&Re.pilot,Jt("pilot","Pilot 42"),Jt("reset","Reset"),xt("pilot").hidden=Re.pilot,xt("layout").hidden=!(Re.pilot&&fr.enabled),xt("quality").href=Re.pilot?"?lite=1&pilot=1"+(fr.enabled?"&layout="+fr.layout:""):Re.crew?"?lite=1&crew=1":"?lite=1",Jt("hp",on.p.hp),Jt("repaired",t+" / 3 repaired"),xt("bar").firstElementChild.style.cssText="width:"+on.p.hp+"%;background:"+(Re.done?"var(--mint)":"var(--orange)"),Jt("mph",Math.round(on.p.v*2.237)),Jt("lap","Loop "+String(Re.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Re.distance)+" / 900 m"),Re.crew){T4();return}if(Re.pilot){xt("reset").hidden=!1,Jt("exit","Drive");for(let r of ju)r.hidden=!0;S4(i);return}xt("scope").hidden=!0;let n=Re.fix[Re.idx]<3?Re.idx:Re.fix.findIndex(r=>r<3);Jt("mode",Re.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),Jt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),Jt("status",Re.done?"Armor restored":i?"You have the wheel":Re.look>.55?"Road ahead":Re.label+"   /   "+(Re.moving?"Moving":Re.fix[Re.idx]===3?"Repaired":Re.fix[Re.idx]+" of 3 strikes")),Jt("help",Re.demo?"Click Start repair to fix the first panel.":i?xo?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Re.done?"All panels repaired. Take the wheel or reset.":xo?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),Jt("primary",Re.demo||i&&Re.done?"Start repair":i?"Pilot 42":Re.done?"Drive":Re.busy?"Repairing\u2026":"Repair "+Zu[n]),xt("primary").disabled=!!(Re.busy&&!Re.demo&&!i&&!Re.done),xt("eye").hidden=i||Re.demo,xt("look").hidden=!e||Re.demo,xt("exit").hidden=i||Re.done||Re.demo,xt("reset").hidden=Re.demo,xt("stations").hidden=Re.demo||i||Re.done,Jt("look",As?"Look down":"Look up"),Jt("eye",e?"Exterior":"Bot view"),Jt("exit","Drive"),xt("primary").classList.remove("armed","swing"),fg.forEach((r,s)=>{r.textContent=Zu[s]+"  "+(Re.fix[s]===3?"\u2713":Re.fix[s]+"/3"),r.className="panelButton "+(Re.fix[s]===3?"fixed":s===Re.idx?"active":""),r.disabled=Re.fix[s]===3}),ju.forEach((r,s)=>{let[o,a,l]=Re.marks?.[s]||[0,0,2];r.hidden=i||Re.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Re.fix[s]===3||Re.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Re.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Re.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+Zu[s]))})}function hg(i){let e=Ku?(i-Ku)*.001:.016;if(Ku=i,!mp){Qu||(dp=e>.18?dp+1:0,(dp>=3||e>1.5)&&go());let t=w4(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);on.update(r,t),n-=r,(Re.wrapped||Re.time<.07)&&(As=!1,vo.replay())}while(n>1e-5);try{vo.draw(on.sim,on.p,Math.min(e,.064),0)}catch(r){if(Qu)throw r;go(),vo.draw(on.sim,on.p,.016,0)}A4(),xt("load").hidden=!0}requestAnimationFrame(hg)}Ju.has("pilot")||Ju.has("layout")?on.act("pilot"):Ju.has("crew")&&on.act("standby");xt("load").querySelector("a").href=Re.pilot?"?lite=1&pilot=1"+(fr.enabled?"&layout="+fr.layout:""):Re.crew?"?lite=1&crew=1":"?lite=1";M4();requestAnimationFrame(hg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
