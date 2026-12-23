/* LAST MATCH: light the candle.
   Palettes: background, shade, objects, flame, wax. */
const CANDLE_PAL=[
 ['#3b1f3f','#5b345f','#ffe3d0','#ff9a3c','#ff7f7a'],['#7cc6de','#4f9fbd','#12344a','#ff7a2e','#fff4e2'],
 ['#2d4a3e','#416b59','#e8f5df','#ffb04a','#f5a09a'],['#5c2434','#7f394c','#ffe7d6','#ffb84d','#8fd0b0'],
 ['#20415f','#325f86','#e4f1ff','#ff9f45','#f7b2c4'],['#1e5c62','#154348','#defaf2','#ffb04a','#ffdca8'],
 ['#3d2b63','#584191','#eee3ff','#ff9d4d','#9ee6c8'],['#8a2f4d','#ab4a69','#ffe6ea','#ffc24d','#fff1dc'],
 ['#48552c','#66763f','#f6f9df','#ff8f3c','#ffd6a0'],['#5a2a63','#7a3f86','#ffe4f4','#ffc04d','#ff9dbb'],
 hue(266,34,30,'#ff9d4d','#ffe08a'),
 hue(206,46,30,'#ffb04a','#d9b8ff'),
 hue(248,36,28,'#ffc04d','#f7b2c4'),
 hue(340,44,30,'#ff9d4d','#9ee6c8'),
 hue(222,44,32,'#ffb04a','#cfe08a'),
 hue(182,46,26,'#ffc04d','#8fd3ff'),
 hue(74,34,26,'#ff9d4d','#ff9d9a'),
 hue(200,40,34,'#ffb04a','#fff1dc'),
 hue(286,34,28,'#ffc04d','#ffe08a'),
 hue(240,30,16,'#ff9d4d','#d9b8ff'),
 hue(16,46,30,'#ffb04a','#f7b2c4'),
 hue(318,36,32,'#ffc04d','#9ee6c8'),
 hue(256,34,26,'#ff9d4d','#cfe08a'),
 hue(210,40,26,'#ffb04a','#8fd3ff'),
 hue(352,46,32,'#ffc04d','#ff9d9a'),
 hue(176,42,26,'#ff9d4d','#fff1dc'),
 hue(56,34,24,'#ffb04a','#ffe08a'),
 hue(30,40,26,'#ffc04d','#d9b8ff'),
 hue(230,38,30,'#ff9d4d','#f7b2c4'),
 hue(276,38,30,'#ffb04a','#9ee6c8'),
 hue(204,52,36,'#ffc04d','#cfe08a'),
 hue(214,46,40,'#ff9d4d','#8fd3ff'),
 hue(8,48,28,'#ffb04a','#ff9d9a'),
 hue(36,56,34,'#ffc04d','#fff1dc'),
 hue(150,34,26,'#ff9d4d','#ffe08a'),
 hue(328,42,30,'#ffb04a','#d9b8ff'),
 hue(92,30,24,'#ffc04d','#f7b2c4'),
 hue(190,46,28,'#ff9d4d','#9ee6c8'),
 hue(244,38,26,'#ffb04a','#cfe08a'),
 hue(258,40,18,'#ffc04d','#8fd3ff')];

function flame(x,y,s,rot=0,c=P.acc){if(s<=.02)return;const f=RM?1:1+.07*sin(T*17+x*3)+.05*sin(T*29+x);g.save();g.translate(x,y);g.rotate(rot+(RM?0:sin(T*9+x)*.04));g.scale(s,s*f);
 const p=(w,h)=>{g.beginPath();g.moveTo(0,-h);g.bezierCurveTo(w*.35,-h*.62,w*1.150,-h*.4,w*.85,-w*.35);g.quadraticCurveTo(w*.55,w*.42,0,w*.42);g.quadraticCurveTo(-w*.55,w*.42,-w*.85,-w*.35);g.bezierCurveTo(-w*1.150,-h*.4,-w*.35,-h*.62,0,-h);g.fill()};
 g.fillStyle=c;p(4.600,14.500);g.fillStyle='#fff1b8';p(2.500,8);g.restore()}
/* The candle. x,y is the foot of the wick, h its height; o: 0 cold, 1 burning */
function candle(e){const{x,y,r=1,h=26,w=12,o=0,lx=0,ly=0,rot=0,wax=P.iris,fl=P.acc,face=1,nowick=0,smoke=1,glow=1}=e,on=sm((o-.45)/.55);g.save();g.translate(x,y);g.scale(r,r);
 if(on>0){dim(on*.16,()=>disc(0,-9,(30+sin(T*7)*.6)*glow,fl));dim(on*.2,()=>disc(0,-9,(18+sin(T*8)*.5)*glow,fl))}
 g.fillStyle='rgba(10,0,20,.22)';g.beginPath();g.ellipse(1.500,h,w*.7,1.700,0,0,TAU);g.fill();
 const W=w/2;g.fillStyle=wax;g.beginPath();g.moveTo(-W,1.500);g.quadraticCurveTo(0,-2.200,W,1.500);g.lineTo(W,h);g.lineTo(-W,h);g.fill();
 g.save();g.beginPath();g.rect(-W,-2,w,h+2);g.clip();g.fillStyle='rgba(60,0,50,.13)';g.fillRect(W*.4,-2,w,h+3);dim(.5,()=>{g.fillStyle='#fff';g.beginPath();g.roundRect(-W+1.300,4,1.300,max(1,h*.4),1);g.fill()});g.restore();
 g.fillStyle=mix(wax,'#ffffff',.35);g.beginPath();g.ellipse(0,1,W,1.900,0,0,TAU);g.fill();g.beginPath();g.roundRect(-W,1,2.600,min(h-1,5.500),1.300);g.roundRect(W-4.200,1,2.300,min(h-1,3.800),1.150);g.fill();
 if(face&&h>9){const f='#2b1220',bl=sin(T*.9+x)>.985?.15:1,fy=min(9.500,h*.52);[-2.400,2.400].forEach(s=>{g.fillStyle=f;g.beginPath();g.ellipse(s+lx*.7,fy+ly*.5,.95,1.250*bl,0,0,TAU);g.fill()});g.strokeStyle=f;g.lineWidth=.85;g.lineCap='round';g.beginPath();const my=fy+3.300+(1-on)*.5;g.moveTo(-1.600+lx*.4,my);g.quadraticCurveTo(lx*.4,my+lerp(-1.300,2.300,on),1.600+lx*.4,my);g.stroke()}
 if(!nowick){line(0,.6,.3,-3.800,.95,'#2b1220');if(o>.05&&on<.6){dim(cl(o*2.500),()=>disc(.3,-4,1.100,fl));if(smoke)for(let i=0;i<3;i++){const k=(T*.7+i/3)%1;dim(sin(k*PI)*.45*cl(o*3),()=>disc(.3+sin(k*7+i)*1.800,-6-k*15,1+k*2,'#ffffff'))}}flame(.3,-3.200,on,rot,fl)}
 g.restore()}

/* A match you can carry. x,y is its head. */
function Match(x,y,lit){const m={x,y,hx:x,hy:y,lit,held:0,vx:0,s:1,hit:p=>near(p,m.x+3.500,m.y+6,11),down(p){m.held=1;m.dx=m.x-p.x;m.dy=m.y-p.y;tick()},move(p,dt){const X=p.x+m.dx,Y=p.y+m.dy;m.vx=lerp(m.vx,(X-m.x)/dt,.4);m.x=X;m.y=Y},up(){m.held=0},
 step(dt){m.vx*=exp(-dt*6);if(!m.held)homeStep(m,dt)},draw(c){if(m.s<=0)return;line(m.x,m.y+.5,m.x+7,m.y+14,1.900,'#eec793');line(m.x,m.y,m.x+.8,m.y+1.500,3,m.lit?'#3a1a1a':c||'#e4432e');if(m.lit){dim(.14,()=>disc(m.x,m.y-6,13,P.acc));flame(m.x,m.y,.68*m.s,cl(-m.vx*.006,-.7,.7))}}};return m}
const atWick=(m,r=5)=>near(m,E.x,E.y-3.500,r);

/* ---------- puzzle types used more than once ---------- */
const fuseLevel=sl=>()=>{const Z=sl.length,ix=sl.map((_,i)=>i),G=106,rows=[27,42,57,71,85];let R=[],hero=0,burn=null,t=0,boom=0;const m=Match(50,12,1);m.hx=47;m.hy=6;E.h=20;E.y=86;E.w=11;
 const deal=()=>{const shf=()=>ix.slice().sort(()=>random()-.5);let ps=rows.map(shf);ps[0]=ix;for(let k=1;k<5;k++)while(ps[k].filter((v,i)=>v==ps[k-1][i]).length>1)ps[k]=shf();R=ix.map(i=>{const K=ps.map((p,k)=>[sl[p[i]]+(k&&k<4?(random()-.5)*7:0),rows[k]+(k&&k<4?(i-(Z-1)/2)*2.200:0)]),L=[],Q=[K[0],...K,K[4]];let len=0;for(let a=1;a<Q.length-2;a++)for(let s=0;s<=18;s++){const u=sm(s/18),x=lerp(Q[a][0],Q[a+1][0],u),y=lerp(Q[a][1],Q[a+1][1],s/18);if(L.length)len+=hypot(x-L.at(-1)[0],y-L.at(-1)[1]);L.push([x,y,len])}return{L,end:ps[4][i],len}});hero=random()*Z|0;E.x=sl[hero]};deal();
 return{get R(){return R},get hero(){return hero},m,step(dt){m.step(dt);if(boom>0){boom-=dt;if(boom<=0)deal()}else if(burn){burn.d+=dt*42;if(random()<.4)note(2200,.02,.012,'square');if(burn.d>=burn.r.len){if(burn.r.end==hero)win();else{boom=1;E.k=1;note(120,.6,.25,'sawtooth',0,40)}t=burn.r.end;burn=null}}else{const i=R.findIndex(r=>near(m,r.L[0][0],r.L[0][1]-3,5.500));if(i>=0){burn={r:R[i],d:0};fizz()}}E.t=0},
  back(){ground(G,P.sh)},
  draw(){sl.forEach((x,i)=>{if(i==hero||(boom>0&&t==i))return;box(x-4.500,86,9,20,1.500,['#e4572e','#f2c14e','#4d9de0','#e15b97','#6fc07a','#b18cff'][i]);box(x-4.500,91,9,3,0,CREAM);box(x-4.500,99,9,3,0,CREAM);line(x,86,x,84,.9,P.ink)});
   const all=R.map(r=>({r,k:burn&&burn.r===r?burn.d:0}));all.forEach(({r,k})=>{const st=r.L.findIndex(q=>q[2]>=k),a=max(0,st);[[4,P.bg],[1.900,'#f0d9b8']].forEach(([w,c])=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();for(let i=a;i<r.L.length;i++)g.lineTo(r.L[i][0],r.L[i][1]-(i==r.L.length-1?0:0));g.stroke()});if(k){dim(.3,()=>{g.strokeStyle='#1a0a10';g.lineWidth=1.300;g.beginPath();for(let i=0;i<=a;i++)g.lineTo(r.L[i][0],r.L[i][1]);g.stroke()});const q=r.L[a];for(let i=0;i<5;i++){const b=random()*TAU,s=2+random()*4;line(q[0],q[1],q[0]+cos(b)*s,q[1]+sin(b)*s,.7,'#fff1b8')}disc(q[0],q[1],1.700,P.acc)}else disc(r.L[0][0],r.L[0][1]-1,2.300,'#f0d9b8')});
   if(boom>0){const x=sl[t],k=1-boom;for(let i=0;i<16;i++){const a=i*TAU/16+t,q=k*30*(1+(i%3)*.25);dim(1-k,()=>disc(x+cos(a)*q,90+sin(a)*q+k*k*16,1.600,['#ffd23f','#ff6f91','#7ee0c3'][i%3]))}}m.draw()},
  down(p){if(m.hit(p)&&!burn)m.down(p)},move(p,dt){if(m.held)m.move(p,dt)},up(){m.up()}}};
