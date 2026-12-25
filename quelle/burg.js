/* ---------- Die Burg: ein einziger Bau in der Mitte. Jeden Tag kommt ein Anbau dazu, passende Anbauten verbinden sich zu Burg-Kombis ---------- */
const BGX=0,BGZ=-97,KES=[-64,16],HAN=[196,-76];let BGR=46;const yardD=(x,z)=>hyp(x/1.12,z+40)*88/126;
const chr=()=>RUN&&RUN.char||CHARS[pickI].id;
/* s: Bild am Bau, own: gehört zum Stil dieses Helden und kommt öfter */
const BAU={feuer:{n:'Feuerschalen',t:'Gegner nahe der Burg brennen',give:'brand',s:'a_feuer',r:105,own:'holz'},
eis:{n:'Eissteine',t:'Gegner nahe der Burg frieren ein',give:'frost',s:'a_eis',r:110,own:'jagd'},
donner:{n:'Thorshammer',t:'Schleudert Blitze von der Burg',give:'blitz',s:'a_donner',r:190,own:'skalde'},
dorn:{n:'Dornenring',t:'Stößt Gegner von der Burg weg',s:'a_dorn',r:66,own:'jagd'},
trommel:{n:'Kriegstrommel',t:'Nahe der Burg greifst du schneller an',s:'a_trommel',r:140,own:'holz'},
seele:{n:'Seelenrabe',t:'Tote nahe der Burg geben doppelt Funken',s:'a_seele',r:150,own:'skalde'},
turm:{n:'Bogenturm',t:'Schießt auf alles, was näher kommt',s:'a_turm',r:200,own:'jagd'},
drache:{n:'Drachenbug',t:'Speit Feuer auf den nächsten Gegner',give:'brand',s:'a_drache',r:130,own:'holz'},
baum:{n:'Eschenspross',t:'Nahe der Burg heilst du langsam',s:'a_baum',r:120,own:'skalde'},
schatz:{n:'Drachenhort',t:'Jeden Morgen Silber',s:'a_schatz',r:0}};
for(const k in BAU)BAU[k].r=Math.round(BAU[k].r*1.2);
const BKO={dampf:{a:['feuer','eis'],n:'Dampfkessel',t:'Alle fünf Sekunden betäubt heißer Dampf ringsum'},
gewitter:{a:['eis','donner'],n:'Eisgewitter',t:'Blitze treffen Gefrorene dreifach'},
takt:{a:['donner','trommel'],n:'Thors Takt',t:'Der Hammer schlägt doppelt so oft'},
brandpfeil:{a:['turm','feuer'],n:'Brandpfeile',t:'Der Turm schießt mit Feuer'},
frostpfeil:{a:['turm','eis'],n:'Frostpfeile',t:'Der Turm friert Gegner ein'},
salve:{a:['turm','trommel'],n:'Salve',t:'Der Turm schießt drei Pfeile auf einmal'},
glut:{a:['dorn','feuer'],n:'Glutdornen',t:'Wer sich sticht, explodiert in Flammen'},
eisdorn:{a:['dorn','eis'],n:'Splitterwall',t:'Dornen zersprengen Gefrorene'},
weltbrand:{a:['drache','feuer'],n:'Weltenbrand',t:'Der Drache speit doppelt so oft'},
donnerdrache:{a:['drache','donner'],n:'Sturmdrache',t:'Der Drache speit Blitze hinterher'},
ahnen:{a:['seele','baum'],n:'Ahnenbaum',t:'Jeder Tote an der Burg heilt dich'},
gold:{a:['seele','schatz'],n:'Goldrausch',t:'Tote an der Burg lassen Silber fallen'},
fest:{a:['trommel','baum'],n:'Erntefest',t:'Im Takt der Trommel heilst du doppelt'},
beute:{a:['drache','schatz'],n:'Hortwächter',t:'Der Drache trifft doppelt hart'}};
const bLv=id=>{const b=RUN&&RUN.baut&&RUN.baut.find(b=>b.id===id);return b?b.lv:0},hasB=id=>bLv(id)>0,bko=k=>hasB(BKO[k].a[0])&&hasB(BKO[k].a[1]),bkoAll=()=>Object.keys(BKO).filter(bko);
/* neue Kombis, die ein Anbau öffnen würde */
const bkoNew=id=>hasB(id)?[]:Object.keys(BKO).filter(k=>BKO[k].a.includes(id)&&hasB(BKO[k].a.find(x=>x!==id)));
const WEG={
bollwerk:{c:'holz',n:'Bollwerk',t:'Alle vier Sekunden wirft die Burg alles zurück',col:'#c8402e'},
esse:{c:'holz',n:'Glutesse',t:'Brennende Gegner nehmen 40 % mehr Schaden',col:'#f08a2c',give:'brand'},
methalle:{c:'holz',n:'Methalle',t:'Jeder Anbau macht dich 5 % schneller im Angriff',col:'#e0b050'},
hochsitz:{c:'jagd',n:'Hochsitz',t:'Von der Burg fliegen ständig Pfeile',col:'#5a9a5a'},
fallen:{c:'jagd',n:'Fallenring',t:'Wer sich der Burg nähert, läuft in Fallen',col:'#b5582c'},
raben:{c:'jagd',n:'Rabenhorst',t:'Raben holen alle Funken und jagen den Stärksten',col:'#5468a8'},
runen:{c:'skalde',n:'Runenkreis',t:'Blitze springen von der Burg durch die Reihen',col:'#9a6ae0',give:'blitz'},
frost:{c:'skalde',n:'Frosthain',t:'Gefrorene nehmen 40 % mehr Schaden',col:'#7ac8f0',give:'frost'},
ahnen:{c:'skalde',n:'Ahnenkreis',t:'Nach 25 Toten an der Burg folgt eine Druckwelle',col:'#6ac07a'}};
const ate=k=>!!(RUN&&RUN.ml&&RUN.ml.includes(k));
const AT=[-58,58,-92,92,-34,34,-124,124],atPos=i=>{const q=AT[i]*Math.PI/180;return[Math.sin(q)*(BGR+17),BGZ+Math.cos(q)*(BGR+13)]};
const stage=()=>{if(!RUN)return 1;const n=RUN&&RUN.baut?RUN.baut.length:Math.min(4,META.hof.hut+1);return n>=5?3:n>=2?2:1},bCost=()=>Math.round((12+RUN.baut.reduce((a,b)=>a+b.lv,0)*6)*(META.hof.smith>=2?.75:1));
const bHpMax=()=>5+stage()*2,bUp=()=>S&&S.bhp>0;
/* Alles, was zur Burg gehört, an seinen Platz */
function bauProps(){props=props.filter(p=>!p.bau&&!p.site&&!p.burg);const c=chr();BGR=[0,50,66,74][stage()];props.push({burg:1,main:1,spr:WP['burg_'+c+stage()],x:BGX,z:BGZ,r:BGR,solid:1});
 if(RUN&&(!RUN.baut||RUN.night>=3))props.push({site:'kessel',spr:WP.kessel,x:KES[0],z:KES[1],r:9,solid:1});
 if(RUN&&RUN.baut)RUN.baut.forEach((b,i)=>{const[x,z]=atPos(i);b.x=x;b.z=z;props.push({bau:b,spr:WP[BAU[b.id].s],x,z,r:0})});
 if(S&&S.tag){if(RUN.night>=3)props.push({site:'handel',spr:WP.haendler,x:HAN[0],z:HAN[1],r:26,solid:1});for(const e of S.evs||[])if(!e.done&&e.k!=='ader'&&e.k!=='eiche')props.push({site:'ev',ev:e,spr:{truhe:WP.truhe,grab:WP.grab,opfer:WP.opfer,lauf:WP.m_runen,wrack:WP.boot,busch:WP.schilf}[e.k],x:e.x,z:e.z,r:e.k==='wrack'?17:14,solid:1})}if(RUN&&RUN.feld)for(const f of RUN.feld)props.push({burg:1,feld:f,spr:feldSpr(f.k),x:f.x,z:f.z,r:0});props.sort((a,b)=>a.z-b.z)}
