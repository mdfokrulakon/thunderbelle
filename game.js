const cv=document.getElementById('g'),c=cv.getContext('2d'),W=960,H=540,GY=470;cv.width=W;cv.height=H;
const IM=[0,1].map(i=>{const x=new Image();x.src=heroURL(i);return x}),face=new Image();let faceOk=0;face.onload=()=>faceOk=1;face.src='face.jpg';
const rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const NM=['The Open Field','Village Gate','Market Street','School Yard','River Bridge','Temple Hill','Hospital Night','Rooftops','Storm Citadel','The Shadow King'];
const PE=['🐈','💂','🧑‍🌾','🧒','👵','🧘','👩‍⚕️','👨‍👩‍👧','🛡️','🏘️'];
const stars=Array.from({length:60},()=>[rnd(0,W),rnd(0,260),rnd(1,2.5)]),homes=Array.from({length:12},(_,i)=>[i*85,rnd(60,130)]);
let st='title',lv=0,T=0,keys={},px=240,m={},parts=[],bolts=[],shake=0,flash=0,ang=0,mx=700,my=300,down=false,cd=0;
const hx=()=>px+77,hy=GY-192;
function hero(x,h,a=ang>0){c.save();c.shadowColor=a?'#ffd24a':'#8f7bff';c.shadowBlur=35;c.drawImage(IM[a?1:0],x-h*.2885,GY-h,h*.577,h);c.restore()}
function burst(x,y,col='#ffd95a',n=14){for(let i=0;i<n;i++)parts.push({x,y,vx:rnd(-200,200),vy:rnd(-260,60),l:.6,col})}
function start(i){lv=i;st='play';T=0;parts=[];bolts=[];const n=i?3:1;
 m={en:[],sp:.5,k:0,chg:0,n:0,boss:0,goal:i==9?22:7+i*2,pr:Array.from({length:n},(_,j)=>({x:n>1?520+j*(320/(n-1)):680,hp:100}))}}
function press(){if(st==='title'){st='intro';T=0}else if(st==='intro'){if(T>1.5)start(0)}else if(st==='ok')start(lv+1);else if(st==='lose')start(lv);else if(st==='end')location.reload()}
function zap(x,y){cd=.09;bolts.push({p:[[hx(),hy],[x,y]],t:.12});let cur=[x,y],hit=new Set();
 for(let i=0;i<4;i++){let b=null,bd=i?180:80;m.en.forEach(e=>{if(hit.has(e))return;const q=Math.hypot(e.x-cur[0],e.y-30-cur[1]);if(q<bd){bd=q;b=e}});if(!b)break;hit.add(b);b.hp--;burst(b.x,b.y-30,'#ffe98a',3);m.chg=Math.min(100,m.chg+2);if(i)bolts.push({p:[cur,[b.x,b.y-30]],t:.12});cur=[b.x,b.y-30]}}