const orderLevel=(list,hz,wd)=>()=>{const G=104,I=list.map(([x,L])=>({x,L,r:L,on:0,w:0,o:0}));const m=Match(50,34,1);m.hx=47;m.hy=30;let ok=0;const H=i=>i.r*8.500+6;E.x=list[hz][0];E.w=wd;
 return{I,H,m,G,step(dt){m.step(dt);let c=0;I.forEach(i=>{if(i.on){i.r-=dt;c++;if(i.r<=0){i.r=0;i.on=0;i.w=.9;fizz()}}else if(i.w>0)i.w-=dt;else{i.r=min(i.L,i.r+dt*i.L*2);if(i.r>i.L*.98&&near(m,i.x,G-H(i)-3.500,5)){i.on=1;good(I.filter(q=>q.on).length)}}i.o+=((i.on?1:0)-i.o)*min(1,dt*12)});E.t=I[hz].on?1:0;E.o=I[hz].o;E.h=H(I[hz]);E.y=G-E.h;if(c==I.length)win()},
  back(){ground(G,P.sh)},draw(){I.forEach((i,k)=>k==hz||candle({x:i.x,y:G-H(i),h:H(i),w:wd,glow:.7,o:mode=='play'?i.o:1,face:0,wax:['#8fd3ff','#ffe08a','#ffb3a7','#b9a3f0','#9ee6c8','#f7b2c4','#cfe08a'][k]}));m.draw()},
  down(p){if(m.hit(p))m.down(p)},move(p,dt){if(m.held)m.move(p,dt)},up(){m.up()}}};
const fireLevel=cfg=>()=>{const z=12.400,X=c=>50+(c-3)*z,Y=r=>14+r*z,{s,c:cd,kg,K,add}=cfg,wl0=cfg.w;let wet=[],B={},run=0,t=0,q=[],bang=0,hitC=0;E.x=X(cd%7);E.y=Y(cd/7|0)-1.500;E.r=.62;E.h=11;E.w=10;seed=3;const tf=[...Array(49)].map(()=>[rnd(),rnd()]);
 const reset=()=>{B={};run=0;q=[];hitC=0;E.t=0};
 return{K,step(dt){if(bang>0){bang-=dt;if(bang<=0)reset();return}for(const i in B)B[i]+=dt;if(run){t+=dt;if(t>.2){t=0;const nx=[];q.forEach(i=>[[1,0],[0,1],[-1,0],[0,-1]].forEach(([x,y])=>{const c=i%7+x,r=(i/7|0)+y,e=r*7+c;if(c<0||r<0||c>6||r>6||(add?wl0.includes(e)&&!wet.includes(e):wl0.includes(e)||wet.includes(e))||e in B)return;B[e]=0;if(e==cd)hitC=1;else if(!kg.includes(e))nx.push(e)}));if(nx.length)note(300+random()*200,.06,.035,'triangle');q=nx;if(kg.some(k=>k in B)){bang=1.300;E.t=0;note(110,.9,.3,'sawtooth',0,35);return}if(!q.length){if(hitC)win();else{bang=.9;bad()}}}if(hitC)E.t=.85}},
  back(){box(X(0)-7.800,Y(0)-7.800,90,90,5,mix(P.bg,'#000000',.22));for(let i=0;i<49;i++){const w=wet.includes(i);if(wl0.includes(i)&&!w){if(add)box(X(i%7)-1,Y(i/7|0)-1,2,2,1,mix(P.bg,P.ink,.2));continue}const x=X(i%7),y=Y(i/7|0),b=B[i];box(x-5.700,y-5.700,11.400,11.400,2.200,w&&!add?'#4b8fc0':b!==undefined?mix('#d9a94a','#3a241c',b*2.500):w?'#b98a55':'#d9a94a');if(w&&!add)drop1(x,y+.5,1.900,'#bfe6ff');else if(i!=s&&i!=cd&&!kg.includes(i)&&!(b>.3)){const f=tf[i];[-2.500,0,2.500].forEach((d,k)=>line(x+d+f[0]*1.500-.7,y+3,x+d*1.400+f[1]*2-1,y-1.500-(k==1)*1.500,.8,'#a87a28'))}}},
  draw(){kg.forEach(i=>{const x=X(i%7),y=Y(i/7|0);if(bang>0&&i in B)return;box(x-3.700,y-3.500,7.400,8,1.800,'#8a3b2a');box(x-4,y-1.800,8,1.200,.5,'#2b1220');box(x-4,y+1.800,8,1.200,.5,'#2b1220');line(x,y-3.500,x+1.500,y-5.500,.8,P.ink)});const x=X(s%7),y=Y(s/7|0);line(x-3.500,y+3.500,x+3.500,y+1.500,1.500,'#5a2f1c');line(x-3.500,y+1.500,x+3.500,y+3.500,1.500,'#5a2f1c');flame(x,y+1.500,.36+run*.15);for(const i in B)if(i!=cd&&i!=s&&B[i]<1.100)flame(X(i%7),Y(i/7|0)+3,.55*sin(cl(B[i]/1.100)*PI));
   if(bang>.4)kg.forEach(i=>{if(!(i in B))return;const k=(1.300-bang)/.9;dim(1-k,()=>{shape('star',X(i%7),Y(i/7|0),8+k*16,'#ffd23f',k);shape('star',X(i%7),Y(i/7|0),5+k*9,'#fff1b8',-k)})});
   for(let i=0;i<K;i++){const x=50+(i-(K-1)/2)*11,on=i<K-wet.length;if(add)dim(on?1:.3,()=>{line(x-3.500,112,x+3.500,107,2.200,'#b98a55');line(x-.5,109.500,x+1.500,112,1.300,'#b98a55')});else drop1(x,110,3,on?'#6bb8ec':null)}},
  down(p){if(run||bang>0)return;const c=Math.round((p.x-50)/z)+3,r=Math.round((p.y-14)/z),i=r*7+c;if(c<0||r<0||c>6||r>6||(add?!wl0.includes(i)&&i!=s:wl0.includes(i)))return;if(i==s){run=1;t=0;B={[s]:0};q=[s];fizz();return}if(i==cd||kg.includes(i))return;if(wet.includes(i)){wet=wet.filter(a=>a!=i);tick()}else if(wet.length<K){wet.push(i);add?tick():plip()}else note(150,.1,.1)}}};
const cakeLevel=(pts,adj,rl,lines)=>()=>{const C={x:50,y:72},I=pts.map(([x,y],i)=>{return{i,x,y,on:1,o:1,t:0,sm:0,c:['#ff9dbb','#9ee6c8','#ffe08a','#8fd3ff'][i%4]}});let ok=0;E.x=50;E.y=62;const dk=()=>cl(1-I.filter(i=>i.on).length/I.length);let d=0;
 return{own:1,noHero:1,I,step(dt){I.forEach(i=>{i.o+=(i.on-i.o)*min(1,dt*14);i.sm=max(0,i.sm-dt);if(!i.on){if(adj[i.i].some(j=>I[j].on)){i.t+=dt;if(i.t>rl){i.on=1;i.t=0;note(520,.2,.08,'triangle',0,820)}}else i.t=0}});d+=(dk()-d)*min(1,dt*5);E.t=dk();ok=dk()==1?ok+dt:0;if(ok>1.100)win()},
  noBack:1,bg:()=>mix(P.bg,'#120a24',d*.92),back(){dim(d*d,()=>stars(1.200));const c=mix(P.sh,'#1c1236',d);g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(50,C.y+24,49,20,0,0,TAU);g.fill();g.fillStyle=mix('#f7d9e6',c,d*.75);g.beginPath();g.ellipse(50,C.y+16,46,28,0,0,TAU);g.fill();g.fillStyle=mix('#fff1f6',c,d*.7);g.beginPath();g.ellipse(50,C.y+6,46,28,0,0,TAU);g.fill();dim(1-d*.6,()=>{for(let i=0;i<22;i++){const a=i*2.400,r=.25+(i%5)*.13;g.save();g.translate(50+46*r*cos(a),C.y+6+28*r*sin(a));g.rotate(i);box(-1.200,-.4,2.400,.9,.4,['#ff6f91','#4d9de0','#ffc23d','#5fc9a0'][i%4]);g.restore()}})},
  draw(){[...I].sort((a,b)=>a.y-b.y).forEach(i=>{candle({x:i.x,y:i.y-8,h:15,w:5.500,r:1,glow:.42,o:i.on||i.o>.5?i.o:0,face:0,wax:mix(i.c,'#2a1c48',d*.6),smoke:0});if(i.sm>0)for(let k=0;k<3;k++){const q=1-i.sm+k*.12;dim(cl(i.sm)*.5,()=>disc(i.x+sin(q*6+k)*1.500,i.y-14-q*12,1+q*1.500,'#fff'))}if(!i.on&&i.t>rl*.45)dim(cl((i.t/rl-.45)*1.800),()=>disc(i.x+.3,i.y-12,1.200,P.acc))})},
  down(p){const b=I.map(i=>[hypot(p.x-i.x,p.y-(i.y-7)),i]).filter(a=>a[0]<12).sort((a,b)=>a[0]-b[0])[0];if(b&&b[1].on){const i=b[1];i.on=0;i.t=0;i.sm=1;note(900,.18,.06,'sawtooth',0,200)}}}};

/* a matchbox: scrape the match along its dark top edge, fast, to light it */
const Box=(m,x,y,w,h,life)=>{let rub=0,burn=0,Sp=[];return{x,y,w,h,get burn(){return burn},step(dt){rub=max(0,rub-dt*22);m.step(dt);if(m.lit){burn-=dt;m.s=cl(burn/1.200);if(burn<=0){m.lit=0;m.s=1;m.held=0;fizz();m.x=m.hx;m.y=VB+6}}Sp.forEach(s=>{s[4]+=dt*3;s[0]+=s[2]*dt;s[1]+=s[3]*dt});Sp=Sp.filter(s=>s[4]<1)},
 move(p,dt){const a=m.x,b=m.y;m.move(p,dt);if(!m.lit&&m.x>x-1&&m.x<x+w+1&&m.y>y-3&&m.y<y+9){const d=hypot(m.x-a,m.y-b);if(d/dt>38){rub+=d;note(1800,.04,.025,'sawtooth');Sp.push([m.x,m.y,(random()-.5)*60,-20-random()*40,0])}if(rub>17){m.lit=1;m.s=1;burn=life;note(500,.5,.08,'sawtooth',0,1400)}}},
 draw(){box(x+1,y+2,w,h,2,'rgba(10,0,20,.25)');box(x,y,w,h,2,'#e9c27d');box(x,y,w,6,1,'#5a2a26');for(let i=0;i<w/2.200-1.500;i++)for(let j=0;j<2;j++)disc(x+2.300+i*2.200+j,y+2+j*2.100,.4,'#a35a4a');flame(x+w/2,y+h-2.300,.36,0,'#e4432e');m.draw();Sp.forEach(s=>dim(1-s[4],()=>disc(s[0],s[1],.8,'#fff1b8')))}}};
const carry=(m,B)=>({down(p){if(m.hit(p))m.down(p)},move(p,dt){if(m.held)(B||m).move(p,dt)},up(){m.up()}});
const spark=(x,y,n=5)=>{for(let i=0;i<n;i++){const b=random()*TAU,s=2+random()*4;line(x,y,x+cos(b)*s,y+sin(b)*s,.7,'#fff1b8')}disc(x,y,1.700,P.acc)};

/* pull back to aim, let go to fire: the ember bounces off walls and blocks */
const bounceLevel=cfg=>()=>{const{bl,src,tg}=cfg;E.x=tg[0];E.y=tg[1]+3.500;E.r=.62;E.h=12;E.w=11;let a=-PI/2,h=false,b=null,tr=[];const solid=(x,y)=>x<2||x>98||y<4||y>108||bl.some(q=>x>q[0]&&x<q[0]+q[2]&&y>q[1]&&y<q[1]+q[3]);
 return{cfg,get b(){return b},fire(v){a=v;b={x:src[0],y:src[1],vx:cos(v),vy:sin(v),n:0};note(700,.15,.08,'square',0,250);tr=[]},step(dt){if(b){let s=Math.round(115*dt/.5);while(s-->0&&b){let nx=b.x+b.vx*.5,ny=b.y+b.vy*.5;if(solid(nx,b.y)){b.vx*=-1;b.n++;nx=b.x;note(500+b.n*90,.06,.07,'triangle')}if(solid(nx,ny)){b.vy*=-1;if(!solid(nx,b.y)){b.n++;note(500+b.n*90,.06,.07,'triangle')}ny=b.y}b.x=nx;b.y=ny;if(hypot(nx-tg[0],ny-tg[1])<4.600){b=null;win()}else if(b.n>7){b=null;fizz()}}if(b)tr.push([b.x,b.y,1])}tr.forEach(q=>q[2]-=dt*1.600);tr=tr.filter(q=>q[2]>0)},
  back(){box(-1,1,102,110,4,P.ink);box(2,4,96,104,2,mix(P.bg,P.sh,.35));bl.forEach(q=>{box(q[0],q[1],q[2],q[3],1.500,P.ink);dim(.12,()=>box(q[0],q[1],q[2],1.500,.7,'#fff'))})},
  draw(){tr.forEach(q=>dim(q[2]*.6,()=>disc(q[0],q[1],1.100*q[2]+.3,P.acc)));if(b)spark(b.x,b.y);const[x,y]=src;if(h||!b){g.setLineDash([1.500,3]);line(x,y,x+cos(a)*20,y+sin(a)*20,.9,P.acc);g.setLineDash([])}g.save();g.translate(x,y);g.rotate(a);box(-5,-4,14,8,2.500,'#8b8296');box(6,-4.800,3.500,9.600,1,'#6b6278');g.restore();disc(x,y,5,'#6b6278');disc(x,y,1.800,P.acc)},
  down(p){if(!b){h=true;this.move(p)}},move(p){if(h){const dx=p.x-src[0],dy=p.y-src[1];if(hypot(dx,dy)>5){let v=atan2(dy,dx);if(dy>-1)v=dx>0?-.05:-PI+.05;a=v}}},up(){if(h){h=false;this.fire(a)}}}};

