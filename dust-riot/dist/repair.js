(()=>{function _p(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(d=>d?.connected),a=o.find(d=>/8bitdo|pro 2/i.test(d.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],d=>d.pressed||d.value>.52),u=d=>c[d]&&!i[d],f=t(a?.axes[0]),m=t(a?.axes[1]),h=t(a?.axes[2]),g=t(a?.axes[3]),v=c[14]?-1:c[15]?1:f,p=c[12]?-1:c[13]?1:m;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=v<-.65,c[18]=v>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:v,dy:p,pan:h,tilt:g,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function bp(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let p of u)p();a=null}for(let[p,d,_]of[["walk","dx","dy"],["aim","pan","tilt"]]){let b=function(){y=null,c[d]=c[_]=0,x.style.transform=""},E=function(T){if(y!==T.pointerId)return;let w=M.getBoundingClientRect(),S=w.width*.36,A=T.clientX-w.left-w.width/2,I=T.clientY-w.top-w.height/2,C=S/Math.max(S,Math.hypot(A,I));c[d]=A*C/S,c[_]=I*C/S,x.style.transform="translate("+A*C+"px,"+I*C+"px)"},M=i(p),x=M.firstElementChild,y;u.push(b),M.onpointerdown=T=>{y==null&&(T.preventDefault(),t(),y=T.pointerId,M.setPointerCapture?.(y),E(T))},M.onpointermove=E,M.onpointerup=M.onpointercancel=M.onlostpointercapture=T=>{T.pointerId===y&&b()}}let m=i("road");m.onpointerdown=p=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:p.pointerId,x:p.clientX,y:p.clientY},m.setPointerCapture?.(p.pointerId))},m.onpointermove=p=>{if(a?.id!==p.pointerId)return;let d=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(p.clientX-a.x)*d,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(p.clientY-a.y)*d)),a.x=p.clientX,a.y=p.clientY},m.onpointerup=m.onpointercancel=m.onlostpointercapture=p=>{a?.id===p.pointerId&&(a=null)};function h(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],h();try{localStorage.setItem("dust.repair.layout",o)}catch{}},h();let g="";function v(){let p=e.pilot?e.mode:"guided";g!==p&&(f(),g=p,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",p==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=p==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:v,reset:f,enabled:l,get layout(){return o}}}function xi(i,e){return 7+3.55*Math.sin(i*.013-e*.74+.6*Math.sin(i*.021+e*.22))+1.36*Math.sin(i*.047+e*1.09+1.1)+.64*Math.cos(i*.103-e*1.63)+.37*Math.sin(i*.28+e*1.52)}var _o=(i,e)=>-.055*xi(i,e),fc=`
 float swash(float s,float t){
  return 7.+3.55*sin(s*.013-t*.74+.6*sin(s*.021+t*.22))+
   1.36*sin(s*.047+t*1.09+1.1)+.64*cos(s*.103-t*1.63)+.37*sin(s*.28+t*1.52);
 }
 float waterY(float s,float t){return -.055*swash(s,t);}
`;function Mg(i){let e=[347,1644,2303,3444,4754,5328,6388,7691,8526,9422,10770,11431],t=[];function n(r,s,o,a=!1){t.push({s:r,d:i?-1:s,n:o,hostile:a,seed:r*13+(s>0?1:0)})}n(22,-1,5),i||n(35,1,5),n(78,1,4),n(185,-1,5);for(let r=0;r<12;r++){let s=r*1e3,o=r%2?-1:1;r&&n(s+112,o,4);let a=r%3!==1;n(a?e[r]-3:s+321+r*79%127,-o,4+r%3,a),n(a?s+630+r*47%125:e[r]-3,o,3+r%4,!a),n(s+978,-o,6),i||n(s+965,o,4)}return t.sort((r,s)=>r.s-s.s)}var Ps=[!1,!0].map(i=>{let e=Mg(i),t=[];for(let n of e){let{s:r,d:s,n:o,seed:a}=n;for(let l=0;l<o;l++)t.push({type:0,s:r+l*1.65,d:s,q:1.95+.45*Math.sin(l*17+a),seed:a+l,hostile:n.hostile&&!l});t.push({type:1,s:r-2.6,d:s,q:2.9,seed:a}),o>4&&t.push({type:1,s:r+o*1.65+1,d:s,q:2.75,seed:a+3}),t.push({type:3,s:r-.97,d:s,q:1.21,seed:a,hostile:n.hostile})}for(let n=0;n<147;n++){let r=62+n*81+n*17%31;e.some(s=>r>=s.s-8&&r<=s.s+16)||Math.abs(r-1e3*Math.round(r/1e3))<9||t.push({type:2,s:r,d:i||n%2?-1:1,q:1.72+n*23%14*.37,seed:n})}return{camps:e,pieces:t.sort((n,r)=>n.s-r.s),ambushes:e.filter(n=>n.hostile)}});var wg=["twin","heavy","rocket","twin","heavy"],Ar=i=>wg[i]||"twin";var Mp=i=>Ar(i.model)==="rocket"?1:36;function Va(i){return Ar(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var Sg=.127;var W4=.62+Sg;var Sp=[.521,.772,1.877,.688,1.892,1.33,.68],Tg=[.353,.624,1.952,.63,1.963,1.01,.79],Ag=[.545,1.012,1.95,.842,1.952,1.4,.65],Eg=[.521,.958,2.062,.937,2.065,1.39,.91],Tp=[.57,.816,1.963,.665,1.982,1.61,.79];function is(i,e,t,n,r,s){let o=Math.cos(n),a=Math.sin(n),l=e-i*(o*1.123-a*1.48),c=t+i*(a*1.123+o*1.48),u=[0,e-i*(.021*o+.279*a),t+i*(.021*a-.279*o)],f=[[-.448*i,e,t],u,[.448*i,e,t]];return{size:i,offset:[0,l,c],angle:n,points:f,roof:r,tail:s}}var Cg=is(.78,1.109,-1.421,.061,2.36,Sp),Rg=is(.78,1.041,-1.421,.199,2.21,Sp),Ig=is(.69,1.354,-1.423,.222,2.48,Tg),Pg=is(.815,1.115,-1.501,.143,2.1,Ag),wp=is(.86,1.326,-1.506,.088,2.273,Eg),Dg=is(.93,1.217,-1.48,.021,2.168,Tp),Lg=is(.93,1.217,-1.48,.021,2.168,[.595,.88,2.28,.683,2.322,1.12,.695]),Ug=is(1,1.123,-1.48,0,2.1,Tp);function Er(i=3,e=2){return i===0?e===1||e===3?Rg:Cg:i===1?Ig:i===2?Pg:[Lg,wp,Ug,Dg,wp][e]}var uc=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var Fg=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Ap(i){return[i,...Fg.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var bo=[16735235,40959,16759809,16716581,13511935,63642];var Us=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Cp=Ap(Us),zn=12e3;var{sin:xn,cos:Ds,abs:Ha,atan:pM,exp:mM,max:Ng,min:Wa}=Math,Be=(i,e,t)=>Ng(e,Wa(i,t));function rs(i){return i=Be(i,0,1),i*i*(3-2*i)}var Ui=i=>rs(Wa((i-3920)/260,(6110-i)/260)),tn=i=>9.64+.55*xn(i/131)+.32*xn(i/64)+Ui(i)*1.2-.79*rs(Wa((i-6e3)/250,(8050-i)/240)),Ls=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],dc=new Float32Array(zn+1);function Ep(i){if(!i||i===Ls.length-1)return 0;let[e,t]=Ls[i],[n,r]=Ls[i-1],[s,o]=Ls[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Ls.length;i++){let[e,t]=Ls[i-1],[n,r]=Ls[i],s=n-e,o=Ep(i-1)*s,a=Ep(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;dc[l]=t+(r-t)*rs(c)+c*(1-c)*(o*(1-c)-a*c)}}function pt(i){if(i<=0||i>=zn)return 0;let e=Math.floor(i);return dc[e]+(i-e)*(dc[e+1]-dc[e])}var Ji=i=>(pt(i+2)-pt(i-2))*.25,Li=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],hc=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],Xn=[];function Di(i,e,t){Xn.push({s:i,x:pt(i)+e,kind:t})}Di(65,-2.65,"nitro");Di(65,2.65,"shield");for(let i=0;i<Li.length;i++){let[e]=Li[i],t=i%2?1:-1,n=Li[i+1]?.[0]??zn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(Di(e+25,s,hc[i%3]),i%4===2&&Di(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);Di(o,-a,hc[(i+1)%3]),Di(o,a,hc[3+[2,3,1,0,1,3][i%6]])}i+1<Li.length&&r>270&&Di(n-76,-t*(i%4===1?.25:2.8),hc[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;Xn.every(t=>Ha(t.s-e)>14)&&Li.every(t=>Ha(t[0]-e)>22)&&Di(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(Xn.some(r=>Ha(r.s-n)<14)||Li.some(r=>n>=r[0]-13&&n<r[0]+48))){Di(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Di(87,-1.2,"fury");Di(245,0,"fury");var Ga=Xn.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<Ga.length;i++){let e=Math.round((Ga[i]+Ga[i-1])/2);if(!(Ga[i]-Ga[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(Xn.some(r=>Ha(r.s-n)<18)||Li.some(r=>n>=r[0]-15&&n<r[0]+70))){Di(n,0,"fury");break}}}Xn.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var pc=new Float32Array(zn+1);for(let[i,e,t]of Li)for(let n=-t;n<=t;n++)pc[i+n]=e*.5*(1+Ds(n*Math.PI/t));function Bg(i){let e=Math.floor(i);return(i>0&&i<zn?pc[e]+(i-e)*(pc[e+1]-pc[e]):0)+(1-Ui(i))*(3.5*xn(i*.011)+1.3*xn(i*.023)+.28*xn(i*.047))+.19*xn(i*.031)}var oh=!1;function Og(i,e){oh=i.beach=!!e,i.throws=[],i.launched=0;for(let t of i.list)t.y=Re(t.x,t.s);return i}function Re(i,e){let t=i-pt(e),n=Ha(t);if(oh){if(t>=0)return-Wa(.99,t*.055);let g=rs((n-18)/66);return Wa(42,n)*.055+rs(n/12)*(.07*xn(e*.29+i*.43)+.05*xn(e*.087-i*.63))+g*(14+5*xn(i*.103+e*.037)+7*Ds(e*.057-i*.046)+1.8*xn(i*.53+e*.07))}if(n>=240)return 0;let r=1-Ui(e),s=0;if(n<84){s=Bg(e)+r*(t*.019*xn(e*.026)+.067*xn(e*.095+i*.22)+.028*Ds(e*.159-i*.16));let g=rs((n-tn(e)+1.1)/51);if(g&&(s+=g*(13+8*xn(e/48+i/26)+3*xn(i/11+e/17)+6*Ds(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*xn(.024*e-.013*i)+.15*xn(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Ds(e*.052+i*.017),l=.058*i-.019*e+.81*xn(.018*i+.027*e),c=xn(o+.24*Ds(2*o)+.065*xn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=xn(l*.73+xn(o)*1.23),m=1.1-1.09*Math.sqrt(f*f+.018),h=1.7+(.09+.91*r)*(u*(16.8+6.5*Ds(a))+5.2*xn(a*.73)+2.3*xn(.041*i+.023*e)+m*(2.3+2.8*u));return n<84?s+rs((n-20)/64)*(h-s):h*(1-rs((n-120)/120))}var zg=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function kg(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||zg[i],model:n,bot:!e.name,x:s,s:r,y:Re(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:Mp({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Rp(i=[],e=!1){oh=!1;let t=e?1:Be(i.length,2,10),n=Array.from({length:t},(r,s)=>kg(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),Og({t:e?0:-3.2,test:e,list:n,spent:[]},!1)}var{sin:ah,cos:Vg,hypot:lh,abs:Ip,min:Xa,max:fh}=Math,qn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],ch=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function Gg(i,e){let t=ch.findIndex(l=>l[0]>=e),[n,r]=ch[t-1],[s,o]=ch[t],a=Be((.39-Ip(i))*10,0,1)*Be(Xa(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*fh(0,1-Ip(e-.11)*6)}function Pp(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=Xa(2,r+1))}function c(u,f,m,h){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Be(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let g=ah(i.yaw),v=Vg(i.yaw),p=f.dx||0,d=f.dy||0,_=.78*u/fh(1,lh(p,d)),M=Be(i.z+_*(g*p+v*d),-1.66,1.52),x=.58-.16*Be(Xa(M+.44,1.53-M)*3,0,1),y=Be(i.x+_*(v*p-g*d),-x,x),b=Xa(1,lh(y-i.x,M-i.z)/_);i.x=y,i.z=M,i.moving=b>.03,i.notice-=u;let E=y+g*.364+v*.038,T=M-v*.364+g*.038,w=1/0;for(let[S,[A,I]]of qn.entries()){let C=lh(A-E,I-T);i.fix[S]<3&&C<w&&(w=C,i.idx=S)}return i.target=w<=.198&&i.pitch>.32?i.idx:-1,i.label=qn[i.idx][2],i.range=w,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=Xa(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:fh(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*b*ah(24*m)+.003*ah(m*19),h.group.position.set(y,Gg(y,M)+i.bob,M),h.group.rotation.y=-i.yaw,h.group.scale.setScalar(1),h.group.visible=!0,h.update(m,i.hit,!0,b),b}return{init:o,stop:a,center:s,strike:l,walk:c}}var f0=0,Yh=1,u0=2;var Al=1,h0=2,gr=3,tr=0,Vn=1,wt=2,zr=0,ks=1,ui=2,Zh=3,Jh=4,d0=5,hs=100,p0=101,m0=102,g0=103,x0=104,v0=200,y0=201,_0=202,b0=203,Xc=204,qc=205,M0=206,w0=207,S0=208,T0=209,A0=210,E0=211,C0=212,R0=213,I0=214,Sf=0,Tf=1,Af=2,Vs=3,Ef=4,Cf=5,Rf=6,If=7,Pf=0,P0=1,D0=2,kr=0,L0=1,U0=2,F0=3,N0=4,B0=5,O0=6,z0=7;var $h=300,$s=301,Ks=302,ta=303,Df=304,El=306,nn=1e3,us=1001,dr=1002,fi=1003,k0=1004;var Cl=1005;var Nt=1006,Lf=1007;var sn=1008,Kh=1008,nr=1009,jh=1010,Qh=1011,na=1012,Uf=1013,xr=1014,ir=1015,ia=1016,Ff=1017,Nf=1018,ra=1020,ed=35902,td=35899,nd=1021,id=1022,ri=1023,Vo=1026,sa=1027,ki=1028,Bf=1029,Rl=1030,Of=1031;var zf=1033,Il=33776,Pl=33777,Dl=33778,Ll=33779,kf=35840,Vf=35841,Gf=35842,Hf=35843,Wf=36196,Xf=37492,qf=37496,Yf=37808,Zf=37809,Jf=37810,$f=37811,Kf=37812,jf=37813,Qf=37814,eu=37815,tu=37816,nu=37817,iu=37818,ru=37819,su=37820,ou=37821,au=36492,lu=36494,cu=36495,fu=36283,uu=36284,hu=36285,du=36286;var al=2300,Yc=2301,Hc=2302,zh=2400,kh=2401,Vh=2402;var V0=3200,G0=3201;var pu=0,H0=1,rr="",$t="srgb",Gs="srgb-linear",ll="linear",en="srgb";var zs=7680;var Gh=519,W0=512,X0=513,q0=514,rd=515,Y0=516,Z0=517,J0=518,$0=519,Zc=35044,Mt=35048;var sd="300 es",er=2e3,cl=2001;var Nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dp=1234567,il=Math.PI/180,Go=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function od(i,e){return(i%e+e)%e}function Hg(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Wg(i,e,t){return i!==e?(t-i)/(e-i):0}function rl(i,e,t){return(1-t)*i+t*e}function Xg(i,e,t,n){return rl(i,e,1-Math.exp(-t*n))}function qg(i,e=1){return e-Math.abs(od(i,e*2)-e)}function Yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $g(i,e){return i+Math.random()*(e-i)}function Kg(i){return i*(.5-Math.random())}function jg(i){i!==void 0&&(Dp=i);let e=Dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qg(i){return i*il}function e2(i){return i*Go}function t2(i){return(i&i-1)===0&&i!==0}function n2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function i2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function r2(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),m=o((e-n)/2),h=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*f,l*m,a*c);break;case"YZY":i.set(l*m,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*m,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vr={DEG2RAD:il,RAD2DEG:Go,generateUUID:Ur,clamp:At,euclideanModulo:od,mapLinear:Hg,inverseLerp:Wg,lerp:rl,damp:Xg,pingpong:qg,smoothstep:Yg,smootherstep:Zg,randInt:Jg,randFloat:$g,randFloatSpread:Kg,seededRandom:jg,degToRad:Qg,radToDeg:e2,isPowerOfTwo:t2,ceilPowerOfTwo:n2,floorPowerOfTwo:i2,setQuaternionFromProperEuler:r2,normalize:Qt,denormalize:Qi},Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],m=s[o+0],h=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=m,e[t+1]=h,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==m||c!==h||u!==g){let p=1-a,d=l*m+c*h+u*g+f*v,_=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let y=Math.sqrt(M),b=Math.atan2(y,d*_);p=Math.sin(p*b)/y,a=Math.sin(a*b)/y}let x=a*_;if(l=l*p+m*x,c=c*p+h*x,u=u*p+g*x,f=f*p+v*x,p===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],m=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*h-c*m,e[t+1]=l*g+u*m+c*f-a*h,e[t+2]=c*g+u*h+a*m-l*f,e[t+3]=u*g-a*f-l*m-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),m=l(n/2),h=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=m*u*f+c*h*g,this._y=c*h*f-m*u*g,this._z=c*u*g+m*h*f,this._w=c*u*f-m*h*g;break;case"YXZ":this._x=m*u*f+c*h*g,this._y=c*h*f-m*u*g,this._z=c*u*g-m*h*f,this._w=c*u*f+m*h*g;break;case"ZXY":this._x=m*u*f-c*h*g,this._y=c*h*f+m*u*g,this._z=c*u*g+m*h*f,this._w=c*u*f-m*h*g;break;case"ZYX":this._x=m*u*f-c*h*g,this._y=c*h*f+m*u*g,this._z=c*u*g-m*h*f,this._w=c*u*f+m*h*g;break;case"YZX":this._x=m*u*f+c*h*g,this._y=c*h*f+m*u*g,this._z=c*u*g-m*h*f,this._w=c*u*f-m*h*g;break;case"XZY":this._x=m*u*f-c*h*g,this._y=c*h*f-m*u*g,this._z=c*u*g+m*h*f,this._w=c*u*f+m*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],m=n+a+f;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,m=Math.sin(t*u)/c;return this._w=o*f+this._w*m,this._x=n*f+this._x*m,this._y=r*f+this._y*m,this._z=s*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new W,Lp=new pn,bt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],m=n[2],h=n[5],g=n[8],v=r[0],p=r[3],d=r[6],_=r[1],M=r[4],x=r[7],y=r[2],b=r[5],E=r[8];return s[0]=o*v+a*_+l*y,s[3]=o*p+a*M+l*b,s[6]=o*d+a*x+l*E,s[1]=c*v+u*_+f*y,s[4]=c*p+u*M+f*b,s[7]=c*d+u*x+f*E,s[2]=m*v+h*_+g*y,s[5]=m*p+h*M+g*b,s[8]=m*d+h*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,m=a*l-u*s,h=c*s-o*l,g=t*f+n*m+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(r*c-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=m*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hh.makeScale(e,t)),this}rotate(e){return this.premultiply(hh.makeRotation(-e)),this}translate(e,t){return this.premultiply(hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hh=new bt;function ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function K0(){let i=Ho("canvas");return i.style.display="block",i}var Up={};function Wo(i){i in Up||(Up[i]=!0,console.warn(i))}function j0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Fp=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s2(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===en&&(r.r=Fr(r.r),r.g=Fr(r.g),r.b=Fr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(r.r=ko(r.r),r.g=ko(r.g),r.b=ko(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===rr?ll:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:e,whitePoint:n,transfer:ll,toXYZ:Fp,fromXYZ:Np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:en,toXYZ:Fp,fromXYZ:Np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var zt=s2();function Fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ko(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mo,Jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mo===void 0&&(Mo=Ho("canvas")),Mo.width=e.width,Mo.height=e.height;let r=Mo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Mo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fr(t[n]/255)*255):t[n]=Fr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},o2=0,Xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(dh(r[o].image)):s.push(dh(r[o]))}else s=dh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a2=0,ph=new W,Jn=class i extends Nr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=us,r=us,s=Nt,o=sn,a=ri,l=nr,c=i.DEFAULT_ANISOTROPY,u=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=Ur(),this.name="",this.source=new Xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nn:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nn:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=$h;Jn.DEFAULT_ANISOTROPY=1;var kt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],m=l[1],h=l[5],g=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(u-m)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(h+1)/2,y=(d+1)/2,b=(u+m)/4,E=(f+v)/4,T=(g+p)/4;return M>x&&M>y?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=b/n,s=E/n):x>y?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=b/r,s=T/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=E/s,r=T/s),this.set(n,r,s,t),this}let _=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(m-u)*(m-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(f-v)/_,this.z=(m-u)/_,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$c=class extends Nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Jn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Xo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends $c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fl=class extends Jn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends Jn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$i):$i.fromBufferAttribute(s,o),$i.applyMatrix4(e.matrixWorld),this.expandByPoint($i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gc.copy(n.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$i),$i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),xc.subVectors(this.max,qa),wo.subVectors(e.a,qa),So.subVectors(e.b,qa),To.subVectors(e.c,qa),ss.subVectors(So,wo),os.subVectors(To,So),Fs.subVectors(wo,To);let t=[0,-ss.z,ss.y,0,-os.z,os.y,0,-Fs.z,Fs.y,ss.z,0,-ss.x,os.z,0,-os.x,Fs.z,0,-Fs.x,-ss.y,ss.x,0,-os.y,os.x,0,-Fs.y,Fs.x,0];return!mh(t,wo,So,To,xc)||(t=[1,0,0,0,1,0,0,0,1],!mh(t,wo,So,To,xc))?!1:(vc.crossVectors(ss,os),t=[vc.x,vc.y,vc.z],mh(t,wo,So,To,xc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cr=[new W,new W,new W,new W,new W,new W,new W,new W],$i=new W,gc=new pr,wo=new W,So=new W,To=new W,ss=new W,os=new W,Fs=new W,qa=new W,xc=new W,vc=new W,Ns=new W;function mh(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ns.fromArray(i,s);let a=r.x*Math.abs(Ns.x)+r.y*Math.abs(Ns.y)+r.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),u=n.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var l2=new pr,Ya=new W,gh=new W,mr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):l2.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ya,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(gh)),this.expandByPoint(Ya.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rr=new W,xh=new W,yc=new W,as=new W,vh=new W,_c=new W,yh=new W,qo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,t),Rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xh.copy(e).add(t).multiplyScalar(.5),yc.copy(t).sub(e).normalize(),as.copy(this.origin).sub(xh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(yc),a=as.dot(this.direction),l=-as.dot(yc),c=as.lengthSq(),u=Math.abs(1-o*o),f,m,h,g;if(u>0)if(f=o*l-a,m=o*a-l,g=s*u,f>=0)if(m>=-g)if(m<=g){let v=1/u;f*=v,m*=v,h=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;else m=-s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;else m<=-g?(f=Math.max(0,-(-o*s+a)),m=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+m*(m+2*l)+c):m<=g?(f=0,m=Math.min(Math.max(-s,-l),s),h=m*(m+2*l)+c):(f=Math.max(0,-(o*s+a)),m=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+m*(m+2*l)+c);else m=o>0?-s:s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(xh).addScaledVector(yc,m),h}intersectSphere(e,t){Rr.subVectors(e.center,this.origin);let n=Rr.dot(this.direction),r=Rr.dot(Rr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(s=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(s=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-m.z)*f,l=(e.max.z-m.z)*f):(a=(e.max.z-m.z)*f,l=(e.min.z-m.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,t,n,r,s){vh.subVectors(t,e),_c.subVectors(n,e),yh.crossVectors(vh,_c);let o=this.direction.dot(yh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let l=a*this.direction.dot(_c.crossVectors(as,_c));if(l<0)return null;let c=a*this.direction.dot(vh.cross(as));if(c<0||l+c>o)return null;let u=-a*as.dot(yh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,m,h,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,m,h,g,v,p)}set(e,t,n,r,s,o,a,l,c,u,f,m,h,g,v,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=m,d[3]=h,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ao.setFromMatrixColumn(e,0).length(),s=1/Ao.setFromMatrixColumn(e,1).length(),o=1/Ao.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let m=o*u,h=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=m-v*c,t[9]=-a*l,t[2]=v-m*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*u,h=l*f,g=c*u,v=c*f;t[0]=m+v*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=v+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*u,h=l*f,g=c*u,v=c*f;t[0]=m-v*a,t[4]=-o*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=v-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*u,h=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=g*c-h,t[8]=m*c+v,t[1]=l*f,t[5]=v*c+m,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,h=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-m*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+g,t[10]=m-v*f}else if(e.order==="XZY"){let m=o*l,h=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=m*f+v,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*u,t[10]=v*f+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c2,e,f2)}lookAt(e,t,n){let r=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),ls.crossVectors(n,vi),ls.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),ls.crossVectors(n,vi)),ls.normalize(),bc.crossVectors(vi,ls),r[0]=ls.x,r[4]=bc.x,r[8]=vi.x,r[1]=ls.y,r[5]=bc.y,r[9]=vi.y,r[2]=ls.z,r[6]=bc.z,r[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],m=n[9],h=n[13],g=n[2],v=n[6],p=n[10],d=n[14],_=n[3],M=n[7],x=n[11],y=n[15],b=r[0],E=r[4],T=r[8],w=r[12],S=r[1],A=r[5],I=r[9],C=r[13],R=r[2],F=r[6],U=r[10],V=r[14],O=r[3],Q=r[7],k=r[11],G=r[15];return s[0]=o*b+a*S+l*R+c*O,s[4]=o*E+a*A+l*F+c*Q,s[8]=o*T+a*I+l*U+c*k,s[12]=o*w+a*C+l*V+c*G,s[1]=u*b+f*S+m*R+h*O,s[5]=u*E+f*A+m*F+h*Q,s[9]=u*T+f*I+m*U+h*k,s[13]=u*w+f*C+m*V+h*G,s[2]=g*b+v*S+p*R+d*O,s[6]=g*E+v*A+p*F+d*Q,s[10]=g*T+v*I+p*U+d*k,s[14]=g*w+v*C+p*V+d*G,s[3]=_*b+M*S+x*R+y*O,s[7]=_*E+M*A+x*F+y*Q,s[11]=_*T+M*I+x*U+y*k,s[15]=_*w+M*C+x*V+y*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],m=e[10],h=e[14],g=e[3],v=e[7],p=e[11],d=e[15];return g*(+s*l*f-r*c*f-s*a*m+n*c*m+r*a*h-n*l*h)+v*(+t*l*h-t*c*m+s*o*m-r*o*h+r*c*u-s*l*u)+p*(+t*c*f-t*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+d*(-r*a*u-t*l*f+t*a*m+r*o*f-n*o*m+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],m=e[10],h=e[11],g=e[12],v=e[13],p=e[14],d=e[15],_=f*p*c-v*m*c+v*l*h-a*p*h-f*l*d+a*m*d,M=g*m*c-u*p*c-g*l*h+o*p*h+u*l*d-o*m*d,x=u*v*c-g*f*c+g*a*h-o*v*h-u*a*d+o*f*d,y=g*f*l-u*v*l-g*a*m+o*v*m+u*a*p-o*f*p,b=t*_+n*M+r*x+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=_*E,e[1]=(v*m*s-f*p*s-v*r*h+n*p*h+f*r*d-n*m*d)*E,e[2]=(a*p*s-v*l*s+v*r*c-n*p*c-a*r*d+n*l*d)*E,e[3]=(f*l*s-a*m*s-f*r*c+n*m*c+a*r*h-n*l*h)*E,e[4]=M*E,e[5]=(u*p*s-g*m*s+g*r*h-t*p*h-u*r*d+t*m*d)*E,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*d-t*l*d)*E,e[7]=(o*m*s-u*l*s+u*r*c-t*m*c-o*r*h+t*l*h)*E,e[8]=x*E,e[9]=(g*f*s-u*v*s-g*n*h+t*v*h+u*n*d-t*f*d)*E,e[10]=(o*v*s-g*a*s+g*n*c-t*v*c-o*n*d+t*a*d)*E,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*h-t*a*h)*E,e[12]=y*E,e[13]=(u*v*r-g*f*r+g*n*m-t*v*m-u*n*p+t*f*p)*E,e[14]=(g*a*r-o*v*r-g*n*l+t*v*l+o*n*p-t*a*p)*E,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*m+t*a*m)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,m=s*c,h=s*u,g=s*f,v=o*u,p=o*f,d=a*f,_=l*c,M=l*u,x=l*f,y=n.x,b=n.y,E=n.z;return r[0]=(1-(v+d))*y,r[1]=(h+x)*y,r[2]=(g-M)*y,r[3]=0,r[4]=(h-x)*b,r[5]=(1-(m+d))*b,r[6]=(p+_)*b,r[7]=0,r[8]=(g+M)*E,r[9]=(p-_)*E,r[10]=(1-(m+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ao.set(r[0],r[1],r[2]).length(),o=Ao.set(r[4],r[5],r[6]).length(),a=Ao.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ki.copy(this);let c=1/s,u=1/o,f=1/a;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=u,Ki.elements[5]*=u,Ki.elements[6]*=u,Ki.elements[8]*=f,Ki.elements[9]*=f,Ki.elements[10]*=f,t.setFromRotationMatrix(Ki),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=er,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),m=(t+e)/(t-e),h=(n+r)/(n-r),g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===er)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===cl)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=er,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),m=-(t+e)/(t-e),h=-(n+r)/(n-r),g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===er)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===cl)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ao=new W,Ki=new Ct,c2=new W(0,0,0),f2=new W(1,1,1),ls=new W,bc=new W,vi=new W,Bp=new Ct,Op=new pn,Un=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],m=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(At(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Op.setFromEuler(this),this.setFromQuaternion(Op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var ul=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u2=0,zp=new W,Eo=new pn,Ir=new Ct,Mc=new W,Za=new W,h2=new W,d2=new pn,kp=new W(1,0,0),Vp=new W(0,1,0),Gp=new W(0,0,1),Hp={type:"added"},p2={type:"removed"},Co={type:"childadded",child:null},_h={type:"childremoved",child:null},Vt=class i extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Un,n=new pn,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new bt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis(kp,e)}rotateY(e){return this.rotateOnAxis(Vp,e)}rotateZ(e){return this.rotateOnAxis(Gp,e)}translateOnAxis(e,t){return zp.copy(e).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kp,e)}translateY(e){return this.translateOnAxis(Vp,e)}translateZ(e){return this.translateOnAxis(Gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ir.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mc.copy(e):Mc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ir.lookAt(Za,Mc,this.up):Ir.lookAt(Mc,Za,this.up),this.quaternion.setFromRotationMatrix(Ir),r&&(Ir.extractRotation(r.matrixWorld),Eo.setFromRotationMatrix(Ir),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hp),Co.child=e,this.dispatchEvent(Co),Co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p2),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hp),Co.child=e,this.dispatchEvent(Co),Co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,h2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,d2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),m=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Vt.DEFAULT_UP=new W(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=new W,Pr=new W,bh=new W,Dr=new W,Ro=new W,Io=new W,Wp=new W,Mh=new W,wh=new W,Sh=new W,Th=new kt,Ah=new kt,Eh=new kt,Lr=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ji.subVectors(e,t),r.cross(ji);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ji.subVectors(r,t),Pr.subVectors(n,t),bh.subVectors(e,t);let o=ji.dot(ji),a=ji.dot(Pr),l=ji.dot(bh),c=Pr.dot(Pr),u=Pr.dot(bh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let m=1/f,h=(c*l-a*u)*m,g=(o*u-a*l)*m;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Dr.x),l.addScaledVector(o,Dr.y),l.addScaledVector(a,Dr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Th.setScalar(0),Ah.setScalar(0),Eh.setScalar(0),Th.fromBufferAttribute(e,t),Ah.fromBufferAttribute(e,n),Eh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Th,s.x),o.addScaledVector(Ah,s.y),o.addScaledVector(Eh,s.z),o}static isFrontFacing(e,t,n,r){return ji.subVectors(n,t),Pr.subVectors(e,t),ji.cross(Pr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),ji.cross(Pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ro.subVectors(r,n),Io.subVectors(s,n),Mh.subVectors(e,n);let l=Ro.dot(Mh),c=Io.dot(Mh);if(l<=0&&c<=0)return t.copy(n);wh.subVectors(e,r);let u=Ro.dot(wh),f=Io.dot(wh);if(u>=0&&f<=u)return t.copy(r);let m=l*f-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ro,o);Sh.subVectors(e,s);let h=Ro.dot(Sh),g=Io.dot(Sh);if(g>=0&&h<=g)return t.copy(s);let v=h*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Io,a);let p=u*g-h*f;if(p<=0&&f-u>=0&&h-g>=0)return Wp.subVectors(s,r),a=(f-u)/(f-u+(h-g)),t.copy(r).addScaledVector(Wp,a);let d=1/(p+v+m);return o=v*d,a=m*d,t.copy(n).addScaledVector(Ro,o).addScaledVector(Io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},wc={h:0,s:0,l:0};function Ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=od(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ch(o,s,e+1/3),this.g=Ch(o,s,e),this.b=Ch(o,s,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=$t){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Q0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}copyLinearToSRGB(e){return this.r=ko(e.r),this.g=ko(e.g),this.b=ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return zt.workingToColorSpace(Zn.copy(this),e),Math.round(At(Zn.r*255,0,255))*65536+Math.round(At(Zn.g*255,0,255))*256+Math.round(At(Zn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Zn.copy(this),t);let n=Zn.r,r=Zn.g,s=Zn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=$t){zt.workingToColorSpace(Zn.copy(this),e);let t=Zn.r,n=Zn.g,r=Zn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(wc);let n=rl(cs.h,wc.h,t),r=rl(cs.s,wc.s,t),s=rl(cs.l,wc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new rt;rt.NAMES=Q0;var m2=0,Bi=class extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=ks,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==tr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xc&&(n.blendSrc=this.blendSrc),this.blendDst!==qc&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bt=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var An=new W,Sc=new Ke,g2=0,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=ir,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix3(e),this.setXY(t,Sc.x,Sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zc&&(e.usage=this.usage),e}};var hl=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dl=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},x2=0,Fi=new Ct,Rh=new Vt,Po=new W,yi=new pr,Ja=new pr,Ln=new W,mt=class i extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?dl:hl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new bt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,n){return Fi.makeTranslation(e,t,n),this.applyMatrix4(Fi),this}scale(e,t,n){return Fi.makeScale(e,t,n),this.applyMatrix4(Fi),this}lookAt(e){return Rh.lookAt(e),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];yi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ja.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(yi.min,Ja.min),yi.expandByPoint(Ln),Ln.addVectors(yi.max,Ja.max),yi.expandByPoint(Ln)):(yi.expandByPoint(Ja.min),yi.expandByPoint(Ja.max))}yi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ln.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ln));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ln.fromBufferAttribute(a,c),l&&(Po.fromBufferAttribute(e,c),Ln.add(Po)),r=Math.max(r,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new W,l[T]=new W;let c=new W,u=new W,f=new W,m=new Ke,h=new Ke,g=new Ke,v=new W,p=new W;function d(T,w,S){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,S),m.fromBufferAttribute(s,T),h.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),u.sub(c),f.sub(c),h.sub(m),g.sub(m);let A=1/(h.x*g.y-g.x*h.y);isFinite(A)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(A),p.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(A),a[T].add(v),a[w].add(v),a[S].add(v),l[T].add(p),l[w].add(p),l[S].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,w=_.length;T<w;++T){let S=_[T],A=S.start,I=S.count;for(let C=A,R=A+I;C<R;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new W,x=new W,y=new W,b=new W;function E(T){y.fromBufferAttribute(r,T),b.copy(y);let w=a[T];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),x.crossVectors(b,w);let A=x.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,A)}for(let T=0,w=_.length;T<w;++T){let S=_[T],A=S.start,I=S.count;for(let C=A,R=A+I;C<R;C+=3)E(e.getX(C+0)),E(e.getX(C+1)),E(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,h=n.count;m<h;m++)n.setXYZ(m,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let m=0,h=e.count;m<h;m+=3){let g=e.getX(m+0),v=e.getX(m+1),p=e.getX(m+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,h=t.count;m<h;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,m=new c.constructor(l.length*u),h=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let d=0;d<u;d++)m[g++]=c[h++]}return new vt(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let m=c[u],h=e(m,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,m=c.length;f<m;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let m=0,h=f.length;m<h;m++)u.push(f[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xp=new Ct,Bs=new qo,Tc=new mr,qp=new W,Ac=new W,Ec=new W,Cc=new W,Ih=new W,Rc=new W,Yp=new W,Ic=new W,ot=class extends Vt{constructor(e=new mt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Rc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Ih.fromBufferAttribute(f,e),o?Rc.addScaledVector(Ih,u):Rc.addScaledVector(Ih.sub(t),u))}t.add(Rc)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(s),Bs.copy(e.ray).recast(e.near),!(Tc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Tc,qp)===null||Bs.origin.distanceToSquared(qp)>(e.far-e.near)**2))&&(Xp.copy(s).invert(),Bs.copy(e.ray).applyMatrix4(Xp),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,m=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],d=o[p.materialIndex],_=Math.max(p.start,h.start),M=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=_,y=M;x<y;x+=3){let b=a.getX(x),E=a.getX(x+1),T=a.getX(x+2);r=Pc(this,d,e,n,c,u,f,b,E,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let p=g,d=v;p<d;p+=3){let _=a.getX(p),M=a.getX(p+1),x=a.getX(p+2);r=Pc(this,o,e,n,c,u,f,_,M,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],d=o[p.materialIndex],_=Math.max(p.start,h.start),M=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let x=_,y=M;x<y;x+=3){let b=x,E=x+1,T=x+2;r=Pc(this,d,e,n,c,u,f,b,E,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let p=g,d=v;p<d;p+=3){let _=p,M=p+1,x=p+2;r=Pc(this,o,e,n,c,u,f,_,M,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function v2(i,e,t,n,r,s,o,a){let l;if(e.side===Vn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===tr,a),l===null)return null;Ic.copy(a),Ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:i}}function Pc(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ac),i.getVertexPosition(l,Ec),i.getVertexPosition(c,Cc);let u=v2(i,e,t,n,Ac,Ec,Cc,Yp);if(u){let f=new W;Lr.getBarycoord(Yp,Ac,Ec,Cc,f),r&&(u.uv=Lr.getInterpolatedAttribute(r,a,l,c,f,new Ke)),s&&(u.uv1=Lr.getInterpolatedAttribute(s,a,l,c,f,new Ke)),o&&(u.normal=Lr.getInterpolatedAttribute(o,a,l,c,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new W,materialIndex:0};Lr.getNormal(Ac,Ec,Cc,m.normal),u.face=m,u.barycoord=f}return u}var _n=class i extends mt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],m=0,h=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function g(v,p,d,_,M,x,y,b,E,T,w){let S=x/E,A=y/T,I=x/2,C=y/2,R=b/2,F=E+1,U=T+1,V=0,O=0,Q=new W;for(let k=0;k<U;k++){let G=k*A-C;for(let q=0;q<F;q++){let Z=q*S-I;Q[v]=Z*_,Q[p]=G*M,Q[d]=R,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[p]=0,Q[d]=b>0?1:-1,u.push(Q.x,Q.y,Q.z),f.push(q/E),f.push(1-k/T),V+=1}}for(let k=0;k<T;k++)for(let G=0;G<E;G++){let q=m+G+F*k,Z=m+G+F*(k+1),ne=m+(G+1)+F*(k+1),K=m+(G+1)+F*k;l.push(q,Z,K),l.push(Z,ne,K),O+=6}a.addGroup(h,O,w),h+=O,m+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function $n(i){let e={};for(let t=0;t<i.length;t++){let n=js(i[t]);for(let r in n)e[r]=n[r]}return e}function y2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var e1={clone:js,merge:$n},_2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_2,this.fragmentShader=b2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=y2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pl=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new W,Zp=new Ke,Jp=new Ke,kn=class extends pl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Zp,Jp),t.subVectors(Jp,Zp)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(il*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Do=-90,Lo=1,jc=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kn(Do,Lo,e,t);r.layers=this.layers,this.add(r);let s=new kn(Do,Lo,e,t);s.layers=this.layers,this.add(s);let o=new kn(Do,Lo,e,t);o.layers=this.layers,this.add(o);let a=new kn(Do,Lo,e,t);a.layers=this.layers,this.add(a);let l=new kn(Do,Lo,e,t);l.layers=this.layers,this.add(l);let c=new kn(Do,Lo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===er)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),m=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,m,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ml=class extends Jn{constructor(e=[],t=$s,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qc=class extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ml(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _n(5,5,5),s=new yt({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:zr});s.uniforms.tEquirect.value=t;let o=new ot(r,s),a=t.minFilter;return t.minFilter===sn&&(t.minFilter=Nt),new jc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Rt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},M2={type:"move"},Yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&m>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zo=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zc,this.updateRanges=[],this.version=0,this.uuid=Ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ur()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ur()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ii=new W,Jo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$o=class extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uo,$a=new W,Fo=new W,No=new W,Bo=new Ke,Ka=new Ke,t1=new Ct,Dc=new W,ja=new W,Lc=new W,$p=new Ke,Ph=new Ke,Kp=new Ke,vl=class extends Vt{constructor(e=new $o){if(super(),this.isSprite=!0,this.type="Sprite",Uo===void 0){Uo=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xl(t,5);Uo.setIndex([0,1,2,0,2,3]),Uo.setAttribute("position",new Jo(n,3,0,!1)),Uo.setAttribute("uv",new Jo(n,2,3,!1))}this.geometry=Uo,this.material=e,this.center=new Ke(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fo.setFromMatrixScale(this.matrixWorld),t1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),No.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fo.multiplyScalar(-No.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Uc(Dc.set(-.5,-.5,0),No,o,Fo,r,s),Uc(ja.set(.5,-.5,0),No,o,Fo,r,s),Uc(Lc.set(.5,.5,0),No,o,Fo,r,s),$p.set(0,0),Ph.set(1,0),Kp.set(1,1);let a=e.ray.intersectTriangle(Dc,ja,Lc,!1,$a);if(a===null&&(Uc(ja.set(-.5,.5,0),No,o,Fo,r,s),Ph.set(0,1),a=e.ray.intersectTriangle(Dc,Lc,ja,!1,$a),a===null))return;let l=e.ray.origin.distanceTo($a);l<e.near||l>e.far||t.push({distance:l,point:$a.clone(),uv:Lr.getInterpolation($a,Dc,ja,Lc,$p,Ph,Kp,new Ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Uc(i,e,t,n,r,s){Bo.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ka.x=s*Bo.x-r*Bo.y,Ka.y=r*Bo.x+s*Bo.y):Ka.copy(Bo),i.copy(e),i.x+=Ka.x,i.y+=Ka.y,i.applyMatrix4(t1)}var rn=class extends Jn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=fi,u=fi,f,m){super(null,o,a,l,c,u,r,s,f,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qt=class extends vt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oo=new Ct,jp=new Ct,Fc=[],Qp=new pr,w2=new Ct,Qa=new ot,el=new mr,bn=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,w2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oo),Qp.copy(e.boundingBox).applyMatrix4(Oo),this.boundingBox.union(Qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oo),el.copy(e.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(el)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(n),e.ray.intersectsSphere(el)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Oo),jp.multiplyMatrices(n,Oo),Qa.matrixWorld=jp,Qa.raycast(e,Fc);for(let o=0,a=Fc.length;o<a;o++){let l=Fc[o];l.instanceId=s,l.object=this,t.push(l)}Fc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rn(new Float32Array(r*this.count),r,this.count,ki,ir));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dh=new W,S2=new W,T2=new bt,hr=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Dh.subVectors(n,t).cross(S2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Dh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||T2.getNormalMatrix(e),r=this.coplanarPoint(Dh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new mr,A2=new Ke(.5,.5),Nc=new W,Ko=class{constructor(e=new hr,t=new hr,n=new hr,r=new hr,s=new hr,o=new hr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=er,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],m=s[6],h=s[7],g=s[8],v=s[9],p=s[10],d=s[11],_=s[12],M=s[13],x=s[14],y=s[15];if(r[0].setComponents(c-o,h-u,d-g,y-_).normalize(),r[1].setComponents(c+o,h+u,d+g,y+_).normalize(),r[2].setComponents(c+a,h+f,d+v,y+M).normalize(),r[3].setComponents(c-a,h-f,d-v,y-M).normalize(),n)r[4].setComponents(l,m,p,x).normalize(),r[5].setComponents(c-l,h-m,d-p,y-x).normalize();else if(r[4].setComponents(c-l,h-m,d-p,y-x).normalize(),t===er)r[5].setComponents(c+l,h+m,d+p,y+x).normalize();else if(t===cl)r[5].setComponents(l,m,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=A2.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Nc.x=r.normal.x>0?e.max.x:e.min.x,Nc.y=r.normal.y>0?e.max.y:e.min.y,Nc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ds=class extends Bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ef=new W,tf=new W,e0=new Ct,tl=new qo,Bc=new mr,Lh=new W,t0=new W,nf=class extends Vt{constructor(e=new mt,t=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ef.fromBufferAttribute(t,r-1),tf.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ef.distanceTo(tf);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(r),Bc.radius+=s,e.ray.intersectsSphere(Bc)===!1)return;e0.copy(r).invert(),tl.copy(e.ray).applyMatrix4(e0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=h,p=g-1;v<p;v+=c){let d=u.getX(v),_=u.getX(v+1),M=Oc(this,e,tl,l,d,_,v);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(h),d=Oc(this,e,tl,l,v,p,g-1);d&&t.push(d)}}else{let h=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let v=h,p=g-1;v<p;v+=c){let d=Oc(this,e,tl,l,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=Oc(this,e,tl,l,g-1,h,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Oc(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(ef.fromBufferAttribute(a,r),tf.fromBufferAttribute(a,s),t.distanceSqToSegment(ef,tf,Lh,t0)>n)return;Lh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lh);if(!(c<e.near||c>e.far))return{distance:c,point:t0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var n0=new W,i0=new W,Hs=class extends nf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)n0.fromBufferAttribute(t,r),i0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+n0.distanceTo(i0);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jo=class extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},r0=new Ct,Hh=new qo,zc=new mr,kc=new W,Br=class extends Vt{constructor(e=new mt,t=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(r),zc.radius+=s,e.ray.intersectsSphere(zc)===!1)return;r0.copy(r).invert(),Hh.copy(e.ray).applyMatrix4(r0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let m=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=m,v=h;g<v;g++){let p=c.getX(g);kc.fromBufferAttribute(f,p),s0(kc,p,l,r,e,t,this)}}else{let m=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=m,v=h;g<v;g++)kc.fromBufferAttribute(f,g),s0(kc,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function s0(i,e,t,n,r,s,o){let a=Hh.distanceSqToPoint(i);if(a<t){let l=new W;Hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fn=class extends Jn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends Jn{constructor(e,t,n=xr,r,s,o,a=fi,l=fi,c,u=Vo,f=1){if(u!==Vo&&u!==sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:f};super(m,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yl=class extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var _l=class i extends mt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new W,u=new Ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,m=3;f<=t;f++,m+=3){let h=n+f/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Oi=class i extends mt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],m=[],h=[],g=0,v=[],p=n/2,d=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(m,3)),this.setAttribute("uv",new ct(h,2));function _(){let x=new W,y=new W,b=0,E=(t-e)/n;for(let T=0;T<=s;T++){let w=[],S=T/s,A=S*(t-e)+e;for(let I=0;I<=r;I++){let C=I/r,R=C*l+a,F=Math.sin(R),U=Math.cos(R);y.x=A*F,y.y=-S*n+p,y.z=A*U,f.push(y.x,y.y,y.z),x.set(F,E,U).normalize(),m.push(x.x,x.y,x.z),h.push(C,1-S),w.push(g++)}v.push(w)}for(let T=0;T<r;T++)for(let w=0;w<s;w++){let S=v[w][T],A=v[w+1][T],I=v[w+1][T+1],C=v[w][T+1];(e>0||w!==0)&&(u.push(S,A,C),b+=3),(t>0||w!==s-1)&&(u.push(A,I,C),b+=3)}c.addGroup(d,b,0),d+=b}function M(x){let y=g,b=new Ke,E=new W,T=0,w=x===!0?e:t,S=x===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,p*S,0),m.push(0,S,0),h.push(.5,.5),g++;let A=g;for(let I=0;I<=r;I++){let R=I/r*l+a,F=Math.cos(R),U=Math.sin(R);E.x=w*U,E.y=p*S,E.z=w*F,f.push(E.x,E.y,E.z),m.push(0,S,0),b.x=F*.5+.5,b.y=U*.5*S+.5,h.push(b.x,b.y),g++}for(let I=0;I<r;I++){let C=y+I,R=A+I;x===!0?u.push(R,R+1,C):u.push(R+1,R,C),T+=3}c.addGroup(d,T,x===!0?1:2),d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],m=n[r+1]-u,h=(o-u)/m;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ke:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],s=[],o=[],a=new W,l=new Ct;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(At(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(At(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bl=class extends zi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ke){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,h=c-this.aY;l=m*u-h*f+this.aX,c=m*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rf=class extends bl{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let m=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;m*=u,h*=u,r(o,a,m,h)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Vc=new W,Uh=new cd,Fh=new cd,Nh=new cd,_i=class extends zi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Vc.subVectors(r[0],r[1]).add(r[0]),c=Vc);let f=r[a%s],m=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Vc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Vc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(m),h),p=Math.pow(m.distanceToSquared(u),h);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Uh.initNonuniformCatmullRom(c.x,f.x,m.x,u.x,g,v,p),Fh.initNonuniformCatmullRom(c.y,f.y,m.y,u.y,g,v,p),Nh.initNonuniformCatmullRom(c.z,f.z,m.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(c.x,f.x,m.x,u.x,this.tension),Fh.initCatmullRom(c.y,f.y,m.y,u.y,this.tension),Nh.initCatmullRom(c.z,f.z,m.z,u.z,this.tension));return n.set(Uh.calc(l),Fh.calc(l),Nh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function o0(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function E2(i,e){let t=1-i;return t*t*e}function C2(i,e){return 2*(1-i)*i*e}function R2(i,e){return i*i*e}function sl(i,e,t,n){return E2(i,e)+C2(i,t)+R2(i,n)}function I2(i,e){let t=1-i;return t*t*t*e}function P2(i,e){let t=1-i;return 3*t*t*i*e}function D2(i,e){return 3*(1-i)*i*i*e}function L2(i,e){return i*i*i*e}function ol(i,e,t,n,r){return I2(i,e)+P2(i,t)+D2(i,n)+L2(i,r)}var sf=class extends zi{constructor(e=new Ke,t=new Ke,n=new Ke,r=new Ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ke){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ol(e,r.x,s.x,o.x,a.x),ol(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},of=class extends zi{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ol(e,r.x,s.x,o.x,a.x),ol(e,r.y,s.y,o.y,a.y),ol(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},af=class extends zi{constructor(e=new Ke,t=new Ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ke){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lf=class extends zi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cf=class extends zi{constructor(e=new Ke,t=new Ke,n=new Ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ke){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(sl(e,r.x,s.x,o.x),sl(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends zi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(sl(e,r.x,s.x,o.x),sl(e,r.y,s.y,o.y),sl(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ff=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ke){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(o0(a,l.x,c.x,u.x,f.x),o0(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ke().fromArray(r))}return this}},U2=Object.freeze({__proto__:null,ArcCurve:rf,CatmullRomCurve3:_i,CubicBezierCurve:sf,CubicBezierCurve3:of,EllipseCurve:bl,LineCurve:af,LineCurve3:lf,QuadraticBezierCurve:cf,QuadraticBezierCurve3:Ml,SplineCurve:ff});var bi=class i extends mt{constructor(e=[new Ke(0,-.5),new Ke(.5,0),new Ke(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=At(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new W,m=new Ke,h=new W,g=new W,v=new W,p=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,h.x=d*1,h.y=-p,h.z=d*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,h.x=d*1,h.y=-p,h.z=d*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(g)}for(let _=0;_<=t;_++){let M=n+_*u*r,x=Math.sin(M),y=Math.cos(M);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*x,f.y=e[b].y,f.z=e[b].x*y,o.push(f.x,f.y,f.z),m.x=_/t,m.y=b/(e.length-1),a.push(m.x,m.y);let E=l[3*b+0]*x,T=l[3*b+1],w=l[3*b+0]*y;c.push(E,T,w)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let x=M+_*e.length,y=x,b=x+e.length,E=x+e.length+1,T=x+1;s.push(y,b,T),s.push(E,T,b)}this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Dt=class i extends mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,m=t/l,h=[],g=[],v=[],p=[];for(let d=0;d<u;d++){let _=d*m-o;for(let M=0;M<c;M++){let x=M*f-s;g.push(x,-_,0),v.push(0,0,1),p.push(M/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let M=_+c*d,x=_+c*(d+1),y=_+1+c*(d+1),b=_+1+c*d;h.push(M,x,b),h.push(x,y,b)}this.setIndex(h),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xs=class i extends mt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,m=(t-e)/r,h=new W,g=new Ke;for(let v=0;v<=r;v++){for(let p=0;p<=n;p++){let d=s+p/n*o;h.x=f*Math.cos(d),h.y=f*Math.sin(d),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}f+=m}for(let v=0;v<r;v++){let p=v*(n+1);for(let d=0;d<n;d++){let _=d+p,M=_,x=_+n+1,y=_+n+2,b=_+1;a.push(M,x,b),a.push(x,y,b)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var En=class i extends mt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new W,m=new W,h=[],g=[],v=[],p=[];for(let d=0;d<=n;d++){let _=[],M=d/n,x=0;d===0&&o===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let b=y/t;f.x=-e*Math.cos(r+b*s)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),m.copy(f).normalize(),v.push(m.x,m.y,m.z),p.push(b+x,1-M),_.push(c++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let M=u[d][_+1],x=u[d][_],y=u[d+1][_],b=u[d+1][_+1];(d!==0||o>0)&&h.push(M,x,b),(d!==n-1||l<Math.PI)&&h.push(x,y,b)}this.setIndex(h),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kt=class i extends mt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new W,f=new W,m=new W;for(let h=0;h<=n;h++)for(let g=0;g<=r;g++){let v=g/r*s,p=h/n*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(f,u).normalize(),l.push(m.x,m.y,m.z),c.push(g/r),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=r;g++){let v=(r+1)*h+g-1,p=(r+1)*(h-1)+g-1,d=(r+1)*(h-1)+g,_=(r+1)*h+g;o.push(v,p,_),o.push(p,d,_)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ps=class i extends mt{constructor(e=new Ml(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new Ke,u=new W,f=[],m=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(m,3)),this.setAttribute("uv",new ct(h,2));function v(){for(let M=0;M<t;M++)p(M);p(s===!1?t:0),_(),d()}function p(M){u=e.getPointAt(M/t,u);let x=o.normals[M],y=o.binormals[M];for(let b=0;b<=r;b++){let E=b/r*Math.PI*2,T=Math.sin(E),w=-Math.cos(E);l.x=w*x.x+T*y.x,l.y=w*x.y+T*y.y,l.z=w*x.z+T*y.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=t;M++)for(let x=1;x<=r;x++){let y=(r+1)*(M-1)+(x-1),b=(r+1)*M+(x-1),E=(r+1)*M+x,T=(r+1)*(M-1)+x;g.push(y,b,T),g.push(b,E,T)}}function _(){for(let M=0;M<=t;M++)for(let x=0;x<=r;x++)c.x=M/t,c.y=x/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new U2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var _t=class extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Or=class extends Bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uf=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hf=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function F2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},df=class extends qs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case kh:s=e,a=2*t-n;break;case Vh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:o=e,l=2*n-t;break;case Vh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,h=this._weightNext,g=(n-t)/(r-t),v=g*g,p=v*g,d=-m*p+2*m*v-m*g,_=(1+m)*p+(-1.5-2*m)*v+(-.5+m)*g+1,M=(-1-h)*p+(1.5+h)*v+.5*g,x=h*p-h*v;for(let y=0;y!==a;++y)s[y]=d*o[u+y]+_*o[c+y]+M*o[l+y]+x*o[f+y];return s}},pf=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let m=0;m!==a;++m)s[m]=o[c+m]*f+o[l+m]*u;return s}},mf=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gc(t,this.TimeBufferType),this.values=Gc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gc(e.times,Array),values:Gc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new df(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case al:t=this.InterpolantFactoryMethodDiscrete;break;case Yc:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return al;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&F2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Hc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,m=f-n,h=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[m+g]||v!==t[h+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,m=o*n;for(let h=0;h!==n;++h)t[m+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Yc;var ms=class extends Mi{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=al;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}};gf.prototype.ValueTypeName="color";var xf=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}};xf.prototype.ValueTypeName="number";var vf=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)pn.slerpFlat(s,0,o,c-a,o,c,l);return s}},wl=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vf(this.times,this.values,this.getValueSize(),e)}};wl.prototype.ValueTypeName="quaternion";wl.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Mi{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=al;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName="vector";var Wc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},_f=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=c.length;f<m;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},n1=new _f,Qo=class{constructor(e){this.manager=e!==void 0?e:n1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=new WeakMap,bf=class extends Qo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Wc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=zo.get(o);f===void 0&&(f=[],zo.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=Ho("img");function l(){u(),t&&t(this);let f=zo.get(this)||[];for(let m=0;m<f.length;m++){let h=f[m];h.onLoad&&h.onLoad(this)}zo.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),Wc.remove(`image:${e}`);let m=zo.get(this)||[];for(let h=0;h<m.length;h++){let g=m[h];g.onError&&g.onError(f)}zo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wc.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Ys=class extends Qo{constructor(e){super(e)}load(e,t,n,r){let s=new Jn,o=new bf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ea=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sl=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bh=new Ct,a0=new W,l0=new W,Mf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=nr,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;a0.setFromMatrixPosition(e.matrixWorld),t.position.copy(a0),l0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(l0),t.updateMatrixWorld(),Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var c0=new Ct,nl=new W,Oh=new W,Wh=class extends Mf{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),nl.setFromMatrixPosition(e.matrixWorld),n.position.copy(nl),Oh.copy(n.position),Oh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Oh),n.updateMatrixWorld(),r.makeTranslation(-nl.x,-nl.y,-nl.z),c0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(c0,n.coordinateSystem,n.reversedDepth)}},Zs=class extends ea{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Js=class extends pl{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xh=class extends Mf{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tl=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var mn=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var wf=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fd="\\[\\]\\.:\\/",N2=new RegExp("["+fd+"]","g"),ud="[^"+fd+"]",B2="[^"+fd.replace("\\.","")+"]",O2=/((?:WC+[\/:])*)/.source.replace("WC",ud),z2=/(WCOD+)?/.source.replace("WCOD",B2),k2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),V2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),G2=new RegExp("^"+O2+z2+k2+V2+"$"),H2=["material","materials","bones","map"],qh=class{constructor(e,t,n){let r=n||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N2,"")}static parseTrackName(e){let t=G2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);H2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=qh;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yM=new Float32Array(1);function hd(i,e,t,n){let r=W2(n);switch(t){case nd:return i*e;case ki:return i*e/r.components*r.byteLength;case Bf:return i*e/r.components*r.byteLength;case Rl:return i*e*2/r.components*r.byteLength;case Of:return i*e*2/r.components*r.byteLength;case id:return i*e*3/r.components*r.byteLength;case ri:return i*e*4/r.components*r.byteLength;case zf:return i*e*4/r.components*r.byteLength;case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vf:case Hf:return Math.max(i,16)*Math.max(e,8)/4;case kf:case Gf:return Math.max(i,8)*Math.max(e,8)/2;case Wf:case Xf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $f:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case au:case lu:case cu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fu:case uu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hu:case du:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W2(i){switch(i){case nr:case jh:return{byteLength:1,components:1};case na:case Qh:case ia:return{byteLength:2,components:1};case Ff:case Nf:return{byteLength:2,components:4};case xr:case Uf:case ir:return{byteLength:4,components:1};case ed:case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function A1(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function J2(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let m=0;for(let h=1;h<f.length;h++){let g=f[m],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++m,f[m]=v)}f.length=m+1;for(let h=0,g=f.length;h<g;h++){let v=f[h];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var $2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K2=`#ifdef USE_ALPHAHASH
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
#endif`,j2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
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
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cx=`#ifdef USE_IRIDESCENCE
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
#endif`,fx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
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
}`,Ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,Zx=`struct PhysicalMaterial {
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
}`,Jx=`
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sv=`#if defined( USE_POINTS_UV )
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
#endif`,ov=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,av=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`#ifdef USE_MORPHTARGETS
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
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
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
#endif`,yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uv=`float getShadowMask() {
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
}`,Fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$v=`uniform sampler2D t2D;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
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
}`,ny=`#if DEPTH_PACKING == 3200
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
}`,iy=`#define DISTANCE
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
}`,ry=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,xy=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,yy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,by=`#define TOON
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
}`,My=`#define TOON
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
}`,wy=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ay=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:$2,alphahash_pars_fragment:K2,alphamap_fragment:j2,alphamap_pars_fragment:Q2,alphatest_fragment:ex,alphatest_pars_fragment:tx,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:rx,batching_vertex:sx,begin_vertex:ox,beginnormal_vertex:ax,bsdfs:lx,iridescence_fragment:cx,bumpmap_pars_fragment:fx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:dx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:xx,color_vertex:vx,common:yx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:bx,displacementmap_pars_vertex:Mx,displacementmap_vertex:wx,emissivemap_fragment:Sx,emissivemap_pars_fragment:Tx,colorspace_fragment:Ax,colorspace_pars_fragment:Ex,envmap_fragment:Cx,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Ix,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Gx,envmap_vertex:Dx,fog_vertex:Lx,fog_pars_vertex:Ux,fog_fragment:Fx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:Ox,lights_lambert_fragment:zx,lights_lambert_pars_fragment:kx,lights_pars_begin:Vx,lights_toon_fragment:Hx,lights_toon_pars_fragment:Wx,lights_phong_fragment:Xx,lights_phong_pars_fragment:qx,lights_physical_fragment:Yx,lights_physical_pars_fragment:Zx,lights_fragment_begin:Jx,lights_fragment_maps:$x,lights_fragment_end:Kx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:ev,logdepthbuf_vertex:tv,map_fragment:nv,map_pars_fragment:iv,map_particle_fragment:rv,map_particle_pars_fragment:sv,metalnessmap_fragment:ov,metalnessmap_pars_fragment:av,morphinstance_vertex:lv,morphcolor_vertex:cv,morphnormal_vertex:fv,morphtarget_pars_vertex:uv,morphtarget_vertex:hv,normal_fragment_begin:dv,normal_fragment_maps:pv,normal_pars_fragment:mv,normal_pars_vertex:gv,normal_vertex:xv,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:yv,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:bv,iridescence_pars_fragment:Mv,opaque_fragment:wv,packing:Sv,premultiplied_alpha_fragment:Tv,project_vertex:Av,dithering_fragment:Ev,dithering_pars_fragment:Cv,roughnessmap_fragment:Rv,roughnessmap_pars_fragment:Iv,shadowmap_pars_fragment:Pv,shadowmap_pars_vertex:Dv,shadowmap_vertex:Lv,shadowmask_pars_fragment:Uv,skinbase_vertex:Fv,skinning_pars_vertex:Nv,skinning_vertex:Bv,skinnormal_vertex:Ov,specularmap_fragment:zv,specularmap_pars_fragment:kv,tonemapping_fragment:Vv,tonemapping_pars_fragment:Gv,transmission_fragment:Hv,transmission_pars_fragment:Wv,uv_pars_fragment:Xv,uv_pars_vertex:qv,uv_vertex:Yv,worldpos_vertex:Zv,background_vert:Jv,background_frag:$v,backgroundCube_vert:Kv,backgroundCube_frag:jv,cube_vert:Qv,cube_frag:ey,depth_vert:ty,depth_frag:ny,distanceRGBA_vert:iy,distanceRGBA_frag:ry,equirect_vert:sy,equirect_frag:oy,linedashed_vert:ay,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:fy,meshlambert_vert:uy,meshlambert_frag:hy,meshmatcap_vert:dy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:vy,meshphysical_vert:yy,meshphysical_frag:_y,meshtoon_vert:by,meshtoon_frag:My,points_vert:wy,points_frag:Sy,shadow_vert:Ty,shadow_frag:Ay,sprite_vert:Ey,sprite_frag:Cy},et={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},yr={basic:{uniforms:$n([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:$n([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new rt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:$n([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:$n([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:$n([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new rt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:$n([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:$n([et.points,et.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:$n([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:$n([et.common,et.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:$n([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:$n([et.sprite,et.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:$n([et.common,et.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:$n([et.lights,et.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};yr.physical={uniforms:$n([yr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var mu={r:0,b:0,g:0},Qs=new Un,Ry=new Ct;function Iy(i,e,t,n,r,s,o){let a=new rt(0),l=s===!0?0:1,c,u,f=null,m=0,h=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1,y=g(M);y===null?d(a,l):y&&y.isColor&&(d(y,1),x=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===El)?(u===void 0&&(u=new ot(new _n(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:js(yr.backgroundCube.uniforms),vertexShader:yr.backgroundCube.vertexShader,fragmentShader:yr.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Qs.copy(x.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(Qs)),u.material.toneMapped=zt.getTransfer(y.colorSpace)!==en,(f!==y||m!==y.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,m=y.version,h=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ot(new Dt(2,2),new yt({name:"BackgroundMaterial",uniforms:js(yr.background.uniforms),vertexShader:yr.background.vertexShader,fragmentShader:yr.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=zt.getTransfer(y.colorSpace)!==en,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||m!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,m=y.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,x){M.getRGB(mu,ld(i)),n.buffers.color.setClear(mu.r,mu.g,mu.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:v,addToRenderList:p,dispose:_}}function Py(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,o=!1;function a(S,A,I,C,R){let F=!1,U=f(C,I,A);s!==U&&(s=U,c(s.object)),F=h(S,C,I,R),F&&g(S,C,I,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(S,A,I,C),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,A,I){let C=I.wireframe===!0,R=n[S.id];R===void 0&&(R={},n[S.id]=R);let F=R[A.id];F===void 0&&(F={},R[A.id]=F);let U=F[C];return U===void 0&&(U=m(l()),F[C]=U),U}function m(S){let A=[],I=[],C=[];for(let R=0;R<t;R++)A[R]=0,I[R]=0,C[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:C,object:S,attributes:{},index:null}}function h(S,A,I,C){let R=s.attributes,F=A.attributes,U=0,V=I.getAttributes();for(let O in V)if(V[O].location>=0){let k=R[O],G=F[O];if(G===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),k===void 0||k.attribute!==G||G&&k.data!==G.data)return!0;U++}return s.attributesNum!==U||s.index!==C}function g(S,A,I,C){let R={},F=A.attributes,U=0,V=I.getAttributes();for(let O in V)if(V[O].location>=0){let k=F[O];k===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(k=S.instanceColor));let G={};G.attribute=k,k&&k.data&&(G.data=k.data),R[O]=G,U++}s.attributes=R,s.attributesNum=U,s.index=C}function v(){let S=s.newAttributes;for(let A=0,I=S.length;A<I;A++)S[A]=0}function p(S){d(S,0)}function d(S,A){let I=s.newAttributes,C=s.enabledAttributes,R=s.attributeDivisors;I[S]=1,C[S]===0&&(i.enableVertexAttribArray(S),C[S]=1),R[S]!==A&&(i.vertexAttribDivisor(S,A),R[S]=A)}function _(){let S=s.newAttributes,A=s.enabledAttributes;for(let I=0,C=A.length;I<C;I++)A[I]!==S[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function M(S,A,I,C,R,F,U){U===!0?i.vertexAttribIPointer(S,A,I,R,F):i.vertexAttribPointer(S,A,I,C,R,F)}function x(S,A,I,C){v();let R=C.attributes,F=I.getAttributes(),U=A.defaultAttributeValues;for(let V in F){let O=F[V];if(O.location>=0){let Q=R[V];if(Q===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){let k=Q.normalized,G=Q.itemSize,q=e.get(Q);if(q===void 0)continue;let Z=q.buffer,ne=q.type,K=q.bytesPerElement,H=ne===i.INT||ne===i.UNSIGNED_INT||Q.gpuType===Uf;if(Q.isInterleavedBufferAttribute){let B=Q.data,oe=B.stride,de=Q.offset;if(B.isInstancedInterleavedBuffer){for(let Me=0;Me<O.locationSize;Me++)d(O.location+Me,B.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Me=0;Me<O.locationSize;Me++)p(O.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Me=0;Me<O.locationSize;Me++)M(O.location+Me,G/O.locationSize,ne,k,oe*K,(de+G/O.locationSize*Me)*K,H)}else{if(Q.isInstancedBufferAttribute){for(let B=0;B<O.locationSize;B++)d(O.location+B,Q.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let B=0;B<O.locationSize;B++)p(O.location+B);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let B=0;B<O.locationSize;B++)M(O.location+B,G/O.locationSize,ne,k,G*K,G/O.locationSize*B*K,H)}}else if(U!==void 0){let k=U[V];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(O.location,k);break;case 3:i.vertexAttrib3fv(O.location,k);break;case 4:i.vertexAttrib4fv(O.location,k);break;default:i.vertexAttrib1fv(O.location,k)}}}}_()}function y(){T();for(let S in n){let A=n[S];for(let I in A){let C=A[I];for(let R in C)u(C[R].object),delete C[R];delete A[I]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let I in A){let C=A[I];for(let R in C)u(C[R].object),delete C[R];delete A[I]}delete n[S.id]}function E(S){for(let A in n){let I=n[A];if(I[S.id]===void 0)continue;let C=I[S.id];for(let R in C)u(C[R].object),delete C[R];delete I[S.id]}}function T(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Dy(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,n,1)}function l(c,u,f,m){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],m[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*m[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ly(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==ri&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===ia&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==nr&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ir&&!T)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:y,maxSamples:b}}function Uy(i){let e=this,t=null,n=0,r=!1,s=!1,o=new hr,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let h=f.length!==0||m||n!==0||r;return r=m,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,m){t=u(f,m,0)},this.setState=function(f,m,h){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let _=s?0:n,M=_*4,x=d.clippingState||null;l.value=x,x=u(g,m,M,h);for(let y=0;y!==M;++y)x[y]=t[y];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,m,h,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let d=h+v*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,x=h;M!==v;++M,x+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Fy(i){let e=new WeakMap;function t(o,a){return a===ta?o.mapping=$s:a===Df&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ta||a===Df)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var aa=4,i1=[.125,.215,.35,.446,.526,.582],no=20,dd=new Js,r1=new rt,pd=null,md=0,gd=0,xd=!1,to=(1+Math.sqrt(5))/2,oa=1/to,s1=[new W(-to,oa,0),new W(to,oa,0),new W(-oa,0,to),new W(oa,0,to),new W(0,to,-oa),new W(0,to,oa),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Ny=new W,vu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ny}=s;pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pd,md,gd),this._renderer.xr.enabled=xd,e.scissorTest=!1,gu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:ia,format:ri,colorSpace:Gs,depthBuffer:!1},r=o1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=o1(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=By(s)),this._blurMaterial=Oy(s,e,t)}return r}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,dd)}_sceneToCubeUV(e,t,n,r,s){let l=new kn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,h=f.toneMapping;f.getClearColor(r1),f.toneMapping=kr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new Bt({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),p=new ot(new _n,v),d=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,d=!0):(v.color.copy(r1),d=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));let y=this._cubeSize;gu(r,x*y,M>2?y:0,y,y),f.setRenderTarget(r),d&&f.render(p,l),f.render(e,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=h,f.autoClear=m,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===$s||e.mapping===Ks;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=l1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=a1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;gu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,dd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=s1[(r-s-1)%s1.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ot(this._lodPlanes[r],c),m=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*no-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):no;p>no&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${no}`);let d=[],_=0;for(let E=0;E<no;++E){let T=E/v,w=Math.exp(-T*T/2);d.push(w),E===0?_+=w:E<p&&(_+=2*w)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:M}=this;m.dTheta.value=g,m.mipInt.value=M-n;let x=this._sizeLods[r],y=3*x*(r>M-aa?r-M+aa:0),b=4*(this._cubeSize-x);gu(t,y,b,3*x,2*x),l.setRenderTarget(t),l.render(f,dd)}};function By(i){let e=[],t=[],n=[],r=i,s=i-aa+1+i1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-aa?l=i1[o-i+aa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,m=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,p=2,d=1,_=new Float32Array(v*g*h),M=new Float32Array(p*g*h),x=new Float32Array(d*g*h);for(let b=0;b<h;b++){let E=b%3*2/3-1,T=b>2?0:-1,w=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];_.set(w,v*g*b),M.set(m,p*g*b);let S=[b,b,b,b,b,b];x.set(S,d*g*b)}let y=new mt;y.setAttribute("position",new vt(_,v)),y.setAttribute("uv",new vt(M,p)),y.setAttribute("faceIndex",new vt(x,d)),e.push(y),r>aa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function o1(i,e,t){let n=new Ni(i,e,t);return n.texture.mapping=El,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Oy(i,e,t){let n=new Float32Array(no),r=new W(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:no,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function a1(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function l1(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ed(),fragmentShader:`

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
	`}function zy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ta||l===Df,u=l===$s||l===Ks;if(c||u){let f=e.get(a),m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new vu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new vu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ky(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Wo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Vy(i,e,t,n){let r={},s=new WeakMap;function o(f){let m=f.target;m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id];let h=s.get(m);h&&(e.remove(h),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(f,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,t.memory.geometries++),m}function l(f){let m=f.attributes;for(let h in m)e.update(m[h],i.ARRAY_BUFFER)}function c(f){let m=[],h=f.index,g=f.attributes.position,v=0;if(h!==null){let _=h.array;v=h.version;for(let M=0,x=_.length;M<x;M+=3){let y=_[M+0],b=_[M+1],E=_[M+2];m.push(y,b,b,E,E,y)}}else if(g!==void 0){let _=g.array;v=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){let y=M+0,b=M+1,E=M+2;m.push(y,b,b,E,E,y)}}else return;let p=new(ad(m)?dl:hl)(m,1);p.version=v;let d=s.get(f);d&&e.remove(d),s.set(f,p)}function u(f){let m=s.get(f);if(m){let h=f.index;h!==null&&m.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Gy(i,e,t){let n;function r(m){n=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,h){i.drawElements(n,h,s,m*o),t.update(h,n,1)}function c(m,h,g){g!==0&&(i.drawElementsInstanced(n,h,s,m*o,g),t.update(h,n,g))}function u(m,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,m,0,g);let p=0;for(let d=0;d<g;d++)p+=h[d];t.update(p,n,1)}function f(m,h,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<m.length;d++)c(m[d]/o,h[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(n,h,0,s,m,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=h[_]*v[_];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Hy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Wy(i,e,t){let n=new WeakMap,r=new kt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==f){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};m!==void 0&&m.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;h===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*y*4*f),E=new fl(b,x,y,f);E.type=ir,E.needsUpdate=!0;let T=M*4;for(let S=0;S<f;S++){let A=p[S],I=d[S],C=_[S],R=x*y*4*S;for(let F=0;F<A.count;F++){let U=F*T;h===!0&&(r.fromBufferAttribute(A,F),b[R+U+0]=r.x,b[R+U+1]=r.y,b[R+U+2]=r.z,b[R+U+3]=0),g===!0&&(r.fromBufferAttribute(I,F),b[R+U+4]=r.x,b[R+U+5]=r.y,b[R+U+6]=r.z,b[R+U+7]=0),v===!0&&(r.fromBufferAttribute(C,F),b[R+U+8]=r.x,b[R+U+9]=r.y,b[R+U+10]=r.z,b[R+U+11]=C.itemSize===4?r.w:1)}}m={count:f,texture:E,size:new Ke(x,y)},n.set(a,m),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function Xy(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var E1=new Jn,c1=new Ws(1,1),C1=new fl,R1=new Kc,I1=new ml,f1=[],u1=[],h1=new Float32Array(16),d1=new Float32Array(9),p1=new Float32Array(4);function ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=f1[r];if(s===void 0&&(s=new Float32Array(r),f1[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function In(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yu(i,e){let t=u1[e];t===void 0&&(t=new Int32Array(e),u1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2fv(this.addr,e),In(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;i.uniform3fv(this.addr,e),In(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4fv(this.addr,e),In(t,e)}}function $y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Rn(t,n))return;p1.set(n),i.uniformMatrix2fv(this.addr,!1,p1),In(t,n)}}function Ky(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Rn(t,n))return;d1.set(n),i.uniformMatrix3fv(this.addr,!1,d1),In(t,n)}}function jy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Rn(t,n))return;h1.set(n),i.uniformMatrix4fv(this.addr,!1,h1),In(t,n)}}function Qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2iv(this.addr,e),In(t,e)}}function t3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3iv(this.addr,e),In(t,e)}}function n3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4iv(this.addr,e),In(t,e)}}function i3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2uiv(this.addr,e),In(t,e)}}function s3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3uiv(this.addr,e),In(t,e)}}function o3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4uiv(this.addr,e),In(t,e)}}function a3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(c1.compareFunction=rd,s=c1):s=E1,t.setTexture2D(e||s,r)}function l3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||R1,r)}function c3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||I1,r)}function f3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||C1,r)}function u3(i){switch(i){case 5126:return qy;case 35664:return Yy;case 35665:return Zy;case 35666:return Jy;case 35674:return $y;case 35675:return Ky;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return e3;case 35668:case 35672:return t3;case 35669:case 35673:return n3;case 5125:return i3;case 36294:return r3;case 36295:return s3;case 36296:return o3;case 35678:case 36198:case 36298:case 36306:case 35682:return a3;case 35679:case 36299:case 36307:return l3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return f3}}function h3(i,e){i.uniform1fv(this.addr,e)}function d3(i,e){let t=ca(e,this.size,2);i.uniform2fv(this.addr,t)}function p3(i,e){let t=ca(e,this.size,3);i.uniform3fv(this.addr,t)}function m3(i,e){let t=ca(e,this.size,4);i.uniform4fv(this.addr,t)}function g3(i,e){let t=ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x3(i,e){let t=ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v3(i,e){let t=ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y3(i,e){i.uniform1iv(this.addr,e)}function _3(i,e){i.uniform2iv(this.addr,e)}function b3(i,e){i.uniform3iv(this.addr,e)}function M3(i,e){i.uniform4iv(this.addr,e)}function w3(i,e){i.uniform1uiv(this.addr,e)}function S3(i,e){i.uniform2uiv(this.addr,e)}function T3(i,e){i.uniform3uiv(this.addr,e)}function A3(i,e){i.uniform4uiv(this.addr,e)}function E3(i,e,t){let n=this.cache,r=e.length,s=yu(t,r);Rn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||E1,s[o])}function C3(i,e,t){let n=this.cache,r=e.length,s=yu(t,r);Rn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||R1,s[o])}function R3(i,e,t){let n=this.cache,r=e.length,s=yu(t,r);Rn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||I1,s[o])}function I3(i,e,t){let n=this.cache,r=e.length,s=yu(t,r);Rn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||C1,s[o])}function P3(i){switch(i){case 5126:return h3;case 35664:return d3;case 35665:return p3;case 35666:return m3;case 35674:return g3;case 35675:return x3;case 35676:return v3;case 5124:case 35670:return y3;case 35667:case 35671:return _3;case 35668:case 35672:return b3;case 35669:case 35673:return M3;case 5125:return w3;case 36294:return S3;case 36295:return T3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return E3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return R3;case 36289:case 36303:case 36311:case 36292:return I3}}var yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u3(t.type)}},_d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P3(t.type)}},bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},vd=/(\w+)(\])?(\[|\.)?/g;function m1(i,e){i.seq.push(e),i.map[e.id]=e}function D3(i,e,t){let n=i.name,r=n.length;for(vd.lastIndex=0;;){let s=vd.exec(n),o=vd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){m1(t,c===void 0?new yd(a,i,e):new _d(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new bd(a),m1(t,f)),t=f}}}var la=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);D3(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function g1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L3=37297,U3=0;function F3(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var x1=new bt;function N3(i){zt._getMatrix(x1,zt.workingColorSpace,i);let e=`mat3( ${x1.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case ll:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function v1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+F3(i.getShaderSource(e),a)}else return s}function B3(i,e){let t=N3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O3(i,e){let t;switch(e){case L0:t="Linear";break;case U0:t="Reinhard";break;case F0:t="Cineon";break;case N0:t="ACESFilmic";break;case O0:t="AgX";break;case z0:t="Neutral";break;case B0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xu=new W;function z3(){zt.getLuminanceCoefficients(xu);let i=xu.x.toFixed(4),e=xu.y.toFixed(4),t=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function V3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ul(i){return i!==""}function y1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(H3,X3)}var W3=new Map;function X3(i,e){let t=St[e];if(t===void 0){let n=W3.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Md(t)}var q3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b1(i){return i.replace(q3,Y3)}function Y3(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function M1(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Z3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===h0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gr&&(e="SHADOWMAP_TYPE_VSM"),e}function J3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case Ks:e="ENVMAP_TYPE_CUBE";break;case El:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $3(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(e="ENVMAP_MODE_REFRACTION"),e}function K3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pf:e="ENVMAP_BLENDING_MULTIPLY";break;case P0:e="ENVMAP_BLENDING_MIX";break;case D0:e="ENVMAP_BLENDING_ADD";break}return e}function j3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q3(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Z3(t),c=J3(t),u=$3(t),f=K3(t),m=j3(t),h=k3(t),g=V3(s),v=r.createProgram(),p,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ul).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ul).join(`
`),d.length>0&&(d+=`
`)):(p=[M1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),d=[M1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?St.tonemapping_pars_fragment:"",t.toneMapping!==kr?O3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,B3("linearToOutputTexel",t.outputColorSpace),z3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ul).join(`
`)),o=Md(o),o=y1(o,t),o=_1(o,t),a=Md(a),a=y1(a,t),a=_1(a,t),o=b1(o),a=b1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=_+p+o,x=_+d+a,y=g1(r,r.VERTEX_SHADER,M),b=g1(r,r.FRAGMENT_SHADER,x);r.attachShader(v,y),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(A){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(v)||"",C=r.getShaderInfoLog(y)||"",R=r.getShaderInfoLog(b)||"",F=I.trim(),U=C.trim(),V=R.trim(),O=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,b);else{let k=v1(r,y,"vertex"),G=v1(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+k+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||V==="")&&(Q=!1);Q&&(A.diagnostics={runnable:O,programLog:F,vertexShader:{log:U,prefix:p},fragmentShader:{log:V,prefix:d}})}r.deleteShader(y),r.deleteShader(b),T=new la(r,v),w=G3(r,v)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,L3)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=b,this}var e_=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sd(e),t.set(e,n)),n}},Sd=class{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}};function t_(i,e,t,n,r,s,o){let a=new ul,l=new wd,c=new Set,u=[],f=r.logarithmicDepthBuffer,m=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,S,A,I,C){let R=I.fog,F=C.geometry,U=w.isMeshStandardMaterial?I.environment:null,V=(w.isMeshStandardMaterial?t:e).get(w.envMap||U),O=V&&V.mapping===El?V.image.height:null,Q=g[w.type];w.precision!==null&&(h=r.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let k=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,G=k!==void 0?k.length:0,q=0;F.morphAttributes.position!==void 0&&(q=1),F.morphAttributes.normal!==void 0&&(q=2),F.morphAttributes.color!==void 0&&(q=3);let Z,ne,K,H;if(Q){let Ht=yr[Q];Z=Ht.vertexShader,ne=Ht.fragmentShader}else Z=w.vertexShader,ne=w.fragmentShader,l.update(w),K=l.getVertexShaderID(w),H=l.getFragmentShaderID(w);let B=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),de=C.isInstancedMesh===!0,Me=C.isBatchedMesh===!0,Pe=!!w.map,pe=!!w.matcap,P=!!V,ce=!!w.aoMap,_e=!!w.lightMap,Te=!!w.bumpMap,ge=!!w.normalMap,Fe=!!w.displacementMap,Le=!!w.emissiveMap,Ee=!!w.metalnessMap,st=!!w.roughnessMap,Oe=w.anisotropy>0,z=w.clearcoat>0,L=w.dispersion>0,ee=w.iridescence>0,X=w.sheen>0,re=w.transmission>0,$=Oe&&!!w.anisotropyMap,ve=z&&!!w.clearcoatMap,be=z&&!!w.clearcoatNormalMap,Ae=z&&!!w.clearcoatRoughnessMap,j=ee&&!!w.iridescenceMap,se=ee&&!!w.iridescenceThicknessMap,ye=X&&!!w.sheenColorMap,$e=X&&!!w.sheenRoughnessMap,qe=!!w.specularMap,ze=!!w.specularColorMap,Qe=!!w.specularIntensityMap,te=re&&!!w.transmissionMap,Ge=re&&!!w.thicknessMap,Xe=!!w.gradientMap,tt=!!w.alphaMap,ke=w.alphaTest>0,Ue=!!w.alphaHash,at=!!w.extensions,xt=kr;w.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Zt={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:Z,fragmentShader:ne,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:H,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:Me,batchingColor:Me&&C._colorsTexture!==null,instancing:de,instancingColor:de&&C.instanceColor!==null,instancingMorph:de&&C.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Gs,alphaToCoverage:!!w.alphaToCoverage,map:Pe,matcap:pe,envMap:P,envMapMode:P&&V.mapping,envMapCubeUVHeight:O,aoMap:ce,lightMap:_e,bumpMap:Te,normalMap:ge,displacementMap:m&&Fe,emissiveMap:Le,normalMapObjectSpace:ge&&w.normalMapType===H0,normalMapTangentSpace:ge&&w.normalMapType===pu,metalnessMap:Ee,roughnessMap:st,anisotropy:Oe,anisotropyMap:$,clearcoat:z,clearcoatMap:ve,clearcoatNormalMap:be,clearcoatRoughnessMap:Ae,dispersion:L,iridescence:ee,iridescenceMap:j,iridescenceThicknessMap:se,sheen:X,sheenColorMap:ye,sheenRoughnessMap:$e,specularMap:qe,specularColorMap:ze,specularIntensityMap:Qe,transmission:re,transmissionMap:te,thicknessMap:Ge,gradientMap:Xe,opaque:w.transparent===!1&&w.blending===ks&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:ke,alphaHash:Ue,combine:w.combine,mapUv:Pe&&v(w.map.channel),aoMapUv:ce&&v(w.aoMap.channel),lightMapUv:_e&&v(w.lightMap.channel),bumpMapUv:Te&&v(w.bumpMap.channel),normalMapUv:ge&&v(w.normalMap.channel),displacementMapUv:Fe&&v(w.displacementMap.channel),emissiveMapUv:Le&&v(w.emissiveMap.channel),metalnessMapUv:Ee&&v(w.metalnessMap.channel),roughnessMapUv:st&&v(w.roughnessMap.channel),anisotropyMapUv:$&&v(w.anisotropyMap.channel),clearcoatMapUv:ve&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:be&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:$e&&v(w.sheenRoughnessMap.channel),specularMapUv:qe&&v(w.specularMap.channel),specularColorMapUv:ze&&v(w.specularColorMap.channel),specularIntensityMapUv:Qe&&v(w.specularIntensityMap.channel),transmissionMapUv:te&&v(w.transmissionMap.channel),thicknessMapUv:Ge&&v(w.thicknessMap.channel),alphaMapUv:tt&&v(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ge||Oe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Pe||tt),fog:!!R,useFog:w.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:C.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Pe&&w.map.isVideoTexture===!0&&zt.getTransfer(w.map.colorSpace)===en,decodeVideoTextureEmissive:Le&&w.emissiveMap.isVideoTexture===!0&&zt.getTransfer(w.emissiveMap.colorSpace)===en,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===wt,flipSided:w.side===Vn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:at&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&w.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)S.push(A),S.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(_(S,w),M(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let S=g[w.type],A;if(S){let I=yr[S];A=e1.clone(I.uniforms)}else A=w.uniforms;return A}function y(w,S){let A;for(let I=0,C=u.length;I<C;I++){let R=u[I];if(R.cacheKey===S){A=R,++A.usedTimes;break}}return A===void 0&&(A=new Q3(i,S,w,s),u.push(A)),A}function b(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function E(w){l.remove(w)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:T}}function n_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function i_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function w1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function S1(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,m,h,g,v,p){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:m,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},i[e]=d):(d.id=f.id,d.object=f,d.geometry=m,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=p),e++,d}function a(f,m,h,g,v,p){let d=o(f,m,h,g,v,p);h.transmission>0?n.push(d):h.transparent===!0?r.push(d):t.push(d)}function l(f,m,h,g,v,p){let d=o(f,m,h,g,v,p);h.transmission>0?n.unshift(d):h.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,m){t.length>1&&t.sort(f||i_),n.length>1&&n.sort(m||w1),r.length>1&&r.sort(m||w1)}function u(){for(let f=e,m=i.length;f<m;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function r_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new S1,i.set(n,[o])):r>=s.length?(o=new S1,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function s_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new rt};break;case"SpotLight":t={position:new W,direction:new W,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a_=0;function l_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c_(i){let e=new s_,t=o_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let r=new W,s=new Ct,o=new Ct;function a(c){let u=0,f=0,m=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let h=0,g=0,v=0,p=0,d=0,_=0,M=0,x=0,y=0,b=0,E=0;c.sort(l_);for(let w=0,S=c.length;w<S;w++){let A=c[w],I=A.color,C=A.intensity,R=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=I.r*C,f+=I.g*C,m+=I.b*C;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],C);E++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,O=t.get(A);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.directionalShadow[h]=O,n.directionalShadowMap[h]=F,n.directionalShadowMatrix[h]=A.shadow.matrix,_++}n.directional[h]=U,h++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(I).multiplyScalar(C),U.distance=R,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[v]=U;let V=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,V.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[v]=V.matrix,A.castShadow){let O=t.get(A);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=F,x++}v++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(I).multiplyScalar(C),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=U,p++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let V=A.shadow,O=t.get(A);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=U,g++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(C),U.groundColor.copy(A.groundColor).multiplyScalar(C),n.hemi[d]=U,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=m;let T=n.hash;(T.directionalLength!==h||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==p||T.hemiLength!==d||T.numDirectionalShadows!==_||T.numPointShadows!==M||T.numSpotShadows!==x||T.numSpotMaps!==y||T.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,T.directionalLength=h,T.pointLength=g,T.spotLength=v,T.rectAreaLength=p,T.hemiLength=d,T.numDirectionalShadows=_,T.numPointShadows=M,T.numSpotShadows=x,T.numSpotMaps=y,T.numLightProbes=E,n.version=a_++)}function l(c,u){let f=0,m=0,h=0,g=0,v=0,p=u.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let M=c[d];if(M.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),f++}else if(M.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),h++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function T1(i){let e=new c_(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function f_(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new T1(i),e.set(r,[a])):s>=o.length?(a=new T1(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
}`;function d_(i,e,t){let n=new Ko,r=new Ke,s=new Ke,o=new kt,a=new uf({depthPacking:G0}),l=new hf,c={},u=t.maxTextureSize,f={[tr]:Vn,[Vn]:tr,[wt]:wt},m=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:u_,fragmentShader:h_}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ot(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let d=this.type;this.render=function(b,E,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(zr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=d!==gr&&this.type===gr,R=d===gr&&this.type!==gr;for(let F=0,U=b.length;F<U;F++){let V=b[F],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Q=O.getFrameExtents();if(r.multiply(Q),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,O.mapSize.y=s.y)),O.map===null||C===!0||R===!0){let G=this.type!==gr?{minFilter:fi,magFilter:fi}:{};O.map!==null&&O.map.dispose(),O.map=new Ni(r.x,r.y,G),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let k=O.getViewportCount();for(let G=0;G<k;G++){let q=O.getViewport(G);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),I.viewport(o),O.updateMatrices(V,G),n=O.getFrustum(),x(E,T,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===gr&&_(O,T),O.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(w,S,A)};function _(b,E){let T=e.update(v);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ni(r.x,r.y)),m.uniforms.shadow_pass.value=b.map.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,T,m,v,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,T,h,v,null)}function M(b,E,T,w){let S=null,A=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)S=A;else if(S=T.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=S.uuid,C=E.uuid,R=c[I];R===void 0&&(R={},c[I]=R);let F=R[C];F===void 0&&(F=S.clone(),R[C]=F,E.addEventListener("dispose",y)),S=F}if(S.visible=E.visible,S.wireframe=E.wireframe,w===gr?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:f[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=i.properties.get(S);I.light=T}return S}function x(b,E,T,w,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===gr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let C=e.update(b),R=b.material;if(Array.isArray(R)){let F=C.groups;for(let U=0,V=F.length;U<V;U++){let O=F[U],Q=R[O.materialIndex];if(Q&&Q.visible){let k=M(b,Q,w,S);b.onBeforeShadow(i,b,E,T,C,k,O),i.renderBufferDirect(T,null,C,k,b,O),b.onAfterShadow(i,b,E,T,C,k,O)}}}else if(R.visible){let F=M(b,R,w,S);b.onBeforeShadow(i,b,E,T,C,F,null),i.renderBufferDirect(T,null,C,F,b,null),b.onAfterShadow(i,b,E,T,C,F,null)}}let I=b.children;for(let C=0,R=I.length;C<R;C++)x(I[C],E,T,w,S)}function y(b){b.target.removeEventListener("dispose",y);for(let T in c){let w=c[T],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var p_={[Sf]:Tf,[Af]:Rf,[Ef]:If,[Vs]:Cf,[Tf]:Sf,[Rf]:Af,[If]:Ef,[Cf]:Vs};function m_(i,e){function t(){let te=!1,Ge=new kt,Xe=null,tt=new kt(0,0,0,0);return{setMask:function(ke){Xe!==ke&&!te&&(i.colorMask(ke,ke,ke,ke),Xe=ke)},setLocked:function(ke){te=ke},setClear:function(ke,Ue,at,xt,Zt){Zt===!0&&(ke*=xt,Ue*=xt,at*=xt),Ge.set(ke,Ue,at,xt),tt.equals(Ge)===!1&&(i.clearColor(ke,Ue,at,xt),tt.copy(Ge))},reset:function(){te=!1,Xe=null,tt.set(-1,0,0,0)}}}function n(){let te=!1,Ge=!1,Xe=null,tt=null,ke=null;return{setReversed:function(Ue){if(Ge!==Ue){let at=e.get("EXT_clip_control");Ue?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),Ge=Ue;let xt=ke;ke=null,this.setClear(xt)}},getReversed:function(){return Ge},setTest:function(Ue){Ue?B(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Ue){Xe!==Ue&&!te&&(i.depthMask(Ue),Xe=Ue)},setFunc:function(Ue){if(Ge&&(Ue=p_[Ue]),tt!==Ue){switch(Ue){case Sf:i.depthFunc(i.NEVER);break;case Tf:i.depthFunc(i.ALWAYS);break;case Af:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Ef:i.depthFunc(i.EQUAL);break;case Cf:i.depthFunc(i.GEQUAL);break;case Rf:i.depthFunc(i.GREATER);break;case If:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=Ue}},setLocked:function(Ue){te=Ue},setClear:function(Ue){ke!==Ue&&(Ge&&(Ue=1-Ue),i.clearDepth(Ue),ke=Ue)},reset:function(){te=!1,Xe=null,tt=null,ke=null,Ge=!1}}}function r(){let te=!1,Ge=null,Xe=null,tt=null,ke=null,Ue=null,at=null,xt=null,Zt=null;return{setTest:function(Ht){te||(Ht?B(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ht){Ge!==Ht&&!te&&(i.stencilMask(Ht),Ge=Ht)},setFunc:function(Ht,Zi,Ri){(Xe!==Ht||tt!==Zi||ke!==Ri)&&(i.stencilFunc(Ht,Zi,Ri),Xe=Ht,tt=Zi,ke=Ri)},setOp:function(Ht,Zi,Ri){(Ue!==Ht||at!==Zi||xt!==Ri)&&(i.stencilOp(Ht,Zi,Ri),Ue=Ht,at=Zi,xt=Ri)},setLocked:function(Ht){te=Ht},setClear:function(Ht){Zt!==Ht&&(i.clearStencil(Ht),Zt=Ht)},reset:function(){te=!1,Ge=null,Xe=null,tt=null,ke=null,Ue=null,at=null,xt=null,Zt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},m=new WeakMap,h=[],g=null,v=!1,p=null,d=null,_=null,M=null,x=null,y=null,b=null,E=new rt(0,0,0),T=0,w=!1,S=null,A=null,I=null,C=null,R=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=V>=2);let Q=null,k={},G=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),Z=new kt().fromArray(G),ne=new kt().fromArray(q);function K(te,Ge,Xe,tt){let ke=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(te,Ue),i.texParameteri(te,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(te,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<Xe;at++)te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?i.texImage3D(Ge,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(Ge+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return Ue}let H={};H[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(i.DEPTH_TEST),o.setFunc(Vs),Te(!1),ge(Yh),B(i.CULL_FACE),ce(zr);function B(te){u[te]!==!0&&(i.enable(te),u[te]=!0)}function oe(te){u[te]!==!1&&(i.disable(te),u[te]=!1)}function de(te,Ge){return f[te]!==Ge?(i.bindFramebuffer(te,Ge),f[te]=Ge,te===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ge),te===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ge),!0):!1}function Me(te,Ge){let Xe=h,tt=!1;if(te){Xe=m.get(Ge),Xe===void 0&&(Xe=[],m.set(Ge,Xe));let ke=te.textures;if(Xe.length!==ke.length||Xe[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,at=ke.length;Ue<at;Ue++)Xe[Ue]=i.COLOR_ATTACHMENT0+Ue;Xe.length=ke.length,tt=!0}}else Xe[0]!==i.BACK&&(Xe[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Xe)}function Pe(te){return g!==te?(i.useProgram(te),g=te,!0):!1}let pe={[hs]:i.FUNC_ADD,[p0]:i.FUNC_SUBTRACT,[m0]:i.FUNC_REVERSE_SUBTRACT};pe[g0]=i.MIN,pe[x0]=i.MAX;let P={[v0]:i.ZERO,[y0]:i.ONE,[_0]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[A0]:i.SRC_ALPHA_SATURATE,[S0]:i.DST_COLOR,[M0]:i.DST_ALPHA,[b0]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[T0]:i.ONE_MINUS_DST_COLOR,[w0]:i.ONE_MINUS_DST_ALPHA,[E0]:i.CONSTANT_COLOR,[C0]:i.ONE_MINUS_CONSTANT_COLOR,[R0]:i.CONSTANT_ALPHA,[I0]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(te,Ge,Xe,tt,ke,Ue,at,xt,Zt,Ht){if(te===zr){v===!0&&(oe(i.BLEND),v=!1);return}if(v===!1&&(B(i.BLEND),v=!0),te!==d0){if(te!==p||Ht!==w){if((d!==hs||x!==hs)&&(i.blendEquation(i.FUNC_ADD),d=hs,x=hs),Ht)switch(te){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}else switch(te){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}_=null,M=null,y=null,b=null,E.set(0,0,0),T=0,p=te,w=Ht}return}ke=ke||Ge,Ue=Ue||Xe,at=at||tt,(Ge!==d||ke!==x)&&(i.blendEquationSeparate(pe[Ge],pe[ke]),d=Ge,x=ke),(Xe!==_||tt!==M||Ue!==y||at!==b)&&(i.blendFuncSeparate(P[Xe],P[tt],P[Ue],P[at]),_=Xe,M=tt,y=Ue,b=at),(xt.equals(E)===!1||Zt!==T)&&(i.blendColor(xt.r,xt.g,xt.b,Zt),E.copy(xt),T=Zt),p=te,w=!1}function _e(te,Ge){te.side===wt?oe(i.CULL_FACE):B(i.CULL_FACE);let Xe=te.side===Vn;Ge&&(Xe=!Xe),Te(Xe),te.blending===ks&&te.transparent===!1?ce(zr):ce(te.blending,te.blendEquation,te.blendSrc,te.blendDst,te.blendEquationAlpha,te.blendSrcAlpha,te.blendDstAlpha,te.blendColor,te.blendAlpha,te.premultipliedAlpha),o.setFunc(te.depthFunc),o.setTest(te.depthTest),o.setMask(te.depthWrite),s.setMask(te.colorWrite);let tt=te.stencilWrite;a.setTest(tt),tt&&(a.setMask(te.stencilWriteMask),a.setFunc(te.stencilFunc,te.stencilRef,te.stencilFuncMask),a.setOp(te.stencilFail,te.stencilZFail,te.stencilZPass)),Le(te.polygonOffset,te.polygonOffsetFactor,te.polygonOffsetUnits),te.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(te){S!==te&&(te?i.frontFace(i.CW):i.frontFace(i.CCW),S=te)}function ge(te){te!==f0?(B(i.CULL_FACE),te!==A&&(te===Yh?i.cullFace(i.BACK):te===u0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),A=te}function Fe(te){te!==I&&(U&&i.lineWidth(te),I=te)}function Le(te,Ge,Xe){te?(B(i.POLYGON_OFFSET_FILL),(C!==Ge||R!==Xe)&&(i.polygonOffset(Ge,Xe),C=Ge,R=Xe)):oe(i.POLYGON_OFFSET_FILL)}function Ee(te){te?B(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function st(te){te===void 0&&(te=i.TEXTURE0+F-1),Q!==te&&(i.activeTexture(te),Q=te)}function Oe(te,Ge,Xe){Xe===void 0&&(Q===null?Xe=i.TEXTURE0+F-1:Xe=Q);let tt=k[Xe];tt===void 0&&(tt={type:void 0,texture:void 0},k[Xe]=tt),(tt.type!==te||tt.texture!==Ge)&&(Q!==Xe&&(i.activeTexture(Xe),Q=Xe),i.bindTexture(te,Ge||H[te]),tt.type=te,tt.texture=Ge)}function z(){let te=k[Q];te!==void 0&&te.type!==void 0&&(i.bindTexture(te.type,null),te.type=void 0,te.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function X(){try{i.texSubImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function re(){try{i.texSubImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function be(){try{i.texStorage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ae(){try{i.texStorage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function j(){try{i.texImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function se(){try{i.texImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ye(te){Z.equals(te)===!1&&(i.scissor(te.x,te.y,te.z,te.w),Z.copy(te))}function $e(te){ne.equals(te)===!1&&(i.viewport(te.x,te.y,te.z,te.w),ne.copy(te))}function qe(te,Ge){let Xe=c.get(Ge);Xe===void 0&&(Xe=new WeakMap,c.set(Ge,Xe));let tt=Xe.get(te);tt===void 0&&(tt=i.getUniformBlockIndex(Ge,te.name),Xe.set(te,tt))}function ze(te,Ge){let tt=c.get(Ge).get(te);l.get(Ge)!==tt&&(i.uniformBlockBinding(Ge,tt,te.__bindingPointIndex),l.set(Ge,tt))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,k={},f={},m=new WeakMap,h=[],g=null,v=!1,p=null,d=null,_=null,M=null,x=null,y=null,b=null,E=new rt(0,0,0),T=0,w=!1,S=null,A=null,I=null,C=null,R=null,Z.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:B,disable:oe,bindFramebuffer:de,drawBuffers:Me,useProgram:Pe,setBlending:ce,setMaterial:_e,setFlipSided:Te,setCullFace:ge,setLineWidth:Fe,setPolygonOffset:Le,setScissorTest:Ee,activeTexture:st,bindTexture:Oe,unbindTexture:z,compressedTexImage2D:L,compressedTexImage3D:ee,texImage2D:j,texImage3D:se,updateUBOMapping:qe,uniformBlockBinding:ze,texStorage2D:be,texStorage3D:Ae,texSubImage2D:X,texSubImage3D:re,compressedTexSubImage2D:$,compressedTexSubImage3D:ve,scissor:ye,viewport:$e,reset:Qe}}function g_(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,f,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,L){return h?new OffscreenCanvas(z,L):Ho("canvas")}function v(z,L,ee){let X=1,re=Oe(z);if((re.width>ee||re.height>ee)&&(X=ee/Math.max(re.width,re.height)),X<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let $=Math.floor(X*re.width),ve=Math.floor(X*re.height);f===void 0&&(f=g($,ve));let be=L?g($,ve):f;return be.width=$,be.height=ve,be.getContext("2d").drawImage(z,0,0,$,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+ve+")."),be}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),z;return z}function p(z){return z.generateMipmaps}function d(z){i.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(z,L,ee,X,re=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let $=L;if(L===i.RED&&(ee===i.FLOAT&&($=i.R32F),ee===i.HALF_FLOAT&&($=i.R16F),ee===i.UNSIGNED_BYTE&&($=i.R8)),L===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&($=i.R8UI),ee===i.UNSIGNED_SHORT&&($=i.R16UI),ee===i.UNSIGNED_INT&&($=i.R32UI),ee===i.BYTE&&($=i.R8I),ee===i.SHORT&&($=i.R16I),ee===i.INT&&($=i.R32I)),L===i.RG&&(ee===i.FLOAT&&($=i.RG32F),ee===i.HALF_FLOAT&&($=i.RG16F),ee===i.UNSIGNED_BYTE&&($=i.RG8)),L===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&($=i.RG8UI),ee===i.UNSIGNED_SHORT&&($=i.RG16UI),ee===i.UNSIGNED_INT&&($=i.RG32UI),ee===i.BYTE&&($=i.RG8I),ee===i.SHORT&&($=i.RG16I),ee===i.INT&&($=i.RG32I)),L===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&($=i.RGB8UI),ee===i.UNSIGNED_SHORT&&($=i.RGB16UI),ee===i.UNSIGNED_INT&&($=i.RGB32UI),ee===i.BYTE&&($=i.RGB8I),ee===i.SHORT&&($=i.RGB16I),ee===i.INT&&($=i.RGB32I)),L===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&($=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&($=i.RGBA16UI),ee===i.UNSIGNED_INT&&($=i.RGBA32UI),ee===i.BYTE&&($=i.RGBA8I),ee===i.SHORT&&($=i.RGBA16I),ee===i.INT&&($=i.RGBA32I)),L===i.RGB&&(ee===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),L===i.RGBA){let ve=re?ll:zt.getTransfer(X);ee===i.FLOAT&&($=i.RGBA32F),ee===i.HALF_FLOAT&&($=i.RGBA16F),ee===i.UNSIGNED_BYTE&&($=ve===en?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(z,L){let ee;return z?L===null||L===xr||L===ra?ee=i.DEPTH24_STENCIL8:L===ir?ee=i.DEPTH32F_STENCIL8:L===na&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===xr||L===ra?ee=i.DEPTH_COMPONENT24:L===ir?ee=i.DEPTH_COMPONENT32F:L===na&&(ee=i.DEPTH_COMPONENT16),ee}function y(z,L){return p(z)===!0||z.isFramebufferTexture&&z.minFilter!==fi&&z.minFilter!==Nt?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function b(z){let L=z.target;L.removeEventListener("dispose",b),T(L),L.isVideoTexture&&u.delete(L)}function E(z){let L=z.target;L.removeEventListener("dispose",E),S(L)}function T(z){let L=n.get(z);if(L.__webglInit===void 0)return;let ee=z.source,X=m.get(ee);if(X){let re=X[L.__cacheKey];re.usedTimes--,re.usedTimes===0&&w(z),Object.keys(X).length===0&&m.delete(ee)}n.remove(z)}function w(z){let L=n.get(z);i.deleteTexture(L.__webglTexture);let ee=z.source,X=m.get(ee);delete X[L.__cacheKey],o.memory.textures--}function S(z){let L=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(L.__webglFramebuffer[X]))for(let re=0;re<L.__webglFramebuffer[X].length;re++)i.deleteFramebuffer(L.__webglFramebuffer[X][re]);else i.deleteFramebuffer(L.__webglFramebuffer[X]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[X])}else{if(Array.isArray(L.__webglFramebuffer))for(let X=0;X<L.__webglFramebuffer.length;X++)i.deleteFramebuffer(L.__webglFramebuffer[X]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let X=0;X<L.__webglColorRenderbuffer.length;X++)L.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[X]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ee=z.textures;for(let X=0,re=ee.length;X<re;X++){let $=n.get(ee[X]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(ee[X])}n.remove(z)}let A=0;function I(){A=0}function C(){let z=A;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),A+=1,z}function R(z){let L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function F(z,L){let ee=n.get(z);if(z.isVideoTexture&&Ee(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ee.__version!==z.version){let X=z.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(ee,z,L);return}}else z.isExternalTexture&&(ee.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+L)}function U(z,L){let ee=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){H(ee,z,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+L)}function V(z,L){let ee=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){H(ee,z,L);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+L)}function O(z,L){let ee=n.get(z);if(z.version>0&&ee.__version!==z.version){B(ee,z,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+L)}let Q={[nn]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[dr]:i.MIRRORED_REPEAT},k={[fi]:i.NEAREST,[k0]:i.NEAREST_MIPMAP_NEAREST,[Cl]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Lf]:i.LINEAR_MIPMAP_NEAREST,[sn]:i.LINEAR_MIPMAP_LINEAR},G={[W0]:i.NEVER,[$0]:i.ALWAYS,[X0]:i.LESS,[rd]:i.LEQUAL,[q0]:i.EQUAL,[J0]:i.GEQUAL,[Y0]:i.GREATER,[Z0]:i.NOTEQUAL};function q(z,L){if(L.type===ir&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Nt||L.magFilter===Lf||L.magFilter===Cl||L.magFilter===sn||L.minFilter===Nt||L.minFilter===Lf||L.minFilter===Cl||L.minFilter===sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Q[L.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Q[L.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Q[L.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,k[L.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,k[L.minFilter]),L.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,G[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===fi||L.minFilter!==Cl&&L.minFilter!==sn||L.type===ir&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Z(z,L){let ee=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",b));let X=L.source,re=m.get(X);re===void 0&&(re={},m.set(X,re));let $=R(L);if($!==z.__cacheKey){re[$]===void 0&&(re[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),re[$].usedTimes++;let ve=re[z.__cacheKey];ve!==void 0&&(re[z.__cacheKey].usedTimes--,ve.usedTimes===0&&w(L)),z.__cacheKey=$,z.__webglTexture=re[$].texture}return ee}function ne(z,L,ee){return Math.floor(Math.floor(z/ee)/L)}function K(z,L,ee,X){let $=z.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,ee,X,L.data);else{$.sort((se,ye)=>se.start-ye.start);let ve=0;for(let se=1;se<$.length;se++){let ye=$[ve],$e=$[se],qe=ye.start+ye.count,ze=ne($e.start,L.width,4),Qe=ne(ye.start,L.width,4);$e.start<=qe+1&&ze===Qe&&ne($e.start+$e.count-1,L.width,4)===ze?ye.count=Math.max(ye.count,$e.start+$e.count-ye.start):(++ve,$[ve]=$e)}$.length=ve+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),j=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let se=0,ye=$.length;se<ye;se++){let $e=$[se],qe=Math.floor($e.start/4),ze=Math.ceil($e.count/4),Qe=qe%L.width,te=Math.floor(qe/L.width),Ge=ze,Xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,te),t.texSubImage2D(i.TEXTURE_2D,0,Qe,te,Ge,Xe,ee,X,L.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function H(z,L,ee){let X=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(X=i.TEXTURE_3D);let re=Z(z,L),$=L.source;t.bindTexture(X,z.__webglTexture,i.TEXTURE0+ee);let ve=n.get($);if($.version!==ve.__version||re===!0){t.activeTexture(i.TEXTURE0+ee);let be=zt.getPrimaries(zt.workingColorSpace),Ae=L.colorSpace===rr?null:zt.getPrimaries(L.colorSpace),j=L.colorSpace===rr||be===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let se=v(L.image,!1,r.maxTextureSize);se=st(L,se);let ye=s.convert(L.format,L.colorSpace),$e=s.convert(L.type),qe=M(L.internalFormat,ye,$e,L.colorSpace,L.isVideoTexture);q(X,L);let ze,Qe=L.mipmaps,te=L.isVideoTexture!==!0,Ge=ve.__version===void 0||re===!0,Xe=$.dataReady,tt=y(L,se);if(L.isDepthTexture)qe=x(L.format===sa,L.type),Ge&&(te?t.texStorage2D(i.TEXTURE_2D,1,qe,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,qe,se.width,se.height,0,ye,$e,null));else if(L.isDataTexture)if(Qe.length>0){te&&Ge&&t.texStorage2D(i.TEXTURE_2D,tt,qe,Qe[0].width,Qe[0].height);for(let ke=0,Ue=Qe.length;ke<Ue;ke++)ze=Qe[ke],te?Xe&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,ze.width,ze.height,ye,$e,ze.data):t.texImage2D(i.TEXTURE_2D,ke,qe,ze.width,ze.height,0,ye,$e,ze.data);L.generateMipmaps=!1}else te?(Ge&&t.texStorage2D(i.TEXTURE_2D,tt,qe,se.width,se.height),Xe&&K(L,se,ye,$e)):t.texImage2D(i.TEXTURE_2D,0,qe,se.width,se.height,0,ye,$e,se.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){te&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,qe,Qe[0].width,Qe[0].height,se.depth);for(let ke=0,Ue=Qe.length;ke<Ue;ke++)if(ze=Qe[ke],L.format!==ri)if(ye!==null)if(te){if(Xe)if(L.layerUpdates.size>0){let at=hd(ze.width,ze.height,L.format,L.type);for(let xt of L.layerUpdates){let Zt=ze.data.subarray(xt*at/ze.data.BYTES_PER_ELEMENT,(xt+1)*at/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,xt,ze.width,ze.height,1,ye,Zt)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,ze.width,ze.height,se.depth,ye,ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ke,qe,ze.width,ze.height,se.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,ze.width,ze.height,se.depth,ye,$e,ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ke,qe,ze.width,ze.height,se.depth,0,ye,$e,ze.data)}else{te&&Ge&&t.texStorage2D(i.TEXTURE_2D,tt,qe,Qe[0].width,Qe[0].height);for(let ke=0,Ue=Qe.length;ke<Ue;ke++)ze=Qe[ke],L.format!==ri?ye!==null?te?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ke,0,0,ze.width,ze.height,ye,ze.data):t.compressedTexImage2D(i.TEXTURE_2D,ke,qe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?Xe&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,ze.width,ze.height,ye,$e,ze.data):t.texImage2D(i.TEXTURE_2D,ke,qe,ze.width,ze.height,0,ye,$e,ze.data)}else if(L.isDataArrayTexture)if(te){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,qe,se.width,se.height,se.depth),Xe)if(L.layerUpdates.size>0){let ke=hd(se.width,se.height,L.format,L.type);for(let Ue of L.layerUpdates){let at=se.data.subarray(Ue*ke/se.data.BYTES_PER_ELEMENT,(Ue+1)*ke/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,se.width,se.height,1,ye,$e,at)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,$e,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,se.width,se.height,se.depth,0,ye,$e,se.data);else if(L.isData3DTexture)te?(Ge&&t.texStorage3D(i.TEXTURE_3D,tt,qe,se.width,se.height,se.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,$e,se.data)):t.texImage3D(i.TEXTURE_3D,0,qe,se.width,se.height,se.depth,0,ye,$e,se.data);else if(L.isFramebufferTexture){if(Ge)if(te)t.texStorage2D(i.TEXTURE_2D,tt,qe,se.width,se.height);else{let ke=se.width,Ue=se.height;for(let at=0;at<tt;at++)t.texImage2D(i.TEXTURE_2D,at,qe,ke,Ue,0,ye,$e,null),ke>>=1,Ue>>=1}}else if(Qe.length>0){if(te&&Ge){let ke=Oe(Qe[0]);t.texStorage2D(i.TEXTURE_2D,tt,qe,ke.width,ke.height)}for(let ke=0,Ue=Qe.length;ke<Ue;ke++)ze=Qe[ke],te?Xe&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,ye,$e,ze):t.texImage2D(i.TEXTURE_2D,ke,qe,ye,$e,ze);L.generateMipmaps=!1}else if(te){if(Ge){let ke=Oe(se);t.texStorage2D(i.TEXTURE_2D,tt,qe,ke.width,ke.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,$e,se)}else t.texImage2D(i.TEXTURE_2D,0,qe,ye,$e,se);p(L)&&d(X),ve.__version=$.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function B(z,L,ee){if(L.image.length!==6)return;let X=Z(z,L),re=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+ee);let $=n.get(re);if(re.version!==$.__version||X===!0){t.activeTexture(i.TEXTURE0+ee);let ve=zt.getPrimaries(zt.workingColorSpace),be=L.colorSpace===rr?null:zt.getPrimaries(L.colorSpace),Ae=L.colorSpace===rr||ve===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let j=L.isCompressedTexture||L.image[0].isCompressedTexture,se=L.image[0]&&L.image[0].isDataTexture,ye=[];for(let Ue=0;Ue<6;Ue++)!j&&!se?ye[Ue]=v(L.image[Ue],!0,r.maxCubemapSize):ye[Ue]=se?L.image[Ue].image:L.image[Ue],ye[Ue]=st(L,ye[Ue]);let $e=ye[0],qe=s.convert(L.format,L.colorSpace),ze=s.convert(L.type),Qe=M(L.internalFormat,qe,ze,L.colorSpace),te=L.isVideoTexture!==!0,Ge=$.__version===void 0||X===!0,Xe=re.dataReady,tt=y(L,$e);q(i.TEXTURE_CUBE_MAP,L);let ke;if(j){te&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Qe,$e.width,$e.height);for(let Ue=0;Ue<6;Ue++){ke=ye[Ue].mipmaps;for(let at=0;at<ke.length;at++){let xt=ke[at];L.format!==ri?qe!==null?te?Xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,0,0,xt.width,xt.height,qe,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,Qe,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,0,0,xt.width,xt.height,qe,ze,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,Qe,xt.width,xt.height,0,qe,ze,xt.data)}}}else{if(ke=L.mipmaps,te&&Ge){ke.length>0&&tt++;let Ue=Oe(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Qe,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(se){te?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ye[Ue].width,ye[Ue].height,qe,ze,ye[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Qe,ye[Ue].width,ye[Ue].height,0,qe,ze,ye[Ue].data);for(let at=0;at<ke.length;at++){let Zt=ke[at].image[Ue].image;te?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,0,0,Zt.width,Zt.height,qe,ze,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,Qe,Zt.width,Zt.height,0,qe,ze,Zt.data)}}else{te?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,qe,ze,ye[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Qe,qe,ze,ye[Ue]);for(let at=0;at<ke.length;at++){let xt=ke[at];te?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,0,0,qe,ze,xt.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,Qe,qe,ze,xt.image[Ue])}}}p(L)&&d(i.TEXTURE_CUBE_MAP),$.__version=re.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function oe(z,L,ee,X,re,$){let ve=s.convert(ee.format,ee.colorSpace),be=s.convert(ee.type),Ae=M(ee.internalFormat,ve,be,ee.colorSpace),j=n.get(L),se=n.get(ee);if(se.__renderTarget=L,!j.__hasExternalTextures){let ye=Math.max(1,L.width>>$),$e=Math.max(1,L.height>>$);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,$,Ae,ye,$e,L.depth,0,ve,be,null):t.texImage2D(re,$,Ae,ye,$e,0,ve,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Le(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,re,se.__webglTexture,0,Fe(L)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,re,se.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(z,L,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,z),L.depthBuffer){let X=L.depthTexture,re=X&&X.isDepthTexture?X.type:null,$=x(L.stencilBuffer,re),ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Fe(L);Le(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,$,L.width,L.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,$,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,$,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,z)}else{let X=L.textures;for(let re=0;re<X.length;re++){let $=X[re],ve=s.convert($.format,$.colorSpace),be=s.convert($.type),Ae=M($.internalFormat,ve,be,$.colorSpace),j=Fe(L);ee&&Le(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,Ae,L.width,L.height):Le(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,Ae,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(z,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(L.depthTexture);X.__renderTarget=L,(!X.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),F(L.depthTexture,0);let re=X.__webglTexture,$=Fe(L);if(L.depthTexture.format===Vo)Le(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(L.depthTexture.format===sa)Le(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Pe(z){let L=n.get(z),ee=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){let X=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),X){let re=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,X.removeEventListener("dispose",re)};X.addEventListener("dispose",re),L.__depthDisposeCallback=re}L.__boundDepthTexture=X}if(z.depthTexture&&!L.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");let X=z.texture.mipmaps;X&&X.length>0?Me(L.__webglFramebuffer[0],z):Me(L.__webglFramebuffer,z)}else if(ee){L.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[X]),L.__webglDepthbuffer[X]===void 0)L.__webglDepthbuffer[X]=i.createRenderbuffer(),de(L.__webglDepthbuffer[X],z,!1);else{let re=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=L.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,$)}}else{let X=z.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),de(L.__webglDepthbuffer,z,!1);else{let re=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(z,L,ee){let X=n.get(z);L!==void 0&&oe(X.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Pe(z)}function P(z){let L=z.texture,ee=n.get(z),X=n.get(L);z.addEventListener("dispose",E);let re=z.textures,$=z.isWebGLCubeRenderTarget===!0,ve=re.length>1;if(ve||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=L.version,o.memory.textures++),$){ee.__webglFramebuffer=[];for(let be=0;be<6;be++)if(L.mipmaps&&L.mipmaps.length>0){ee.__webglFramebuffer[be]=[];for(let Ae=0;Ae<L.mipmaps.length;Ae++)ee.__webglFramebuffer[be][Ae]=i.createFramebuffer()}else ee.__webglFramebuffer[be]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){ee.__webglFramebuffer=[];for(let be=0;be<L.mipmaps.length;be++)ee.__webglFramebuffer[be]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(ve)for(let be=0,Ae=re.length;be<Ae;be++){let j=n.get(re[be]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Le(z)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let be=0;be<re.length;be++){let Ae=re[be];ee.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[be]);let j=s.convert(Ae.format,Ae.colorSpace),se=s.convert(Ae.type),ye=M(Ae.internalFormat,j,se,Ae.colorSpace,z.isXRRenderTarget===!0),$e=Fe(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,ye,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ee.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),de(ee.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),q(i.TEXTURE_CUBE_MAP,L);for(let be=0;be<6;be++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ae=0;Ae<L.mipmaps.length;Ae++)oe(ee.__webglFramebuffer[be][Ae],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae);else oe(ee.__webglFramebuffer[be],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);p(L)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let be=0,Ae=re.length;be<Ae;be++){let j=re[be],se=n.get(j),ye=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ye=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,se.__webglTexture),q(ye,j),oe(ee.__webglFramebuffer,z,j,i.COLOR_ATTACHMENT0+be,ye,0),p(j)&&d(ye)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(be=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,X.__webglTexture),q(be,L),L.mipmaps&&L.mipmaps.length>0)for(let Ae=0;Ae<L.mipmaps.length;Ae++)oe(ee.__webglFramebuffer[Ae],z,L,i.COLOR_ATTACHMENT0,be,Ae);else oe(ee.__webglFramebuffer,z,L,i.COLOR_ATTACHMENT0,be,0);p(L)&&d(be),t.unbindTexture()}z.depthBuffer&&Pe(z)}function ce(z){let L=z.textures;for(let ee=0,X=L.length;ee<X;ee++){let re=L[ee];if(p(re)){let $=_(z),ve=n.get(re).__webglTexture;t.bindTexture($,ve),d($),t.unbindTexture()}}}let _e=[],Te=[];function ge(z){if(z.samples>0){if(Le(z)===!1){let L=z.textures,ee=z.width,X=z.height,re=i.COLOR_BUFFER_BIT,$=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(z),be=L.length>1;if(be)for(let j=0;j<L.length;j++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Ae=z.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let j=0;j<L.length;j++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[j]);let se=n.get(L[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,ee,X,0,0,ee,X,re,i.NEAREST),l===!0&&(_e.length=0,Te.length=0,_e.push(i.COLOR_ATTACHMENT0+j),z.depthBuffer&&z.resolveDepthBuffer===!1&&(_e.push($),Te.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let j=0;j<L.length;j++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,ve.__webglColorRenderbuffer[j]);let se=n.get(L[j]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let L=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Fe(z){return Math.min(r.maxSamples,z.samples)}function Le(z){let L=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ee(z){let L=o.render.frame;u.get(z)!==L&&(u.set(z,L),z.update())}function st(z,L){let ee=z.colorSpace,X=z.format,re=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ee!==Gs&&ee!==rr&&(zt.getTransfer(ee)===en?(X!==ri||re!==nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),L}function Oe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=I,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=pe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Le}function x_(i,e){function t(n,r=rr){let s,o=zt.getTransfer(r);if(n===nr)return i.UNSIGNED_BYTE;if(n===Ff)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Uf)return i.INT;if(n===xr)return i.UNSIGNED_INT;if(n===ir)return i.FLOAT;if(n===ia)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===ri)return i.RGBA;if(n===Vo)return i.DEPTH_COMPONENT;if(n===sa)return i.DEPTH_STENCIL;if(n===ki)return i.RED;if(n===Bf)return i.RED_INTEGER;if(n===Rl)return i.RG;if(n===Of)return i.RG_INTEGER;if(n===zf)return i.RGBA_INTEGER;if(n===Il||n===Pl||n===Dl||n===Ll)if(o===en)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Il)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Il)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ll)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kf||n===Vf||n===Gf||n===Hf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===kf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wf||n===Xf||n===qf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wf||n===Xf)return o===en?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yf||n===Zf||n===Jf||n===$f||n===Kf||n===jf||n===Qf||n===eu||n===tu||n===nu||n===iu||n===ru||n===su||n===ou)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$f)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qf)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===iu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ru)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===su)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ou)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===au||n===lu||n===cu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===au)return o===en?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fu||n===uu||n===hu||n===du)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===du)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ra?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:v_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends Nr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,m=null,h=null,g=null,v=typeof XRWebGLBinding<"u",p=new Td,d={},_=t.getContextAttributes(),M=null,x=null,y=[],b=[],E=new Ke,T=null,w=new kn;w.viewport=new kt;let S=new kn;S.viewport=new kt;let A=[w,S],I=new wf,C=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let B=y[H];return B===void 0&&(B=new Yo,y[H]=B),B.getTargetRaySpace()},this.getControllerGrip=function(H){let B=y[H];return B===void 0&&(B=new Yo,y[H]=B),B.getGripSpace()},this.getHand=function(H){let B=y[H];return B===void 0&&(B=new Yo,y[H]=B),B.getHandSpace()};function F(H){let B=b.indexOf(H.inputSource);if(B===-1)return;let oe=y[B];oe!==void 0&&(oe.update(H.inputSource,H.frame,c||o),oe.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",V);for(let H=0;H<y.length;H++){let B=b[H];B!==null&&(b[H]=null,y[H].disconnect(B))}C=null,R=null,p.reset();for(let H in d)delete d[H];e.setRenderTarget(M),h=null,m=null,f=null,r=null,x=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",U),r.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,de=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?sa:Vo,de=_.stencil?ra:xr);let Pe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};f=this.getBinding(),m=f.createProjectionLayer(Pe),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new Ni(m.textureWidth,m.textureHeight,{format:ri,type:nr,depthTexture:new Ws(m.textureWidth,m.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Ni(h.framebufferWidth,h.framebufferHeight,{format:ri,type:nr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),K.setContext(r),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(H){for(let B=0;B<H.removed.length;B++){let oe=H.removed[B],de=b.indexOf(oe);de>=0&&(b[de]=null,y[de].disconnect(oe))}for(let B=0;B<H.added.length;B++){let oe=H.added[B],de=b.indexOf(oe);if(de===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=b.length){b.push(oe),de=Pe;break}else if(b[Pe]===null){b[Pe]=oe,de=Pe;break}if(de===-1)break}let Me=y[de];Me&&Me.connect(oe)}}let O=new W,Q=new W;function k(H,B,oe){O.setFromMatrixPosition(B.matrixWorld),Q.setFromMatrixPosition(oe.matrixWorld);let de=O.distanceTo(Q),Me=B.projectionMatrix.elements,Pe=oe.projectionMatrix.elements,pe=Me[14]/(Me[10]-1),P=Me[14]/(Me[10]+1),ce=(Me[9]+1)/Me[5],_e=(Me[9]-1)/Me[5],Te=(Me[8]-1)/Me[0],ge=(Pe[8]+1)/Pe[0],Fe=pe*Te,Le=pe*ge,Ee=de/(-Te+ge),st=Ee*-Te;if(B.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(st),H.translateZ(Ee),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Me[10]===-1)H.projectionMatrix.copy(B.projectionMatrix),H.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let Oe=pe+Ee,z=P+Ee,L=Fe-st,ee=Le+(de-st),X=ce*P/z*Oe,re=_e*P/z*Oe;H.projectionMatrix.makePerspective(L,ee,X,re,Oe,z),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function G(H,B){B===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(B.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let B=H.near,oe=H.far;p.texture!==null&&(p.depthNear>0&&(B=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),I.near=S.near=w.near=B,I.far=S.far=w.far=oe,(C!==I.near||R!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,R=I.far),I.layers.mask=H.layers.mask|6,w.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let de=H.parent,Me=I.cameras;G(I,de);for(let Pe=0;Pe<Me.length;Pe++)G(Me[Pe],de);Me.length===2?k(I,w,S):I.projectionMatrix.copy(w.projectionMatrix),q(H,I,de)};function q(H,B,oe){oe===null?H.matrix.copy(B.matrixWorld):(H.matrix.copy(oe.matrixWorld),H.matrix.invert(),H.matrix.multiply(B.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(B.projectionMatrix),H.projectionMatrixInverse.copy(B.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Go*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(m===null&&h===null))return l},this.setFoveation=function(H){l=H,m!==null&&(m.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(H){return d[H]};let Z=null;function ne(H,B){if(u=B.getViewerPose(c||o),g=B,u!==null){let oe=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let de=!1;oe.length!==I.cameras.length&&(I.cameras.length=0,de=!0);for(let P=0;P<oe.length;P++){let ce=oe[P],_e=null;if(h!==null)_e=h.getViewport(ce);else{let ge=f.getViewSubImage(m,ce);_e=ge.viewport,P===0&&(e.setRenderTargetTextures(x,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(x))}let Te=A[P];Te===void 0&&(Te=new kn,Te.layers.enable(P),Te.viewport=new kt,A[P]=Te),Te.matrix.fromArray(ce.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(ce.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(_e.x,_e.y,_e.width,_e.height),P===0&&(I.matrix.copy(Te.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),de===!0&&I.cameras.push(Te)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let P=f.getDepthInformation(oe[0]);P&&P.isValid&&P.texture&&p.init(P,r.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let P=0;P<oe.length;P++){let ce=oe[P].camera;if(ce){let _e=d[ce];_e||(_e=new yl,d[ce]=_e);let Te=f.getCameraImage(ce);_e.sourceTexture=Te}}}}for(let oe=0;oe<y.length;oe++){let de=b[oe],Me=y[oe];de!==null&&Me!==void 0&&Me.update(de,B,c||o)}Z&&Z(H,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}let K=new A1;K.setAnimationLoop(ne),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}},eo=new Un,__=new Ct;function b_(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,ld(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,_,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),m(p,d),d.isMeshPhysicalMaterial&&h(p,d,x)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),v(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,_,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Vn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Vn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=e.get(d),M=_.envMap,x=_.envMapRotation;M&&(p.envMap.value=M,eo.copy(x),eo.x*=-1,eo.y*=-1,eo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(eo.y*=-1,eo.z*=-1),p.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(eo)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,_,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function m(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function h(p,d,_){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Vn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let _=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function M_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let x=M.program;n.uniformBlockBinding(_,x)}function c(_,M){let x=r[_.id];x===void 0&&(g(_),x=u(_),r[_.id]=x,_.addEventListener("dispose",p));let y=M.program;n.updateUBOMapping(_,y);let b=e.render.frame;s[_.id]!==b&&(m(_),s[_.id]=b)}function u(_){let M=f();_.__bindingPointIndex=M;let x=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let M=r[_.id],x=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,E=x.length;b<E;b++){let T=Array.isArray(x[b])?x[b]:[x[b]];for(let w=0,S=T.length;w<S;w++){let A=T[w];if(h(A,b,w,y)===!0){let I=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],R=0;for(let F=0;F<C.length;F++){let U=C[F],V=v(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+R,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,x,y){let b=_.value,E=M+"_"+x;if(y[E]===void 0)return typeof b=="number"||typeof b=="boolean"?y[E]=b:y[E]=b.clone(),!0;{let T=y[E];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return y[E]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(_){let M=_.uniforms,x=0,y=16;for(let E=0,T=M.length;E<T;E++){let w=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,A=w.length;S<A;S++){let I=w[S],C=Array.isArray(I.value)?I.value:[I.value];for(let R=0,F=C.length;R<F;R++){let U=C[R],V=v(U),O=x%y,Q=O%V.boundary,k=O+Q;x+=Q,k!==0&&y-k<V.storage&&(x+=y-k),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=V.storage}}}let b=x%y;return b>0&&(x+=y-b),_.__size=x,_.__cache={},this}function v(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function p(_){let M=_.target;M.removeEventListener("dispose",p);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var Fl=class{constructor(e={}){let{canvas:t=K0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,d=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,y=!1;this._outputColorSpace=$t;let b=0,E=0,T=null,w=-1,S=null,A=new kt,I=new kt,C=null,R=new rt(0),F=0,U=t.width,V=t.height,O=1,Q=null,k=null,G=new kt(0,0,U,V),q=new kt(0,0,U,V),Z=!1,ne=new Ko,K=!1,H=!1,B=new Ct,oe=new W,de=new kt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function pe(){return T===null?O:1}let P=n;function ce(D,J){return t.getContext(D,J)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),P===null){let J="webgl2";if(P=ce(J,D),P===null)throw ce(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let _e,Te,ge,Fe,Le,Ee,st,Oe,z,L,ee,X,re,$,ve,be,Ae,j,se,ye,$e,qe,ze,Qe;function te(){_e=new ky(P),_e.init(),qe=new x_(P,_e),Te=new Ly(P,_e,e,qe),ge=new m_(P,_e),Te.reversedDepthBuffer&&m&&ge.buffers.depth.setReversed(!0),Fe=new Hy(P),Le=new n_,Ee=new g_(P,_e,ge,Le,Te,qe,Fe),st=new Fy(x),Oe=new zy(x),z=new J2(P),ze=new Py(P,z),L=new Vy(P,z,Fe,ze),ee=new Xy(P,L,z,Fe),se=new Wy(P,Te,Ee),be=new Uy(Le),X=new t_(x,st,Oe,_e,Te,ze,be),re=new b_(x,Le),$=new r_,ve=new f_(_e),j=new Iy(x,st,Oe,ge,ee,h,l),Ae=new d_(x,ee,Te),Qe=new M_(P,Fe,Te,ge),ye=new Dy(P,_e,Fe),$e=new Gy(P,_e,Fe),Fe.programs=X.programs,x.capabilities=Te,x.extensions=_e,x.properties=Le,x.renderLists=$,x.shadowMap=Ae,x.state=ge,x.info=Fe}te();let Ge=new Ad(x,P);this.xr=Ge,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let D=_e.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=_e.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(D){D!==void 0&&(O=D,this.setSize(U,V,!1))},this.getSize=function(D){return D.set(U,V)},this.setSize=function(D,J,le=!0){if(Ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=D,V=J,t.width=Math.floor(D*O),t.height=Math.floor(J*O),le===!0&&(t.style.width=D+"px",t.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(U*O,V*O).floor()},this.setDrawingBufferSize=function(D,J,le){U=D,V=J,O=le,t.width=Math.floor(D*le),t.height=Math.floor(J*le),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(G)},this.setViewport=function(D,J,le,ue){D.isVector4?G.set(D.x,D.y,D.z,D.w):G.set(D,J,le,ue),ge.viewport(A.copy(G).multiplyScalar(O).round())},this.getScissor=function(D){return D.copy(q)},this.setScissor=function(D,J,le,ue){D.isVector4?q.set(D.x,D.y,D.z,D.w):q.set(D,J,le,ue),ge.scissor(I.copy(q).multiplyScalar(O).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(D){ge.setScissorTest(Z=D)},this.setOpaqueSort=function(D){Q=D},this.setTransparentSort=function(D){k=D},this.getClearColor=function(D){return D.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,le=!0){let ue=0;if(D){let ie=!1;if(T!==null){let Ne=T.texture.format;ie=Ne===zf||Ne===Of||Ne===Bf}if(ie){let Ne=T.texture.type,He=Ne===nr||Ne===xr||Ne===na||Ne===ra||Ne===Ff||Ne===Nf,Je=j.getClearColor(),Ze=j.getClearAlpha(),lt=Je.r,ft=Je.g,ut=Je.b;He?(g[0]=lt,g[1]=ft,g[2]=ut,g[3]=Ze,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=lt,v[1]=ft,v[2]=ut,v[3]=Ze,P.clearBufferiv(P.COLOR,0,v))}else ue|=P.COLOR_BUFFER_BIT}J&&(ue|=P.DEPTH_BUFFER_BIT),le&&(ue|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),j.dispose(),$.dispose(),ve.dispose(),Le.dispose(),st.dispose(),Oe.dispose(),ee.dispose(),ze.dispose(),Qe.dispose(),X.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",Ri),Ge.removeEventListener("sessionend",N),ae.stop()};function Xe(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function tt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let D=Fe.autoReset,J=Ae.enabled,le=Ae.autoUpdate,ue=Ae.needsUpdate,ie=Ae.type;te(),Fe.autoReset=D,Ae.enabled=J,Ae.autoUpdate=le,Ae.needsUpdate=ue,Ae.type=ie}function ke(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ue(D){let J=D.target;J.removeEventListener("dispose",Ue),at(J)}function at(D){xt(D),Le.remove(D)}function xt(D){let J=Le.get(D).programs;J!==void 0&&(J.forEach(function(le){X.releaseProgram(le)}),D.isShaderMaterial&&X.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,le,ue,ie,Ne){J===null&&(J=Me);let He=ie.isMesh&&ie.matrixWorld.determinant()<0,Je=Se(D,J,le,ue,ie);ge.setMaterial(ue,He);let Ze=le.index,lt=1;if(ue.wireframe===!0){if(Ze=L.getWireframeAttribute(le),Ze===void 0)return;lt=2}let ft=le.drawRange,ut=le.attributes.position,Et=ft.start*lt,Wt=(ft.start+ft.count)*lt;Ne!==null&&(Et=Math.max(Et,Ne.start*lt),Wt=Math.min(Wt,(Ne.start+Ne.count)*lt)),Ze!==null?(Et=Math.max(Et,0),Wt=Math.min(Wt,Ze.count)):ut!=null&&(Et=Math.max(Et,0),Wt=Math.min(Wt,ut.count));let un=Wt-Et;if(un<0||un===1/0)return;ze.setup(ie,ue,Je,le,Ze);let Jt,Xt=ye;if(Ze!==null&&(Jt=z.get(Ze),Xt=$e,Xt.setIndex(Jt)),ie.isMesh)ue.wireframe===!0?(ge.setLineWidth(ue.wireframeLinewidth*pe()),Xt.setMode(P.LINES)):Xt.setMode(P.TRIANGLES);else if(ie.isLine){let ht=ue.linewidth;ht===void 0&&(ht=1),ge.setLineWidth(ht*pe()),ie.isLineSegments?Xt.setMode(P.LINES):ie.isLineLoop?Xt.setMode(P.LINE_LOOP):Xt.setMode(P.LINE_STRIP)}else ie.isPoints?Xt.setMode(P.POINTS):ie.isSprite&&Xt.setMode(P.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Xt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Xt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let ht=ie._multiDrawStarts,jt=ie._multiDrawCounts,Ft=ie._multiDrawCount,mi=Ze?z.get(Ze).bytesPerElement:1,yo=Le.get(ue).currentProgram.getUniforms();for(let gi=0;gi<Ft;gi++)yo.setValue(P,"_gl_DrawID",gi),Xt.render(ht[gi]/mi,jt[gi])}else if(ie.isInstancedMesh)Xt.renderInstances(Et,un,ie.count);else if(le.isInstancedBufferGeometry){let ht=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,jt=Math.min(le.instanceCount,ht);Xt.renderInstances(Et,un,jt)}else Xt.render(Et,un)};function Zt(D,J,le){D.transparent===!0&&D.side===wt&&D.forceSinglePass===!1?(D.side=Vn,D.needsUpdate=!0,fe(D,J,le),D.side=tr,D.needsUpdate=!0,fe(D,J,le),D.side=wt):fe(D,J,le)}this.compile=function(D,J,le=null){le===null&&(le=D),d=ve.get(le),d.init(J),M.push(d),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(d.pushLight(ie),ie.castShadow&&d.pushShadow(ie))}),D!==le&&D.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(d.pushLight(ie),ie.castShadow&&d.pushShadow(ie))}),d.setupLights();let ue=new Set;return D.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ne=ie.material;if(Ne)if(Array.isArray(Ne))for(let He=0;He<Ne.length;He++){let Je=Ne[He];Zt(Je,le,ie),ue.add(Je)}else Zt(Ne,le,ie),ue.add(Ne)}),d=M.pop(),ue},this.compileAsync=function(D,J,le=null){let ue=this.compile(D,J,le);return new Promise(ie=>{function Ne(){if(ue.forEach(function(He){Le.get(He).currentProgram.isReady()&&ue.delete(He)}),ue.size===0){ie(D);return}setTimeout(Ne,10)}_e.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Ht=null;function Zi(D){Ht&&Ht(D)}function Ri(){ae.stop()}function N(){ae.start()}let ae=new A1;ae.setAnimationLoop(Zi),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(D){Ht=D,Ge.setAnimationLoop(D),D===null?ae.stop():ae.start()},Ge.addEventListener("sessionstart",Ri),Ge.addEventListener("sessionend",N),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(J),J=Ge.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,J,T),d=ve.get(D,M.length),d.init(J),M.push(d),B.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ne.setFromProjectionMatrix(B,er,J.reversedDepth),H=this.localClippingEnabled,K=be.init(this.clippingPlanes,H),p=$.get(D,_.length),p.init(),_.push(p),Ge.enabled===!0&&Ge.isPresenting===!0){let Ne=x.xr.getDepthSensingMesh();Ne!==null&&Y(Ne,J,-1/0,x.sortObjects)}Y(D,J,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Q,k),Pe=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,Pe&&j.addToRenderList(p,D),this.info.render.frame++,K===!0&&be.beginShadows();let le=d.state.shadowsArray;Ae.render(le,D,J),K===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=p.opaque,ie=p.transmissive;if(d.setupLights(),J.isArrayCamera){let Ne=J.cameras;if(ie.length>0)for(let He=0,Je=Ne.length;He<Je;He++){let Ze=Ne[He];he(ue,ie,D,Ze)}Pe&&j.render(D);for(let He=0,Je=Ne.length;He<Je;He++){let Ze=Ne[He];me(p,D,Ze,Ze.viewport)}}else ie.length>0&&he(ue,ie,D,J),Pe&&j.render(D),me(p,D,J);T!==null&&E===0&&(Ee.updateMultisampleRenderTarget(T),Ee.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(x,D,J),ze.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],K===!0&&be.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Y(D,J,le,ue){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)le=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)d.pushLight(D),D.castShadow&&d.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ne.intersectsSprite(D)){ue&&de.setFromMatrixPosition(D.matrixWorld).applyMatrix4(B);let He=ee.update(D),Je=D.material;Je.visible&&p.push(D,He,Je,le,de.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ne.intersectsObject(D))){let He=ee.update(D),Je=D.material;if(ue&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),de.copy(D.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),de.copy(He.boundingSphere.center)),de.applyMatrix4(D.matrixWorld).applyMatrix4(B)),Array.isArray(Je)){let Ze=He.groups;for(let lt=0,ft=Ze.length;lt<ft;lt++){let ut=Ze[lt],Et=Je[ut.materialIndex];Et&&Et.visible&&p.push(D,He,Et,le,de.z,ut)}}else Je.visible&&p.push(D,He,Je,le,de.z,null)}}let Ne=D.children;for(let He=0,Je=Ne.length;He<Je;He++)Y(Ne[He],J,le,ue)}function me(D,J,le,ue){let ie=D.opaque,Ne=D.transmissive,He=D.transparent;d.setupLightsView(le),K===!0&&be.setGlobalState(x.clippingPlanes,le),ue&&ge.viewport(A.copy(ue)),ie.length>0&&xe(ie,J,le),Ne.length>0&&xe(Ne,J,le),He.length>0&&xe(He,J,le),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function he(D,J,le,ue){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ue.id]===void 0&&(d.state.transmissionRenderTarget[ue.id]=new Ni(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?ia:nr,minFilter:sn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let Ne=d.state.transmissionRenderTarget[ue.id],He=ue.viewport||A;Ne.setSize(He.z*x.transmissionResolutionScale,He.w*x.transmissionResolutionScale);let Je=x.getRenderTarget(),Ze=x.getActiveCubeFace(),lt=x.getActiveMipmapLevel();x.setRenderTarget(Ne),x.getClearColor(R),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Pe&&j.render(le);let ft=x.toneMapping;x.toneMapping=kr;let ut=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),d.setupLightsView(ue),K===!0&&be.setGlobalState(x.clippingPlanes,ue),xe(D,le,ue),Ee.updateMultisampleRenderTarget(Ne),Ee.updateRenderTargetMipmap(Ne),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Wt=0,un=J.length;Wt<un;Wt++){let Jt=J[Wt],Xt=Jt.object,ht=Jt.geometry,jt=Jt.material,Ft=Jt.group;if(jt.side===wt&&Xt.layers.test(ue.layers)){let mi=jt.side;jt.side=Vn,jt.needsUpdate=!0,we(Xt,le,ue,ht,jt,Ft),jt.side=mi,jt.needsUpdate=!0,Et=!0}}Et===!0&&(Ee.updateMultisampleRenderTarget(Ne),Ee.updateRenderTargetMipmap(Ne))}x.setRenderTarget(Je,Ze,lt),x.setClearColor(R,F),ut!==void 0&&(ue.viewport=ut),x.toneMapping=ft}function xe(D,J,le){let ue=J.isScene===!0?J.overrideMaterial:null;for(let ie=0,Ne=D.length;ie<Ne;ie++){let He=D[ie],Je=He.object,Ze=He.geometry,lt=He.group,ft=He.material;ft.allowOverride===!0&&ue!==null&&(ft=ue),Je.layers.test(le.layers)&&we(Je,J,le,Ze,ft,lt)}}function we(D,J,le,ue,ie,Ne){D.onBeforeRender(x,J,le,ue,ie,Ne),D.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ie.onBeforeRender(x,J,le,ue,D,Ne),ie.transparent===!0&&ie.side===wt&&ie.forceSinglePass===!1?(ie.side=Vn,ie.needsUpdate=!0,x.renderBufferDirect(le,J,ue,ie,D,Ne),ie.side=tr,ie.needsUpdate=!0,x.renderBufferDirect(le,J,ue,ie,D,Ne),ie.side=wt):x.renderBufferDirect(le,J,ue,ie,D,Ne),D.onAfterRender(x,J,le,ue,ie,Ne)}function fe(D,J,le){J.isScene!==!0&&(J=Me);let ue=Le.get(D),ie=d.state.lights,Ne=d.state.shadowsArray,He=ie.state.version,Je=X.getParameters(D,ie.state,Ne,J,le),Ze=X.getProgramCacheKey(Je),lt=ue.programs;ue.environment=D.isMeshStandardMaterial?J.environment:null,ue.fog=J.fog,ue.envMap=(D.isMeshStandardMaterial?Oe:st).get(D.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,lt===void 0&&(D.addEventListener("dispose",Ue),lt=new Map,ue.programs=lt);let ft=lt.get(Ze);if(ft!==void 0){if(ue.currentProgram===ft&&ue.lightsStateVersion===He)return Ve(D,Je),ft}else Je.uniforms=X.getUniforms(D),D.onBeforeCompile(Je,x),ft=X.acquireProgram(Je,Ze),lt.set(Ze,ft),ue.uniforms=Je.uniforms;let ut=ue.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ut.clippingPlanes=be.uniform),Ve(D,Je),ue.needsLights=Ye(D),ue.lightsStateVersion=He,ue.needsLights&&(ut.ambientLightColor.value=ie.state.ambient,ut.lightProbe.value=ie.state.probe,ut.directionalLights.value=ie.state.directional,ut.directionalLightShadows.value=ie.state.directionalShadow,ut.spotLights.value=ie.state.spot,ut.spotLightShadows.value=ie.state.spotShadow,ut.rectAreaLights.value=ie.state.rectArea,ut.ltc_1.value=ie.state.rectAreaLTC1,ut.ltc_2.value=ie.state.rectAreaLTC2,ut.pointLights.value=ie.state.point,ut.pointLightShadows.value=ie.state.pointShadow,ut.hemisphereLights.value=ie.state.hemi,ut.directionalShadowMap.value=ie.state.directionalShadowMap,ut.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,ut.spotShadowMap.value=ie.state.spotShadowMap,ut.spotLightMatrix.value=ie.state.spotLightMatrix,ut.spotLightMap.value=ie.state.spotLightMap,ut.pointShadowMap.value=ie.state.pointShadowMap,ut.pointShadowMatrix.value=ie.state.pointShadowMatrix),ue.currentProgram=ft,ue.uniformsList=null,ft}function nt(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=la.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Ve(D,J){let le=Le.get(D);le.outputColorSpace=J.outputColorSpace,le.batching=J.batching,le.batchingColor=J.batchingColor,le.instancing=J.instancing,le.instancingColor=J.instancingColor,le.instancingMorph=J.instancingMorph,le.skinning=J.skinning,le.morphTargets=J.morphTargets,le.morphNormals=J.morphNormals,le.morphColors=J.morphColors,le.morphTargetsCount=J.morphTargetsCount,le.numClippingPlanes=J.numClippingPlanes,le.numIntersection=J.numClipIntersection,le.vertexAlphas=J.vertexAlphas,le.vertexTangents=J.vertexTangents,le.toneMapping=J.toneMapping}function Se(D,J,le,ue,ie){J.isScene!==!0&&(J=Me),Ee.resetTextureUnits();let Ne=J.fog,He=ue.isMeshStandardMaterial?J.environment:null,Je=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Gs,Ze=(ue.isMeshStandardMaterial?Oe:st).get(ue.envMap||He),lt=ue.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ft=!!le.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),ut=!!le.morphAttributes.position,Et=!!le.morphAttributes.normal,Wt=!!le.morphAttributes.color,un=kr;ue.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(un=x.toneMapping);let Jt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Xt=Jt!==void 0?Jt.length:0,ht=Le.get(ue),jt=d.state.lights;if(K===!0&&(H===!0||D!==S)){let ni=D===S&&ue.id===w;be.setState(ue,D,ni)}let Ft=!1;ue.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==jt.state.version||ht.outputColorSpace!==Je||ie.isBatchedMesh&&ht.batching===!1||!ie.isBatchedMesh&&ht.batching===!0||ie.isBatchedMesh&&ht.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&ht.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&ht.instancing===!1||!ie.isInstancedMesh&&ht.instancing===!0||ie.isSkinnedMesh&&ht.skinning===!1||!ie.isSkinnedMesh&&ht.skinning===!0||ie.isInstancedMesh&&ht.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ht.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ht.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ht.instancingMorph===!1&&ie.morphTexture!==null||ht.envMap!==Ze||ue.fog===!0&&ht.fog!==Ne||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==be.numPlanes||ht.numIntersection!==be.numIntersection)||ht.vertexAlphas!==lt||ht.vertexTangents!==ft||ht.morphTargets!==ut||ht.morphNormals!==Et||ht.morphColors!==Wt||ht.toneMapping!==un||ht.morphTargetsCount!==Xt)&&(Ft=!0):(Ft=!0,ht.__version=ue.version);let mi=ht.currentProgram;Ft===!0&&(mi=fe(ue,J,ie));let yo=!1,gi=!1,ka=!1,gn=mi.getUniforms(),Ii=ht.uniforms;if(ge.useProgram(mi.program)&&(yo=!0,gi=!0,ka=!0),ue.id!==w&&(w=ue.id,gi=!0),yo||S!==D){ge.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),gn.setValue(P,"projectionMatrix",D.projectionMatrix),gn.setValue(P,"viewMatrix",D.matrixWorldInverse);let ci=gn.map.cameraPosition;ci!==void 0&&ci.setValue(P,oe.setFromMatrixPosition(D.matrixWorld)),Te.logarithmicDepthBuffer&&gn.setValue(P,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&gn.setValue(P,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,gi=!0,ka=!0)}if(ie.isSkinnedMesh){gn.setOptional(P,ie,"bindMatrix"),gn.setOptional(P,ie,"bindMatrixInverse");let ni=ie.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),gn.setValue(P,"boneTexture",ni.boneTexture,Ee))}ie.isBatchedMesh&&(gn.setOptional(P,ie,"batchingTexture"),gn.setValue(P,"batchingTexture",ie._matricesTexture,Ee),gn.setOptional(P,ie,"batchingIdTexture"),gn.setValue(P,"batchingIdTexture",ie._indirectTexture,Ee),gn.setOptional(P,ie,"batchingColorTexture"),ie._colorsTexture!==null&&gn.setValue(P,"batchingColorTexture",ie._colorsTexture,Ee));let Pi=le.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&se.update(ie,le,mi),(gi||ht.receiveShadow!==ie.receiveShadow)&&(ht.receiveShadow=ie.receiveShadow,gn.setValue(P,"receiveShadow",ie.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Ii.envMap.value=Ze,Ii.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&J.environment!==null&&(Ii.envMapIntensity.value=J.environmentIntensity),gi&&(gn.setValue(P,"toneMappingExposure",x.toneMappingExposure),ht.needsLights&&We(Ii,ka),Ne&&ue.fog===!0&&re.refreshFogUniforms(Ii,Ne),re.refreshMaterialUniforms(Ii,ue,O,V,d.state.transmissionRenderTarget[D.id]),la.upload(P,nt(ht),Ii,Ee)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(la.upload(P,nt(ht),Ii,Ee),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&gn.setValue(P,"center",ie.center),gn.setValue(P,"modelViewMatrix",ie.modelViewMatrix),gn.setValue(P,"normalMatrix",ie.normalMatrix),gn.setValue(P,"modelMatrix",ie.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let ni=ue.uniformsGroups;for(let ci=0,sh=ni.length;ci<sh;ci++){let Is=ni[ci];Qe.update(Is,mi),Qe.bind(Is,mi)}}return mi}function We(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Ye(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,J,le){let ue=Le.get(D);ue.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),Le.get(D.texture).__webglTexture=J,Le.get(D.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:le,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,J){let le=Le.get(D);le.__webglFramebuffer=J,le.__useDefaultFramebuffer=J===void 0};let Ce=P.createFramebuffer();this.setRenderTarget=function(D,J=0,le=0){T=D,b=J,E=le;let ue=!0,ie=null,Ne=!1,He=!1;if(D){let Ze=Le.get(D);if(Ze.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(P.FRAMEBUFFER,null),ue=!1;else if(Ze.__webglFramebuffer===void 0)Ee.setupRenderTarget(D);else if(Ze.__hasExternalTextures)Ee.rebindTextures(D,Le.get(D.texture).__webglTexture,Le.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ut=D.depthTexture;if(Ze.__boundDepthTexture!==ut){if(ut!==null&&Le.has(ut)&&(D.width!==ut.image.width||D.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(D)}}let lt=D.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(He=!0);let ft=Le.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ft[J])?ie=ft[J][le]:ie=ft[J],Ne=!0):D.samples>0&&Ee.useMultisampledRTT(D)===!1?ie=Le.get(D).__webglMultisampledFramebuffer:Array.isArray(ft)?ie=ft[le]:ie=ft,A.copy(D.viewport),I.copy(D.scissor),C=D.scissorTest}else A.copy(G).multiplyScalar(O).floor(),I.copy(q).multiplyScalar(O).floor(),C=Z;if(le!==0&&(ie=Ce),ge.bindFramebuffer(P.FRAMEBUFFER,ie)&&ue&&ge.drawBuffers(D,ie),ge.viewport(A),ge.scissor(I),ge.setScissorTest(C),Ne){let Ze=Le.get(D.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ze.__webglTexture,le)}else if(He){let Ze=J;for(let lt=0;lt<D.textures.length;lt++){let ft=Le.get(D.textures[lt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+lt,ft.__webglTexture,le,Ze)}}else if(D!==null&&le!==0){let Ze=Le.get(D.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ze.__webglTexture,le)}w=-1},this.readRenderTargetPixels=function(D,J,le,ue,ie,Ne,He,Je=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Le.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&He!==void 0&&(Ze=Ze[He]),Ze){ge.bindFramebuffer(P.FRAMEBUFFER,Ze);try{let lt=D.textures[Je],ft=lt.format,ut=lt.type;if(!Te.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-ue&&le>=0&&le<=D.height-ie&&(D.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Je),P.readPixels(J,le,ue,ie,qe.convert(ft),qe.convert(ut),Ne))}finally{let lt=T!==null?Le.get(T).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(D,J,le,ue,ie,Ne,He,Je=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Le.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&He!==void 0&&(Ze=Ze[He]),Ze)if(J>=0&&J<=D.width-ue&&le>=0&&le<=D.height-ie){ge.bindFramebuffer(P.FRAMEBUFFER,Ze);let lt=D.textures[Je],ft=lt.format,ut=lt.type;if(!Te.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Et),P.bufferData(P.PIXEL_PACK_BUFFER,Ne.byteLength,P.STREAM_READ),D.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Je),P.readPixels(J,le,ue,ie,qe.convert(ft),qe.convert(ut),0);let Wt=T!==null?Le.get(T).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,Wt);let un=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await j0(P,un,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Et),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ne),P.deleteBuffer(Et),P.deleteSync(un),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,J=null,le=0){let ue=Math.pow(2,-le),ie=Math.floor(D.image.width*ue),Ne=Math.floor(D.image.height*ue),He=J!==null?J.x:0,Je=J!==null?J.y:0;Ee.setTexture2D(D,0),P.copyTexSubImage2D(P.TEXTURE_2D,le,0,0,He,Je,ie,Ne),ge.unbindTexture()};let De=P.createFramebuffer(),je=P.createFramebuffer();this.copyTextureToTexture=function(D,J,le=null,ue=null,ie=0,Ne=null){Ne===null&&(ie!==0?(Wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ne=ie,ie=0):Ne=0);let He,Je,Ze,lt,ft,ut,Et,Wt,un,Jt=D.isCompressedTexture?D.mipmaps[Ne]:D.image;if(le!==null)He=le.max.x-le.min.x,Je=le.max.y-le.min.y,Ze=le.isBox3?le.max.z-le.min.z:1,lt=le.min.x,ft=le.min.y,ut=le.isBox3?le.min.z:0;else{let Pi=Math.pow(2,-ie);He=Math.floor(Jt.width*Pi),Je=Math.floor(Jt.height*Pi),D.isDataArrayTexture?Ze=Jt.depth:D.isData3DTexture?Ze=Math.floor(Jt.depth*Pi):Ze=1,lt=0,ft=0,ut=0}ue!==null?(Et=ue.x,Wt=ue.y,un=ue.z):(Et=0,Wt=0,un=0);let Xt=qe.convert(J.format),ht=qe.convert(J.type),jt;J.isData3DTexture?(Ee.setTexture3D(J,0),jt=P.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ee.setTexture2DArray(J,0),jt=P.TEXTURE_2D_ARRAY):(Ee.setTexture2D(J,0),jt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,J.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,J.unpackAlignment);let Ft=P.getParameter(P.UNPACK_ROW_LENGTH),mi=P.getParameter(P.UNPACK_IMAGE_HEIGHT),yo=P.getParameter(P.UNPACK_SKIP_PIXELS),gi=P.getParameter(P.UNPACK_SKIP_ROWS),ka=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Jt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Jt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,lt),P.pixelStorei(P.UNPACK_SKIP_ROWS,ft),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ut);let gn=D.isDataArrayTexture||D.isData3DTexture,Ii=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){let Pi=Le.get(D),ni=Le.get(J),ci=Le.get(Pi.__renderTarget),sh=Le.get(ni.__renderTarget);ge.bindFramebuffer(P.READ_FRAMEBUFFER,ci.__webglFramebuffer),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,sh.__webglFramebuffer);for(let Is=0;Is<Ze;Is++)gn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.get(D).__webglTexture,ie,ut+Is),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.get(J).__webglTexture,Ne,un+Is)),P.blitFramebuffer(lt,ft,He,Je,Et,Wt,He,Je,P.DEPTH_BUFFER_BIT,P.NEAREST);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ie!==0||D.isRenderTargetTexture||Le.has(D)){let Pi=Le.get(D),ni=Le.get(J);ge.bindFramebuffer(P.READ_FRAMEBUFFER,De),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,je);for(let ci=0;ci<Ze;ci++)gn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pi.__webglTexture,ie,ut+ci):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pi.__webglTexture,ie),Ii?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ni.__webglTexture,Ne,un+ci):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ni.__webglTexture,Ne),ie!==0?P.blitFramebuffer(lt,ft,He,Je,Et,Wt,He,Je,P.COLOR_BUFFER_BIT,P.NEAREST):Ii?P.copyTexSubImage3D(jt,Ne,Et,Wt,un+ci,lt,ft,He,Je):P.copyTexSubImage2D(jt,Ne,Et,Wt,lt,ft,He,Je);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ii?D.isDataTexture||D.isData3DTexture?P.texSubImage3D(jt,Ne,Et,Wt,un,He,Je,Ze,Xt,ht,Jt.data):J.isCompressedArrayTexture?P.compressedTexSubImage3D(jt,Ne,Et,Wt,un,He,Je,Ze,Xt,Jt.data):P.texSubImage3D(jt,Ne,Et,Wt,un,He,Je,Ze,Xt,ht,Jt):D.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ne,Et,Wt,He,Je,Xt,ht,Jt.data):D.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ne,Et,Wt,Jt.width,Jt.height,Xt,Jt.data):P.texSubImage2D(P.TEXTURE_2D,Ne,Et,Wt,He,Je,Xt,ht,Jt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ft),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mi),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yo),P.pixelStorei(P.UNPACK_SKIP_ROWS,gi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ka),Ne===0&&J.generateMipmaps&&P.generateMipmap(jt),ge.unbindTexture()},this.initRenderTarget=function(D){Le.get(D).__webglFramebuffer===void 0&&Ee.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ee.setTextureCube(D,0):D.isData3DTexture?Ee.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ee.setTexture2DArray(D,0):Ee.setTexture2D(D,0),ge.unbindTexture()},this.resetState=function(){b=0,E=0,T=null,ge.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var P1=[[.72,1.17,1.775],[.737,1.077,1.993],[.851,1.063,1.954],[.63,1.075,1.952]],w_=[.69,1.258,2.055],S_=[.68,1.012,1.961];function T_(i,e){if(i===3){if(e===1||e===4)return w_;if(e===2)return S_}return P1[i]||P1[0]}function D1(i,e){let t=new mn,n=new Dt(2,2);t.setIndex(n.index),t.setAttribute("position",n.attributes.position);let r=new qt(new Float32Array(80),4).setUsage(Mt),s=new qt(new Float32Array(80),4).setUsage(Mt);t.setAttribute("lamp",r),t.setAttribute("styleData",s);let o=new yt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{surface:{value:e}},vertexShader:`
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
   }`}),a=new ot(t,o);a.frustumCulled=!1,a.name="Storm tail lamps",a.visible=!1,i.add(a);let l=new W,c=new W,u=new Ct;return(f,m,h,g,v,p,d)=>{if(a.visible=!1,!m||m.strength<=0)return;let _=0,M=.5*d*f.projectionMatrix.elements[5];for(let x of h.list){let y=v[x.i];if(x===g||!y?.group.visible||x.out||x.reboot||x.done)continue;let b=y.shell;c.copy(f.position).applyMatrix4(u.copy(b.matrixWorld).invert());let E=vr.smoothstep(c.z/Math.max(.01,c.length()),.21,.76);if(E<=0||c.z<2.1)continue;let[T,w,S]=T_(h.series,x.model);for(let A of[-1,1]){l.set(A*T,w,S).applyMatrix4(b.matrixWorld).applyMatrix4(f.matrixWorldInverse);let I=-l.z;if(I<1||I>66||(l.applyMatrix4(f.projectionMatrix),Math.abs(l.x)>1||Math.abs(l.y)>1))continue;let C=E*(1-vr.smoothstep(I,26,66))*Math.min(1,m.strength*1.35),R=Math.max(10,.98*M/I);r.setXYZW(_,l.x,l.y,I,C),s.setXYZW(_++,2*R/p,2*R/d,h.series===1?.78:1.06,.53+.47*m.strength)}}t.instanceCount=_,a.visible=_>0,_&&(r.needsUpdate=s.needsUpdate=!0)}}var _u=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function bu(i){if(!i||i.beach||i.test||i.t<22)return null;let e=Math.floor((i.t-22)/51),t=i.t-22-e*51-e%3*3;if(!(t>=0&&t<7.6))return null;let n=e%2?-1:1,r=_u(t/2.55)*_u((7.6-t)/2.35);return{age:t,direction:n,strength:r,wind:r*(.86+.09*Math.sin(t*4)+.05*Math.sin(t*12))}}var fa;function Mu(){if(fa)return fa;let i=256;fa=new Uint8Array(i*i);let e=113,t=Float32Array.from(fa,()=>((e=Math.imul(e,1664525)+1013904223)>>>0)/4294967296);for(let n=0;n<i;n++)for(let r=0;r<i;r++){let s=0;for(let o=4,a=.56;o<=256;o*=2,a*=.52){let l=r*o/i,c=n*o/i,u=Math.floor(l),f=Math.floor(c),m=_u(l-u),h=_u(c-f),g=u,v=(u+1)%o,p=f*i,d=(f+1)%o*i;s+=a*((t[p+g]*(1-m)+t[p+v]*m)*(1-h)+(t[d+g]*(1-m)+t[d+v]*m)*h-.5)}fa[n*i+r]=Math.round(255*Math.max(0,Math.min(1,.5+1.32*s)))}return fa}function L1(){let i=new rn(Mu(),256,256,ki);return i.wrapS=i.wrapT=nn,i.magFilter=Nt,i.minFilter=sn,i.generateMipmaps=!0,i.needsUpdate=!0,i}var U1=`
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
`;var{abs:F1,cos:Cd,sin:Vr,floor:N1,max:A_}=Math,wu=i=>{let e=Be(i,0,1);return e*e*(3-2*e)};function Su(i,e,t,n){let r=A_(0,N1((i-36)/62));for(let s=r;s<=r+3;s++){let o=28+s*62+9*Vr(s*14.8),a=o-i;if(a>146||a<-24)continue;let l=wu((146-a)/52)*wu((a+24)/14),c=t||Vr(.58*s+1)>0?1:-1,u=c*(9.8+2.2*Cd(s*7.42)),f=e*u+1.25*Vr(e*1.83+s)+s*13.17;for(let m=0;m<20;m++){let h=39.3*s+m*12.83,g=m<2?"brush":m<4?"can":m<9?"tape":"dust",v=m>=14,p=-10+f*(v?1.56:g==="tape"?1.17:1)+m*20.14+4.6*Vr(h+1),d=p-48*N1((p+24)/48),_=o+9*Vr(h*7.35)+1.15*Vr(h+e*2.14),M=t?xi(_,e):26,x=l*wu((23-F1(d))/6)*wu((M-d)/(g==="dust"?5:1.5));if(x<=.002)continue;let y=pt(_)+d,b=Re(y,_),E=F1(Vr(h+p*.74)),T=h-p*1.83;if(g==="dust"){let w=v?.29:.5;n(g,y,b+(v?.1:.42+.41*E),_,x*w,h,(v?12:9.6)+2*Vr(h+e),v?.46:2.5+1.1*E,h+e*c*.68)}else if(g==="brush"){let w=.51+.13*Cd(h*5.1);n(g,y,b+w*.91+E*E*.28,_,x,T,w,w,b)}else g==="can"?n(g,y,b+.14+.32*E,_,x,T*2.72,.14,.3,b):n(g,y,b+.14+(1.35+.42*Vr(h))*E*E,_,x,T*.48,.33+.12*Cd(h),.074,b)}}}function E_(){let i=[],e=[],t=137,n=()=>((t=Math.imul(t,1664525)+1013904223>>>0)>>>0)/4294967296,r=()=>new W(n()-.5,n()-.5,n()-.5).normalize();function s(a,l,c,u){let f=a.clone().addScaledVector(l,u);i.push(...a.toArray(),...f.toArray());let m=(1.05-c*.17)*(.54+n()*.58);if(e.push(.26*m,.104*m,.028*m,.51*m,.26*m,.072*m),c>0)for(let h=0;h<2;h++)s(f,l.clone().addScaledVector(r(),.84).normalize(),c-1,u*(.61+n()*.28))}for(let a=0;a<26;a++)s(new W,r(),4,.29+n()*.1);let o=new mt;return o.setAttribute("position",new ct(i,3)),o.setAttribute("color",new ct(e,3)),o}function C_(i,e){let t=new mn,n=new Dt;t.setIndex(n.index),t.setAttribute("position",n.attributes.position);let r=()=>new qt(new Float32Array(176),4).setUsage(Mt),s=r(),o=r();t.setAttribute("center",s),t.setAttribute("shape",o);let a=new yt({uniforms:{mist:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),l=new ot(t,a);return l.frustumCulled=!1,l.renderOrder=2,l.name="Windblown sand",i.add(l),{add(c,u,f,m,h,g,v){let p=t.instanceCount++;s.setXYZW(p,c,u,-f,m),o.setXYZW(p,h,g,0,v)},reset(){t.instanceCount=0},flush(){l.visible=!!t.instanceCount,s.needsUpdate=o.needsUpdate=!0}}}function B1(i,e){let t=C_(i,e),n=E_(),r=[],s=new Vt;function o(g,v,p,d){let _=new bn(g,v,p);return _.name=d,_.frustumCulled=!1,_.instanceMatrix.setUsage(Mt),i.add(_),_}let a=o(new Oi(.94,.94,1,8),new _t({metalness:.57,roughness:.42}),8,"Rolling scrap"),l=o(new Dt,new Or({side:wt}),20,"Torn pennants"),c=o(new _l(1,12).rotateX(-Math.PI/2),new Bt({color:4399892,transparent:!0,opacity:.27,depthWrite:!1}),16,"Brush shadows"),u=new rt,f=0;function m(g,v,p,d,_,M,x,y,b,E){s.position.set(v,p,-d),s.rotation.set(_,M,x),s.scale.set(y,b,E),s.updateMatrix(),g.setMatrixAt(g.count++,s.matrix)}function h(g,v,p,d,_,M,x,y,b){if(g==="dust"){t.add(v,p,d,_,x,y,b);return}if(g==="brush"){if(f>=r.length){let T=new Hs(n,new ds({vertexColors:!0,transparent:!0,depthWrite:!1}));T.name="Tumbleweed",i.add(T),r.push(T)}let E=r[f++];E.visible=!0,E.position.set(v,p,-d),E.material.opacity=_,E.rotation.set(.18*Math.cos(M),.33*Math.sin(M*.34),M,"ZXY"),E.scale.set(x,x*.94,x)}else if(g==="can")a.setColorAt(a.count,u.set(a.count%2?11355424:11380117)),m(a,v,p,d,M,.4,M*.72,x*_,y*_,x*_);else{l.setColorAt(l.count,u.set(l.count%3?4271908:15629857)),m(l,v,p,d,M*1.5,Math.sin(M),.55*Math.cos(M),x*_,y*_,1);return}m(c,v,b+.046,d,0,0,0,x*.86*_,1,x*.62*_)}return(g,v,p)=>{f=c.count=l.count=a.count=0,t.reset(),Su(g,v,p,h);for(let d=f;d<r.length;d++)r[d].visible=!1;for(let d of[c,a,l])d.visible=d.count>0,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);t.flush()}}var Nl=i=>[1.223,1.37,1.327,1.2295,1.327][i];function O1(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new Rt,u=i===1||i===4,f=i===0,m=i===2,h=e(),g=e(),v=e(),p=e(),d=e(),_=e(),M=[5464426,1063218,16119803,13963809,14937846][i],x=[13168636,8974380,411851,15856107,35583][i],y=u?15398126:1384497,b=1250841,E=4277066,T=395531,w=12105130,S=1253930,A=Nl(i),{sin:I,cos:C,PI:R}=Math,F=(q,Z,ne)=>q.map((K,H)=>K+(Z[H]-K)*ne);function U(q,Z,ne,...K){for(let H=1;H<K.length;H++)q.bar(Z,ne,K[H-1],K[H],7)}function V(q,Z,ne,K=!1){let H=[],B=ne[0].length;for(let de=1;de<ne.length;de++)for(let Me=1;Me<B;Me++){let Pe=de*B+Me;H.push(Pe-B-1,Pe-1,Pe,Pe-B-1,Pe,Pe-B)}let oe=new mt;oe.setAttribute("position",new ct(ne.flat(2),3)),oe.setIndex(K?H.reverse():H),oe.computeVertexNormals(),q.put(oe,Z,0,0,0)}function O(q,Z,ne,K=!1,H=4){let B=ne[0].map((Me,Pe)=>new _i(ne.map(pe=>new W(...pe[Pe])),!1,"catmullrom",.42)),oe=H*(ne.length-1),de=Array.from({length:oe+1},(Me,Pe)=>B.map(pe=>pe.getPoint(Pe/oe).toArray()));return V(q,Z,de,K),de}let Q=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];p.box(b,0,.762,0,1.27,.534,3.71),p.box(3093558,0,.479,0,1.2,.072,3.25),p.box(T,0,.937,.01,1.349,.344,1.676);let k=Q[0][0],G=Q[11][0];p.box(b,0,.851,k+.123,1.507,.45,.293),p.box(b,0,.91,G-.117,1.484,.572,.254),p.box(E,0,.582,k+.18,1.126,.088,.544,.18);for(let q of[-1,1]){let Z=(X,re,$)=>[X*q,re,$],ne=(X,re,$,...ve)=>U(X,re,$,...ve.map(be=>Z(...be))),K=(X,re,$,ve,be,Ae)=>V(X,re,[[Z(...$),Z(...ve)],[Z(...Ae),Z(...be)]],q<0),H=Q.map(([X,re,$,ve,be,Ae],j)=>{let se=j===0?.031:j===11?-.043:0;return[Z(0,re,X),Z($*.59,re*.72+ve*.28+.006,X),Z($,ve,X+se*.46),Z($*.43+be*.57,ve*.51+Ae*.49+.015,X+se*.76),Z(be,Ae,X+se)]}),B=(X,re,$,ve,be=0,Ae=4)=>O(X,re,H.slice($,ve+1).map(j=>j.slice(be,Ae+1)),q<0),oe=B(h,M,0,3),de=B(v,S,3,5),Me=B(h,u?b:M,5,8,0,2),Pe=B(v,659737,5,8,2,4),pe=B(v,S,8,10,0,2);B(h,u?b:M,8,10,2,4),B(h,M,10,11),U(p,b,.013,...H[3]),U(p,b,.016,...H[5].slice(0,3)),U(p,b,.012,...H[8].slice(0,3)),U(p,b,.012,...pe.map(X=>X[2])),U(p,b,.02,...de.map(X=>X[2])),U(p,b,.02,...Me.map(X=>X[2])),U(p,b,.021,...Pe[Pe.length-1]),U(p,b,.016,...Pe[8]),U(p,b,.016,...Pe.map(X=>X[2])),U(p,E,.007,...oe.map(X=>X[2]));let P=(X,re,$)=>V(h,M,[X,X.map(([ve,be,Ae])=>[ve,$,re])]);if(P(H[0],k-.013,1.016),P(H[11],G+.012,u?1.12:1.057),u){let X=[...de,...Me.slice(1),...pe.slice(1)].map(re=>re[2]);U(p,E,.025,...X),U(_,x,.008,...X.map(([re,$,ve])=>[re+q*.012,$+.02,ve])),ne(p,E,.028,[.655,1.466,-.399],[.919,1.512,-.48]),p.box(b,q*.933,1.517,-.482,.117,.062,.101)}else ne(p,b,.025,[.727,1.268,-.126],[.883,1.339,-.182]),h.put(new En(1,12,7).scale(.1,.056,.057),m?b:M,q*.905,1.349,-.19),g.box(w,q*.91,1.35,-.143,.136,.066,.012,0,-q*.16);let ce=u?.931:.847,_e=u?1.32:1.17,ge=H.map(X=>X[4]).map(([X,re,$])=>{let ve=Math.abs($)<.793?ce:.635;return[[X,re,$],Z(ve,re-.06,$),Z(ve,.675,$),Z(ve-.054,.548,$)]});O(h,M,ge,q<0,3);for(let X of[-1,1]){let re=[],$=[],ve=[],be=u?1.62:1.45;for(let Ae=0;Ae<=26;Ae++){let j=be*(2*Ae/26-1),se=A*X+(.647+Math.max(0,1.327-A)*Math.max(0,X*I(j)))*I(j),ye=.62+.657*C(j),$e=1.116+.046*C(j),qe=.642+.179*C(j),ze=.702+(u?.706:.604)*C(j);re.push([Z(qe-.043,ze-.046,se),Z(qe+.015,ze,se),Z(.946,ye+.055,se),Z($e-.027,ye+.007,se),Z($e,ye-.024,se)]),$.push([Z($e,ye-.023,se),Z($e-.007,ye-.06,se),Z($e-.066,ye-.065,se),Z(.694,ye-.088,se)]),ve.push(Z($e,ye-.024,se))}if(V(h,m?X<0?M:x:u?M:2106408,re,q<0),m&&X<0){let Ae=re.slice(1,12).map((j,se)=>{let ye=F(j[3],j[4],.11),$e=F(j[2],j[3],.43+se*.048);return[ye,$e].map(([qe,ze,Qe])=>[qe+.005*q,ze+.006,Qe-.005])});V(_,x,Ae,q<0)}V(h,T,$,q<0),U(p,b,.011,...ve);for(let Ae=3;Ae<25;Ae+=5){let[j,se,ye]=ve[Ae];g.bar(w,.009,[j-.01*q,se,ye],[j+.005*q,se,ye],6)}}let Fe=(X,re,$=0)=>[ce+$+.025*(re-.646),re,X];K(h,M,Fe(-.764,.645),Fe(.763,.645),Fe(.763,_e),Fe(-.764,_e));let Le=(X,re,$,ve,be,Ae)=>{K(_,X,Fe(re,$,.006),Fe(re+Ae,$,.006),Fe(ve+Ae,be,.006),Fe(ve,be,.006))};if(u){for(let X=0;X<3;X++){let re=-.353+.088*X;Le(X===2?y:x,re,.686,re+.192,1.244,.057),Le(X===0?y:x,re+.539,.774,re+.67,1.112,.054)}K(_,x,Fe(-.255,.757,.009),Fe(.217,.907,.009),Fe(.245,1.007,.009),Fe(-.214,.866,.009)),K(_,y,Fe(.218,1.013,.009),Fe(.742,1.187,.009),Fe(.742,1.234,.009),Fe(.216,1.068,.009)),ne(p,T,.013,Fe(-.524,1.304,.015),Fe(-.476,.671,.015),Fe(.614,.671,.015),Fe(.567,1.323,.015))}else if(m){K(_,x,Fe(-.71,.658,.01),Fe(.72,.658,.01),Fe(.72,.974,.01),Fe(-.71,.775,.01)),Le(x,.301,.793,.609,1.169,.149),Le(6471423,.236,.819,.526,1.169,.022),ne(p,T,.007,Fe(.59,1.17,.013),Fe(.58,.676,.013),Fe(-.517,.676,.013),Fe(-.52,1.163,.013));for(let X=0;X<2;X++){let re=(ve,be)=>Fe(-.23-q*(ve+(X-.5)*.169+.024*be),1.003+be*.106,.018),$=(ve,be)=>[[-ve,-be*.67],[-ve,be*.67],[-ve*.53,be],[ve*.53,be],[ve,be*.67],[ve,-be*.67],[ve*.53,-be],[-ve*.53,-be],[-ve,-be*.67]].map(([Ae,j])=>re(Ae,X?.395+.606*j:j));V(_,T,[$(.071,1),$(.04,X?.55:.734)].map(ve=>ve.map(be=>Z(...be)))),X&&K(_,T,re(.035,.171),re(.071,.171),re(.017,-1),re(-.022,-1))}p.box(T,q*.486,1.715,.176,.044,.121,.16),K(_,x,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),K(_,x,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Le(x,-.394,.659,-.067,1.172,.198),Le(y,-.172,.659,.155,1.172,.039);for(let X=0;X<4;X++)Le(T,-.702+X*.056,.73,-.643+X*.056,1.071,.036);ne(p,T,.01,Fe(.616,1.2,.014),Fe(.615,.67,.014),Fe(-.504,.67,.014))}p.box(b,q*(ce+.018),_e-.063,.47,.026,.034,.153),ne(p,b,.049,[ce,.58,-.708],[ce,.58,.707]),ne(g,w,.014,[ce+.04,.574,-.695],[ce+.04,.574,.695]);let Ee=k-.047,st=u?1.102:1.056,Oe=u?.626:.884,z=u?.178:.135,ee=(u?[[.042,st-.055],[.124,st],[.323,st-.013],[.388,st-.096],[.319,Oe+.054],[.226,Oe],[.078,Oe+.036]]:[[.028,st-.023],[.088,st],[.281,st-.014],[.294,st-.06],[.266,Oe+.016],[.106,Oe],[.031,Oe+.037]]).map(([X,re])=>Z(X,re,Ee));ee.push(ee[0]),V(h,T,[ee,ee.map(()=>Z(z,(st+Oe)/2,Ee-.002))]),U(m?_:g,m?x:u?E:w,u||m?.02:.011,...ee);for(let X=0;X<7;X++){let re=.07+X*(u?.041:.032);ne(p,u?b:E,.007,[re,Oe+.036,Ee-.006],[re,st-.025,Ee-.006])}if(u){ne(d,12124159,.016,[.433,1.092,Ee],[.78,1.122,k-.017],[.88,1.165,-1.886]),ne(d,x,.008,[.462,1.063,Ee],[.781,1.09,k-.017]),ne(p,b,.027,[.39,.668,Ee],[.725,.737,Ee],[.864,1.044,-1.928]);for(let X=0;X<3;X++)ne(p,E,.013,[.473,.766+X*.052,Ee],[.689,.824+X*.052,Ee])}else if(m){K(_,T,[.313,.917,Ee-.012],[.715,.924,Ee+.006],[.796,1.084,Ee+.052],[.34,1.047,Ee-.01]),p.box(T,q*.529,.985,Ee,.378,.118,.036);for(let $ of[.428,.588])g.bar(E,.043,Z($,.997,Ee-.022),Z($,.997,Ee-.027),20),p.bar(S,.032,Z($,.997,Ee-.028),Z($,.997,Ee-.031),16),d.bar(16773066,.012,Z($,.997,Ee-.032),Z($,.997,Ee-.033),12);for(let $ of[.354,.515])ne(d,16755466,.014,[$,1.005,Ee-.036],[$+.04,.956,Ee-.036],[$+.112,.961,Ee-.036],[$+.166,1.024,Ee-.036]);ne(d,16759066,.009,[.34,1.017,Ee-.036],[.569,1.027,Ee-.036],[.732,1.041,Ee-.036]);let X=[[0,Ee-.056,.83,.584],[.46,Ee-.053,.849,.584],[.74,Ee-.029,.884,.598],[.87,Ee+.008,.922,.605],[1.013,Ee+.061,.979,.639],[1.12,Ee+.134,1.015,.703]],re=X.map(([$,ve,be,Ae])=>[Z($,be+.023,ve+.084),Z($,be,ve),Z($,be-.057,ve-.016),Z($,be-.079,ve+.014)]);O(h,M,re,q<0),O(h,M,X.slice(3).map(([$,ve,be,Ae])=>[Z($,be-.05,ve-.006),Z($,Ae+.041,ve-.008),Z($,Ae,ve-.025)]),q<0),O(p,T,X.map(([$,ve,be,Ae])=>[Z($,Ae+.035,ve+.074),Z($,Ae+.031,ve-.056),Z($,Ae,ve-.055),Z($,Ae,ve+.13)]),q<0),K(_,T,[.514,.6,Ee-.021],[.873,.628,Ee+.001],[.867,.865,Ee+.015],[.548,.796,Ee-.02]);for(let $=0;$<8;$++)p.box(b,q*(.589+.027*$),.713,Ee-.022,.01,.15,.012);ne(_,x,.017,[0,1.085,k-.012],[.29,1.084,k-.012],[.714,1.102,k+.028],[.88,1.149,k+.147]);for(let $ of[.278,.578])g.bar(w,.017,Z($,1.161,-1.811),Z($,1.177,-1.811),14);h.box(M,q*.516,.701,k-.057,.058,.23,.099,0,0,q*.126),h.box(M,q*.851,.718,k-.057,.065,.246,.108,0,-q*.22,-q*.09),p.box(T,q*.245,.712,k-.051,.489,.166,.02);for(let $=0;$<4;$++)p.box(E,q*.249,.65+.033*$,k-.067,.391,.01,.014);ne(_,x,.024,[.713,.868,Ee-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{O(h,M,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([X,re])=>{let $=k+.317-re;return[Z(X,.903,$+.031),Z(X,.88,$),Z(X,.853,$+.01),Z(X,.848,$+.067)]}),q<0),p.box(T,q*.525,.985,k-.036,.395,.157,.073);for(let X of[.444,.596])p.bar(E,.067,Z(X,.989,Ee),Z(X,.989,Ee-.034),18),d.put(new Kt(.048,.008,5,22),16773070,q*X,.989,Ee-.037),d.bar(16774374,.022,Z(X,.989,Ee-.034),Z(X,.989,Ee-.039),12);d.box(16756524,q*.697,.984,Ee-.027,.025,.082,.014),ne(p,b,.024,[.133,.675,Ee],[.733,.7,Ee]);for(let X=0;X<3;X++)ne(p,E,.008,[.13,.75+X*.036,Ee],[.666,.75+X*.036,Ee])}if(m||ne(g,w,.023,[.498,.533,k+.386],[.599,.634,k-.044],[.764,.684,k-.038]),u){p.box(T,q*.558,.704,2.006,.228,.109,.065);for(let X of[.684,.715])ne(g,w,.006,[.47,X,2.041],[.646,X,2.041]);d.box(11726591,q*.558,.739,2.041,.17,.008,.007)}else if(m)for(let X of[.487,.629])p.bar(T,.069,Z(X,.714,1.858),Z(X,.714,2.016),24),g.bar(w,.065,Z(X,.714,2.015),Z(X,.714,2.035),24),p.bar(T,.052,Z(X,.714,2.035),Z(X,.714,2.041),24);else ne(p,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),ne(g,w,.088,[.558,.714,1.931],[.558,.714,2.035]),ne(p,T,.07,[.558,.714,2.03],[.558,.714,2.041]);p.put(new Kt(.052,.014,6,14),16007439,q*.331,.55,1.974);for(let X of[.074,.224,.369])p.box(b,X*q,.528,1.819,.027,.133,.342,-.15);if(u){let X=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];ne(p,b,.066,...X),ne(d,16720392,.019,...X.map(([re,$,ve])=>[re,$,ve+.065])),ne(d,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let re=0;re<5;re++)ne(p,E,.015,[.084,.792+re*.063,2.014],[.603,.815+re*.063,2.014]);ne(g,x,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),ne(p,b,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(m)p.box(T,q*.566,1.081,1.93,.468,.159,.037),K(_,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),ne(d,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),ne(d,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),ne(d,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),ne(h,M,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),ne(d,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),p.box(b,q*.422,1.707,.107,.052,.112,.094);else if(p.bar(T,.121,Z(.63,1.075,1.83),Z(.63,1.075,1.934),24),d.put(new Kt(.088,.019,6,24),16718089,q*.63,1.075,1.943),d.box(16760183,q*.63,1.074,1.947,.104,.017,.013),!f){for(let re=0;re<4;re++)p.box(E,q*.214,.809+.046*re,1.924,.419,.012,.021);ne(h,M,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(ne(p,E,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),p.box(b,q*.913,1.554,1.881,.032,.145,.21,-.095),ne(p,E,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){ne(p,E,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),ne(p,E,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let re of[.189,.784])ne(p,E,.031,[.467,1.659,re],[.467,1.795,re]);for(let re of[1.79,1.931])ne(p,b,.02,[.642,re,.061],[.642,re,.944]);for(let re of[.061,.33,.65,.944])ne(p,b,.017,[.642,1.794,re],[.642,1.932,re]);p.box(6119492,.295*q,1.977,.521,.542,.342,.664),p.box(3159597,.295*q,2.086,.521,.558,.035,.688);for(let re of[.103,.263,.423])p.box(b,re*q,1.972,.521,.04,.367,.682);for(let re of[.241,.74])p.box(b,.298*q,1.974,re,.555,.37,.038);for(let re of[.324,.63])p.box(w,.581*q,2.078,re,.017,.074,.051)}}}if(m){p.box(T,0,1.79,.108,1.198,.114,.139);for(let q=-6;q<=6;q++)g.bar(w,.042,[q*.086,1.79,.03],[q*.086,1.79,.041],10),d.bar(14809087,.033,[q*.086,1.79,.021],[q*.086,1.79,.031],10);p.box(b,0,1.256,-.86,.667,.095,.611,.127),p.box(T,0,1.308,-1.168,.59,.065,.022),h.box(x,0,1.007,1.908,.683,.267,.058),p.box(T,0,.995,1.956,.598,.164,.034);for(let q=-1;q<=1;q++)g.box(E,0,.995+q*.041,1.978,.559,.009,.009)}if(u||(p.box(b,0,1.564,1.886,1.821,.045,.202,-.1),h.box(m?x:M,0,1.568,1.98,1.808,.042,.027),d.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let q=l(3355444,!1,1,0);q.rotation.y=-R/2,q.position.set(0,1.004,2.028),c.add(q);for(let Z of[1.79,1.931])for(let ne of[.061,.944])p.bar(b,.019,[-.649,Z,ne],[.649,Z,ne]);p.box(b,0,1.853,.027,1.236,.098,.059);for(let Z=-10;Z<=10;Z++)d.box(16772286,Z*.054,1.858,-.004,.041,.053,.014)}for(let[q,Z]of[[p,n],[h,r],[g,t],[v,a],[d,o],[_,r]]){let ne=q.finish(Z);ne.castShadow=Z!==o,ne.receiveShadow=Z!==o,m&&(ne.scale.y=.927),c.add(ne)}return c}var{sin:io,cos:R_,max:I_,min:z1,abs:k1}=Math,Bl=i=>(i=Be(i,0,1),i*i*(3-2*i));function Rd(i,e,t,n,r){let s=.382*n+1.87*t+.064*e+1.05*io(.094*e-.36*t),o=.64*n+2.46*t-.145*e+.5*io(.053*e+.4*t),a=.182*i+.053*e+1.32*t,l=.29*(io(s)+.32*io(2*s-1.35))+.128*io(o)+.23*io(a),c=_o(e,t);return c+(-.38-c)*Bl((r-.1)/25.9)+.024+Bl((r-.05)/11.95)*I_(l,-r*.041)}function ua(i,e,t){let n=[];if(!i.beach||i.t<0)return n;for(let r of i.list){let s=r.i,o=e.i===s,a=r.v;if(r.out||r.done||r.reboot||a<1.4||r.air>0||r.y-Re(r.x,r.s)>.18||!o&&(k1(e.s-r.s)>72||k1(e.x-r.x)>56))continue;let l=t?.[s]?.tires,c=io(r.yaw),u=R_(r.yaw),f=i.series===3?Nl(r.model):r.model===1||r.model===3?1.37:1.327;for(let m=0;m<4;m++){let h=m%2===0,g=m<2?-1:1,v=h?f:-f,p=l?.[m]?.contact;if(p&&p.gap>.12)continue;let d=p?.x??r.x+g*.93*u+v*c,_=p?.s??r.s-g*.93*c+v*u,M=d-pt(_),x=M-xi(_,i.t);if(x<=0)continue;let y=Rd(d,_,i.t,M,x),b=Be((r.vx-a*c)*g*.025,-.17,.17),E=z1(1.15,a/42),T=z1(1.25,E*(.18+.82*Bl(x/3.1))*Bl(x/.42)*(1+b)*(1-Bl((p?.gap||0)/.12)));n.push({i:s,k:m,x:d,s:_,y,dx:c,ds:u,side:g,front:h,reach:x,power:T,speed:a,local:o})}}return n}function P_(){let e=new Uint8Array(32768),t=242;for(let r=0;r<e.length;r++)e[r]=(t=Math.imul(t,1664525)+1013904223>>>0)>>>24;let n=new rn(e,128,128,Rl);return n.wrapS=n.wrapT=nn,n.generateMipmaps=!0,n.magFilter=Nt,n.minFilter=sn,n.needsUpdate=!0,n}var D_=`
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
`,L_=`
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
`;function V1(i){let e;return(t,n)=>{if(!t.length){e&&(e.visible=!1);return}if(!e){let a=new Dt(1,1,64,12).translate(.5,.5,0),l=new mn;l.setIndex(a.index),l.setAttribute("position",a.attributes.position);for(let u of["center","heading"])l.setAttribute(u,new qt(new Float32Array(80),4).setUsage(Mt));let c=new yt({uniforms:{clock:{value:n},grains:{value:P_()}},vertexShader:D_,fragmentShader:L_,transparent:!0,depthWrite:!1,side:wt});c.forceSinglePass=!0,e=new ot(l,c),e.frustumCulled=!1,e.renderOrder=3,e.name="Breaking tire sheets",i.add(e)}e.material.uniforms.clock.value=n;let{center:r,heading:s}=e.geometry.attributes,o=0;for(let a of t)!a.front||a.power<.03||o>=20||(r.setXYZW(o,a.x,a.y,-a.s,a.power),s.setXYZW(o++,a.dx,a.ds,a.side,a.i*17.7+a.k*3.7));e.visible=o>0,e.geometry.instanceCount=o,o&&(r.needsUpdate=s.needsUpdate=!0)}}var U_=[16733472,16760107,2342074,13445445,13813921,7768388],F_=[3156521,2106411,6700328,3288116,2368549],N_=[9195576,14655082,6502700,11694413,10444094],Gr=9012608,Hr=1381658,Ol=15851441;function G1(i,e,t,n,r,s,o=null){let a=Math.imul(s+37,2654435761),l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;l(),l(),l();let c=U=>U[Math.floor(l()*U.length)],u=c(U_),f=c(F_),m=c([3554118,4932408,2170659]),h=c(N_),g=l()<.44?h:f,v=.94+l()*.14,p=Math.cos(r)*v,d=Math.sin(r)*v,_=(U,V,O,Q,k=1)=>i.pt(e+p*U+d*O,t+V*v,n+p*O-d*U,Q,k),M=(U,V,O,Q,k)=>i.quad(_(...U,k),_(...V,k),_(...O,k),_(...Q,k));function x(U,V,O,Q,k=6){let G=V[0]-U[0],q=V[1]-U[1],Z=V[2]-U[2],ne=Math.hypot(G,q),K=Math.hypot(ne,Z),H=ne?q/ne:1,B=ne?-G/ne:0,oe=B*Z/K,de=-H*Z/K,Me=ne/K,Pe;for(let[pe,P,ce=P,_e=1]of Q){let Te=[];for(let ge=0;ge<k;ge++){let Fe=(ge+.5)*Math.PI*2/k,Le=P*Math.cos(Fe),Ee=ce*Math.sin(Fe);Te.push(_(U[0]+G*pe+H*Le+oe*Ee,U[1]+q*pe+B*Le+de*Ee,U[2]+Z*pe+Me*Ee,O,_e))}if(Pe)for(let ge=0;ge<k;ge++){let Fe=(ge+1)%k;i.quad(Pe[ge],Te[ge],Te[Fe],Pe[Fe])}else for(let ge=1;ge<k-1;ge++)i.tri(Te[0],Te[ge],Te[ge+1]);Pe=Te}for(let pe=1;pe<k-1;pe++)i.tri(Pe[0],Pe[pe+1],Pe[pe])}let y=(U,V,O,Q,k,G,q,Z=6)=>x([U,V,O],[U,V+G,O],q,[[0,Q,k,.65],[1,Q,k]],Z),b=(U,V,O,Q,k,G)=>x(U,V,G,[[O,Q],[O+k,Q]],5),E=l()>.5?1:-1,T=E*l()*.09,w=.19+l()*.16,S=(l()-.5)*.27,A=Math.floor(l()*6);for(let U of[-1,1]){let V=U*w,O=U*S,Q=[V,.115,O],k=[V*.77,.53,O*.63+.082],G=[U*.108,.99,0];y(V,-.04,O+.049,.106,.171,.18,Hr),x(Q,k,Hr,[[0,.083],[.52,.102],[.87,.092]]),b(Q,k,.63,.113,.084,U===E?u:Gr),x(k,G,m,[[-.16,.089],[.22,.115],[.77,.14],[1,.113]]),y(k[0],.456,k[2]+.08,.091,.049,.15,U===E?Gr:f,5),U===E&&y(G[0]+U*.135,.728,.01,.065,.105,.154,f,4)}x([0,.89,0],[T,1.61,.07],f,[[0,.186,.134,.6],[.34,.195,.132],[.76,.286,.173],[.89,.283,.16],[1,.127,.105]],8),y(T*.2,1.014,.014,.237,.168,.09,Hr,8),y(T*.2,1.024,.175,.082,.03,.062,Gr,4),M([-.145,1.116,.176],[-.087,1.116,.18],[T*.6+.051,1.325,.219],[T*.6-.012,1.325,.218],10120776),M([T*.6-.012,1.325,.218],[T*.6+.051,1.325,.219],[T+.178,1.526,.212],[T+.116,1.526,.23],10120776),M([T-.186,1.391,.183],[T-.084,1.398,.228],[T-.101,1.503,.215],[T-.206,1.5,.174],u),M([T-.129,1.41,.222],[T-.101,1.415,.23],[T-.138,1.488,.21],[T-.166,1.49,.201],Ol);for(let U of[-1,1]){let V=U===E||A===1||A===4,O=[T+U*.244,1.487,.054],Q=V?[T+U*(.502+l()*.056),1.618+l()*.146,.119]:[T+U*.416,1.203,.067],k=V?[Q[0]+U*(l()*.33-.19),Q[1]+.318,.141+l()*.14]:A===0||A===3?[T+U*.206,1.081,.173]:[Q[0]+U*.062,.904,.234],G=i;o&&U===E&&(o.pivot=[e+p*O[0]+d*O[2],t+O[1]*v,n+p*O[2]-d*O[0]],i=o),x(O,Q,g,[[-.08,.091],[.42,.104],[1.1,.072]]),x(Q,k,Hr,[[-.08,.072],[.26,.091],[.89,.058]]),b(Q,k,.64,.081,.114,U===E?u:Gr),y(k[0],k[1]-.08,k[2],.083,.086,.167,f),y(k[0],k[1]+.009,k[2]+.047,.079,.044,.046,Gr,4),y(k[0]-U*.07,k[1]-.033,k[2]+.026,.037,.046,.078,Hr,5),i=G;let q=O[0]+U*.036;if(x([q,1.467,.06],[q,1.635,.06],U===E?Gr:Hr,[[0,.147,.158,.44],[.76,.135,.147],[1,.081,.086]]),U===E)for(let Z of[-1,1]){let ne=q+U*.057,K=.06+Z*.068;i.tri(_(ne-.035,1.599,K-.03,Ol),_(ne+.035,1.599,K+.03,Ol),_(ne+U*.078,1.763,K,Gr))}}let R=T;y(R,1.556,.084,.166,.156,.106,u,8),M([R,1.556,-.035],[R,1.657,-.05],[R-.206,1.626,-.357],[R-.172,1.562,-.387],u),M([R-.172,1.562,-.387],[R-.206,1.626,-.357],[R-.243,1.552,-.576],[R-.215,1.528,-.52],u);let F=c([u,Hr,Gr,Ol]);x([R,1.624,.102],[R,1.952,.102],F,[[0,.097,.116,.7],[.38,.156,.167],[.76,.15,.168],[.94,.102,.118],[1,.052,.075]],8),y(R,1.752,.16,.159,.152,.087,Hr,8);for(let U of[-1,1]){let V=R+U*.012,O=R+U*.123;M([V,1.774,.306],[O,1.779,.253],[O,1.823,.258],[V,1.823,.309],4762299),M([V,1.813,.308],[O,1.814,.259],[O,1.826,.264],[V,1.826,.31],Ol)}y(R,1.65,.226,.099,.081,.11,Hr);for(let U=-1;U<=1;U++)y(R+.034*U,1.678,.301,.012,.01,.063,Gr,4);if(s%3===1)for(let U=0;U<4;U++){let V=-.027+U*.071;x([R,1.893,V],[R,2.059-.024*U,V-.044],u,[[0,.04,.055],[1,.012,.031]],4)}}var{sin:zl,cos:kl,PI:Id}=Math,Mn=3487290,xs=1250329,hi=7632503,Wr=13556449,ro=9652264,Pd=4467235,X1=15390628,B_=16749609,Tu=[12993057,4489088,15049511,8923431,6911571,12235684],H1=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]];function W1(i){let e=Math.hypot(...i);return i.map(t=>t/e)}function q1(i,e,t,n,r,s=0){let o=kl(r),a=zl(r),l=(_,M)=>Re(e+o*_+a*M,-n+a*_-o*M),c=_=>Math.max(-.55,Math.min(.55,_)),u=c((l(0,1)-l(0,-1))*.5),f=c(l(.5,0)-l(-.5,0));function m([_,M,x]){let y=_+M*s;return[e+o*y+a*x,t+M+f*y+u*x,n-a*y+o*x]}function h(_,M,x,y,b,E=.74,T=1){i.panel(m(_),m(M),m(x),m(y),b,E,T)}function g(_,M,x,y,b,E,T,w=0){let S=(Q,k,G)=>[_+Q*y*.5+w*k*.5,M+k*b*.5,x+G*E*.5],A=S(-1,-1,1),I=S(1,-1,1),C=S(1,-1,-1),R=S(-1,-1,-1),F=S(-1,1,1),U=S(1,1,1),V=S(1,1,-1),O=S(-1,1,-1);h(A,I,U,F,T),h(I,C,V,U,T),h(C,R,O,V,T),h(R,A,F,O,T),h(F,U,V,O,T,1.19,1.19),h(R,C,I,A,T,.43,.43)}function v(_,M,x,y){let b=W1(M),E=W1(H1(b,Math.abs(b[1])>.9?[1,0,0]:[0,1,0])),T=H1(b,E),w=x.map(([A,I,C,R=1])=>{let F=[];for(let U=0;U<y;U++){let V=U*2*Id/y,O=_.map((Q,k)=>Q+b[k]*A+I*(E[k]*kl(V)+T[k]*zl(V)));F.push(i.pt(...m(O),C,R))}return F});function S(A,I){for(let C=0;C<y;C++){let R=(C+1)%y;i.quad(A[C],A[R],I[R],I[C])}}for(let A=1;A<w.length;A++)S(w[A-1],w[A]);return{seal(){for(let A=1;A<y-1;A++){let I=w[0],C=w.at(-1);i.tri(I[0],I[A+1],I[A]),i.tri(C[0],C[A],C[A+1])}},close(){S(w.at(-1),w[0])}}}function p(_,M,x,y,b=4,E=!1){let T=M.map((S,A)=>S-_[A]),w=v(_,T,[[0,x,y,.77],[Math.hypot(...T),x,y,1.12]],b);E&&w.seal()}function d(_,M,x,y,b=12){v(_,M,[[-y,x*.51,hi],[-y,x*.85,xs],[-y*.66,x,Mn,.65],[y*.66,x,Mn,.66],[y,x*.85,xs],[y,x*.51,hi]],b).close()}return{bar:p,box:g,plate:h,lathe:v,tire:d}}function Y1(i,e,t,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=q1(i,e,t-.032,n,r,s%2?.115:-.12),f=Tu[s%Tu.length],m=s%3===1?Wr:hi,h=s%3*.09;for(let g of[-1,1]){let v=g===1?1.06:-.92,p=g===1?.424:.463,d=g===1?.119:.176;u([0,p,v],[1,0,0],p,d),o([-.222,p,v],[.222,p,v],.093,hi,7,!0);for(let _=0;_<3;_++){let M=_*Id/3,x=zl(M)*p*.55,y=kl(M)*p*.55;o([0,p-x,v-y],[0,p+x,v+y],.027,Wr)}for(let _=0;_<12;_++){let M=_*Id/6,x=(y,b)=>[y*d,p+zl(M+b)*p*1.014,v+kl(M+b)*p*1.014];l(x(-.68,-.13),x(.68,-.03),x(.68,.14),x(-.68,.04),4801600)}for(let _=0;_<4;_++){let M=.83+_*.37,x=(y,b)=>[y*d*1.1,p+zl(M+b)*(p+.052),v+kl(M+b)*(p+.052)];l(x(-1,0),x(1,0),x(1,.37),x(-1,.37),g===1?Mn:f)}}for(let g of[-1,1]){let v=g*.164;o([g*.18,.46,-.92],[v,.36,.31],.048,Mn),o([g*.18,.46,-.92],[v,.82,-.41],.044,Wr),o([v,.36,.31],[v,1.04,.55],.057,Mn),o([v,1.04,.55],[v,.82,-.41],.047,f),o([v,.82,-.41],[v,.36,-.16],.036,Mn),o([v,.421,1.06],[v,.83,.812],.061,f,6),o([v,.83,.812],[v,1.25,.56],.039,m,6),o([v,1.25,.56],[.42*g,1.48+h,.36],.031,Wr),o([.42*g,1.48+h,.36],[.605*g,1.46+h,.275],.04,xs,5,!0),o([.42*g,1.48+h,.36],[.49*g,1.64+h,.39],.016,Wr),a(.49*g,1.65+h,.39,.133,.075,.036,hi);let p=[g*.25,.53,.13],d=[g*.286,.32,-.25];o(p,d,.066,ro,6);let _=[g*.292,.57+h,-1.26];o(d,_,.068,hi,7),c(_,[0,.25+h,-1],[[-.51,.09,Mn],[-.09,.107,Mn],[-.03,.107,Wr],[0,.091,Wr],[.001,.073,xs],[-.1,.065,xs]],7),a(g*.275,.305,-.01,.21,.053,.123,Mn)}o([-.36,.36,-.22],[-.48,-.04,-.44],.027,hi),a(0,.41,-.03,.43,.32,.52,Mn);for(let g of[-1,1]){o([0,.42,0],[0,.765,.243*g],.153,xs,6,!0);for(let v=0;v<4;v++){let p=.555+.058*v,d=g*(.096+.047*v),_=v===3?Wr:hi;l([-.185,p,d+.094],[.185,p,d+.094],[.185,p,d-.094],[-.185,p,d-.094],_);for(let M of[-.185,.185])l([M,p-.019,d-.094],[M,p-.019,d+.094],[M,p,d+.094],[M,p,d-.094],_)}}if(o([-.25,.439,-.06],[.25,.439,-.06],.154,hi,8,!0),a(0,.847,-.482,.406,.115,.556,Pd),o([-.192,.849,-.72],[.192,.849,-.72],.096,xs,5,!0),c([0,.996,0],[0,.16,1],[[-.28,.075,Mn],[-.04,.215,f],[.29,.237,f],[.49,.12,f]],8).seal(),a(0,1.24,.199,.075,.037,.32,X1),o([-.22,1.198,.575],[.22,1.198,.575],.047,Mn),c([0,1.139,.72],[0,0,1],[[-.09,.095,Mn],[.096,.166,Mn],[.119,.166,Wr],[.127,.128,16760649,2],[.151,.076,16773057,4]],9).seal(),a(0,.962,-1.125,.196,.077,.085,14956055),s%2)for(let g of[-1,1])a(g*.283,.755,-.782,.184,.24,.369,Pd),a(g*.283,.815,-.782,.201,.066,.391,Mn),a(g*.383,.771,-.782,.012,.072,.059,B_)}function Z1(i,e,t,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=q1(i,e,t,n,r),f=s+1^298223,m=()=>((f=Math.imul(f,1664525)+1013904223|0)>>>0)/4294967296,h=Tu[s%Tu.length];if(s%3===0){a(0,.194,0,2.96,.38,1.24,ro),a(-.944,.48,0,1.16,.245,1.3,h,-.11),a(1.057,.445,0,.78,.221,1.32,Mn,.065),a(.25,1.035,0,1.26,.084,1.1,h);for(let g of[-1,1])o([-.89,.53,g*.618],[-.335,1.026,g*.526],.068,Mn),o([1.023,.523,g*.614],[.807,1.025,g*.526],.077,ro),o([.32,.28,g*.573],[.314,1.035,g*.526],.047,Mn),o([-.98,.518,g*.616],[1.19,.525,g*.616],.037,hi),u([-1,.17,g*.64],[0,0,1],.358,.117,9);o([-1.6,.228,-.76],[-1.57,.312,.752],.086,hi),u([1.078,.108,.857],[0,1,.163],.365,.112,9)}else if(s%3===1){for(let g=0;g<3;g++){let v=g===0?h:ro,p=g===2?[.936,.129,.18]:[m()*.47-.16,1,m()*.31-.13];c(g===2?[.293,.22,.26]:[-1+g*.807,-.148,-.123],p,[[0,.315,Mn],[.252,.31,v],[.281,.334,hi],[.329,.31,v],[.604,.299,v],[.671,.331,X1],[.834,.292,v],[.92,.315,Mn]],9).seal()}for(let g=0;g<4;g++)a(-.973,.033,.485+g*.156,1.215,.122,.127,Pd);u([.21,.122,-.678],[0,1,.31],.413,.121,10)}else{a(-.235,.378,.056,1.641,.78,.552,Mn,.21);for(let g=0;g<12;g++)a(-.91+.124*g,.416,.35,.057,.625,.077,g%3?hi:ro,.16);a(-.132,.851,.101,1.751,.195,.711,h);for(let g of[-1,1])o([-.137+g*.598,.815,.415],[-.137+g*.598,.815,.482],.144,xs,8,!0),o([1+g*.167,.275,.12],[1+g*.25,1.328+.317*g,-.13],.077,ro,6);u([1.05,.134,.213],[0,1,.316],.436,.146,10),u([1.097,.406,.057],[0,1,.212],.419,.129,10)}for(let g=0;g<8;g++){let v=m()*2.9-1.45,p=(g%2?1:-1)*(.6+m()*.51),d=.12+m()*.27;l([v,-.073,p],[v+.28,-.05,p+.18],[v+.381,d,p+.044],[v-.12,d*.47,p-.18],g%2?hi:ro),g%3===0&&o([v-.26,.02,p+.135],[v+.181,d,p-.073],.04,Mn)}}var{min:O_,max:so,abs:Si,sin:vn,cos:or,PI:Cu}=Math,wi=i=>(i=Be(i,0,1),i*i*(3-2*i)),da=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function z_(){let e=da(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=wi(o-c),m=wi(a-u),h=l-1,g=c&h,v=c+1&h,p=(u&h)*32,d=(u+1&h)*32;return(n[p+g]*(1-f)+n[p+v]*f)*(1-m)+(n[d+g]*(1-f)+n[d+v]*f)*m}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),m=(o*22+a*4)*Cu*2/512+c*14+u*1.3+f*.62,h=(o*19+a*7)*Cu*2/512+c*11+u*2.2,g=m+.31*or(m)+.33*vn(h-m);t[l]=e()*255,t[l+1]=Be(125+vn(g)*83+or(2*g+.7)*25+vn(h)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new rn(t,512,512,ri);return s.wrapT=s.wrapS=nn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Nt,s.minFilter=sn,s.needsUpdate=!0,s}var k_=[.963,.963,1.036,.906,.897];function V_(i){let e=1.42*vn(.039*i)+.47*vn(.102*i);return[-2.65+e+.84*vn(.061*i),2.65+e-.76*vn(.084*i),-6.02+1.82*vn(.026*i+.9)+.63*vn(.124*i+.21),6.13+1.78*vn(.043*i+2.45)+.74*or(.112*i),3.6*vn(.031*i+.17)+.56*or(.106*i)]}function G_(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Be(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),m=4*((a-1&r)*e+l),h=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(h,m,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(h,m,3,.72)}let o=new rn(n,e,e,ri);return o.wrapS=o.wrapT=nn,o.anisotropy=4,o.minFilter=sn,o.magFilter=Nt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function H_(i,e){let t=new _t({roughness:.97,vertexColors:!0}),n={value:0},r=G_(i),s=new Ys().load("sand.webp",()=>{n.value=1});return s.wrapT=s.wrapS=dr,s.anisotropy=8,t.onBeforeCompile=o=>{o.uniforms.driftAtlas={value:i},o.uniforms.sandPhoto={value:s},o.uniforms.driftSlopes={value:r},o.uniforms.photoReady=n,o.uniforms.coast=e,o.vertexShader=`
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
  `)},t}function Vl(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,m,h=1){let g=i.length/3,v=n.get(m);return v||(v=new rt(m),n.set(m,v)),i.push(c,u,f),e.push(v.r*h,v.g*h,v.b*h),g}function s(c,u,f,m){t.push(c,u,f,c,f,m)}function o(c,u,f,m,h,g=1,v=1){s(r(...c,h,g),r(...u,h,g),r(...f,h,v),r(...m,h,v))}function a(c,u,f,m,h,g,v){let p=c-m/2,d=c+m/2,_=f-g/2,M=f+g/2,x=u+h;o([p,u,M],[d,u,M],[d,x,M],[p,x,M],v,.77),o([d,u,M],[d,u,_],[d,x,_],[d,x,M],v,.77),o([d,u,_],[p,u,_],[p,x,_],[d,x,_],v,.77),o([p,u,_],[p,u,M],[p,x,M],[p,x,_],v,.77),o([p,x,M],[d,x,M],[d,x,_],[p,x,_],v)}function l(c){let u=new mt;u.setAttribute("position",new ct(i,3)),u.setAttribute("color",new ct(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new ot(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var br=[0];for(let i=1;i<=40;i++)br.push(i*.3);for(let i=1;i<=7;i++)br.push(12+i*6/7);for(let i=1;i<=72;i++)br.push(18+i*1.75);for(let i=1;i<=31;i++)br.push(144+i*2.4);for(let i=1;i<=6;i++)br.push(218.4+i*3.6);for(let i=1;i<=12;i++)br.push(240+8*2**i);br.unshift(...br.slice(1).reverse().map(i=>-i));var W_=br.filter(i=>i<48);function*X_(i,e,t,n){let r=n?W_:br,s=r.length,o=e/2,a=new mt,l=s*(o+1),c=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*4),m=new Float32Array(l),h=new Float32Array(l*3),g=new Uint16Array(o*(s-1)*6),v=0;for(let _=0;_<=o;_++){_%10===0&&(yield);let M=i+_*2,x=pt(M),y=tn(M),b=n?0:Ui(M),E=V_(M),T=M<500?46:1e3*Math.round(M/1e3),w=Si(M-T)<2.5&&T<=zn;for(let S=0;S<s;S++){let A=r[S],I=Si(A),C=x+A,R=Re(C,M);if(n&&A>16&&(R-=2.3*wi((A-16)/13)),I<y){let V=0;for(let O=0;O<5;O++){let Q=Si(Si(A-E[O])-k_[O]);V=so(V,wi(1-Q/.48)*(O<2?1:.66))}R-=.019*V*wi(y-I)}let F=_*s+S;for(let V=0;V<4;V++)f[F*4+V]=E[V];m[F]=E[4],c[3*F]=C,c[3*F+1]=R,c[3*F+2]=-M,u[2*F]=A,u[2*F+1]=y;let U=.962+(1-wi((I-156)/84))*(.052*or(C*.19+M*.1)+.079*vn(R*.32+C*.04));if(I>16&&I<178&&b<.95){let V=0;for(let O of[7,17,29]){let Q=C+O*.786,k=M+O*.618,G=Re(Q,k)-R;V=so(V,wi((G/O-.411)/.215))}U*=1-.44*V*wi((I-16)/12)*wi((178-I)/60)}if(w){let V=Si(C-pt(T))-tn(T)-1.38;U*=1-.64*wi(1-Math.hypot(V*.57,(M-T)*.48))}if(h[3*F]=(.887-.076*b)*U,h[3*F+1]=(.484+.226*b)*U,h[3*F+2]=(.219+.328*b)*U,_&&S){let V=F-s-1,O=F-s,Q=F-1,k=!1;if(I>13&&I<240){let G=c[V*3+1]+R,q=c[O*3+1]+c[Q*3+1];if(Si(G-q)>.01){let Z=2*Re((C+c[V*3])*.5,M-1);k=Si(G-Z)>Si(q-Z)}}k?(g[v++]=V,g[v++]=O,g[v++]=Q,g[v++]=O,g[v++]=F,g[v++]=Q):(g[v++]=V,g[v++]=O,g[v++]=F,g[v++]=V,g[v++]=F,g[v++]=Q)}}}yield,a.setAttribute("position",new vt(c,3)),a.setAttribute("uv",new vt(u,2)),a.setAttribute("color",new vt(h,3)),a.setAttribute("grooves",new vt(f,4)),a.setAttribute("skid",new vt(m,1)),a.setIndex(new vt(g,1)),a.computeVertexNormals();for(let _ of[0,o]){let M=i+_*2;for(let x=0;x<s;x++){let y=_*s+x,b=c[y*3],E=Re(b-.65,M)-Re(b+.65,M),T=Re(b,M+.65)-Re(b,M-.65),w=1/Math.hypot(E,1.3,T);a.attributes.normal.setXYZ(y,w*E,w*1.3,w*T)}}let p=a.attributes.normal.array;for(let _=0;_<p.length;_+=3){let M=.69*p[_]+.48*p[_+1]-.54*p[_+2],x=wi((.43-M)/.48);h[_]*=1-.42*x,h[_+1]*=1-.43*x,h[_+2]*=1-.21*x}let d=new ot(a,t);return d.receiveShadow=!0,d}function q_(i,e){let t=new Or({vertexColors:!0});return t.onBeforeCompile=n=>{n.uniforms.scree={value:i},n.uniforms.coast=e,n.vertexShader=`varying vec3 vButte;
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
  `)},t}function Au(i,e,t,n,r,s,o=!1){let l=e()*6,c=[],u=.32+.54*e(),f=.83+.68*e(),m=e()*.42;for(let _=0;_<34;_++){let M=l+2*Cu*(_+.34*e())/34,x=e()**4,y=.93+.078*vn(5*M)+.058*or(7*M)+e()*.1-.17*x,b=.012*vn(M*3)+.03*e()-.08*x-m*wi((.46+vn(M))*.9);c.push([or(M)*y,vn(M)*y*f,b,.91+.15*e()-.51*x])}let h=.43+.19*e(),g=da(t*713+n*831|0),v=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[h-.11,.9,10703669],[h-.05,.8,8404528],[h,.81,11757121],[h+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],p;for(let _=0;_<v.length;_++){let[M,x,y]=v[_],b=[],E=_>=2&&_<=6?g:e;for(let T=0;T<34;T++){let[w,S,A,I]=c[T],C=x*(1+so(0,M)*(u-.66))*(.96+.08*E())*s,R=r*(M+so(0,M)**2*A)+.34*(g()-.5);if(o){let F=so(0,M),U=C*(1-.91*F*F),V=[5786692,7496530,7694164,7496272,6509893,8943465][_%6];b.push(i.pt(t+w*U-F*r*.08,R,n+S*U+F*r*.12,V,I*(.84+g()*.32)))}else b.push(i.pt(t+w*C,R,n+S*C,y,I*(.84+g()*.32)))}if(_)for(let T=0;T<34;T++){let w=(T+1)%34;i.quad(p[w],p[T],b[T],b[w])}p=b}let d=o?i.pt(t-r*.08,r,n+r*.12,8877153):i.pt(t,r*(.998-m*.2),n,13074515);for(let _=0;_<34;_++)i.tri(p[_],d,p[(_+1)%34])}function J1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let m=0;m<5;m++){let h=l+m*2*Cu/5,g=s*(.69+e()*.52),v=or(h)*g,p=vn(h)*g,d=i.pt(t+v,n-.31*s,r+p,o,.39);m||(f=d),i.pt(t+.61*v,n+c*(.56+.43*e()),r+.61*p,o,.97+e()*.23)}for(let m=0;m<5;m++){let h=f+m*2,g=f+(m+1)%5*2;i.quad(g,h,h+1,g+1),i.tri(g+1,h+1,u)}}function Y_(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=or(a)*c,m=vn(a)*c,h=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+m*.16,h,.3),i.pt(t+f*.16+u,n-.09,r+m*.16+u,h,.42),i.pt(t+f+.18*l,n+l,r+m,h,1.55))}}var sr=1384744,ha=16774104,_r=16733964,Eu=6709849;function Z_(i,e,t){let n=pt(e)+t*(tn(e)+.3),r=Re(n,e),s=-e,o=(Ji(e+16)-Ji(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,ha),i.post(n,r+.79,s,.118,.31,.103,_r),i.post(n,r+.68,s,.111,.11,.105,sr),Si(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,Eu);let a=Math.atan(Ji(e-16))+.22*t,l=(c,u,f=0)=>[n+c*or(a)-f*vn(a),r+u,s+c*vn(a)+f*or(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),ha),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),sr);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,sr);let a=(u,f)=>{let m=Be((u-3.52)*1.42,0,1),h=Be((u-1.21)/3,0,1);return[n+t*(f?.85-m*m*.8:.018),r+u,s+.11*vn(4*h+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[sr,ha,sr,_r,ha,_r,_r,_r,_r,_r];for(let u=1;u<l.length;u++){let f=l[u-1],m=l[u];i.panel(a(f,0),a(f,1),a(m,1),a(m,0),c[u-1])}}}function J_(i,e,t){let n=pt(e),r=Re(n,e),s=tn(e)+1.38,o=so(r,Re(n-s,e),Re(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=Re(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,sr),i.post(u,f-.94,a,1.39,1.19,1.19,sr),i.post(u,f-.94,a,1.13,1.38,.86,Eu),i.post(u,f+.44,a,1.11,.84,.85,_r);for(let m=0;m<3;m++){let h=f+1.54+m*.66;i.panel([u-.51,h,a+.41],[u+.51,h+.41,a+.41],[u+.51,h+.72,a+.41],[u-.51,h+.31,a+.41],ha)}for(let m of[-1,1])i.post(u+m*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let m of[-1,1]){let h=u+c*m*1.39;i.post(h,Re(h,e)-.7,a,.056,o-Re(h,e)+3.4,.056,Eu),i.post(h,Re(h,e)-.7,a,.161,.884,.161,sr),i.panel([h,o+1.41,a],[h+c*1.53,o+1.16,a-.43],[h+c*1.53,o+2.11,a-.43],[h,o+2.7,a],m>0?_r:sr)}}i.post(n,o,a,2*s+1.05,1.91,1.04,sr),i.post(n,o-.11,a,2*s+1.05,.12,1.04,_r),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,Eu),i.post(n,o-.17,a,2*s+.25,.07,.77,sr);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,ha);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===zn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new Fn(c);f.colorSpace=$t,f.anisotropy=4,t.set(e,new Bt({map:f}))}let l=new ot(new Dt(O_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function Dd(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],m;for(let h=0;h<=o;h++){let g=e+h*s,v=tn(g)+r+.48*vn(h*.87),p=pt(g)+t*v,d=-g,_=Re(p,g),M=h===u||h===o,x=.92-.36*n()-(M?.83:0),y=t*(.21*n()+(M?.57:0)),b=f.map(([E,T])=>[p+y*T-t*(E+.08),_+x+T,d+.18*T]);if(M||(i.post(p,_-.81,d,.143,x+1.23,.171,a),i.post(p,_+x+.306,d,.167,.095,.197,c),i.post(p-t*.134,_+x-.034,d,.142,.068,.072,2696997)),h&&h!==u+1){let E=n()>.5;for(let T=1;T<b.length;T++){let w=T===9||T===4?a:E&&T>5?c:l;i.panel(m[T-1],b[T-1],b[T],m[T],w,.64+.31*n(),.75+.33*n())}}m=b}}function $_(i){let e=new _t({vertexColors:!0,roughness:.92,side:wt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function K_(i,e,t,n){let r=Vl(),s=da(38708+i),o=n?0:Ui(i),a=i<2e3||i>5900&&i<8100,l=!1;if(n){let u=i+e*s(),f=pt(u)-205-77*s(),m=84+81*s()+43*vn(u/211);Au(r,s,f,-u,m,69+s()*33,!0),Au(r,s,f+61,-u-43,43+s()*45,36+s()*19,!0),s()<.74&&Au(r,s,pt(u)-117-s()*24,-u+26,23+s()*38,19+s()*14),l=!0}else for(let u of[-1,1])if(o<.5&&s()<(a?.81:.24)){let f=i+s()*e,m=pt(f)+u*(a?164+s()*51:184+s()*65),h=a?41+s()*44:22+s()*26,g=a?2+Math.floor(s()*3):2;for(let v=0;v<g;v++){let p=m+u*s()*25,d=-f+s()*90-45,_=v===0?34+s()*19:14+s()*19;Au(r,s,p,d,h*(1-v*.17)+s()*3,_),l=!0}}if(!l)return null;let c=r.finish(t);return c.castShadow=c.receiveShadow=!1,c.name="Skyline "+i,c}function*j_(i,e,t,n,r){let s=Vl(),o=da(i+9476),a=da(8517+i),l=[],c=r?0:Ui(i),u=i<2e3||i>5900&&i<8100,f=da(11689+i*23);i>=0&&i<zn&&c<.65&&(i===0?(r||Dd(s,19,1,f),Dd(s,74,-1,f)):f()<(u?.67:.32)&&Dd(s,i+7+f()*67,!r&&f()>.5?1:-1,f));for(let m of r?[-1]:[-1,1]){for(let h=0;h<e;h+=12){let g=i+h;g>=0&&g<=zn&&Si(g-46)>4&&Si(g-1e3*Math.round(g/1e3))>3&&Z_(s,g,m)}yield;for(let h=0;h<48;h++){h%16===0&&(yield);let g=i+o()*e,v=tn(g)+.78+o()**2*19,p=pt(g)+v*m,d=.11+o()**2*(v<tn(g)+4?.29:.76);if(h%3===0&&c<.8){let _=2+o()*3;for(let M=0;M<_;M++){let x=p+o()-.5,y=g+o()-.5;Y_(s,o,x,Re(x,y)-.045,-y,.15+o()*.77)}}else if(c<.5||o()>.57){let _=1+o()*2.3;for(let M=0;M<_;M++){let x=p+o()-.5,y=g+o()-.5;J1(s,o,x,Re(x,y)-d*.21,-y,d,o()>.42?10049332:12748883),d*=.47}}}}if(c<.7)for(let m=0;m<28;m++){m===14&&(yield);let h=i+a()*e,g=(r||a()>.5?-1:1)*(tn(h)-1.73+a()*5.26),v=.047+a()**2*.102,p=5+a()*12;for(let d=0;d<p;d++){let _=h+(a()-.5)*4.3,M=pt(_)+g+a()+a()-1,x=v*(.21+.81*a()**2);J1(s,a,M,Re(M,_)-x*.34,-_,x,a()>.41?9133888:11501914)}}for(let m=Math.ceil(i/1e3)*1e3;m<i+e;m+=1e3)m>=0&&m<=zn&&l.push(J_(s,m===0?46:m,n));return yield,l.push(s.finish(t)),l}function $1(i){let e={value:new Ke},t=z_(),n=H_(t,e),r=q_(t,e),s=$_(t),o=120,a=new Map,l=new Map,c=new Map,u=new Map,f=!1;function*m(g,v){let p=g*o,d=yield*X_(p,o,n,v),_=yield*j_(p,o,s,l,v);return[d,..._]}function h(g){g&&(i.remove(g),g.geometry.dispose())}return(g,v=pt(g),p=!1,d=0)=>{let _=Math.floor(g/o),M=f!==p;f=p,e.value.set(p?1:0,d);for(let[T,w]of a)if(M||T<_-1||T>_+6){for(let S of w)h(S);a.delete(T)}for(let T of u.keys())(M||T<_-1||T>_+6)&&u.delete(T);for(let[T,w]of c)(M||T<_-2||T>_+9)&&(h(w),c.delete(T));let x=v-pt(g),y=Math.sign(x)*so(0,Si(x)-20)*wi((Si(x)-20)/20);for(let T=_-2;T<=_+9;T++){if(!c.has(T)){let S=K_(T*o,o,r,p);c.set(T,S),S&&i.add(S)}let w=c.get(T);w&&(w.position.x=y)}let b=0,E;for(let T=_-1;T<=_+6;T++)if(!a.has(T)){u.has(T)||u.set(T,m(T,p));let w=u.get(T),S;do{if(T>_+3){if(b||(E=performance.now()+2),b>=2&&performance.now()>=E)return;b++}S=w.next()}while(!S.done);a.set(T,S.value),i.add(...S.value),u.delete(T)}}}function K1(i){let e=new Or({vertexColors:!0,side:wt});e.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`
   #include <fog_fragment>
   #ifdef USE_FOG
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   if(smoothstep(158.,258.,vFogDepth)>stipple)discard;
   #endif
  `)};let t=new Map,n;function r(s){let o=Vl(),a=[];for(let{s:c,d:u,type:f,q:m,seed:h,hostile:g}of s){let v=pt(c)+u*(tn(c)+m),p=Re(v,c),d=-c;if(f===3){let _=g?16724241:2630438;o.post(v,p-.23,d,.077,4.24,.077,6246982);for(let M=0;M<5;M++){let x=b=>[v+.37*u*b,p+3.99-.048*b,d+.16*Math.sin(b*1.5)],y=b=>{let E=x(b);return E[1]-=.99-.12*b+b%2*.16,E};o.panel(y(M),y(M+1),x(M+1),x(M),M===1?16376747:_,.55,1.22)}for(let M=0;M<3;M++)o.post(v,p+M*.32,d,.14,.17,.14,_)}else if(f)f===1?Y1(o,v,p,d,-u*1.14,h):Z1(o,v,p,d,h*2.39,h);else{let _=g?Vl():null;if(G1(o,v,p,d,-u*(.71+.27*Math.sin(h)),h,_),_){let M=_.finish(e);M.position.fromArray(_.pivot),M.geometry.translate(-M.position.x,-M.position.y,-M.position.z),M.userData={d:u,s:c},a.push(M)}}}let l=o.finish(e);for(let c of a)l.add(c);return i.add(l),l}return(s,o,a)=>{let l=Math.floor(s/60);for(let[c,u]of t)(c<l-1||c>l+6||n!==o)&&(u&&(i.remove(u),u.traverse(f=>f.geometry.dispose())),t.delete(c));n=o;for(let c=l-1;c<=l+6;c++){if(!t.has(c)){let f=Ps[+o].pieces.filter(m=>Math.floor(m.s/60)===c);t.set(c,f.length?r(f):null)}let u=t.get(c);if(u){u.visible=c*60<=s+260,u.castShadow=c*60<s+68;for(let f of u.children){let m=a.throws?.find(v=>v.s===f.userData.s+3),h=m?a.t-m.at:0,g=Math.sin(Math.min(1,Math.max(0,h)/.68)**.65*Math.PI);f.rotation.z=f.userData.d*g*1.48,f.rotation.x=.45*g}}}}}function pa(i,e){let t=Ps[+!!i.beach].ambushes[e.id],n=pt(t.s)+t.d*(tn(t.s)+1.95+.45*Math.sin(t.seed)),r=Re(n,t.s)+1.92,s=i.t-e.at,o=Be(s/1.35,0,1),a=e.x,l=Re(a,e.s)+.06,c=-e.s;return{age:s,u:o,x:n+(a-n)*o,y:r+(l-r)*o+19*o*(1-o),z:-t.s+(c+t.s)*o,tx:a,ty:l,tz:c}}var{cos:Ld,sin:Gl,PI:Q_,max:zS,min:eb}=Math,j1=1.35,Q1=2.6;function tb(i){let e=new Dt(2*Q1,2*Q1,14,14),t=e.attributes.position;e.rotateX(-Q_/2);let n={value:0},r=new yt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{age:n},vertexShader:`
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
   }`}),s=new ot(e,r);s.renderOrder=2,i.add(s);let o,a,l;return{marker:s,update({tx:c,ty:u,tz:f,age:m}){if(s.visible=!0,c!==o||f!==a||u!==l){s.position.set(c,u,f);for(let h=0;h<t.count;h++)t.setY(h,Re(c+t.getX(h),-f-t.getZ(h))-u+.09);t.needsUpdate=!0,e.computeBoundingSphere(),o=c,a=f,l=u}n.value=m}}}function nb(i){let e=[[0,-.29],[.116,-.29],[.139,-.254],[.139,-.186],[.139,.016],[.139,.072],[.055,.135],[.055,.283],[.067,.3],[.034,.321],[.028,.416],[0,.42]],t=new bi(e.map(s=>new Ke(...s)),12),n=[];for(let s=0;s<t.attributes.position.count;s++){let o=s%e.length,a=new rt(o>=9?16755252:o===4||o===3?16761945:o===8?13996355:3232314);n.push(a.r,a.g,a.b)}t.setAttribute("color",new ct(n,3));let r=new ot(t,new _t({vertexColors:!0,roughness:.21,metalness:.26}));return i.add(r),r}function ib(i){let e=new mn().copy(new Dt(2,2)),t=f=>{let m=new qt(new Float32Array(768),4).setUsage(Mt);return e.setAttribute(f,m),m},n=t("place"),r=t("fx"),s=new Uint8Array(16384),o=12;for(let f=0;f<s.length;f++)s[f]=(o=Math.imul(o,1664525)+1013904223>>>0)>>>24;let a=new rn(s,128,128,ki);a.generateMipmaps=!0,a.magFilter=Nt,a.minFilter=sn,a.wrapS=a.wrapT=nn,a.needsUpdate=!0;let l=new yt({uniforms:{tile:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),c=new ot(e,l);c.renderOrder=5,c.frustumCulled=!1,i.add(c);let u=0;return{add(f,m,h,g,v,p,d,_){u>=192||_<=0||(n.setXYZW(u,f,m,h,g),r.setXYZW(u++,v,p,d,_))},flush(){c.visible=u>0,e.instanceCount=u,u&&(n.needsUpdate=r.needsUpdate=!0),u=0}}}function em(i){let e=new Rt,t=[];e.name="Roadside ambush",e.visible=!1,i.add(e);let n;return(r,s,o)=>{if(e.visible=!1,!r.throws?.length)return;let a=0;for(let l of r.throws){if(a>=3||l.s-s.s>150||l.s-s.s<-34)continue;let c=pa(r,l);if(c.age<0||c.age>=j1+3)continue;e.visible=!0,n??=ib(e);let u=t[a]??={ring:tb(e),object:nb(e)};a++,u.ring.update(c);let{x:f,y:m,z:h,tx:g,ty:v,tz:p,age:d}=c,_=d-j1,M=u.object;if(M.visible=_<0,_<0){M.position.set(f,m,h),M.rotation.set(d*5.2,l.id*.52,d*6.17);let x=M.localToWorld(new W(0,.403,0));for(let y=11;y>0;y--){let b=y*.028;if(b>d)continue;let E=pa(r,{...l,at:l.at+b});n.add(E.x,E.y+b*1.47,E.z,.13+.034*y,0,y*.22,d,.53*(1-y/12)),n.add(E.x,E.y+b,E.z,.39-y*.021,1,y*.11,d,1-y/12)}n.add(x.x,x.y+.124,x.z,.39,2,l.id,d,1),n.add(f,m,h,.89,1,.13,d,.24)}else{let x=eb(1,(3-_)*2.4);for(let y=0;y<12;y++){let b=(_*.69+y/12)%1;b>_*.69||n.add(g+b*b*2.1+Gl(43*y)*.75,v+.51+5.6*b,p+Ld(11*y)*.72,1.12+b*1.39,0,y*.37,_,.75*(1-b)*x)}for(let y=0;y<15;y++){let b=y*2.4,E=Math.sqrt(y/15)*2.33,T=g+E*Gl(b),w=p+E*Ld(b),S=(1.31-E*.22+.16*Gl(y+18*_)+.13*Gl(y*13+7*_))*x;n.add(T,Re(T,-w)+S*.58,w,S,2,y*.31,_,.99)}for(let y=0;y<20;y++){let b=(_+y*.05)%1,E=y*2.4;b>_||n.add(g+Gl(E)*(1+b)+b,v+.37+b*2.79,p+Ld(E)*(1+b),.043,1,y,_,(1-b)*x)}_<.32&&n.add(g,v+.68,p,1.62+_*6,1,0,_,1-_/.32)}}for(let l=a;l<t.length;l++)t[l].ring.marker.visible=t[l].object.visible=!1;n?.flush()}}function rb(){let t=new Uint8Array(262144),n=new Float32Array(256*256),r=1681,s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,o=Float32Array.from({length:256*256},s);function a(c,u,f){let m=c|0,h=u|0,g=c-m,v=u-h,p=g*g*(3-2*g),d=v*v*(3-2*v),_=m&f,M=m+1&f,x=(h&f)*256,y=(h+1&f)*256;return(o[x+_]*(1-p)+o[x+M]*p)*(1-d)+(o[y+_]*(1-p)+o[y+M]*p)*d}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=u+c*256,m=a(u/32,c/32,7),h=a(u/16,c/16,15),g=a(u/8,c/8,31),v=a(u/4,c/4,63),p=a(u/2,c/2,127);n[f]=m+.58*h+.31*g+.155*v+.072*p+.033*o[f],t[f*4+2]=255*(.35*m+.26*h+.19*g+.11*v+.06*p+.03*o[f]);let d=u/8+.53*h,_=c/8+.47*m,M=8,x=8;for(let y=(_|0)-1;y<=(_|0)+1;y++)for(let b=(d|0)-1;b<=(d|0)+1;b++){let E=(b&31)+(y&31)*32,T=d-b-o[E],w=_-y-o[E+1324],S=T*T+w*w;S<M?(x=M,M=S):S<x&&(x=S)}t[f*4+3]=255*Math.max(0,1-(Math.sqrt(x)-Math.sqrt(M))*4.7)}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=(u+c*256)*4;t[f]=vr.clamp(128+345*(n[(u+1&255)+c*256]-n[(u-1&255)+c*256]),0,255),t[f+1]=vr.clamp(128+345*(n[u+(c+1&255)*256]-n[u+(c-1&255)*256]),0,255)}let l=new rn(t,256,256);return l.generateMipmaps=!0,l.minFilter=sn,l.magFilter=Nt,l.wrapS=l.wrapT=nn,l.needsUpdate=!0,l}function sb(){let i=[-1.25,-.5,0,.25],e=[-1.25,-.5,-.125],t=[];for(let f=0;f<16;f+=.125)e.push(f);for(let f=.5;f<16;f+=.5)i.push(f);for(let f=16;f<34;f++)i.push(f),e.push(f);for(let f=34;f<94;f+=2.5)i.push(f),e.push(f);let n=[94,102,110,118,126,134,142,150,158,172,186,208,246,320,450,660,920,1200,1600];i.push(...n),e.push(...n);for(let f=-1600;f<-128;f+=128)t.push(f);for(let f=-128;f<-32;f+=4)t.push(f);for(let f=-32;f<-9;f++)t.push(f);for(let f=-9;f<15;f+=.125)t.push(f);for(let f=15;f<96;f++)t.push(f);for(let f=96;f<224;f+=2)t.push(f);for(let f=224;f<480;f+=8)t.push(f);t.push(480,520,576,640,768,960,1200,1600);let r=new mt,s=[],o=[0],a=t.map(f=>f>=-9&&f<=15?e:i);for(let f of a)o.push(o.at(-1)+f.length);let l=new Float32Array(o.at(-1)*3);for(let f=0;f<t.length;f++){let m=a[f],h=o[f];for(let _=0;_<m.length;_++)l[3*(h+_)]=m[_];if(!f)continue;let g=a[f-1],v=o[f-1],p=0,d=0;for(;p<g.length-1||d<m.length-1;)(g[p+1]??1/0)<=(m[d+1]??1/0)?(s.push(v+p,v+p+1,h+d),p++):(s.push(v+p,h+d+1,h+d),d++)}let c=new vt(l,3).setUsage(Mt);r.setAttribute("position",c),r.setIndex(s);let u;return{geo:r,move(f){let m=Math.floor(f/8)*8;if(m!==u){u=m;for(let h=0;h<t.length;h++){let g=m+t[h],v=pt(g);for(let p=o[h];p<o[h+1];p++)l[3*p+1]=v,l[3*p+2]=g}c.needsUpdate=!0}}}}var ob=`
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
`,ab=`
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
`;function tm(i){let e,t,n=Array.from({length:4},()=>new kt),r=Array.from({length:4},()=>new Ke);return(s,o,a,l=[])=>{if(!a){e&&(e.visible=!1);return}if(!e){t=sb();let u=new yt({vertexShader:ob,fragmentShader:ab,side:wt,uniforms:{chop:{value:rb()},seconds:{value:0},wheel:{value:n},heading:{value:r},wetCount:{value:0}}});e=new ot(t.geo,u),e.name="Tidal shelf",e.frustumCulled=!1,i.add(e)}e.visible=!0,t.move(s),e.material.uniforms.seconds.value=o;let c=0;for(let u=0;u<2;u++)for(let f of l){if(c===4)break;if(!f.front||!!f.local!=(u===0)||f.power<=0)continue;let m=f.power*vr.smoothstep(f.reach,0,.39)*(1-vr.smoothstep(f.reach,12.5,16))*(1-vr.smoothstep(Math.abs(f.s-s),4,7));m<=0||(n[c].set(f.x,f.s,f.side,m),r[c].set(f.dx,f.ds),c++)}e.material.uniforms.wetCount.value=c}}var{min:Ud,max:nm,floor:lb}=Math;function cb(){let e=new Uint8Array(4096),t=245;for(let r=0;r<e.length;r++)e[r]=(t=Math.imul(t,1664525)+1013904223>>>0)>>>24;let n=new rn(e,64,64,ki);return n.wrapS=n.wrapT=nn,n.generateMipmaps=!0,n.magFilter=Nt,n.minFilter=sn,n.needsUpdate=!0,n}function im(i){let e;return(t,n,r,s,o)=>{!e&&s&&(e=fb(i)),e?.(t,n,r,s,o)}}function fb(i){let e=[192,192,640,2560],t=[0,192,384,1024],n=3584,r=new Uint32Array(8),s=729,o=()=>((s=Math.imul(s,1664525)+1013904223>>>0)>>>0)/4294967296,a=new mn;a.setAttribute("position",new ct([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);function l(b){let E=new qt(new Float32Array(n*4),4).setUsage(Mt);return a.setAttribute(b,E),E}let c=l("spawn"),u=l("flow"),f=l("style"),m={clock:{value:0},noiseMap:{value:cb()}},h=new yt({transparent:!0,depthWrite:!1,side:wt,uniforms:m,vertexShader:`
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
   }`});h.forceSinglePass=!0,a.instanceCount=n;let g=new ot(a,h);g.name="Tire spray and foam",g.frustumCulled=!1,g.visible=!1,g.renderOrder=4,i.add(g);let v=null,p=-1/0,d=!1,_=new Uint8Array(40),M=new Uint8Array(40);function x(){s=729,u.array.fill(0),_.fill(0),r.fill(0),g.visible=!1,p=-1/0}function y(b,E,T,w,S,A,I,C,R,F,U,V){let O=e[E]>>2,Q=b?t[E]+r[E]++%(O*3):t[E]+O*3+r[E+4]++%O;c.setXYZW(Q,T,w,-S,A),u.setXYZW(Q,I,C,R,F),f.setXYZW(Q,E,U,V,o()),d=!0,p=nm(p,A+F)}return(b,E,T,w,S)=>{let A=b.t;if(!w||A<0){v!==null&&x(),v=null;return}v!==null&&(A<v||A-v>.45)&&x();let I=Ud(.1,nm(0,v===null?T:A-v));if(v=A,m.clock.value=A,d=!1,A<p)for(let C=0;C<e[0];C++){let R=C*4;if(u.array[R+3]<=0||A-c.array[R+3]>=u.array[R+3])continue;let F=A-c.array[R+3],U=F*(1-.44*F/u.array[R+3]),V=-c.array[R+2]-u.array[R+2]*U,O=c.array[R]+u.array[R]*U,Q=O-pt(V),k=Q-xi(V,A);c.array[R+1]=Rd(O,V,A,Q,k)+.032,k<-.2&&(u.array[R+3]=0),d=!0}if(I>0){M.fill(0);for(let R of S??ua(b,E)){let{x:F,y:U,s:V,dx:O,ds:Q,side:k,front:G,power:q,speed:Z,local:ne,i:K,k:H}=R,B=4*K+H,oe=!_[B];M[B]=1;let de=Z*I,Me=ne?1:.18,Pe=Be(q+(oe?.16:0),.05,1.25),pe=Pe*(G?1.15:.78),P=Ud(100,lb(o()+Me*((G?28:21)*de*Pe+(oe?21:0))));for(let ce=0;ce<P;ce++){let _e=oe?0:o()*I,Te=o()<.19,ge=o(),Fe=o(),Le=(1.1+4.8*ge)*pe*(Te?.83:1),Ee=(2.9+Fe*6.5)*(1-.21*ge)*k*pe,st=G&&o()<.45,Oe=Z*(st?.56+.35*o():G?.23+.37*o():.14+.24*o()),z=Oe*O+Ee*Q,L=-Oe*Q+Ee*O,ee=st?o():0,X=k*(.07+.18*o()+ee*Pe*.74),re=(st?.63-.65*ee*ee:G?.27:-.12)+o()*.17-Z*_e,$=F+Q*X+O*re,ve=V-O*X+Q*re,be=o(),Ae=Te?.068+be*.114:.003+be*be*.012;y(ne,Te?2:3,$,U+.045+o()*.068+(st?Pe*(.22+.36*ee):0),ve,A-_e,z,Le,L,Ud(.39+o()*.34,.07+Le*.197),Ae,Te?.42+o()*.26:.55+o()*.39)}if(o()<de*1.9*Me||oe){let ce=k*pe*(2+3*o()),_e=Z*.16;y(ne,1,F,U+.08,V,A,ce*Q+O*_e,1+pe*2.3,ce*O-Q*_e,.57+o()*.32,.18+o()*.24,.18*Pe)}if(!G&&(o()<de*1.5*Me||oe)){let ce=k*Pe*(1.2+1.52*o());y(ne,0,F,U+.032,V,A,Q*ce,Math.atan2(O,Q),O*ce,1.02,.87+o()*.49,.74*Pe)}}let C=_;_=M,M=C}g.visible=A<p,d&&(c.needsUpdate=u.needsUpdate=f.needsUpdate=!0)}}function Ru(){let i=0,e=0,t=0,n=0,r=[1,.84,.7,.59,.53];function s(){i=e=t=n=0}function o(a){if(!(a>.001))return r[i];if(t+=Math.min(.1,a),e++,e>=8){let l=t/e;l>.031?(i=Math.min(r.length-1,i+(l>.06?2:1)),n=0):(n=l<.019?n+t:0,n>4&&(i=Math.max(0,i-1),n=0)),e=t=0}return r[i]}return{reset:s,sample:o}}var ma;function ub(){if(ma)return ma;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let m=0;m<8;m++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let h=n()*6.28,g=u+n()*8;e.moveTo(l+g*Math.cos(h),c+g*Math.sin(h)),e.lineTo(l+(g+5)*Math.cos(h),c+(g+3)*Math.sin(h)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return ma=new Fn(i),ma.wrapS=ma.wrapT=nn,ma}var Fd=new WeakMap;function hb(i,e,t){if(Fd.has(i))return Fd.get(i);let n=[i],r=ub();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Fd.set(i,n),n}var ga;function db(i){if(ga)return ga.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new mt;f.setAttribute("position",new ct([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),ga=e.finish(new _t({vertexColors:!0,side:wt,metalness:.51,roughness:.41})),ga.castShadow=!0,ga.name="Torn armor",ga.clone()}function rm(i,e,t,n,r,s){let o=[];for(let m of i.children)!m.isMesh||m.material.map||o.push({node:m,slots:hb(m.material,m.material===r,m.material===s)});let a=db(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(h,g,v){let p=h<=26?3:h<=53?2:h<=80?1:0;if(p!==f){for(let d=0;d<o.length;d++)o[d].node.material=o[d].slots[p];a.visible=p>=2,f=p}if(a.visible){let d=.037*Math.sin(g*18)+.059*Math.min(1,v/37)*Math.sin(g*33);a.rotation.set(-.16+d,.24+d,p===3?.92+d:.26+d)}}}var Hl=new W;function Vi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Hl.copy(e),Hl[n]=0,Hl.normalize();let c=.5*o/(o+a),u=1-Hl.angleTo(i)/l;return Math.sign(Hl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Gi=class i extends _n{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,u=new W(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,m=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,v=new W,p=.5/o;for(let d=0,_=0;d<f.length;d+=3,_+=2)switch(l.fromArray(f,d),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[d+0]=u.x*Math.sign(l.x)+c.x*s,f[d+1]=u.y*Math.sign(l.y)+c.y*s,f[d+2]=u.z*Math.sign(l.z)+c.z*s,m[d+0]=c.x,m[d+1]=c.y,m[d+2]=c.z,Math.floor(d/g)){case 0:v.set(1,0,0),h[_+0]=Vi(v,c,"z","y",s,n),h[_+1]=1-Vi(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),h[_+0]=1-Vi(v,c,"z","y",s,n),h[_+1]=1-Vi(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),h[_+0]=1-Vi(v,c,"x","z",s,e),h[_+1]=Vi(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),h[_+0]=1-Vi(v,c,"x","z",s,e),h[_+1]=1-Vi(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),h[_+0]=1-Vi(v,c,"x","y",s,e),h[_+1]=1-Vi(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),h[_+0]=Vi(v,c,"x","y",s,e),h[_+1]=1-Vi(v,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Gn=9015448,si=4605511,ai=1777704,oi=593168,Iu=14603185,sm=13997636,oo=16752147,ya=14825238,{sin:vs,cos:ao,PI:_a}=Math,om=_a*2,pb=new Bt({vertexColors:!0,toneMapped:!1}),Pu=(i,e)=>(i.castShadow=!0,i.name=e,i),va=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new Gi(s,o,a,1,l),e,t,n,r),It=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),Nd=new Map;function xa(i,e){return Nd.has(i)||Nd.set(i,e()),Nd.get(i).clone()}function mb(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(ai,u,o-.141,c,.093,.242,.101),s.box(Gn,u,o-.051,c,.117,.044,.129),s.bar(Iu,.023,[u,o,c],[u,o+.027,c],6)}s.box(si,a*.251,o-.024,0,.112,.055,.64),s.bar(si,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(Gn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}va(s,ai,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,Gn],[.19,.048,.085,oi],[.212,.023,.118,si]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*vs(a*_a/6),c=.181*ao(a*_a/6);s.bar(Gn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(ai,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(si,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar(ai,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(Gn,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return Pu(s.finish(e),"Hood cradle")}function gb(i,e){let t=i();va(t,si,0,0,.01,.34,.308,.656,.047),va(t,ai,0,.013,.327,.299,.23,.074),t.box(oi,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?ya:Gn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(Gn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(Iu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(oi,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(si,0,.195,n*.046,.208,.021,.024);va(t,ai,0,.226,.131,.121,.114,.192),It(t,oi,.047,.234,.241,0,.226),It(t,ya,.028,.241,.244,0,.226),va(t,ai,-.293,-.041,-.028,.224,.247,.445),t.box(Gn,-.407,-.026,-.028,.016,.189,.329),t.box(oi,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(oo,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*vs(_a*r);It(t,sm,.019,.105,-.072,s,o,.019,7),It(t,Iu,.021,.103,.116,s,o,.021,7),It(t,ya,.019,-.072,-.128,s,o,.002,7),t.box(ai,s,o,.032,.034,.044,.029)}return t.box(oi,.169,.012,-.135,.028,.101,.174),t.box(sm,.186,.014,-.123,.009,.029,.118),It(t,oi,.179,-.286,-.419),It(t,Gn,.191,-.355,-.377),It(t,si,.175,-.41,-.523),Pu(t.finish(e),"Heavy receiver")}function xb(i,e){let t=i();It(t,oi,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*vs(n*om/6),s=.098*ao(n*om/6);It(t,Gn,.035,-.494,-1.396,r,s,.035,10),It(t,ai,.039,-1.309,-1.442,r,s,.039,10),It(t,Gn,.041,-1.428,-1.453,r,s,.041,10),It(t,oi,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])It(t,ai,.164,n+.046,n-.036),It(t,n<-1?oo:si,.17,n+.012,n-.019),It(t,Gn,.16,n-.036,n-.044);return Pu(t.finish(e),"Rotating barrels")}function vb(i,e){let t=i();It(t,ai,.252,.324,-.932),It(t,si,.26,.281,-.194),It(t,oi,.223,.324,.339),It(t,Gn,.189,.339,.348),It(t,ai,.166,.348,.355);for(let n=0;n<5;n++)t.box(si,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*_a/4;t.box(n%2===0?7695191:si,-vs(r)*.247,ao(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(Gn,.014,[-vs(r)*.261,ao(r)*.261,s],[-vs(r)*.282,ao(r)*.282,s],6)}for(let[n,r]of[[.241,Gn],[.168,oo],[-.212,oi],[-.83,oi],[-.866,oo],[-.934,si]])It(t,r,.279,n+.024,n-.024);It(t,Gn,.258,-.955,-1.006),It(t,oi,.224,-1.006,-1.009),It(t,si,.193,-1.009,-1.011),It(t,oi,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(ai,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(oo,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);It(t,Gn,.027,.257,-.926,n*.208,.203,.027,8)}return va(t,oi,0,.279,.024,.173,.146,.253),It(t,si,.058,.151,.168,0,.282),It(t,ya,.039,.168,.171,0,.282),t.box(Iu,0,.275,-.537,.057,.018,.279),Pu(t.finish(e),"Siege launcher")}function am(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=xa("base"+s+o,()=>mb(i,e,a,o,r));c.position.z=l;let u=r?xa("launcher",()=>vb(i,e)):xa("receiver",()=>gb(i,e)),f=r?xa("nose",()=>{let m=i();return It(m,ya,.141,-1.014,-1.075,0,0,.108),It(m,oo,.108,-1.075,-1.095,0,0,.093),It(m,ai,.093,-1.095,-1.172,0,0,.026),m.finish(e)}):xa("rotor",()=>xb(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var yb=new W(0,0,-1);function lm(i,e,t,n){let r=xa("missile",()=>{let f=e();It(f,si,.136,1.09,.246),It(f,oo,.141,.459,.366),It(f,ya,.137,.248,0,0,0,.012);for(let v=0;v<4;v++){let p=v*_a/2;f.box(ai,-vs(p)*.145,ao(p)*.145,.927,.037,.228,.281,0,0,p)}let m=f.finish(t),h=e();It(h,16741152,.124,1.084,2.42,0,0,.012),It(h,16773038,.144,1.09,1.83,0,0,.032),m.add(h.finish(pb));let g=n.clone();return g.position.z=1.26,g.scale.setScalar(2.8),m.add(g),m});r.name="Rocket flight";let s=new mt,o=new Float32Array(114);s.setAttribute("position",new vt(o,3).setUsage(Mt));let a=new Br(s,new jo({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new W,c=new W,u=new W;return{dispose(){s.dispose(),a.material.dispose()},update(f,m,h){let g=(m-f.rocketT)/.32;if(a.visible=!!f.round&&g>=0&&g<2,r.visible=a.visible&&g<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,g).applyQuaternion(h),r.quaternion.setFromUnitVectors(yb,u.copy(c).normalize().applyQuaternion(h)),r.rotateZ(g*10)),a.material.opacity=.64*Math.min(1,2-g),a.material.size=1.17+g*.99;let v=Math.floor(Math.min(1,g)*38);s.setDrawRange(0,v);for(let p=0;p<v;p++){let d=g-p/38;u.copy(l).addScaledVector(c,p/38),u.x+=d*.42*vs(p*5),u.y+=d*(.43+.3*ao(p*41)),u.applyQuaternion(h).toArray(o,p*3)}s.attributes.position.needsUpdate=!0}}}var Xr=W,ar=8947068,Hi=1250583,ba=3290426,Od=13155755,Wl=14062910,cm=16767614,fm=.866,Du=-.756,um=[1.66,1.74,1.58,1.66],Bd=new Map,Xl,zd,hm,kd,dm;function _b(i,e,t){if(!Bd.has(t)){let n=i(),r=um[t];for(let o of[-1,1]){let a=o*fm;n.box(ba,a,r-.137,Du,.224,.068,.489),n.box(ar,a,r-.177,Du,.209,.024,.472);for(let l of[-1,1]){let c=Du+l*.16;n.bar(ba,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(Hi,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(ar,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(Hi,a,r-.093,c,.211,.045,.055),n.bar(Od,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,Bd.set(t,s)}return Bd.get(t).clone()}function bb(i,e){if(Xl)return;let t=i(),n=(f,m,h,g,v=12,p=m)=>t.bar(f,m,[0,0,h],[0,0,g],v,p);t.put(new Gi(.193,.184,.623,1,.023),ba,0,0,-.046),t.box(Hi,0,.088,-.059,.118,.043,.532),t.box(ar,0,.111,-.084,.07,.009,.452),t.box(Hi,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Hi,0,.011,.268,.139,.12,.045),t.box(ar,0,.015,.292,.11,.087,.012),t.box(Hi,0,.013,.301,.073,.049,.008),t.box(Wl,0,.009,.306,.05,.013,.005),t.box(ar,.1,0,-.026,.019,.104,.238),t.box(Hi,.112,.003,-.029,.01,.081,.19),t.box(Wl,.117,-.024,-.026,.006,.013,.139),t.box(ba,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let m=f*.051-.123;t.bar(Wl,.018,[-.137,.093,m],[-.068,.093,m],6),t.box(Hi,-.117,.099,m,.023,.028,.027)}for(let f of[-1,1]){for(let m of[.187,-.252])t.bar(Od,.014,[f*.099,.025,m],[f*.108,.025,m],6);t.box(ar,f*.098,.063,-.052,.01,.013,.52),t.box(Hi,f*.084,-.064,-.099,.037,.051,.448)}n(ar,.083,-.348,-.407),n(Hi,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?ar:ba,.087,-.429-.054*f,-.46-.054*f,10);n(ar,.087,-.866,-.93,10,.056),n(ba,.044,-.928,-1.361),n(Od,.049,-1.021,-1.059),n(Hi,.066,-1.34,-1.539),n(ar,.07,-1.337,-1.374),n(Wl,.071,-1.38,-1.397),n(ar,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(Hi,0,0,-1.418-f*.033,.137,.045,.018);Xl=t.finish(e),Xl.castShadow=!0,Xl.name="Riot pod";let r=i();r.bar(Wl,.024,[0,-.059,0],[0,.051,0],8),r.bar(cm,.026,[0,-.063,0],[0,-.055,0],8),r.bar(cm,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),zd=r.finish(new _t({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let m=2.4*f,h=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[h*Math.cos(m),h*Math.sin(m),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),hm=s.finish(new Bt({vertexColors:!0,transparent:!0,blending:ui,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,m]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,m);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new Fn(o);c.colorSpace=$t,kd=new vl(new $o({map:c,blending:ui,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),dm=u.finish(new Bt({vertexColors:!0,transparent:!0,blending:ui,depthWrite:!1,toneMapped:!1,side:wt}))}function pm(i,e,t,n,r,s){bb(n,r);let o=Ar(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?am(n,r,t,s,a):null,u=a?lm(i,n,r,kd):null,f=c?.muzzle||1.566;e.add(c?.base||_b(n,r,t));let m=(c?[1]:[-1,1]).map(R=>{let F=new Rt,U=c?.gun||Xl.clone(),V=hm.clone(),O=kd.clone();return c?F.position.set(0,c.y,c.z):F.position.set(R*fm,um[t],Du),F.rotation.order="YXZ",U.scale.x=R,F.add(U),e.add(F),U.add(V,O),V.position.z=-f,O.position.z=-f-.24,V.visible=O.visible=!1,{d:R,pivot:F,gun:U,spark:V,glow:O,age:5,gain:1}}),h=Array.from({length:14},()=>({life:0,p:new Xr,v:new Xr,spin:0})),g=new bn(zd.geometry,zd.material,h.length);g.name="Spent brass",g.frustumCulled=!1,g.instanceMatrix.setUsage(Mt);let v=dm.clone(),p=new Vt,d=new Xr(0,1,0);v.visible=g.visible=!1,i.add(g,v);let _=0,M=0,x=1,y=0,b=new pn,E=new Xr,T=new Xr,w=new Xr,S=new Xr,A=new Xr,I=new Xr;function C(R,F,U){let V=R.round||0,O=V>_&&!R.out&&!R.reboot;if(V<_||R.reboot||R.out){x=1;for(let k of h)k.life=0;for(let k of m)k.age=1}_=V,x+=F,b.copy(i.quaternion).invert(),u&&(u.update(R,U,b),c.part.visible=!!R.ammo),O&&(x=0,a?w.set(R.ex,R.ey,-R.es):w.set(R.dx,1.91+R.dy,-R.beam).add(i.position),T.copy(w).sub(i.position).applyQuaternion(b).sub(e.position).applyQuaternion(p.quaternion.copy(e.quaternion).invert()));for(let k of m){let{pivot:G,gun:q,d:Z,glow:ne,spark:K}=k;if(k.age+=F,O){let B=A.copy(T).sub(G.position),oe=Math.max(3,-B.z);G.rotation.y=Be(-Math.atan2(B.x,oe),-.2,.2),G.rotation.x=Be(Math.atan2(B.y,oe),-.107,.158)}else if(x>.19){let B=Math.exp(-F*10);G.rotation.y*=B,G.rotation.x*=B}if(O&&(c||Z===(V%2?1:-1))&&(k.age=0,k.gain=.73+Math.random()*.59,K.rotation.z=Math.random()*6.28,!a)){let B=h[M++%h.length];B.life=1,B.spin=14+Math.random()*26,B.p.set(l?.192:.15*Z,.023,l?-.121:-.032).applyQuaternion(G.quaternion).add(G.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),B.v.set(Z*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),B.v.x+=R.vx,B.v.z-=R.v*Math.cos(R.yaw),B.v.y+=R.vy,S.set(0,0,-f).applyQuaternion(G.quaternion).add(G.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),E.copy(w).sub(S),y=E.length(),E.normalize()}l&&(c.part.rotation.z+=F*[0,23,40,57][Va(R)]*Math.exp(-k.age*3.5)),q.position.z=(a?.16:l?.117:.081)*Math.exp(-k.age*(a?9:26));let H=Math.max(0,1-k.age*(a?8:16))*k.gain*(a?1.7:l?1.36:1);K.visible=ne.visible=H>0,H>0&&(K.scale.setScalar(H),ne.scale.setScalar(1.32*H))}let Q=Be(x/.078,0,1);if(v.visible=Q<1&&y>.3,v.visible){let k=Math.min(y,.5+Q*y),G=Math.max(0,k-Math.min(4.15,y*.32));v.position.copy(S).addScaledVector(E,(k+G)*.5).sub(i.position).applyQuaternion(b),v.scale.set(1,k-G,1),v.quaternion.setFromUnitVectors(d,I.copy(E).applyQuaternion(b))}g.count=0;for(let k of h)if(k.life>0){let G=O&&k===h[(M-1)%h.length]?0:F;if(k.life-=G,k.p.addScaledVector(k.v,G),k.v.multiplyScalar(Math.exp(-.44*G)),k.v.y-=9.81*G,k.p.y<=Re(k.p.x,-k.p.z)){k.life=0;continue}p.position.copy(k.p).sub(i.position).applyQuaternion(b),p.rotation.set(k.life*k.spin,k.life*17,k.life*9),p.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*k.life))),p.updateMatrix(),g.setMatrixAt(g.count++,p.matrix)}g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0)}return{update:C,dispose(){g.dispose(),u?.dispose()}}}var{PI:Lu,sin:ql,cos:Ta,sqrt:gm,abs:Mb,min:xm,max:Uu}=Math,Ma=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Aa(i,e){let t=0;for(;t<Ma.length-2&&Ma[t+1][0]<i;)t++;let n=Ma[t],r=Ma[t+1],s=Ma[t-1]||n,o=Ma[t+2]||r,a=r[0]-n[0],l=Uu(0,xm(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function mm(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new mt;return o.setAttribute("position",new ct(n,3)),o.setAttribute("uv",new ct(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function di(i,e,t,n=0){let r=Aa(e,2),s=Aa(e,3),o=t>0?s*(1-.112*t)*gm(Uu(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?Aa(e,1)-r:.746),e]}function Yl(i,e,t=0){let n=Ta(e*Lu/2),r=Aa(i,2);return[Math.sign(e)*Aa(i,3)*(1-.112*n)*gm(Uu(0,1-n**5)),r+(Aa(i,1)-r)*n+t,i]}function Ti(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function Cn(i,e,t,n,r=6){let s=new _i(n.map(o=>new W(...o)));i.put(new ps(s,r,t,6,!1),e,0,0,0)}function qr(i,e,t,n,r,s,o,a,l=0){i.put(new En(1,18,10).scale(s,o,a),e,t,n,r,l)}function wa(i,e,t,n,r,s,o,a,l=0){let c=new Kt(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var Nn=12630706,Yr=14868958,li=921619,Sa=2303272,lr=4802631,wb=[13555164,1053466,10790828,14248740,1255760],Sb=[47103,16721184,16763648,16759884,16773071],Tb=["526","71","13","27","88"];function vm(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new Rt,c=e(),u=e(),f=e(),m=e(),h=e(),g=e(),v=wb[i],p=Sb[i],d=i===1||i===4,_=i===1||i===3?1.37:1.327,M=(S,A,I,C,R)=>S.put(mm(I,C,R),A,0,0,0);M(c,v,32,54,(S,A)=>Yl(-1.84+3.37*A,2*S-1));function x(S,A,I){M(h,1582127,A,I,S);for(let C of[R=>S(R,0),R=>S(R,1),R=>S(0,R),R=>S(1,R)]){let R=Ti(12,C);Cn(f,li,.016,R,12),Cn(u,i===1?lr:Nn,.007,R.map(([F,U,V])=>[F*1.01,U+.011,V*1.007]),12)}}for(let S of[-1,1]){let A=S>0;x((I,C)=>{let R=2*I-1,F=2*C-1,U=A?1.164+.191*F*(1-.23*R**6)-.077*R*R:-.578+.171*F*(1-.14*R**8)+.108*R*R;return Yl(U,R*(A?.367:.418)*(1-.068*F**6),.014)},24,10)}for(let S=-16;S<=16;S++){let A=S/16;Cn(f,li,.009,Ti(4,I=>Yl(1.391-.063*A*A+.095*I,A*.37,.009)),4)}Cn(u,Nn,.009,Ti(14,S=>Yl(-1.836+1.03*S,0,.007)),18),f.box(li,0,.606,-.071,1.08,.347,2.95),f.box(Sa,0,.993,.012,1.02,.477,2.87),u.box(lr,0,.419,-.12,.91,.053,2.86),M(c,v,20,6,(S,A)=>{let I=2*S-1;return[I*(.253+.112*A),.908-.068*A+.036*(1-I*I),-1.843+.048*I*I-.026*A]}),f.box(li,0,.869,-1.691,.73,.154,.281),u.bar(Nn,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(li,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(Yr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),M(c,v,18,5,(S,A)=>{let I=Yl(1.53,2*S-1);return[I[0],I[1]*(1-A)+A*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let b=y.getContext("2d");b.fillStyle=d?"#f7ebd5":"#10151b",b.translate(519,256),b.transform(1,-.035,-.09,1,0,0),b.textAlign="center",b.textBaseline="middle",b.font="900 484px Title, sans-serif",b.fillText(Tb[i],0,13,972);let E=new Fn(y);E.colorSpace=$t,E.anisotropy=8;let T=new _t({map:E,side:wt,alphaTest:.47,roughness:.41,metalness:.31});for(let S of[-1,1]){if(M(c,v,40,10,(R,F)=>{let U=-1.84+3.37*R,V=xm(1,Uu(0,(Mb(U)-.61)/.48)),O=di(S,U,-F*(1-.74*V));return O[0]-=S*V*F*.116,O}),f.box(Sa,S*.548,.773,-.126,.065,.504,2.456),Cn(f,Sa,.022,Ti(10,R=>di(S,-.587+1.15*R,-.97,.003)),11),Cn(u,Nn,.009,Ti(10,R=>di(S,-.587+1.15*R,-.915,.003)),11),i===2||i===3||i===4)for(let R=0;R<4;R++){let F=.054*R;Cn(f,li,.021,Ti(5,U=>di(S,.409+F+(.338-F)*U,-.083-1.66*F,.024)),7),Cn(u,lr,.008,Ti(5,U=>di(S,.409+F+(.338-F)*U,-.055-1.66*F,.025)),7)}x((R,F)=>{let U=.045*(2*F-1)**6,V=-.675+.882*R+(.319*F+U)*(1-R)-U*R;return di(S,V,.064+.768*F-.025*(2*R-1)**8*(2*F-1),.013)},16,9),x((R,F)=>{let U=.067*(2*F-1)**6,V=.276+.698*R+(.048*F+U)*(1-R)-(.212*F*F+U)*R;return di(S,V,.069+.734*F-.07*R*R*F,.013)},16,9);let A=(R,F,U,V,O,Q,k)=>M(m,R,24,2,(G,q)=>di(S,F+U*G,V+(O-V)*G+Q*(q-.5)*(.2+.8*G),k));A(d?12501951:li,-.61,1.42,-.895,-.122,.29,.006),A(p,-.62,1.465,-.94,-.31,.067,.009),A(d?lr:Sa,-.448,1.221,-.944,-.458,.086,.006);let I=new ot(mm(14,7,(R,F)=>di(S,-.21-S*(R-.5)*.63,-.525+F*.453,.012)),T);I.receiveShadow=!0,l.add(I);for(let R of[-.66,.236])Cn(f,1512730,.006,Ti(9,F=>di(S,R,-.964*F,.012)),9);Cn(u,d?lr:Nn,.009,Ti(22,R=>di(S,-1.35+2.537*R,0,.005)),22),u.bar(Yr,.018,di(S,.067,-.102,.034),di(S,.19,-.102,.04)),u.bar(Nn,.014,di(S,-.51,.122),[.945*S,1.464,-.527]),qr(u,v,.971*S,1.48,-.527,.078,.061,.043),qr(h,7506578,.971*S,1.48,-.494,.066,.051,.012),u.bar(Nn,.043,[S*.73,.512,-.757],[S*.73,.512,.757],12);for(let R of[-1,1]){let F=(U,V)=>{let O=(U-.5)*2.52,Q=.455+.523*V-.083*(2*U-1)**4;return[S*Q,.665+(.646-.082*V**4-.055*(1-V)**4)*Ta(O),R*(_+.628*ql(O))]};M(c,v,26,10,F),Cn(u,d?lr:Nn,.012,Ti(26,U=>F(U,1)),26),M(m,li,21,5,(U,V)=>{let O=F(U,V);return O[1]-=.021,O}),Cn(u,lr,.014,Ti(18,U=>F(U,.993)).map(([U,V,O])=>[U,V-.017,O]),18),Cn(f,li,.023,Ti(26,U=>F(U,.02)),26);for(let U of[0,1])Cn(u,lr,.014,Ti(10,V=>F(U,V)),10);u.bar(lr,.032,[S*.5,.785,R*_],[S*.62,R<0?1.073:1.178,R*(_+.119)])}let C=.737*S;qr(f,li,C,1.015,-1.718,.14,.133,.158),qr(c,v,C,1.045,-1.802,.193,.193,.193),qr(u,Yr,C,1.05,-1.916,.181,.181,.094,.18),qr(h,1382174,C,1.057,-1.955,.153,.153,.071,.18),wa(u,Nn,C,1.051,-1.98,.165,.165,.013,.18),wa(g,16775393,C,1.064,-2.001,.122,.122,.012,.18),g.bar(16775919,.009,[C-.096,1.07,-2.028],[C+.096,1.07,-2.028]),qr(f,li,C,1.017,1.722,.129,.126,.154,-.45),qr(c,v,C,1.037,1.806,.141,.182,.149,-.45),qr(f,3671045,C,1.059,1.948,.103,.166,.046,-.45),wa(g,16717576,C,1.077,1.987,.072,.117,.012,-.45),wa(g,16740676,C,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let S=-2;S<=2;S++)f.bar(li,.045,[S*.152,.727,-1.942],[S*.152,.762,-2.001],14),u.bar(Nn,.012,[S*.152,.586,-1.837],[S*.152,.586,-1.886],6);Cn(u,Nn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let S of[-1,1])Cn(u,Nn,.034,[[S*.413,.472,-1.314],[S*.448,.497,-1.759],[S*.474,.813,-2.01],[S*.46,1.005,-2.01]],13);f.box(Sa,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let S=-5;S<=5;S++)u.box(Nn,S*.047,.632,1.751,.012,.305,.042);let w=(S,A,I,C,R,F=24)=>S.bar(A,I,[0,.99,C],[0,.99,C+R],F);w(u,lr,.284,1.47,.236),w(f,li,.257,1.694,.018),wa(u,Yr,0,.99,1.71,.27,.27,.014);for(let S=0;S<13;S++){let A=2*Lu*S/13;u.box(S%3?10392969:Nn,.157*Ta(A),.99+.157*ql(A),1.725,.19,.018,.055,.61,0,A+.165)}w(u,8749176,.094,1.705,.077),w(f,Sa,.068,1.776,.011),w(u,Yr,.041,1.78,.03,8);for(let S of[-1,1]){let A=S*.389;for(let I=0;I<4;I++){let C=Lu*(I+.5)/4;u.bar(Yr,.013,[S*.269*ql(C),.99+.269*Ta(C),1.707],[S*.269*ql(C),.99+.269*Ta(C),1.734],6)}for(let I=0;I<2;I++){let C=A+S*.038*I;Cn(f,1315348,.013,[[C,.698,1.731],[S*.501,.812,1.668],[S*.509,1.036,1.535],[S*.291,1.091+.025*I,1.511]],10)}for(let I=0;I<5;I++)u.box(9997182,.077*S,.427+I*.037,1.748,.138,.012,.088);u.box(5854548,A,.731,1.595,.226,.245,.22);for(let I=0;I<6;I++)u.box(Nn,A,.624+I*.041,1.606,.262,.013,.236);f.bar(li,.104,[A,1.034,1.564],[A,1.211,1.564],16);for(let I=0;I<16;I++){let C=I*Lu/8,R=A+.102*ql(C),F=1.564+.102*Ta(C);u.bar(7893092,.008,[R,1.039,F],[R,1.215,F],5)}for(let I of[1.038,1.215])u.bar(Yr,.115,[A,I,1.564],[A,I+.021,1.564],18);for(let I=0;I<2;I++){let C=S*(.427-.114*I);Cn(u,I?10583896:9926753,.04,[[C,.661,1.523],[C,.48,1.715],[C*.39,.453+.083*I,1.85],[C*.37,.645+.081*I,1.861],[A,.79,1.702],[A,.917,1.65]],22)}u.bar(7563614,.098,[A,.938,1.532],[S*.377,.937,1.877],20),wa(u,Yr,S*.377,.937,1.877,.092,.092,.012),f.bar(li,.084,[S*.377,.937,1.86],[S*.377,.937,1.881],20),Cn(u,Nn,.034,[[S*.565,.795,1.345],[S*.531,.684,1.7],[S*.391,.463,1.941],[S*.27,.441,1.958],[0,.441,1.954]],13),u.bar(Nn,.035,[S*.48,.503,1.341],[S*.34,.442,1.944]),Cn(u,Yr,.028,[[S*.475,.588,1.822],[S*.362,.767,1.913],[S*.281,.79,1.925],[0,.79,1.932]],12),u.bar(lr,.023,[S*.32,.791,1.925],[S*.359,.44,1.944]);for(let I=0;I<3;I++)u.bar(Nn,.013,[S*.44,.505+I*.11,1.681],[S*.44,.515+I*.11,1.71],6)}for(let[S,A]of[[c,i===0?s:r],[u,t],[f,n],[m,r],[h,a],[g,o]]){let I=S.finish(A);I.castShadow=S!==g&&S!==m,l.add(I)}return l}function ym(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new Rt,u=e(),f=e(),m=e(),h=e(),g=e(),v=[12290396,3487805,15066335,12529691,15789798][i],p=[15255444,7567745,14276816,15556155,13750474][i],d=4472891,_=9733752,M=1053207,x=461068,y=1976886,b=i===1||i===3?1.37:1.327,{cos:E,sin:T,PI:w,abs:S}=Math,A=(K,H,B)=>K+(H-K)*B,I=(K,H,B)=>K.map((oe,de)=>A(oe,H[de],B));function C(K,H,B,oe,de=7){for(let Me=1;Me<oe.length;Me++)K.bar(H,B,oe[Me-1],oe[Me],de)}function R(K,H,B,oe=!1){let de=B[0].length,Me=[];for(let pe=1;pe<B.length;pe++)for(let P=1;P<de;P++){let ce=pe*de+P,_e=ce-de;Me.push(_e-1,ce-1,ce,_e-1,ce,_e)}let Pe=new mt;Pe.setAttribute("position",new ct(B.flat(2),3)),Pe.setIndex(oe?Me.reverse():Me),Pe.computeVertexNormals(),K.put(Pe,H,0,0,0)}function F(K,H,...B){let oe=new mt,de=[];for(let Me=2;Me<B.length;Me++)de.push(...B[0],...B[Me-1],...B[Me]);oe.setAttribute("position",new ct(de,3)),oe.computeVertexNormals(),K.put(oe,H,0,0,0)}function U(K,H,B,oe,de=!1){let Me=B[0].map((pe,P)=>new _i(B.map(ce=>new W(...ce[P])),!1,"catmullrom",.37)),Pe=Array.from({length:oe+1},(pe,P)=>Me.map(ce=>ce.getPoint(P/oe).toArray()));return R(K,H,Pe,de),Pe}function V(K,H,B,oe,de,Me=14){K.bar(H,de,B,oe,Me)}function O(K,H,B,oe,de,Me,Pe=8){V(K,H,[B,oe,de],[B,oe,de+Math.sign(de)*.009],Me,Pe)}m.box(M,0,.696,.048,1.31,.418,3.38),m.box(2500394,0,.47,.015,1.19,.079,3.16),m.box(x,0,.975,.08,1.45,.31,1.88);let Q=K=>1.984-.119*K*K,k=K=>K<.22?.931:K<.43?.931-(K-.22)*.46:.835+(K-.43)*.24,G=K=>1.218+.047*Math.exp(-110*(K-.71)**2)-.126*Math.max(0,K-.8)*3.8,q=e();for(let K=-15;K<=15;K++){let H=K*.059;for(let B=0;B<7;B++){let oe=.825+.051*B,de=H+.0295*(B%2);if(S(de)>.949||oe<k(S(de))+.023||oe>G(S(de))-.018)continue;let Me=Array.from({length:7},(Pe,pe)=>{let P=(pe+.5)*w/3,ce=de+.033*E(P);return[ce,oe+.032*T(P),Q(ce)-.008]});C(q,5460307,.0029,Me.slice(0,4),4)}}let Z=.133;for(let K of[-1,1]){let Pe=function(j,se,ye,$e,qe,ze){return U(j,se,Me.slice(ye,$e+1).map(Qe=>Qe.slice(qe,ze+1)),($e-ye)*5,K<0)},H=(j,se,ye)=>[K*j,se,ye],B=(j,se,...ye)=>F(j,se,...ye.map(([$e,qe,ze])=>H($e,qe,ze))),oe=(j,se,ye,$e)=>U(j,se,ye.map(qe=>qe.map(ze=>H(...ze))),$e,K<0),de=(j,se,ye,...$e)=>C(j,se,ye,$e.map(qe=>H(...qe))),Me=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([j,se,ye,$e,qe,ze],Qe)=>{let te=Qe===0?.18:Qe===14?-.06:0,Ge=H(0,se,j),Xe=H(ye,$e,j+te*.48),tt=H(qe,ze,j+te),ke=I(Ge,Xe,.61);ke[1]+=.008;let Ue=I(Xe,tt,.43);return Ue[1]+=Qe>4&&Qe<12?.038:.008,[Ge,ke,Xe,Ue,tt]});Pe(u,v,0,4,0,2),Pe(u,v,0,4,2,4);let pe=Pe(g,y,4,7,0,4);Pe(u,v,7,10,0,2);let P=Pe(g,y,7,10,2,4);Pe(u,v,10,14,0,4),C(f,d,.011,[...pe,...P.slice(1)].map(j=>j.at(-1))),C(f,M,.018,Me[7].slice(2)),C(f,M,.025,Me.slice(7,11).map(j=>j[2])),C(f,p,.009,Me.slice(7,11).map(j=>j[2].map((se,ye)=>ye===1?se+.019:se)));for(let j=0;j<3;j++){let se=1.087+j*.026,ye=-1.47+j*.111;de(m,M,.014,[.111,se,ye],[.288,se+.005,ye])}B(g,x,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let j=0;j<8;j++){let se=.823+j*.101,ye=1.506-(se-.823)*.259;de(f,d,.014,[.126,ye,se],[.343+j*.019,ye-.01,se+.02])}let ce=oe(u,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-b],[.914,1.299,-b],[1.116,1.244,-b]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,b],[.957,1.354,b],[1.128,1.255,b]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);R(u,v,ce.map(([j])=>{let se=j[2],ye=Me.findIndex(Qe=>Qe[4][2]>=se),$e=ye<0?Me.length-1:Math.max(1,ye),qe=Me[$e-1][4],ze=Me[$e][4];return[I(qe,ze,(se-qe[2])/(ze[2]-qe[2])),j]}),K>0);let _e=ce.map(j=>j[2]);C(f,p,.009,_e),R(u,2499361,_e.map(([j,se,ye])=>[[j,se,ye],[j-K*.032,se-.028,ye],[j-K*.106,se-.036,ye]]),K<0);for(let j of[-1,1]){m.box(M,K*.53,.748,j*b,.16,.363,.771),de(f,d,.021,[.584,.87,j*b-.33],[.59,1.065,j*b],[.582,.87,j*b+.33]),de(f,9010019,.021,[.597,.999,j*b],[.595,1.196,j*b]);for(let se=0;se<3;se++)de(f,i===2?_:14127647,.013,[.527,1.036+se*.043,j*b],[.604,1.042+se*.043,j*b+.059],[.665,1.05+se*.043,j*b])}let Te=[.953,1.078,-.643],ge=[.964,1.144,.02],Fe=[.996,1.191,.677],Le=[.885,.626,-.713],Ee=[.929,.689,.526],st=[.891,.572,.726],Oe=[.938,1.068,.24],z=[.922,.728,-.21];B(u,v,Te,ge,Oe,z,Le),B(u,v,ge,Fe,Oe),B(u,v,Fe,st,Ee),B(u,2434086,Le,z,Ee,st),B(u,v,Te,Le,[.698,.615,-.729],[.679,1.101,-.714]),B(u,v,Fe,[.664,1.157,.745],[.644,.596,.698],st);let L=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],ee=[Oe,Fe,Ee,z];for(let j=0;j<4;j++)B(u,j===3?3749945:2368553,ee[j],ee[(j+1)%4],L[(j+1)%4],L[j]);B(g,x,...L);for(let j=0;j<4;j++)de(f,d,.009,[.777,.819+j*.048,.23+j*.023],[.775,.819+j*.048,.495+j*.021]);B(u,M,Le,st,[.923,.45,.68],[.921,.458,-.692]),B(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),de(f,d,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(_,K*.876,.494,0,.114,.091,1.346);for(let j=0;j<8;j++)f.bar(d,.014,H(.932,.498,-.611+j*.17),H(.946,.498,-.611+j*.17),6);de(f,d,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let X=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let j=0;j<2;j++){let se=j?i+1:0;for(let ye of["012345","12","01643","01623","5612","05623"][se]){let[$e,qe,ze,Qe]=X[ye],te=(Ge,Xe)=>[.941+Xe*.026,.833+.179*Xe,-.425-K*((j-.5)*.121+(Ge-.5)*.078+.026*Xe)];de(m,i===1?16770232:x,.018,te($e,qe),te(ze,Qe))}}let re=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let j=0;j<3;j++){let se=re[j],ye=re[j+1];B(u,j===0?v:2368293,se,ye,[ye[0],.668,ye[2]+.063],[se[0],.668,se[2]+.063]),de(f,p,.008,se,ye)}let $=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];B(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),de(m,M,.024,...$);for(let j=0;j<3;j++){let se=I($[0],$[1],j/3+.025),ye=I($[0],$[1],(j+1)/3-.006);de(h,16774623,.013,[se[0],se[1],se[2]-.032],[ye[0],ye[1],ye[2]-.032])}de(h,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),B(u,M,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),B(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),de(f,_,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let j=0;j<4;j++)de(f,d,.012,[j*.081,.553,-1.953],[j*.081,.692,-2.046]);B(u,_,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),B(u,M,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let ve=[];for(let j=0;j<=24;j++){let se=j*.04,ye=Q(se);ve.push([H(se,G(se),ye-.021),H(se,k(se),ye-.021)])}R(g,x,ve,K<0),C(f,d,.022,ve.map(j=>j[1])),C(f,p,.009,ve.map(j=>j[0]));let be=Array.from({length:17},(j,se)=>H(.052*se,1.154+.003*T(se*.18),Q(.052*se)+.016));C(m,4196359,.029,be),C(h,16718603,.014,be.map(([j,se,ye])=>[j,se,ye+.022])),C(h,16738387,.005,be.map(([j,se,ye])=>[j,se,ye+.033]));let Ae=H(.851,1.063,1.942);V(f,M,H(.851,1.063,1.84),Ae,.105,28),h.put(new Kt(.073,.009,7,32),16717830,Ae[0],Ae[1],Ae[2]+.006),f.put(new Kt(.095,.009,7,32),d,...Ae),O(m,x,Ae[0],Ae[1],Ae[2],.063,28),B(u,M,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),B(u,d,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),B(u,M,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),V(f,d,H(Z,.805,1.813),H(Z,.805,2.088),.104,28),V(m,x,H(Z,.805,2.088),H(Z,.805,2.102),.091,28),f.put(new Kt(.097,.008,7,32),_,K*Z,.805,2.1),B(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),de(f,_,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),B(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let j of[.286,.476,.612]){let se=1.981-j*.081;B(u,d,[j,.682,se],[j,.417,se-.12],[j,.408,1.486],[j,.612,1.65]),de(f,_,.011,[j,.674,se],[j,.412,se-.127])}for(let j=0;j<3;j++)O(f,M,K*(.079+j*.207),.687,1.999-.013*j,.012);B(u,_,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),O(f,d,K*.205,.594,1.98,.019)}let ne=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let K of[-1,1])U(u,v,ne.map(([H,B,oe,de])=>[[0,de,H],[K*(oe-.028),de-.005,H],[K*oe,de-.024,H],[K*(oe+.022),B,H]]),12,K<0),F(g,x,[0,1.581,0],[0,1.655,0],[K*.14,1.65,0],[K*.17,1.629,0],[K*.188,1.581,0]);for(let K=-4;K<=4;K++)f.box(d,K*.029,1.61,-.003,.006,.037,.018);for(let[K,H]of[[u,i===2?s:r],[f,t],[m,o],[q,n],[g,l],[h,a]]){let B=K.finish(H);B.castShadow=H!==a&&K!==q,c.add(B)}return c}var{sin:lo,cos:Fu,PI:_m,min:cT,max:Mr}=Math,Nu=W,Ab=new Nu(0,1,0);function Eb(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(Ab,n.normalize())}var bm=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function Mm(i,e,t){let n=new Nu,r=new Nu,s=new Nu,o=0,a=0,l=0,c=0,u=0,f=0,m,h=0,g=0,v=0;return(p,d)=>{if(!d&&m!==void 0)return;let _=bm[p.suspension]||bm[0],M=m===void 0||p.s<m-4||p.s>m+22;M&&(o=a=l=c=u=f=v=0,h=p.v,g=p.vy);let x=Be(d,0,.075),y=lo(p.yaw),b=Fu(p.yaw),E=lo(p.pitch),T=Fu(p.pitch),w=lo(p.roll),S=Fu(p.roll),A=Be((p.v-h)/Math.max(.001,x),-29,23),I=Be((p.vy-g)/Mr(.001,x),-10,24);h=p.v,g=p.vy,m=p.s;let C=S*b-w*E*y,R=-w*E*b-S*y,F=w*T,U=-w*b-S*E*y,V=-S*E*b+w*y,O=S*T,Q=0,k=0,G=0;for(let pe of e){let P=pe.d*.931,ce=pe.z;pe.baseX=p.x-ce*T*y,pe.baseS=p.s-ce*T*b;let _e=pe.baseX+P*C+t*U,Te=pe.baseS+P*R+t*V,ge=(Re(_e+.22,Te)-Re(_e-.22,Te))/.44,Fe=(Re(_e,Te+.22)-Re(_e,Te-.22))/.44;pe.radiusY=t/Math.sqrt(1+ge*ge+Fe*Fe),pe.baseX+=ge*pe.radiusY,pe.baseS+=Fe*pe.radiusY;let Le=Re(_e+ge*pe.radiusY,Te+Fe*pe.radiusY);pe.axisY=Mr(.55,O-ge*U-Fe*V),pe.axisX=F-ge*C-Fe*R,pe.ground=(Le-p.y+pe.radiusY+ce*E-P*F-t*O)/pe.axisY,pe.bump=ce<0?_.front:_.rear,pe.contact??={x:0,s:0,y:0,gap:0,load:0};let Ee=Be(p.v/14,0,1)*(.019*lo(Te*.438+_e*.63)+.012*lo(Te*.882-_e*1.27)),st=pe.ground+Ee;ce<0?Q+=st*.5:k+=st*.5,G+=st*pe.d*.25}let q=Be(1-p.air*9,0,1),ne=Be((Q-k)*.32,-.155,.155)*q+A*.00164*q,K=Be(G*.8+p.steer*Be(p.v*.003,0,.103),-.16,.16)*q,H=Be((Q+k)*.47-I*.00275,-.071,.105)*q;!M&&p.land>v+.06&&(a-=p.land*(5.25+7*_.ride),c+=Be(Q-k,-.3,.3)*p.land*3),v=p.land;let B=Math.max(1,Math.ceil(x*180)),oe=x/B;for(let pe=0;pe<B;pe++)a+=((H-o)*_.rate-a*_.damping)*oe,o+=a*oe,c+=((ne-l)*205-c*(14+_.damping*.42))*oe,l+=c*oe,f+=((K-u)*146-f*(10+_.damping*.39))*oe,u+=f*oe;let de=-.3,Me=-.3;for(let pe of e){pe.bias=pe.d*.93*lo(u)*Fu(l)-pe.z*lo(l);let P=pe.ground-pe.bias-pe.bump;pe.z<0?de=Mr(de,P):Me=Mr(Me,P)}let Pe=Mr(de,Me);if(o<Pe&&(o=Math.min(.33,Pe),a<0)){let pe=Be((Me-de)/.14,-1,1);c+=a*pe*.56/Math.abs(e[0].z),a*=.62*Math.abs(pe)-.13}i.position.y=o+_.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let pe of e){let{w:P,d:ce,z:_e,lower:Te,upper:ge,spring:Fe,sleeve:Le,blade:Ee}=pe,st=o+pe.bias,Oe=Be(pe.ground-st,-_.drop,pe.bump)-_.ride,z=Math.sqrt(Mr(.18,.682**2+.068**2-(Oe-.068)**2)),L=ce*(z-.682)*pe.axisX/pe.axisY,ee=Be(pe.ground-st-L,-_.drop,pe.bump);M&&(pe.stroke=ee,pe.rate=0,pe.spin=0);let X=pe.stroke;for(let qe=0;qe<B;qe++)if(pe.rate+=((-_.drop-pe.stroke)*404-pe.rate*_.shock)*oe,pe.stroke+=oe*pe.rate,pe.stroke<=ee){pe.stroke=ee,pe.rate=Be((ee-X)/Mr(.001,x),-3,0);break}let re=pe.stroke-_.ride,$=ce*(.931+Math.sqrt(Mr(.18,.682**2+.068**2-(re-.068)**2))-.682),ve=t+st+pe.stroke,be=pe.contact;be.x=pe.baseX+$*C+ve*U,be.s=pe.baseS+$*R+ve*V,be.y=Re(be.x,be.s),be.gap=Mr(0,p.y+$*F+ve*O-_e*E-pe.radiusY-be.y);let Ae=(pe.stroke-X)/Mr(.001,x),j=1+pe.stroke*2.6+Ae*.124;be.load=Be(j,.03,2.15)*Be(1-be.gap/.018,0,1),pe.spin=(pe.spin-ce*p.v*x/t)%(2*_m),P.position.set($,ve,_e),P.rotation.set(pe.spin,(ce<0?_m:0)+(_e<0?-p.steer*.37:0),ce*re*.196,"ZYX");let se=(qe,ze,Qe,te,Ge,Xe,tt,ke=!1)=>{n.set(ce*ze,Qe,te).applyMatrix4(i.matrix),r.set($-ce*Ge,ve+Xe,_e+tt),Eb(qe,n,r,s,ke)};se(Te,.159,.462,_e,.09,-.054,0),se(ge,.291,.646,_e,.128,.083,0),Ee&&se(Ee,.555,.497,.417,.119,-.066,.048);let ye=_e<0?-1:1,$e=_e<0?1.043:1.167;se(Fe,.596,$e,_e+ye*.136,.194,-.036,ye*.114),se(Le,.596,$e,_e+ye*.136,.194,-.036,ye*.114,!0)}}}function Ea(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new mt,c=0;for(let u=0;u<i.length;++u){let f=i[u],m=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0,f=[];for(let m=0;m<i.length;++m){let h=i[m].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=i[m].attributes.position.count}l.setIndex(f)}for(let u in s){let f=wm(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<f;++m){let h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][m]);let g=wm(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function wm(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new vt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let m=0,h=u.count;m<h;m++)for(let g=0;g<t;g++){let v=u.getComponent(m,g);a.setComponent(m+f,g,v)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Tt=2106155,ln=1053979,Zl=10266030,ys=16774607,_s=W,Jl=new _t({vertexColors:!0,roughness:.58,metalness:.13}),Bu=new Bt({vertexColors:!0});function on(){let i=[];function e(s,o,a,l,c,u=0,f=0,m=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(m),s.translate(a,l,c);let h=new rt(o),g=new Float32Array(s.attributes.position.count*3);for(let v=0;v<g.length;v+=3)h.toArray(g,v);s.setAttribute("color",new vt(g,3)),i.push(s)}function t(s,o,a,l,c,u,f,...m){e(new _n(c,u,f),s,o,a,l,...m)}function n(s,o,a,l,c=7,u=o){let f=new _s(...l).sub(new _s(...a));e(new Oi(u,o,f.length(),c),s,...a.map((m,h)=>(m+l[h])/2),new pn().setFromUnitVectors(new _s(0,1,0),f.normalize()))}function r(s=Jl){let o=new ot(Ea(i),s);return o.castShadow=s===Jl,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Vd=new Map,Gd=new Map,Am=["07","21","46","13","88"],wr=new _t({vertexColors:!0,metalness:.72,roughness:.243}),Em=new _t({vertexColors:!0,side:wt,roughness:.208,metalness:.28}),Yd=new _t({vertexColors:!0,roughness:.94});var Pn=2369322,dt=4933961,Ra=1184535,cn=12105391,{PI:Ut,sin:fn,cos:Bn}=Math,Ca={value:null};function Cb(i){if(Ca.value&&(!i||Ca.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Ou(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=dr,n.colorSpace=rr,Ca.value?.dispose(),Ca.value=n}function Ia(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}wr.onBeforeCompile=i=>Ia(i,".95");function Kl(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=Ca,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===Em||i===wr||i===Jl)&&Ia(n,(i===Jl?".39":i===wr?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var Zd=Kl(Jl,.76),Cm=Kl(wr,.58),Rm=Kl(Em,.69),Rb=Kl(wr,.93),$l=Kl(new _t({vertexColors:!0,side:wt,metalness:.83,roughness:.187}),.24),Ib=$l.onBeforeCompile;$l.onBeforeCompile=i=>{Ib(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var qd=new _t({vertexColors:!0,metalness:.21,roughness:.24});qd.onBeforeCompile=i=>{Ia(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function co(i,e,t){let n=e.finish(t);return n.castShadow=t!==Bu,i.add(n),n}function Lt(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new mt;r.setAttribute("position",new ct(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Ou(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Fn(n);return r.colorSpace=$t,r.anisotropy=4,r}function Sm(i,e,t,n,r,s,o,a=0,l=0){let c=new ot(new Dt(s,o),new _t({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Ia(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function Pb(i,e){let t="#"+e.toString(16).padStart(6,"0");return Ou(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,m,h,g,v,p=v)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,m),n.lineTo(f+h,m-g),n.lineTo(f+h+p,m-g),n.lineTo(f+v,m),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(Am[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Us[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*Ut),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*Ut),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,m=a()*s;n.beginPath(),n.moveTo(f,m),n.lineTo(f+a()**4*133,m-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var Hd,Im=Yd.clone();Im.onBeforeCompile=i=>{Hd||(Hd=Ou(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(Ut)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(Ut/36)})),i.uniforms.tireArtwork={value:Hd},i.uniforms.raidWearMap=Ca,i.vertexShader=`varying vec3 vTire;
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
 `)};function Db(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(v,p)=>i.put(new bi(p.map(([d,_])=>new Ke(_,d)),o),v,0,0,0,0,0,-Ut/2),f=(v,p,d,_,M=0,x=0,y=8)=>{let b=x*Bn(M),E=x*fn(M);i.bar(v,p,[d,b,E],[_,b,E],y)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let m=e?5:t?12:8,h=e?12302512:t?11118498:1579292,g=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<m;v++){let p=v*Ut*2/m,d=Bn(p),_=fn(p),M=(x,y,b)=>[y,x*d-b*_,x*_+b*d];for(let x=1;x<g.length;x++){let[y,b,E]=g[x-1],[T,w,S]=g[x];if(Lt(i,h,M(y,b,-E),M(T,w,-S),M(T,w,S),M(y,b,E)),!!n)for(let A of[-1,1]){let I=[M(y,b,E*A),M(T,w,S*A),M(T,w-.008,(S+.006)*A),M(y,b-.008,(E+.006)*A)],C=[I[3],I[2],M(T,w-.039,S*A),M(y,b-.039,E*A)];Lt(i,e?a:t?13420997:l,...A>0?I:I.reverse()),Lt(i,l,...A>0?C:C.reverse())}}n&&e&&Lt(i,l,M(.094,.114,-.005),M(.18,.146,-.004),M(.219,.147,0),M(.18,.146,.004),M(.094,.114,.005))}if(f(h,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let v=e?5:6;for(let p=0;p<v;p++){let d=(p+.5)*2*Ut/v;f(c,.012,.108,.128,d,.053,8),f(a,.008,.128,.139,d,.053,6)}for(let p=0;p<24;p++){let d=p*Ut/12;f(c,.005,.061,.062,d,s*.785,6)}}if(!e)for(let v=0;v<(n?24:12);v++){let p=v*2*Ut/(n?24:12);f(l,.008,.151,.156,p,.19,6),n&&f(a,.0055,.156,.161,p,.19,6)}}function Jd(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Vd.has(o))return Vd.get(o).clone();let a=new Rt,l=on(),c=on(),u=on(),f=r?.244:.196,m=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new bi(m.map(y=>new Ke(...y)),e?48:24),2697001,0,0,0,0,0,-Ut/2);let h=(y,b,E)=>{let T=[],w=y.length;for(let C of[0,1])for(let[R,F]of y){let U=C?.87:1.04;R=b+(R-b)*U,F=E+(F-E)*U;let V=.448-.86*Math.max(0,Math.abs(R)-.027)**2-5*Math.max(0,R-.109)**2-.041*(1-C);T.push(R,V*Bn(F/.44),V*fn(F/.44))}let S=new mt,A=[];for(let C=0;C<w;C++){let R=(C+1)%w;A.push(C,R,w+R,C,w+R,w+C),C>1&&A.push(w,w+C-1,w+C)}S.setAttribute("position",new ct(T,3)),S.setIndex(A);let I=S.toNonIndexed();return I.computeVertexNormals(),I},g=h(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=h(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),p=h([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),d=r?e?32:23:t===1?e?28:20:e?30:21;for(let y=0;y<d;y++){let b=y*2*Ut/d;for(let E of[-1,1]){let T=b+(E===1?0:Ut/d),w=(S,A,I)=>{let C=new pn().setFromEuler(new Un(I,E<0?Ut:0,0));u.put(S.clone(),A,0,0,0,C)};w(g,y%4===1?5260859:4340791,T),w(v,4209462,T+.058*E),e&&!(y%2)&&w(p,3617325,T-.035*E),(e||!(y%3))&&u.box(3552047,.153*E,.362*Bn(T),.362*fn(T),.018,t===1?.092:.068,t===1?.046:.032,T)}}if(t)Db(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new Kt(.161,.009,6,36),1578777,.122,0,0,0,Ut/2),c.put(new Kt(.183,.013,6,36),3486258,.138,0,0,0,Ut/2),c.put(new Kt(.202,.006,6,44),cn,.152,0,0,0,Ut/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(Ra,.094,[.096,0,0],[.125,0,0],16),c.bar(cn,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let b=y*Ut/5;if(c.box(4472376,.124,.13*Bn(b),.13*fn(b),.043,.134,.033,b),!!e){c.box(10062969,.147,.12*Bn(b),.12*fn(b),.007,.111,.009,b),c.bar(Ra,.01,[.097,.121*Bn(b+.29),.121*fn(b+.29)],[.102,.121*Bn(b+.29),.121*fn(b+.29)],7);for(let E of[0,.5]){let T=b+E*Ut/5;c.bar(14931911,.007,[.151,.196*Bn(T),.196*fn(T)],[.164,.196*Bn(T),.196*fn(T)],5)}}}if(c.put(new Kt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,Ut/2),e){l.put(new Kt(.26,.006,4,36),6641740,.149,0,0,0,Ut/2),l.put(new Kt(.32,.005,4,36),5984840,.155,0,0,0,Ut/2);for(let y=0;y<6;y++){let b=y*Ut/3;c.bar(14538185,.011,[.126,.071*Bn(b),.071*fn(b)],[.151,.071*Bn(b),.071*fn(b)],6)}}}let _=co(a,l,Im),M=u.finish(Yd),x=_.geometry;return _.geometry=Ea([x,M.geometry]),x.dispose(),M.geometry.dispose(),co(a,c,wr),Vd.set(o,a),a.clone()}function Tm(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[g,v,p,d,_,M]of u){let x=(S,A)=>[S*r,A,g],y=l?(g-.574)/1.153:-g-.753,b=(S,A)=>x(d+(v-d)*S,_+(p-_)*S+A),E=.27+.32*y,T=.11-.083*y,w=[x(d,_),b(E-T,.023),b(E,.028),b(E+.036,.033),b(.721,.033),x(v-.044,p+.008),x(v-.016,p-.006),x(v+.002,p-.033),x(v+.006,M+.036),x(v+.003,M),x(v-.036,M-.012),x(d-.015,M-.014)];if(f){let S=[s,Tt,o===2?dt:16378313,s,s,s,s,Pn,ln,Tt,ln,Tt];for(let A=0;A<w.length;A++){let I=(A+1)%w.length;Lt(i,S[A],f[A],w[A],w[I],f[I])}e.bar(dt,.011,f[9],w[9],6),e.bar(o===2?cn:16444624,.005,f[7],w[7],5),(l||y<.87)&&e.bar(dt,.007,f[4],w[4],6)}else Lt(i,Pn,...w);if(e.bar(cn,.01,x(v-.006,M+.032),x(v+.012,M+.032),6),y>.16&&y<.94){let[S,A,I]=w[4];e.bar(Ra,.016,[S,A-.004,I],[S,A+.003,I],9),e.bar(cn,.009,[S,A+.002,I],[S,A+.009,I],6)}f=w}if(Lt(i,s,...f),!l){Lt(i,ln,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let m=1.754;Lt(i,Tt,[r*.462,1.209,m],[r*.77,1.253,m],[r*.961,1.231,m],[r*.922,1.092,m],[r*.682,1.029,m],[r*.46,1.107,m]),t.box(ln,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let h=(g,v,p,d,_=.014,M=16720138)=>n.bar(M,_,[g*r,v,m+.01],[p*r,d,m+.01],7);if(h(.542,1.169,.898,1.202,.019),h(.898,1.202,.881,1.129,.018),a)h(.881,1.128,.716,1.077);else for(let g=0;g<4;g++)h(.65+.054*g,1.106+.005*g,.69+.054*g,1.11+.005*g,.011);for(let g=0;g<9;g++)n.box(16756096,r*(.566+.038*g),1.171+.00355*g,m+.03,.028,.009,.006,0,0,r*.096);h(.929,1.203,.912,1.149,.009,16747560),e.bar(dt,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(dt,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function Pm(i){if(Gd.has(i))return Gd.get(i).clone();let e=new Rt,t=on(),n=on(),r=on(),s=on(),o=i===2?15857147:Us[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,m=a?.774:.752,h=Pb(i,o);t.box(ln,0,.56,-.127,1.13,.25,2.64),t.box(dt,0,.424,-.12,.94,.04,2.74),t.box(Pn,0,.823,.14,1.39,.446,1.53),t.box(Tt,0,.965,-.713,1.32,.22,.39),t.box(Ra,0,.837,.985,.891,.498,.83),t.bar(dt,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(dt,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(dt,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(dt,0,.579,1.447,.53,.367,.43),t.box(Ra,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let x of[-1,1]){let y=x*m,b=x*c;Tm(r,n,t,s,x,o,i,a,!1),i!==2&&Tm(r,n,t,s,x,o,i,a,!0),Lt(r,9998985,[0,.391,-1.327],[x*.46,.409,-1.344],[x*.367,.619,-1.879],[0,.618,-1.901]),n.bar(cn,.014,[x*.371,.618,-1.882],[0,.618,-1.908],8);for(let C=0;C<3;C++){let R=x*(.056+.112*C);n.bar(dt,.014,[R,.597,-1.85],[R,.59,-1.871],6),n.bar(Zl,.01,[R,.59,-1.87],[R,.582,-1.879],6),t.bar(ln,.02,[R,.568,-1.785],[R,.506,-1.642],7)}for(let C=0;C<7;C++)n.box(7829881,x*(.021+C*.045),.798,-1.794,.008,.226,.008);Lt(r,dt,[0,.384,1.351],[x*.384,.414,1.26],[x*.273,.521,1.796],[0,.508,1.808]),Lt(r,Pn,[0,.508,1.808],[x*.273,.521,1.796],[x*.406,.641,1.776],[0,.692,1.796]),Lt(r,8682608,[0,.478,1.811],[x*.243,.497,1.81],[x*.34,.588,1.828],[0,.591,1.836]);for(let C=0;C<3;C++){let R=x*(.047+C*.081);n.bar(ln,.024,[R,.541,1.811],[R,.548,1.832],8),n.bar(14538690,.012,[R,.541,1.832],[R,.545,1.838],6)}n.bar(dt,.033,[x*.396,.61,1.843],[x*.58,.785,1.716],10),n.bar(dt,.033,[x*.578,.782,1.72],[x*.578,.877,1.407],10),t.box(Ra,x*.217,.601,1.85,.089,.097,.072),n.bar(cn,.019,[x*.157,.604,1.895],[x*.281,.604,1.895],8),t.put(new Kt(.054,.013,6,16),i===2?15832074:14233612,x*.219,.551,1.892,.111);for(let C=0;C<3;C++)t.box(ln,.111*x,.677+.021*C,1.809,.195,.012,.023);n.bar(dt,.034,[.799*x,.502,-.714],[.799*x,.502,.718],8);for(let C of[-.737,.737])n.bar(dt,.031,[.802*x,.503,C],[.613*x,.527,C*1.103],8);t.bar(Tt,.045,[y*.77,.52,-.882],[y,.53,.869]),t.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),t.bar(Tt,.035,[y,1.09,-.957],[b,l,u]),t.bar(Tt,.033,[b,l,u],[b,l,f]),t.bar(Tt,.035,[b,l,f],[y,.78,.76]),t.bar(Tt,.032,[b,l,f],[y*.84,1.11,1.415]),t.bar(Tt,.026,[b,l,f],[-b,1.017,.582]),t.bar(Tt,.021,[y,1.017,-.76],[y,1.15,.602]),t.bar(Tt,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),Lt(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),Lt(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),Lt(r,Tt,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),Lt(r,Pn,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),Sm(e,h,y+x*.004,.876,-.029,1.129,.469,x*Ut/2);for(let C=0;C<4;C++)n.bar(Zl,.012,[y,.623,C*.335-.58],[y+x*.018,.623,C*.335-.58],6);let E=(C,R)=>{let F=c+(m-c)*R,U=u+(f-u)*C;return[F*x,l-.006-(l-1.071-C*.123)*R,U+(C*.732+(1-C)*-.915-U)*R]};for(let C=1;C<8;C++)t.bar(2500136,.01,E(C/8,0),E(C/8,1),5);for(let C=1;C<5;C++)t.bar(2434087,.011,E(0,C/5),E(1,C/5),5);t.bar(Tt,.025,[y,1.204,.713],[y*.896,l-.018,f]),t.bar(Tt,.032,[y,1.07,-.92],[y,1.084,-.756]),t.bar(Tt,.023,[y*.862,.869,1.152],[y,1.193,.591]),Lt(r,Pn,[y,.673,.561],[x*.795,1.22,.691],[x*.886,1.18,.928],[x*.807,.94,.861]);for(let C=0;C<4;C++)n.bar(dt,.015,[x*(.776+C*.006),.919+C*.065,.638],[x*(.812+C*.021),.983+C*.065,.841],5);let T=a?.882:1.002;Lt(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[0,T,-1.79]),Lt(r,o,[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[.594*x,T+.055,-1.709],[.595*x,1.17,-.911]),Lt(r,Tt,[0,1.124,-.903],[x*.235,1.143,-.9],[x*.163,T+.033,-1.71],[0,T+.022,-1.8]),Lt(r,Tt,[y*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[y*.91,T-.121,-1.741]),t.bar(Tt,.023,[0,1.103,-.909],[y,1.132,-.9]),Lt(r,Pn,[y*.845,1.152,-.898],[x,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),Lt(r,Pn,[y*.92,T+.036,-1.72],[x*.36,T,-1.795],[x*.31,.658,-1.789],[x*.685,.867,-1.747]);let w=(C,R)=>[C*x,T+R,-1.855+.095*C];Lt(r,ln,w(.368,-.046),w(.81,.069),w(.761,-.038),w(.484,-.154)),n.bar(dt,.015,w(.368,-.046),w(.81,.069),7),t.box(ln,.591*x,T-.043,-1.729,.39,.124,.113,0,.109*x,.27*x),n.bar(dt,.018,[.396*x,T-.139,-1.825],[.793*x,T-.037,-1.786],9);for(let C=0;C<3;C++){let R=.555+C*.084;t.bar(6314326,.03,[x*R,T-.073+C*.022,-1.764],[x*R,T-.073+C*.022,-1.803+.009*C],10),s.bar(16774874,.019,[x*R,T-.072+C*.022,-1.803+.009*C],[x*R,T-.072+C*.022,-1.812+.009*C],9)}let S=Math.atan((1.113-T)/.896),A=(C,R,F)=>[x*C,1.112-(1.113-T)*R+F,-.896-.894*R];t.bar(dt,.014,A(.572,.03,.042),A(.591,.936,.037),7);for(let C of[.13,.802])n.bar(cn,.028,A(.498,C,.027),A(.498,C,.037),12),t.bar(ln,.017,A(.498,C,.036),A(.498,C,.042),10);t.box(Tt,...A(.372,.456,.025),.184,.029,.319,-S);for(let C=0;C<5;C++)n.box(dt,...A(.372,.323+.066*C,.048),.16,.012,.041,-S-.358);if(s.bar(ys,.011,w(.41,-.05),w(.758,.04),7),s.bar(ys,.009,w(.759,.04),w(.724,-.027),7),s.bar(ys,.009,w(.424,-.056),w(.489,-.124),7),Lt(r,Tt,A(.537,.1,.057),A(.554,.83,.055),A(.272,.96,.045)),Lt(r,ys,A(.497,.742,.057),A(.527,.794,.058),A(.281,.96,.047)),t.bar(dt,.037,[x*.529,.636,-1.816],[x*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?ys:dt,.043,[x*.62,.59,-1.79],[x*.44,.93,-1.95],9),n.bar(i===2?ys:dt,.043,[x*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new Kt(.054,.014,6,13),15216141,x*.271,.59,-1.91,-.12)),i===1)for(let C=0;C<5;C++){let R=.425+.077*C;n.bar(dt,.014,[x*R,T-.186+.027*C,-1.846],[x*(R+.05),T+.012+.026*C,-1.838],5)}i===3&&(Lt(r,16775391,[x*.04,1.138,-.903],[x*.17,1.153,-.9],[x*.129,T+.049,-1.71],[x*.033,T+.034,-1.791]),n.bar(cn,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),t.bar(ln,.021,[0,1.148,-.913],[m*x,1.148,-.913]),n.bar(dt,.012,[x*.54,1.15,-.938],[x*.33,1.224,-.887]),t.bar(ln,.013,[x*.063,1.172,-.915],[x*.64,1.273,-.845],6),t.bar(Tt,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),t.box(ln,y*1.226,1.292,-.71,.161,.106,.09,0,-x*.214),n.box(Zl,y*1.226,1.292,-.661,.125,.08,.01,0,-x*.214),t.box(1448734,.361*x,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*x,1.32,.384,.272,.456,.025,-.15),t.box(Tt,.365*x,1.131,.047,.42,.423,.311),t.put(new En(.166,16,12),x>0?dt:Pn,.345*x,1.407,.031),t.put(new En(.168,16,3,0,Ut*2,.89,.184),o,.345*x,1.407,.031),n.put(new En(.169,16,3,0,Ut*2,1.87,.087),cn,.345*x,1.407,.031),t.box(Pn,.345*x,1.329,-.088,.179,.067,.114,.14),n.put(new En(.17,16,5,-.16,Ut+.32,1.12,.67),2699835,.345*x,1.407,.031,0,Ut,0);for(let C of[-1,1])t.bar(C===1?o:Pn,.048,[x*.347+C*.16,1.274,.017],[x*.347+C*.137,1.141,-.382]);let I=new _i([new _s(x*.321,.773,1.633),new _s(x*.539,.811,1.691),new _s(x*.62,1.16,1.412),new _s(x*.568,1.321,1.104)]);t.put(new ps(I,14,.017,5,!1),2632493,0,0,0);for(let C=0;C<3;C++){let R=I.getPoint(C*.27+.24),F=I.getTangent(C*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,R.clone().sub(F).toArray(),R.clone().add(F).toArray(),6)}t.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let C of[-.64,.59]){n.box(dt,y+x*.008,.813,C,.032,.171,.073);for(let R of[.762,.867])n.bar(cn,.011,[y,R,C],[y+.029*x,R,C],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*x,1.121,.568],14),t.bar(1645596,.043,[y+.016*x,1.121,.568],[y+.022*x,1.121,.568],12),n.box(8750212,y+.026*x,1.121,.568,.018,.013,.058);for(let C=0;C<6;C++){let R=C*.052;n.bar(C%2?11707281:7362629,.083,[x*(.336+R*.1),.87+R*.155,1.445+R],[x*(.338+R*.1),.873+R*.155,1.464+R],12)}for(let C=0;C<4;C++){let R=C*Ut/2+.785;n.bar(15720647,.007,[x*.375+.078*Bn(R),.931+.077*fn(R),1.856],[x*.377+.078*Bn(R),.934+.077*fn(R),1.883],5)}n.bar(dt,.061,[x*.414,.497,.417],[x*.62,.497,.417],10),n.bar(cn,.024,[x*.616,.497,.417],[x*.65,.497,.417],6);for(let C of[-1,1]){let R=C*(a?1.37:1.327),F=R+C*.136,U=C<0?1.043:1.167;t.bar(Tt,.053,[x*.424,.666,R],[x*.538,U,F],8),n.bar(dt,.036,[x*.53,U,F],[x*.675,U,F],9),n.bar(cn,.022,[x*.676,U,F],[x*.703,U,F],6);for(let V of[-1,1])n.bar(dt,.041,[x*.177,.462,R+.173*V],[x*.378,.685,R+.174*V],7)}n.bar(12956826,.046,[x*.563,.907,1.146],[x*.555,1.403,1.083],10);for(let C of[.965,1.35])t.box(Tt,.558*x,C,1.114,.122,.04,.13);t.bar(2697516,.03,[x*.53,.636,1.592],[x*.48,1.192,1.799]),t.bar(2697516,.03,[x*.421,1.162,1.807],[x*.413,1.36,1.04]),t.bar(Tt,.026,[x*.45,1.156,1.397],[x*.48,1.155,1.79]),n.bar(dt,.03,[x*.223,.587,1.708],[x*.46,1.18,1.831]),n.bar(10718064,.079,[x*.327,.855,1.358],[x*.377,.934,1.862],14),n.bar(Zl,.084,[x*.372,.929,1.826],[x*.377,.935,1.874],14),n.put(new Kt(.078,.01,7,22),13351330,.377*x,.936,1.877,-.143,.077*x),t.bar(197638,.07,[x*.376,.935,1.871],[x*.378,.937,1.88],22)}let g=on();Lt(g,7574687,[-m,1.135,-.928],[m,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let v=g.finish(new _t({vertexColors:!0,side:wt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=x=>{Ia(x,"3.8"),x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(v),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(ln,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new Kt(.156,.017,7,24),dt,-.356,1.184,-.39,-.395),t.bar(dt,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(Pn,0,1.203,-.715,1.323,.127,.163,-.247);for(let x of[-1,1])t.bar(11352092,.026,[x*.327,1.338,.349],[x*.327,1.105,.577]),t.box(o,x*.259,.668,-1.877,.103,.037,.062),t.box(Tt,x*.259,.661,-1.902,.047,.022,.031);t.box(ln,0,.796,-1.724,.756,.304,.126);for(let x=0;x<5;x++)n.box(dt,0,.695+.052*x,-1.795,.671,.016,.022);t.bar(Tt,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(Tt,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(Tt,.035,[-c,l,u],[c,l,u]),t.bar(Tt,.032,[-c,l,f],[c,l,f]),t.bar(Tt,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(Tt,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let x of[-1,1]){n.put(new Kt(.179,.012,5,22),8880765,x*.245,1.365,.812);for(let y=0;y<8;y++){let b=y*Ut/4;t.box(dt,x*.245+.105*Bn(b),1.365+.105*fn(b),.801,.131,.052,.023,0,0,b+.29)}n.bar(2960946,.05,[x*.245,1.365,.81],[x*.245,1.365,.837],9)}t.box(Pn,0,1.362,.659,1.012,.556,.192,.104);for(let x=-8;x<=8;x++)n.box(dt,x*.057,1.356,.77,.01,.478,.018,.104);for(let x=-4;x<=4;x++)t.box(ln,0,1.36+.051*x,.784+.005*x,.956,.018,.014);t.box(Tt,0,l-.115,.701,1.285,.102,.061);for(let x of[-1,1])t.bar(Tt,.026,[c*x,l,f],[.593*x,l-.106,.701]),n.bar(dt,.016,[c*x,l,f],[.591*x,l-.233,.692]);t.box(Pn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let x=-8;x<=8;x++)n.box(dt,.065*x,l-.043,.715,.049,.014,.026);if(i===2&&t.box(Tt,0,l-.209,.711,1.129,.128,.036),a)for(let x of[-1,1])s.box(16719893,.489*x,l-.11,.737,.214,.065,.021),s.box(16759393,.283*x,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let x=-9;x<=9;x++)s.box(16747888,x*.059,l-.121,.752,.042,.017,.009)}let p=Jd(o),d=a?.521:.239,_=a?1.51:1.659;p.rotation.set(d,0,Ut/2),p.position.set(0,1.363,_),e.add(p);for(let x of[-1,1]){let y=i===0?14907172:i===2?15247927:o,b=(w,S,A)=>[w*x,1.363+S*Bn(d)-A*fn(d),_+S*fn(d)+A*Bn(d)],E=[x*.188,1.197,_-.464];for(let w of[b(.185,.118,-.422),b(.185,.168,-.352),b(.185,.168,.351),b(.185,.089,.414),b(.185,-.106,.415),[.185*x,.956,1.806]]){let[S,A,I]=E,[C,R,F]=w;n.box(y,S,(A+R)*.5,(I+F)*.5,.053,.012,Math.hypot(R-A,F-I)+.005,Math.atan2(A-R,F-I)),t.box(2631204,S+x*.013,(A+R)*.5,(I+F)*.5,.006,.014,Math.hypot(R-A,F-I)+.005,Math.atan2(A-R,F-I)),E=w}let T=b(.183,.183,.221);n.box(dt,...T,.077,.028,.097,d);for(let w of[.179,.255])n.box(cn,...b(.183,.208,w),.087,.015,.019,d);n.box(14140075,...b(.183,.215,.217),.036,.015,.057,d),n.bar(dt,.026,[.277*x,1.151,_-.217],[.277*x,1.171,_+.221],8),n.bar(dt,.022,[.277*x,1.171,_+.221],[x*.144,.942,1.791],8)}let M=Ou(512,214,(x,y,b)=>{x.fillStyle="#191c1c",x.fillRect(0,0,y,b),x.fillStyle="#f7f1dc",x.font="italic 1000 195px sans-serif",x.textAlign="center",x.fillText("T"+Am[i],y/2,178,459);let E=x.createLinearGradient(0,37,0,b);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),x.fillStyle=E,x.fillRect(0,0,y,b),x.fillStyle="#dfab6c80";let T=191;for(let w=0;w<1985;w++)T=T*16807%2147483647,x.fillRect(T%y,b-(T%186)**2/187,1+w%4,2);for(let w of[17,y-17])for(let S of[17,b-17])x.fillStyle="#b8b1a7",x.beginPath(),x.arc(w,S,8,0,2*Ut),x.fill()});t.box(Tt,0,.853,1.787,.495,.223,.085),Sm(e,M,0,.857,1.834,.472,.197),t.box(ln,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let x of[-1,1]){let y=[x*(c+.016),l+.049,u-.074],b=[x*(c+.016),l+.049,f+.074],E=[x*(c+.045),l+.011,u-.068],T=[x*(c+.045),l+.011,f+.068];Lt(r,o,y,b,T,E),n.bar(dt,.01,E,T,7);for(let w=0;w<4;w++){let S=u+w*(f-u)/3;n.bar(cn,.01,[x*(c-.014),l+.049,S],[x*(c-.014),l+.055,S],6)}}for(let x of[-1,1])t.box(Pn,x*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,x*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),Lt(r,Tt,[x*.41,l+.053,.453],[x*.29,l+.154,.518],[x*.29,l+.116,-.258],[x*.385,l+.054,-.341]),Lt(r,dt,[x*.29,l+.154,.518],[x*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(ln,x*.49,l-.141,.71,.262,.153,.044);t.box(ln,0,l+.064,.161,.58,.083,.744),t.box(ln,0,l+.084,.557,.536,.098,.078);for(let x=0;x<4;x++)n.box(dt,0,l+.061+x*.023,.598,.506,.011,.023,.412);t.box(Tt,0,l+.104,-.285,.492,.07,.157);for(let x of[-1,1]){n.bar(dt,.043,[x*.122,l+.124,.038],[x*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(cn,.048,[x*.122,l+.124,y],[x*.122,l+.124,y+.031],8);t.bar(ln,.033,[x*.122,l+.124,-.635],[x*.122,l+.124,-.641],8)}t.box(ln,0,l-.042,u-.114,1.083,.123,.127),n.bar(dt,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let x=0;x<6;x++){let y=(x-2.5)*.176;n.box(dt,y,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,u-.188,.14,.071,.012);for(let b=-1;b<=1;b++)s.box(i===0?16770197:ys,y+b*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(ln,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let b=0;b<4;b++){let E=(b-1.5)*.268;t.bar(ln,.131,[E,l+.149,u+.048],[E,l+.149,u-.128],16),n.bar(ys,.129,[E,l+.149,u-.129],[E,l+.149,u-.148],16),s.bar(16772036,.108,[E,l+.149,u-.148],[E,l+.149,u-.157],16)}let x=on(),y=15199730;for(let b of[-1,1]){Lt(x,y,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.965,1.22,1.667],[b*.752,1.34,1.601],[b*.481,1.315,1.63]),Lt(x,12306386,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.811,1.38,.796],[b*.693,1.43,1.01],[b*.752,1.34,1.601]),Lt(x,y,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.823,1.147,.826],[b*.9,1.081,1.533],[b*.882,1.075,1.718]),Lt(x,cn,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.763,1.022,1.65],[b*.524,1.047,1.691]),t.box(ln,b*.699,1.216,1.748,.353,.115,.053,0,0,-b*.103),s.box(12000013,b*.699,1.216,1.778,.32,.062,.025,0,0,-b*.103);for(let E=-3;E<=3;E++){let T=.699+.043*E;s.box(16738120,b*T,1.216-.0044*E,1.795,.033,.037,.011,0,0,-b*.103)}for(let E of[1.078,1.337,1.587])n.bar(dt,.012,[b*.937,1.196,E],[b*.991,1.196,E],6);x.bar(y,.035,[b*.476,1.16,1.787],[b*.33,.641,1.798],10),x.bar(y,.037,[b*.332,.628,1.811],[b*.493,.717,1.794],10),x.bar(y,.033,[b*.49,.714,1.793],[b*.78,1.112,1.717],10),x.bar(y,.028,[b*.684,l-.083,.71],[b*.541,1.297,1.561],10),x.bar(y,.034,[b*.692,l+.024,u],[b*.66,l+.036,f+.11],10),t.box(16757248,b*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])x.bar(y,.021,[b*.809,.561,E*.698],[b*.798,1.071,E*.718],8)}x.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),x.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),x.box(y,0,l+.018,.649,1.379,.061,.161),co(e,x,$l)}if(i===4){for(let x of[-1,1])n.bar(dt,.026,[x*.554,1.212,1.131],[x*.643,1.899,1.533],8),n.bar(dt,.021,[x*.552,1.302,1.582],[x*.643,1.887,1.533],7),t.box(Pn,x*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,x*.974,1.944,1.571,.031,.029,.298,-.176);t.box(Pn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return co(e,t,Zd),co(e,n,Cm),co(e,r,i===2?$l:Rm),co(e,s,Bu),Gd.set(i,e),e.clone()}var Wd=new Map;function Lb(i,e){let t=i+(e?16777216:0);if(Wd.has(t))return Wd.get(t);let n=on(),r=on(),s=on(),o=on(),a=on(),l=[],c=e?144:72,u=9;for(let g=0;g<=c;g++){let v=g/c,p=v+.036*fn(v*Ut)-.012*fn(2*Ut*v),d=v*u*2*Ut;l.push(new _s(.069*Bn(d),.117+.737*p,.069*fn(d)))}let f=new rt(i).multiplyScalar(1.47);n.put(new ps(new _i(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let g of[.075,.846])n.bar(2631722,.088,[0,g,0],[0,g+.047,0],10),n.bar(16768170,.089,[0,g+.015,0],[0,g+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let g of[.059,.274,.321])a.bar(3882049,.055,[0,g,0],[0,g+.019,0],10);a.bar(cn,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let m=(g,v,p,d)=>a.bar(d,p,[.12,g,0],[.12,g+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),m(.038,.293,.038,f),m(.072,.036,.041,Pn),m(.131,.124,.0395,15984335),m(.173,.019,.041,cn),m(.292,.034,.042,Pn),m(.331,.014,.031,cn),m(.345,.021,.015,i),a.bar(cn,.014,[0,.033,0],[.12,.033,0],8);for(let g of[-1,1])r.bar(8618627,.036,[0,0,g*.184],[0,1,0],7),r.bar(cn,.039,[0,0,g*.184],[0,.135,g*.159],7),s.bar(10197134,.027,[0,0,g*.156],[0,1,0],7),s.bar(f,.034,[0,.72,g*.044],[0,.91,g*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let g=0;g<5;g++)r.bar(2630954,.069,[0,.515+g*.061,0],[0,.569+g*.061,0],8,.045);r.bar(cn,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(dt,.042,[0,.84,-.128],[0,.84,.128],8);for(let g of[-1,1])r.bar(cn,.026,[0,.84,.115*g],[0,.975,.012*g],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(cn,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(dt,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let g of[-1,1])o.box(f,.036*g,.59,0,.004,.46,.036);for(let g of[-1,1])o.box(8815225,0,.502,.052*g,.093,.876,.014);for(let g of[.045,.944])o.bar(dt,.064,[-.056,g,0],[.056,g,0],8);let h=[r.finish(wr),s.finish(wr),n.finish(qd),a.finish(qd),o.finish(Cm)];for(let g of h)g.castShadow=!0;return Wd.set(t,h),h}function Ub(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new Oi(.282,.282,2.52,16).rotateX(Ut/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new vt(f,1)),u}),o=Ea(s);for(let c of s)c.dispose();let a=new yt({transparent:!0,side:tr,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new ot(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function Fb(){let e=new Float32Array(57),t=new Float32Array(19),n=new mt;n.setAttribute("position",new vt(e,3).setUsage(Mt)),n.setAttribute("phase",new vt(t,1).setUsage(Mt));let r=new yt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Br(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Be((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let m=t[f]=(o*1.12+f/19)%1,h=.39+fn(12.39*f)*(.021+m*.35);e[f*3]=h+fn(o*3)*m*.25,e[f*3+1]=1.08+m*(1.67+.48*fn(f*35.81)),e[f*3+2]=1.85+m*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var $d=new _t({vertexColors:!0,metalness:.4,roughness:.136,side:wt});$d.onBeforeCompile=i=>Ia(i,".65");var Nb=[Pm,vm,ym,O1],Xd=new Map;function Bb(i,e){if(!i)return Pm(e);let t=i*5+e;if(!Xd.has(t)){let n=Nb[i](e,{kit:on,metal:wr,paint:Zd,lacquer:Rm,nickel:$l,rubber:Yd,bulb:Bu,glass:$d,tire:Jd});Xd.set(t,n)}return Xd.get(t).clone()}function Dm(i,e=!1,t=null,n=0,r=!1){let s=bo.includes(t)?t:bo[uc[n][i]];Cb(e);let o=new Rt,a=Bb(n,i),l=[],c=[],u=.448,f=i===2?15857147:Us[i].color,m=n===3?Nl(i):i===1||i===3?1.37:1.327;o.add(a);let h=rm(a,n,i,on,$d,Bu);for(let w of[-1,1]){for(let R of[-m,m]){let F=Jd(f,e,n,i),U=Lb(s,e),[V,O,Q,k,G]=U.slice(0,R<0?4:5).map(q=>q.clone());k.scale.x=w,F.position.set(w*.93,u,R),F.rotation.y=w<0?Ut:0,F.name=(R<0?"front":"rear")+(w<0?"-left":"-right"),Q.name=F.name+"-spring",l.push({w:F,d:w,z:R,lower:V,upper:O,spring:Q,sleeve:k,blade:G}),o.add(F,V,O,Q,k),G&&o.add(G)}let S=on();S.box(6579558,0,0,0,.082,.137,1.199),S.box(11247245,.046*w,-.066,0,.048,.033,1.187);for(let R of[-1,1])for(let F of[.16,.35,.547])S.bar(cn,.012,[.053*w,.048,R*F],[.071*w,.048,R*F],6);for(let R=-1;R<=1;R++)S.box(dt,.035*w,0,R*.508,.054,.139,.086);S.box(n?s:f,.051*w,0,0,.027,.037,.85);let A=S.finish(Rb),I=on();A.castShadow=!0;for(let R of[-1,1])I.bar(Zl,.027,[0,0,.38*R],[w,0,.38*R]);let C=I.finish(wr);A.position.set(w*.791,.633,0),C.position.set(w*.544,.635,0),C.scale.x=.25,c.push({head:A,shaft:C,d:w}),a.add(A,C)}let g=r?{update(){},dispose(){}}:pm(o,a,n,on,Zd,i),v=Ub(e,n);n===3&&i===2&&(v.position.y=.714*(.927-1)),a.add(v),v.visible=!1;let p=Fb();o.add(p.points);let d=i===1||i===3?1.697:i===2?1.894:1.783,_=on();for(let w of[-1,1])_.bar(16777215,.014,[w*.719,.629,1.59],[w*.719,1.202,1.55]),_.bar(16777215,.018,[w*.738,1.245,.709],[w*.671,d-.038,.605]),_.box(16777215,.859*w,.62,0,.011,.025,1.002);_.box(16777215,0,d-.028,.728,1.305,.033,.016);let M=_.finish(new Bt({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:ui}));n===2&&M.scale.set(1.1,.88,1.12),M.visible=!1,a.add(M);let x=Mm(a,l,u),y=0,b=!1,E=1.8,T=0;return{group:o,shell:a,tires:l,dispose(){for(let{head:w,shaft:S}of c)w.geometry.dispose(),S.geometry.dispose();g.dispose();for(let w of[v,p.points,M])w.geometry.dispose(),w.material.dispose();o.clear()},update(w,S,A){o.position.set(w.x,w.y,-w.s),o.rotation.set(w.pitch,-w.yaw,w.roll,"YXZ"),y+=S,w.shield>1&&!w.out&&(b=!0),(!w.shield||w.out)&&(b=!1),w.ram>T+.01&&(E=w.fury?.72:1.8),T=w.ram,M.visible=!!(b||w.fury||w.hit>.28)&&!w.out,M.visible&&(M.material.color.setHex(w.hit>.28?16751927:w.fury&&(!b||fn(y*5)>0)?16724e3:2018047),M.material.opacity=.76+.21*fn(y*9.5)),h(w.hp,y,w.v),p.update(w,S),x(w,S);for(let{head:I,shaft:C,d:R}of c){let F=w.dir===R&&w.ram>E-.46?2.6*fn((E-w.ram)*6.82):0;I.position.x=R*(.791+F),C.scale.x=.251+F}if(v.visible=!!w.boost&&!w.out,v.visible){let I=v.material.uniforms;I.time.value=y,I.thrust.value=.86+.26*Be(w.v/78,0,1)+(w.nitro>0?.12:0)}g.update(w,S,A)}}}var{sin:bs,cos:fo,PI:Kd,max:ET,min:Ob}=Math,zu=2*Kd;function zb(i){let e=on(),t=2499110,n=16747275,r=9865850;e.put(new En(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new Kt(.198,.023,6,16),n,0,a*.155,0,Kd/2);for(let l=0;l<10;l++){let c=l*zu/10;e.box(l%2?n:13127692,.235*bs(c),.069*a,.235*fo(c),.126,.113,.039,0,c,0)}}e.put(new Kt(.248,.012,6,16),16771968,0,0,0,Kd/2);let s=new _t({vertexColors:!0,roughness:.36,metalness:.32}),o=new bn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Mt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function kb(i){let e=new mn().copy(new Dt(2,2)),t=2600,n=m=>{let h=new qt(new Float32Array(t*4),4);return h.setUsage(Mt),e.setAttribute(m,h),h},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new yt({transparent:!0,depthWrite:!1,side:wt,vertexShader:`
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
   }`}),l=new ot(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(m,h,g,v,p,d,_,M,x){c>=t||M<.01||(r.setXYZW(c,m,h,g,_),s.setXYZW(c,v,p,d,M),o.setXYZW(c++,x.r,x.g,x.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let m of[r,s,o])m.clearUpdateRanges(),m.addUpdateRange(0,c*4),m.needsUpdate=!0;c=0}return{segment:u,flush:f}}function Lm(i){let e=zb(i),t=new Vt,{segment:n,flush:r}=kb(i),s=new rt(16738568),o=new rt(16760103),a=new rt(8659455),l=new rt(11953663);function c(g,v){let p=g.tx-g.ox,d=g.ty-g.oy,_=g.ts-g.os,M=g.ox+v*p,x=g.oy+v*d+20*v*(1-v),y=-g.os-v*_;t.position.set(M,x,y),t.rotation.set(13*v,7*v+g.i,9*v),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let b=M,E=x,T=y;for(let S=1;S<=15;S++){let A=v-S*.009;if(A<0)break;let I=g.ox+A*p,C=g.oy+A*d+20*A*(1-A),R=-g.os-A*_;if(n(b,E,T,I,C,R,.25-.009*S,1-S/16,S<5?o:s),S%2===0){let F=A*54+g.i;n(I,C,R,I+bs(F)*.2,C+.22*fo(F),R+.27,.048,1-S/16,o)}b=I,E=C,T=R}let w=1.24+2*(1-v);for(let S=0;S<=36;S++){let A=zu*(S/36+v*.19),I=g.tx+w*bs(A),C=-g.ts+w*fo(A),R=Re(I,-C)+.13;S%9>0&&n(b,E,T,I,R,C,.12,.66+.24*bs(v*35),s),b=I,E=R,T=C}}function u(g,v){let p=25*(1-(1-v)**2),d=1-v*v,_,M,x;for(let y=0;y<=88;y++){let b=zu*y/88,E=g.ox+p*bs(b),T=-g.os+p*fo(b),w=Re(E,-T)+.43+.21*fo(23*b+v*39)+.12*bs(33*b-v*27);y&&(n(_,M,x,E,w,T,.44,d,a),n(_,M+.18,x,E,w+.18,T,1.79,d*.21,l)),_=E,M=w,x=T}}function f(g,v,p){let d=Math.floor(v*21)+g.i*107;for(let _=0;_<3;_++){let M,x,y;for(let b=0;b<=10;b++){let E=d*19+b*9+_*8,T=1.37+.21*fo(E*5.54),w=b/10*2.74+_*zu/3+d,S=g.x+bs(w)*T,A=-g.s+fo(w)*T*1.46,I=g.y+1.27+.69*bs(E*4.31);b&&n(M,x,y,S,I,A,.116,p,_===2?l:a),M=S,x=I,y=A}}}function m(){e.visible=!1,e.count=0,r()}function h(g,v,p){e.count=0;for(let d of g.list){if(d.jam>0&&!d.out&&!d.reboot&&f(d,g.t,Ob(1,d.jam*4)),!d.used)continue;let _=g.t-d.useT;_>=0&&_<.8&&(d.used===1&&e.count<10&&c(d,Be(_/.8,0,1)),d.used===2&&_<.6&&u(d,_/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return m(),{update:h,reset:m}}var{sin:jl,cos:jd,max:Um,min:Vb,exp:Gb}=Math;function Hb(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+Um(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*jl(c),.55*jd(c)-.36+l,a+(o===12?jl(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*jl(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new mt;return r.setAttribute("position",new ct(e,3)),r.setAttribute("color",new ct(t,3)),r.computeVertexNormals(),r}function Fm(i){let e=new _t({vertexColors:!0,side:wt,metalness:.65,roughness:.38}),t=[1,2,10,14].map((m,h)=>{let g=new bn(Hb(h),e,m*6);g.instanceMatrix.setUsage(Mt),g.frustumCulled=!1,g.visible=!1,g.castShadow=h<2,i.add(g);let v=Array.from({length:g.count},()=>({life:0,axis:new W,quat:new pn,color:new rt}));return{mesh:g,pool:v,count:m,kind:h}}),n=new pn,r=new W(0,1,0),s=new W,o=new W,a=new Vt,l=0;function c(){l=0;for(let{mesh:m,pool:h}of t){m.visible=!1,m.count=0;for(let g of h)g.life=0}}function u(m,h,g,v,p,d,_){let M=_|0,x=0,y=()=>((M=Math.imul(M,1664525)+1013904223|0)>>>0)/4294967296,b=l++%6,E=y()*6.28;for(let{kind:T,count:w,pool:S}of t)for(let A=0;A<w;A++){let I=S[b*w+A],C=T<2,R=E+x++*2.4+y()*.35,F=(C?7+4*y():6+17*y())*p;I.x=m+jd(R)*.82*p,I.z=g+jl(R)*.82*p,I.y=h+y()*.57,I.dx=F*jd(R),I.dz=F*jl(R)-v*(C?.58:.2+.57*y()),I.dy=(C?7.5+y()*5:1.6+y()*17)*p,I.span=p*(T===0?1:T===1?.79+.38*y():T===2?.24+.28*y():.072+.17*y()),I.drag=C?.49:.87+y()*.68,I.spin=C?6+y()*6:10+24*y(),I.quat.setFromAxisAngle(r,R),I.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),I.age=0,I.life=(C?5:3)+y()*1.2,I.rest=!1,I.color.setHex(T===0?6511958:x%3===0?d:[3552313,6445651,10065554,2498332][A%4])}}function f(m){for(let{kind:h,mesh:g,pool:v}of t){let p=0;for(let d of v){if(!d.life||(d.age+=m)>=d.life)continue;if(!d.rest&&m>0){let M=Gb(-d.drag*m),x=(1-M)/d.drag;d.x+=d.dx*x,d.z+=d.dz*x,d.y+=d.dy*x-4.905*m*m,d.dx*=M,d.dz*=M,d.dy=d.dy*M-9.81*m,d.quat.premultiply(n.setFromAxisAngle(d.axis,d.spin*m));let y=Re(d.x,-d.z);if(d.y<y+.61*d.span){s.set(Re(d.x-.5,-d.z)-Re(d.x+.5,-d.z),1,Re(d.x,-d.z+.5)-Re(d.x,-d.z-.5)).normalize(),o.copy(r).applyQuaternion(d.quat);let b=s.dot(o),E=h===1?.205:h===0?.049:.069,T=y+d.span*(E+.38*Math.sqrt(Um(0,1-b*b)));if(d.y<=T){d.y=T;let w=d.dx*s.x+d.dy*s.y+d.dz*s.z;w<0&&(d.dx=(d.dx-1.39*w*s.x)*.56,d.dz=(d.dz-1.39*w*s.z)*.56,d.dy=(d.dy-1.39*w*s.y)*.65,d.spin*=-.52,w>-1.55&&(b<0&&o.negate(),d.quat.premultiply(n.setFromUnitVectors(o,s)),d.y=y+d.span*E,d.rest=!0))}}}let _=d.span*Vb(1,3*(d.life-d.age));a.position.set(d.x,d.y,d.z),a.scale.setScalar(_),a.quaternion.copy(d.quat),a.updateMatrix(),g.setMatrixAt(p,a.matrix),g.setColorAt(p++,d.color)}g.count=p,g.visible=p>0,p&&(g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:Zr,cos:Jr,exp:Qd,min:Ms,max:Ql,PI:ep}=Math;function Wb(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,m=u|0,h=f|0,g=(m+1)%o,v=(h+1)%o;u-=m,f-=h,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*h+m]+u*l[o*h+g])+f*((1-u)*l[o*v+m]+u*l[o*v+g]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=Ms(255,e[o]*255),t[4*o+1]=Ms(255,Ql(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=Ms(255,Ql(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=Ms(255,Ql(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new rn(t,512,512);return s.wrapS=s.wrapT=nn,s.generateMipmaps=!0,s.magFilter=Nt,s.minFilter=sn,s.needsUpdate=!0,s}function Xb(i){let t=new mn().copy(new Dt(2,2)),n=new qt(new Float32Array(640*4),4).setUsage(Mt),r=new qt(new Float32Array(640*4),4).setUsage(Mt);t.setAttribute("place",n),t.setAttribute("state",r);let s=new yt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new ot(t,s),position:n,data:r,capacity:640}}function qb(){let e=new mn().copy(new Dt(1,1)),t=new qt(new Float32Array(1500*4),4).setUsage(Mt),n=new qt(new Float32Array(1500*4),4).setUsage(Mt);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new yt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:ui,vertexShader:`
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
   }`});return{mesh:new ot(e,s),capacity:1500,start:t,velocity:n,clock:r}}function Nm(i){let e=Wb(),t=Xb(e),n=qb(),r=t.mesh,s=n.mesh,o=Fm(i),a=new bn(new Dt(1,1).rotateX(-ep/2),new yt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let w of l)w.frustumCulled=!1,i.add(w);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=w=>Array.from({length:w},()=>({life:0})),u=c(t.capacity),f=c(16),m=[],h=new rt,g=new Ct,v=0,p=0,d=0,_=0,M=0,x=!1,y=0;function b(){o.reset(),v=p=d=_=M=y=0,x=!1;for(let w of[u,f])for(let S of w)S.life=0;for(let w of l)w.visible=!1}b();function E(w,S,A,I=0,C="wreck",R=1,F=6645609){let U=-A,V=C==="wreck",O=V||C==="drum",Q=C==="sand",k=C==="crash",G=V?1:O?.66:k?.51:.21,q=R*93211+w*91+A*357|0,Z=()=>((q=Math.imul(q,1664525)+1013904223|0)>>>0)/4294967296,ne=Ms(72,Ql(0,I));function K(H,B,oe,de,Me,Pe,pe,P,ce,_e=0,Te=0){let ge=u[ce===4?480+M++%160:p++%480];ge.x=H,ge.y=B,ge.z=oe,ge.dx=de,ge.dy=Me,ge.dz=Pe,ge.r=pe,ge.life=P,ge.jet=Te,ge.heat=ce,ge.t=v+_e,ge.seed=Z()}if(C==="smoke"){for(let H=0;H<16;H++){let B=H*2.4,oe=H<5?.32:1.53,de=H<8?0:(H-7)*.155;K(w+Jr(B)*oe,S+Z()*1.52,U+Zr(B)*oe,Jr(B)*5.3,.26+Z()*.44,Zr(B)*4,2.25+Z()*.83,4-de,4,de)}return}if(O){let H=Re(w,A),B=f[_++%f.length];B.x=w,B.y=H+.047,B.z=U,B.t=v,B.life=10,B.size=G*13,B.dx=Re(w+.5,A)-Re(w-.5,A),B.dz=Re(w,A-.5)-Re(w,A+.5),o.burst(w,S,U,ne,G,F,R);for(let oe=0;oe<17;oe++){let de=oe*2*ep/17,Me=G*(18+Z()*13);K(w,H+.3,U,Jr(de)*Me,Z()*1.69,Zr(de)*Me,1.62+Z()*1.59,1.24+Z()*.74,-1)}for(let oe=0;oe<19;oe++){let de=oe*2.4,Me=oe>6,Pe=G*(Me?.68:.28),pe=2.2+Z()*5,P=(Me?6:2)+Z()*4;K(w+Jr(de)*Pe,S+Z()*.37,U+Zr(de)*Pe,Jr(de)*P*G,pe,Zr(de)*P*G-ne*.26,G*(1.83+1.36*Z()),3.2+Z()*1.84,(Me?.99:1.51)+Z()*.54-.084*pe,Z()*.131)}for(let oe=0;oe<(V?9:5);oe++){let de=oe*2.4,Me=G*(13+Z()*16),Pe=7+Z()*15;for(let pe=0;pe<9;pe++){let P=.5+pe*.069,ce=Me*P;K(w,S,U,Jr(de)*ce,Pe*P,Zr(de)*ce-ne*.32,G*(1.12-.085*pe+Z()*.19),.81+Z()*.96,.18+Z()*.63,.018+Z()*.016,1)}}for(let oe=0;oe<13;oe++){let de=oe*2.4;K(w+Jr(de)*G,H+.27,U+Zr(de)*G,Jr(de)*3,1.97+Z()*2,Zr(de)*3-1,G*(.87+.77*Z()),2.2,.88+.49*Z(),.125*oe)}K(w,S,U,0,1,-ne*.28,8.9*G,.36,3)}else{for(let H=0;H<(k?4:2);H++)K(w,S,U,(Z()-.5)*6,1+Z()*2,(Z()-.5)*6-ne*.28,G*(1.9+Z()),.38+Z()*.34,Q?-.1:k?.43:.19);Q||K(w,S,U,0,0,-ne*.54,k?1.6:.77,.104,3)}for(let H=0;H<(O?176:k?40:Q?0:10);H++){let B=Z()*2*ep,oe=(O?9:3)+Z()*(O?29:13),de=d++%n.capacity;n.start.setXYZW(de,w,S,U,v);let Me=O&&H%4===0;n.velocity.setXYZW(de,Jr(B)*oe*(Me?.31:1),(Z()-.13)*(Me?10:O?24:10),(Zr(B)*oe-ne*.44)*(Me?.31:1),Me?1.5+Z()*1.4:(O?.37:.14)+Z()*(O?.93:.27)),x=!0,y=Ql(y,v+(O?2.91:.42))}}function T(w,S){v+=w,n.clock.value=v;let A=S.position;m.length=0;for(let C of u){let R=v-C.t;if(!C.life||R<0||R>=C.life)continue;let F=(1-Qd(-3.6*R))*.278;C.px=C.x+C.dx*F+R*R*(C.heat===4?.047:.42),C.pz=C.z+C.dz*F,C.py=C.y+C.dy*(C.heat<0||C.jet?F:R*.71+.29*F),C.jet&&(C.py+=.51*R-.24*R*R),C.distance=(A.x-C.px)**2+(A.y-C.py)**2+(A.z-C.pz)**2,m.push(C)}m.sort((C,R)=>R.distance-C.distance);let I=0;for(let C of m){let R=v-C.t,F=R/C.life,U=C.heat===3,V=C.r*(U?.82+F:.21+.66*(1-Qd(-12*R))+.54*F),O=U?(1-F)**2:C.heat===4?.86*(1-F**6):.96*(1-F*F)*(C.heat<0?.79:1),Q=C.heat>=3||C.heat<0?C.heat:C.heat*(1-Ms(1,R*(C.jet?1.71:.827)))**1.15;t.position.setXYZW(I,C.px,C.py,C.pz,V),t.data.setXYZW(I++,Q,R,C.seed,O)}r.geometry.instanceCount=I,r.visible=I>0,I&&(t.position.needsUpdate=t.data.needsUpdate=!0),x&&(s.geometry.instanceCount=Ms(n.capacity,d),n.velocity.needsUpdate=n.start.needsUpdate=!0,x=!1),s.visible=v<y,I=0,o.update(w);for(let C of f){let R=v-C.t;if(!C.life||R>=C.life)continue;let F=C.size;g.set(F,0,0,C.x,F*C.dx,1,F*C.dz,C.y,0,0,F,C.z,0,0,0,1),a.setMatrixAt(I,g),a.setColorAt(I++,h.setRGB(Qd(-R*3.4),Ms(1,C.life-R),0))}a.count=I,a.visible=I>0,I&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:b,burst:E,update:T}}var Kn=W,tc=1/120,Pa=2567477,Wi=1053206,Da=1841945,ku=12039341,uo=5264481,Sr=16737552,tp=16772038,Yb=332580,zm=[];function rp(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new rt(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new vt(a,3)),zm.push(s)}function Sn(i,e,t,n,r,s,o){rp(new En(1,12,8).scale(r,s,o),i,e,t,n)}function Tr(i,e,t,n,r,s,o,a=0){rp(new _n(r,s,o).rotateZ(a),i,e,t,n)}function Dn(i,e,t,n,r,s=1,o=1){rp(new Oi(t,n,r,12).scale(s,1,o),i,0,e,0)}function La(){return Ea(zm.splice(0))}function Zb(){Dn(Pa,.05,.221,.162,.48,1,.755),Sn(Pa,0,.211,0,.223,.139,.158),Sn(Wi,0,-.185,0,.192,.146,.139),Dn(Da,-.11,.187,.194,.088,1,.78),Dn(uo,.276,.186,.219,.083,1,.75),Dn(Wi,.343,.116,.154,.105,1,.94),Tr(Da,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Tr(uo,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])Sn(Sr,.202*o,.256,.006,.114,.101,.127),Sn(Wi,.208*o,.231,.012,.114,.085,.128),Tr(Sr,o*.105,.1,-.147,.056,.41,.031,-o*.257),Tr(Sr,o*.102,.117,.151,.053,.396,.036,-o*.275),Tr(ku,o*.106,.067,-.17,.072,.055,.014),Tr(ku,o*.145,.26,.168,.044,.038,.011),Tr(Wi,o*.169,-.131,0,.065,.12,.158);Tr(ku,0,-.107,-.145,.083,.075,.025);let i=La();Sn(tp,0,.005,0,.156,.173,.17),Sn(Wi,0,-.112,0,.131,.056,.148),Sn(Sr,0,-.081,-.046,.156,.07,.167),Sn(Yb,0,.012,-.066,.164,.088,.147),Sn(4093333,0,.048,-.109,.138,.018,.101),Sn(Wi,0,.064,-.056,.171,.028,.163),Tr(Wi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])Sn(Wi,o*.151,.008,-.035,.025,.044,.041),Sn(ku,o*.164,.008,-.035,.018,.025,.023),Sn(Sr,o*.069,.011,.071,.043,.16,.094);let e=La();Dn(Pa,0,.093,.074,.304),Dn(Sr,.082,.099,.096,.095),Dn(tp,.02,.089,.087,.021),Sn(Da,0,-.15,0,.087,.086,.085);let t=La();Dn(Pa,0,.081,.058,.294),Dn(uo,.038,.086,.076,.149),Dn(Sr,-.063,.076,.073,.038),Dn(Wi,-.105,.069,.071,.05),Sn(Wi,0,-.196,0,.071,.096,.067),Sn(Sr,0,-.178,.036,.063,.066,.036),Sn(Wi,0,-.197,-.053,.05,.049,.039);let n=La();Dn(Pa,0,.119,.092,.43,1,1.055),Dn(uo,.038,.12,.109,.143),Dn(Sr,-.063,.108,.105,.031),Sn(Da,0,-.206,0,.1,.108,.106),Sn(uo,0,-.203,-.067,.096,.107,.065);let r=La();Dn(Pa,0,.093,.065,.42),Dn(Da,-.061,.096,.071,.302),Dn(tp,.081,.101,.099,.029),Dn(Sr,.042,.099,.098,.035);for(let o of[-.02,-.092])Dn(uo,o,.092,.088,.023);Sn(Da,0,-.215,-.053,.087,.082,.155),Tr(Wi,0,-.265,-.053,.157,.046,.284),Sn(uo,0,-.211,-.152,.082,.054,.069);let s=La();return[i,e,t,n,r,s,t,n,r,s]}var Kr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],km=[];function Ai(i,e,t,n=t){km.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)Ai(i,e,new Kn(...Kr[i]).distanceTo(new Kn(...Kr[e])));for(let i=0;i<2;i++){Ai(i,4,.312,.325),Ai(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new Kn(s,o,a).setLength(l).add(new Kn(...Kr[r]));Ai(r,Kr.length,l),Kr.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),Ai(i,t+1,.235,.586),Ai(i+2,t+3,.33,.849),Ai(1-i,t,.398,.751),Ai(i,t+2,.537,.918),Ai(3-i,t+2,.36,.687),Ai(4,t+1,.219,2),Ai(4,t,.218,2)}Ai(7,11,.211,1.19);Ai(8,12,.196,1.91);var Jb=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Vu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],Hn=new Kn,Ua=new Kn,Fa=new Kn;function $b(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];Hn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(Hn),r.y-=18.8*tc*tc}for(let n=0;n<6;n++){for(let[r,s,o,a]of km){let l=e[r],c=e[s],u=Hn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Be(u,o,a)/u-1)/(Vu[r]+Vu[s]);l.addScaledVector(Hn,f*Vu[r]),c.addScaledVector(Hn,-f*Vu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Re(o,a),c=l+Jb[r]-s.y;if(c<=0)continue;Fa.set(l-Re(o+.08,a),.08,l-Re(o,a-.08)).normalize(),Hn.subVectors(s,t[r]);let u=Math.min(0,Hn.dot(Fa));s.addScaledVector(Fa,Math.min(c,.24)*Fa.y),Hn.addScaledVector(Fa,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(Hn).addScaledVector(Fa,u*.24)}}}var ec=new Kn,$r=new Kn,Gu=new Kn,np=new Kn,ip=new Kn,Bm=new Ct;function Om(i){let{p:e,group:t}=i,n=t.children;np.lerpVectors(e[0],e[1],.5),ip.lerpVectors(e[2],e[3],.5),ec.subVectors(e[1],e[0]).normalize(),$r.subVectors(np,ip).normalize(),Gu.crossVectors(ec,$r).normalize(),ec.crossVectors($r,Gu).normalize(),n[0].position.lerpVectors(np,ip,.542),n[0].quaternion.setFromRotationMatrix(Bm.makeBasis(ec,$r,Gu)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){$r.subVectors(e[o],e[a]).normalize(),Ua.crossVectors($r,Gu),Ua.lengthSq()<.01&&Ua.crossVectors($r,ec),Ua.normalize(),Hn.crossVectors(Ua,$r),n[s].quaternion.setFromRotationMatrix(Bm.makeBasis(Ua,$r,Hn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function Vm(i){let e,t=[];function n(){e??=Zb();let a=new Rt;a.name="Rally driver";let l=new _t({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new ot(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:Kr.map(()=>new Kn),old:Kr.map(()=>new Kn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,m,h){let g=t.find(_=>!_.group.visible);g||(t.length<10?(g=n(),t.push(g)):g=t.reduce((_,M)=>_.age>M.age?_:M)),g.age=g.acc=0,g.group.visible=!0,g.material.opacity=1,g.material.color.setHex(h??16777215).lerp(new rt(16777215),.81);let v=m&1?1:-1,p=new Kn((m&4?-1:1)*(5.8+m%11*.127),v*2.9,-v*4.71),d=new Kn(v*9.4+Be(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let _=0;_<Kr.length;_++){let M=g.p[_].fromArray(Kr[_]);Hn.crossVectors(p,M).add(d),(_===6||_===10)&&(Hn.y+=3,Hn.x+=(_===6?-1:1)*1.48),(_===8||_===12)&&(Hn.y-=1.33,Hn.z+=_===8?-2:2),M.x+=a+v*.426,M.y+=l+1.65,M.z-=c,g.old[_].copy(M).addScaledVector(Hn,-tc)}Om(g)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Be((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=tc;)$b(l),l.acc-=tc;Om(l)}}}return{launch:s,update:o,reset:r}}function Gm(i){let e=Nm(i),t=Vm(i),n=Lm(i),r=new Zs(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new pn,u=new W;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function m(d,_,M,x,y){let b=y/(1+.05*x);b>r.intensity&&(r.position.set(d,_,-M),r.intensity=b),l=Math.max(l,Math.min(1,b/310)/(1+x*.06))}function h(d,_,M,x){for(s=d,r.intensity*=Math.exp(-x*6),l*=Math.exp(-x*6.5);a<d.spent.length;a++){let y=Xn[d.spent[a]],b=Math.hypot(y.x-_.x,y.s-_.s);if(b>112)continue;let E=Re(y.x,y.s)+.74;e.burst(y.x,E,y.s,0,"drum",y.id+207,14498067),m(y.x,E+1.1,y.s,b,224)}for(let y of d.list){let b=o[y.i]??={round:0,wreck:0,hit:0},E=M[y.i],T=Math.hypot(y.x-_.x,y.s-_.s),w=Cp[d.series||0][y.model].color;if(y.det&&(b.det||0)<y.det&&Math.hypot(y.tx-_.x,y.ts-_.s)<115&&(e.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),m(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-_.x,y.ts-_.s),346)),b.det=y.det,y.exploded>(b.exploded||0)){let S=Math.hypot(y.ex-_.x,y.es-_.s);S<120&&(e.burst(y.ex,y.ey,y.es,0,"wreck",y.i*137+y.exploded,16742935),m(y.ex,y.ey+1.4,y.es,S,330))}if(b.exploded=y.exploded,y.fogT>=0&&y.fogT!==b.fog&&T<110&&d.t-y.fogT<4&&e.burst(y.fx,Re(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),b.fog=y.fogT,b.round<y.round&&T<100&&Ar(y.model)==="rocket")m(y.rx,y.ry,y.rs,T,39);else if(b.round<y.round&&T<100){let S=y.target>=0?d.list[y.target]:null;if(S){let A=S.x+Math.sin(y.round*14)*.56,I=S.s-1.82;e.burst(A,S.y+1.07+.23*Math.sin(y.round*2),I,S.v,"hit",y.round,w)}else if(y.target===-1){let A=y.x+y.dx,I=y.s+y.beam,C=Re(A,I);y.y+1.91+y.dy<C+.25&&e.burst(A,C+.08,I,0,"sand",y.round,w)}T<18&&m(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,T,7)}if(b.wreck<y.wreck&&T<160&&(y.reboot||y.out)){let S=113*y.i+244*y.wreck+Math.round(y.s*3);E.update(y,0,d.t);let A=S&1?1:-1;b.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:A,base:E.group.quaternion.clone()},e.burst(y.x,y.y+1,y.s,y.launchV,"wreck",S,w),t.launch(y.x,y.y,y.s,y.launchV,y.launchX,S,w),m(y.x,y.y+1.85,y.s,T,462)}else y.hit>b.hit+.22&&T<80&&!y.out&&!y.reboot&&y.event!==3&&e.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(d.t*16),w);b.hit=y.hit,b.wreck=y.wreck,b.round=y.round,!y.out&&!y.reboot&&(b.toss=null)}}function g(d,_,M){let x=o[d.i].toss;if(!x||x.age>=3.5)return!1;let y=x.age=Math.min(3.5,x.age+M),b=(1-Math.exp(-y*1.78))*.39,E=x.x+b*(x.vx-9*x.sign),T=x.s+b*x.v,w=Re(E,T),S=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,A=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),I=w+Math.max(0,x.y-w)*(1-Be(y*2,0,1))+S+.92+.27*Math.abs(Math.sin(A));return c.setFromEuler(_.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-x.sign*b*2,x.sign*A,"YXZ")),_.group.quaternion.copy(x.base).multiply(c),u.set(0,.92,0).applyQuaternion(_.group.quaternion),_.group.position.set(E,I,-T).sub(u),_.group.visible=_.shade.visible=!0,_.shade.position.set(E,w+.06,-T),_.shade.material.opacity=.63/(1+S),y>=1.16&&!x.contact&&(x.contact=!0,e.burst(E,w+.42,T,0,"crash",d.i,7957847)),x.cx=E,x.cy=I,x.cs=T,!0}function v(d,_,M){let x=o[d.i]?.toss;if(!x)return!1;let y=x.age,b=Be(y*1.6,0,1),E=x.cx+x.sign*(6.5+b*8.5),T=x.cs-12.8+b*17+Math.min(y,1.9)*2.6;return _.position.set(E,Math.max(Re(E,T)+1.4,x.cy+3.4),-T),M.set(x.cx+x.sign*Math.min(y*5,3.5),x.cy+.94,-x.cs-1.4),!0}function p(d,_){n.update(s,d,_),e.update(d,_),t.update(d)}return{reset:f,step:h,tumble:g,follow:v,update:p,get shake(){return l}}}function Kb(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new bi(e.map(s=>new Ke(...s)),32),n=new yt({uniforms:i,vertexShader:`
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
   }`}),r=new bn(t,n,48);return r.castShadow=!0,r}function jb(i){let e=new mn().copy(new Dt(1,1)),t=1392;e.setAttribute("source",new qt(new Float32Array(t*4),4)),e.setAttribute("kind",new qt(new Float32Array(t),1));let n=new yt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new ot(e,n);return r.renderOrder=3,r}function Qb(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,m=u+1&c-1,h=f+1&c-1,g=a-u,v=l-f;return g*=g*(3-2*g),v*=v*(3-2*v),(n[f*t+u]*(1-g)+n[f*t+m]*g)*(1-v)+(n[h*t+u]*(1-g)+n[h*t+m]*g)*v}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new rn(r,t,t);return o.wrapS=o.wrapT=nn,o.generateMipmaps=!0,o.magFilter=Nt,o.minFilter=sn,o.needsUpdate=!0,o}function e4(i){let e=new yt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new bn(new Dt(4,4).rotateX(-Math.PI/2),e,48)}function Hm(i){let e={clock:{value:0},noiseMap:{value:Qb()}},t=Kb(e),n=jb(e),r=e4(e);for(let c of[t,n,r])c.frustumCulled=!1,i.add(c);let s=[],o,a=-1/0;function l(c,u,f){if(!(o&&u>0))for(let m=0;m<f;m++){let h=c+(m===2?-.82:m===1?.91:0),g=pt(h)+u*(tn(h)+.5+(m===1?.37:m===2?.72:0)),v=Re(g,h),p=3.85*Math.sin(g*17.3+h*.8),d=new Ct().makeRotationY(p).setPosition(g,v,-h),_=Re(g+.5,h)-Re(g-.5,h),M=Re(g,h-.5)-Re(g,h+.5),x=new Ct().set(1,0,0,g,_,1,M,v+.055,0,0,1,-h,0,0,0,1);s.push({x:g,y:v,s:h,seed:p,drum:d,spill:x})}}return(c,u,f)=>{if(o!==!!c.beach){o=!!c.beach,a=-1/0,s.length=0;for(let p of[6,28,43,57.5,102,125,173])l(p,-1,p===6||p===102?3:2);for(let p of[14.25,32,42,80,124,185])l(p,1,p===14.25?3:2);for(let p=298;p<zn;p+=Math.round(145+55*Math.sin(p*8)))Math.abs(p-Math.round(p/1e3)*1e3)>25&&l(p,p%2?1:-1,p%3===1?3:2);for(let p=1e3;p<=zn;p+=1e3)for(let d of[-1,1])l(p-4,d,2);s.sort((p,d)=>p.s-d.s)}if(f>0&&(e.clock.value+=f),Math.abs(u.s-a)<8)return;a=u.s;let m=0,h=0,{source:g,kind:v}=n.geometry.attributes;for(let p of s){let{x:d,y:_,s:M,seed:x,drum:y,spill:b}=p;if(!(M<u.s-46)){if(M>u.s+168)break;t.setMatrixAt(m,y),r.setMatrixAt(m,b),m++;for(let E=-12;E<=16;E++)g.setXYZW(h,d,_+.99,-M,x),v.setX(h++,E)}}t.count=r.count=m,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=h,g.needsUpdate=v.needsUpdate=!0}}var{sin:Qr,cos:ws,PI:qi,abs:t4,max:YT,min:Wm}=Math,Xi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},n4={4:Xi.nitro,5:Xi.repair,6:Xi.shield,7:Xi.fury,11:Xi.bomb,12:Xi.emp,13:Xi.smoke},jn=1712163,i4=2301983,r4=3222569,jr=9407875,ho=4999235,nc=8799273,Hu=16759316;function Wu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new Fn(n);return r.colorSpace=$t,r.anisotropy=4,r}function s4(){let i=Wu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,qi*2),e.fill())}});return i.wrapS=i.wrapT=nn,new _t({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function o4(i,e){let t=on(),{box:n,bar:r,put:s}=t;function o(f,m,h,g){n(jn,f,m,h,g,.22,.046);for(let v=0;v<5;v++)n(Hu,f+g*(v-2)*.188,m,h+.027,g*.091,.236,.013,0,0,-.48)}function a(f,m,h,g,v,p,d=0,_=0){s(new Kt(g,v,6,24),p,f,m,h,d,_)}if(i==="tires"){for(let f=0;f<3;f++){let m=f===2?.07:f===0?-.52:.53,h=f===2?.83:.23,g=f===2?.04:-.11,v=f===2?.57:qi*.5;a(m,h,g,.374,.156,i4,v);for(let p=0;p<20;p++){let d=2*qi*p/20,_=ws(d)*.52,M=Qr(d)*.52,x=new pn().setFromEuler(new Un(v,0,d));s(new _n(.057,.111,.225),r4,m+_,h+M*ws(v),g+M*Qr(v),x)}a(m,h-.102*Qr(v),g+.102*ws(v),.295,.019,ho,v)}o(0,.29,.473,1.86);for(let f of[-1,1])n(nc,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let m=f===0?-.48:.46,h=f===0?-.17:.09,g=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[m,0,h],[m,g,h],24);for(let v of[.04,g*.31,g*.68,g-.02])a(m,v,h,.42,.023,ho,qi*.5);r(16768925,.422,[m,g*.38,h],[m,g*.61,h],24),r(jn,.083,[m+.21,g,h],[m+.21,g+.036,h],10),n(jn,m,.49*g,h+.428,.212,.212,.02,0,0,qi*.25),n(Hu,m,.49*g,h+.442,.162,.162,.015,0,0,qi*.25),n(jn,m,.51*g,h+.455,.042,.11,.012),n(jn,m,.423*g,h+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?nc:ho,m+.36*Qr(v*.21),g*.21+.024*v,h+.415*ws(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(nc,0,.46,0,1.48,.71,1.02,.04,0,.03),n(jn,0,.19,.04,1.78,.23,1.13),n(ho,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(jn,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let m=0;m<4;m++){let h=m*.25-.39;r(jr,.074,[.57*f,1.03,h],[.96*f,.69,h],8),r(ho,.077,[.96*f,.69,h],[.92*f,.41,h],8),r(jn,.053,[.34*f,.78,h],[.34*f,1.18,h],8),r(nc,.109,[.34*f,1.18,h],[.34*f,1.21,h],8)}for(let m=0;m<6;m++)n(m%2?jr:jn,.52*f,.75+m*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,m,h]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,h,[f,m,.51],[f,m,.646],16),a(f,m,.655,h-.021,.018,jr),r(jr,h*.32,[f,m,.66],[f,m,.705],8);r(nc,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(ho,0,2,0,.08,4.28,.083),n(jn,0,.27,0,.18,.61,.18),n(Hu,0,.55,0,.19,.102,.19),n(jr,0,4.17,0,1.23,.045,.075);else{let f=Xi[i],m=i==="smoke"||i==="emp"||i==="bomb";if(n(jn,0,.54,0,1.48,.94,1.11),m){n(3490643,0,.574,0,1.46,.612,1.192);for(let h of[-1,1]){r(jr,.027,[.352*h,1.09,0],[.352*h,1.24,0]);for(let g=0;g<3;g++)n(f,.66*h,.429+g*.093,.627,.134,.05,.025,0,0,h*.25);for(let g of[.253,.848])n(f,0,g,.614*h,1.068,.039,.026)}r(jn,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(ho,0,1.06,0,1.55,.124,1.14);for(let h of[-1,1]){n(jn,0,.55,.586*h,.94,.538,.042),n(jn,.767*h,.548,0,.09,.56,.68);for(let g of[-1,1])n(jn,.65*h,.556,.5*g,.242,1.11,.24),n(jr,.65*h,.873,.607*g,.146,.21,.054),r(jr,.039,[h*.637,.238,.6*g],[h*.637,.238,.646*g],6);for(let g=-2;g<=2;g++)n(jr,.627*h,1.15,g*.17,.165,.068,.112);n(jn,0,.545+.484*h,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new vt(u,2)),l}function a4(i){let e="#"+(Xi[i]??Hu).toString(16).padStart(6,"0");return Wu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*qi),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*qi),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?qi:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*qi),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function l4(i,e,t,n=!1){let r=new bn(e,t,64);return r.instanceMatrix.setUsage(Mt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function c4(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new mt;o.setAttribute("position",new vt(t,3)),o.setAttribute("color",new vt(n,3));let a=new Hs(o,new ds({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ui}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let h of c.list){let g=s.get(h.i)||[0,0],v=h.flash||0,p=h.hit||0;if(!c.test&&t4(h.s-u.s)<70&&(v>g[0]+.15||p>g[1]+.08)){let d=v>g[0]&&n4[h.event]||16747044;for(let _=0;_<42&&r.length<210;_++){let M=_%2?1:-1,x=Math.random;r.push({x:h.x+M*.92,y:h.y+.47+x()*.8,z:-h.s-.53,dx:M*(1+x()*10)+h.vx,dy:1+x()*9,dz:-h.v*(.32+x()*.81)+x()*6,life:.2+x()*.4,c:new rt(_%4?d:16776416)})}}s.set(h.i,[v,p])}let m=0;for(let h=0;h<r.length;h++){let g=r[h];if(g.life-=f,g.dy-=f*20,g.life<=0)continue;r[m]=g;let v=.006+.009*Wm(1,g.life*5);g.x+=g.dx*f,g.y+=g.dy*f,g.z+=g.dz*f;let p=Wm(1,g.life*5);t.set([g.x,g.y,g.z,g.x-g.dx*v,g.y-g.dy*v,g.z-g.dz*v],m*6),n.set([g.c.r*p*3,g.c.g*p*3,g.c.b*p*3,g.c.r*p*.1,g.c.g*p*.1,g.c.b*p*.1],m*6),m++}r.length=m,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function Xm(i){let e={},t={},n=[],r=s4(),s=new Dt(1,1),o=(d,_,M=!1)=>{let x=l4(i,d,_,M);return n.push(x),x};for(let d of["tires","barrel","wreck","jump",...Object.keys(Xi)])e[d]=o(o4(d,r),r,!0);for(let d of["jump","danger",...Object.keys(Xi)])t[d]=o(s,new Bt({map:a4(d),alphaTest:.37,side:wt}));let a=Wu((d,_)=>{let M=d.createLinearGradient(0,0,_,0);for(let[y,b]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])M.addColorStop(y,"rgba(255,255,255,"+b+")");d.fillStyle=M,d.fillRect(0,0,_,_),d.globalCompositeOperation="destination-in";let x=d.createLinearGradient(0,0,0,_);x.addColorStop(0,"#fff0"),x.addColorStop(1,"#ffff"),d.fillStyle=x,d.fillRect(0,0,_,_)}),l=Wu((d,_)=>{let M=d.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);M.addColorStop(0,"#fff"),M.addColorStop(.39,"#ffffff6b"),M.addColorStop(.65,"#ffffff21"),M.addColorStop(1,"#ffffff00"),d.fillStyle=M,d.fillRect(0,0,_,_)});function c(d,_){return o(s,new Bt({map:d,transparent:!0,opacity:_,blending:ui,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),m=o(s,new Bt({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),h=new Vt,g=new rt,v=c4(i);function p(d,_,M,x,y,b=1,E=1,T=0,w=0,S){h.position.set(_,M,x),h.rotation.set(T,y,w,"YXZ"),h.scale.set(b,E,1),h.updateMatrix(),S!==void 0&&d.setColorAt(d.count,g.setHex(S)),d.setMatrixAt(d.count++,h.matrix)}return(d,_,M)=>{for(let x of n)x.count=0;if(v(d,_,M),!d.test){for(let x=_.cursor||0;x<Xn.length;x++){let{x:y,s:b,kind:E}=Xn[x],T=b-_.s;if(T>196)break;if(T<0||E==="barrel"&&d.spent.includes(x))continue;let w=Re(y,b),S=-Math.atan(Ji(b)),A=Xi[E],I=-b,C=ws(S),R=Qr(S),F=Math.atan(Re(y-R*.5,b+C*.5)-Re(y+R*.5,b-C*.5)),U=Math.atan(Re(y+C*.5,b+R*.5)-Re(y-C*.5,b-R*.5));p(e[E],y,w,I,S,1,1,F,U),p(m,y,w+.048,I,S,3.65,2.72,-qi*.5+F,U);let V=Math.atan2(_.x-y,T+9),O=Be((T-30)/95,0,1),Q=Be(T/9,.035,1);if(A){let k=1+.09*Qr(d.t*6.3+x),G=2.61+O*1.16,q=(1.44+O*1.5)*Q;p(f,y,w+1.05+3.6*Q,I,V,1.62*k*Q,7.2*Q,0,0,A),p(u,y,w+G,I,V,q*2.9*k,q*2.9*k,0,0,A),p(t[E],y+.15*Qr(V),w+G,I+.15*ws(V),V,q,q),p(u,y,w+.075,I,S,4.5,4,-qi*.5+F,U,A),p(t[E],y+.654*Qr(S),w+.547,I+.654*ws(S),S,.522,.522)}else{let k=(.92+1.32*O)*Q;p(t.danger,y,w+1.98+O*.78,I,V,k,k)}}if(!d.beach)for(let[x,,y]of Li){let b=x-y*.57;if(!(b<_.s-12||b>_.s+212))for(let E of[-1,1]){let T=pt(b)+E*(tn(b)+.38),w=Re(T,b),S=-Math.atan(Ji(b-27))-.18*E;p(e.jump,T,w,-b,S),p(t.jump,T+.068*Qr(S),w+2.82,-b+.068*ws(S),S,1.32,2.64)}}}for(let x of n)x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0))}}function f4(){let e=new Uint8Array(16384),t=2389,n=Float32Array.from(e,()=>(t=t*16807%2147483647)/2147483647),r=(a,l,c)=>n[(l&c)*128+(a&c)],s=(a,l,c)=>a+(l-a)*c*c*(3-2*c);for(let a=0;a<e.length;a++){let l=0;for(let c=0;c<5;c++){let u=16>>c,f=a%128/u,m=(a>>7)/u,h=f|0,g=m|0,v=128/u-1;l+=s(s(r(h,g,v),r(h+1,g,v),f-h),s(r(h,g+1,v),r(h+1,g+1,v),f-h),m-g)*(.51/2**c)}e[a]=255*l}let o=new rn(e,128,128,ki);return o.wrapS=o.wrapT=nn,o.magFilter=o.minFilter=Nt,o.needsUpdate=!0,o}var u4;function qm(){let i=Er().points,e=24,t=3*e,n=new mn().copy(new Dt(1,1)),r=new qt(new Float32Array(3*t),3),s=new qt(new Float32Array(4*t),4);n.setAttribute("centerPoint",r),n.setAttribute("info",s);let o=new yt({uniforms:{mist:{value:u4??=f4()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new ot(n,o);a.frustumCulled=!1,a.renderOrder=5,a.name="Damage vent trails";let l=[0,0,0],c=null;function u(f,m,h){let g=c===null?1:Math.max(0,f.clock-c);c=f.clock,o.uniforms.hood.value=Number(h);let v=0;for(let p=0;p<3;p++){let[d,_,M]=i[p],x=p-1,y=Math.min(1,Math.max(0,(f.damage[p]-5)/19));l[p]+=(y-l[p])*(1-Math.exp(-g*8));let b=l[p];if(!(b<.015))for(let E=0;E<e;E++){let T=(f.clock*1.38+8+E/e+p*.34)%1,w=E*4.43+p*2.4,S=Math.sin(15*T+w)*.045+Math.cos(T*6+w)*.18*T,A=T*(.55+Math.min(5.8,m.v*.114))*(.33+.67*Math.min(1,T*2.5)),I=x*(.48*A+.29*T)-m.steer*T*.6+S,C=T*(1.21+b*1.72+.28*Math.sin(w))+.065*Math.sin(w+T*9)*T;r.setXYZ(v,d+I,_+.057+C,M+.018+A),s.setXYZW(v,.14+.11*b+T*(.6+1.2*b),T,w,(.15+.56*b)*Math.sqrt(b)),v++}}a.visible=!!v&&!m.out,n.instanceCount=v,r.needsUpdate=s.needsUpdate=!0}return{attach(f,m,h){i=Er(m,h).points,c=null,l.fill(0),f.children[0].add(a)},detach(){a.removeFromParent()},update:u}}var h4=new Gi(1,1,1,1,.16),d4=new _t({roughness:.46,metalness:.32}),p4=15266556,sp=1203656,Ym=9609137,Na=1055014,m4=new W(0,1,0),Zm=[-1,1];function Jm(){let i=new Rt,e=new bn(h4,d4,38);i.name="42 \xB7 Rival",e.frustumCulled=!1,e.castShadow=!0,i.add(e);let t=new W,n=new W,r=new Vt,s=new rt,o=0;function a(f){r.updateMatrix(),e.setMatrixAt(o,r.matrix),e.setColorAt(o++,s.setHex(f))}function l(f,m,h,g,v,p,d){r.position.set(m,h,g),r.scale.set(v,p,d),r.quaternion.identity(),a(f)}function c(f,m,h,g,v,p,d,_){t.set(m,h,g),n.set(v,p,d),r.position.lerpVectors(t,n,.5),r.scale.set(_,t.distanceTo(n),_),r.quaternion.setFromUnitVectors(m4,n.sub(t).normalize()),a(f)}function u(f,m,h,g){o=0;let v=.013*Math.sin(f*23)*g,p=.204+v-.028*m;l(sp,0,p,0,.29,.135,.234),l(Na,0,p,.098,.202,.117,.111),l(p4,0,p+.11,-.019,.296,.127,.166),l(Na,0,p+.11,-.105,.26,.088,.022),l(Ym,0,p+.11,.066,.18,.042,.014),c(Na,-.11,p+.09,.035,-.168,p+.25,.095,.012),l(f%1.2<.46?16729105:6366484,-.168,p+.25,.095,.036,.036,.036);for(let M of Zm){l(7666943,M*.061,p+.117,-.12,.063,.035,.014);for(let x of Zm){let y=Math.sin(18*f)*M*x*g,b=M*.25,E=x*.183+.051*y,T=.025+.05*Math.max(0,y);c(Na,M*.093,p,x*.057,b,p+.013,E,.051),l(sp,b,p,E,.08,.064,.075),c(Ym,b,p,E,b*1.22,T,E,.042),l(Na,b*1.22,T,E,.083,.062,.09)}}let d=-.196-.16*m,_=.396-.354*m;c(sp,.136,p,0,.19,.174,-.105,.066),c(14129493,.19,.174,-.105,.04,_,d,.032),l(Na,.04,_,d,.137,.097,.099),e.count=o,e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0}return{group:i,update:u}}var Xu=W,{sin:On,cos:Ss,PI:po}=Math,$m=new Xu(0,1,0),cr=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function Ba(i,e){let t=Math.abs(i),n=1.132+.049*(e+1.32)-.022*cr((t-.25)/.31),r=cr((.355-t)/.055)*cr((e+1.2)/.062)*cr((-.51-e)/.08);return n+(1.216-n)*r+.71*Math.max(0,e+.43)*cr((.78-t)/.24)}function qu(){let i=new Rt;i.name="42";function e(P,ce=.55,_e=.34){return new _t({color:P,metalness:ce,roughness:_e})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new Bt({color:5303551}),f=new Bt({color:16121855}),m=new Bt({color:16731672}),h=new Map;function g(P,ce=0,_e=0,Te=0){let ge=new Rt;return ge.position.set(ce,_e,Te),P.add(ge),ge}function v(P,ce,_e,Te,ge,Fe){let Le=new ot(ce,_e);return Le.position.set(Te,ge,Fe),P.add(Le),Le.castShadow=!_e.isMeshBasicMaterial,Le.receiveShadow=!0,Le}function p(P,ce){return h.has(P)||h.set(P,ce()),h.get(P)}function d(P,ce,_e,Te,ge,Fe,Le,Ee,st=0){let Oe=st?p([Fe,Le,Ee,st].join(),()=>new Gi(Fe,Le,Ee,2,st)):p("cube",()=>new _n),z=v(P,Oe,ce,_e,Te,ge);return st||z.scale.set(Fe,Le,Ee),z}function _(P,ce,_e,Te,ge,Fe,Le,Ee="y",st=16){let Oe=v(P,p("tube"+st,()=>new Oi(1,1,1,st)),ce,_e,Te,ge);return Oe.scale.set(Fe,Le,Fe),Ee==="x"&&(Oe.rotation.z=po/2),Ee==="z"&&(Oe.rotation.x=po/2),Oe}function M(P,ce,_e,Te,ge,Fe){let Le=v(P,p("sphere",()=>new En(1,18,12)),ce,_e,Te,ge);return Le.scale.setScalar(Fe),Le}function x(P,ce,_e){P.position.copy(ce),P.scale.y=P.position.distanceTo(_e),P.quaternion.setFromUnitVectors($m,y.subVectors(_e,ce).normalize())}let y=new Xu;function b(P,ce,_e=t){let Te=g(P);return _(Te,s,0,.5,0,ce*.65,1),_(Te,r,0,.42,0,ce,.67),_(Te,_e,0,.36,0,ce*1.08,.42),_(Te,l,0,.68,0,ce*1.09,.065),Te}let E=g(i),T=g(E),w=g(T,0,.148,-.028);_(T,r,0,-.101,0,.077,.081),_(T,s,0,-.114,0,.083,.015),d(T,o,0,0,0,.202,.185,.161,.042),d(T,t,0,.009,-.027,.211,.153,.148,.035),d(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let P=0;P<4;P++)d(T,P===3?n:u,-.029+.019*P,-.061,-.109,.011,.015,.003);d(T,r,0,.015,.081,.16,.14,.056,.012);for(let P=-2;P<=2;P++)d(T,s,0,.019+P*.018,.109,.113,.007,.013);for(let P of[-1,1])_(T,l,P*.076,.01,.084,.019,.143),_(T,o,P*.076,.054,.084,.022,.019),_(T,s,P*.112,.025,0,.039,.048,"x"),_(T,r,P*.14,.025,0,.035,.012,"x");_(T,r,0,.102,-.025,.058,.071),_(T,l,0,.105,-.025,.062,.016),d(w,r,0,.035,0,.291,.145,.143,.036),d(w,t,0,.059,.013,.31,.141,.142,.038),d(w,n,0,.108,-.041,.311,.026,.114,.012),d(w,r,0,.074,.083,.195,.052,.012,.005);for(let P=-3;P<=3;P++)d(w,P===-3?m:P===3?u:o,P*.023,.073,.09,.012,.026,.004);let S=[];for(let P of[-1,1]){let ce=g(w,P*.073,.032,-.066);_(ce,r,0,0,0,.072,.065,"z",32),_(ce,s,0,0,-.028,.065,.018,"z",32),_(ce,o,0,0,-.039,.059,.009,"z",32),_(ce,c,0,0,-.044,.053,.009,"z",32);let _e=g(ce,0,0,-.049);S.push(_e),_(_e,u,0,0,0,.034,.006,"z",32),_(_e,r,0,0,-.004,.026,.005,"z",32),_(_e,c,0,0,-.007,.018,.005,"z"),M(_e,f,-.011,.014,-.011,.008),M(_e,f,.007,-.004,-.011,.003),d(ce,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=P*.089,_(w,o,P*.155,.038,.009,.042,.025,"x"),_(w,s,P*.17,.038,.009,.028,.013,"x"),_(w,r,P*.18,.038,.009,.012,.013,"x",6)}let A=g(T,-.095,.069,.108);_(A,s,0,.034,0,.018,.042);for(let P=0;P<6;P++)_(A,r,0,.061+P*.009,0,.013,.006);_(A,s,0,.202,0,.004,.222),_(A,r,0,.313,0,.012,.031);let I=new Bt({color:16729606}),C=M(A,I,0,.34,0,.019),R=M(A,new Bt({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),F=["101101111001001","111001111100111"];function U(P,ce,_e,Te,ge){for(let Fe=0;Fe<2;Fe++)for(let Le=0;Le<15;Le++)F[Fe][Le]==="1"&&d(P,f,ce-(Fe*4+Le%3-3)*ge,_e+(2-Math.floor(Le/3))*ge,Te,ge*1.02,ge*1.02,.002)}d(T,n,0,.021,-.102,.113,.091,.012,.004),U(T,0,.021,-.11,.012),d(w,n,0,.114,-.1,.081,.049,.009,.004),U(w,0,.114,-.106,.008);let V=[];for(let P of[-1,1])for(let ce of[-1,1]){let _e=g(E);_e.name="Grip "+P+" "+ce,_e.rotation.y=-P*(ce<0?.54:2.43),d(_e,a,0,.011,0,.083,.022,.103,.008),d(_e,t,0,.027,0,.08,.028,.091,.009);for(let ge of[-1,1])d(_e,s,.023*ge,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;M(_e,r,0,.049,0,.023);let Te=g(E);_(Te,o,0,0,0,.033,.054,"x"),_(Te,s,P*.028,0,0,.022,.013,"x"),_(Te,r,P*.037,0,0,.011,.006,"x",6),V.push({s:P,front:ce,foot:_e,knee:Te,upper:b(E,.019,o),lower:b(E,.021)})}let O=.85;E.scale.setScalar(O);let Q=g(i),k=e(1645342,.025,.76),G=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];v(Q,new bi(G.map(([P,ce])=>new Ke(P,ce)),48),k,0,0,0);let q=e(16777215,.02,.53),Z=256,ne=512,K=new Uint8Array(Z*ne*4);for(let P=0;P<ne;P++)for(let ce=0;ce<Z;ce++){let _e=ce/Z*po*2,Te=(P*Z+ce)*4,ge=_e*17+.74*On(P*.021+2*_e)+.12*Ss(P*.013+6*_e),Fe=9*On(ge)+5*On(ge*3+.38)+2*On(ge*6)+4*Ss(_e*32+P*.014)+5*Ss(_e*87+P*.07);K.set([196+Fe,135+Fe,72+Fe,255],Te)}q.map=new rn(K,Z,ne),q.map.colorSpace=$t,q.map.magFilter=Nt,q.map.minFilter=Kh,q.map.generateMipmaps=!0,q.map.needsUpdate=!0;let H=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];v(Q,new bi(H.map(([P,ce])=>new Ke(P,ce)),32),q,0,0,0).rotation.x=po/2;let B=[];for(let P of[-1,1]){let ce=g(i),_e=g(i);_(_e,o,0,0,0,.032,.054,"x"),_(_e,l,P*.03,0,0,.024,.012,"x"),d(ce,r,0,0,0,.069,.054,.061,.014);for(let Te=-1;Te<=1;Te++)d(ce,s,-P*.014,.011,Te*.023,.056,.031,.019,.005),d(ce,o,-P*.041,-.004,Te*.023,.018,.027,.019,.005);d(ce,t,P*.029,0,0,.025,.05,.06,.009),d(ce,n,0,.034,0,.069,.02,.073,.009);for(let Te=-1;Te<=1;Te++)d(ce,t,-P*.024,.03,Te*.023,.033,.014,.019,.004),_(ce,r,P*.031,.016,.021*Te,.006,.016,"x",8);d(ce,u,P*.018,.045,0,.006,.003,.05),_(_e,n,P*.025,0,0,.034,.013,"x"),_(_e,s,P*.036,0,0,.017,.008,"x",8),B.push({hand:ce,elbow:_e,s:P,upper:b(i,.022,o),fore:b(i,.024)})}let oe=[];for(let P=0;P<18;P++){let ce=d(i,P%3?n:f,0,0,0,.003,.025,.003);ce.material=P%3?m:f,ce.castShadow=!1,oe.push(ce)}let de=new Zs(16752949,0,.73,2);de.position.set(.037,.075,-.36),i.add(de);let Me=new Xu,Pe=new Xu;function pe(P,ce,_e,Te,ge=0,Fe){let{progress:Le=1,dx:Ee=0,dz:st=0}=Fe||{},Oe=Math.hypot(Ee,st),z=Math.max(2,Math.round(Oe/.176)),L=Le*z,ee=Te*cr(Le*8)*cr((1-Le)*8),X=_e?On(P*15)*Te:On(L*2*po)*ee,re=Oe?ee*Ee/Oe:0;E.visible=!_e,_e?(T.position.set(.014*X,.342-.044*ce+.012*Te*Ss(P*30)+.003*On(P*4),-.05*ce),T.rotation.set(-.13*ce-.08*Te,.12*X,.058*X)):(T.position.set(.019*X+.022*re,.215-.034*ce-.018*ee+.006*ee*Ss(L*4*po)+.003*On(P*4),-.035*ce-.015*ee),T.rotation.set(-.36-.1*ce-.1*ee,.09*X-.24*re,.078*X-.055*re),w.position.set(0,.123,-.067),w.rotation.set(.25-.14*ce+.038*On(P*5),.12*On(P*3.4)-.26*re,-.06*X+.04*On(P*3)));let $=P%1.4,ve=$<.14||$>.24&&$<.35||ge>0;I.color.setHex(ve?16736272:7673607),R.visible=ve,C.scale.setScalar(ve?.021:.017),ge&&(T.position.y+=.016*ge,T.rotation.z+=.115*On(P*13)*ge,w.rotation.y+=.27*Ss(P*13)*ge),A.rotation.set(.86+.31*ee+.12*On(P*17),0,.15*On(P*12));for(let Ae of S)Ae.position.x=.009*On(P*3.4),Ae.position.y=-.005-.006*ce,Ae.scale.y=1-.92*Math.pow(Math.max(0,Ss(P*2.6)),170);for(let{s:Ae,front:j,foot:se,knee:ye,upper:$e,lower:qe}of V){let ze=(Ae*j>0?.5:0)+(j>0?.055:0),Qe=Math.floor(L-ze),te=(L-ze-Qe)/.415,Ge=Qe<=0?0:Qe>=z?1:cr((Qe+ze-.29)/z),Xe=Qe<0?0:Qe>=z-1?1:cr((Qe+ze+.71)/z),tt=(Ge+(Xe-Ge)*cr(te)-cr(Le))*i.scale.x,ke=Qe>=0&&Qe<z&&te<1?.081*On(po*te)**2:0,Ue=.264*Ae+tt*Ee,at=.169*j+tt*st,xt=i.position,Zt=Ba(xt.x+Ue,xt.z+at)-xt.y;se.position.set(Ue/O,Zt/O+ke,at/O),se.rotation.x=j*(.052+ke*3),Me.set(.072*Ae,-.076,.05*j).applyQuaternion(T.quaternion).add(T.position),ye.position.lerpVectors(Me,se.position,.53),ye.position.x+=.132*Ae,ye.position.z+=.085*j,ye.position.y+=.175+.42*ke-.022*ce-.014*ee,x($e,Me,ye.position),Pe.copy(se.position),Pe.y+=.049,x(qe,ye.position,Pe)}if(_e)Q.position.set(.038+.087*(1-ce),.109+.286*(1-ce)+.008*X+.17*ge,-.364+.089*(1-ce)),Q.rotation.set(.96-1.04*ce+.59*ge,.41,0,"YXZ");else{let Ae=1-ce;Q.position.set(.038+.135*Ae,.109+(.201-.073*ee)*Ae+.008*X+.117*ge,-.364+.048*Ae),Q.rotation.set((.77-.28*ee)*Ae-.08+.54*ge,.41,0,"YXZ")}for(let{s:Ae,elbow:j,hand:se,upper:ye,fore:$e}of B){if(Me.set(Ae*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),_e||Me.multiplyScalar(O),Ae===1)se.position.set(.013,0,.215).applyQuaternion(Q.quaternion).add(Q.position),se.quaternion.copy(Q.quaternion),_e?j.position.set(.231,.239-.091*ce,-.039+.024*X):j.position.set(.215,.18-.039*ce-.045*ee,-.051+.02*X);else if(_e)se.position.set(-.148,.058+.054*(1-ce)+.023*X,-.241+.048*X),se.rotation.set(-.24+.09*X,.4,.76),j.position.set(-.235,.216-.057*ce,-.071+.025*X);else{let ze=-.226+.076*ee,Qe=i.position;se.position.set(-.12,.036+Ba(Qe.x+-.12,Qe.z+ze)-Qe.y+.072*ee,ze),se.rotation.set(-.08,.28,.15+.27*ee),j.position.set(-.192,.149-.044*ce,-.067+.018*X)}x(ye,Me,j.position),x($e,j.position,se.position)}let be=Math.max(0,ce*10-9);de.intensity=.19*be;for(let Ae=0;Ae<oe.length;Ae++){let j=oe[Ae],se=(P*7+.378*Ae)%1,ye=Ae*2.4;j.visible=be>.005,j.visible&&(y.set(Ss(ye),.5+On(Ae*21)*.4,On(ye)),j.position.copy(y).multiplyScalar(se*.19).add(Me.set(.038,.018-.049*se*se,-.365)),j.quaternion.setFromUnitVectors($m,y.normalize()),j.scale.set(.003,.028,.003).multiplyScalar(be*(1-se)))}}return pe(0,0,!1,0),{group:i,update:pe}}var{sin:op,cos:Km,PI:jm}=Math,Zu=12764614,g4=7767960,Yu=1053978,ap=2632238,x4=1394846,Qm=i=>i>=24?4:i>=16?3:i>=8?2:i>0?1:0;function v4(){let i=new _t({vertexColors:!0,metalness:.56,roughness:.33}),e=on(),t=on();e.box(ap,0,-.037,0,.294,.073,.216),e.box(Yu,0,-.084,0,.239,.052,.174),e.box(Yu,0,.003,0,.314,.015,.235);for(let o of[-1,1]){e.box(g4,o*.15,.014,0,.016,.014,.233),e.box(ap,0,.014,o*.111,.292,.014,.016),e.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let a=-1;a<=1;a++)e.box(Zu,o*.087,.018,a*.07,.025,.014,.01),e.box(3618102,o*.12,.014,a*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)e.box(5985360,0,.014,o*.021,.134,.01,.009);e.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),e.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let n=e.finish(i);t.put(new Gi(.304,.016,.225,1,.007),10794178,0,.031,0),t.box(Yu,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)t.box(4016470,0,.046,o*.032,.174,.006,.027,.33),t.box(Zu,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){t.box(x4,o*.114,.04,0,.031,.003,.208);for(let a of[-.084,.084]){let l=o*.127;t.bar(ap,.014,[l,.04,a],[l,.043,a],12),t.bar(Zu,.009,[l,.043,a],[l,.05,a],6),t.bar(Yu,.004,[l,.05,a],[l,.0505,a],6)}for(let a=-1;a<=1;a++)t.box(16687665,o*.114,.043,.018*a,.028,.002,.008,0,-.36*o)}let r=t.finish(i);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let a=r.clone();a.geometry=r.geometry.clone();let{position:l,color:c}=a.geometry.attributes;for(let u=0;u<l.count;u++){let f=l.getX(u),m=l.getZ(u),h=Be((f-m*.63-.015)/.19,0,1),g=Be((-.04-f-m*.37)/.12,0,1),v=1-o*(.22+.47*h+.2*g);l.setXYZ(u,f-o*.045*h,l.getY(u)+o*(.132*h-.016*g),m+.014*o*h),c.setXYZ(u,c.getX(u)*v,c.getY(u)*v*v,c.getZ(u)*v*v)}a.geometry.computeVertexNormals(),s.push(a)}return{skins:s,coreMesh:n}}var y4;function eg(i){let{skins:e,coreMesh:t}=y4??=v4(),n=[],r=new pn,s=new pn,o=new W,a=new W,l=new _n(.116,.006,.011),c=new Xs(.193,.199,40).rotateX(-jm/2),u=new _n(.026,.011,.187),f=new _n(.056,.023,.103),m=new _t({color:Zu,metalness:.65,roughness:.31});for(let d=0;d<3;d++)for(let _ of[!1,!0]){let M=d-1,x=new Rt,y=e[0].clone();x.name=(_?"Tail guard ":"Hood armor ")+d;let b=new Bt({color:5701083}),E=new ot(l,b);E.position.set(0,.025,.111);let T=_?null:new ot(c,b);T&&(T.position.y=.088,x.add(T)),x.add(t.clone(),y,E);let w=[-1,1].map(A=>{let I=new ot(u,m);return I.position.set(.11*A,.032,0),I.rotation.y=.22*A,x.add(I),I});i.add(x);let S=[];for(let A=0;A<4;A++){let I=A?new ot(f,m):e[3].clone();I.visible=!1,I.scale.copy(x.scale),i.add(I),S.push({mesh:I,velocity:new W,origin:new W,born:-10})}n.push({i:d,rear:_,anchor:x,lid:y,led:E,halo:T,clamps:w,signal:b,debris:S,side:M||(_?1:-1),prior:null,change:-10,repair:!1})}function h(d,_,M,x){let{anchor:y,side:b,rear:E,debris:T}=d;for(let w=x?0:1;w<T.length;w++){let S=T[w];S.born=M,S.origin.copy(y.position).applyQuaternion(r).add(o),S.velocity.set(b*(E?1.74:3.14)*(1+.53*w),E?5.2+w*.84:8.5+w*.76,(E?5:3)+w*.7),S.velocity.applyQuaternion(r),S.velocity.x+=_.vx+op(_.yaw)*_.v*.69,S.velocity.y+=_.vy,S.velocity.z-=Km(_.yaw)*_.v*.69}}function g(d,_){let M=d.clock;o.set(_.x,_.y,-_.s),r.setFromEuler(v.set(_.pitch,-_.yaw,_.roll,"YXZ")),s.copy(r).invert();for(let x of n){let{i:y,side:b,rear:E,anchor:T,lid:w,led:S,halo:A,signal:I,prior:C}=x,R=d.damage[y],F=Qm(R);C!==null&&R!==C&&(x.change=M,x.repair=R<C,R>C&&Qm(C)<F&&F>=2&&h(x,_,M,F===4)),x.prior=R;let U=M-x.change,V=Be(1-U/.21,0,1),O=F===3;if(w.visible=F!==4,w.visible){w.geometry=e[F].geometry;let G=O?(.064+.044*Math.min(1,_.v/40))*op(M*32+y):0;w.rotation.z=b*(G+F*.014+V*.081*Km(U*52)),w.rotation.x=O?-.101+G:0,w.position.y=(O?.025:F*.003)+V*.018,w.scale.x=b}let Q=Be(1-(R-24)/(y===1?12:8),0,1);for(let G of x.clamps)G.visible=F===4&&Q>0,G.visible&&(G.scale.z=Q,G.position.z=.093*(1-Q),G.position.y=.032+V*.016);let k=d.active&&d.panel===y;A&&(A.visible=k,A.scale.setScalar(1+V*.075)),S.position.y=F===4?.025:.054,I.color.setHex(V>.4?x.repair?9109423:16775340:k?16755481:F>1?16728085:F?16757832:5629183),F>1&&!k&&I.color.multiplyScalar(.66+.34*op(14*M));for(let G=0;G<x.debris.length;G++){let{mesh:q,origin:Z,velocity:ne,born:K}=x.debris[G],H=M-K;if(q.visible=H>=0&&H<1.72,!!q.visible){if(a.copy(Z).addScaledVector(ne,H),a.y-=7.2*H*H,a.y<Re(a.x,-a.z)){q.visible=!1;continue}q.position.copy(a).sub(o).applyQuaternion(s),q.rotation.set(T.rotation.x+H*(10+3*G),b*H*5,H*b*(8+G))}}}}let v=new Un;function p(d=3,_=2){let{points:M,size:x,angle:y,tail:b}=Er(d,_),[E,T,w,S,A,I,C]=b;for(let{i:R,rear:F,anchor:U,debris:V}of n){let O=R-1;F?(U.position.set(O*E,O?T:S,O?w:A),U.rotation.set(jm/2,O*.085,0,"YXZ"),U.scale.set(O?I:I*1.116,1.3,O?C:C*1.19)):(U.position.set(...M[R]),U.rotation.x=(O?-.088:-.173)-y,U.scale.setScalar(x));for(let Q of V)Q.mesh.scale.copy(U.scale)}for(let R of n){R.prior=null,R.change=-10;for(let F of R.debris)F.mesh.visible=!1,F.born=-10}}return{reset:p,update:g}}function _4(i,e=3,t=2){let n=i.children[0],r=n.getObjectByName("Hood cradle");if(!r)return;let s=n.getObjectByName(t===2?"Siege launcher":"Heavy receiver");if(!s)return;let o=s.parent,a=Er(e,t).roof;return r.userData.pivotY??=o.position.y,r.position.set(0,a-r.userData.pivotY,.62),o.position.set(0,a,.62),s}function tg(i=qu){let e=new Rt,t=i(),n=eg(e),r=new Rt;e.name="Repair deck",r.add(t.group),e.add(r);let s=[[-.13,-.34],...qn.map(([h,g])=>[h-.038,g+.36])],o,a,l,c;function u(h,g=3,v=2){o=_4(h,g,v),a=Er(g,v),l=g===3&&v===2,c=g===0,s[0][1]=l?-.34:g===3&&(v===0||v===3)?-.56:-.79,r.position.set(...a.offset),r.rotation.x=-a.angle,r.scale.setScalar(a.size),n.reset(g,v),h.children[0].add(e),e.visible=!1}function f(h,g,v=!0){if(o&&(o.visible=!0),e.visible=v&&!g.out&&!g.reboot,!e.visible||(t.group.visible=h.active&&!g.done,n.update(h,g),!t.group.visible))return;let{panel:p,elapsed:d,travel:_,hit:M,from:x}=h,[y,b]=s[x+1],[E,T]=s[p+1],w=E-y,S=T-b,A=_*_*(3-2*_),I=y+w*A,C=b+S*A;t.group.position.set(I,Ba(I,C),C),t.update(d,M,!1,_<1?1:0,0,{progress:_,dx:w,dz:S})}function m(h,g,v,p){o&&(o.visible=!1);let d=Be((1.32-v)/.9,0,1),_=1-Be(p/.72,0,1),M=t.group.position.x*(.06+.94*d)+.1*(1-d);h.position.set(M,1.78+.04*_,-.25-(l?.18:.045)*_),r.localToWorld(h.position);let x=a.angle+(c?.074:0);g.set(M,1.78+.04*_-2.74+.64*_+a.angle*3.4,-10.25-(l?.18:.045)*_),r.localToWorld(g),c&&(e.worldToLocal(h.position),h.position.z=-.68,e.localToWorld(h.position)),h.fov=69+20*d+5*_+x*24}return{attach:u,detach(){o&&(o.visible=!0),o=null,e.removeFromParent()},update:f,view:m}}var{min:ic,max:b4,abs:lp,sin:Ju,cos:M4,hypot:w4,random:pi}=Math;function S4(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),m=l-u,h=c-f;m=m*m*(3-2*m),h=h*h*(3-2*h);let g=u&255,v=u+1&255,p=(f&255)*256,d=(f+1&255)*256;return(s[p+g]*(1-m)+s[p+v]*m)*(1-h)+(s[d+g]*(1-m)+s[d+v]*m)*h}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,m=0,h=.77,g=2*u+o(u*3,f*3)*.62,v=2*f+o(f*3,u*3)*.62;for(let _=0;_<6;_++){m+=h*(o(g+23,v+16)-.5),h*=.57;let M=g;g=g*1.61-v*1.23,v=M*1.23+v*1.61}let p=u*u+f*f,d=b4(0,1-p);t[l*256+c]=Be((d+m*.92-.19)*d*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Be(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Be(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new rn(e,256,256);return a.magFilter=Nt,a.minFilter=sn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function ng(i,e,t){let n=t?9e3:1900,r=t?new mt:new mn,s=t?vt:qt,o=new s(new Float32Array(n*4),4).setUsage(Mt),a=new s(new Float32Array(n*4),4).setUsage(Mt),l=new s(new Float32Array(n*4),4).setUsage(Mt);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new vt(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new ct([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new yt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new Br(r,c):new ot(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,m=0;return{add(h,g,v,p,d,_,M,x,y,b,E){let T=f++%n;o.setXYZW(T,h,g,-v,e.clock.value-E),a.setXYZW(T,p,d,_,M),l.setXYZW(T,t?pi()**.68:pi(),x,y,b),m++},update(){if(!m)return;let h=ic(n,f);t?r.setDrawRange(0,h):r.instanceCount=h;for(let g of[o,a,l])g.needsUpdate=!0;m=0},clear(){f=m=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function T4(i,e){let n=new mt,r=new Uint16Array(2200*6),s=new vt(new Float32Array(2200*12),3).setUsage(Mt),o=new vt(new Float32Array(2200*16),4).setUsage(Mt);for(let m=0;m<2200;m++){let h=m*4;r.set([h,h+1,h+2,h+2,h+1,h+3],m*6)}n.setIndex(new vt(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new yt({transparent:!0,uniforms:e,depthWrite:!1,side:wt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new ot(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(m,h,g,v){let p=h.x+g*.302*h.cy,d=h.s-g*.302*h.sy;s.setXYZ(m,p,Re(p,d)+.023,-d),o.setXYZW(m,g,h.travel,e.clock.value,v)}return{add(m,h,g){let v=c++%2200*4;f(v,m,-1,g),f(v+1,m,1,g),f(v+2,h,-1,g),f(v+3,h,1,g),u=!0},update(){u&&(n.setDrawRange(0,ic(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function ig(i){let e={cloud:{value:S4()},clock:{value:0},px:{value:720},pace:{value:new W},sun:{value:new W(42,29,-33).normalize()}},t=ng(i,e,!1),n=ng(i,e,!0),r=T4(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,m,h,g,v=f.i===0){if(m<=0)return;let p=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let d=Ju(f.yaw),_=M4(f.yaw),M=f.model===1||f.model===3?1.37:1.327;v&&e.pace.value.set(f.vx,f.vy,-f.v*_);let x=Be((lp(f.x-pt(f.s))-tn(f.s)+2)/4,0,1),y=Be((f.vx-f.v*d)/6,-1,1),b=Be(lp(y)+lp(f.steer)*.42,0,1.35),T=Be(f.v/46,0,1.19)*(.86+x*.64+f.boost*.33+b*.44)*(1-Ui(f.s)*.66);for(let w=0;w<4;w++){let S=g?.[w],A=f.i*4+w,I=S?.d??(w<2?-1:1),C=S?.z??(w%2?M:-M),R=C>0,F=S?.contact,U=F?.x??f.x+I*.93*_-C*d,V=F?.s??f.s-C*_-I*.93*d,O=F?.y??Re(U,V),Q=F?.load??1;if((F?F.gap>.052||Q<=0:f.y-C*Ju(f.pitch)+I*.93*Ju(f.roll)-O>.237)||f.v<1.6&&!p){s[A]=null;continue}let G=s[A],q=G?w4(V-G.s,U-G.x):0;(q>9||G&&V<G.s)&&(G=null);let Z=G?G.travel+q:0,ne=(p||!G&&(f.land>.135||Q>1.48))&&e.clock.value-(a[A]??-1)>.16;ne&&(a[A]=e.clock.value);let K=s[A]={x:U,s:V,sy:d,cy:_,travel:Z,y:O},H=Be(.42+.58*Q+.21*I*y,.33,1.38);G&&q>.002&&r.add(G,K,(R?.84:.34)*(.78+x*.29+b*.21)*H);let B=(G?q:ic(f.v*m,.6))*H,oe=ic(1.65,(R?1:.56)*T*H),de=Math.floor(pi()+B*(v?7.6:h?2.9:1.17)*(R?1:.42)+(ne?v?18:h?9:4:0)),Me=h?Math.floor(pi()+B*(v?68:7)*(R?1:.24)*(1+b*.33)+(ne?v?138:39:0)):0;for(let Pe=0;Pe<de+Me;Pe++){let pe=Pe>=de,P=pe||pi()<(v?.71:R?.52:.37),ce=G&&!ne?pi():0,_e=(pi()-.5)*.36,Te=U+(G?(G.x-U)*ce:0)+_e*_,ge=V+(G?(G.s-V)*ce:0)-_e*d,Fe=O+(G?(G.y-O)*ce:0),Le=pi(),Ee=(ne?1.85:.5+oe)*(.32+.68*Le),st=P?(.17+.38*Le)*f.v:0,Oe=(I*(R?3.2:3.85)+(pi()-.5)*4.2+y*2.9)*Ee,z=(R?pi()*6:pi()*4-6)*Ee-st,L=Oe*_-z*d,ee=Oe*d+z*_,X=(pe?5.14:P?4.2:3.25)*Ee+st*Ju(f.pitch),re=pe?.23+.39*Le:P?.29+.31*Le:1.28+pi()*.84,$=pe?.007+.025*pi()**3:(P?.62:1.27)*(.64+pi()*.66)*(ne?1.38:1),ve=pe?.91:(P?.81:v?.263:.323)*ic(1.2,oe+.14)*(h?1:1.18);(pe?n:t).add(Te,Fe+.095,ge,L,X,ee,re,$,ve,+P,(ne?0:ce-1)*m)}}}return{cloud:e.cloud.value,emit:u,clear:c,update(f,m){l||(l=i.children.find(h=>h.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=m,t.update(),n.update(),r.update()}}}var{PI:cp,sin:Ts,cos:rc,abs:Oa,random:A4,max:es,min:sc}=Math,rg=W;function E4(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new Fn(t);return n.colorSpace=$t,n}function C4(i){let e={value:0},t=new Ys().load("sky.webp",s=>{e.value=1;let o=document.createElement("canvas");o.width=1024,o.height=512;let a=o.getContext("2d");a.drawImage(s.image,0,0,1024,301);let l=a.createRadialGradient(660,176,1,660,176,58);l.addColorStop(0,"#fffdea"),l.addColorStop(.17,"#fff4d6cd"),l.addColorStop(1,"#fff4d600"),a.fillStyle=l,a.fillRect(600,116,120,120);let c=a.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),a.fillStyle=c,a.fillRect(0,252,1024,260);let u=new Fn(o);u.mapping=ta,u.colorSpace=$t,i.environmentIntensity=.24,i.environment=u});t.colorSpace=$t,t.wrapS=dr;let n=new yt({side:Vn,depthWrite:!1,uniforms:{loaded:e,photo:{value:t},beach:{value:0}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;uniform float beach,loaded;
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
 }`}),r=new ot(new En(1120,44,28),n);return r.renderOrder=-10,r.frustumCulled=!1,i.add(r),r}function R4(i){let e=new Ws(1,1,xr),t=new Ni(1,1,{depthTexture:e,samples:0,colorSpace:$t}),n=new Zo,r=new Js(-1,1,1,-1,0,1),s={bank:{value:new kt},sandField:{value:L1()},fastLens:{value:!1},frame:{value:t.texture},depthMap:{value:e},px:{value:new Ke},focal:{value:0},motion:{value:0},seed:{value:0}},o=new yt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
 uniform vec2 px;
 uniform float focal;
 uniform bool fastLens;
 ${U1}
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
 }`});n.add(new ot(new Dt(2,2),o));let a=D1(n,e);return(l,c,u,f,m,h,g,v,p,d)=>{s.fastLens.value=g;let _=s.bank.value;m?_.set(m.age,m.direction*c.aspect,h,m.strength):_.w=0;let{width:M,height:x}=i.domElement,y=g||M*x>36e5?0:sc(2,i.capabilities?.maxSamples||0);t.samples!==y&&(t.dispose(),t.samples=y),t.setSize(M,x),s.px.value.set(1/M,1/x),s.focal.value=.5*x*c.projectionMatrix.elements[5],s.motion.value=u,s.seed.value=f%13,i.setRenderTarget(t),i.render(l,c),a(c,m,v,p,d,M,x),i.setRenderTarget(null),i.render(n,r)}}function sg(i,e,t=null){let n=new Zo,r=new kn(63,1,.14,1500),s=C4(n),o=$1(n),a=Xm(n),l=ig(n),c=Hm(n),u=t?null:B1(n,l.cloud),f=K1(n),m=em(n),h=tm(n),g=im(n),v=V1(n);n.fog=new gl(16766629,.00345);let p=new Tl(16771271,3.2);n.add(p,p.target,new Sl(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=Al,p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),p.shadow.normalBias=.014,p.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let d=E4(64,G=>{let q=G.createRadialGradient(32,32,1,32,32,32);q.addColorStop(0,"#fff"),q.addColorStop(.55,"#ffffffb0"),q.addColorStop(1,"#ffffff00"),G.fillStyle=q,G.fillRect(0,0,64,64)}),_=new bn(new Dt(1,1).rotateX(-cp/2),new Bt({map:d,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),M=new Vt;_.frustumCulled=!1,_.instanceMatrix.setUsage(Mt),_.renderOrder=-1,n.add(_);let x=R4(e),y=Gm(n),b=[],E=0,T=0,w=0,S=1,A=Ru(),I=!!globalThis.matchMedia?.("(pointer: coarse)").matches,C=I?1024:2048;p.shadow.mapSize.setScalar(C);let R=[],F=!1,U;function V(G,q=0,Z=!1){S=1,A.reset(),Z!==F&&(F=Z,p.shadow.mapSize.setScalar(sc(e.capabilities.maxTextureSize,Z?4096:C)),p.shadow.map?.dispose(),p.shadow.map=null);for(let ne of R)ne.bay.detach(),ne.steam.detach();for(let ne of b)n.remove(ne.group,ne.shade),ne.shade.geometry.dispose(),ne.shade.material.dispose(),ne.dispose?.();if(y.reset(),l.clear(),w=T=E=0,b=G.list.map(ne=>{let K=Dm(ne.model,ne.i===q,ne.i===q?ne.shockColor:null,G.series||0,!!t&&ne.i===q);return K.shade=new ot(new Dt(3.8,5.85,5,8).rotateX(-cp/2),new Bt({color:4661526,map:d,depthWrite:!1,transparent:!0})),n.add(K.group,K.shade),K}),G.service){let ne=1;for(let K of G.list){if(!(G.services?.[K.i]??(K.i===q?G.service:null)))continue;let B=b[K.i],oe=K.i===q?0:ne++,de=R[oe]??={bay:tg(oe?Jm:void 0),steam:qm()};de.bay.attach(B.group,G.series,K.model),de.steam.attach(B.group,G.series,K.model),B.crew=de}U=R[0].bay}}let O=new rg,Q=new rg;function k(G,q,Z,ne,K=null){let H=innerWidth,B=innerHeight,oe=sc(3840/H,2160/B,(e.capabilities.maxTextureSize||4096)/es(H,B)),de=F||K?.capture?oe:sc(es(1,devicePixelRatio),oe,I?Math.sqrt(13e5/(H*B)):1/0)*S;(e.domElement.width!==Math.floor(H*de)||e.domElement.height!==Math.floor(B*de))&&e.setDrawingBufferSize(H,B,de);let Me=!!G.beach;s.material.uniforms.beach.value=+Me,n.fog.color.setHex(Me?13952747:16766629),o(q.s,q.x,Me,G.t),t||(u(q.s,G.t,Me),a(G,q,Z),f(q.s,Me,G),m(G,q,Z)),c(G,q,Z);let Pe=q.y,pe=q.s,P=q.x;p.position.set(P+42,Pe+29,-pe-33),p.target.position.set(P,Pe,-pe),y.step(G,q,b,Z),_.count=0;for(let Oe of G.list){let z=b[Oe.i];if(z.group.visible=z.shade.visible=!Oe.out&&Oa(Oe.s-pe)<290&&Oa(Oe.x-P)<290&&(!Oe.done||Oe===q),Oe.reboot||Oe.out){z.group.visible=z.shade.visible=!1,y.tumble(Oe,z,Z);continue}if(!z.group.visible)continue;if(z.update(Oe,Z,G.t),z.crew){let $=G.services?.[Oe.i]??G.service,ve=Oe===q||(Oe.x-P)**2+(Oe.s-pe)**2<1764;z.crew.bay.update($,Oe,ve),z.crew.steam.update($,Oe,Oe===q&&!K&&ne===0&&$.active)}let L=Re(Oe.x,Oe.s),ee=z.shade.geometry.attributes.position,X=Ts(Oe.yaw),re=rc(Oe.yaw);for(let $=0;$<ee.count;$++){let ve=ee.getX($),be=ee.getZ($);ee.setY($,Re(Oe.x+ve*re-be*X,Oe.s-ve*X-be*re)-L)}if(ee.needsUpdate=!0,z.shade.position.set(Oe.x,L+.048,-Oe.s),z.shade.rotation.y=-Oe.yaw,z.shade.material.opacity=.73/(1+es(0,Oe.y-L)*2.5),Oa(Oe.s-pe)<50)for(let $ of z.tires){let ve=$.contact;if(!ve||ve.gap>.22)continue;let be=Math.sqrt(1-ve.gap/.22)*(.86+.14*sc(ve.load,1.6));M.position.set(ve.x,ve.y+.035,-ve.s);let Ae=Math.atan2(Re(ve.x,ve.s+.38)-Re(ve.x,ve.s-.38),.76),j=Math.atan2(Re(ve.x+.27,ve.s)-Re(ve.x-.27,ve.s),.54);M.rotation.set(Ae,-Oe.yaw-($.z<0?Oe.steer*.37:0),j,"XZY"),M.scale.set(.69*be,1,.91*be),M.updateMatrix(),_.setMatrixAt(_.count++,M.matrix)}Oa(Oe.s-pe)<130&&Oa(Oe.x-P)<130&&(!Me||Oe.x-pt(Oe.s)<xi(Oe.s,G.t))&&l.emit(Oe,Z,Oa(Oe.s-pe)<24,z.tires,Oe===q)}let ce=Me?ua(G,q,b):[];h(q.s,G.t,Me,ce),v(ce,G.t),g(G,q,Z,Me,ce),_.instanceMatrix.needsUpdate=!0,l.update(Z,B*de*.89);let _e=1-Math.exp(-Z*7);w+=(q.yaw*.78+Math.atan2(q.vx,Math.max(q.v,4))*.13-w)*(1-Math.exp(-Z*11));let Te=Be((q.v-10)/55,0,1);E+=(q.boost-E)*_e;let ge=ne===1?13.1:ne===4?7.35+.49*Te+.4*E:10.36+.48*Te+.29*E,Fe=ne===1?6.07:ne===4?2.83+.25*Te:3.98+.32*Te,Le=.091*y.shake+.049*q.hit+.034*q.land;if(K){let Oe=K.angle-q.yaw,z=K.dist*Math.cos(K.elev),L=P+z*Ts(Oe),ee=pe-z*rc(Oe);r.position.set(L,es(Pe+1.05+K.dist*Ts(K.elev),Re(L,ee)+.22),-ee),K.crew&&G.services[q.i].active?O.set(P+Math.sin(q.yaw)*1.24,Pe+1.27,-pe-Math.cos(q.yaw)*1.24):O.set(P,Pe+1.03,-pe)}else if(ne===2)r.position.set(P+8.93,Pe+1.33,-pe+3.2+2.8*Ts(G.t*1.12)),r.position.y=es(r.position.y,Re(r.position.x,-r.position.z)+.32),O.set(P,Pe+1.03,-pe+.55);else if(ne===3){let Oe=Be(G.t/5.8,0,1),z=12+Ts(cp*Oe)*4;r.position.set(P-z,es(Re(P-z,pe+18-35*Oe)+1.5,Pe+1.45),-pe-18+35*Oe),O.set(P,Pe+1.02,-pe-.47)}else{let Oe=P-ge*Ts(w),z=pe-ge*rc(w),L=es(Pe+Fe+.16*E,Re(Oe,z)+1.34);for(let X=2;X<6;X++){let re=X/6,$=Re(P+re*(Oe-P),pe+re*(z-pe));L=es(L,Pe+1+($+.48-Pe-1)/re)}r.position.set(Oe,L,-z);let ee=Re(P+Ts(w)*14,pe+14*rc(w))-Re(P,pe);T+=(Be(ee*.52,-1.12,1.07)-T)*_e,O.set(P+Ts(w)*11,Pe+1.28+T-es(0,L-Pe-Fe-.16*E)*11/ge,-pe-11*rc(w))}K||y.follow(q,r,O),K||(r.position.y+=Le*(A4()-.5)*4),r.fov=K?34:ne===3?23:ne===2?40:(ne===1?64:ne===4?54:58)+Te*8.5+E*5.5,!K&&ne===0&&G.service?.active&&!q.out&&!q.done&&!q.reboot&&U.view(r,O,H/B,G.service.elapsed),t&&(r.aspect=H/B,t.view(r,O,b[0].group,Z)),r.aspect=H/B,r.updateProjectionMatrix(),r.lookAt(O),!K&&!t&&r.rotateZ(-q.steer*.022),s.position.copy(r.position),y.update(Z,r);let Ee=!t&&bu(G),st=!K&&!F&&(I||S<=.72);if(Ee||!st){let Oe=Math.hypot(r.position.x-P,r.position.y-Pe-.96,r.position.z+pe);x(n,r,K||ne===2||ne===3?0:Te*Te*.009+E*.024,G.t,Ee,Oe,st,G,q,b)}else e.render(n,r);!F&&!K&&(S=A.sample(Z))}return{quality:!0,canvas:e.domElement,reset:V,replay(){w=T=E=0,y.reset(),l.clear()},draw:k,project(G){return Q.set(G.x,G.y+3,-G.s).project(r),Q.z<1&&Q.z>0?[(Q.x+1)*innerWidth/2,(1-Q.y)*innerHeight/2]:null}}}function og(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=qn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),m=Math.sin(e.pitch);function h(_,M){_-=e.x,M-=e.z;let x=u*_+c*M,y=c*_-u*M+.065,b=.51+e.bob,E=y*f+b*m;return[o*.5*E+l*x,a*.5*E+l*(b*f-y*m),0,E]}let g=h(-1.215,-2.16),v=(_,M)=>h(_-1.215,M-2.16).map((x,y)=>x-g[y]),p=[...v(.0025,0),...v(0,.0025),0,0,1,0,...g];t.style.transform="matrix3d("+p.join(",")+")",e.marks=qn.map(([_,M],x)=>{r[x].className=e.fix[x]===3?"fixed":x===e.target?"hot":"";let[y,b,,E]=h(_,M);return[100*y/E/o,100*b/E/a,E<.01?2:.5]});let d=Math.round(e.hit*11);return n.style.backgroundPosition=d%3*50+"% "+Math.floor(d/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}function ag(i){let e,t,n,r,a=l=>(l=Math.max(0,Math.min(1,l)),l*l*(3-2*l));return(l,c,u)=>{if(e||(e=document.createElement("canvas"),e.width=192,e.height=108,t=e.getContext("2d"),n=t.createImageData(192,108)),r===l){i.drawImage(e,0,0,c,u);return}r=l;let{age:f,direction:m,strength:h}=l,g=Mu(),v=n.data,p=Math.min(1,3.3*h),d=(_,M)=>g[((M&255)<<8)+(_&255)]/255;for(let _=0,M=0;_<108;_++){let x=_/108;for(let y=0;y<192;y++,M+=4){let b=(y/192-.5)*m,E=d(256*b-f*42,2*_-f*12),T=d(202*b-f*93,4*_+E*54+f*17),w=E*.63+T*.37,S=.38+w*.68-x*.43,A=f-1.09-1.7*b-Math.abs(x-.47)*.66+(w-.5)*1.1;v[M]=149+98*S,v[M+1]=87+116*S,v[M+2]=43+102*S,v[M+3]=(213+40*w)*p*a((A+.69)/1.3)*a((7.12-A)/1.55)}}t.putImageData(n,0,0),i.drawImage(e,0,0,c,u)}}function lg(i,e){return t=>{let n=e(t.x,t.y,t.s);if(!n)return;let[r,s,o]=n;if(o>250||r<-o*6||r>i.canvas.width+6*o)return;let{kind:a,spin:l,w:c,h:u,base:f}=t;if(i.save(),i.globalAlpha*=t.alpha,i.translate(r,s),a==="dust"){i.scale(c*o,u*o);let m=i.createRadialGradient(0,0,.015,0,0,.5);m.addColorStop(0,"#ffe3bc"),m.addColorStop(.42,"#eeb268aa"),m.addColorStop(1,"#d88d3e00"),i.fillStyle=m,i.fillRect(-.5,-.5,1,1),i.translate(.13*Math.cos(f),.17*Math.sin(f)),i.scale(.7,.87),i.fillRect(-.5,-.5,1,1)}else if(a!=="tape"&&(i.fillStyle="#34190f55",i.beginPath(),i.ellipse(0,(t.y-f)*o,c*o,.25*c*o,0,0,Math.PI*2),i.fill()),i.rotate(a==="tape"?.45*Math.sin(l):l),a==="brush"){let m=c*o;i.lineWidth=Math.min(1.9,.68+m*.018);for(let h=0;h<2;h++){i.strokeStyle=h?"#916036":"#4c2915",i.beginPath();for(let g=h;g<34;g+=2){let v=g*1.85,p=m*Math.cos(v),d=m*Math.sin(v);i.moveTo(.17*p,.17*d),i.lineTo(.64*p-.21*d,.64*d+.21*p),i.lineTo(p,d),i.lineTo(.83*p-.28*d,.83*d+.28*p)}i.stroke()}}else i.fillStyle=a==="can"?"#605249":"#d66819",i.fillRect(-c*o*.5,-u*o*.5,c*o,u*o),a==="can"&&(i.fillStyle="#d5ac77",i.fillRect(-c*o*.5,-u*o*.5,c*o,u*o*.21));i.restore()}}var{sin:Ei,cos:fp,min:za,max:oc,floor:ac}=Math;function Qn(i){let e=Ei(i*39.719)*24318.57;return e-ac(e)}var up=(i,e,t)=>i+(e-i)*t;function cg(i){let e,t,n,r,s,o=null,a=[],l=[];function c(v,p,d,_,M){e=d,t=_,n=M,r=v.t,s=p,o=null,a=ua(v,p).filter(x=>x.local||x.s>=p.s-1&&x.s<=p.s+47),l=a.filter(x=>x.front);for(let x of l)x.row=v.list[x.i].s;l.sort((x,y)=>x.row-y.row)}function u(v){let p=xi(v,r);return e(pt(v)+p,_o(v,r),v)}function f(v,p){for(m(v,p);l.length&&l[l.length-1].row>=v;)h(l.pop())}function m(v,p){let d=o?.s===p?o.point:u(p),_=u(v);if(o={point:_,s:v},!_||!d)return;let[M,x,y]=_,[b,E,T]=d;if(za(M,b)>t+2*y||za(x,E)>n+3||oc(x,E)<-3)return;let w=v-s.s,S=(y+T)*.5,A=(M+b)*.5,I="#176687";if(w>162)I="#6ba1b1";else if(x-E>6&&y>T&&i.createConicGradient&&A+45*S>0){let G=M-y*(M-b)/(y-T),q=x-y*(x-E)/(y-T),Z=i.createConicGradient(0,G,q),ne=(K,H)=>Z.addColorStop(Math.atan2(x-q,M+K*y-G)/(2*Math.PI),H);ne(45,"#155e82"),ne(22,"#157d9e"),ne(13,"#1b9ba9"),ne(8,"#20acae"),ne(4,"#64bdb7"),ne(2,"#7ec4bb"),ne(0,"#c4cab1"),I=Z}else if(A+45*S>0){let G=i.createLinearGradient(A,0,A+45*S,0);G.addColorStop(0,"#c4cab1"),G.addColorStop(.046,"#7ec4bb"),G.addColorStop(.18,"#20acae"),G.addColorStop(.49,"#157d9e"),G.addColorStop(1,"#155e82"),I=G}i.beginPath(),i.moveTo(M,x+1.2),i.lineTo(b,E-1.2),i.lineTo(t+1,E-1.2),i.lineTo(t+1,x+1.2),i.fillStyle=I,i.fill(),w>32&&w<=162&&(i.fillStyle="rgba(138,185,192,"+(w-32)/130*.74+")",i.fill());let C=za(.42,oc(0,x-E)*.3),R=C/oc(.001,x-E),F=x+C,U=E-C;function V(G,q,Z,ne,K){let H=M+y*G,B=b+T*q;if(za(H,B)>t||oc(H+Z*y,B+ne*T)<0)return;let oe=H+(H-B)*R,de=B-(H-B)*R;i.beginPath(),i.moveTo(oe,F),i.lineTo(de,U),i.lineTo(de+ne*T+.5,U),i.lineTo(oe+Z*y+.5,F),i.fillStyle=K,i.fill()}let O=G=>.082*Ei(G*1.82+r*2.16)+.054*Ei(G*3.83-r*1.28),Q=O(v),k=O(p);if(V(Q,k,.64+.25*Ei(.9*v+r),.64+.25*Ei(.9*p+r),"#e9fff9a1"),V(Q-.07,k-.07,.13,.13,"#fcfffff2"),!(w>150)){for(let G=0;G<2;G++){let q=(r*.146+G*.5)%1,Z=(1-q)*22,ne=oe=>Z+.42*Ei(oe*.44+r+G)+.95*fp(oe*.19-r*.57+G)+.13*Ei(oe*1.37-r),K=ne(v),H=ne(p),B=za(1,q*6,(1-q)*8);V(K,H,1.04,1.04,"rgba(7,82,109,"+.46*B+")"),V(K-.36,H-.36,.82,.82,"rgba(197,247,238,"+.62*B+")"),V(K-.13,H-.13,.18+.22*Qn(v),.18+.22*Qn(p),"rgba(255,255,255,"+.87*B+")")}if(!(w>62)){i.beginPath();for(let G=0;G<(w<18?18:7);G++){let q=v*23+G,Z=Qn(q+7)*1.67,ne=Qn(q-5),K=up(y,T,ne),H=up(M,b,ne)+K*(G%3?Z:.46+Qn(q+2)*22);if(H<0||H>t)continue;let B=up(x,E,ne)+Ei(q+3*r)*K*.035;i.rect(H,B,.8+K*(.04+Qn(q*.32)*.23),.55+K*.021)}i.fillStyle="#f8ffff9f",i.fill()}}}function h(v){let{x:p,y:d,s:_,side:M,power:x,dx:y,ds:b,local:E}=v,T=e(p,d,_);if(!T||T[0]<-4*T[2]||T[0]>t+4*T[2]||T[1]<0)return;let w=E?26:9,S=[],A=[],I=[],C=[];for(let F=0;F<=w;F++){let U=F/w,V=U*U,O=.51-(1.07+x*.76)*V,Q=M*(-.18+U*(1.16+1.41*x)),k=e(p+b*Q+y*O,d,_-y*Q+b*O);if(!k)return;let[G,q,Z]=k,ne=Math.pow(Ei(U*Math.PI),.74),K=Ei(21*U-r*11+v.k)*.029+Ei(53*U-16*r)*.018,H=x*Z*ne*(.82-.53*V+K),B=M*H*.35;A.push([G+B,q+H*.2]),I.push([G,q]),S.push([G+B,q-H]),C.push([G+B*.55,q-H*(.66+.12*fp(U*37-r*12))])}function R(F,U,V){i.beginPath(),i.moveTo(...F[0]);for(let O=1;O<=w;O++)i.lineTo(...F[O]);for(let O=w;O>=0;O--)i.lineTo(...U[O]);i.fillStyle=V,i.fill()}if(R(A,S,"#0c596b8c"),R(I,S,"#69cccda8"),R(C,S,"#edffffba"),!!E){i.beginPath();for(let F=1;F<w;F++){let[U,V]=S[F],O=T[2];for(let Q=0;Q<3;Q++){let k=Qn(Q*w+F),G=.5+O*.035*k,q=Ei(r*14+k*16)*.6,Z=U+M*O*q*.14,ne=V+O*x*(Q*.12-q*.24);i.moveTo(Z+G,ne),i.arc(Z,ne,G,0,2*Math.PI)}}i.fillStyle="#ffffff9f",i.fill()}}function g(v,p,d){if(!(!e||d<=0))for(let _ of a){let{x:M,y:x,s:y,dx:b,ds:E,power:T,side:w,front:S,local:A,speed:I}=_,C=T*(S?1:.76),R=A?S?62:40:13,F=za(S?3:4.2,.12*I),U=e(M,x,y);if(!(!U||U[0]<-5*U[2]||U[0]>t+5*U[2])){if(!S&&A)for(let V=0;V<3;V++){i.beginPath();for(let O=0;O<24;O++){let Q=y*.41+O*.38197,k=(Q-ac(Q)+V)*.333,G=O+ac(Q)-V+_.k*46,q=w*(.08+C*(k*(1.33+Qn(G))+.47*Qn(G+2))),Z=e(M+E*q-b*k*F,x+.05,y-b*q-E*k*F);if(!Z||Z[1]>n+18)continue;let ne=C*Z[2]*(.023+.055*Qn(G+3)),K=w*(.61+.28*Qn(G+11));i.moveTo(Z[0]+ne*2*fp(K),Z[1]+ne*2*Ei(K)),i.ellipse(Z[0],Z[1],ne*2,ne*.72,K,0,2*Math.PI)}i.fillStyle=["#e0fffec9","#cbf8f68f","#e7fffe4d"][V],i.fill()}for(let V=0;V<2;V++){i.beginPath();for(let O=V;O<R;O+=2){let Q=r*(2.6+Qn(O)*1.42)+O*.618+_.k*.31,k=Q-ac(Q),G=O*23+_.k*12+ac(Q)+_.i*41,q=w*(.12+C*(.34+2.4*Qn(G))*k),Z=(S?.41:.16)-F*k*(.51+.49*Qn(G+1)),ne=C*(S?.4:.12)+C*(.37+Qn(G+6))*k*(2.7-2.9*k),K=e(M+E*q+b*Z,x+ne,y-b*q+E*Z);if(!K)continue;let[H,B,oe]=K;if(H<0||H>t||B>n||B<0)continue;let de=oc(.43,oe*(1-k)*C*(V?.031:.098)*(.48+.62*Qn(G+3)));i.moveTo(H+de,B),i.arc(H,B,de,0,Math.PI*2)}i.fillStyle=V?"#ffffffcf":"#e5fafd70",i.fill()}}}}return{prepare:c,band:f,spray:g}}var{abs:As,cos:ts,sin:Pt,min:Wn,max:yn,PI:fr,random:Yi,floor:Tn}=Math,it="#10171d",dn="#37404a",Gt="#a6b0ac",ei="#fff4d4",Es="#ff4917",fg=Us.map(i=>"#"+i.color.toString(16).padStart(6,"0")),ti=i=>{let e=Pt(i*834.127)*6173.54;return e-Tn(e)},ug=["07","21","46","13","88"];function hg(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=N=>"#"+(N.shockColor??bo[uc[n][N.model]]).toString(16).padStart(6,"0");function o(N,ae){let Y=ae?1.06:1.23;l.drawImage(t,480*(n-1),280*(N.model+(ae?5:0)),480,280,-2.4*Y,-2.65*Y,4.8*Y,2.8*Y)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1}),c=lg(l,B),u=ag(l),f=cg(l),m=new Image;m.src="road-art.png";let h=!1,g=0;i.replaceChildren(a);let v,p,d,_,M,x,y,b=0,E=!1,T,w,S,A=(N,ae,Y,me,he)=>{l.fillStyle=N,l.fillRect(ae,Y,me,he)};function I(N,...ae){l.beginPath(),l.moveTo(ae[0],ae[1]);for(let Y=2;Y<ae.length;Y+=2)l.lineTo(ae[Y],ae[Y+1]);l.closePath(),l.fillStyle=N,l.fill()}function C(N,ae,...Y){l.beginPath(),l.moveTo(Y[0],Y[1]);for(let me=2;me<Y.length;me+=2)l.lineTo(Y[me],Y[me+1]);l.lineWidth=ae,l.strokeStyle=N,l.stroke()}function R(N,ae,Y,me,he=me){l.fillStyle=N,l.beginPath(),l.ellipse(ae,Y,me,he,0,0,2*fr),l.fill()}function F(N,ae,Y,me,he){l.save(),l.translate(ae,Y),l.scale(me/64,me/64),l.fillStyle=he,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(N,0,0),l.restore()}function U(N,ae,...Y){let me=l.createLinearGradient(0,N,0,ae);return Y.forEach((he,xe)=>me.addColorStop(xe/(Y.length-1),he)),me}function V(){let N=document.createElement("canvas");N.width=N.height=96;let ae=N.getContext("2d");for(let Y=0;Y<44;Y++){let me=27+Yi()*42,he=27+Yi()*42,xe=6+Yi()*21,we=ae.createRadialGradient(me,he,0,me,he,xe);we.addColorStop(0,"#ffedc048"),we.addColorStop(.6,"#ffcf8a20"),we.addColorStop(1,"#ee994400"),ae.fillStyle=we,ae.fillRect(me-xe,he-xe,xe*2,xe*2)}return N}let O=V(),Q=new Image;Q.src="sky.webp";let k=new Image,G=Ru(),q,Z,ne=1;k.onload=()=>{let N=document.createElement("canvas");N.width=N.height=512;let ae=N.getContext("2d");ae.drawImage(k,0,0,512,512);let Y=ae.getImageData(0,0,512,512);for(let he=0;he<Y.data.length;he+=4){let xe=127+(Y.data[he+1]-174)*2;Y.data[he]=Y.data[he+1]=Y.data[he+2]=xe}ae.putImageData(Y,0,0),q=l.createPattern(N,"repeat");let me=document.createElement("canvas");me.width=me.height=512;for(let he=0;he<Y.data.length;he+=4){let xe=Y.data[he]-127;Y.data[he]=Y.data[he+1]=Y.data[he+2]=xe<0?0:255,Y.data[he+3]=Math.min(120,Math.abs(xe)*1.45)}me.getContext("2d").putImageData(Y,0,0),Z=l.createPattern(me,"repeat")},k.src="sand.webp";function K(){A(U(-p*.1,y+p*.015,"#216da4","#6ab6d9","#cde8e7","#ffeac5"),0,0,v,p);let N=v*.73-d*b*.26,ae=y-.23*p,Y=l.createRadialGradient(N,ae,0,N,ae,p*.29);Y.addColorStop(0,"#ffffed"),Y.addColorStop(.13,"#fff5c882"),Y.addColorStop(1,"#ffeed000"),A(Y,0,0,v,p),R("#fffde7",N,ae,.034*p),A(U(y,y+.06*p,"#a1c9cf","#6ba1b1","#176687"),0,y,v,p);for(let me=0;me<3;me++){let he=v*(.61-me*.072)-d*b*.57;l.beginPath(),l.moveTo(0,y);for(let xe=0;xe<he+8;xe+=8){let we=(xe-he)/p,fe=we*11+T.s*(8e-4+me*5e-4)+me*2.8,nt=(.155-.03*me+.046*Pt(fe)+.021*Pt(fe*2.75)+.008*ts(fe*8)+.004*Pt(fe*15))*Be(-we*1.8,0,1);l.lineTo(xe,y-p*nt)}l.lineTo(he,y+p*.025),l.lineTo(0,y+p*.036),l.fillStyle=["#9daeb4","#827f87","#926c5b"][me],l.fill()}A(U(y-.1*p,y+.025*p,"#ffdfb500","#ffe5ba56"),0,y-.1*p,v,.125*p)}function H(){if(h&&!E)return K();if(A(U(-p*.07,y+p*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,v,p),Q.naturalWidth){let N=yn(v*1.62,p*2.9),ae=N*Q.naturalHeight/Q.naturalWidth,Y=E?.1+.04*Pt(T.s*.007):Be(.08+b*.32,-.46,.46);l.drawImage(Q,(v-N)*(.5+Y),y-.844*ae,N,ae)}for(let N=0;N<3;N++){l.beginPath(),l.moveTo(0,p);for(let ae=0;ae<v+32;ae+=32){let Y=ae/p+b*.83+(E?T.s*.007:T.x*.003);l.lineTo(ae,y+p*(.024*N+.023+.023*Pt(Y*6+N*5)+.013*Pt(Y*17+1.3*N)))}l.lineTo(v,p),l.fillStyle=["#da985e","#c18149","#e6a35c"][N],l.fill()}A(U(y-.13*p,y+.1*p,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*p,v,.23*p)}function B(N,ae,Y){if(E)return[v*.51+(Y-T.s)*w,S+(T.y-ae)*w,w];let me=Y-M;if(me<=.28)return null;let he=d/me;return[v*.5+(N-_)*he-d*b,y+(x-ae)*he,he]}function oe(N){return!T||N.s<T.s-2||N.s>T.s+240?null:B(N.x,N.y+2.91,N.s)?.slice(0,2)||null}function de(N){let ae=pt(N),Y=tn(N);for(let me of h?[-1]:[-1,1]){let he=ae+me*Y,[xe,we,fe]=B(he,Re(he,N),N);xe<-fe||xe>v+fe||(A(it,xe-.072*fe,we-1.8*fe,.144*fe,1.8*fe),A(ei,xe-.085*fe,we-1.56*fe,.17*fe,.38*fe),A(Es,xe-.085*fe,we-1.84*fe,.17*fe,.31*fe),N%48===0&&(A(it,xe-.04*fe,we-4.9*fe,.08*fe,3.46*fe),I(Es,xe,we-4.9*fe,xe+me*fe,we-4.75*fe,xe+me*fe,we-2.5*fe,xe,we-2.72*fe),I(ei,xe,we-4.26*fe,xe+me*fe,we-4.11*fe,xe+me*fe,we-3.46*fe,xe,we-3.61*fe)))}}function Me(N){let ae=pt(N),Y=tn(N)+1,[me,he,xe]=B(ae,Re(ae,N),N);l.save(),l.translate(me,he),l.scale(xe,xe),A(it,-Y-.48,-9.8,Y*2+.96,2.19),A(Es,-Y-.48,-7.76,Y*2+.96,.18);for(let we of[-1,1]){A(it,we*Y-.48,-9.8,.96,11);for(let fe=0;fe<5;fe++)A(Es,we*Y-.48,-7+fe*1.54,.96,.66);for(let fe=0;fe<7;fe++)for(let nt=0;nt<4;nt++)(fe+nt)%2&&A(ei,we*(Y-.5*fe)-.25,-9.8+nt*.51,.51,.51)}F(N===46?"DUST  RIOT":N===zn?"FINISH":N/1e3+" KM",0,-8.12,1.71,ei),l.restore()}let Pe=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],pe=!1;function P(N){let ae=pt(N),Y=tn(N),me=[],he=h?_o(N,g):-1/0,xe=fe=>B(fe,yn(he,Re(fe,N)),N),we=As(T.x-ae);for(let fe of Pe){let nt=As(fe)<=16?fe*Y/16:fe+Math.sign(fe)*(Y-16),Ve=ae+(As(fe)===450?Math.sign(fe)*yn(450,we+460):nt);me.push(xe(Ve))}if(pe){let fe=me[22],nt=me[0],Ve=[];for(let Se of[-1,1]){let We=[me[11+Se*5]];for(let Ye=14;Ye<=246;Ye+=8){let Ce=ae+Se*Ye;We.push(xe(Ce))}We.push(Se<0?nt:fe),Ve.push(We)}me.bands=Ve}return me}function ce(N,ae,Y,me,he,xe){let[we,fe,nt]=N[Y],[Ve,Se,We]=ae[Y];I(xe,we+nt*me,fe,we+nt*(me+he),fe,Ve+We*(me+he),Se+.65,Ve+We*me,Se+.65)}function _e(N,ae,Y,me){let he=Ui(N),xe=pt(N),we=Re(xe,N+1)-Re(xe,N),fe=Be((N-T.s)/270,0,.79);for(let Ve of ae.bands?[-1,0,1]:[-1]){let Se=Ve<0?ae:ae.bands[Ve],We=Ve<0?Y:Y.bands[Ve];for(let Ye=Ve<0&&ae.bands?6:0;Ye<(Ve<0&&ae.bands?16:Se.length-1);Ye++){let[Ce,De]=Se[Ye],[je,D]=Se[Ye+1],[J,le]=We[Ye],[ue,ie]=We[Ye+1];if(yn(Ce,je,J,ue)<0||Wn(Ce,je,J,ue)>v||Wn(De,D,le,ie)>p)continue;let Ne=Ve<0&&Ye>=6&&Ye<16,He=je===Ce?0:(D-De)/(je-Ce),Je=Be(we*-.54+He*.31+(Ne?-.135:.003)+.032*Pt(Ye*.83+N*.034)+.03*ti(N),-.3,.17),Ze="rgb("+Tn(236+Je*121+he*3)+","+Tn(166+Je*144+he*51+fe*24)+","+Tn(93+Je*106+he*84+fe*40)+")";if(h){let lt=Be((Ye-6)/5,0,1),ft=Je*70+fe*15;Ze="rgb("+Tn(242-57*lt+ft)+","+Tn(203-35*lt+ft)+","+Tn(148+3*lt+ft)+")"}I(Ze,Ce-.75,De-.35,je+.75,D-.35,ue+.75,ie+1,J-.75,le+1)}}if(q&&N-T.s<28&&ae[11][1]<p&&Y[11][1]>0){let Ve=(ae[11][2]+Y[11][2])*.5,Se=yn(.2,Y[11][1]-ae[11][1]);l.save(),l.beginPath();for(let[je,D]of ae)l.lineTo(je,D);for(let je=Y.length-1;je>=0;je--)l.lineTo(Y[je][0],Y[je][1]);l.clip(),ne>.72&&(l.globalCompositeOperation="overlay"),l.globalAlpha=.52*(1-Be((N-T.s)/28,0,1));let We=v*.5-d*b-_%7*Ve,Ye=Y[11][1]+N%7*Se,Ce=Ve*7/512,De=Se*7/512;l.translate(We,Ye),l.scale(Ce,De),A(ne>.72?q:Z,-We/Ce,-Ye/De,v/Ce,p/De),l.restore()}if(N-T.s<95){for(let Ve of[8,11,14])for(let Se of[-1,1]){let We=1.02*Se+Pt(N*.023+Ve*.61)*.54;ce(ae,Y,Ve,We,.42,"#64371f37"),ce(ae,Y,Ve,We+.42,.081,"#ffe4a33f")}for(let Ve=0;Ve<(N-T.s<25?18:2);Ve++){let Se=7+Tn(ti(N*3+Ve)*9),[We,Ye,Ce]=ae[Se],De=ti(N+11*Ve)*3-.6;A(Ve%2?"#793c2833":"#ffe1a659",We+De*Ce,Ye,.11*Ce+.1,.022*Ce+.35)}}h&&f.band(N,me);let nt=Be((280-N+T.s)/92,0,1);if(l.globalAlpha=nt,N%5===0){let Ve=!h&&ti(N+3)>.5?1:-1,Se=xe+Ve*(tn(N)+1+ti(N+2)*18),[We,Ye,Ce]=B(Se,Re(Se,N),N),De=Ce*(.22+ti(N)*1.25);We>-De&&We<v+De&&(R("#9f542a8c",We-De*.5,Ye,De*1.29,De*.18),I("#794736",We-De,Ye,We-.5*De,Ye-De*.71,We+De*.4,Ye-De*.82,We+De,Ye-.11*De,We+.47*De,Ye+De*.09),I("#c77d4f",We-.5*De,Ye-De*.71,We+.41*De,Ye-De*.83,We+De,Ye-.1*De,We-.03*De,Ye-.29*De))}N%16===0&&de(N),(N===46||N>0&&N<=zn&&N%1e3===0)&&Me(N),l.globalAlpha=1}let Te=[],ge=[],Fe=0;function Le(N){for(let ae of N.list){let Y=Te[ae.i]??={};ae.round>0&&Y.round!==ae.round&&(Y.fired=N.t),Y.round=ae.round,Y.age=ae.round&&!ae.reboot&&!ae.out?yn(0,N.t-Y.fired):1/0}}function Ee(N,ae,Y,me){if(!e||ae<8)return;let he=Ar(N.model),xe=he==="rocket",we=he==="twin",fe=Te[N.i].age,nt=Va(N),Ve=N.ammo?nt===3?"#ffe955":nt===2?"#ff9222":"#a2edff":Es,Se=!xe&&fe<.068?B(N.x+N.dx,N.y+1.91+N.dy,N.s+N.beam):null;for(let We of we&&!E?[-1,1]:[0]){let Ye=!We||We===(N.round%2?1:-1),Ce=Ye?yn(0,1-fe/.103):0,De=E?1.04:Y*.76+We*.99,je=E?[-1.68,-1.56,-1.47,-1.48][n]:me+(we?.1:0);if(l.save(),l.translate(De,je),E){if(C(it,.09,-.19,.32,.03,-.06,.49,.22),C(Gt,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Ce*.12,0),xe){A(it,-.21,-.227,1.4,.455),A(U(-.21,.2,Gt,dn,it),-.18,-.21,1.42,.42);for(let D of[-.19,.16,.83,1.16])A(it,D,-.25,.11,.5);for(let D=0;D<3;D++)C("#ff9c22",.05,.39+D*.14,.081,.5+D*.14,-.081);A(Gt,1.2,-.24,.09,.48)}else{let D=we?.12:.19;A(it,-.22,-D,.71,D*2),A(Gt,-.19,-D,.67,.036),A(it,.46,-D*.42,.94,D*.84),A(Gt,.59,-D*.36,.8,.025);for(let J=0;J<5;J++)A(dn,.52+.086*J,-D*.65,.05,D*1.3);A(dn,1.29,-D*.6,.19,D*1.2);for(let J=0;J<4;J++)A("#c7934e",-.15+J*.069,-D*.6,.042,D)}A(Ve,.19,-.054,.057,.07),l.translate(xe?1.31:1.49,0)}else{let D=we?-.57*We:0;for(let J of[-1,1])C(it,.074,J*.063,0,D+J*.086,.68),C(Gt,.021,J*.063,0,D+J*.086,.68);if(l.translate(0,Ce*.082),xe){A(it,-.32,-.28,.64,.42),R(it,0,-.31,.24,.2),R(Gt,0,-.31,.203,.17),R(it,0,-.31,.165,.136),R(dn,0,-.11,.35,.31),R(Gt,0,-.11,.29,.265),R(it,0,-.11,.26,.233),R("#452621",0,-.11,.21,.179);for(let J=0;J<8;J++)R("#f6bd60",ts(J*fr/4)*.309,-.11+Pt(J*fr/4)*.273,.02);A(Ve,-.1,.071,.2,.039)}else{let J=we?.124:.22;if(A(it,-.084,-.38,.168,.39),A(dn,-.11,-.43,.22,.118),A(Gt,-.108,-.43,.216,.025),A(it,-J,-.24,2*J,.41),A(dn,-J+.02,-.215,2*J-.04,.33),A(Gt,-J+.03,-.195,2*J-.06,.03),A(Ve,-J*.54,-.098,J*1.08,.046),!we)for(let le=0;le<4;le++)A("#ddb45d",J+.01,-.15+le*.065,.101,.046)}l.translate(0,xe?-.51:-.435)}if(Ye&&fe<.068){if(Se){let J=l.getTransform(),le=a.width/v;l.save(),l.setTransform(le,0,0,le,0,0),C("#ff7829c2",we?3:5,J.e/le,J.f/le,Se[0],Se[1]),C("#fff9be",we?1:2,J.e/le,J.f/le,Se[0],Se[1]),l.restore()}let D=(xe?.44:we?.19:.28)*(.66+Ce*.42);R("#ff862886",0,0,D*1.32),R("#ffe05a",0,0,D*.75),R(ei,0,0,D*.46)}if(!xe&&Ye&&fe<.28){let D=fe,J=We||1;l.translate(J*(.22+3*D)*(E?-1:1),.4-3*D+9*D*D),l.rotate(D*29),A("#f1b954",-.069,-.027,.138,.054),A(ei,-.06,-.021,.1,.012)}l.restore()}}function st(N,ae){let Y=Ve=>B(N.rx+(N.ex-N.rx)*Ve,N.ry+(N.ey-N.ry)*Ve,N.rs+(N.es-N.rs)*Ve),me=Y(ae),he=Y(yn(0,ae-.07));if(!me||!he)return;let[xe,we,fe]=me;if(xe<-3*fe||xe>v+3*fe||we<-3*fe||we>p+3*fe)return;l.save();for(let Ve=10;Ve>0;Ve--){if(ae<Ve*.025)continue;let Se=Y(ae-Ve*.025);if(!Se||Se[2]>p*.32)continue;let We=Se[2]*(.21+Ve*.065);l.globalAlpha=(11-Ve)*.066,l.drawImage(O,Se[0]-We,Se[1]-We,2*We,2*We)}l.globalAlpha=1,C("#ff622baf",yn(2,fe*.18),he[0],he[1],xe,we),C("#fff496",yn(1,fe*.077),he[0],he[1],xe,we),l.translate(xe,we),l.rotate(Math.atan2(we-he[1],xe-he[0]));let nt=yn(fe,10);l.scale(nt,nt),I(it,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),A(Gt,-.21,-.08,.33,.057),R("#ff782195",-.2,0,.25),R(ei,-.2,0,.105),l.restore()}function Oe(N,ae){for(;Fe<N.spent.length;){let Y=Xn[N.spent[Fe++]];ge.push({x:Y.x,s:Y.s,y:Re(Y.x,Y.s),t:0})}for(let Y of N.list){let me=Te[Y.i]??={};if(Y.round&&Y.rocketT>=0&&Y.exploded!==Y.round){let he=(N.t-Y.rocketT)/.32;he>=0&&he<=1&&st(Y,he)}if(Y.exploded&&Y.exploded!==me.exploded&&ge.push({x:Y.ex,y:Y.ey,s:Y.es,t:0}),me.exploded=Y.exploded,Y.wreck&&me.wreck!==Y.wreck&&ge.push({x:Y.x,s:Y.s,y:Y.y,t:0,driver:!0}),Y.det&&me.det!==Y.det&&ge.push({x:Y.tx,s:Y.ts,y:Y.ty,t:0}),Y.use&&me.use!==Y.use&&Y.used!==1&&ge.push({x:Y.ox,s:Y.os,y:Y.oy,t:0,kind:Y.used}),Y.used===1&&N.t-Y.useT<.8){let he=Be((N.t-Y.useT)/.8,0,1),xe=B(Y.ox+he*(Y.tx-Y.ox),Y.oy+he*(Y.ty-Y.oy)+20*he*(1-he),Y.os+he*(Y.ts-Y.os));xe&&(R(it,xe[0],xe[1],xe[2]*.24),R("#ff7821",xe[0],xe[1],xe[2]*.17))}me.wreck=Y.wreck,me.det=Y.det,me.use=Y.use}for(let Y=ge.length-1;Y>=0;Y--){let me=ge[Y],he=me.t+=ae,xe=me.kind===3?4:me.kind===2?.65:2.2;if(he>xe){ge.splice(Y,1);continue}let we=B(me.x,me.y,me.s);if(!we)continue;let[fe,nt,Ve]=we;if(!(fe<-6*Ve||fe>v+6*Ve||Ve>p*.5)){if(l.save(),l.translate(fe,nt),l.scale(Ve,Ve),l.globalAlpha=Be((xe-he)*1.7,0,1),me.kind===2)l.beginPath(),l.ellipse(0,0,22*he,4*he,0,0,fr*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let Se=0;Se<16;Se++){let We=(1+ti(23*Se))*Wn(1,.2+4*he),Ye=ts(Se*2.4)*We*1.2,Ce=-We*(1+.6*Pt(Se))-he*2,De=l.createRadialGradient(Ye,Ce,0,Ye,Ce,We*1.8);!me.kind&&he<.5+.18*ti(Se)?(De.addColorStop(0,"#fffadc"),De.addColorStop(.38,"#ffb911"),De.addColorStop(.72,"#fc4300bd")):(De.addColorStop(0,"#26242bd9"),De.addColorStop(.51,"#504b49b3")),De.addColorStop(1,"#52453700"),R(De,Ye,Ce,We*1.8)}if(me.driver){l.translate(6*he,-1.3-yn(0,he*(10-6*he))),l.rotate(he*6),C(it,.36,0,-.3,0,.37),R(Gt,0,-.57,.22);for(let Se of[-1,1])C(it,.145,0,-.21,Se*.52,-.36,Se*.73,.06),C(dn,.18,0,.27,Se*.32,.61,Se*.46,1.02)}}l.restore()}}}let z=[[-.66,-1.045],[0,-.962],[.66,-1.045]],L=[[0,-1.77],...z.map(([N,ae])=>[N+.42,ae-.101])],ee=N=>N<=0?0:N>=1?1:N*N*(3-2*N),X;function re(){let N=document.createElement("canvas");N.width=N.height=80;let ae=N.getContext("2d");for(let Y=0;Y<23;Y++){let me=19+ti(Y+631)*42,he=19+ti(Y+622)*42,xe=9+ti(Y+618)*10,we=ae.createRadialGradient(me,he,0,me,he,xe);we.addColorStop(0,he<35?"#534e47ae":"#151418d4"),we.addColorStop(.58,"#27242675"),we.addColorStop(1,"#211d1f00"),ae.fillStyle=we,ae.fillRect(me-xe,he-xe,xe*2,xe*2)}return N}function $(N){let ae=N>1?.065:0,Y=U(-.14,.145,...N>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);I(Y,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-ae,-.16,.126,-.237,.126,-.29,.067),C("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let me=-1;me<=1;me++){let he=.066*me;C(it,.043,-.159,he-.014,.141,he-.014),C(Gt,.011,-.135,he+.01,.153,he+.01)}for(let me of[-1,1]){A(N>1?"#71351a":"#0a3583",.206*me-.024,-.101,.048,.202);for(let he of[-.075,.075])R(ei,.206*me,he,.015)}N&&(R("#20141180",-.127,.007,.074,.063),C("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),C(ei,.012,-.2,-.13,-.098,-.03,-.138,.025))}let ve=[[.72,.81,-.25],[.65,.76,-.49],[.78,.84,-.53],[[.72,.76,-.65],[.84,.88,-.11],[1,1,0],[.81,.84,-.22],[.84,.88,-.11]]],be=[.72,.76,-.145],Ae=(N,ae)=>N.services?.[ae.i]??(ae===T?N.service:null),j=[];function se(N){for(let ae of N.list){let Y=Ae(N,ae);if(!Y||ae.out||ae.reboot){j[ae.i]=null;continue}let me=j[ae.i];(!me||me.job!==Y)&&(me=j[ae.i]={job:Y,panels:Y.damage.map(he=>({previous:he,lost:-10,fixed:-10}))});for(let he=0;he<3;he++){let xe=me.panels[he],we=Y.damage[he];we>=24&&xe.previous<24&&(xe.lost=Y.clock),we<xe.previous&&(xe.fixed=Y.clock),xe.previous=we}}}function ye(N,ae,Y){let{clock:me,damage:he}=N,[xe,we,fe]=E?be:n===3?ve[3][ae.model]:ve[n],nt=ae!==T&&Y*xe<17;l.save(),l.translate(0,fe),l.scale(xe,we);for(let Ve=0;Ve<3;Ve++){let[Se,We]=z[Ve],Ye=he[Ve],Ce=j[ae.i].panels[Ve],De=Ve===0?-1:1,je=Ye>=24?4:Ye>=16?3:Ye>=8?2:Ye?1:0,D=me-Ce.fixed,J=me-Ce.lost;l.save(),l.translate(Se,We),l.lineJoin="round";let le=N.active&&N.panel===Ve;if(A("#07101b",-.311,-.153,.622,.306),le||D<.29){let ue=D<.29?"#78ffbf":"#ffbd40";for(let ie of[-1,1])C(ue,.034,ie*.2,-.16,ie*.315,-.16,ie*.315,.16,ie*.2,.16)}if(nt){if(je<4&&A(je>1?dn:Gt,-.27,je===3?-.26:-.11,.54,.22),je>=2){X??=re();let ue=(me+5+Ve*.31+ae.i*.17)%1;l.globalAlpha=.3+.16*(je-2),l.drawImage(X,-.5+De*ue*.3,-.85-ue*.64,1,1)}l.restore();continue}if(je>=2){for(let ue=-2;ue<=2;ue++)A(dn,.084*ue-.024,-.126,.048,.248);C("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),C("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),R("#ff5c1488",0,0,.126+.03*Pt(me*19),.084)}if(je<4){l.save();let ue=je===3;l.translate(0,(ue?-.144:je===2?-.042:0)-.09*yn(0,1-D/.18)**2),l.rotate(De*(ue?.46+.082*Pt(me*27):je===2?.108:0)),$(je),l.restore()}if(je>=2){X??=re();let ue=.64+Wn(1,ae.v/67)*.52;for(let ie=0;ie<9;ie++){let Ne=(me*ue+8+ie/9+Ve*.31+ae.i*.17)%1,He=.32+Ne*(.67+.21*je),Je=(E?-.81-Wn(2,ae.v*.037):Ve===1?-.33:De*.5)*Ne;l.save(),l.globalAlpha=(.176*(je-1)+.08)*(1-Ne)**1.12,l.translate(De*.196+Je+Ne*.13*Pt(ie*32+me*6),-.055-Ne*(.91+je*.32)),l.rotate(ie*5.1+Ne*.8),l.drawImage(X,-He/2,-He/2,He,He),l.restore()}}if(J>=0&&J<.84){l.save(),l.globalAlpha=Wn(1,(.84-J)*6),l.translate(De*J*(Ve===1?1.75:2.7),J*(6.3*J-3.8)),l.rotate(J*12*De);let ue=1+J*1.6;l.scale(ue,ue*ts(J*16)),$(3),l.restore();for(let ie=0;ie<4;ie++){let Ne=J*(ie+1)*1.65;R(Gt,De*Ne*.8,J*J*7-Ne,.028)}}l.restore()}N.active&&!ae.done&&$e(N),l.restore()}function $e({elapsed:N,travel:ae,panel:Y,hit:me,from:he}){let[xe,we]=L[he+1],[fe,nt]=L[Y+1],Ve=ee(ae),Se=fe-xe,We=nt-we,Ye=he===-1?5:3,Ce=ae*Ye,De=Pt(Ce*2*fr)*.024,je="#144dcc",D="#eff7ff";l.save(),l.translate(xe+Se*Ve,we+We*Ve),l.scale(.85,1),l.lineJoin=l.lineCap="round",R("#07102488",0,0,.44,.105);for(let He of[-1,1])for(let Je of[-1,1]){let Ze=He*Je>0?.5:0,lt=Tn(Ce-Ze),ft=(Ce-Ze-lt)/.43,ut=lt<=0?0:lt===Ye?1:ee((lt+Ze-.29)/Ye),Et=lt<0?0:lt>=Ye-1?1:ee((lt+Ze+.71)/Ye),Wt=ut+(Et-ut)*ee(ft)-Ve,un=lt>=0&&lt<Ye&&ft<1?.085*Pt(fr*ft)**2:0,Jt=Wn(Je*(.36+.061*He)+Wt*Se,(1.31-xe-Se*Ve)/.85),Xt=.096*He+Wt*We-un,ht=Je*.386+Wt*Se*.4,jt=-.21+He*.069-un*.55+me*.029,Ft=[De,-.136,ht,jt,Jt,Xt];C(it,.085,...Ft),C(He<0?dn:Gt,.044,...Ft),C(He<0?Gt:D,.042,ht,jt,ht*.5+Jt*.5,(jt+Xt)*.5),R(dn,ht,jt,.052),R(D,ht,jt,.027),R(it,Jt,Xt,.068,.033),R(Gt,Jt,Xt-.018,.053,.02)}let J=.048*me+.008*Pt(N*12),le=.268+.042*Pt(N*16),ue=N%1.4;C(it,.022,.117,-.2,le,-.63+J);let ie=ue<.14||ue>.24&&ue<.35;ie&&R("#ff520063",le,-.63+J,.094),R(ie?"#ff4d08":"#611d11",le,-.63+J,.041),ie&&R("#fff6ad",le,-.64+J,.022),l.save(),l.translate(De,J),l.rotate(De*3),A(it,-.142,-.27,.284,.208),A(je,-.116,-.246,.232,.153),F("42",0,-.112,.142,D);let Ne=U(-.467,-.23,D,"#b9d3ec","#44546b");C(it,.25,-.114,-.341,.114,-.341),C(Ne,.21,-.114,-.35,.114,-.35),C(je,.053,-.163,-.433,.163,-.433);for(let He of[-1,1]){let Je=He*.098,Ze=-.323;R(it,Je,Ze,.099),R("#56f1ff",Je,Ze,.066),R("#041023",Je,Ze,.042),R(D,Je-.022,Ze-.019,.017)}if(l.restore(),C(it,.077,.13,-.18,.26,-.13,.172,.082),C(D,.041,.13,-.18,.26,-.13,.172,.082),R(je,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*me),l.rotate(.97-1.24*me),C("#663712",.06,.05,0,-.307,0),C("#ecbe7e",.038,.05,0,-.307,0),C("#10121a",.175,-.307,-.05,-.307,.05),C("#363b48",.139,-.307,-.051,-.307,.051),R("#171822",-.307,-.091,.082,.041),R(je,0,0,.065),R(D,0,-.023,.039,.023),l.restore(),me>.88){for(let He=0;He<7;He++){let Je=He*.94,Ze=.11+.11*ti(He+Tn(N*24));C(He%2?ei:"#ff9c19",.025,-.5,.1,-.5+Ze*ts(Je),.1+Ze*Pt(Je))}R("#fff6c0",-.5,.1,.066)}l.restore()}function qe(N,ae){let[Y,me,he]=B(N.x,N.y,N.s),xe=fg[N.model],we=Re(N.x,N.s),fe=B(N.x,we,N.s);if(Y<-4*he||Y>v+4*he||me<0||me>p+4*he)return;l.save(),l.translate(...fe.slice(0,2)),l.scale(he,he),l.globalAlpha=Be(.71-(N.y-we)*.11,.1,.7),R("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(Y,me),l.scale(he,he);let nt=Be(N.roll,-.28,.28),Ve=N.model===2?.21:N.model===1||N.model===3?-.12:0,Se=Be((N.vx/yn(8,N.v)-b)*.58,-.33,.33),We=.27*N.land*Pt(N.land*14)+.025*Pt(N.s*1.9)-Wn(.13,N.air*.7);for(let Ce of[-1,1]){l.save(),l.translate(Ce*1.24,-.53-nt*Ce),l.rotate(-nt*.55),A(it,-.34,-.45,.68,.96),A(dn,-.24,-.47,.49,.95);for(let De=0;De<10;De++){let je=-.46+(N.s*.78+De*.1)%.98;I("#1a1a1e",-.35,je,0,je+.06,.35,je,.35,je+.064,0,je+.117,-.35,je+.064),C("#5f554a",.012,-.3,je,0,je+.06,.3,je)}A("#c8995d6b",.26,-.41,.035,.82),l.restore(),C(it,.083,Ce*.35,-.45,Ce*1.29,-.51-nt*Ce,Ce*.67,-1.05),C(Gt,.033,Ce*.35,-.47,Ce*1.29,-.53-nt*Ce),C(it,.118,Ce*1.2,-.58-nt*Ce,Ce*.76,-1.25+We);for(let De=0;De<7;De++){let je=De/7;C(De%3?s(N):Gt,.044,Ce*(1.14-.44*je),-.58-nt*Ce*(1-je)-je*(.65-We),Ce*(1.25-.44*je),-.65-nt*Ce*(1-je)-je*(.65-We))}}if(l.translate(0,We),l.rotate(-nt),n&&r){Ee(N,he,Se,n===1?-2.49:n===2?-2.02:N.model===0?-2.67:-2.31),o(N,!1),ae&&ye(ae,N,he);for(let Ce of[-1,1]){let De=Ce*(n===1?.46:n===2?.164:.68);if(N.boost&&(I("#51e9ff",De-.09,-.81,De,.04+Pt(N.s)*.08,De+.09,-.81),I(ei,De-.05,-.81,De,-.32,De+.05,-.81)),N.ram>1.34&&N.dir===Ce){let je=Ce*(1+2.6*Pt((1.8-N.ram)*6.82));A(dn,0,-.89,je,.16),A(xe,je-.19,-1.1,.38,.62)}}l.restore();return}let Ye=-1.88-Ve;Ee(N,he,Se,Ye-.07),A(it,-.88,-1.17,1.76,.74),I(xe,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),I("#112934",-.83,-1.27,Se-.69,Ye,Se+.69,Ye,.83,-1.27),I("#275063",Se-.67,Ye,Se+.4,Ye,-.78,-1.28);for(let Ce of[-1,1])if(C(it,.1,.86*Ce,-1.13,Se+Ce*.68,Ye),C(it,.065,-.66*Ce,-1.25,Se+Ce*.62,Ye),C(Gt,.019,.89*Ce,-1.21,Se+.71*Ce,Ye),A(it,Ce*.83-.2,-1.15,.4,.22),A("#ff2312",Ce*.83-.16,-1.11,.32,.105),A("#ffc477",Ce*.83-.14,-1.1,.25,.026),R(Gt,Ce*.6,-.71,.133),R(it,Ce*.6,-.71,.097),N.boost&&(I("#51e9ff",Ce*.69,-.7,Ce*.6,-.12+Pt(N.s)*.08,Ce*.49,-.7),I(ei,Ce*.65,-.7,Ce*.6,-.32,Ce*.55,-.7)),N.ram>1.34&&N.dir===Ce){let De=Ce*(1+2.6*Pt((1.8-N.ram)*6.82));A(dn,0,-.89,De,.16),A(xe,De-.19,-1.1,.38,.62)}A(it,-.54,-1.23,1.08,.39);for(let Ce=-4;Ce<=4;Ce++)A(Gt,Ce*.107-.014,-1.17,.029,.27);if(A(dn,-.84,-.61,1.68,.102),A(Gt,-.84,-.62,1.68,.028),A(it,Se-.82,Ye-.12,1.64,.17),A(xe,Se-.8,Ye-.099,1.6,.084),[1,3,4].includes(N.model)){for(let Ce of[-1,1])A(Ce===1?dn:it,Ce*.72,-1.64,.084,.33);A(it,-1.18,-1.76,2.36,.17),A(xe,-1.16,-1.75,2.32,.064)}A("#142535",-.28,-1.62,.56,.34),F(ug[N.model],0,-1.33,.33,ei),C(Gt,.018,-.86,-1.37,-.22,-1.37),C("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Ce of[-1,1]){C(it,.032,Ce*.49,-.48,Ce*.79,-.78,Ce*1.11,-.78),C(Gt,.025,Ce*.53,-.48,Ce*.83,-.78),A("#e13a09",Ce*.84-.15,-1.04,.29,.032),A(dn,Se+Ce*.72-.06,Ye-.17,.12,.088);for(let De=0;De<4;De++)R(Gt,Ce*(.31+.08*De),-.53,.017)}if(C(it,.022,.82,-1.29,.97,-2.72),I(Es,.97,-2.72,1.51+Pt(N.s*.54)*.07,-2.49,.94,-2.38),N.model===0||N.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let Ce=U(-.5,.46,"#4f4842","#18181c","#352f2b");R(Ce,0,0,.49);for(let De=0;De<24;De++)l.rotate(fr/12),A(De%2?"#242429":"#393736",-.047,-.507,.093,.075);R(dn,0,0,.31),R(it,0,0,.253);for(let De=0;De<8;De++)l.rotate(fr/4),C(Gt,.023,0,0,0,.227);R("#676157",0,0,.112),R(it,0,0,.059);for(let De of[-1,1])C("#a0804e",.04,-.42,De*.41,.42,-De*.41);l.restore()}N.hit>.29&&(l.globalAlpha=.3,A("#ff5d0a",-.91,-1.26,1.82,.61)),ae&&(l.globalAlpha=1,ye(ae,N,he)),l.restore()}function ze(N,ae){let[Y,me,he]=B(N.x,N.y,N.s),xe=fg[N.model];l.save(),l.translate(Y,me),l.scale(he,he),l.rotate(-N.pitch);let we=.42*N.land*Pt(N.land*14);for(let fe of[-1,1]){let nt=1.45*fe;C(it,.12,nt,-.58,fe*.62,-1.29+we);for(let Ve=0;Ve<7;Ve++)C(Ve%3?s(N):Gt,.06,nt-fe*(Ve*.11),-.66-Ve*(.1-we/7),nt-fe*(Ve*.11+.11),-.51-Ve*(.1-we/7))}l.save(),l.translate(0,we),n&&r?o(N,!0):(I(it,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),I("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),C(it,.07,-.59,-1.96,.24,-1.34),I(xe,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),I(it,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),C(Gt,.06,-.91,-.69,.83,-.69),A(xe,-.86,-2.09,1.38,.092),A(ei,1.93,-1.2,.209,.122),A(Es,-1.91,-1.28,.14,.12),C(it,.026,-1.41,-1.14,-1.55,-2.93),I(Es,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),F(ug[N.model],-.21,-.94,.41,ei)),Ee(N,he,0,0),ae&&!N.out&&!N.reboot&&ye(ae,N,he),l.restore();for(let fe of[-1,1]){l.save(),l.translate(fe*1.45,-.56+Wn(.1,N.air)),l.rotate(N.s*1.7),R(it,0,0,.58),R(dn,0,0,.47),R(it,0,0,.41),R(xe,0,0,.32),R(it,0,0,.27);for(let nt=0;nt<18;nt++)l.rotate(fr/9),A("#363338",-.079,-.61,.164,.08),nt%2===0&&C(Gt,.028,0,0,0,.26);R(xe,0,0,.088),l.restore()}l.restore()}let Qe=[],te=[];function Ge(N,ae){let Y=N.land>.19&&N.land>(te[N.i]||0)+.035;if(te[N.i]=N.land,!ae||N.v<2||N.air>.06)return;let me=As(N.s-T.s)<16,he=(1-Ui(N.s)*.52)*(.23+N.v/43+As(N.steer)*.6),xe=Y?me?95:13:Tn(Yi()+ae*(me?122:25)*he);for(let we=0;we<xe;we++){let fe=Yi()>.5?1:-1,nt=me&&Yi()<.69,Ve=(Y?8.8:4.2*he)*Yi(),Se=N.x+fe*1.23,We=N.s-1.38+Yi()*.39;h&&Se-pt(We)>xi(We,g)||Qe.push({x:Se,s:We,y:Re(Se,We)+.15,vx:N.vx*.37+fe*(1+Ve),vy:Ve*(nt?1:.38),vs:E?N.v*(Y?.54:.34)-Yi()*5:-Yi()*3,t:0,r:nt?.014+Yi()*.045:.72+Yi()*.66,grit:nt})}}function Xe(N){let ae=[];for(let Y of Qe){if(Y.t+=N,Y.t>1.24||Y.s<T.s-36||Y.grit&&Y.y<Re(Y.x,Y.s))continue;Y.x+=Y.vx*N,Y.y+=Y.vy*N,Y.s+=Y.vs*N,Y.vy-=N*(Y.grit?9.81:1.25);let me=B(Y.x,Y.y,Y.s);if(!me||Y.s>T.s+164)continue;ae.push(Y);let[he,xe,we]=me,fe=we*(Y.r+(Y.grit?0:Y.t*2.51));xe-fe>p||he+fe<0||he-fe>v||(Y.grit?(l.globalAlpha=.8*(1-Y.t/1.24),R("#8a441e",he,xe,Wn(2.2,fe*.47),Wn(1.5,fe*.3))):(l.globalAlpha=(1-Y.t/1.24)**2*(E?.57:.42),l.drawImage(O,he-fe,xe-fe,2*fe,2*fe)))}Qe=ae,l.globalAlpha=1}function tt(N,ae,Y){let me=yn(0,N.y-Re(N.x,N.s));w=Wn(v/10.6,p/(7.25+.8*me)),S=p*(.68-.36*Be(me/8,0,1)),y=p*.49-me*w*.29,H();let he=v/w;for(let xe=Tn(N.s-he);xe<=N.s+he;xe++){let we=B(N.x,Re(N.x,xe),xe),fe=B(N.x,Re(N.x,xe+1),xe+1),nt=(we[1]-fe[1])/w,Ve=Be(nt*1.9,-.75,.75);I("rgb("+Tn(232+22*Ve)+","+Tn(156+38*Ve)+","+Tn(75+31*Ve)+")",we[0]-.6,we[1],fe[0]+.6,fe[1],fe[0]+.6,p,we[0]-.6,p),C("#ffdb8d",2,we[0],we[1],fe[0],fe[1]);for(let Se=1;Se<16;Se++){let We=ti(xe+Se*2.16);A(Se%2?"#893d272c":"#ffcd7888",we[0]+We*w,we[1]+(fe[1]-we[1])*We+ti(xe*Se*.06)*p*.44,w*.062,1.6)}}if(q){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let xe=w*8/512,we=N.s%8*w;l.translate(-we,S),l.scale(xe,xe*.43),A(q,we/xe,0,v/xe,(p-S)/(xe*.43)),l.restore()}Y&&u(Y,v,p),R("#59311d6e",v*.51,S+me*w,w*2.4,w*.092),ze(N,ae)}function ke(N){let ae=B(N.x,Re(N.x,N.s),N.s);if(!ae)return;let[Y,me,he]=ae;if(Y<-he*3||Y>v+he*3||me<-he*4)return;let xe={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[N.kind],we=Be((N.s-T.s)*.014,1,2.5);if(l.save(),l.translate(Y,me),l.scale(he,he),R("#491c1088",0,.04,1.45,.22),xe){A(xe+"33",-.49,-6,.98,5),A(it,-.8,-1.35,1.6,1.35);for(let fe of[-1,1])A(dn,fe*.66-.07,-1.33,.14,1.28),A(xe,fe*.49-.035,-1.27,.07,1.16);A(xe,-.81,-1.3,1.62,.14),R(it,0,-2.4*we,.75*we),R(xe,0,-2.4*we,.68*we),F({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[N.kind],0,-2.09*we,.87*we,it)}else{if(N.kind==="tires")for(let fe=0;fe<3;fe++)A(fe===1?"#38373a":it,-.85,-.36*(fe+1),1.7,.33),R(dn,0,-.36*(fe+1),.85,.079);else if(N.kind==="barrel"){A("#a44129",-.56,-1.24,1.12,1.24),R(dn,0,-1.24,.56,.1);for(let fe of[.3,.93])A(Gt,-.58,-fe,1.16,.09)}else{A("#42342f",-1,-.94,2,.94),A(dn,-.66,-1.22,1,.42);for(let fe=-3;fe<=3;fe++)A(Gt,fe*.19,-.87,.06,.74)}I("#ffc756",0,-2.83*we,.73*we,-1.53*we,-.73*we,-1.53*we),F("!",0,-1.71*we,.91*we,it)}l.restore()}function Ue(N){for(let ae of[-1,1]){let Y=pt(N.s)+ae*tn(N.s),me=B(Y,Re(Y,N.s),N.s);if(!me)continue;let[he,xe,we]=me;A(it,he-.12*we,xe-4*we,.24*we,4*we),A("#ffbb26",he-.65*we,xe-4*we,1.3*we,2.3*we);for(let fe of[3.8,3])C(it,we*.24,he-.54*we,xe-(fe-.52)*we,he,xe-fe*we),C(it,we*.24,he,xe-fe*we,he+.54*we,xe-(fe-.52)*we)}}function at(N,ae){if(N.t<ae.at||N.t-ae.at>4.35||ae.s<T.s-10||ae.s>T.s+160)return;let Y=pa(N,ae),me=Y.age-1.35,he=B(Y.tx,Y.ty,-Y.tz);if(he){let[Se,We,Ye]=he,Ce=2.6*Ye;if(Se+Ce>=0&&Se-Ce<=v&&We<p+2*Ye&&We>=0){if(l.save(),l.translate(Se,We),me<0){let De=yn(3,.25*Ce);R("#ff2d144d",0,0,Ce,De),l.lineWidth=yn(2,.07*Ye),l.strokeStyle="#ff3d15",l.stroke(),R("#ffe15d22",0,0,Ce*(1-Y.u),De*(1-Y.u)),l.strokeStyle="#ffed96",l.stroke();let je=yn(Ye,10)*(1+.12*Pt(N.t*22));I("#fd3917",0,-2.6*je,-je,-.8*je,je,-.8*je),F("!",0,-1.02*je,1.3*je,ei)}else{let De=Be((3-me)*2,0,1);l.globalAlpha=De,R("#e92e0e93",0,0,Ce,.24*Ce),R("#ffb30e9b",0,0,.8*Ce,.19*Ce);let je=l.createRadialGradient(0,-.2*Ce,0,0,-.2*Ce,1.35*Ce);je.addColorStop(0,"#ffdc47ed"),je.addColorStop(.54,"#ff590698"),je.addColorStop(1,"#ff440000"),A(je,-1.35*Ce,-1.55*Ce,2.7*Ce,2.7*Ce);for(let D=0;D<22;D++){let J=N.t*(1.39+ti(D))+D*.33,le=J-Tn(J),ue=(D/21-.5)*1.78*Ce,ie=.12*Ce*Pt(D*8.91),Ne=Ce*(1-le)*(.21+.07*ti(D)),He=(.24+.68*Pt(le*fr)+yn(0,.31-me))*Ce,Je=Pt(D*6.7+N.t*14)*.16*Ce,Ze=(lt,ft,ut)=>{l.beginPath(),l.moveTo(ue-ft,ie),l.quadraticCurveTo(ue-1.1*ft,ie-.44*ut,ue+Je,ie-ut),l.quadraticCurveTo(ue-.2*Je+1.72*ft,ie-.35*ut,ue+ft,ie),l.fillStyle=lt,l.fill()};Ze("#ff570aca",Ne,He),Ze("#ffce28e8",Ne*.77,He*.65),Ze("#fff4cc",Ne*.55,He*.36),R("#ffe762",ue+Je,ie-He-le*Ce*.5,yn(.6,.014*Ce))}}l.restore()}}if(me>=0)return;let xe=B(Y.x,Y.y,-Y.z);if(!xe)return;let[we,fe,nt]=xe,Ve=yn(16,nt);for(let Se=5;Se>=1;Se--){if(Y.age<Se*.032)continue;let We=pa(N,{...ae,at:ae.at+Se*.032}),Ye=B(We.x,We.y,-We.z);Ye&&R("#ff782487",Ye[0],Ye[1],Ve*(6-Se)*.046)}l.save(),l.translate(we,fe),l.scale(Ve,Ve),R("#ff531950",0,0,.58),R("#ffb52b",0,0,.33),l.rotate(Y.age*15),A(it,-.135,-.18,.27,.44),A(it,-.06,-.34,.12,.18),A("#fefae7",-.106,-.067,.212,.18),R("#ff5212",0,-.39,.16,.27),R("#fff9bf",0,-.4,.098,.18),l.restore()}function xt(N,ae){let Y=pt(N.s)+N.d*(tn(N.s)+N.q),me=B(Y,Re(Y,N.s),N.s);if(!me)return;let[he,xe,we]=me;if(!(he<-we*3||he>v+we*3||xe<0||xe>p+we*5)){if(l.save(),l.translate(he,xe),l.scale(-N.d*we,we),N.type===3){let fe=N.hostile?"#f6421b":"#edb536";A(it,-.061,-4.88,.122,5),I(fe,-.02,-4.84,-1.15,-4.49,-.88,-3.39,-1.17,-2.09,-.02,-2.35),C(it,.13,-.79,-3.29,-.5,-3.86,-.24,-3.29),N.hostile&&F("!",-.5,-2.67,.77,it);for(let nt=0;nt<3;nt++)R(it,0,-.24*nt-.15,.54,.15),A(dn,-.47,-.24*nt-.24,.92,.055)}else if(m.naturalWidth){let fe=224/(N.type?43:60);if(R("#45241b88",-.25,.018,N.type?1.7:.63,N.type?.21:.093),l.drawImage(m,224*(N.seed%8),224*N.type,224,224,-.5*fe,-.76*fe,fe,fe),N.hostile){let nt=ae.throws?.find(Se=>Se.s===N.s+3),Ve=nt?g-nt.at:0;if(Ve>0&&Ve<.68){let Se=Math.sin((Ve/.68)**.65*fr)*1.6;C(it,.17,.18,-1.48,.18+.69*Pt(Se),-1.48-.69*ts(Se)),R(dn,.18+.69*Pt(Se),-1.48-.69*ts(Se),.11,.1)}}}l.restore()}}function Zt(N,ae,Y){let me=N.s-M,he=Be((65-me)/32,0,1)*Wn(1,ae.strength*1.35);if(!he)return;let[xe,we,fe]=B(N.x,N.y,N.s),nt=Be(N.roll,-.28,.28),Ve=.27*N.land*Pt(N.land*14)+.025*Pt(N.s*1.9)-Wn(.13,N.air*.7),Se=n&&r?[0,.9,1.05,.77][n]:.84,We=n&&r?-.84:-1.02;l.save(),l.globalAlpha=he;for(let Ye of[-1,1]){let Ce=xe+(Se*Ye*ts(nt)+We*Pt(nt))*fe,De=we+(Ve+We*ts(nt)-Se*Ye*Pt(nt))*fe,je=!1;for(let le=T.s;le<N.s-1;le+=1.5){let ue=_+((Ce-v*.5)/d+b)*(le-M);if(Re(ue,le)>x+(y-De)*(le-M)/d){je=!0;break}}if(je)continue;for(let le of Y){if(le===N||le.s>=N.s||le.s<=T.s)continue;let[ue,ie,Ne]=B(le.x,le.y,le.s);if(As(ue-Ce)<1.15*Ne&&De>ie-2.05*Ne&&De<ie){je=!0;break}}if(je)continue;let D=yn(9,fe*.98),J=l.createRadialGradient(Ce,De,0,Ce,De,D);J.addColorStop(0,"#ffad82"),J.addColorStop(.085,"#ff1506"),J.addColorStop(.23,"#ff0300cd"),J.addColorStop(.57,"#ff160543"),J.addColorStop(1,"#ff130000"),A(J,Ce-D,De-D,D*2,D*2)}l.restore()}function Ht(N,ae,Y,me){let he=Y===3?18:Y===1?13.8:Y===4?7.8:10.25,xe=Y===3?2.68:Y===1?6.18:Y===4?3.13:4.15;d=Y===3?Wn(v*1.66,p*2.18):Wn(v*.89,p*.93)*(1-ae.v*.00155-ae.boost*.041),_=ae.x-he*b,M=ae.s-he;let we=Be(ae.pitch,-.25,.24)*.56;x=yn(ae.y+xe-we*he,Re(_,M)+1.6),y=p*(Y===3?.75:.787)-(x-ae.y)*d/he,H(),h&&f.prepare(N,ae,B,v,p);let fe=N.list.filter(Se=>!Se.out&&!Se.reboot&&Se.s>M+2.4&&Se.s<T.s+278&&(!Se.done||Se===ae)).sort((Se,We)=>Se.s-We.s);if(me){let Se=fe.slice();for(let We of Se)We.s>ae.s+1.7&&We.s-M<65&&fe.push({rival:We,drivers:Se,s:ae.s+1.2})}if(Su(ae.s,N.t,h,(Se,We,Ye,Ce,De,je,D,J,le)=>{Ce>M+2&&fe.push({wind:!0,kind:Se,x:We,y:Ye,s:Ce,alpha:De,spin:je,w:D,h:J,base:le})}),!N.test){for(let Se of Ps[+h].pieces){if(Se.s>ae.s+275)break;Se.s>M+1&&fe.push(Se)}for(let Se=ae.cursor;Se<Xn.length&&Xn[Se].s-ae.s<210;Se++)N.spent.includes(Se)||fe.push(Xn[Se]);if(!h)for(let[Se,,We]of Li){let Ye=Se-We*.57;Ye>ae.s-5&&Ye<ae.s+212&&fe.push({kind:"jump",s:Ye})}}me&&fe.push({bank:.7,s:ae.s+8},{bank:.58,s:ae.s+4},{bank:.43,s:ae.s+1.5}),fe.sort((Se,We)=>Se.s-We.s),pe=As(ae.x-pt(ae.s))>12;let nt=Tn(ae.s+280),Ve=P(nt);for(let Se=nt-1;Se>M+.29;Se--){let We=Se-ae.s,Ye=We>130?8:We>60?4:We>24?2:1;if(ne<.6&&We>32&&(Ye*=2),Se%Ye&&Se!==46&&Se%1e3&&Se%16)continue;let Ce=P(Se);for(_e(Se,Ve,Ce,nt),Ve=Ce,nt=Se;fe.length&&fe[fe.length-1].s>=Se;){let De=fe.pop(),je=De.kind?210:275;l.globalAlpha=Be((je-De.s+ae.s)/72,0,1),De.bank?(l.globalAlpha=De.bank,u(me,v,p)):De.rival?Zt(De.rival,me,De.drivers):De.wind?c(De):typeof De.type=="number"?xt(De,N):De.kind==="jump"?Ue(De):De.kind?ke(De):qe(De,Ae(N,De)),l.globalAlpha=1}}}function Zi(N,ae,Y,me){n=N.series||0,h=!!N.beach,g=N.t,v=innerWidth,p=innerHeight,ne=G.sample(Y);let he=Wn(devicePixelRatio,1.6,2048/v)*ne;(a.width!==Tn(v*he)||a.height!==Tn(p*he))&&(a.width=Tn(v*he),a.height=Tn(p*he)),l.setTransform(he,0,0,he,0,0),T=ae,E=me===2,b+=(Math.tan(ae.yaw*.89)-b)*(1-Math.exp(-Y*11)),d=p*.91,l.save(),e&&Le(N),(N.services||N.service)&&se(N);let xe=bu(N);E?tt(ae,Ae(N,ae),xe):Ht(N,ae,me,xe);for(let fe of N.list)!fe.out&&!fe.reboot&&(!E||fe===ae)&&As(fe.s-ae.s)<125&&Ge(fe,Y);if(Xe(Y),h&&!E&&f.spray(N,ae,Y),N.throws)for(let fe of N.throws)at(N,fe);e&&Oe(N,Y),xe&&(l.save(),l.globalAlpha=.18,u(xe,v,p),l.restore());let we=l.createRadialGradient(v*.5,p*.48,p*.25,v*.5,p*.48,Math.hypot(v,p)*.55);we.addColorStop(0,"#06101d00"),we.addColorStop(1,"#07101c55"),A(we,0,0,v,p),l.restore()}function Ri(){G.reset(),j.length=0,Te.length=ge.length=Fe=0,b=0,Qe=[],te=[],T=null}return{draw:Zi,project:oe,reset:Ri}}var hp={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function dg(i,e){let t=hg(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let p of Object.keys(hp)){let d=s[p]=new Image;d.src=p+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(p){if(!l.length)for(let I=0;I<8;I++){let C=new Image;C.src="crawl-"+I+".webp?v=17",l.push(C)}let d=r.idx,_=r.time%1.4,M=_<.14||_>.24&&_<.35,x=0;r.deployed&&(r.done&&r.cheer>.05?x=89+Math.floor(r.time*11)%7:r.done?x=95:r.moving?x=o[d]+Math.floor(r.travel*(a[d]-o[d])):x=a[d]+(r.hit>.02?1+Math.round(r.hit*6):M?0:1)),l[Math.floor(x/12)]?.naturalWidth||(x=c);let y=l[Math.floor(x/12)];if(!y?.naturalWidth)return;c=x;let b=innerWidth,E=innerHeight,T=Math.min(Math.max(E,b*9/16),b*1.22),w=T*16/9,S=(b-w)*.5,A=E-T+Math.sin(p.s*.47)*E*.003;n.save(),n.setTransform(n.canvas.width/b,0,0,n.canvas.height/E,0,0),n.drawImage(y,x%3*864,Math.floor(x%12/3)*486,864,486,S,A,w,T),n.restore()}let f=og(i,r),m=e.sim.list.slice(1),h=null,g=1;function v(p,d,_){let M=r.mode==="eyes",x=r.mode==="drive";if(t.draw({...p,test:!0,list:x?p.list:m},d,_,x?0:4),f()){h=null;return}if(r.crew){r.marks=[],h=null,u(d);return}if(x){r.marks=[],h=null;return}let y=(M?"visor":"unit")+r.idx,b=s[y],E=innerWidth,T=innerHeight,w=Math.max(T,E*9/16),S=w*16/9,A=(E-S)*.5-(M?r.turn*E*.1:0),I=(T-w)*.5+Math.sin(d.s*.47)*T*.003+(M?r.look*T*.9:0);if(r.marks=hp[y].map(([R,F,U])=>[(A+S*R*.01)*100/E,(I+w*F*.01)*100/T,U]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/E,0,0,n.canvas.height/T,0,0),!b.naturalWidth){n.fillStyle="#101820",n.fillRect(E*.34,T*.4,E*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",E/2,T*.4+29),n.restore();return}let C=Math.round(r.hit*5);h!==y&&(g=0,h=y),g=Math.min(1,g+_*9),n.drawImage(b,C%2*800,Math.floor(C/2)*450,800,450,A,I+T*(1-g)*.028,S,w);for(let[R,[F,U]]of r.marks.entries())r.fix[R]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(F*E/100,U*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",F*E/100,U*T/100+6));n.restore()}return{draw:v,replay:t.reset,reset:t.reset}}function pg(i){let e,t,n,r,s,o=!1,a=0,l=1;function c(M){o=!!M,t&&!i&&t.gain.setTargetAtTime(o?0:.69,e.currentTime,.012)}function u(){!i||!i.bus||(e=i.ctx,t=i.bus,s=i.noise)}function f(){if(i){u();return}let M=globalThis.AudioContext||globalThis.webkitAudioContext;if(M){if(!e)try{e=new M({latencyHint:"interactive"});let x=e.createDynamicsCompressor();x.threshold.value=-13,x.knee.value=7,x.ratio.value=7,x.attack.value=.002,x.release.value=.095,t=e.createGain(),t.gain.value=0,t.connect(x).connect(e.destination);let y=(E,T)=>{let w=e.createBuffer(1,Math.round(E*e.sampleRate),e.sampleRate),S=w.getChannelData(0);for(let A=0;A<S.length;A++)S[A]=T(A/S.length);return w};s=y(2,()=>2*Math.random()-1);let b=(E,T)=>{let w=e.createBufferSource(),S=e.createBiquadFilter(),A=e.createGain();return A.gain.value=0,S.frequency.value=T,w.buffer=E,w.loop=!0,w.connect(S).connect(A).connect(t),w.start(),{gain:A.gain,rate:w.playbackRate,cut:S.frequency}};n=b(y(.32,E=>{let T=2*Math.PI*32*E+.105*Math.sin(E*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),r=b(s,830),c(o)}catch{e?.close().catch(()=>{}),e=t=null;return}e.state!=="running"&&e.resume().catch(()=>{})}}function m(M,x,y,b,E,T=0,w=0){if(!e||o||e.state!=="running")return;let S=e.currentTime+w,A=M==="bandpass",I=A?e.createBufferSource():e.createOscillator(),C=A?e.createBiquadFilter():I;A&&(I.buffer=s,I.connect(C)),C.type=M,C.frequency.setValueAtTime(x,S),C.frequency.exponentialRampToValueAtTime(y,S+E);let R=e.createGain(),F=e.createStereoPanner();F.pan.value=T,R.gain.setValueAtTime(0,S),R.gain.linearRampToValueAtTime(b,S+.002),R.gain.exponentialRampToValueAtTime(1e-4,S+E),C.connect(R).connect(F).connect(t),A?I.start(S,Math.random()):I.start(S),I.stop(S+E+.005)}function h(M,x,y,b,E=0,T=0,w=.084){if(!e||o||e.state!=="running")return;let S=e.currentTime+T,A=.965+Math.random()*.07,I=e.createGain(),C=e.createStereoPanner();I.connect(C).connect(t),C.pan.value=E,I.gain.setValueAtTime(1e-4,S),I.gain.linearRampToValueAtTime(w,S+.014),I.gain.exponentialRampToValueAtTime(w*.44,S+b*.68),I.gain.exponentialRampToValueAtTime(1e-4,S+b);for(let R of[1,2.06]){let F=e.createOscillator(),U=e.createGain();U.gain.value=R===1?1:.19,F.type=R===1?"sine":"triangle";let V=F.frequency;V.setValueAtTime(M*R*A,S),V.exponentialRampToValueAtTime(x*R*A,S+.38*b),V.exponentialRampToValueAtTime(y*R*A,S+b),F.connect(U).connect(I),F.start(S),F.stop(S+b+.01)}}function g(M){M==="out"?(m("bandpass",2200,420,.45,.13),h(490,1520,1190,.19,-.14,.042),h(1270,813,1880,.24,.15,.23)):M==="home"?h(1520,760,280,.35,.2):h(570,1040,640,.12,-.22,0,.054)}function v(M=0,x=0){if(!e||e.state!=="running")return;let y=e.currentTime,b=Math.min(1,Math.abs(M)/54);if(!i){let E=.54+1.29*b+.014*Math.sin(21*y)+.009*Math.sin(13*y);n.rate.setTargetAtTime(E,y,.06),n.cut.setTargetAtTime(205+b*610,y,.08),n.gain.setTargetAtTime(.069+.066*b,y,.05),r.cut.setTargetAtTime(460+b*1250,y,.12),r.gain.setTargetAtTime(.019+.245*b,y,.1)}if(x>.025&&y>=a){a=y+.28-.12*x,l*=-1;let E=.32*l,T=.38+.62*x;l>0&&h(620,920+Math.random()*440,490,.142,E,.014,.031*T),m("triangle",380+42*l,1130,.034*T,.175,E),m("bandpass",1220,3300,.094*T,.136,E),m("sine",413,191,.078*T,.088,E,.098),m("bandpass",3800,1840,.17*T,.074,E,.098)}}function p(){let M=.95+.1*Math.random();m("sine",157*M,47,.56,.174),m("bandpass",954,260,.48,.135),m("bandpass",2580,1080,.18,.068,.15);for(let[x,y,b,E]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])m("sine",x*M,x*M*.987,y,b,E);m("bandpass",3900,1560,.094,.079,-.22,.045),h(340,665,420,.1,.16,.073,.037)}function d(M){u();let x=(M-1)*.54;m("bandpass",4600,420,.51,.29,x),m("sawtooth",166,48,.078,.19,x,.024);for(let[y,b]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])m("sine",y,y*.82,.063,.23,x,b),m("bandpass",y*2,y,.21,.09,x,b)}function _(){h(890,1320,880,.112,-.17,.08),h(1080,1980,1680,.218,.15,.19)}return{start:f,update:v,hammer:p,success:_,mute:c,call:g,shear:d}}var{sin:mg,cos:P4}=Math;function gg(i){let e=new Rt,[t,n]=qn[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,m,h,g,v,p){let d=new ot(new _n(f,m,h),new _t({color:u,metalness:.62,roughness:.38}));return d.position.set(g,v,p),d.castShadow=d.receiveShadow=!0,e.add(d),d}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new Bt({color:16740373,transparent:!0,depthWrite:!1}),l=new ot(new Xs(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,m){l.visible=m&&f<3,l.scale.setScalar(1+.056*mg(u*7)),a.color.setHex(f===3?5701083:m?16757270:16726018),a.opacity=m?.88+.12*P4(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((h,g)=>{h.rotation.y=mg(g*4)*(3-f)*.067,h.position.y=.047+.007*(3-f)})}}}var{sin:ns,cos:xg,atan:dp,hypot:D4,exp:$u,max:pp,min:mp}=Math,Ci=i=>i<=0?0:i>=1?1:i*i*(3-2*i),gp=W;function vg(i){let e=Rp([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=qu(),r=qn.map((k,G)=>gg(G)),s=new Rt;s.add(n.group,...r.map(k=>k.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,m=0,h=0,g=0,v=-1,p=0,d=0,_=0,M=!1,x=-1,y=0,b=0,E=0,T=0,w=0,S=Pp(o,t,i),A=[0,2,1];function I(k=!0){b=0,a=e.t=0,l=c=-10,v=-1,u=f=d=p=w=_=0,M=!1,S.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:k,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),E=-.11,T=-.675,t.s=38,t.hp=19,t.v=25,C(0)}function C(k){k<0||k>2||(b=0,v=-1,o.idx=k,h=E,g=T,m=a,f=.32+D4(qn[k][0]-.11-E,qn[k][1]+.36-T)*.71,p=a+f,o.turn=o.look=0)}function R(k){if(k==="demo"){I(!0);return}if(k==="restart"){I(!1);return}if(k==="standby"){I(!1),o.crew=!0,o.loop=1,u=0;return}if(k==="deploy"){if((o.demo||o.done)&&R("standby"),o.crew&&o.deployed){o.deployed=!1,b=0,v=-1,u=0,i.call?.("home");return}o.pilot&&(S.stop(),M=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,x=-1,o.look=o.turn=0,u=1,E=-.13,T=-.34,n.group.rotation.y=0,C(o.fix.findIndex(q=>q<3)),f=1.52,p=a+f,y=a,i.call?.("out");return}if(o.crew&&k!=="pilot"&&k!=="drive")return;if(k==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,S.init(),o.x=E,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&I(!1),o.pilot||S.init(),b=0,v=-1,u=1,S.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){k==="drive"?(S.stop(),o.mode="drive",n.group.visible=!1):k==="camera"?o.mode="eyes":k==="center"?S.center():k==="strike"&&o.mode==="eyes"&&S.strike();return}if(k==="strike"||k==="repair"){if(o.demo&&o.done&&I(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let q=o.fix.findIndex(Z=>Z<3);if(q<0)return;C(q)}b=mp(3-o.fix[o.idx],k==="repair"?3:b+1);return}if(k==="drive"){o.crew&&(o.pilot=!0,S.init(),S.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,b=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let G=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}G&&k!=="camera"&&(o.mode="eyes"),k==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(k==="left"||k==="right")&&C((o.idx+(k==="left"?2:1))%3),typeof k=="number"&&o.idx!==k&&C(k)}I();function F(k,G={}){a+=k,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?I(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",_=Ci((a-4.15)/.6)*(1-Ci((a-5.25)/.6)),(w===0&&a>5.72||w===1&&a>8.64)&&(w++,C(A[w]))):_=0;let q=o.mode==="drive",Z=0;if(o.pilot)q||(Z=S.walk(k,G,a,n));else{let B=o.crew&&o.deployed;B&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(C(o.fix.findIndex(Le=>Le<3)),f=1.06,p=a+f,i.call?.("move")),o.look+=((o.crew?0:G.look||_||0)-o.look)*(1-$u(-k*9)),o.turn+=((o.crew?0:G.turn||0)-o.turn)*(1-$u(-k*8)),u=Be(u+(q?-k:k)*1.38,0,1);let oe=qn[o.idx],de=Be((a-m)/f,0,1),Me=Ci(de);E=h+(oe[0]-.038-h)*Me,T=g+(oe[1]+.36-g)*Me;let Pe=(!o.crew||B)&&!q&&Me===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,pe=B?a>p+.24:o.demo?a>1.79&&a>p+.24:G.hit||b>0;Pe||(v=-1),Pe&&pe&&a-l>(B?.62:.354)&&o.fix[o.idx]<3&&v<0&&(v=a),v>=0&&a-v>=.127&&(v=-1,c=l=a,i.hammer(),b=pp(0,b-1),o.fix[o.idx]++,t.hp=mp(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(M=!0,x=a));let P=v>=0?.88*Ci((a-v)/.127):1-Ci((a-c)/.276);o.busy=b>0||v>=0,o.hit=P,o.done=M,o.moving=Me<1||u<1,o.label=oe[2],Z=o.moving?1:0;let ce=Ci(u),_e=-.31+(T+.31)*ce,Te=o.mode==="eyes"&&u>.8,ge=.102*(1-Ci((Math.abs(E)-.26)/.13))*(1-Ci((-_e-1.03)/.22)),Fe=Te?1.133+.063*(_e+1.5)+ge+.012*Z*ns(24*a):Ba(E*ce,_e);n.group.position.set(E*ce,Fe,_e),o.travel=de,o.cheer=B&&o.done?Ci((a-x-.28)*3)*(1-Ci((a-x-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!B&&(Z=0),n.group.visible=u>.015&&(!o.crew||B),n.group.scale.setScalar(pp(.01,ce)),n.update(a,P,Te,Z,o.cheer,{progress:de,dx:oe[0]-.038-h,dz:oe[1]+.36-g})}r.forEach((B,oe)=>B.update(a,o.fix[oe],oe===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,q&&!o.demo?(d=Be(d+(G.steer||0)*k*7,-6.3,6.3),t.v=Be(t.v+(G.gas?10:G.brake?-14:0)*k,12,39)):(d*=$u(-k*1.5),t.v+=(25+2*ns(a*.85)-t.v)*(1-$u(-k*1.5))),t.s+=k*t.v,o.distance=mp(900,t.s-38);let ne=a%36,K=[d,-4.8,4.8,-4.4],H=[0,-35+ne*6,46-ne*4,28+ne*2];for(let B of e.list){let oe=B.i;B.s=t.s+H[oe],oe&&(B.v=t.v+[0,6,-4,2][oe]),B.x=pt(B.s)+K[oe]+(oe?.36*ns(a+oe):0),B.y=Re(B.x,B.s),B.yaw=dp(Ji(B.s))+(oe||!q?0:(G.steer||0)*.113),B.pitch=dp((Re(B.x,B.s+1)-Re(B.x,B.s-1))*.5),B.roll=dp((Re(B.x+.9,B.s)-Re(B.x-.9,B.s))*.556),B.vx=B.v*ns(B.yaw),B.steer=Be(Ji(B.s+6)-Ji(B.s-6),-.5,.5)}i.update(t.v,Z*(q?0:1))}let U=new gp,V=new gp,O=new gp;function Q(k,G,q){let Z=q.children[0];if(s.parent!==Z&&Z.add(s),Z.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let K=n.group.position;if(o.pilot){let H=ns(o.yaw),B=xg(o.yaw),oe=xg(o.pitch);U.set(K.x-.065*H,K.y+.51,K.z+.065*B),V.set(U.x+H*oe,U.y-ns(o.pitch),U.z-B*oe)}else U.set(K.x,K.y+.51+.004*ns(a*19),K.z+.065),V.set(K.x+.032+.6*o.turn,K.y+.113+.455*o.look,K.z-.382);k.fov=70,k.near=.026}else if(o.crew){let K=o.deployed?Ci((a-y)/1.37):0,H=n.group.position,B=pp(0,.94-k.aspect)*1.85,oe=H.x*K,de=-1.06+(H.z+1.1)*K;U.set(oe-1.43+.38*K+.15*ns(a*.71),2.39-.37*K+B*.39,de-3.18+1.4*K-B),V.set(oe*.89,1.43+K*.023,de-.062),k.fov=35+B*7,k.near=.056}else if(o.mode==="drive")U.set(0,3.54,7.4),V.set(0,1.16,-7.8),k.fov=57,k.near=.14;else{let K=o.demo?1-Ci((a-.22)/2.04)+Ci((a-12.1)/2.6):.105,H=ns(a*.43)*.27;U.set(-1.71-1.7*K+H,2.03+.58*K,-3.33-2.72*K),V.set(-.075,1.395-.32*K,-1.03+.96*K),k.fov=37,k.near=.074}k.position.copy(Z.localToWorld(U)),G.copy(Z.localToWorld(V)),k.lookAt(G),k.updateProjectionMatrix(),k.updateMatrixWorld(),o.marks=r.map(({part:K})=>(O.set(0,.104,0),K.localToWorld(O).project(k),[(1+O.x)*50,(1-O.y)*50,O.z]))}return{sim:e,p:t,state:o,view:Q,update:F,act:R,bot:n}}var gt=i=>document.getElementById(i),nh=[...document.querySelectorAll(".mark")],yg=[...document.querySelectorAll(".panelButton")],lc=new Set,mo=i=>lc.has(i),rh=pg(),an=vg(rh),Ie=an.state,ju=["Left intake","Nose plate","Right intake"],Cs=!1,vp=!1,yp=!1,xo=!1,Rs=!1,Qu=new URLSearchParams(location.search),L4=_p(),ur=bp(gt,Ie,cc,Qu),vo,eh,ih=!1,xp=0,th=0,Yt=(i,e)=>{gt(i).textContent!==String(e)&&(gt(i).textContent=e)};function cc(){if(!vp){vp=!0,Cs=!0;try{rh.start()}catch{Cs=!1}Yt("sound",Cs?"Sound on":"Sound off")}}function go(){ih||(ih=!0,vo=dg(gt("road"),an),vo.reset(),eh?.dispose(),gt("quality").hidden=!0,Yt("renderer","Lite"))}function U4(){if(new URLSearchParams(location.search).has("lite"))return go();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return go();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return go();i.addEventListener("webglcontextlost",go),eh=new Fl({canvas:i,context:e,antialias:!1,alpha:!1}),eh.setSize(innerWidth,innerHeight,!1),vo=sg(gt("road"),eh,an),vo.reset(an.sim)}catch{go()}}function wn(i){cc(),Rs=!1,Ie.crew&&i==="reset"?an.act("standby"):Ie.crew&&i==="cycle"?an.act("drive"):Ie.pilot&&i==="reset"?(an.act("restart"),an.act("pilot")):Ie.pilot&&typeof i=="number"?an.act("strike"):i==="try"||i==="reset"?(an.act("restart"),an.act("camera"),i==="try"&&an.act("repair")):i==="cycle"?an.act(Ie.mode==="drive"?"camera":"drive"):typeof i=="number"?(Ie.mode==="drive"&&an.act("camera"),an.act(i),an.act("repair")):an.act(i),Yt("status",i==="demo"?"Replaying demo":i==="cycle"&&Ie.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+ju[Ie.idx]:"Switching view")}gt("sound").onclick=()=>{if(!vp){cc();return}Cs=!Cs,rh.mute(!Cs),Yt("sound",Cs?"Sound on":"Sound off")};gt("deploy").onclick=()=>wn("deploy");gt("pilot").onclick=()=>wn("pilot");gt("replay").onclick=()=>wn("demo");gt("reset").onclick=()=>wn("reset");gt("eye").onclick=()=>wn("camera");gt("exit").onclick=()=>wn("cycle");gt("look").onclick=()=>{if(Ie.pilot)return wn("center");cc(),Rs=!Rs};var _g=-1/0;gt("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Ie.pilot||Ie.mode!=="eyes"||Ie.done||(i.preventDefault(),_g=performance.now(),wn("strike"))};gt("primary").onclick=i=>{i.detail&&performance.now()-_g<650||(Ie.crew?wn(Ie.done?"standby":"deploy"):Ie.pilot?wn(Ie.mode==="drive"?"pilot":Ie.done?"drive":"strike"):Ie.demo||Ie.mode==="drive"&&Ie.done?wn("try"):Ie.mode==="drive"?wn("camera"):Ie.done?wn("drive"):wn("repair"))};for(let i of[nh,yg])i.forEach((e,t)=>e.onclick=()=>wn(t));gt("road").onclick=i=>{if(Ie.pilot||Ie.crew)return;if(Ie.demo){wn("try");return}if(Ie.mode==="drive"||Ie.done)return;if(Rs){Rs=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=Ie.idx;for(let[s,[o,a,l]]of(Ie.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?wn(r):wn("strike")};var Ku={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!Ku[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(lc.add(e),cc(),Ie.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&wn(t);return}if(Ie.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&wn(t);return}Ie.mode==="drive"&&["left","right"].includes(Ku[e])||Ku[e]&&wn(Ku[e])}});addEventListener("keyup",i=>lc.delete(i.code));addEventListener("blur",()=>{lc.clear(),ur.reset()});document.addEventListener("visibilitychange",()=>{yp=document.hidden,rh.mute(yp||!Cs),lc.clear(),ur.reset(),th=0});function F4(){let i;try{i=navigator.getGamepads?.()}catch{}let e=L4(i,Ie,wn),t=ur.axes;xo=e.connected;let n=(l,c)=>Number(mo(l))-Number(mo(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:mo("Space")||e.hit,look:mo("KeyW")||mo("ArrowUp")||e.up||Rs?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||mo("ArrowUp")||e.gas,brake:s>.23||mo("ArrowDown")||e.brake}}function N4(i){let e=ur.enabled;Yt("mode",i?"Manual drive":"Autodrive  /  "+(xo?"Pad online":e?"Touch":"Manual bot")),Yt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=Ie.target>=0,n=i?"You have the wheel":Ie.done?"Armor restored":Ie.notice>0?Ie.feedback:Ie.label+"  \xB7  "+(t?Ie.fix[Ie.idx]+"/3  \xB7  In reach":Ie.pitch<=.32?"Look down":Ie.range<.45?"Step closer":"Follow the orange dots");Yt("status",n),Yt("help",i?e?"Move stick up for gas, down to brake":xo?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Ie.done?"Take the wheel or reset to practice again":e?(ur.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":xo?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),Yt("primary",i?"Pilot 42":Ie.done?"Drive":"Hammer"),gt("primary").disabled=!1,gt("primary").classList.toggle("armed",t&&!Ie.done&&!i),gt("primary").classList.toggle("swing",Ie.hit>.48),gt("eye").hidden=gt("stations").hidden=!0,gt("look").hidden=i,gt("exit").hidden=i||Ie.done,Yt("look","Center");let r=gt("pointer").style;r.left=50+Ie.x*53+"%",r.top=50+Ie.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Ie.yaw+"rad)",qn.forEach(([s,o],a)=>{let l=gt("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Ie.fix[a]===3?"fixed":a===Ie.target?"hot":""}),gt("scope").hidden=i}function B4(){gt("scope").hidden=gt("stations").hidden=gt("eye").hidden=gt("look").hidden=!0,gt("exit").hidden=gt("reset").hidden=!1,gt("primary").disabled=!1;for(let i of nh)i.hidden=!0;Yt("primary",Ie.done?"Reset track":Ie.deployed?"Recall 42":"Deploy 42"),Yt("exit","Drive"),Yt("view","42   /   Exterior"),Yt("mode","Autodrive  /  "+(Ie.deployed?Ie.done?"All clear":"Repairing":"Standby")),Yt("status",Ie.done?"42  /  Armor restored":Ie.deployed?Ie.label+"  \xB7  "+(Ie.moving?"Crawling":Ie.fix[Ie.idx]===3?"Repaired":Ie.fix[Ie.idx]+" / 3 hits"):"42 ready  /  "+(3-Ie.fix.filter(i=>i===3).length)+" panels left"),Yt("help",Ie.done?"Drive or reset the repair loop":xo?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function O4(){let i=Ie.mode==="drive",e=Ie.mode==="eyes",t=Ie.fix.filter(r=>r===3).length;if(ur.refresh(),document.body.classList.toggle("crew",Ie.crew),gt("deploy").hidden=Ie.crew||Ie.done&&Ie.pilot,Yt("pilot","Pilot 42"),Yt("reset","Reset"),gt("pilot").hidden=Ie.pilot,gt("layout").hidden=!(Ie.pilot&&ur.enabled),gt("quality").href=Ie.pilot?"?lite=1&pilot=1"+(ur.enabled?"&layout="+ur.layout:""):Ie.crew?"?lite=1&crew=1":"?lite=1",Yt("hp",an.p.hp),Yt("repaired",t+" / 3 repaired"),gt("bar").firstElementChild.style.cssText="width:"+an.p.hp+"%;background:"+(Ie.done?"var(--mint)":"var(--orange)"),Yt("mph",Math.round(an.p.v*2.237)),Yt("lap","Loop "+String(Ie.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Ie.distance)+" / 900 m"),Ie.crew){B4();return}if(Ie.pilot){gt("reset").hidden=!1,Yt("exit","Drive");for(let r of nh)r.hidden=!0;N4(i);return}gt("scope").hidden=!0;let n=Ie.fix[Ie.idx]<3?Ie.idx:Ie.fix.findIndex(r=>r<3);Yt("mode",Ie.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),Yt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),Yt("status",Ie.done?"Armor restored":i?"You have the wheel":Ie.look>.55?"Road ahead":Ie.label+"   /   "+(Ie.moving?"Moving":Ie.fix[Ie.idx]===3?"Repaired":Ie.fix[Ie.idx]+" of 3 strikes")),Yt("help",Ie.demo?"Click Start repair to fix the first panel.":i?xo?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Ie.done?"All panels repaired. Take the wheel or reset.":xo?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),Yt("primary",Ie.demo||i&&Ie.done?"Start repair":i?"Pilot 42":Ie.done?"Drive":Ie.busy?"Repairing\u2026":"Repair "+ju[n]),gt("primary").disabled=!!(Ie.busy&&!Ie.demo&&!i&&!Ie.done),gt("eye").hidden=i||Ie.demo,gt("look").hidden=!e||Ie.demo,gt("exit").hidden=i||Ie.done||Ie.demo,gt("reset").hidden=Ie.demo,gt("stations").hidden=Ie.demo||i||Ie.done,Yt("look",Rs?"Look down":"Look up"),Yt("eye",e?"Exterior":"Bot view"),Yt("exit","Drive"),gt("primary").classList.remove("armed","swing"),yg.forEach((r,s)=>{r.textContent=ju[s]+"  "+(Ie.fix[s]===3?"\u2713":Ie.fix[s]+"/3"),r.className="panelButton "+(Ie.fix[s]===3?"fixed":s===Ie.idx?"active":""),r.disabled=Ie.fix[s]===3}),nh.forEach((r,s)=>{let[o,a,l]=Ie.marks?.[s]||[0,0,2];r.hidden=i||Ie.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Ie.fix[s]===3||Ie.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Ie.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Ie.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+ju[s]))})}function bg(i){let e=th?(i-th)*.001:.016;if(th=i,!yp){ih||(xp=e>.18?xp+1:0,(xp>=3||e>1.5)&&go());let t=F4(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);an.update(r,t),n-=r,(Ie.wrapped||Ie.time<.07)&&(Rs=!1,vo.replay())}while(n>1e-5);try{vo.draw(an.sim,an.p,Math.min(e,.064),0)}catch(r){if(ih)throw r;go(),vo.draw(an.sim,an.p,.016,0)}O4(),gt("load").hidden=!0}requestAnimationFrame(bg)}Qu.has("pilot")||Qu.has("layout")?an.act("pilot"):Qu.has("crew")&&an.act("standby");gt("load").querySelector("a").href=Ie.pilot?"?lite=1&pilot=1"+(ur.enabled?"&layout="+ur.layout:""):Ie.crew?"?lite=1&crew=1":"?lite=1";U4();requestAnimationFrame(bg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