function surge(){if(st!=='play'||m.chg<100)return;m.chg=0;ang=2.5;flash=.8;shake=.6;m.en.forEach(e=>{bolts.push({p:[[e.x,0],[e.x,e.y-20]],t:.5});e.hp=0})}
const pp=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
addEventListener('keydown',e=>{keys[e.key]=1;if(e.key==='r')surge();if(e.key==='Enter'||(e.code==='Space'&&st!=='play')){e.preventDefault();press()}});addEventListener('keyup',e=>keys[e.key]=0);
cv.addEventListener('pointerdown',e=>{[mx,my]=pp(e);down=true;if(st!=='play')press()});cv.addEventListener('pointermove',e=>{[mx,my]=pp(e)});addEventListener('pointerup',()=>down=false);
document.querySelectorAll('#ctl button').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();k==='r'?surge():keys[k]=1});['pointerup','pointerleave'].forEach(v=>b.addEventListener(v,()=>{if(k!=='r')keys[k]=0}))});
function update(d){T+=d;shake-=d;flash-=d;ang-=d;cd-=d;parts.forEach(p=>{p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=500*d;p.l-=d});parts=parts.filter(p=>p.l>0);bolts.forEach(b=>b.t-=d);bolts=bolts.filter(b=>b.t>0);
 if(st==='intro'){if(T>7.6&&T<7.7&&!m.s){m.s=1;flash=1;shake=.8;bolts.push({p:[[690,0],[690,GY-20]],t:.6})}if(T>14)st==='intro'&&start(0);return}
 if(st!=='play')return;const v=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);px=cl(px+v*320*d,60,W-60);
 if((down||keys[' '])&&cd<=0){const t=down?[mx,my]:(m.en[0]?[m.en[0].x,m.en[0].y-30]:[mx,my]);zap(t[0],t[1])}
 if((m.sp-=d)<=0){m.sp=Math.max(.4,1.3-lv*.08);const s=Math.random()<.5?-1:1;m.n++;const fl=lv>2&&Math.random()<.3;m.en.push({x:s<0?-30:W+30,y:fl?rnd(230,330):GY,hp:1+(lv>5),fl,big:0})}
 if(lv===9&&!m.boss&&m.k>=8){m.boss=1;m.en.push({x:W+60,y:GY,hp:30,big:1})}
 m.en.forEach(e=>{const al=m.pr.filter(p=>p.hp>0);const t=al.sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];if(!t)return;const dx=t.x-e.x;
  if(Math.abs(dx)>45)e.x+=Math.sign(dx)*(55+lv*8)*d*(e.big?.5:1);else{if(e.fl)e.y=Math.min(GY,e.y+120*d);if(e.y>=GY)t.hp-=(e.big?40:22)*d}});
 m.en=m.en.filter(e=>{if(e.hp<=0){m.k++;m.chg=Math.min(100,m.chg+4);burst(e.x,e.y-30,'#b48cff',10);return 0}return 1});
 if(m.k>=m.goal&&!m.en.some(e=>e.big)){st=lv>=9?'end':'ok';T=0}if(m.pr.every(p=>p.hp<=0))st='lose'}