/* every lever flips several wires; light them all */
const switchLevel=cfg=>()=>{const{n:L,m:M,s}=cfg;let on=cfg.init,ps=Array(L).fill(0),k=Array(L).fill(0),ok=0;E.x=50;E.y=24;E.h=18;const X=i=>50+(i-(M-1)/2)*min(17,86/(M-1)),LX=i=>50+(i-(L-1)/2)*min(18,84/(L-1)),W=[...Array(M)].map(()=>0);
 return{LX,get on(){return on},step(dt){W.forEach((w,i)=>W[i]+=((on>>i&1)-w)*min(1,dt*12));k=k.map((v,i)=>v+(ps[i]-v)*min(1,dt*14));const f=on==(1<<M)-1;ok=f?ok+dt:0;E.t=f?cl(ok*1.500):0;if(ok>.8)win()},
  back(){line(50,42,50,49,2.600,P.ink);line(X(0),49,X(M-1),49,2.600,P.ink);line(X(0),76,X(M-1),76,2.600,P.ink);for(let i=0;i<M;i++){const x=X(i),w=W[i];line(x,49,x,76,2.600,P.ink);line(x,49,x,76,1.200,mix(mix(P.ink,P.bg,.55),P.acc,w));dim(w*.25,()=>disc(x,62,9,P.acc));disc(x,62,5.200,P.ink);disc(x,62,4,mix(mix(P.bg,P.sh,.5),'#fff1b8',w))}g.fillStyle=P.ink;g.fillRect(40,42,20,1.600)},
  draw(){for(let i=0;i<L;i++){const x=LX(i);box(x-5.500,88,11,17,3,P.ink);box(x-1.200,91,2.400,11,1.200,mix(P.bg,P.ink,.3));const y=lerp(93,100,k[i]);disc(x,y,4,P.acc);disc(x-1.200,y-1.300,1,'rgba(255,255,255,.6)')}},
  down(p){const i=[...Array(L).keys()].findIndex(i=>abs(p.x-LX(i))<min(8.500,42/(L-1))&&p.y>83&&p.y<110);if(i<0||ok)return;ps[i]=1-ps[i];on^=s[i];tick();note(200+i*40,.1,.08,'square')}}};

/* steady hands: move the flame through a maze; walls (and drips) put it out */
const mazeLevel=cfg=>()=>{const{w,h:Hh,op,p:path}=cfg,z=92/w,X=c=>4+z/2+c*z,Y=r=>2+z/2+r*z,isO=(a,b)=>op.some(o=>(o[0]==a&&o[1]==b)||(o[0]==b&&o[1]==a)),Ls=[];for(let r=0;r<Hh;r++)for(let c=0;c<w;c++){const i=r*w+c;if(c==w-1||!isO(i,i+1))Ls.push([4+(c+1)*z,2+r*z,4+(c+1)*z,2+(r+1)*z]);if(r==Hh-1||!isO(i,i+w))Ls.push([4+c*z,2+(r+1)*z,4+(c+1)*z,2+(r+1)*z]);if(!c)Ls.push([4,2+r*z,4,2+(r+1)*z]);if(!r)Ls.push([4+c*z,2,4+(c+1)*z,2])}
 const S0={x:X(path[0]%w),y:Y(path[0]/w|0)},en=path.at(-1),f={x:S0.x,y:S0.y,on:1,back:0};E.x=X(en%w);E.y=Y(en/w|0)+1.500;E.r=.5;E.h=8;let h=null,t=0;const dr=(cfg.drips||[]).map(([i,o])=>({x:X(i%w),y0:Y(i/w|0)-z/2+1.500,o})),dst=(q,l)=>{const dx=l[2]-l[0],dy=l[3]-l[1],k=cl(((q.x-l[0])*dx+(q.y-l[1])*dy)/(dx*dx+dy*dy));return hypot(q.x-l[0]-dx*k,q.y-l[1]-dy*k)},dy=d=>{const q=(t+d.o)%2.200;return q<1.100?null:d.y0+(q-1.100)**2*70};const out=()=>{f.on=0;h=null;f.back=.5;fizz()};
 return{f,X,Y,path,dr,dy,get t(){return t},step(dt){t+=dt;if(!f.on){f.back-=dt;if(f.back<=0){f.x=S0.x;f.y=S0.y;f.on=1;good(1)}return}dr.forEach(d=>{const y=dy(d);if(y!==null&&y<d.y0+z-2&&abs(d.x-f.x)<2.600&&abs(y-f.y+1)<3.600&&f.on)out()});if(f.on&&near(f,E.x,E.y-2,3.600))win()},
  back(){box(1.500,-.5,97,Hh*z+5,3,mix(P.bg,P.sh,.4));box(S0.x-4,S0.y+3,8,2,1,P.ink)},
  draw(){Ls.forEach(l=>line(...l,1.900,P.ink));dr.forEach(d=>{disc(d.x,d.y0,1.300,WATER);const y=dy(d),q=(t+d.o)%2.200;if(y===null)drop1(d.x,d.y0+1.500,1.500*cl(q/1.100),WATER);else if(y<d.y0+z-2)drop1(d.x,y,1.600,WATER)});if(f.on&&mode=='play'){dim(.18,()=>disc(f.x,f.y-1,9,P.acc));flame(f.x,f.y+1.800,.36)}else if(!f.on)dim(f.back*1.500,()=>disc(f.x,f.y-4,2.500,'#fff'))},
  down(p){if(f.on&&near(p,f.x,f.y,13)){h={dx:f.x-p.x,dy:f.y-p.y};tick()}},move(p){if(!h||!f.on)return;const X1=p.x+h.dx,Y1=p.y+h.dy,n=max(1,Math.ceil(hypot(X1-f.x,Y1-f.y)/.8)),a=f.x,b=f.y;for(let i=1;i<=n;i++){f.x=lerp(a,X1,i/n);f.y=lerp(b,Y1,i/n);if(Ls.some(l=>dst(f,l)<1.700))return out();if(near(f,E.x,E.y-2,3.600))return win()}},up(){h=null}}};

/* a web of fuses: snip some so the fire reaches the candle and none of the bombs */
const cutLevel=cfg=>()=>{const{ed,s,c:cd,b:bm,K}=cfg,X=i=>12+i%5*19,Y=i=>12+(i/5|0)*19;let cut=[],B={},run=0,bang=0,hitC=0,nd={};E.x=X(cd);E.y=Y(cd)-1;E.r=.6;E.h=12;E.w=11;const reset=()=>{B={};nd={};run=0;hitC=0};
 return{X,Y,step(dt){if(bang>0){bang-=dt;if(bang<=0)reset();return}if(!run)return;let act=0;for(const n in nd)if(+n!=cd&&!bm.includes(+n))ed.forEach((e,i)=>{if(cut.includes(i)||(e[0]!=n&&e[1]!=n))return;const o=e[0]==n?e[1]:e[0];if(B[i]===undefined&&!(o in nd&&nd[o]<nd[n]))B[i]={f:+n,k:0}});for(const i in B){const q=B[i];if(q.k<1){q.k+=dt*2.200;act=1;if(q.k>=1){const o=ed[i][0]==q.f?ed[i][1]:ed[i][0];if(!(o in nd)){nd[o]=T;if(o==cd){hitC=1;good(4)}if(bm.includes(o)){bang=1.300;note(110,.9,.3,'sawtooth',0,35);return}}}}}if(!act){if(hitC)win();else{bang=.8;bad()}}E.t=hitC?.85:0},
  back(){box(2,2,96,98,6,mix(P.bg,P.sh,.35))},
  draw(){ed.forEach((e,i)=>{const[a,b]=e,x=X(a),y=Y(a),u=X(b),v=Y(b),q=B[i],c=cut.includes(i);if(c){line(x,y,lerp(x,u,.3),lerp(y,v,.3)+1.500,1.800,'#f0d9b8');line(u,v,lerp(u,x,.3),lerp(v,y,.3)+1.500,1.800,'#f0d9b8');return}if(!q)line(x,y,u,v,1.900,'#f0d9b8');else{const o=q.f==a?0:1,k=cl(q.k),X0=o?u:x,Y0=o?v:y,X1=o?x:u,Y1=o?y:v;line(X0,Y0,X1,Y1,1.200,mix(P.bg,'#1a0a10',.6));if(k<1){line(lerp(X0,X1,k),lerp(Y0,Y1,k),X1,Y1,1.900,'#f0d9b8');spark(lerp(X0,X1,k),lerp(Y0,Y1,k),3)}}});for(let i=0;i<25;i++)if(i!=cd&&i!=s&&!bm.includes(i)&&ed.some(e=>e.includes(i)))disc(X(i),Y(i),1.700,nd[i]?'#3a2020':'#f0d9b8');
   bm.forEach(i=>{if(bang>0&&nd[i])return;disc(X(i),Y(i)+.5,5,'#2b1c2a');disc(X(i)-1.600,Y(i)-1.200,1.200,'rgba(255,255,255,.4)');line(X(i),Y(i)-4.500,X(i)+1.800,Y(i)-6.800,1,'#f0d9b8')});disc(X(s),Y(s),5.500,'#8b8296');flame(X(s),Y(s)+2.500,.6+run*.2);if(bang>.4)bm.forEach(i=>{if(!nd[i])return;const k=(1.300-bang)/.9;dim(1-k,()=>{shape('star',X(i),Y(i),8+k*16,'#ffd23f',k);shape('star',X(i),Y(i),5+k*9,'#fff1b8',-k)})});
   for(let i=0;i<K;i++){const x=50+(i-(K-1)/2)*13,y=110;dim(i<K-cut.length?1:.25,()=>{line(x-3,y-3.500,x+2.500,y+2,1.300,P.ink);line(x+3,y-3.500,x-2.500,y+2,1.300,P.ink);ringAt(x-3,y+3,1.600,1.100,P.acc);ringAt(x+3,y+3,1.600,1.100,P.acc)})}},
  down(p){if(run||bang>0)return;if(near(p,X(s),Y(s),7)){run=1;nd={[s]:0};fizz();return}let b=-1,d=6;ed.forEach((e,i)=>{const q=hypot(p.x-(X(e[0])+X(e[1]))/2,p.y-(Y(e[0])+Y(e[1]))/2);if(q<d){d=q;b=i}});if(b<0)return;if(cut.includes(b)){cut=cut.filter(q=>q!=b);tick()}else if(cut.length<K){cut.push(b);note(1200,.06,.08,'square',0,500)}else note(150,.1,.1)}}};
const heroIn=(r,h,dy=0)=>(x,y)=>{E.x=x;E.y=y+dy;E.r=r;E.h=h;E.w=11};