/* ---------- In der Nacht ---------- */
const bStr=()=>(1+.26*nm())*(ate('brot')?1.5:1);
function bNear(R){const L=[];for(const e of S.en)if(!e.dead&&!(e.rise>0)&&hyp(e.x-BGX,e.z-BGZ)<R)L.push(e);return L}
const bHurt=(e,d,k,kx=0,kz=0)=>{curW=null;dmS=k;hurt(e,d,kx,kz)};
function spit(e,n){/* Drachenfeuer in einem Kegel */const a=Math.atan2(e.z-BGZ,e.x-BGX);sfx('feuer');for(let i=0;i<30;i++){const q=.3+Math.random()*.7,o=a+(Math.random()-.5)*.7;S.parts.push({x:BGX,y:26,z:BGZ,vx:Math.cos(o)*230*q,vy:-10+Math.random()*30,vz:Math.sin(o)*230*q,l:.5,c:['#ffe9a0','#ffb45a','#e0562c'][i%3],s:3})}for(const o of bNear(BAU.drache.r+10)){let d=Math.atan2(o.z-BGZ,o.x-BGX)-a;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)<.5){o.burn=Math.max(o.burn||0,2.5);bHurt(o,n,'b_drache',Math.cos(a)*.4,Math.sin(a)*.4)}}}
function arrowB(t,dm,o=0){const dx=t.x-BGX,dz=t.z-BGZ,a=Math.atan2(dz,dx)+o;S.shots.push({k:'pfeil',x:BGX,z:BGZ,vx:Math.cos(a)*260,vz:Math.sin(a)*260,l:.95,pierce:0,hit:new Set(),dm,gf:1,wg:1,br:bko('brandpfeil'),fr:bko('frostpfeil')})}
function stepBau(dt){if(!RUN.baut||S.tag||S.lab)return;S.aura=0;if(S.bhp===undefined)S.bhp=RUN.bhp===undefined?bHpMax():Math.min(bHpMax(),RUN.bhp);if(S.bhp<=0||S.bfz>0){if(S.bfz>0)S.bfz-=dt;return}const h=S.hero,hd=hyp(h.x-BGX,h.z-BGZ),m=bStr();
 if(bko('dampf')&&(S.kD=(S.kD===undefined?3:S.kD)-dt)<=0){const L=bNear(125);S.kD=L.length?5:.5;if(L.length){sfx('wipe');for(let i=0;i<34;i++){const a=i/34*6.283;S.parts.push({x:BGX+Math.cos(a)*40,y:6+Math.random()*12,z:BGZ+Math.sin(a)*40,vx:Math.cos(a)*120,vy:20,vz:Math.sin(a)*120,l:.7,c:i%2?'#f3ede1':'#c4d8e8',s:4})}for(const e of L){e.stun=Math.max(e.stun||0,1);bHurt(e,2.4*m,'k_dampf')}}}
 for(const b of RUN.baut){const B=BAU[b.id],L=[0,1,1.7,2.6][b.lv]*m,R=B.r*(1+.12*(b.lv-1));b.t=(b.t||Math.random())-dt;
  if(b.id==='trommel'){if(hd<R)S.aura=.08+.09*b.lv;if(b.t<=0){b.t=.62;b.bt=.12;if(S.aura&&Math.random()<.5)S.fx.push({k:'ring',x:BGX,z:BGZ,r:R,l:.3})}}
  else if(b.id==='baum'){if(hd<R){h.hp=Math.min(ST().hp,h.hp+(.25+.25*b.lv)*(bko('fest')?2:1)*dt);if(Math.random()<dt*3)S.parts.push({x:h.x+(Math.random()-.5)*14,y:4,z:h.z,vx:0,vy:26,vz:0,l:.7,c:'#9fe07a',s:2})}}
  else if(b.id==='dorn'){for(const e of bNear(R)){if(e.k==='boss'||e.node)continue;const dx=e.x-BGX,dz=e.z-BGZ,d=hyp(dx,dz)||1;if(!(e.thT>S.t)){e.thT=S.t+.6;let q=1.7*L;if(bko('eisdorn')&&e.slow>0){q*=3;splash(e.x,e.z,0,0,0,ICE)}if(bko('glut')){e.burn=Math.max(e.burn||0,2);if(Math.random()<.35){S.fx.push({k:'ring',x:e.x,z:e.z,r:26,l:.25});for(const o of S.en)if(o!==e&&!o.dead&&hyp(o.x-e.x,o.z-e.z)<26)bHurt(o,1.5*L,'k_glut')}}bHurt(e,q,'b_dorn',dx/d*1.1,dz/d*1.1)}}}
  else if(b.t<=0){
   if(b.id==='feuer'){b.t=.7;for(const e of bNear(R)){e.burn=Math.max(e.burn||0,1.8);bHurt(e,.45*L,'b_feuer')}for(let i=0;i<4;i++){const a=Math.random()*6.283;S.parts.push({x:BGX+Math.cos(a)*R,y:2,z:BGZ+Math.sin(a)*R,vx:0,vy:46,vz:0,l:.4,c:i%2?'#ffb45a':'#e0562c',s:2})}}
   else if(b.id==='eis'){const N=bNear(R).filter(e=>!(e.noF>S.t));b.t=N.length?4-.5*b.lv:.4;for(const e of N){e.slow=Math.max(e.slow||0,1.6+.3*b.lv);bHurt(e,.9*L,'b_eis')}if(N.length){S.fx.push({k:'ring',x:BGX,z:BGZ,r:R,l:.35});for(let i=0;i<7;i++){const a=i/7*6.283+S.t;S.fx.push({k:'spike',x:BGX+Math.cos(a)*R*.75,z:BGZ+Math.sin(a)*R*.75,r:13,l:.45})}sfx('eis')}}
   else if(b.id==='donner'){const N=bNear(R).sort((p,q)=>hyp(p.x-BGX,p.z-BGZ)-hyp(q.x-BGX,q.z-BGZ)).slice(0,b.lv);b.t=N.length?2.2*(bko('takt')?.5:1):.3;if(N.length){S.lights.push({x:BGX,z:BGZ,r:110,l:.16,m:.16});sfx('blitz')}for(const e of N){S.fx.push({k:'bolt',x:b.x,z:b.z-50,x2:e.x,z2:e.z,l:.16});bolt=1;bHurt(e,3*L*(bko('gewitter')&&e.slow>0?3:1),'b_donner');bolt=0;splash(e.x,e.z,0,0,0,VOLT)}}
   else if(b.id==='turm'){const N=bNear(R).sort((p,q)=>hyp(p.x-BGX,p.z-BGZ)-hyp(q.x-BGX,q.z-BGZ));b.t=N.length?1.15:.25;if(N[0])for(const o of bko('salve')?[-.16,0,.16]:[0])arrowB(N[0],2.2*L,o)}
   else if(b.id==='drache'){const N=bNear(R).sort((p,q)=>hyp(p.x-BGX,p.z-BGZ)-hyp(q.x-BGX,q.z-BGZ));b.t=N.length?3.8*(bko('weltbrand')?.5:1):.3;if(N[0]){spit(N[0],2.6*L*(bko('beute')?2:1));if(bko('donnerdrache')){bolt=1;for(const e of N.slice(0,3)){S.fx.push({k:'bolt',x:BGX,z:BGZ-30,x2:e.x,z2:e.z,l:.16});bHurt(e,2.4*L,'k_donnerdrache')}bolt=0}}}
   else b.t=1}}}