function sky(h){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`hsl(${h},55%,9%)`);g.addColorStop(1,`hsl(${h+35},70%,32%)`);c.fillStyle=g;c.fillRect(0,0,W,H)}
function txt(t,x,y,s=22,col='#fff',f='Outfit'){c.fillStyle=col;c.font=`700 ${s}px ${f},sans-serif`;c.textAlign='center';c.fillText(t,x,y)}
function em(e,x,y,s){c.font=s+'px serif';c.textAlign='center';c.fillText(e,x,y)}
function bolt(b){const[a,z]=b.p;c.lineJoin='round';[[10,'#7c5cff66'],[3,'#fff8c8']].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w;c.shadowColor='#8f7bff';c.shadowBlur=22;c.beginPath();c.moveTo(a[0],a[1]);for(let i=1;i<9;i++){const k=i/9;c.lineTo(a[0]+(z[0]-a[0])*k+rnd(-16,16),a[1]+(z[1]-a[1])*k+rnd(-16,16))}c.lineTo(z[0],z[1]);c.stroke()});c.shadowBlur=0}
function wrap(t,x,y,n,s){let l='';t.split(' ').forEach(w=>{if((l+w).length>n){txt(l,x,y,s);y+=s*1.45;l=''}l+=w+' '});txt(l,x,y,s)}
function scene(){const dk=cl((T-3)/4,0,1);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgb(${120-95*dk},${190-165*dk},${255-205*dk})`);g.addColorStop(1,`rgb(${255-200*dk},${220-190*dk},${190-120*dk})`);c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle=`rgb(${60-40*dk},${150-110*dk},${70-45*dk})`;c.fillRect(0,GY-10,W,H);c.fillStyle='#000';c.globalAlpha=.35*dk;for(let i=0;i<6;i++){c.beginPath();c.ellipse(i*190+(T*20)%190,70+i%2*40,140,34,0,0,7);c.fill()}c.globalAlpha=1;
 const hxp=T<7?cl(150+T*50,0,520):cl(520+(T-7)*500,0,640);hero(hxp,300,T>8.2);em('🐈',700,GY+10,56);
 const cap=T<3.5?'A quiet afternoon. She was playing in the open field.':T<7.5?'Then a small cry. A cat, trapped as the storm rolled in.':T<10?'Thunder split the sky. She ran in front of it, without a second thought.':'The lightning did not hurt her. It answered her. She became Thunderbelle.';
 c.fillStyle='#000a';c.fillRect(0,H-90,W,90);wrap(cap,W/2,H-45,70,24);txt('Tap to skip',W-70,30,16,'#ffffffaa')}
function draw(){c.save();if(shake>0)c.translate(rnd(-6,6),rnd(-6,6));
 if(st==='title'){sky(255);c.fillStyle='#fff';stars.forEach(s=>c.fillRect(s[0],s[1],s[2],s[2]));hero(W/2,420);txt('⚡ '+CONFIG.hero.toUpperCase()+' ⚡',W/2,85,64,'#ffcf5a','Marcellus');txt(CONFIG.tagline,W/2,125,22,'#d9ccff');txt('Tap or press Enter to begin her story',W/2,520,20);
  if(faceOk){c.save();c.beginPath();c.arc(120,250,75,0,7);c.clip();c.drawImage(face,45,175,150,150);c.restore()}}
 else if(st==='intro')scene();
 else if(st==='play'||st==='lose'){sky(230+lv*14);c.fillStyle='#fff';stars.forEach(s=>c.fillRect(s[0],s[1],s[2],s[2]));c.fillStyle='#0a0e26';homes.forEach(h=>c.fillRect(h[0],GY-h[1],70,h[1]));c.fillRect(0,GY,W,H);
  m.pr.forEach(p=>{if(p.hp>0){em(PE[lv],p.x,GY-6,50);c.fillStyle='#0008';c.fillRect(p.x-25,GY-70,50,6);c.fillStyle=p.hp>40?'#5dff9a':'#ff5c6a';c.fillRect(p.x-25,GY-70,p.hp/2,6)}});
  m.en.forEach(e=>em(e.big?'👹':e.fl?'🦇':'👿',e.x,e.y,e.big?110:54));hero(px,300);
  if(st==='play'){c.strokeStyle='#ffffff55';c.beginPath();c.arc(mx,my,14,0,7);c.stroke()}
  bolts.forEach(bolt);c.globalAlpha=1;
  txt(`Level ${lv+1}: ${NM[lv]}`,W/2,38,28,'#ffcf5a','Marcellus');txt(`Defeated ${m.k}/${m.goal}   Protect ${PE[lv]}`,W/2,66,18,'#d9ccff');
  c.fillStyle='#0008';c.fillRect(300,80,360,12);c.fillStyle=m.chg>=100?'#ffcf5a':'#7c5cff';c.fillRect(300,80,3.6*m.chg,12);if(m.chg>=100)txt('STORM SURGE READY: press R',W/2,115,18,'#ffcf5a');
  if(T<4&&st==='play')txt('Hold and drag anywhere to throw lightning. Arrow keys or A/D to move.',W/2,H-18,18,'#fff')}
 else{sky(270);hero(st==='end'?300:W/2,st==='end'?420:360);const x=st==='end'?W/2+170:W/2;txt(st==='ok'?`LEVEL ${lv+1} CLEARED`:'HERO OF THUNDER',x,90,50,'#ffcf5a','Marcellus');
  if(st==='end')wrap(CONFIG.ending,x,170,30,24);txt(st==='ok'?'Next: '+NM[lv+1]+'. Tap to continue.':'Tap to play again',x,505,22,'#d9ccff')}
 if(st==='lose'){c.fillStyle='#000a';c.fillRect(0,0,W,H);txt('They needed you. Tap to try again.',W/2,H/2,34,'#ffcf5a','Marcellus')}
 parts.forEach(p=>{c.fillStyle=p.col;c.fillRect(p.x,p.y,4,4)});if(flash>0){c.fillStyle=`rgba(255,255,255,${cl(flash,0,1)*.8})`;c.fillRect(0,0,W,H)}c.restore()}
let last=0;(function loop(t){const d=Math.min(.05,(t-last)/1000||0);last=t;update(d);draw();requestAnimationFrame(loop)})(0);