const CANDLE_LEVELS=[

/* 1. Strike the match quickly along the box, then carry it over before it burns out. */
()=>{const G=104;E.x=74;E.y=70;E.h=34;const m=Match(33,58),B={x:12,y:86,w:40,h:18};let rub=0,burn=0,Sp=[];
 return{m,step(dt){rub=max(0,rub-dt*22);m.step(dt);if(m.lit){burn-=dt;m.s=cl(burn/1.200);if(burn<=0){m.lit=0;m.s=1;m.held=0;bad();m.x=m.hx;m.y=VB+6}else if(atWick(m))win()}E.t=m.lit?.12:0;Sp.forEach(s=>{s[4]+=dt*3;s[0]+=s[2]*dt;s[1]+=s[3]*dt});Sp=Sp.filter(s=>s[4]<1)},
  back(){ground(G,P.sh)},draw(){box(B.x+1,B.y+2,B.w,B.h,2,'rgba(10,0,20,.25)');box(B.x,B.y,B.w,B.h,2,'#e9c27d');box(B.x,B.y,B.w,6.500,1,'#5a2a26');for(let i=0;i<17;i++)for(let j=0;j<2;j++)disc(B.x+2.500+i*2.200+j,B.y+2.200+j*2.200,.4,'#a35a4a');flame(B.x+B.w/2,B.y+15.500,.42,0,'#e4432e');m.draw();Sp.forEach(s=>dim(1-s[4],()=>disc(s[0],s[1],.8,'#fff1b8')))},
  down(p){if(m.hit(p))m.down(p)},move(p,dt){if(!m.held)return;const x=m.x,y=m.y;m.move(p,dt);if(!m.lit&&m.x>B.x-1&&m.x<B.x+B.w+1&&m.y>B.y-3&&m.y<B.y+10){const d=hypot(m.x-x,m.y-y);if(d/dt>38){rub+=d;note(1800,.04,.025,'sawtooth');for(let i=0;i<2;i++)Sp.push([m.x,m.y,(random()-.5)*60,-20-random()*40,0])}if(rub>19){m.lit=1;m.s=1;burn=5.500;note(500,.5,.08,'sawtooth',0,1400)}}},up(){m.up()}}},

/* 2. Move the lens so its bright point sits on the wick; wait out the cloud. */
()=>{const G=106,Q={x:12,y:12},F=26;E.x=68;E.y=84;E.h=22;const L={x:80,y:32};let h=null,t=2,shade=0;const f=()=>{const d=hypot(L.x-Q.x,L.y-Q.y)||1;return{x:L.x+(L.x-Q.x)/d*F,y:L.y+(L.y-Q.y)/d*F,ux:(L.x-Q.x)/d,uy:(L.y-Q.y)/d}};
 const cx=()=>lerp(-34,64,(t%9)/9);return{L,step(dt){t+=dt;shade=cl(1.300-abs(cx()-Q.x)/14);const q=f(),on=near(q,E.x,E.y-3.500,4.200)&&shade<.5;E.t+=on?dt*.42:-dt*.35;if(E.t>.97)win()},
  back(){ground(G,P.sh);sun(Q.x,Q.y,9,'#ffd23f');const q=f(),a=1-shade,nx=-q.uy,ny=q.ux;if(a>.03){dim(a*.45,()=>{poly([[Q.x+nx*7,Q.y+ny*7],[L.x+nx*9,L.y+ny*9],[L.x-nx*9,L.y-ny*9],[Q.x-nx*7,Q.y-ny*7]],'#fff6c4')});dim(a*.7,()=>poly([[L.x+nx*9,L.y+ny*9],[q.x,q.y],[L.x-nx*9,L.y-ny*9]],'#fff6c4'));dim(a*.3,()=>poly([[q.x,q.y],[q.x+q.ux*16+nx*5.500,q.y+q.uy*16+ny*5.500],[q.x+q.ux*16-nx*5.500,q.y+q.uy*16-ny*5.500]],'#fff6c4'));disc(q.x,q.y,(1.700+sin(T*20)*.2)*a,'#ffffff')}},
  draw(){const q=f();g.save();g.translate(L.x,L.y);g.rotate(atan2(q.uy,q.ux)+PI/2);line(10,0,20,0,3.200,'#8a4a2a');dim(.35,()=>{g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,10,4.500,0,0,TAU);g.fill()});g.strokeStyle=P.ink;g.lineWidth=1.700;g.beginPath();g.ellipse(0,0,10,4.500,0,0,TAU);g.stroke();dim(.8,()=>line(-5,-1.500,-1,-2.500,.9,'#fff'));g.restore();cloudAt(cx(),14,11,'#ffffff')},
  down(p){if(near(p,L.x,L.y,17)){h={dx:L.x-p.x,dy:L.y-p.y};tick()}},move(p){if(h){L.x=cl(p.x+h.dx,VL+4,VR-4);L.y=cl(p.y+h.dy,VT+10,98)}},up(){h=null}}},

/* 3. Carry the flame across slowly; hide just left of a stone while the wind blows. */
()=>{const G=104,H={x:9,y:86};E.x=89;E.y=84;E.h=20;const m=Match(20,74,0),St=[38,64];let t=0;const cyc=()=>t%3.500,wind=()=>cl((cyc()-2)/.12)*cl((3.400-cyc())/.12),warn=()=>cyc()>1.500&&cyc()<2;m.hx=22;m.hy=78;
 const safe=()=>m.y>82&&St.some(s=>m.x<s-2&&m.x>s-17);const lv_=[...Array(9)].map((_,i)=>[i*13,i*37%70+18]);
 return{m,St,get wind(){return wind()},get cyc(){return cyc()},step(dt){t+=dt;m.step(dt);const w=wind();if(!m.lit&&near(m,H.x,H.y,8)){m.lit=1;good(2)}if(m.lit){const fast=abs(m.vx)>85;if((w>.5&&!safe()&&!(m.x<16))||fast){m.lit=0;fizz()}else if(atWick(m,5.500)&&w<.5)win()}E.t=0},
  back(){ground(G,P.sh);const w=wind();for(let i=0;i<7;i++){const y=22+i*11,k=((t*1.700+i*.37)%1);if(w>0)dim(w*sin(k*PI)*.75,()=>{const x=lerp(VR+10,VL-20,k);g.strokeStyle=P.ink;g.lineWidth=.9;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+8,y-3,x+14,y+3,x+24,y);g.stroke()})}
   [[96,30],[93,22],[99,38]].forEach(([x,y],i)=>{line(VR+2,12,x,y,1.300,'#1b3028');const r=w>0||warn()?sin(T*28+i)*.35-.5*w:sin(T*1.500+i)*.08;g.save();g.translate(x,y);g.rotate(r);g.fillStyle='#8fcf9a';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-5,3,-3,12);g.quadraticCurveTo(4,8,0,0);g.fill();g.restore()})},
  draw(){box(H.x-6,H.y+3,12,3,1,P.ink);line(H.x-3,H.y+6,H.x-5,G,1.500,P.ink);line(H.x+3,H.y+6,H.x+5,G,1.500,P.ink);dim(.15,()=>disc(H.x,H.y-5,20,P.acc));flame(H.x,H.y+2.500,1.050);St.forEach((s,i)=>{g.fillStyle='#8f9c92';g.beginPath();g.moveTo(s-3,G+1);g.quadraticCurveTo(s-4,82,s+3,79-i);g.quadraticCurveTo(s+12,82,s+11,G+1);g.fill();g.fillStyle='rgba(0,20,10,.16)';g.beginPath();g.moveTo(s+5,G+1);g.quadraticCurveTo(s+7,88,s+3,79-i);g.quadraticCurveTo(s+12,82,s+11,G+1);g.fill()});m.draw()},
  down(p){if(m.hit(p))m.down(p)},move(p,dt){if(m.held){m.move(p,dt);m.y=min(m.y,G-14);}},up(){m.up()}}},

/* 4. Four tangled fuses, one goes to the candle. Trace it, then light that end.
      A wrong one goes bang and the fuses tangle afresh. */
fuseLevel([14,38,62,86]),

/* 5. All five must burn at once, but short ones run out first: light the tallest
      first and the shortest last. */
orderLevel([[12,4.400],[31,2],[50,1.050],[69,5.800],[88,3.200]],2,11),

/* 6. The candle is out but its reflection still burns. Lift that flame out of the
      water and onto the real wick. The match is a dead end: it only gets wet. */
()=>{const Y=62;E.x=56;E.y=40;E.h=22;const m=Match(14,40,0);m.hx=14;m.hy=42;let F=null,wet=0,rp=[],was=0;const ref=()=>({x:E.x,y:2*Y-E.y+3.500});
 return{noBack:1,ref,step(dt){m.step(dt);if(m.y>Y+1&&!wet){wet=1;fizz();rp.push([m.x,0])}if(F&&!F.h){const q=ref();F.x+=(q.x-F.x)*min(1,dt*9);F.y+=(q.y-F.y)*min(1,dt*9);if(near(F,q.x,q.y,.6))F=null}if(F){const u=F.y>Y;if(u!=was){was=u;rp.push([F.x,0]);note(u?300:600,.25,.1,'sine',0,u?160:900)}}rp.forEach(r=>r[1]+=dt);rp=rp.filter(r=>r[1]<1.200);E.t=F&&F.y<Y?.3*cl(1-hypot(F.x-E.x,F.y-E.y+3)/40):0},
  back(){backdropStars();ground(Y,P.sh);dim(.5,()=>{g.save();g.beginPath();g.rect(VL-1,Y,VR-VL+2,VB-Y+2);g.clip();for(let i=0;i<9;i++){const y=Y+4+i*6.500,x=lerp(VL,VR,(i*.37)%1)+sin(T+i)*3;line(x-9-i,y,x+9+i,y,.6,mix(P.sh,P.ink,.3))}g.restore()})},
  draw(){g.save();g.beginPath();g.rect(VL-1,Y,VR-VL+2,VB-Y+2);g.clip();g.translate(sin(T*2)*.5,2*Y);g.scale(1,-1);dim(.75,()=>candle({...E,o:mode!='play'||!F?1:0,rot:sin(T*3)*.06,wax:mix(P.iris,P.sh,.35)}));g.restore();
   line(VL-1,Y,VR+1,Y,.8,mix(P.sh,P.ink,.55));rp.forEach(r=>dim(1-r[1]/1.200,()=>{g.strokeStyle=P.ink;g.lineWidth=.8;g.beginPath();g.ellipse(r[0],Y,4+r[1]*16,1+r[1]*3,0,0,TAU);g.stroke()}));
   m.draw(wet?'#6b4a4a':0);if(wet)for(let i=0;i<2;i++){const k=(T*.9+i/2)%1;drop1(m.x+i*3,m.y+4+k*14,.8,mix(P.ink,WATER,.6))}if(F&&mode=='play'){dim(.16,()=>disc(F.x,F.y,20,P.acc));flame(F.x,F.y,1,F.y>Y?PI:0)}},
  down(p){const q=F||ref();if(near(p,q.x,q.y+(F?0:5),12)){F={x:q.x,y:q.y,h:1,dx:q.x-p.x,dy:q.y-p.y};was=1;good(2)}else if(m.hit(p))m.down(p)},
  move(p,dt){if(F&&F.h){F.x=p.x+F.dx;F.y=p.y+F.dy}else if(m.held)m.move(p,dt)},up(){if(F&&F.h){F.h=0;if(near(F,E.x,E.y-3.500,8)){F=null;win()}}m.up()}}},