function stepWeg(dt){const w=RUN.weg,h=S.hero,m=bStr()*(.6+.2*RUN.baut.length);if(!w||S.tag||S.lab||S.bhp<=0)return;if((S.wt=(S.wt===undefined?1:S.wt)-dt)>0)return;
 if(w==='bollwerk'){S.wt=4;S.fx.push({k:'ring',x:BGX,z:BGZ,r:140,l:.35},{k:'ring',x:BGX,z:BGZ,r:80,l:.35});S.shake=Math.max(S.shake,.12);sfx('slam');for(const e of bNear(140)){const dx=e.x-BGX,dz=e.z-BGZ,d=hyp(dx,dz)||1;bHurt(e,2.6*m,'weg',dx/d*2.2,dz/d*2.2)}}
 else if(w==='hochsitz'){const N=bNear(210);S.wt=N.length?.42:.2;if(N.length)arrowB(N[Math.random()*N.length|0],1.6*m)}
 else if(w==='fallen'){S.wt=.15;for(const e of bNear(150)){const d=hyp(e.x-BGX,e.z-BGZ);if(d>118&&!(e.gT>S.t)&&e.k!=='boss'){e.gT=S.t+5;e.stun=Math.max(e.stun||0,.9);S.fx.push({k:'hit',x:e.x,z:e.z,r:9,l:.16});bHurt(e,4*m,'weg');if(Math.random()<.3)sfx('klirr')}}}
 else if(w==='runen'){let cur=bNear(190).sort((p,q)=>hyp(p.x-BGX,p.z-BGZ)-hyp(q.x-BGX,q.z-BGZ))[0],px=BGX,pz=BGZ-40;S.wt=cur?1.4:.3;const seen=new Set();if(cur)sfx('blitz');for(let i=0;i<5&&cur;i++){seen.add(cur);S.fx.push({k:'bolt',x:px,z:pz,x2:cur.x,z2:cur.z,l:.16});px=cur.x;pz=cur.z;const c=cur;cur=S.en.find(e=>!e.dead&&!seen.has(e)&&hyp(e.x-px,e.z-pz)<70);bolt=1;bHurt(c,2.6*m,'weg');bolt=0}}
 else if(w==='raben'){S.wt=1.6;for(const q of S.gems)if(q.t>1)q.pull=1;let t=null;for(const e of S.en)if(!e.dead&&!(e.rise>0)&&hyp(e.x-h.x,e.z-h.z)<210&&(!t||e.hp>t.hp))t=e;if(t){S.fx.push({k:'rabe',x:BGX,z:BGZ,x2:t.x,z2:t.z,l:.4});later(.32,()=>{if(!t.dead)bHurt(t,4.2*m,'weg')})}}
 else S.wt=1}