/* 7. Close the three gaps with things made of metal: key, coin and spoon. */
()=>{E.x=78;E.y=56;E.h=20;const gp=[{x:32,y:26},{x:60,y:26},{x:46,y:90}],I=['pencil','key','leaf','coin','duck','spoon'].map((k,i)=>({k,m:i%2,x:11+i*15.600,y:108,hx:11+i*15.600,hy:108,g:-1}));let h=null,ht=0;
 const seg=[[[12,48],[12,26],[25,26]],[[39,26],[53,26]],[[67,26],[92,26],[92,50],[84,50],[82,53.500],[80,49],[78,53.500],[76,49],[74,53.500],[72,50],[66,50],[66,90],[53,90]],[[39,90],[12,90],[12,68]]],c=k=>{const i=I.find(i=>i.g==k);return i&&i!==h&&i.m&&near(i,gp[k].x,gp[k].y,2)};
 return{I,gp,step(dt){I.forEach(i=>{if(i===h)return;if(i.g>=0){i.x+=(gp[i.g].x-i.x)*min(1,dt*16);i.y+=(gp[i.g].y-i.y)*min(1,dt*16)}else homeStep(i,dt)});const on=c(0)&&c(1)&&c(2);ht=cl(ht+(on?dt*.8:-dt));E.t=ht;if(ht>=1)win()},
  back(){line(VL-1,98,VR+1,98,.6,mix(P.bg,P.ink,.25));line(66,76,92,76,2,P.ink)},
  draw(){let live=true;const on=c(0)&&c(1)&&c(2);seg.forEach((s,k)=>{const lit=on||(live&&k<3);[[2.600,P.ink],[1.200,on?P.acc:lit?'#8ff5ff':mix(P.ink,P.bg,.55)]].forEach(([w,q])=>{g.strokeStyle=q;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();s.forEach(a=>g.lineTo(...a));g.stroke()});if(k<3&&!c(k)){if(live&&!on){const e=s.at(-1);if(sin(T*13+k)>.4)for(let i=0;i<3;i++){const a=random()*TAU;line(e[0],e[1],e[0]+cos(a)*3,e[1]+sin(a)*3,.6,'#fff')}}live=false}});if(ht>0)dim(ht*.5,()=>disc(78,51,8,P.acc));
   box(6.500,49,11,18,2,'#e4572e');box(6.500,49,11,6,2,'#f2c14e');box(9.500,46.500,5,3,1,P.ink);line(12,58,12,63,1.100,'#fff');line(9.500,60.500,14.500,60.500,1.100,'#fff');
   gp.forEach((q,k)=>{if(!I.some(i=>i.g==k))dim(.5,()=>{g.setLineDash([1.500,1.800]);line(q.x-6,q.y,q.x+6,q.y,.7,P.ink);g.setLineDash([])})});[...I].sort((a,b)=>(a===h)-(b===h)).forEach(i=>obj(i));
   function obj({k,x,y}){g.save();g.translate(x,y);if(k=='key'){ringAt(-4.500,0,2.800,1.700,'#f2c14e');line(-1.700,0,6.800,0,1.700,'#f2c14e');line(6,0,6,3,1.600,'#f2c14e');line(3.500,0,3.500,2.500,1.600,'#f2c14e')}else if(k=='coin'){disc(0,0,7,'#c98a3a');disc(0,0,5.600,'#e6ac52');shape('star',0,0,2.800,'#c98a3a')}else if(k=='spoon'){line(-1,0,7,0,1.600,'#cfd8e6');g.fillStyle='#cfd8e6';g.beginPath();g.ellipse(-4,0,3.600,2.500,0,0,TAU);g.fill();g.fillStyle='#a9b6ca';g.beginPath();g.ellipse(-4,.2,2.500,1.500,0,0,TAU);g.fill()}
    else if(k=='pencil'){box(-6,-1.500,10,3,0,'#ffc23d');box(-7.500,-1.500,2,3,1,'#ff8fa8');poly([[4,-1.500],[4,1.500],[7.500,0]],'#f6dcb4');poly([[6.300,-.5],[6.300,.5],[7.500,0]],'#2b1c3a')}else if(k=='leaf'){g.fillStyle='#6fc07a';g.beginPath();g.moveTo(-7,1.500);g.quadraticCurveTo(-1,-6.500,7,-1);g.quadraticCurveTo(1,5.500,-7,1.500);g.fill();line(-7,1.500,4,-.6,.6,'#3f8a52')}
    else{disc(-.5,1.500,4.200,'#ffd23f');disc(3,-3,2.800,'#ffd23f');poly([[5.200,-3.600],[8,-2.500],[5.200,-1.500]],'#ff8a3c');disc(3.700,-3.800,.55,'#2b1220');poly([[-4,0],[-7,-2.500],[-4,3]],'#ffd23f')}g.restore()}},
  down(p){h=grab(I,p,9);if(h){h.g=-1;h.dx=h.x-p.x;h.dy=h.y-p.y;tick()}},move(p){if(h){h.x=p.x+h.dx;h.y=p.y+h.dy}},
  up(){if(!h)return;const k=gp.findIndex(q=>near(h,q.x,q.y,10));if(k>=0){const o=I.find(i=>i.g==k);if(o)o.g=-1;h.g=k;h.x=gp[k].x;h.y=gp[k].y;h.m?good(3+k):note(160,.12,.12)}h=null}}},

/* 8. This candle has no wick. Pop the balloon, use its string as one, then light it.
      The caterpillar will not stay. */
()=>{const G=104;E.x=60;E.y=70;E.h=34;E.nowick=1;const B={x:20,y:30,on:1},st={x:20,y:0,on:0,vy:0},w={x:40,y:101,d:1,t:0},m=Match(88,42,1);m.hx=86;m.hy=80;let h=null,pop=0,sz=0;
 const str=(x,y,l,a)=>{g.strokeStyle=CREAM;g.lineWidth=1.200;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+a,y+l*.33,x-a,y+l*.66,x+a*.4,y+l);g.stroke()};
 return{B,st,w,m,step(dt){m.step(dt);B.y=30+sin(T*1.200)*1.500;pop=max(0,pop-dt*2.500);sz=max(0,sz-dt*2);if(st.on&&h!==st){st.vy+=90*dt;st.y=min(G-3,st.y+st.vy*dt);if(st.y>=G-3)st.vy=0}
   if(w.t>0){w.t-=dt;w.x=E.x;w.y=E.y-2;if(w.t<=0){w.fly=-34;w.y-=1;w.d=-1}}else if(h!==w){if(w.fly!==undefined&&w.y<101){w.fly+=130*dt;w.y=min(101,w.y+w.fly*dt);w.x-=20*dt}else{w.fly=undefined;w.y=101;w.x+=w.d*3.500*dt;if(w.x>47)w.d=-1;if(w.x<36)w.d=1}}
   if(atWick(m,E.nowick?6:5.500)){if(E.nowick){if(!sz){sz=1;E.k=.7;fizz()}}else win()}},
  back(){ground(G,P.sh)},
  draw(){if(E.nowick&&sz)for(let i=0;i<2;i++){const k=(T+i/2)%1;dim(sz*sin(k*PI)*.6,()=>disc(E.x+sin(k*6+i)*2,E.y-3-k*12,1.500+k*2,'#fff'))}
   if(B.on){str(B.x,B.y+13,26,3*sin(T*1.500));g.fillStyle='#ff5a5f';g.beginPath();g.ellipse(B.x,B.y,10.500,12.500,0,0,TAU);g.fill();poly([[B.x,B.y+12],[B.x-2,B.y+15],[B.x+2,B.y+15]],'#d63d48');dim(.55,()=>{g.fillStyle='#fff';g.beginPath();g.ellipse(B.x-4,B.y-4.500,1.900,3.400,.4,0,TAU);g.fill()})}
   if(pop)for(let i=0;i<9;i++){const a=i*TAU/9,q=6+(1-pop)*14;dim(pop,()=>line(B.x+cos(a)*q,B.y+sin(a)*q,B.x+cos(a)*(q+4),B.y+sin(a)*(q+4),1.500,'#ff5a5f'))}
   if(st.on){if(h===st)str(st.x,st.y-3,20,3);else{g.strokeStyle=CREAM;g.lineWidth=1.200;g.beginPath();g.moveTo(st.x-7,st.y+1);g.bezierCurveTo(st.x-3,st.y-5,st.x,st.y+5,st.x+3,st.y);g.bezierCurveTo(st.x+5,st.y-3,st.x+8,st.y+3,st.x+9,st.y-1);g.stroke()}}
   const up=w.t>0;for(let i=0;i<5;i++){const a=up?w.x+sin(T*6+i)*.5:w.x+(i-2)*2.600*w.d,b=up?w.y-i*2.300:w.y-abs(sin(T*4+i*.8))*1.400;disc(a,b,1.900,i%2?'#7ecb6b':'#a5e08a');if(i==4){disc(a+w.d*.8,b-.6,.45,'#2b1220');line(a,b-1.500,a+w.d*1.300,b-3.400,.45,'#2b1220')}}
   box(m.hx+3,m.hy+11,8,3,1,P.ink);line(m.hx+7,m.hy+13,m.hx+7,G,1.500,P.ink);m.draw()},
  down(p){if(B.on&&near(p,B.x,B.y,14)){B.on=0;pop=1;st.on=1;st.x=B.x;st.y=B.y+20;st.vy=0;note(900,.12,.2,'square',0,90);return}if(m.hit(p)){m.down(p);return}if(st.on&&hypot((p.x-st.x)/1.300,p.y-st.y)<10){h=st;tick();return}if(near(p,w.x,w.y,9)&&w.t<=0){h=w;tick()}},
  move(p,dt){if(m.held)m.move(p,dt);else if(h){h.x=p.x;h.y=p.y}},
  up(){m.up();if(h===st){st.vy=0;if(near(st,E.x,E.y,13)){st.on=0;E.nowick=0;E.k=.6;good(5)}}if(h===w){w.fly=0;if(near(w,E.x,E.y,12)){w.t=1.500;note(700,.12,.08,'triangle',0,900)}}h=null}}},

/* 9. Fire spreads through dry grass. Wet four tiles so it reaches the candle but none
      of the kegs, then tap the campfire. Counting tiles from the top left, each row
      left to right: 30, 33, 39 and 41. */
fireLevel({w:[18,21,42,17,9,16,19,10,48,23,3],s:4,c:37,kg:[39,14,45],K:4}),

/* 10. Now put them all out. A candle next to a burning one catches again after a
       second, so work outwards both ways from one: next left, next right, and so on. */
cakeLevel([...Array(8)].map((_,i)=>[50+37*cos(i*TAU/8+PI/8),72+21*sin(i*TAU/8+PI/8)]),[...Array(8)].map((_,i)=>[(i+1)%8,(i+7)%8]),1.050),
/* ======================= 11-40 ======================= */

/* 11. A domino can only knock over one a bit taller. Fill the gaps in order of height,
       then push the first. */
()=>{const G=96,A={x:93};E.x=88;E.y=66;E.h=30;const SX=[10,21,32,43,54,65],H=[8,13,0,28,0,58],TR=[{h:42,x:26},{h:19,x:64},{h:11,x:86}].map(t=>({...t,y:112,hx:t.x,hy:112,s:-1,x0:t.x}));let an=SX.map(()=>0),fall=-1,h=null,rs=0,fl=0;const ht=i=>H[i]||(TR.find(t=>t.s==i)||{h:0}).h;
 return{TR,SX,G,step(dt){TR.forEach(t=>{if(t===h||t.s>=0)return;homeStep(t,dt)});if(rs>0){rs-=dt;if(rs<=0){an=an.map(()=>0);fall=-1}return}if(fall>=0){an[fall]=min(1,an[fall]+dt*3.200);if(an[fall]>.42){const i=fall;if(i==5){fl=min(1,fl+dt*1.500);an[5]=min(.62,an[5]);if(fl>=1)win();return}const a=ht(i),b=ht(i+1);if(b&&a>=9*(a>9?1:.8)&&b<=a*1.850){fall=i+1;note(500-b*4,.07,.12,'triangle')}else if(an[fall]>=1){rs=.9;bad()}else if(b){an[fall]=.42;rs=.9;bad();return}}an.forEach((v,i)=>{if(i<fall)an[i]=min(.72,v+dt*2)})}},
  back(){ground(G,P.sh)},draw(){SX.forEach((x,i)=>{const H0=ht(i);if(!H0){dim(.5,()=>{g.setLineDash([1.500,1.800]);line(x-3,G-.6,x+3,G-.6,1,P.ink);g.setLineDash([])});return}g.save();g.translate(x+2.200,G);g.rotate(an[i]*1.150);dom(-4.400,-H0,H0,i==5?'#b98a55':H[i]?P.ink:P.acc);if(i==5){line(-2.200,-H0,-2.200+3,-H0-2,1.600,'#eec793');flame(1,-H0-2.500,.55,-an[5]*1.100)}g.restore()});TR.forEach(t=>{if(t.s<0&&t!==h){g.save();g.translate(t.x,t.y);g.rotate(PI/2);dom(-2.200,-t.h/2,t.h,P.acc);g.restore()}});if(h)dom(h.x-2.200,h.y-h.h/2,h.h,P.acc);function dom(x,y,q,c){box(x,y,4.400,q,1.300,c);if(q>9)line(x+1,y+q/2,x+3.400,y+q/2,.6,P.bg)}},
  down(p){if(fall>=0)return;h=TR.find(t=>t.s<0?abs(p.x-t.x)<t.h/2+3&&abs(p.y-t.y)<7:abs(p.x-SX[t.s])<6&&p.y<G+2&&p.y>G-t.h-5)||null;if(h){h.s=-1;h.x=p.x;h.y=p.y;tick();return}if(near(p,SX[0],G-6,9)){fall=0;tick()}},move(p){if(h){h.x=p.x;h.y=p.y}},
  up(){if(!h)return;const i=SX.findIndex((x,i)=>!H[i]&&abs(h.x-x)<6);if(i>=0&&h.y<104){const o=TR.find(t=>t.s==i);if(o)o.s=-1;h.s=i;note(200,.08,.12,'triangle')}h=null}}},

/* 12. Five fuses. */
fuseLevel([12,31,50,69,88]),

/* 13. The moths snuff any flame they reach. Pull the lamp's cord first: they go there,
       and stay a while. Then light the candle. */
()=>{const G=104;E.x=78;E.y=76;E.h=28;let on=0,cl0=0;const m=Match(40,84,0),B=Box(m,8,88,30,16,6),cd=cord(24,24,16,()=>{on=on>0?0:6.500;note(on?520:300,.15,.1,'triangle')}),M=[0,1,2].map(i=>({x:60+i*12,y:30+i*8,a:i*2,c:0}));let lit=0,safe=0;
 return{m,B,cd,M,get on(){return on},step(dt){cd.step(dt);B.step(dt);on=max(0,on-dt);if(!lit&&m.lit&&atWick(m)){lit=1;good(3)}E.t=lit?1:0;const F=on>0?{x:18,y:27,r:9}:lit?{x:E.x,y:E.y-8,r:5}:m.lit?{x:m.x,y:m.y-4,r:5}:null;M.forEach((q,i)=>{q.a+=dt*(3+i*.4);const tx=F?F.x+cos(q.a)*F.r:62+i*11+sin(q.a*.5)*9,ty=F?F.y+sin(q.a*1.300)*F.r*.7:34+sin(q.a*.7+i)*12,s=F?34:16,d=hypot(tx-q.x,ty-q.y)||1;q.x+=(tx-q.x)/d*min(d,s*dt);q.y+=(ty-q.y)/d*min(d,s*dt);if(F&&!on&&near(q,F.x,F.y,7)){q.c+=dt;if(q.c>.25){q.c=0;if(lit)lit=0;m.lit=0;fizz()}}else q.c=0});safe=lit?safe+dt:0;if(safe>2.300)win()},
  back(){ground(G,P.sh);if(on)poly([[8,27],[28,27],[28+(G-27)*.3,G],[8-(G-27)*.3,G]],mix(P.bg,'#fff1b0',on<1&&sin(T*50)>0?.1:.32))},
  draw(){cd.draw();lamp(18,16,.78,on>0);B.draw();M.forEach((q,i)=>{const w=abs(sin(T*26+i));[-1,1].forEach(s=>{g.save();g.translate(q.x,q.y);g.scale(s*lerp(.35,1,w),1);g.fillStyle='#d8c7b0';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(5,-6,7,-2);g.quadraticCurveTo(6,2,3,2);g.quadraticCurveTo(4,5,0,1);g.fill();disc(4.200,-1.800,.9,'#8f6f58');g.restore()});line(q.x,q.y-1.500,q.x,q.y+2.500,1.300,'#5d4638')})},
  down(p){if(cd.hit(p))cd.down(p);else if(m.hit(p))m.down(p)},move(p,dt){cd.held?cd.move(p):m.held&&B.move(p,dt)},up(){cd.up();m.up()}}},

/* 14. Drag to aim, let go to shoot. The ember bounces; the wick can't be hit directly. */
bounceLevel({bl:[[56,80,25,18],[13,78,20,8],[33,57,16,4]],src:[39,104],tg:[43,23],ang:-.625}),

/* 15. Seven candles: still tallest first, shortest last. */
orderLevel([[9,3.400],[22,6.900],[36,1.900],[50,.95],[64,5.200],[78,2.600],[91,4.300]],3,9.500),

/* 16. Each lever flips two or more lamps. All five on: levers 2, 3, 4 and 5. */
switchLevel({n:5,m:5,s:[13,24,17,12,22],init:12}),

/* 17. Four drops again, four kegs. Wet tiles 9, 18, 24 and 30 (from the top left). */
fireLevel({w:[14,26,3,4,11,2,13,33,5,32],s:10,c:28,kg:[36,20,30,0],K:4}),

/* 18. Wind needs a cover and a flame needs air. The dome and the bucket smother it: use
       the open glass chimney, then light the wick from above in a calm. */
()=>{const G=104;E.x=50;E.y=80;E.h=24;E.w=11;const m=Match(84,66,1);m.hx=84;m.hy=64;const I=[['bucket',11],['dome',32],['tube',69]].map(([k,x])=>({k,x,y:G,hx:x,hy:G+6}));let h=null,t=0,lit=0,air=0,ok=0,re=0;const on=()=>I.find(i=>i.on),wind=()=>cl((t%2.800-1.500)/.1)*cl((2.700-t%2.800)/.1);
 return{I,m,get lit(){return lit},wind,get t(){return t},step(dt){t+=dt;m.step(dt);const w=wind(),c=on();if(m.lit&&w>.5&&m.y>28){m.lit=0;fizz()}if(!m.lit&&near(m,88,64,7)&&w<.5)m.lit=1;if(!m.lit&&!m.held){re+=dt;if(re>.4){m.lit=1;re=0}}if(m.lit&&!lit&&atWick(m,6)&&(!c||c.k=='tube')&&w<.5){lit=1;air=0;good(3)}if(lit){if(w>.5&&!c){lit=0;fizz()}if(c&&c.k!='tube'){air+=dt;if(air>1.600){lit=0;bad()}}ok=c&&c.k=='tube'?ok+dt:0;if(ok>1.200&&lit)win()}else ok=0;E.t=lit?(c&&c.k!='tube'?1-air*.35:1):0;I.forEach(i=>{if(i===h)return;if(i.on){i.x+=(50-i.x)*min(1,dt*16);i.y+=(G+.5-i.y)*min(1,dt*16)}else homeStep(i,dt)})},
  back(){ground(G,P.sh);const w=wind();for(let i=0;i<7;i++){const y=24+i*11,k=((t*1.700+i*.37)%1);if(w>0)dim(w*sin(k*PI)*.7,()=>{const x=lerp(VR+10,VL-20,k);g.strokeStyle=P.ink;g.lineWidth=.9;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+8,y-3,x+14,y+3,x+24,y);g.stroke()})}box(83,82,12,2.500,1,P.ink);line(89,83,89,G,1.600,P.ink)},
  draw(){const it=i=>{const{x,y}=i;if(i.k=='bucket'){poly([[x-9,y-38*(i.on?1:.72)],[x+9,y-38*(i.on?1:.72)],[x+11,y],[x-11,y]],'#8b8fa3');poly([[x+3,y-38*(i.on?1:.72)],[x+9,y-38*(i.on?1:.72)],[x+11,y],[x+4,y]],'rgba(20,10,40,.2)')}else{const H=i.on?42:28;dim(.28,()=>{g.fillStyle='#fff';g.beginPath();if(i.k=='dome'){g.moveTo(x-9,y);g.lineTo(x-9,y-H+9);g.arc(x,y-H+9,9,PI,0);g.lineTo(x+9,y)}else{g.moveTo(x-8,y);g.quadraticCurveTo(x-11,y-H*.35,x-5.500,y-H*.6);g.lineTo(x-5,y-H);g.lineTo(x+5,y-H);g.lineTo(x+5.500,y-H*.6);g.quadraticCurveTo(x+11,y-H*.35,x+8,y)}g.fill()});g.strokeStyle='#fff';g.lineWidth=1.300;g.beginPath();if(i.k=='dome'){g.moveTo(x-9,y);g.lineTo(x-9,y-H+9);g.arc(x,y-H+9,9,PI,0);g.lineTo(x+9,y);g.closePath();g.stroke();disc(x,y-H-2,1.900,'#fff')}else{g.moveTo(x-8,y);g.quadraticCurveTo(x-11,y-H*.35,x-5.500,y-H*.6);g.lineTo(x-5,y-H);g.moveTo(x+5,y-H);g.lineTo(x+5.500,y-H*.6);g.quadraticCurveTo(x+11,y-H*.35,x+8,y);g.stroke()}}};I.forEach(i=>i!==h&&it(i));m.draw();if(h)it(h)},
  down(p){if(m.hit(p))return m.down(p);h=I.find(i=>abs(p.x-i.x)<11&&p.y>i.y-(i.on?42:30)&&p.y<i.y+6)||null;if(h){h.on=0;h.dx=h.x-p.x;h.dy=h.y-p.y;tick()}},move(p,dt){if(m.held)m.move(p,dt);else if(h){h.x=p.x+h.dx;h.y=p.y+h.dy}},
  up(){m.up();if(h){if(abs(h.x-50)<13){I.forEach(i=>i.on=0);h.on=1;air=0;note(700,.1,.09,'triangle')}h=null}}}},

/* 19. Steady hands. */
mazeLevel({w:5,h:5,op:[[0,5],[5,6],[6,1],[1,2],[2,7],[7,8],[8,3],[3,4],[4,9],[9,14],[14,13],[13,18],[18,23],[23,24],[24,19],[23,22],[22,21],[21,16],[16,17],[17,12],[12,11],[11,10],[10,15],[15,20]],p:[0,5,6,1,2,7,8,3,4,9,14,13,18,23,24]}),

/* 20. Pitch dark. Tap to strike a match, drag to walk. Drops of wax lead to the candle:
       right, up, then back left and up. */
()=>{const W0={x:-40,y:-190},c={x:0,y:0},K=[[50,62],[120,54],[176,10],[170,-52],[112,-82],[36,-84],[-20,-120],[-40,-180]],D=[];for(let i=0;i<K.length-1;i++)for(let k=0;k<7;k++)D.push([lerp(K[i][0],K[i+1][0],k/7)+sin(i*9+k*5)*3,lerp(K[i][1],K[i+1][1],k/7)+cos(i*7+k*3)*3,.9+((i+k)%3)*.5]);seed=31;const Q=[...Array(90)].map(()=>({x:rnd()*520-220,y:rnd()*460-320,s:rnd(),k:rnd()}));let lt=0,h=null;E.r=.9;E.h=26;
 return{noBack:1,c,W0,get lt(){return lt},step(dt){lt=max(0,lt-dt/7);E.x=W0.x-c.x;E.y=W0.y-c.y;E.t=0;if(lt>0&&near(E,50,62,13))win()},
  bg:()=>mix('#07050d',P.bg,lt),back(){Q.forEach(q=>{const x=q.x-c.x,y=q.y-c.y;if(x<VL-20||x>VR+20||y<VT-20||y>VB+20)return;if(q.k<.25)stone(x,y,3+q.s*4,mix(P.bg,'#8b8296',.45));else{g.fillStyle=mix(P.bg,P.sh,.8);g.beginPath();g.ellipse(x,y,2+q.s*5,.8,0,0,TAU);g.fill()}});D.forEach(d=>{disc(d[0]-c.x,d[1]-c.y,d[2]*1.500,mix(P.iris,P.bg,.15));disc(d[0]-c.x-.4,d[1]-c.y-.5,d[2]*.5,'#fff')})},
  draw(){if(mode!='play')return;const r=lt>0?lerp(17,36,sm(lt))+sin(T*13)*.6:0,m0='rgba(6,4,12,';g.fillStyle=m0+'.985)';g.beginPath();g.rect(VL-2,VT-2,VR-VL+4,VB-VT+4);if(r)g.arc(50,58,r,0,TAU,true);g.fill();if(r)for(let i=1;i<4;i++){g.fillStyle=m0+'.32)';g.beginPath();g.arc(50,58,r,0,TAU);g.arc(50,58,r*(1-i*.14),0,TAU,true);g.fill()}line(50,62,57,76,1.900,lt?'#eec793':'#4a3a3a');if(lt)flame(50,61.500,.68*lerp(.4,1,lt));else disc(50,62,1.700,'#6b2f2a')},
  down(p){h={...p,m:0};},move(p){if(h){const dx=h.x-p.x,dy=h.y-p.y;h.m+=hypot(dx,dy);c.x=cl(c.x+dx*(lt>0?1:.5),-240,260);c.y=cl(c.y+dy*(lt>0?1:.5),-330,120);h.x=p.x;h.y=p.y}},up(){if(h&&h.m<3&&lt<=.6){lt=1;note(500,.5,.08,'sawtooth',0,1400)}h=null}}},

/* 21. Snip three fuses, then tap the burner. Cut (row, column of the dots): r4c1-r5c1, r3c4-r4c4, r4c2-r4c3. */
cutLevel({ed:[[21,22],[9,14],[10,15],[15,16],[0,1],[7,8],[3,8],[1,6],[17,18],[19,24],[0,5],[5,10],[12,17],[15,20],[6,7],[2,7],[13,18],[10,11],[20,21],[17,22],[13,14],[18,19],[23,24],[4,9],[2,3],[1,2],[16,17],[5,6]],s:20,c:19,b:[13,16,5,4],K:3,sol:[13,16,26]}),