/* Tote an der Burg */
function ahn(e){if(!RUN||!RUN.baut||S.tag||S.lab||hyp(e.x-BGX,e.z-BGZ)>160)return;if(bko('ahnen'))S.hero.hp=Math.min(ST().hp,S.hero.hp+.35);if(bko('gold')&&Math.random()<.12)RUN.silver+=2;
 if(RUN.weg!=='ahnen')return;S.ah=(S.ah||0)+1;if(S.ah<25)return;S.ah=0;later(.05,()=>{S.shake=Math.max(S.shake,.25);sfx('slam');S.lights.push({x:BGX,z:BGZ,r:240,l:.5,m:.5});for(const r of[60,120,180])S.fx.push({k:'ring',x:BGX,z:BGZ,r,l:.4});const m=bStr()*(.6+.2*RUN.baut.length);for(const o of bNear(185)){const d=hyp(o.x-BGX,o.z-BGZ)||1;bHurt(o,6*m,'weg',(o.x-BGX)/d*1.6,(o.z-BGZ)/d*1.6)}})}
function hitBau(n){if(!(S.bhp>0))return;S.bhp-=n;S.shake=Math.max(S.shake,.14);sfx('stein');for(let i=0;i<12;i++)S.parts.push({x:BGX+(Math.random()-.5)*60,y:6+Math.random()*30,z:BGZ+20,vx:(Math.random()-.5)*80,vy:30+Math.random()*50,vz:0,l:.45,c:i%2?'#9a6a40':'#8a9498',s:3});if(S.bhp<=0){S.bhp=0;S.shake=.4;if(!bot)big('Die Burg brennt','Ihre Anbauten schweigen, bis du sie reparierst','bad');sfx('slam')}}
/* ---------- Bauen: jeden Tag eine Wahl aus zwei ---------- */
function bauPick(n,own=1){const P=[];for(const id in BAU){const l=bLv(id);if(l>=3||id==='schatz'&&l>=1||!l&&RUN.baut.length>=8)continue;P.push({id,w:(BAU[id].own===RUN.char&&own?2.2:1)*(l?.9:1)*(bkoNew(id).length?1.9:1)})}const o=[];while(o.length<n&&P.length){let t=Math.random()*P.reduce((a,p)=>a+p.w,0),i=0;while((t-=P[i].w)>0)i++;o.push(P.splice(i,1)[0].id)}return o}
function bauAdd(id){const s0=stage(),nw=bkoNew(id),b=RUN.baut.find(b=>b.id===id);if(b)b.lv++;else RUN.baut.push({id,lv:1,hp:1});RUN.bhp=bHpMax();bauProps();for(const p of props)if(p.bau&&p.bau.id===id||p.main)p.grow=.35;const up=stage()>s0;S.shake=up?.4:.18;sfx('bau');S.lights.push({x:BGX,z:BGZ,r:up?220:130,l:.4,m:.4});S.fx.push({k:'ring',x:BGX,z:BGZ,r:up?120:70,l:.4});for(let k=0;k<(up?80:36);k++)S.parts.push({x:BGX+(Math.random()-.5)*100,y:Math.random()*50,z:BGZ+(Math.random()-.5)*50,vx:(Math.random()-.5)*70,vy:30+Math.random()*80,vz:0,l:.6,c:k%2?'#d9cfb8':'#e0b050',s:3});
 if(!bot){if(nw.length){big(BKO[nw[0]].n,BKO[nw[0]].t,'gut');sfx('lvl');META.bko=META.bko||{};for(const k of nw)META.bko[k]=1;saveMeta()}else if(up)big(stage()===3?'Eine Festung':'Die Burg wächst',BAU[id].n+(bLv(id)>1?' '+ROM[bLv(id)]:'')+' steht','gut');else sfx('bau')}
 if(stage()===3)tat('burg');if(RUN.baut.length>=4)tat('dorf');if(bLv(id)>=3)tat('meister');if(bkoAll().length>=3)tat('bko');S.pd=1}