/* 22. Nine trick candles in a square. Start in a corner and sweep row by row. */
cakeLevel([...Array(9)].map((_,i)=>[25+i%3*25+(i/3|0)*0,58+(i/3|0)*17]),[...Array(9)].map((_,i)=>D4.map(([x,y])=>[i%3+x,(i/3|0)+y]).filter(([a,b])=>a>=0&&b>=0&&a<3&&b<3).map(([a,b])=>b*3+a)),1.300),

/* 23. Match the flame's colour to the outline over the wick by dipping it in powders:
       yellow + blue, then red + yellow, then red + blue. The water rinses. */
()=>{const G=104,CO={0:'#ffb04a',1:'#ff4a4a',2:'#ffe14a',4:'#4a8dff',3:'#ff8a2a',6:'#4fd06a',5:'#b45cff',7:'#a08a7a'},WN=[6,3,5];E.x=50;E.y=62;E.h=26;const m=Match(50,22,1);m.hx=47;m.hy=24;let c=0,st=0,wait=0,fl=0;const B=[[14,1,'#ff4a4a'],[34,2,'#ffe14a'],[66,4,'#4a8dff'],[86,0,WATER]];
 return{m,B,get c(){return c},get st(){return st},step(dt){m.step(dt);wait=max(0,wait-dt);fl=max(0,fl-dt*2);B.forEach(b=>{const n=near(m,b[0],98,7.500);if(n&&!b[3]){const o=c;c=b[1]?c|b[1]:0;if(c!=o||!b[1]){b[1]?good(b[1]):fizz()}}b[3]=n});if(!wait&&atWick(m,6)){if(c==WN[st]){st++;wait=1;good(st*2);c=0;E.k=.5;if(st==3){E.acc0=1;win()}}else if(c){wait=.7;bad();c=0}else{wait=.5;fizz()}}E.t=st==3?1:0},
  back(){ground(G,P.sh);B.forEach(([x,k,c])=>{g.fillStyle=P.ink;g.beginPath();g.ellipse(x,97,10.500,4,0,0,TAU);g.fill();g.beginPath();g.moveTo(x-10.500,97);g.quadraticCurveTo(x-8,109,x,109);g.quadraticCurveTo(x+8,109,x+10.500,97);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(x,96.500,8.500,2.700,0,0,TAU);g.fill();if(k){g.beginPath();g.moveTo(x-7,96.500);g.quadraticCurveTo(x,88,x+7,96.500);g.fill()}})},
  draw(){if(mode=='play'){for(let i=0;i<3;i++){const x=50+(i-1)*9;disc(x,G+11,2.600,i<st?CO[WN[i]]:mix(P.bg,P.ink,.25))}const q=CO[WN[st]]||P.acc;g.save();g.translate(50.300,58.500);g.setLineDash([2,1.500]);g.lineDashOffset=-T*3;g.strokeStyle=q;g.lineWidth=1.500;g.beginPath();g.moveTo(0,-17);g.bezierCurveTo(2,-10,6.500,-7,4.800,-1.500);g.quadraticCurveTo(3,2.500,0,2.500);g.quadraticCurveTo(-3,2.500,-4.800,-1.500);g.bezierCurveTo(-6.500,-7,-2,-10,0,-17);g.stroke();g.setLineDash([]);g.lineDashOffset=0;g.restore()}const o=P.acc;P.acc=CO[c];m.draw();P.acc=o},...carry(m)}},

/* 24. Tap to cut the rope at the right moment: the lantern flies off along its swing. */
()=>{const G=104;E.x=84;E.y=86;E.h=18;const O={x:38,y:4},L=40;let t=0,b=null,rs=0,tr=0;const A=.95,w=2.300,th=()=>A*sin(w*t);
 return{th,O,L,G,get b(){return b},get t(){return t},cut(){const a=th(),v=A*w*cos(w*t);b={x:O.x+sin(a)*L,y:O.y+cos(a)*L,vx:cos(a)*v*L,vy:-sin(a)*v*L,r:0};note(900,.08,.1,'square',0,300)},step(dt){if(b){b.vy+=95*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vx*dt*.03;if(near(b,E.x,E.y-4,7)){b=null;win();return}if(b.y>G-3||b.x>VR+15||b.x<VL-15){b=null;rs=.7;fizz()}}else if(rs>0){rs-=dt}else t+=dt},
  back(){ground(G,P.sh);box(O.x-9,VT-2,18,O.y-VT+3,1.500,P.ink)},draw(){if(mode!='play')return;const lan=(x,y,r)=>{g.save();g.translate(x,y);g.rotate(r);dim(.18,()=>disc(0,1,14,P.acc));box(-4.500,-5,9,2,1,P.ink);box(-5,5,10,2.300,1,P.ink);line(-4,-4,-4,5,1,P.ink);line(4,-4,4,5,1,P.ink);flame(0,4.500,.5);ringAt(0,-6.500,1.500,.9,P.ink);g.restore()};if(b){line(O.x,O.y,O.x+sin(T*3)*3,O.y+L*.5,1,'#f0d9b8');lan(b.x,b.y,b.r)}else if(rs<=0){const a=th(),x=O.x+sin(a)*L,y=O.y+cos(a)*L;line(O.x,O.y,x,y-6,1.100,'#f0d9b8');lan(x,y,-a)}},
  down(){if(!b&&rs<=0)this.cut()}}},

/* 25. Two bounces at least. */
bounceLevel({bl:[[29,39,23,17],[56,77,20,18],[24,28,20,10],[60,67,24,10]],src:[51,104],tg:[85,19],ang:-1.4199}),

/* 26. A beam of sunlight, mirrors and a diamond it has to pass through on the way.
       Tap mirrors 1, 2, 3, 5, 6 (counted along the rows). */
beamLevel({sr:3,mir:[2,24,27,39,21,38,4,3],bl:[28,7,23],gem:[8],eye:12,bits:97,sol:166,hero:heroIn(.5,11,1)}),

/* 27. Wet tiles 11, 12, 33 and 41. */
fireLevel({w:[45,24,16,48,0,29,26,5],s:4,c:46,kg:[17,12,33,6],K:4}),

/* 28. The other way round: lay four bundles of twigs so the fire can cross, without giving
       it a way to the kegs. Squares 22, 29, 37 and 44. */
fireLevel({w:[46,48,31,26,21,10,19,7,41,37,22,29,2,15,43,38,28,27,42,16,6,33,36,1],s:44,c:14,kg:[18,13,20,3],K:4,add:1}),

/* 29. A tighter maze, with leaks. Wait for each drop to fall. */
mazeLevel({w:6,h:6,op:[[0,1],[1,7],[7,6],[6,12],[12,18],[18,24],[24,30],[30,31],[31,32],[32,26],[26,20],[20,14],[14,8],[8,2],[2,3],[3,9],[9,10],[10,4],[4,5],[5,11],[11,17],[17,23],[23,29],[29,35],[35,34],[34,33],[33,27],[27,21],[21,22],[22,28],[22,16],[16,15],[14,13],[13,19],[19,25]],p:[0,1,7,6,12,18,24,30,31,32,26,20,14,8,2,3,9,10,4,5,11,17,23,29,35],drips:[[18,0],[20,.8],[9,1.500],[17,.4]]}),

/* 30. Seven levers: 2, 3, 4, 5 and 6. */
switchLevel({n:7,m:7,s:[33,84,5,17,72,12,14],init:123}),

/* 31. The candle is frozen in. Melt the ice with matches, faster than it creeps back, then
       light the wick. */
()=>{const G=104;E.x=68;E.y=66;E.h=G-66;const m=Match(16,72,0),B=Box(m,6,87,30,17,6.500),I=[];for(let r=0;r<8;r++)for(let c=0;c<6;c++){const x=54+c*5.600+(r%2)*1.500,y=50+r*7;I.push({x,y,h:1})}const free=()=>I.every(i=>i.h<=.05||!near(i,E.x,E.y-3,11));
 return{m,B,I,free,step(dt){B.step(dt);I.forEach(i=>{if(m.lit&&near(i,m.x,m.y-4,11))i.h=max(0,i.h-dt*1.900);else if(i.h<1){const n=I.some(j=>j!==i&&j.h>.7&&near(j,i.x,i.y,8.500));i.h=min(1,i.h+dt*(n?.045:0))}});if(m.lit&&free()&&atWick(m,5.500))win();E.t=0},
  back(){ground(G,P.sh)},draw(){I.forEach(i=>i.h>.02&&dim(.78,()=>disc(i.x,i.y,5.200*sqrt(i.h),'#bfe8fa')));I.forEach(i=>i.h>.5&&dim(.5,()=>disc(i.x-1.300,i.y-1.500,1.100*i.h,'#fff')));B.draw()},...carry(m,B)}},

/* 32. Hold to feed the burner and rise, let go to sink; it drifts towards your finger.
       Steer round the rain to the candle on the ledge. */
()=>{const b={x:18,y:100,vy:0,vx:0};E.x=86;E.y=22;E.h=14;E.w=11;let t=0,dead=0;const C=[[34,64,18,.9,0],[62,44,14,1.100,2],[36,26,18,1,4]],cx=c=>c[0]+sin(t*c[3]+c[4])*c[2];
 return{b,C,cx,get t(){return t},step(dt){t+=dt;if(dead>0){dead-=dt;b.y=min(118,b.y+60*dt);if(dead<=0){b.x=18;b.y=100;b.vy=b.vx=0}return}const h=ptr.d;b.vy+=(h?-52:30)*dt;b.vy=cl(b.vy,-24,20);b.y+=b.vy*dt;if(b.y>100){b.y=100;b.vy=0}if(b.y<16){b.y=16;b.vy=0}b.vx=lerp(b.vx,h?cl((ptr.x-b.x)*2,-19,19):0,min(1,dt*(h?3:.6)));b.x=cl(b.x+b.vx*dt,8,92);if(C.some(c=>{const x=cx(c);return abs(b.x-x)<10&&b.y-8>c[1]-10&&b.y-14<c[1]+11})){dead=1.300;fizz()}else if(near(b,E.x-7,E.y-2,8.500))win()},
  back(){ground(110,P.sh);box(80,36,VR-80+2,4,1.500,P.ink);poly([[88,40],[VR+2,40],[VR+2,52]],P.ink)},
  draw(){C.forEach(c=>{const x=cx(c);for(let i=0;i<6;i++){const k=(t*1.600+i*.17)%1;line(x-8+i*3.200,c[1]+3+k*9,x-8+i*3.200,c[1]+6+k*9,1.100,WATER)}cloudAt(x,c[1],8.500,mix(P.bg,'#8fa0c0',.8))});const y=b.y;g.save();g.translate(b.x,y);const h=ptr.d&&!dead;g.fillStyle='#ff6b5e';g.beginPath();g.moveTo(-3,-6);g.bezierCurveTo(-13,-14,-10,-28,0,-28);g.bezierCurveTo(10,-28,13,-14,3,-6);g.fill();g.fillStyle=CREAM;g.beginPath();g.moveTo(-1.300,-6);g.bezierCurveTo(-5,-14,-4,-27,0,-28);g.bezierCurveTo(4,-27,5,-14,1.300,-6);g.fill();line(-3,-6,-2.500,2,.6,P.ink);line(3,-6,2.500,2,.6,P.ink);box(-3.500,2,7,5,1,'#b9793f');if(!dead)flame(0,1.500,h?.5:.26);g.restore()},down(){},move(){},up(){}}},

/* 33. Four snips, five bombs. Cut r2c2-r2c3, r1c3-r1c4, r1c1-r2c1, r3c2-r3c3. */
cutLevel({ed:[[23,24],[6,7],[2,3],[16,17],[8,13],[12,13],[7,12],[6,11],[13,14],[19,24],[12,17],[17,18],[17,22],[22,23],[1,2],[4,9],[8,9],[21,22],[3,4],[5,10],[0,1],[20,21],[0,5],[15,16],[11,12],[13,18],[1,6],[3,8],[9,14],[7,8],[11,16]],s:2,c:16,b:[19,5,23,24,13],K:4,sol:[1,2,22,24]}),

/* 34. Line the gaps up to let the sun in. Counting from the inside: the second drags the
       fourth, the fourth drags the first, the first drags the third twice as far. */
ringsLevel({Rd:[17.500,25.500,33.500,41.500],a:[3,7,2,8],M:[{0:1,2:-2},{1:1,3:1},{2:1},{3:1,0:-1}],w:5,r:.55,hero(){E.h=11;E.y=68;E.w=11}}),

/* 35. Tickle the dragon's nose with the feather. While its mouth is open, drop in the
       chilli. A feather alone only makes it sneeze smoke. */
()=>{const G=104;E.x=17;E.y=82;E.h=22;const I=[['feather',30],['chilli',52],['ice',74]].map(([k,x])=>({k,x,y:112,hx:x,hy:112}));let h=null,op=0,ti=0,hot=0,fire=0,sm0=0;const N0={x:56,y:70},MO={x:56,y:82};
 return{I,N0,MO,get op(){return op},step(dt){I.forEach(i=>i!==h&&homeStep(i,dt));const f=h&&h.k=='feather'&&near(h,N0.x,N0.y,11);ti=f?ti+dt:max(0,ti-dt*2);if(ti>.7&&op<=0&&!fire){op=2.600;good(2)}if(op>0){op-=dt;if(op<=0&&!hot){sm0=1;note(200,.4,.2,'sawtooth',0,80)}}if(hot>0&&!fire){hot-=dt;if(hot<=0){fire=.01;note(90,1,.25,'sawtooth',0,200)}}if(fire){fire+=dt;if(fire>.7)win()}sm0=max(0,sm0-dt);E.t=fire?cl(fire*1.500):0},
  back(){ground(G,P.sh)},
  draw(){const c='#4fae7c',d='#3a8f66',o=hot>0||fire?1:cl(op*3)*(op>0),br=sin(T*1.600)*.8;g.fillStyle=d;g.beginPath();g.moveTo(VR+4,G);g.lineTo(VR+4,48);g.quadraticCurveTo(100,40-br,88,52);g.lineTo(80,G);g.fill();[[90,48],[97,42],[82,57]].forEach(([x,y])=>poly([[x-4,y+3],[x+4,y],[x+1,y-8]],P.acc));g.fillStyle=c;g.beginPath();g.ellipse(92,88+br*.4,22,20,0,0,TAU);g.fill();
   g.fillStyle=mix(c,'#000000',.12);g.beginPath();g.ellipse(66,88+o*5,15,6,-.05-o*.12,0,TAU);g.fill();if(o>.1){g.fillStyle='#7a1f2e';g.beginPath();g.ellipse(64,83,11,4.500*o,0,0,TAU);g.fill()}g.fillStyle=c;g.beginPath();g.ellipse(68,76-o*3+br*.3,17,11,-.05+o*.14,0,TAU);g.fill();disc(56,70-o*4+br*.3,3.200,c);disc(55,69-o*4+br*.3,1.100,'#1f5a40');const ey=69-o*3+br*.3;if(fire||hot>0){disc(72,ey,2.800,CREAM);disc(71.200,ey,1.300,'#2b1220')}else{g.strokeStyle='#1f5a40';g.lineWidth=1.200;g.beginPath();g.arc(72,ey-1,2.800,.3,PI-.3);g.stroke()}poly([[76,64-o*3],[84,66-o*3],[86,54-o*3]],CREAM);
   if(hot>0)disc(64,80,3+sin(T*30),'#ff5a2e');if(fire||mode!='play'){const k=mode!='play'?1:cl(fire*2);for(let i=0;i<9;i++){const q=(T*2+i/9)%1;dim((1-q)*k,()=>disc(lerp(53,14,q*k),lerp(82,78,q)+sin(i*5+T*20)*4*q,2+q*7,i%2?'#ffb04a':'#ff6a2e'))}}if(sm0>0)for(let i=0;i<5;i++){const q=1-sm0+i*.05;dim(sm0*.6,()=>disc(52-q*22-i*2,76+sin(i*4)*4,3+q*5,'#dfe3ea'))}
   if(!fire&&op<=0&&hot<=0)for(let i=0;i<2;i++){const q=(T*.35+i/2)%1;zee(58-q*10,60-q*16,2+q*2,P.ink,sin(q*PI)*.7)}
   I.forEach(i=>{const{x,y}=i;if(i.k=='feather'){g.save();g.translate(x,y);g.rotate(.9);g.fillStyle='#fff';g.beginPath();g.moveTo(0,8);g.quadraticCurveTo(5,-2,0,-9);g.quadraticCurveTo(-5,-1,0,8);g.fill();line(0,11,0,-6,.7,P.sh);g.restore()}else if(i.k=='chilli'){if(hot>0||fire)return;g.fillStyle='#e4322e';g.beginPath();g.moveTo(x-4,y-5);g.quadraticCurveTo(x+6,y-6,x+6,y+6);g.quadraticCurveTo(x+1,y+1,x-4,y-5);g.fill();disc(x-3.600,y-4.500,2.300,'#e4322e');line(x-5,y-6,x-6.500,y-8.500,1.400,'#4f9c5a')}else{poly([[x-4,y],[x+4,y],[x,y+9]],'#d9a066');disc(x,y-2,4.600,'#ffc7dc');disc(x-1.500,y-3.500,1.200,'#fff')}})},
  down(p){if(hot>0||fire)return;h=grab(I,p,10);if(h)tick()},move(p){if(h){h.x=p.x;h.y=p.y}},up(){if(h&&near(h,MO.x+4,MO.y,13)&&op>0){if(h.k=='chilli'){hot=.8;op=0;good(6)}else if(h.k=='ice'){op=0;sm0=1;bad()}}h=null}}},

/* 36. Three bounces at least. */
bounceLevel({bl:[[60,54,24,15],[18,57,11,18],[52,65,13,10],[38,34,20,15],[74,79,20,8]],src:[67,104],tg:[87,45],ang:-1.1051}),

/* 37. Five drops, five kegs: 3, 15, 23, 29 and 33. */
fireLevel({w:[18,23,41,10,36,46,1,26,39],s:9,c:45,kg:[40,3,21,5,11],K:5}),

/* 38. Ten mirrors, three diamonds. Tap mirrors 1, 2, 3, 5, 6, 10. */
beamLevel({sr:2,mir:[24,14,15,0,34,30,3,8,10,26],bl:[39,27,19],gem:[20,32,13],eye:18,bits:446,sol:352,hero:heroIn(.5,11,1)}),

/* 39. One spark is not enough. Light the longest fuse first and time the others so that
       all three arrive together. */
()=>{const G=104,V=26;E.x=50;E.y=70;E.h=34;const mk=p=>{let l=0;return p.map((q,i)=>{if(i)l+=hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]);return[...q,l]})},wv=(x0,y0,x1,y1,n,a)=>[...Array(41)].map((_,i)=>{const k=i/40;return[lerp(x0,x1,k)+(abs(y1-y0)>abs(x1-x0)?sin(k*PI*n)*a:0),lerp(y0,y1,k)+(abs(y1-y0)>abs(x1-x0)?0:sin(k*PI*n)*a)]});
 const R=[[...wv(12,16,12,52,4,5),...wv(12,52,47,66,1,-4)],[...wv(88,90,88,30,7,7),...wv(88,30,58,40,2,6),...wv(58,40,51,65,1,4)],[...wv(20,92,42,78,2,5),...wv(42,78,46,66.500,1,0)]].map((p,i)=>({p:mk(p),d:-1,done:0,at:0}));R.forEach(r=>r.len=r.p.at(-1)[2]);const m=Match(50,10,1);m.hx=47;m.hy=8;let rs=0;
 return{R,m,V,step(dt){m.step(dt);if(rs>0){rs-=dt;if(rs<=0)R.forEach(r=>{r.d=-1;r.done=0});return}R.forEach(r=>{if(r.d<0){if(near(m,r.p[0][0],r.p[0][1]-1,5.500)){r.d=0;fizz()}}else if(!r.done){r.d+=V*dt;if(r.d>=r.len){r.done=1;r.at=T;good(R.filter(r=>r.done).length*2)}}});const f=R.filter(r=>r.done);E.t=f.length/3*.4;if(f.length&&T-min(...f.map(r=>r.at))>.55&&f.length<3){rs=.9;bad();return}if(f.length==3)win()},
  back(){ground(G,P.sh)},draw(){R.forEach(r=>{g.strokeStyle=mix(P.bg,'#1a0a10',.5);g.lineWidth=1.200;g.lineJoin='round';g.beginPath();r.p.forEach(q=>g.lineTo(q[0],q[1]));g.stroke();if(r.done)return;const a=max(0,r.p.findIndex(q=>q[2]>=max(0,r.d)));g.strokeStyle='#f0d9b8';g.lineWidth=2;g.lineCap='round';g.beginPath();for(let i=a;i<r.p.length;i++)g.lineTo(r.p[i][0],r.p[i][1]);g.stroke();if(r.d>=0)spark(r.p[a][0],r.p[a][1]);else disc(r.p[0][0],r.p[0][1],2.500,'#f0d9b8')});R.forEach(r=>r.done&&rs<=0&&spark(47,66,4));m.draw()},...carry(m)}},

/* 40. The last match is already lit, and every candle here burns for barely two seconds.
       Pass the flame from stub to stub, tapping a neighbour of a burning one, and take the
       route that never dead-ends: three left, up, left, up, left, up, three right, up, up. */
()=>{const C=6,X=i=>10+i%C*16,Y=i=>16+(i/C|0)*15.500,x0=[41,26,19,33,23,28,29,16,30,1,22,27,4,7,0,17],s=40,t0=3,I=[...Array(42)].map((_,i)=>({i,ok:!x0.includes(i),l:0,o:0,dead:0}));let go=0,rs=0,LF=1.900;I[s].l=1e9;I[s].o=1;E.x=X(t0);E.y=Y(t0)-5;E.r=.72;E.h=13;E.w=11;
 return{I,X,Y,step(dt){I.forEach(i=>{if(i.l>0&&i.l<1e8){i.l-=dt;if(i.l<=0){i.l=0;i.dead=1}}i.o+=((i.l>0?1:0)-i.o)*min(1,dt*12)});if(rs>0){rs-=dt;if(rs<=0){I.forEach(i=>{i.dead=0;i.l=0});I[s].l=1e9;go=0}return}if(go&&!I.some(i=>i.l>0)){rs=.8;bad()}},
  back(){box(1,3,98,114,7,mix(P.bg,'#000000',.2))},
  draw(){I.forEach(i=>{if(!i.ok||i.i==t0)return;const x=X(i.i),y=Y(i.i),c=['#ff9dbb','#9ee6c8','#ffe08a','#8fd3ff'][(i.i*3)%4],hh=i.dead?2:lerp(2.500,8,i.l>1e8?1:i.l>0?i.l/LF:1);candle({x,y:y+5-hh,h:hh,w:6.500,o:mode=='win'?1:i.o,face:0,glow:.42,smoke:0,wax:i.dead&&mode!='win'?mix(c,'#1a1024',.65):c})})},
  down(p){if(rs>0)return;const i=I.map(i=>[hypot(p.x-X(i.i),p.y-Y(i.i)),i]).filter(a=>a[0]<8.500&&a[1].ok).sort((a,b)=>a[0]-b[0])[0]?.[1];if(!i||i.l>0||i.dead)return;const nb=D4.map(([x,y])=>[i.i%C+x,(i.i/C|0)+y]).filter(([a,b])=>a>=0&&b>=0&&a<C&&b<7).map(([a,b])=>I[b*C+a]);if(!nb.some(q=>q.ok&&q.l>0))return note(150,.08,.1);if(!go){go=1;I[s].l=LF}i.l=LF;good(((40-i.i)/6|0)+1);if(i.i==t0)win()}}}

];
const backdropStars=()=>stars(.6);

register({id:'candle',key:'last-match',hash:'match',title:'Last match',pal:CANDLE_PAL,levels:CANDLE_LEVELS,start:{r:1,h:26,w:12},
 menu:{bg:'#2c1833',sh:'#553361',ink:'#ffe3d0',acc:'#ff9a3c',iris:'#ff7f7a'},
 hero:candle,core:e=>e.h?{x:e.x,y:e.y-9*e.r,r:1}:{x:e.x,y:e.y,r:1},
 // slow bands of light around the candle
 backdrop(){for(let i=3;i;i--)disc(E.x,E.y-6,26*i+(RM?0:sin(T*.8+i)*1.200),mix(P.bg,P.sh,.42-i*.1))},
 icon(x,y,done){candle({x,y:y-1.500,r:.6,h:15,w:11,o:1,wax:'#ff7f7a',fl:'#ff9a3c',glow:0})},
 mini(i,x,y,r,o,lit){const p=CANDLE_PAL[i];candle({x,y:y-2,r:.52,h:15,w:11,o,wax:p[4],fl:p[3],glow:.45,lx:(ptr.x-x)/60,ly:(ptr.y-y)/60})}});