function pick3(t,s,O){if(bot){O[Math.random()*O.length|0].f();return}state='choose';stickOff();$('tut').hidden=true;$('bigT').className='';const e=$('weg');e.hidden=false;$('wgT').textContent=t;$('wgS').textContent=s;const L=$('wgL');L.innerHTML='';for(const o of O){const b=document.createElement('button');b.className='wg'+(o.x?' ko':'');b.style.setProperty('--c',o.col||'#e0b050');b.innerHTML=`<div class="wgI">${pic(o.p,'xl')}</div><b>${o.n}</b><i>${o.t}</i>${o.x?`<span>${o.x}</span>`:''}`;b.onclick=()=>{e.hidden=true;state='day';last=performance.now();S.pd=1;S.near='?';o.f()};L.append(b)}sfx('lvl')}
const bauCard=id=>{const l=bLv(id),k=bkoNew(id)[0];return{n:BAU[id].n+(l?' '+ROM[l+1]:''),t:l?'Wirkt stärker und weiter':BAU[id].t,p:'b_'+id,col:k?'#ffd668':'#6b8a9a',x:k?`<em>KOMBO</em>${pic('b_'+BKO[k].a.find(x=>x!==id),'s2')} ${BKO[k].n}: ${BKO[k].t}`:''}};
function bauMenu(){const c=bCost();if(RUN.res.holz<c)return;const O=(S.bo||(S.bo=bauPick(3))).map(id=>({...bauCard(id),f:()=>{RUN.res.holz-=c;S.bo=null;bauAdd(id)}}));if(!O.length){toast('Mehr passt nicht an diese Burg');return}pick3('Was baust du an?',c+' Holz',O)}
function bauGift(t){const O=bauPick(3).map(id=>({...bauCard(id),f:()=>bauAdd(id)}));if(!O.length){RUN.silver+=40;return}pick3(t,'Ein Anbau geschenkt',O)}
function chooseWeg(){const O=Object.keys(WEG).filter(k=>WEG[k].c===RUN.char).sort(()=>Math.random()-.5).slice(0,2).map(k=>({n:WEG[k].n,t:WEG[k].t,p:'w_'+k,col:WEG[k].col,f:()=>{RUN.weg=k;bauProps();S.shake=.4;sfx('bau');saveRun('day');if(!bot)big(WEG[k].n,'Deine Burg hat ihren Namen','gut')}}));pick3('Kröne deine Burg','Das prägt den Rest der Saga',O)}
/* ---------- Boden: ein Hof rund um die Burg, Wege hinaus ---------- */
const WAYS=[[230,-150],[-240,-120],[-210,150],[40,240]];
function burgGround(wx,wz,v,B){const c=chr(),d=yardD(wx,wz),w=d+v*7,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t|0,a[1]+(b[1]-a[1])*t|0,a[2]+(b[2]-a[2])*t|0],BASE={holz:[138,104,68],jagd:[116,110,70],skalde:[112,120,130]}[c],lite=mix(BASE,[236,220,180],.22),mid=mix(BASE,B.dirt[2],.25),dk=mix(BASE,[30,30,34],.36);if(d>88||w>90)return null;
 if(d>74)return w>82?(v<.5?mid:dk):v<.5?mid:lite;if(d>71)return dk;const gx=((wx+(Math.floor((wz+600)/12)%2)*9+600)%18),gz=(wz+600)%12;if(c==='holz')return Math.floor((wx+600)/7)%2?(gz<1&&v>.5?dk:mid):mix(mid,dk,.16);if(c==='jagd')return v<.42?mid:v<.6?lite:mix(mid,B.moss[2],.35);return gx<1.2||gz<1.5?dk:mix(mid,lite,v*.7)}
/* ---------- Zeichnen ---------- */
const raven=(x,z,y,dot,T2)=>{const f=Math.sin(T2*22+x)>0?3:-2;dot(x,z,y,'#10181c',5);dot(x-4,z,y+f,'#1c2436',4);dot(x+4,z,y+f,'#1c2436',4);dot(x,z,y+1,'#3a4a78',2);dot(x+3,z,y+1,'#ffd668',1)};
function growS(p){if(p.grow>0){p.grow-=1/60;return 1+Math.sin(p.grow/.35*3.14)*.14}return 1}
function drawBurg(p,sp,blit,dot,ox,oy,T2){const X=Math.round(p.x+ox),Y=Math.round(p.z*K2+oy),top=p.spr.ay|0,k=growS(p);if(k!==1){g.save();g.translate(X,Y);g.scale(1/k,k);g.drawImage(sp.c,-sp.ax|0,-sp.ay|0);g.restore()}else blit(sp,p.x,p.z,0);if(!RUN||!RUN.baut)return;
 if(RUN.weg){const col=WEG[RUN.weg].col;g.fillStyle='#10181c';g.fillRect(X-1,Y-top-16,3,18);g.fillStyle='#e0b050';g.fillRect(X-1,Y-top-17,3,3);for(let i=0;i<15;i++){const y=Math.round(Math.sin(T2*4+i*.5)*1.6);g.fillStyle='#10181c';g.fillRect(X+2+i,Y-top-16+y,1,12-(i>11?4:0));g.fillStyle=i===5?'#fff3c8':col;g.fillRect(X+2+i,Y-top-15+y,1,10-(i>11?4:0))}if(RUN.weg==='raben')for(let i=0;i<3;i++)raven(p.x+Math.cos(T2*.9+i*2.1)*34,p.z+Math.sin(T2*.9+i*2.1)*16,top*.8+Math.sin(T2*2+i)*4,dot,T2+i)}
 if(S&&(S.bhp===0||S.tag&&RUN.bhp===0))for(let i=0;i<10;i++){const a=(T2*1.6+i*.1)%1;dot(p.x-26+(i*37)%52+Math.sin(T2*4+i)*3,p.z+2,18+(i*13)%30+a*22,a<.3?'#ffe9a0':a<.6?'#e0562c':'#4a4a50',a<.5?4:3)}else if(S&&S.bfz>0)for(let i=0;i<16;i++)dot(p.x-34+(i*29)%68,p.z+1,6+(i*17)%Math.max(20,top-8),i%2?'#e4f8ff':'#8fd2f4',4);
 if(S&&!S.tag&&S.bhp!==undefined&&S.bhp<bHpMax()&&S.bhp>0){g.fillStyle='#10181c';g.fillRect(X-21,Y+7,42,5);g.fillStyle='#ff785a';g.fillRect(X-20,Y+8,Math.round(40*S.bhp/bHpMax()),3)}
 if(S&&S.tag&&!S.scene&&RUN.res.holz>=bCost())mark(p.x,p.z,top+(RUN.weg?20:4),'#ffd668',dot,T2)}
function drawAnbau(p,sp,blit,dot,T2){const b=p.bau,off=S&&!S.tag&&(S.bhp===0||S.bfz>0),h=p.spr.ay|0;blit(sp,p.x,p.z,p.x<0,growS(p)*(b.id==='trommel'&&b.bt>0?(b.bt-=1/60,1.1):1));if(off)return;
 if(b.id==='feuer')for(let i=0;i<6;i++){const a=(T2*2.6+i*.31)%1;dot(p.x+Math.sin(i*5+T2*5)*4*(1-a),p.z,h*.72+a*15,a<.3?'#ffe9a0':a<.65?'#ffb45a':'#e0562c',a<.5?3:2)}else if(b.id==='eis'&&Math.sin(T2*2+p.x)>.4)dot(p.x+Math.sin(T2)*6,p.z,h*.6+Math.sin(T2*3)*7,'#ffffff',2);else if(b.id==='donner'&&b.t<.35)for(let i=0;i<4;i++)dot(p.x+(Math.random()-.5)*16,p.z,h-4+Math.random()*8,'#fffbe0',2);else if(b.id==='seele')dot(p.x,p.z,h*.5,Math.sin(T2*4)>0?'#96f0dc':'#4ab8a0',3);else if(b.id==='schatz'&&Math.sin(T2*3)>.6)dot(p.x+3,p.z,h*.7,'#ffffff',2);
 for(let i=0;i<b.lv&&b.lv>1;i++){dot(p.x-4+i*4,p.z+3,0,'#10181c',4);dot(p.x-4+i*4,p.z+3,1,'#ffd668',2)}}
