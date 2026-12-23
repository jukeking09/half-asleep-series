/* HALF ASLEEP: wake the eye. 1-20 climb from midnight to morning, 21-30 are dreams,
   31-40 the second night.
   Palettes: background, shade, objects, accent, iris. */
const EYE_PAL=[
 ['#221a3d','#4b3d82','#d3c8f6','#ff7a66','#ff7a66'],['#2a2258','#4d429a','#ddd4fa','#ff8f6b','#4d8dff'],
 ['#2b2d6e','#474a9e','#d8daff','#ff5a5f','#ff5a5f'],['#22356f','#152450','#e3e9ff','#ff9a5c','#ff7b4d'],
 ['#1d4a7a','#2f6ca6','#e6f1ff','#ffc861','#f2766b'],['#135e7d','#2682a6','#dcf4ff','#ff8a7a','#ff8a7a'],
 ['#0f666e','#1f8b93','#dcfbf4','#ff9d80','#f2745c'],['#0c4c54','#1a727b','#cdf5ec','#ffa585','#ff8a66'],
 ['#1a7a72','#2b9c90','#e9fff7','#ffc35c','#e8693f'],['#4a2a63','#6d4590','#f3e0ff','#ffb35c','#e4577e'],
 ['#4f1a3c','#7d3260','#ffdcd6','#ffe07a','#ff8a5c'],['#8f2f63','#b34a80','#ffe3ec','#ffc857','#f08a24'],
 ['#b02c50','#d14c6b','#ffe9e0','#ffeba6','#f08a24'],['#dd5140','#bd3c2e','#3a0f1c','#ffe3a3','#8c1f3f'],
 ['#ee7350','#d35836','#3b1220','#fff0cf','#1f8f88'],['#f58f4e','#dd7036','#3d1526','#a4243b','#a4243b'],
 ['#f7ab3d','#e18f25','#43210f','#fff3c9','#d7263d'],['#fbc944','#e9ae24','#47240c','#e4572e','#e4572e'],
 ['#8fd0e8','#69b4d1','#17384a','#e4572e','#e4572e'],['#bfe6f0','#93cbdc','#23304f','#ff6f59','#ff6f59'],
 ['#5a2480','#8245b0','#ffe0f6','#7ef0d0','#ff6fa8'],['#ff9ec7','#ea78ab','#4a1242','#fff3b0','#3d5af1'],
 ['#1f6f8b','#3494b3','#0c2c3d','#ffe57a','#ff5f8f'],['#9be8d0','#6fcab0','#123b46','#ff6b8b','#e0457b'],
 ['#c3a5ff','#a07de8','#2d1457','#fff0a8','#ff3f6c'],['#1c1145','#3b2a7d','#ffe9ff','#8ff5ff','#ff7ac6'],
 ['#ffd1a8','#ee9f68','#4a1f3d','#e8385d','#2a7de1'],['#0e5a5a','#1f8583','#ffe9d6','#ff7d9c','#ff7d9c'],
 ['#221a3d','#4b3d82','#d3c8f6','#ff7a66','#ff7a66'],['#1a0d1c','#8c3b4a','#ffd9c7','#ffd36b','#3d9be9'],
 hue(200,62,52,'#ffe27a','#ff6b6b'),hue(172,42,44,'#ffd27a','#ff7a5c'),hue(334,52,40,'#fff0b0','#f0a020'),hue(28,80,60,'#fff6d0','#c2255c'),
 hue(262,46,56,'#ffe08a','#ff5f7a'),hue(352,60,64,'#ffe9b8','#2f7fd0'),hue(214,54,38,'#ffd36b','#ff8a5c'),hue(288,40,38,'#8ff0d0','#ff8a5c'),
 hue(48,84,68,'#e0435a','#2a8fd0'),hue(236,42,28,'#ffb35c','#ff7a66')];

/* ---------- puzzle types used more than once ---------- */
const strokeLevel=(V,Q)=>()=>{E.y=23;E.r=16;let path=[],used=[],lp=null,gone=0,old=[];
 const hop=q=>{if(!path.length)return;const c=path.at(-1);V.forEach((v,i)=>{if(i!==path.at(-1)&&near(q,v[0],v[1],6)){const e=Q.findIndex(([a,b],k)=>!used.includes(k)&&((a==path.at(-1)&&b==i)||(b==path.at(-1)&&a==i)));if(e>=0){used.push(e);path.push(i);good(used.length-2)}}})};
 return{step(dt){gone=max(0,gone-dt*2.500);E.t=used.length/Q.length;if(used.length==Q.length)win()},
  draw(){Q.forEach(([a,b],k)=>line(...V[a],...V[b],used.includes(k)?2:.9,used.includes(k)?P.acc:mix(P.bg,P.ink,.42)));if(gone)dim(gone,()=>old.forEach(k=>line(...V[Q[k][0]],...V[Q[k][1]],2,P.acc)));
   if(path.length&&ptr.d&&mode=='play'){const v=V[path.at(-1)];dim(.55,()=>line(...v,ptr.x,ptr.y,1.500,P.acc))}
   V.forEach((v,i)=>{const on=path.includes(i);shape('star',v[0],v[1],on?4.200:3.500+sin(T*2+i*2)*.2,on?P.acc:P.ink,i)})},
  down(p){const i=V.findIndex(v=>near(p,v[0],v[1],8));if(i>=0){path=[i];used=[];lp={x:p.x,y:p.y};tick()}},
  move(p){if(!path.length)return;const d=hypot(p.x-lp.x,p.y-lp.y),k=Math.ceil(d/2)||1;for(let i=1;i<=k;i++)hop({x:lerp(lp.x,p.x,i/k),y:lerp(lp.y,p.y,i/k)});lp={x:p.x,y:p.y}},
  up(){if(used.length&&used.length<Q.length){gone=1;old=used;bad()}path=[];if(used.length<Q.length)used=[]}}};
const beamLevel=cfg=>()=>{const C=6,R=7,sz=15,px=c=>12.500+c*sz,py=r=>15.500+r*sz,{sr,mir,bl,gem}=cfg,ey=[cfg.eye%C,cfg.eye/C|0];let bits=cfg.bits,got=0;const an=mir.map((_,i)=>(bits>>i)&1);
 E.x=px(ey[0]);E.y=py(ey[1]);E.r=7;cfg.hero&&cfg.hero(px(ey[0]),py(ey[1]));let lit=0,pts=[];
 const trace=()=>{let c=-1,r=sr,dx=1,dy=0;got=0;pts=[[VL-2,py(sr)]];for(let i=0;i<200;i++){c+=dx;r+=dy;const k=r*C+c;if(c<0||r<0||c>=C||r>=R){pts.push([dx?(dx>0?VR+2:VL-2):px(c),dy?(dy>0?VB+2:VT-2):py(r)]);return false}
   if(c==ey[0]&&r==ey[1]){pts.push([px(c)-dx*6.500,py(r)-dy*6.500]);return got==(1<<gem.length)-1}if(gem.includes(k))got|=1<<gem.indexOf(k);if(bl.includes(k)){pts.push([px(c)-dx*4.500,py(r)-dy*4.500]);return false}
   const m=mir.indexOf(k);if(m>=0){pts.push([px(c),py(r)]);if((bits>>m)&1)[dx,dy]=[dy,dx];else[dx,dy]=[-dy,-dx]}}return false};let hit=trace();
 return{step(dt){an.forEach((a,i)=>an[i]+=(((bits>>i)&1)-a)*min(1,dt*16));lit=hit?lit+dt:0;E.t=hit?cl(lit*3):0;if(lit>.5)win()},
  back(){for(let r=0;r<R;r++)for(let c=0;c<C;c++)disc(px(c),py(r),.6,mix(P.bg,P.ink,.25));bl.forEach(k=>box(px(k%C)-5,py(k/C|0)-5,10,10,2.500,P.ink));gem.forEach((k,i)=>{const x=px(k%C),y=py(k/C|0),on=got>>i&1;if(on)disc(x,y,6.500,mix(P.bg,P.acc,.45));poly([[x,y-5],[x+4,y],[x,y+5],[x-4,y]],on?'#ffffff':mix(P.bg,P.ink,.45))})},
  draw(){trace();g.lineJoin='round';g.lineCap='round';[[4.200,.25],[1.700,1]].forEach(([w,a])=>dim(a,()=>{g.strokeStyle=P.acc;g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}));
   mir.forEach((k,i)=>{const x=px(k%C),y=py(k/C|0),a=-PI/4+an[i]*PI/2;line(x-cos(a)*5.600,y-sin(a)*5.600,x+cos(a)*5.600,y+sin(a)*5.600,3,P.sh);line(x-cos(a)*5.600,y-sin(a)*5.600,x+cos(a)*5.600,y+sin(a)*5.600,1.700,P.ink)})},
  down(p){const m=mir.findIndex(k=>abs(p.x-px(k%C))<7.500&&abs(p.y-py(k/C|0))<7.500);if(m>=0){bits^=1<<m;tick();hit=trace();if(hit)good(6)}}}};
const ringsLevel=cfg=>()=>{const C={x:50,y:66},Rd=cfg.Rd,st=PI/6,Z=Rd.length;E.x=50;E.y=66;E.r=cfg.r;cfg.hero&&cfg.hero();const a=cfg.a.map(v=>v*st),M=cfg.M;let h=-1,pa=0,lt=0,ok=0;const up=v=>abs(norm(v))<.13;
 return{a,M,C,Rd,step(dt){if(h<0)a.forEach((v,i)=>{const s=Math.round(v/st)*st;a[i]+=(s-v)*min(1,dt*18)});const c=a.filter(up).length;E.t=c/Z*.75;ok=c==Z&&h<0?ok+dt:0;if(ok>.35){E.t=1;win()}},
  back(){let i=Z-1;while(i>=0&&up(a[i]))i--;const y=i<0?C.y-cfg.r+1:C.y-Rd[i]-cfg.w/2;dim(.3,()=>{g.fillStyle=P.acc;g.fillRect(C.x-4,VT-1,8,y-VT+1)});g.fillStyle=P.acc;g.fillRect(C.x-2,VT-1,4,y-VT+1)},
  draw(){a.forEach((v,i)=>{const w=(cfg.w+.6)/Rd[i];g.lineCap='round';g.strokeStyle=h==i?mix(P.ink,P.iris,.35):mix(P.ink,P.bg,i%2*.12);g.lineWidth=cfg.w;g.beginPath();g.arc(C.x,C.y,Rd[i],v-PI/2+w+.02,v-PI/2-w-.02+TAU);g.stroke()})},
  down(p){const d=hypot(p.x-C.x,p.y-C.y);h=Rd.findIndex(r=>abs(d-r)<=(Rd[1]-Rd[0])/2+.1);pa=atan2(p.y-C.y,p.x-C.x);lt=0},
  move(p){if(h<0)return;const q=atan2(p.y-C.y,p.x-C.x),d=norm(q-pa);pa=q;for(const j in M[h])a[j]+=d*M[h][j];const k=Math.round(a[h]/st);if(k!=lt){lt=k;tick()}},
  up(){h=-1}}};
const halvesLevel=cfg=>()=>{const C=7,z=13,X=c=>11+c*z,Y=r=>22+r*z,wl=cfg.w,D=[[1,0],[0,1],[-1,0],[0,-1]];const A={c:cfg.L%7,r:cfg.L/7|0},B={c:cfg.Q%7,r:cfg.Q/7|0};let o=null,ok=0,sh=0;[A,B].forEach(a=>{a.x=X(a.c);a.y=Y(a.r)});E.r=6.200;E.lid='#ff7fb4';E.iris='#5a2480';E.lash='#3a1258';
 const free=(c,r)=>c>=0&&r>=0&&c<C&&r<C&&!wl.includes(r*C+c);
 const go=d=>{if(ok)return;const[x,y]=D[d];let a={c:A.c+x,r:A.r+y},b={c:B.c-x,r:B.r+y};if(!free(a.c,a.r))a={c:A.c,r:A.r};if(!free(b.c,b.r))b={c:B.c,r:B.r};const same=(p,q)=>p.c==q.c&&p.r==q.r;if(same(a,b)||(same(a,B)&&same(b,A))||(same(a,B)&&same(b,B))||(same(b,A)&&same(a,A)))return sh=1;
  if(same(a,A)&&same(b,B)){sh=1;return note(140,.08,.1)}Object.assign(A,a);Object.assign(B,b);did(d);tick();if(A.r==B.r&&B.c==A.c+1)ok=.001};
 const half=(p,s)=>{g.save();g.beginPath();g.rect(s<0?p.x-9:p.x,p.y-12,9,24);g.clip();eye({x:p.x,y:p.y,r:E.r,o:0,shadow:0,lid:E.lid,lash:E.lash});g.restore();line(p.x,p.y-E.r+.4,p.x,p.y+E.r-.4,.7,'#fff')};
 return{own:1,noZ:1,A,B,step(dt){sh*=exp(-dt*9);[A,B].forEach(a=>{a.x+=(X(a.c)+(ok&&a===A?z/2:ok?-z/2:0)-a.x)*min(1,dt*18);a.y+=(Y(a.r)-a.y)*min(1,dt*18)});if(ok){ok+=dt;if(ok>.35){E.x=A.x;E.y=A.y;win()}}},
  back(){box(X(0)-8.500,Y(0)-8.500,95,95,6,mix(P.bg,P.sh,.55));for(let r=0;r<C;r++)for(let c=0;c<C;c++)disc(X(c),Y(r),.6,mix(P.bg,P.ink,.3));wl.forEach(k=>box(X(k%C)-6,Y(k/C|0)-6,12,12,3.500,P.ink))},
  draw(){if(mode!='play')return;const j=sin(T*60)*sh*.6;g.save();g.translate(j,0);half(A,-1);half(B,1);g.restore()},
  down(p){o={...p}},move(p){if(!o)return;const x=p.x-o.x,y=p.y-o.y;if(max(abs(x),abs(y))>7.500){go(abs(x)>abs(y)?(x>0?0:2):(y>0?1:3));o={...p}}},up(){o=null},key:go}};
const roomLevel=cfg=>()=>{const C={x:50,y:60},z=10,G=[[0,1],[1,0],[0,-1],[-1,0]],wl=cfg.w,goal=cfg.t;let cell=cfg.s,gr=0,rot=0,to=0,h=false,pa=0,dl=0,b={x:cfg.s%7,y:cfg.s/7|0},vel=0,ph='rest',ok=0;
 const free=(x,y)=>x>=0&&y>=0&&x<7&&y<7&&!wl.includes(y*7+x),land=()=>{let x=cell%7,y=cell/7|0;while(free(x+G[gr][0],y+G[gr][1])){x+=G[gr][0];y+=G[gr][1]}return y*7+x};
 E.r=4.700;E.lid='#ff9db8';E.iris='#1f6f8b';return{own:1,noZ:1,get cell(){return cell},get rest(){return ph=='rest'},step(dt){
   if(!h&&ph=='turn'){rot+=(to-rot)*min(1,dt*14);if(abs(to-rot)<.012){rot=to;ph='fall';vel=0;cell=land()}}
   if(ph=='fall'){vel+=70*dt;const x=cell%7,y=cell/7|0,d=abs(x-b.x)+abs(y-b.y),s=min(d,vel*dt);b.x+=Math.sign(x-b.x)*(abs(x-b.x)>1e-6?s:0);b.y+=Math.sign(y-b.y)*(abs(y-b.y)>1e-6?s:0);if(d<=vel*dt+1e-6){b.x=x;b.y=y;ph='rest';if(vel>1)note(130,.1,.14);if(cell==goal)ok=.001}}
   const c=cos(rot),s=sin(rot),X=(b.x-3)*z,Y=(b.y-3)*z;E.x=C.x+X*c-Y*s;E.y=C.y+X*s+Y*c;if(ok&&(ok+=dt)>.4)win()},
  draw(){g.save();g.translate(C.x,C.y);g.rotate(rot);box(-38.500,-38.500,77,77,6,P.ink);box(-35,-35,70,70,3,mix(P.bg,P.sh,.55));const q=k=>[(k%7-3)*z,((k/7|0)-3)*z];wl.forEach(k=>box(q(k)[0]-5,q(k)[1]-5,10,10,.8,P.ink));
   const[a,d]=q(goal);disc(a,d,4.800,mix(P.bg,P.acc,.45));g.setLineDash([2,1.600]);g.lineDashOffset=-T*3;ringAt(a,d,4.600,.9,P.acc);g.setLineDash([]);g.lineDashOffset=0;g.restore();if(mode=='play')eye({x:E.x,y:E.y,r:E.r,o:ok?cl(ok*2):0,shadow:0,lid:E.lid,iris:E.iris})},
  down(p){if(ph!='rest'||ok)return;h=true;dl=0;pa=atan2(p.y-C.y,p.x-C.x);to=rot},move(p){if(!h)return;const a=atan2(p.y-C.y,p.x-C.x),d=norm(a-pa);pa=a;dl+=d;rot=to+dl},
  up(){if(!h)return;h=false;const k=Math.round(dl/(PI/2));to+=k*PI/2;if(k%4)did('r'+((k%4+4)%4));gr=(((gr+k)%4)+4)%4;ph='turn'}}};
const lashLevel=(C,Rn,k)=>()=>{const cn=[...k].map(Number),nb=cn.map((_,i)=>{const a=[];for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const c=i%C+x,r=(i/C|0)+y;if((x||y)&&c>=0&&r>=0&&c<C&&r<Rn)a.push(r*C+c)}return a}),I=cn.map((c,i)=>({c,x:15.500+i%4*23,y:(Rn>4?18:26)+(i/C|0)*(Rn>4?21.500:24.500),on:0,o:0,k:0,g:0}));let ok=0,lastI=0;E.r=8.500;
 return{own:1,noZ:1,cn,nb,I,step(dt){let all=true;I.forEach((e,i)=>{e.o+=(e.on-e.o)*min(1,dt*12);e.k*=exp(-dt*8);const s=nb[i].reduce((a,j)=>a+I[j].on,0)==e.c;all=all&&s;e.g+=(s-e.g)*min(1,dt*10)});ok=all?ok+dt:0;if(ok>.5){const e=I[lastI];E.x=e.x;E.y=e.y;E.o=e.o;win()}},
  draw(){I.forEach((e,i)=>{if(mode!='play'&&i==lastI)return;if(e.g>.05)dim(e.g*.9,()=>disc(e.x,e.y,11.300,mix(P.bg,'#ffffff',.55)));eye({x:e.x,y:e.y,r:8.500*(1-.1*e.k),o:e.o*.92,lx:0,ly:.1,nl:e.c,lash:mix(P.ink,P.acc,e.g),edge:P.ink,shadow:0})})},
  down(p){const i=I.findIndex(e=>abs(p.x-e.x)<11.500&&abs(p.y-e.y)<12);if(i<0)return;const e=I[i];e.on=1-e.on;e.k=1;lastI=i;e.on?good(3):note(220,.2,.1)}}};

/* open eyes toggle what they look at, then turn a quarter clockwise */
const turnLevel=(op,ds)=>()=>{const I=ds.map((d,i)=>{const s=op>>i&1;return{i,x:30+i%2*40,y:24+(i/2|0)*35,d,on:s,o:s,k:0,a:d}});let ray=null,ok=0;E.r=15;const hits=e=>{const h=[];let c=e.i%2+D4[e.d][0],r=(e.i/2|0)+D4[e.d][1];while(c>=0&&r>=0&&c<2&&r<3){h.push(I[r*2+c]);c+=D4[e.d][0];r+=D4[e.d][1]}return h};let li=0;
 return{own:1,noZ:1,I,step(dt){I.forEach(e=>{e.o+=(e.on-e.o)*min(1,dt*11);e.k*=exp(-dt*8);e.a+=(e.t0??e.d)-e.a>0?min((e.t0??e.d)-e.a,dt*6):0});if(ray&&(ray.t-=dt*2.200)<0)ray=null;ok=I.every(e=>e.on)?ok+dt:0;if(ok>.5){const e=I[li];E.x=e.x;E.y=e.y;E.o=1;E.lx=cos(e.a*PI/2)*.9;E.ly=sin(e.a*PI/2)*.9;win()}},
  draw(){I.forEach(e=>{if(e.i==li&&mode!='play')return;eye({x:e.x+(e.on?0:sin(T*50)*e.k*.8),y:e.y,r:15*(1-.08*e.k),o:e.o*.94,lx:cos(e.a*PI/2)*.95,ly:sin(e.a*PI/2)*.95,bump:1})});if(ray)dim(ray.t,()=>{line(ray.x,ray.y,ray.X,ray.Y,2.400,P.acc);disc(ray.X,ray.Y,3.200,P.acc)})},
  down(p){const e=I.find(e=>near(p,e.x,e.y,17));if(!e)return;e.k=1;if(!e.on)return bad();const h=hits(e),q=h.at(-1);h.forEach(q=>q.on=1-q.on);ray={x:e.x,y:e.y,X:q?q.x:e.x+D4[e.d][0]*22,Y:q?q.y:e.y+D4[e.d][1]*22,t:1};e.d=(e.d+1)%4;e.t0=(e.t0??ds[e.i])+1;li=e.i;good(I.filter(q=>q.on).length-1)}}};

const EYE_LEVELS=[

/* 1. Poke it. Keep tapping faster than it dozes off. */
()=>{E.y=60;E.r=27;return{step(dt){E.t=cl(E.t-dt*.24)},
 down(p){if(near(p,E.x,E.y,E.r*1.2)){E.t+=.19;E.k=1;good(E.t*7|0);if(E.t>=1)win()}}}},

/* 2. Pull the cord. The lamp is faulty: it takes three pulls. */
()=>{E.y=86;E.r=20;let c=0,on=0;const cd=cord(61,30,20,()=>{if(c<3){c++;on=c>2?99:1.1;good(c*2)}});
 return{step(dt){cd.step(dt);on-=dt;if(on>-dt&&on<=0)bad();E.t=on>0?c/3:c*.1;if(c>2&&E.o>.93)win()},
  back(){const lit=on>0&&!(on<.35&&sin(T*60)>0);if(lit)poly([[37,33],[63,33],[63+(VB-33)*.55,VB+2],[37-(VB-33)*.55,VB+2]],mix(P.bg,'#fff1b0',.38))},
  draw(){cd.draw();lamp(50,20,1,on>0&&!(on<.35&&sin(T*60)>0))},down(p){if(cd.hit(p))cd.down(p)},move:cd.move,up:cd.up}},

/* 3. Do nothing. Every touch, the button included, sends it back to sleep. */
()=>{E.y=42;E.r=23;let q=0,b=0;return{step(dt){q+=dt;b=max(0,b-dt*5);E.t=sm((q-1.2)/7.5);if(q>8.6)win()},
 draw(){box(30,98,40,13,6,P.ink);g.fillStyle=mix(P.acc,'#000000',.28);g.beginPath();g.ellipse(50,98,15,6,0,0,TAU);g.fill();const h=lerp(8,2.5,b);g.fillStyle=P.acc;g.beginPath();g.ellipse(50,98-h,15,6,0,0,TAU);g.rect(35,98-h,30,h-1);g.fill();dim(.35,()=>{g.fillStyle='#fff';g.beginPath();g.ellipse(46,96-h,6,1.8,-.1,0,TAU);g.fill()})},
 down(p){q=0;E.k=1;bad();if(near(p,50,96,18))b=1}}},

/* 4. Swing the moon below the horizon; the sun is on the other end. */
()=>{const C={x:50,y:88},A=-2.25;E.x=50;E.y=88;E.r=17;E.lid='#4465b8';let a=A,h=false,pa=0;const day=()=>cl(sin(a));
 return{noBack:1,step(dt){if(!h){const d=norm(A-a);a+=cl(d,-dt*.9,dt*.9)}E.t=sm(day());if(day()>.975)win()},
  bg:()=>mix(P.bg,'#f0956f',day()*.9),
  back(){const b=mix(P.bg,'#f0956f',day()*.9);dim(1-day()*1.4,()=>stars(1));sun(C.x-44*cos(a),C.y-44*sin(a),8,'#ffd36b');moon(C.x+44*cos(a),C.y+44*sin(a),8.5,CREAM,b);ground(C.y,mix(P.sh,'#5a2b4d',day()))},
  down(p){const d=hypot(p.x-C.x,p.y-C.y);if(d>24&&d<66){h=true;pa=atan2(p.y-C.y,p.x-C.x)}},
  move(p){if(h){const q=atan2(p.y-C.y,p.x-C.x);a=norm(a+norm(q-pa));pa=q}},up(){h=false}}},

/* 5. Counting sheep keeps it asleep. Pull the fence up so they can't jump. */
()=>{E.y=36;E.r=20;const G=100;let h=9,off=null;const f=flock(G,50,()=>h,()=>{E.k=.6;tick()});
 return{step(dt){f.step(dt);E.t=f.stopped/3;if(f.stopped>=3)win()},back(){ground(G,P.sh)},draw(){fence(50,G,h);f.draw()},
  down(p){if(abs(p.x-50)<14&&p.y>G-h-12&&p.y<G+5)off=p.y+h},move(p){if(off!==null)h=cl(off-p.y,9,38)},up(){off=null}}},

/* 6. The eye can be moved. Drag it under the falling drops. */
()=>{E.y=88;E.r=14;const D=[],Sp=[];let nx=.3,first=true,off=null,tx=50;
 return{D,step(dt){nx-=dt;if(nx<0){nx=1.35;let q=50;if(!first)do q=14+random()*72;while(abs(q-E.x)<24);first=false;D.push({x:q,y:24,g:0,v:0})}
   E.x+=(tx-E.x)*min(1,dt*18);
   for(const d of D){if(d.g<1)d.g+=dt/.85;else{d.v+=95*dt;d.y+=d.v*dt}
    if(!d.x0&&d.y>E.y-E.r*.7&&abs(d.x-E.x)<E.r*1.02&&d.y<E.y+4){d.x0=1;E.t+=.2;E.k=1;Sp.push([d.x,E.y-E.r*.75,0]);good(E.t*6|0);d.y=999}
    else if(d.y>104&&d.y<900){Sp.push([d.x,104,0]);E.t=max(0,E.t-.12);note(420,.12,.05,'sine',0,240);d.y=999}}
   for(let i=D.length;i--;)if(D[i].y>900)D.splice(i,1);Sp.forEach(s=>s[2]+=dt*2.2);if(E.t>.97)win()},
  back(){ground(104,P.sh);for(let i=0,q=VL-4;q<VR+12;i++,q+=13)disc(q,VT+(i%2?2:0),VT>-14?24+VT*.2:-VT+13+(i%3)*2.5,P.sh);g.fillStyle=P.sh;g.fillRect(VL,VT,VR-VL,12-VT)},
  draw(){D.forEach(d=>{const r=2.9*sm(d.g);g.fillStyle=P.ink;g.beginPath();g.moveTo(d.x,d.y-r*2.1);g.quadraticCurveTo(d.x+r*1.2,d.y-r*.3,d.x+r,d.y+r*.2);g.arc(d.x,d.y,r,.2,PI-.2);g.quadraticCurveTo(d.x-r*1.2,d.y-r*.3,d.x,d.y-r*2.1);g.fill()});
   Sp.forEach(s=>s[2]<1&&dim(1-s[2],()=>[-1,-.45,.45,1].forEach(k=>disc(s[0]+k*10*s[2],s[1]-sin(s[2]*PI)*(9-abs(k)*4),1.1,P.ink))))},
  down(p){if(near(p,E.x,E.y,E.r+7))off=p.x-E.x},move(p){if(off!==null)tx=cl(p.x-off,14,86)},up(){off=null}}},

/* 7. Set the clock so the round hand sits on the round mark and the pointed
      hand on the pointed mark (7:15). The hands are geared like a real clock. */
()=>{const C={x:50,y:64},R=39,G=7.25;E.x=50;E.y=64;E.r=12;let t=3.7,h=0,pa=0,ok=0,lt=0;const pt=(a,r)=>[C.x+sin(a)*r,C.y-cos(a)*r];
 const diff=()=>{let d=((t-G)%12+12)%12;return d>6?d-12:d};
 const hand=(a,r,w,c,k,hollow)=>{const[x,y]=pt(a,r);if(!hollow)line(C.x,C.y,...pt(a,r-3),w,c);g.save();g.translate(x,y);g.rotate(a);g.beginPath();if(k)g.arc(0,0,3.6,0,TAU);else{g.moveTo(0,-5);g.lineTo(4,3);g.lineTo(-4,3);g.closePath()}g.lineJoin='round';if(hollow){g.strokeStyle=c;g.lineWidth=1.3;g.stroke()}else{g.fillStyle=c;g.fill()}g.restore()};
 return{step(dt){const d=abs(diff());E.t=cl(1-d/3)*.6;ok=d<.045?ok+dt:0;if(ok>.35)win()},
  back(){const j=mode=='win'?sin(T*70)*1.2:0;[-1,1].forEach(s=>{g.save();g.translate(C.x+s*25+j,C.y-37);g.rotate(s*.6);g.fillStyle=P.acc;g.beginPath();g.arc(0,0,11,PI,0);g.fill();g.restore();line(C.x+s*24,C.y+30,C.x+s*32,C.y+43,4,P.ink)});
   disc(C.x+1,C.y+2,R+3,'rgba(0,0,0,.15)');disc(C.x,C.y,R+3,P.ink);disc(C.x,C.y,R-1,mix(P.bg,'#000000',.3));for(let i=0;i<12;i++)line(...pt(i*PI/6,R-3),...pt(i*PI/6,R-(i%3?4.500:7)),i%3?1:1.8,mix(P.ink,P.sh,.25));
   hand(G*PI/6,21,0,P.acc,1,1);hand(G*TAU,31,0,P.acc,0,1);hand(t*PI/6,21,3.2,P.ink,1);hand(t*TAU,31,2,P.ink,0)},
  down(p){const d=hypot(p.x-C.x,p.y-C.y);if(d<8||d>50)return;pa=atan2(p.x-C.x,C.y-p.y);const m=abs(norm(pa-t*TAU)),q=abs(norm(pa-t*PI/6));h=q<m&&d<29?2:1},
  move(p){if(!h)return;const q=atan2(p.x-C.x,C.y-p.y);t+=norm(q-pa)/(h==1?TAU:PI/6);pa=q;const k=Math.floor(t*12);if(k!=lt){lt=k;tick()}},up(){h=0}}},

/* 8. It isn't here. Drag the world and follow the z's back to where they start. */
()=>{const K=[[62,-262],[40,-262],[-70,-240],[-146,-160],[-138,-40],[-84,46],[-10,72],[60,62],[140,46],[230,70]];const L=[];let tot=0;
 for(let i=1;i<K.length-2;i++)for(let k=0;k<40;k++){const t=k/40,f=j=>.5*(2*K[i][j]+(K[i+1][j]-K[i-1][j])*t+(2*K[i-1][j]-5*K[i][j]+4*K[i+1][j]-K[i+2][j])*t*t+(3*K[i][j]-K[i-1][j]-3*K[i+1][j]+K[i+2][j])*t*t*t),q=[f(0),f(1)];if(L.length)tot+=hypot(q[0]-L.at(-1)[0],q[1]-L.at(-1)[1]);L.push([...q,tot])}
 seed=77;const deco=[...Array(190)].map(()=>({x:rnd()*640-320,y:rnd()*560-410,s:rnd(),k:rnd()}));
 const c={x:0,y:0},v={x:0,y:0},W0={x:40,y:-262};let h=null,go=false;E.r=17;
 return{noZ:1,noBack:1,c,step(dt){if(go){c.x+=(W0.x-50-c.x)*min(1,dt*5);c.y+=(W0.y-60-c.y)*min(1,dt*5)}else if(!h){c.x+=v.x*dt;c.y+=v.y*dt;const f=exp(-dt*3.5);v.x*=f;v.y*=f}
   c.x=cl(c.x,-300,260);c.y=cl(c.y,-360,130);E.x=W0.x-c.x;E.y=W0.y-c.y;const d=hypot(E.x-50,E.y-60);E.t=cl(1-(d-9)/38);if(d<9)win()},
  back(){deco.forEach(d=>{const p=.5+d.s*.5,x=d.x-c.x*p,y=d.y-c.y*p;if(x<VL-20||x>VR+20||y<VT-20||y>VB+20)return;if(d.k<.13){const s=5+d.s*6;[[-1,0,.8],[0,-.35,1],[1.100,0,.75]].forEach(q=>disc(x+q[0]*s,y+q[1]*s,q[2]*s,mix(P.bg,P.sh,.4)));}else disc(x,y,.35+d.s*.8,mix(P.bg,P.ink,.25+d.s*.45))})},
  draw(){for(let q=(T*15)%21;q<tot;q+=21){const i=L.findIndex(a=>a[2]>=q);if(i<1)continue;const k=q/tot;zee(L[i][0]-c.x,L[i][1]-c.y+sin(T*2+q)*1.2,lerp(7,3.2,k),P.ink,min(1,q/14)*min(1,(tot-q)/60)*lerp(1,.7,k))}},
  down(p){if(near(p,E.x,E.y,E.r)){go=true;E.k=1;good(3)}else{h={x:p.x,y:p.y};v.x=v.y=0}},
  move(p,dt){if(h){const dx=h.x-p.x,dy=h.y-p.y;c.x+=dx;c.y+=dy;v.x=lerp(v.x,dx/dt,.35);v.y=lerp(v.y,dy/dt,.35);h.x=p.x;h.y=p.y}},up(){h=null}}},

/* 9. The dashed line is a fold. Put each loose shape where its twin would land. */
()=>{const C={x:50,y:60},th=-62*PI/180,u=[cos(th),sin(th)],w=[u[1],-u[0]],at=(a,b)=>({x:C.x+u[0]*a+w[0]*b,y:C.y+u[1]*a+w[1]*b});
 E.x=50;E.y=60;E.r=13;const I=[['circle',34,24,6,0,88,104],['square',7,33,5,.3,58,110],['tri',-19,26,5.5,-.5,89,24],['half',-38,15,6,.7,92,84],['circle',-8,46,3.4,0,70,62]].map(([k,a,b,r,rot,x,y])=>({k,r,rot,f:at(a,b),q:at(a,-b),x,y,ok:0,gl:0}));let h=null;
 return{step(dt){I.forEach(i=>{if(i.ok){i.x+=(i.q.x-i.x)*min(1,dt*16);i.y+=(i.q.y-i.y)*min(1,dt*16);i.gl=max(0,i.gl-dt*2)}});const c=I.filter(i=>i.ok).length;E.t=c/5;if(c==5&&E.o>.9)win()},
  back(){g.setLineDash([3,3.4]);line(C.x-u[0]*160,C.y-u[1]*160,C.x+u[0]*160,C.y+u[1]*160,.9,mix(P.bg,P.ink,.6));g.setLineDash([])},
  draw(){I.forEach(i=>{shape(i.k,i.f.x,i.f.y,i.r,P.ink,i.rot,th);if(i.gl>0)dim(i.gl,()=>{ringAt(i.q.x,i.q.y,i.r+6*(1-i.gl)+2,1,P.acc);ringAt(i.f.x,i.f.y,i.r+6*(1-i.gl)+2,1,P.ink)})});[...I].sort((a,b)=>(a===h)-(b===h)).forEach(i=>shape(i.k,i.x,i.y,i.r*(i===h?1.12:1),P.acc,i.rot))},
  down(p){h=I.filter(i=>!i.ok&&near(p,i.x,i.y,i.r+4)).sort((a,b)=>hypot(a.x-p.x,a.y-p.y)-hypot(b.x-p.x,b.y-p.y))[0]||null;if(h){h.dx=h.x-p.x;h.dy=h.y-p.y;tick()}},
  move(p){if(h){h.x=cl(p.x+h.dx,max(VL,-20)+4,min(VR,120)-4);h.y=cl(p.y+h.dy,VT+8,VB-6)}},
  up(){if(h&&near(h,h.q.x,h.q.y,5)){h.ok=1;h.gl=1;good(I.filter(i=>i.ok).length*2)}h=null}}},

/* 10. Trace every line once in a single stroke. It only works if you start from
       one of the two stars with an odd number of lines (the middle pair). */
strokeLevel([[16,54],[50,48],[84,54],[29,77],[71,77],[12,104],[50,108],[88,104]],[[0,1],[1,2],[0,3],[3,1],[1,4],[4,2],[3,4],[3,5],[5,6],[6,7],[7,4],[3,6],[6,4]]),

/* 11. Fireflies light up in an order: repeat it. From the second round they move
       first, so follow the fly and not the place. */
()=>{E.y=28;E.r=17;const C={x:50,y:82},F=[0,1,2,3,4,5].map(i=>({a:i*TAU/6,r:24,l:0}));let st=0,ph='wait',t=0,sq=[],k=0,from,to;
 const LEN=[3,3,4],TURN=[0,TAU/3,-TAU*5/12];
 const deal=()=>{ph='wait';t=0;k=0;const b=[0,1,2,3,4,5];sq=[];while(sq.length<LEN[st])sq.push(b.splice(random()*b.length|0,1)[0])},again=()=>{ph='wait';t=0;k=0};let me;deal();
 const P0=f=>({x:C.x+cos(f.a)*f.r*1.350,y:C.y+sin(f.a)*f.r+sin(T*2.200+f.a*3)*1});
 return{F,P0,get sq(){return sq},get ph(){return ph},step(dt){me=lv;t+=dt;F.forEach(f=>f.l=max(0,f.l-dt*2.4));
   if(ph=='wait'&&t>.9){ph='show';t=0;k=0}
   else if(ph=='show'){if(k<sq.length&&t>k*.62){F[sq[k]].l=1.25;note(scale(sq[k]+6),.35,.13);k++}else if(k>=sq.length&&t>sq.length*.62+.35){k=0;t=0;if(TURN[st]){ph='move';from=F.map(f=>f.a);to=from.map(a=>a+TURN[st]);if(st==2){const i=sq[0],j=sq[2];const d=norm(from[j]-from[i]);to[i]=to[i]+d;to[j]=to[j]-d}}else ph='tap'}}
   else if(ph=='move'){const q=sm(t/2.6);F.forEach((f,i)=>{f.a=lerp(from[i],to[i],q);f.r=24+(st==2&&(i==sq[0]||i==sq[2])?sin(q*PI)*(i==sq[0]?-11:6):0)});if(t>2.6){ph='tap';t=0}}
   else if(ph=='tap'&&t>8&&!k)again();
   E.t=(st+(ph=='tap'?k/sq.length:0))/3},
  draw(){F.forEach((f,i)=>{const q=P0(f),on=cl(f.l),w=RM?.6:abs(sin(T*22+i));if(on)dim(on*.35,()=>disc(q.x,q.y,11,P.acc));dim(.55,()=>{g.fillStyle=P.ink;[-1,1].forEach(s=>{g.save();g.translate(q.x,q.y-1.500);g.rotate(s*(.7+w*.5));g.beginPath();g.ellipse(0,-4,1.700,4,0,0,TAU);g.fill();g.restore()})});disc(q.x,q.y-2.200,2,P.ink);disc(q.x,q.y+1.500,3.800,mix(ph=='tap'?mix(P.sh,P.acc,.35):P.sh,P.acc,on))})},
  down(p){if(ph!='tap')return;const b=F.map((f,i)=>[hypot(p.x-P0(f).x,p.y-P0(f).y),i]).sort((a,b)=>a[0]-b[0])[0];if(b[0]>10)return;t=0;F[b[1]].l=1.2;
   if(b[1]==sq[k]){good(b[1]+2);k++;if(k==sq.length){st++;if(st==3){E.t=1;win()}else setTimeout(()=>mode=='play'&&lv===me&&deal(),0)}}else{bad();again()}}}},

/* 12. Ring the bells in order of pitch, not size. The ripples count it too:
       one ring for the lowest, five for the highest. Up or down both work. */
()=>{E.y=26;E.r=16;const B=[[13,8.500,3,18],[32,5.500,1,30],[50,9.500,4,22],[69,6.500,0,34],[87,7.500,2,20]].map(b=>({x:b[0],r:b[1],k:b[2],y:62+b[3],w:9,ok:0}));let sq=[];
 return{B,step(dt){B.forEach(b=>b.w+=dt);E.t=sq.length/5},
  draw(){line(VL-2,54,VR+2,54,2.600,P.ink);B.forEach(b=>{const on=sq.includes(b.k),s=b.w<2?sin(b.w*(9+b.k*9))*.2*exp(-b.w*1.8):0;
    if(b.w<1.300)for(let i=0;i<=b.k;i++){const q=b.w*24-i*3.600;if(q>0)dim((1-b.w/1.300)*.8,()=>ringAt(b.x,b.y,b.r*.9+q,.8,P.acc))}
    g.save();g.translate(b.x,54);g.rotate(s);line(0,0,0,b.y-54-b.r,.7,P.ink);g.translate(0,b.y-54);const r=b.r,c=on?P.acc:P.ink;disc(0,r*.95,r*.27,mix(c,P.bg,.35));g.fillStyle=c;g.beginPath();g.moveTo(-r,r*.8);g.quadraticCurveTo(-r*.72,r*.45,-r*.66,-r*.2);g.quadraticCurveTo(-r*.6,-r,0,-r);g.quadraticCurveTo(r*.6,-r,r*.66,-r*.2);g.quadraticCurveTo(r*.72,r*.45,r,r*.8);g.closePath();g.fill();g.fillStyle='rgba(60,0,40,.13)';g.beginPath();g.moveTo(r*.15,-r*.98);g.quadraticCurveTo(r*.6,-r,r*.66,-r*.2);g.quadraticCurveTo(r*.72,r*.45,r,r*.8);g.lineTo(r*.35,r*.8);g.quadraticCurveTo(r*.3,-r*.3,r*.15,-r*.98);g.fill();g.restore()})},
  down(p){const b=B.filter(b=>abs(p.x-b.x)<10&&abs(p.y-b.y)<b.r+7)[0];if(!b)return;b.w=0;const f=[262,330,392,494,659][b.k];note(f,1.300,.16);note(f*2.760,.5,.04);
   const d=sq.length>1?sq[1]-sq[0]:0,l=sq.at(-1);if(sq.length&&!sq.includes(b.k)&&(d?b.k==l+d:abs(b.k-l)==1))sq.push(b.k);else sq=b.k==0||b.k==4?[b.k]:[];if(sq.length==5){E.t=1;win()}}}},

/* 13. Tap mirrors to turn them until the light reaches the eye. One arrangement
       works and it uses all ten mirrors. From the start: flip six of them. */
beamLevel({sr:6,mir:[2,22,1,39,18,19,10,20,36,9],bl:[38,5,31,25],gem:[],eye:41,bits:356}),

/* 14. Every stone on the scale and the scale level. Weights: hexagon 8, square 6,
       star 5, circle 5, triangle 3, half 1. Hexagon + square = the rest. */
()=>{E.y=30;E.r=14;const A=34,I=[['tri',3],['hexa',8],['circle',5],['half',1],['star',5],['square',6]].map(([k,w],i)=>({k,w,s:0,hx:12.500+i*15,hy:110,x:12.500+i*15,y:110}));let th=0,vt=0,h=null,ok=0;
 const end=s=>({x:50+s*A*cos(th),y:30+s*A*sin(th)}),SL=[[-8,0],[0,0],[8,0],[-4,-9],[4,-9],[0,-18]],off=()=>I.reduce((a,i)=>a+(i===h?0:i.s*i.w),0);
 return{I,step(dt){const d=off(),q=cl(d*.032,-.27,.27);vt+=(q-th)*60*dt-vt*7*dt;th+=vt*dt;E.rot=th;const cnt={'-1':0,1:0};I.forEach(i=>{if(i===h)return;let X=i.hx,Y=i.hy;if(i.s){const e=end(i.s),q=SL[cnt[i.s]++];X=e.x+q[0];Y=e.y+45.500+q[1]}i.x+=(X-i.x)*min(1,dt*18);i.y+=(Y-i.y)*min(1,dt*18)});
   const on=cnt[-1]+cnt[1];E.t=(on/6)*(1-min(1,abs(d)/12))*.8;ok=on==6&&!d&&abs(th)<.02?ok+dt:0;if(ok>.5)win()},
  back(){line(50,30,50,98,3,P.ink);g.fillStyle=P.ink;g.beginPath();g.ellipse(50,99,15,4,0,PI,0);g.fill();line(VL-1,99.500,VR+1,99.500,1.400,P.ink);const a=end(-1),b=end(1);line(a.x,a.y,b.x,b.y,3,P.ink);[a,b].forEach(e=>{line(e.x,e.y,e.x-13,e.y+50,.6,P.ink);line(e.x,e.y,e.x+13,e.y+50,.6,P.ink);g.fillStyle=P.ink;g.beginPath();g.moveTo(e.x-14.500,e.y+50);g.quadraticCurveTo(e.x,e.y+61,e.x+14.500,e.y+50);g.fill();disc(e.x,e.y,2.400,P.acc)})},
  draw(){I.forEach(i=>i!==h&&shape(i.k,i.x,i.y,4.300,P.acc,0));if(h)shape(h.k,h.x,h.y,4.900,P.acc,0)},
  down(p){const b=I.map(i=>[hypot(p.x-i.x,p.y-i.y),i]).sort((a,b)=>a[0]-b[0])[0];if(b[0]<9){h=b[1];tick()}},move(p){if(h){h.x=p.x;h.y=p.y}},
  up(){if(h){h.s=h.y<99?(h.x<50?-1:1):0;note(140+90/h.w,.2,.14,'triangle');h=null}}}},

/* 15. An open eye toggles every eye along its line of sight. Shut eyes can't be
       tapped. Shortest solution, reading order 1-9: 1 4 6 7 8 9 3 5. */
()=>{const D=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],ds=[2,4,3,1,3,5,0,7,6];const I=ds.map((d,i)=>{const s=(161>>i)&1;return{i,x:21+i%3*29,y:31+(i/3|0)*29,d,on:s,o:s,k:0}});let ray=null,ok=0;
 E.x=I[4].x;E.y=I[4].y;E.r=11.500;const hits=e=>{const h=[];let c=e.i%3+D[e.d][0],r=(e.i/3|0)+D[e.d][1];while(c>=0&&r>=0&&c<3&&r<3){h.push(I[r*3+c]);c+=D[e.d][0];r+=D[e.d][1]}return h};
 return{own:1,noZ:1,I,step(dt){I.forEach(e=>{e.o+=(e.on-e.o)*min(1,dt*11);e.k*=exp(-dt*8)});if(ray&&(ray.t-=dt*2.400)<0)ray=null;ok=I.every(e=>e.on)?ok+dt:0;if(ok>.45){E.o=1;E.lx=D[ds[4]][0]*.7;E.ly=D[ds[4]][1]*.7;win()}},
  draw(){I.forEach(e=>{if(e.i==4&&mode!='play')return;const m=hypot(...D[e.d]);eye({x:e.x+(e.on?0:sin(T*50)*e.k*.7),y:e.y,r:11.500*(1-.08*e.k),o:lerp(0,.92,e.o),lx:D[e.d][0]/m*.95,ly:D[e.d][1]/m*.95,bump:1})});
   if(ray)dim(ray.t,()=>{line(ray.a.x,ray.a.y,ray.b.x,ray.b.y,2.200,P.acc);disc(ray.b.x,ray.b.y,3,P.acc)})},
  down(p){const e=I.find(e=>near(p,e.x,e.y,13.500));if(!e)return;e.k=1;if(!e.on)return bad();const h=hits(e);h.forEach(q=>{q.on=1-q.on});ray={a:e,b:h.at(-1),t:1};good(I.filter(q=>q.on).length-2)}}},

/* 16. Cancel the snore. Shape each lower wave into the exact opposite of what is
       in the big one: drag its knob sideways to slide it, up or down to size it. */
()=>{E.y=26;E.r=16;const M=[2,3,5],A=[6.500,5,4],F=[.9,2.600,4.300],Y=[74,92,109],K=M.map(m=>TAU*m/100),I=M.map((m,i)=>({hx:[50,50,50][i],a:2.200,k:K[i],y:Y[i],ok:0}));let h=null,q=0;
 // snore part i = A cos(k x - F); control = a cos(k (x - hx))
 const res=i=>{const c=I[i],u=c.k*c.hx;return hypot(A[i]*cos(F[i])+c.a*cos(u),A[i]*sin(F[i])+c.a*sin(u))},tot=()=>sqrt(I.reduce((s,_,i)=>s+res(i)**2,0)),n0=hypot(...A);
 const wave=(f,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();for(let x=VL-1;x<=VR+1;x+=.8)g.lineTo(x,f(x));g.stroke()};
 return{I,A,F,K,step(dt){const r=tot();E.t=cl(1-r/n0)*.92;q=I.every(i=>i.ok)&&!h?q+dt:0;if(q>.35)win()},
  back(){[66.500,83.500,101].forEach(y=>line(VL,y,VR,y,.4,mix(P.bg,P.ink,.22)))},
  draw(){const br=1+.05*sin(T*3);wave(x=>54+br*I.reduce((s,c,i)=>s+A[i]*cos(c.k*x-F[i])+c.a*cos(c.k*(x-c.hx)),0)*.72,2.200,P.ink);
   I.forEach((c,i)=>{wave(x=>c.y-c.a*cos(c.k*(x-c.hx)),1.500,c.ok?P.acc:mix(P.bg,P.acc,.75));disc(c.hx,c.y-c.a,4.200,P.acc);disc(c.hx,c.y-c.a,1.600,CREAM)})},
  down(p){const b=I.map(c=>[hypot(p.x-c.hx,p.y-c.y+c.a),c]).sort((a,b)=>a[0]-b[0])[0];if(b[0]<10){h=b[1];h.dx=h.hx-p.x;h.dy=h.a+p.y;h.ok=0;tick()}},
  move(p){if(h){h.hx=cl(p.x+h.dx,4,96);h.a=cl(h.dy-p.y,-7.200,7.200)}},
  up(){if(h){const i=I.indexOf(h);if(res(i)<1.500){const s=h.a<0?-1:1,m=TAU/h.k,b=(F[i]+(s>0?PI:0))/h.k;h.hx=b+Math.round((h.hx-b)/m)*m;h.a=A[i]*s;h.ok=1;good(I.filter(c=>c.ok).length*2)}h=null}}}},

/* 17. Turn the rings so every gap points up. Rings drag each other: outer turns
       inner, inner turns third, third turns second twice as far. So set them in
       that order: outer, inner, third, second. */
ringsLevel({Rd:[17.500,25.500,33.500,41.500],a:[5,2,8,4],M:[{0:1,2:1},{1:1},{2:1,1:-2},{3:1,0:-1}],w:5,r:10}),

/* 18. The picture is cut in nine. Each knob turns its four tiles clockwise.
       Solution: top-left, bottom-right, top-right, bottom-left, top-left. */
()=>{const X=8,Y=18,z=28,K=[[0,1,4,3],[1,2,5,4],[3,4,7,6],[4,5,8,7]];let a=[10,28,23,6,13,35,2,17,26],tn=null,ok=0,seam=1;E.x=50;E.y=60;E.r=29;
 const turn=k=>{const b=a.slice();K[k].forEach((q,j)=>{const v=a[q];b[K[k][(j+1)%4]]=(v&~3)|((v+1)&3)});a=b};
 return{own:1,noZ:1,get a(){return a},step(dt){if(tn&&(tn.t+=dt*4.500)>=1){turn(tn.k);tn=null}const c=a.filter((v,i)=>v==i*4).length;ok=c==9&&!tn?ok+dt:0;seam=c==9&&!tn?max(0,seam-dt*3):1;if(ok>.55){E.o=1;win()}},
  draw(){const im=picture(),z1=im.width/84,tile=(v,cx,cy,rot)=>{const s=v>>2,gp=.5*seam;g.save();g.translate(cx,cy);g.rotate(rot+(v&3)*PI/2);g.beginPath();g.roundRect(-14+gp,-14+gp,28-gp*2,28-gp*2,3*seam);g.clip();g.drawImage(im,(s%3)*28*z1,(s/3|0)*28*z1,28*z1,28*z1,-14,-14,28,28);g.restore()};
   box(X-3,Y-3,90,90,5,P.ink);const mv=tn?K[tn.k]:[];a.forEach((v,i)=>mv.includes(i)||tile(v,X+14+i%3*z,Y+14+(i/3|0)*z,0));
   if(tn){const r=sm(tn.t)*PI/2,kx=X+z*(1+tn.k%2),ky=Y+z*(1+(tn.k>>1));g.save();g.translate(kx,ky);g.rotate(r);mv.forEach(i=>tile(a[i],X+14+i%3*z-kx,Y+14+(i/3|0)*z-ky,0));g.restore()}
   if(seam>0)for(let k=0;k<4;k++){const kx=X+z*(1+k%2),ky=Y+z*(1+(k>>1));dim(seam,()=>{disc(kx+.4,ky+.8,5.200,'rgba(0,0,0,.25)');disc(kx,ky,5,P.ink);disc(kx,ky,2.600,P.acc)})}},
  down(p){if(tn||mode!='play')return;for(let k=0;k<4;k++)if(near(p,X+z*(1+k%2),Y+z*(1+(k>>1)),9)){tn={k,t:0};tick()}}}},

/* 19. It is awake but has lost its pupil. The missing one is the marker for this
       level in the row of dots at the bottom of the screen. Drag it in. */
()=>{E.y=44;E.r=25;E.blank=1;const I=[[22,98,'ball'],[50,104,'button'],[78,98,'orange']].map(([x,y,k])=>({x,y,hx:x,hy:y,k,v:0}));let h=null,op=1.500,cy=0,pip=null,stuck=null;
 const item=i=>{const r=8;g.save();g.translate(i.x,i.y);disc(.6,1.200,r,'rgba(0,0,0,.14)');if(i.k=='ball'){disc(0,0,r,'#d7263d');g.save();g.beginPath();g.arc(0,0,r,0,TAU);g.clip();g.fillStyle=CREAM;g.rotate(.5);g.fillRect(-r,-2.400,2*r,4.800);g.restore()}else if(i.k=='button'){disc(0,0,r,'#2b7a78');ringAt(0,0,r*.76,.7,'rgba(255,255,255,.35)');[[-2,-2],[2,-2],[-2,2],[2,2]].forEach(q=>disc(q[0],q[1],1.100,P.bg))}else{disc(0,0,r,'#f08a24');disc(0,0,r*.86,'#fff0cf');for(let k=0;k<8;k++){g.save();g.rotate(k*PI/4);poly([[1,.5],[6.200,-1.700],[6.200,2.700]],'#ffb347');g.restore()}}g.restore()};
 const home=()=>pipPos(18);
 return{hidePip:1,home,step(dt){cy+=dt;op-=dt;if(cy>4.200){cy=0;op=max(op,1.300)}if(stuck){stuck.t-=dt;op=stuck.t>.25?1:0;const i=stuck.i;i.x=E.x;i.y=E.y;if(stuck.t<=0){i.fly=1;i.vx=(i.hx-50)*1.3;i.vy=-46;stuck=null;bad();E.k=1}}
   E.t=op>0||h&&hypot(h.x-E.x,h.y-E.y)<40?.85:0;
   I.forEach(i=>{if(i.fly){i.vy+=150*dt;i.x+=i.vx*dt;i.y+=i.vy*dt;if(i.y>i.hy&&i.vy>0){i.fly=0;i.y=i.hy}}else if(i!==h&&(!stuck||stuck.i!==i)){i.x+=(i.hx-i.x)*min(1,dt*10);i.y+=(i.hy-i.y)*min(1,dt*10)}});
   if(pip&&h!==pip){const q=home();pip.x+=(q.x-pip.x)*min(1,dt*9);pip.y+=(q.y-pip.y)*min(1,dt*9);if(near(pip,q.x,q.y,.5))pip=null}},
  back(){},draw(){I.forEach(i=>i!==h&&item(i));if(h&&h!==pip)item(h);if(mode!='play')return;const q=pip||home(),k=pip?sm(1-(hypot(q.x-E.x,q.y-E.y)-4)/70):0,r=lerp(5.5/S*(1+.18*max(0,sin(T*2.2))**6),E.r*.54,k);disc(q.x,q.y,r,P.iris);disc(q.x+sin(T*1.3)*r*.2,q.y-abs(cos(T*.9))*r*.15,r*.5,nextBg());disc(q.x-r*.3,q.y-r*.35,r*.17,'#fff')},
  down(p){const q=pip||home();if(near(p,q.x,q.y,max(6,20/S))){h=pip={x:p.x,y:p.y};good(2);return}h=I.find(i=>!i.fly&&near(p,i.x,i.y,10))||null;if(h)tick();else if(near(p,E.x,E.y,E.r)){op=1.500;cy=0;E.k=1;tick()}},
  move(p){if(h){h.x=p.x;h.y=p.y}},
  up(){if(!h)return;if(near(h,E.x,E.y,E.r)){if(h===pip){E.blank=0;E.lx=(h.x-E.x)/E.r;E.ly=(h.y-E.y)/E.r;E.o=.85;win()}else{stuck={i:h,t:1};note(300,.2,.1,'sine',0,200)}}h=null}}},

/* 20. The other way round: it can't sleep. Lamp off, sun down and moon up, fence
       low enough for the sheep to jump. Then do nothing until it drops off. */
()=>{const G=102,C={x:50,y:G};E.y=30;E.r=16;E.pup='#23304f';E.o=E.t=1;let on=true,h=31,s=-1.35,calm=0,hold=null,pa=0,off=0;const night=()=>sm((-sin(s+PI)-.35)/.5);const cd=cord(18,18,17,()=>{on=!on;note(on?520:300,.15,.1,'triangle')});
 const f=flock(G,50,()=>h,()=>{if(night()>.9&&!on)note(scale(3),.3,.05)}),D='#2a2258',sky=()=>mix(P.bg,D,night());
 return{noBack:1,noZ:1,bg:sky,get calm(){return calm},step(dt){cd.step(dt);f.step(dt);const k=[!on,night()>.93,h<=16],all=k.every(Boolean);calm=all&&!hold?calm+dt:0;E.t=all?1-sm(calm/7)*1:1-k.filter(Boolean).length*.13;if(calm>7.300)sleep()},
  back(){const k=night(),ink=mix('#23304f','#ddd4fa',k);P.ink=ink;P.sh=mix('#93cbdc','#4d429a',k);document.documentElement.style.setProperty('--ink',ink);dim(k,()=>stars(1));sun(C.x+44*cos(s),C.y+44*sin(s),7,'#ffb63d');moon(C.x-44*cos(s),C.y-44*sin(s),7.500,CREAM,sky());if(on)poly([[8,28],[28,28],[28+(VB-28)*.34,VB],[8-(VB-28)*.34,VB]],mix(sky(),'#fff1b0',.45));ground(G,mix('#7fbf9a','#1d1a47',k))},
  draw(){cd.draw();lamp(12,16,.8,on);fence(50,G,h);f.draw()},
  down(p){if(calm>1){E.k=1;bad()}calm=0;if(cd.hit(p)){hold='c';cd.down(p)}else if(abs(p.x-50)<13&&p.y>G-h-11&&p.y<G+5){hold='f';off=p.y+h}else{const d=hypot(p.x-C.x,p.y-C.y);if(d>26&&d<62){hold='s';pa=atan2(p.y-C.y,p.x-C.x)}}},
  move(p){if(hold=='c')cd.move(p);if(hold=='f')h=cl(off-p.y,9,36);if(hold=='s'){const q=atan2(p.y-C.y,p.x-C.x);s+=norm(q-pa);pa=q}},up(){cd.up();hold=null}}},

/* ======================= 21-30: what it dreams about ======================= */

/* 21. The eye is in two halves and one swipe moves both: the right half mirrors
       the left. Use the walls to line them up side by side.
       Swipes: left, up, right, up, up, down, right, down, right, down. */
halvesLevel({w:[38,13,29,10,16,4,30,25,1,3,44],L:36,Q:5}),

/* 22. Pairs. A tapped eye looks straight towards its twin; tap that one next.
       A wrong second tap shuts everything. */
()=>{const Q=[[0,7],[1,6],[2,9],[3,11],[4,8],[5,10]],tw=[];Q.forEach(([a,b])=>{tw[a]=b;tw[b]=a});const I=tw.map((_,i)=>({x:21+i%3*29,y:17+(i/3|0)*28.500,on:0,o:0,k:0}));let f=-1,ok=0;E.r=11.500;
 return{own:1,noZ:1,step(dt){I.forEach(e=>{e.o+=(e.on-e.o)*min(1,dt*11);e.k*=exp(-dt*8)});if(ok&&(ok+=dt)>.5)win()},
  draw(){I.forEach((e,i)=>{if(mode!='play'&&i==f)return;const t=I[tw[i]],d=hypot(t.x-e.x,t.y-e.y);eye({x:e.x+(e.on?0:sin(T*50)*e.k*.8),y:e.y,r:11.500*(1-.08*e.k),o:e.o*.94,lx:(t.x-e.x)/d,ly:(t.y-e.y)/d})})},
  down(p){const i=I.findIndex(e=>near(p,e.x,e.y,13.500));if(i<0||ok)return;const e=I[i];if(e.on)return;e.k=1;e.on=1;if(f<0){f=i;good(2);return}
   if(tw[f]==i){f=-1;const c=I.filter(e=>e.on).length;good(c/2+2);if(c==12){ok=.001;f=i;E.x=e.x;E.y=e.y;const t=I[tw[i]],d=hypot(t.x-e.x,t.y-e.y);E.o=.94;E.lx=(t.x-e.x)/d;E.ly=(t.y-e.y)/d}}
   else{f=-1;bad();const me=lv;setTimeout(()=>{if(lv===me)I.forEach(e=>e.on=0)},420)}}}},

/* 23. Turn the room; the eye rolls to the new floor each time. Get it to stop in
       the ring. From the start: right (clockwise), left, left, left, then right x5. */
roomLevel({w:[24,12,33,9,8,7,14,32,46,43,18,0,36],s:25,t:28}),

/* 24. Sliding pillows. Clear a way for the eye to slide out on the right.
       Twelve slides are enough. */
()=>{const X=8,Y=18,z=14,B=[[0,2,2,0],[1,3,2,1],[0,4,2,1],[3,3,2,0],[3,5,2,0],[2,0,2,1],[4,0,3,1],[2,2,2,1],[5,0,2,1],[3,1,2,1],[1,5,2,0]].map(b=>({p:b[3]?b[1]:b[0],q:b[3]?b[0]:b[1],l:b[2],v:b[3]}));let h=null,lo,hi,o0,ok=0;E.r=6;
 const occ=(c,r,me)=>B.some(b=>b!==me&&(b.v?c==b.q&&r>=b.p-.01&&r<b.p+b.l:r==b.q&&c>=b.p-.01&&c<b.p+b.l)),c0=['acc','sh2','hi','sh'];
 const col=i=>[P.acc,mix(P.sh,P.ink,.25),'#fff4e2','#5fb8c9','#8a6bd1'][(i*3+1)%5];
 return{own:1,noZ:1,B,step(dt){const b=B[0];E.x=X+(b.p+1)*z;E.y=Y+(b.q+.5)*z;if(ok){ok+=dt;b.p+=dt*4;if(ok>.35)win()}},
  back(){box(X-4,Y-4,92,92,7,P.ink);box(X,Y,84,84,4,mix(P.bg,P.ink,.35));box(X+83,Y+2*z+.5,8,z-1,0,mix(P.bg,P.ink,.35));dim(.55,()=>poly([[X+88,Y+2*z+2],[VR+2,Y+2*z-8],[VR+2,Y+3*z+8],[X+88,Y+3*z-2]],P.acc))},
  draw(){B.forEach((b,i)=>{if(!i)return;const x=X+(b.v?b.q:b.p)*z,y=Y+(b.v?b.p:b.q)*z,w=b.v?z:b.l*z,H=b.v?b.l*z:z,c=col(i);box(x+.8,y+1.300,w-1.400,H-1.300,4,'rgba(0,0,0,.2)');box(x+.7,y+.7,w-1.400,H-1.900,4,c);dim(.35,()=>{g.strokeStyle='#fff';g.lineWidth=.6;g.setLineDash([1.200,1.200]);g.beginPath();g.roundRect(x+2.200,y+2.200,w-4.400,H-4.900,3);g.stroke();g.setLineDash([])});disc(x+w/2,y+H/2-.6,1.300,mix(c,'#000000',.25))});
   const b=B[0],x=X+b.p*z,y=Y+b.q*z;if(mode=='play'){box(x+.7,y+1.500,2*z-1.400,z-2,6,'rgba(0,0,0,.2)');box(x+.7,y+.7,2*z-1.400,z-1.600,6,P.iris);eye({x:x+z,y:y+z/2,r:5.600,o:ok?cl(ok*3):0,shadow:0})}},
  down(p){if(ok)return;const c=(p.x-X)/z,r=(p.y-Y)/z;h=B.find(b=>b.v?c>=b.q&&c<b.q+1&&r>=b.p&&r<b.p+b.l:r>=b.q&&r<b.q+1&&c>=b.p&&c<b.p+b.l)||null;if(!h)return;lo=hi=h.p;while(lo>0&&!occ(h.v?h.q:lo-1,h.v?lo-1:h.q,h))lo--;while(hi+h.l<6&&!occ(h.v?h.q:hi+h.l,h.v?hi+h.l:h.q,h))hi++;o0=h.p-(h.v?p.y:p.x)/z;tick()},
  move(p){if(h)h.p=cl(o0+(h.v?p.y:p.x)/z,lo,hi)},up(){if(!h)return;h.p=Math.round(h.p);note(170,.07,.1,'triangle');if(h===B[0]&&h.p==4){ok=.001;good(5)}h=null}}},

/* 25. Hold a pendulum to stop it, let go to restart it. Get all four swinging as
       one. Near matches pull together by themselves. */
()=>{E.y=24;E.r=15;const L=38,A=.48,w=2.400,I=[0,1.900,3.500,5.200].map((ph,i)=>({x:26+i*16,ph,on:0}));let h=null,ok=0;const pos=b=>({x:b.x+sin(A*sin(b.ph))*L,y:50+cos(A*sin(b.ph))*L});
 return{I,pos,w,step(dt){I.forEach(b=>{if(b===h)return;let k=0;I.forEach(c=>{if(c===b||c===h)return;const d=norm(c.ph-b.ph);if(abs(d)<.42)k+=d});b.ph+=(w+k*1.300)*dt});
   I.forEach(b=>b.c=I.filter(c=>abs(norm(c.ph-b.ph))<.3).length);const m=max(...I.map(b=>b.c));E.t=(m-1)/3*.85;ok=m==4&&!h&&I.every(b=>abs(norm(b.ph-I[0].ph))<.17)?ok+dt:0;if(ok>.9)win()},
  back(){line(VL-2,50,VR+2,50,2.600,P.ink)},
  draw(){I.forEach(b=>{const q=pos(b),c=b.c>1?P.iris:P.ink;line(b.x,50,q.x,q.y,.9,P.ink);disc(b.x,50,2,P.ink);if(b===h)ringAt(q.x,q.y,10.500,.9,P.ink);disc(q.x,q.y,7,c);disc(q.x-2.400,q.y-2.600,1.500,'rgba(255,255,255,.55)')})},
  down(p){h=I.map(b=>[hypot(p.x-pos(b).x,p.y-pos(b).y),b]).sort((a,b)=>a[0]-b[0])[0];h=h[0]<13?h[1]:null;if(h)tick()},up(){if(h)note(260,.15,.1,'triangle');h=null}}},

/* 26. The dots are a drawing seen from the wrong side. Drag to turn the cloud
       until it lines up into an eye. */
()=>{seed=9;const y0=.7,p0=-.35,R=(q,y,p)=>{const x=q[0]*cos(y)+q[2]*sin(y),z=-q[0]*sin(y)+q[2]*cos(y);return[x,q[1]*cos(p)-z*sin(p),q[1]*sin(p)+z*cos(p)]},iR=(q,y,p)=>{const Y=q[1]*cos(p)+q[2]*sin(p),Z=-q[1]*sin(p)+q[2]*cos(p);return[q[0]*cos(y)-Z*sin(y),Y,q[0]*sin(y)+Z*cos(y)]};
 const pts=[];const add=(x,y,c,s=1)=>pts.push({m:iR([x,y,(rnd()-.5)*72],y0,p0),c,s});for(let i=0;i<58;i++)add(30*cos(i*TAU/58),30*sin(i*TAU/58),0);for(let i=0;i<30;i++)add(16*cos(i*TAU/30),16*sin(i*TAU/30),1);for(let i=0;i<12;i++)add(8*cos(i*TAU/12),8*sin(i*TAU/12),1);[[-22,-1],[-11.500,-.5],[0,0],[11.500,.5],[22,1]].forEach(([x,k])=>{for(let j=1;j<4;j++)add(x+k*j*2.600,-sqrt(900-x*x)-j*3.500,0)});
 let yaw=y0+2.150,pit=p0+1,h=null,lk=0;E.x=50;E.y=62;E.r=30;const err=()=>hypot(norm(yaw-y0),pit-p0);
 return{own:1,noZ:1,y0,p0,get yaw(){return yaw},get pit(){return pit},step(dt){if(lk){yaw+=norm(y0-yaw)*min(1,dt*9);pit+=(p0-pit)*min(1,dt*9);lk+=dt;if(lk>.9){E.o=1;E.lx=E.ly=0;win()}}else{if(!h)yaw+=dt*.05*(err()>.3);if(err()<.1){lk=.001;h=null;good(4)}}},
  draw(){if(mode!='play')return;pts.map(p=>({p,q:R(p.m,yaw,pit)})).sort((a,b)=>a.q[2]-b.q[2]).forEach(({p,q})=>disc(50+q[0],62+q[1],lerp(1.500,1.150+q[2]*.012,lk?1-cl(lk*2):1),mix(p.c?P.iris:P.ink,P.bg,lk?0:cl(.28-q[2]*.007,0,.6))))},
  down(p){if(!lk)h={...p}},move(p){if(h){yaw=norm(yaw+(p.x-h.x)*.022);pit=cl(pit-(p.y-h.y)*.022,-1.500,1.500);h={...p}}},up(){h=null}}},

/* 27. Lashes are a count: how many neighbours, diagonals included, should be awake.
       Lashes light up when their count is right. Awake: top row, 2nd;
       next row, 3rd and 4th; next, 2nd and 4th; bottom row, 3rd. */
lashLevel(4,4,'1132234212531222'),

/* 28. The dream repeats what you did in the last two rounds of the ring. Hold one
       pad for a whole round, the next pad for the next, then the third. */
()=>{E.y=28;E.r=16;const L=240,B=[[20,70],[80,70],[50,102]].map(([x,y])=>({x,y,o:0}));let gh=[],rec=[],t=0,ok=0;const cur=()=>ptr.d?{x:ptr.x,y:ptr.y}:null;
 return{B,get t(){return t},step(dt){t+=dt;let i=min(L,Math.floor(t*60));while(rec.length<i)rec.push(cur());if(i>=L){gh=[...gh,rec].slice(-2);rec=[];t=0;tick();i=0}
   const on=[cur(),...gh.map(a=>a[min(i,L-1)])].filter(Boolean);let c=0;B.forEach(b=>{const q=on.some(p=>near(p,b.x,b.y,12.500));if(q&&!b.q)good(2);b.q=q;c+=q;b.o+=(q-b.o)*min(1,dt*16)});E.t=c/3*.8;ok=c==3?ok+dt:0;if(ok>.4)win()},
  back(){g.lineCap='round';ringAt(50,28,22,1.200,mix(P.bg,P.ink,.25));g.strokeStyle=P.acc;g.lineWidth=1.800;g.beginPath();g.arc(50,28,22,-PI/2,-PI/2+TAU*t/4);g.stroke();B.forEach(b=>{line(b.x,b.y,50,28,1.400,mix(mix(P.bg,P.ink,.2),P.acc,b.o));disc(b.x,b.y+2.500,12.500,mix(P.sh,'#000000',.35));disc(b.x,b.y+b.o*2,12.500,mix(P.sh,P.acc,b.o));ringAt(b.x,b.y+b.o*2,8.500,1,mix(P.bg,P.ink,.5))});disc(50,28,20,P.bg)},
  draw(){const i=min(Math.floor(t*60),L-1);gh.forEach((a,j)=>{for(let k=0;k<14;k+=2){const q=a[max(0,i-k)];if(q)dim(.5*(1-k/14)*(j==gh.length-1?1:.7),()=>ringAt(q.x,q.y,5+k*.25,1.200,P.ink))}const q=a[i];if(q)dim(.35,()=>disc(q.x,q.y,5,P.ink))})}}},

/* 29. It looks like level 1, but the marker at the bottom says so too, and you are
       on level 29. Waking it only loops. Drag the marker to the empty ring. */
(()=>{let loops=0;return()=>{E.y=60;E.r=27;E.pup='#2a2258';let m=null,back=null;const near29=()=>pipPos(28);
 return{hidePip:1,moonLike:1,step(dt){if(m){const a=pipPos(0),b=near29();E.t=cl((m.x-a.x)/(b.x-a.x))*.75;E.rot=sin(T*30)*.02*E.t}else{E.rot=0;E.t=cl(E.t-dt*.24)}if(back){const a=pipPos(0);back.x+=(a.x-back.x)*min(1,dt*9);back.y+=(a.y-back.y)*min(1,dt*9);if(near(back,a.x,a.y,.4))back=null}},
  pips(){const w=28;for(let i=1;i<N;i++){const q=pipPos(i);if(i==w){const k=.5+.5*sin(T*2.600),r=(5.200+k*min(1.800,.5+loops*.5))/S;ringAt(q.x,q.y,r,1.500/S,mix(P.bg,P.ink,min(1,.55+loops*.15)))}else dim(.28,()=>disc(q.x,q.y,min(2.400,pipGap()*.24)/S,P.ink))}
   const q=mode=='win'&&!fake?near29():m||back||pipPos(0),r=(m?8:5.200)/S,j=loops&&!m?sin(T*40)*max(0,sin(T*1.700))**8*.6:0;disc(q.x+j,q.y,r,P.iris);disc(q.x+j,q.y,r*.5,'#2a2258')},
  down(p){const q=back||pipPos(0);if(near(p,q.x,q.y,max(5,18/S))){m={...p};back=null;good(1);return}if(near(p,E.x,E.y,E.r*1.200)){E.t+=.19;E.k=1;good(E.t*7|0);if(E.t>=1){loops++;win(true)}}},
  move(p){if(m){m.x=p.x;m.y=p.y}},up(){if(m){const q=near29();if(near(m,q.x,q.y,max(4,18/S))){loops=0;E.pup=null;win()}else{back=m;bad()}m=null}}}}})(),

/* 30. You are inside now. Pull the lid up and prop it with the shortest thing, then
       again with the longer ones: match, pencil, fence. The sheep is too soft. */
()=>{const Y0=66;let gap=0,prop=0,h=null,hold=null,str=0,first=0;const I=[['pencil',24],['sheep',22],['fence',37],['match',11.500]].map(([k,l],i)=>({k,l,x:15+i*23.300,y:98,hx:15+i*23.300,hy:98,set:0,sq:0}));E.y=52;
 const lidU=()=>mode=='win'?lerp(gap,190,sm(wt/1)):gap;
 const item=(i,up)=>{g.save();g.translate(i.x,i.y);if(!up&&i.k!='sheep')g.rotate(i===h?0:i.k=='fence'?.35:.6);const l=i.l;
  if(i.k=='match'){line(0,l/2-1,0,-l/2+1.500,1.700,'#f0cf9a');disc(0,-l/2+1.300,1.700,'#d7263d')}
  else if(i.k=='pencil'){box(-2,-l/2+5,4,l-8,0,'#ffc23d');box(-2,l/2-3.500,4,3.500,1,'#ff8fa8');poly([[-2,-l/2+5],[2,-l/2+5],[0,-l/2]],'#f6dcb4');poly([[-.7,-l/2+1.700],[.7,-l/2+1.700],[0,-l/2]],'#2b1c3a')}
  else if(i.k=='fence'){box(-3.500,-l/2,2.600,l,1.300,CREAM);box(1.500,-l/2,2.600,l,1.300,CREAM);for(let y=-l/2+5;y<l/2-2;y+=8)box(-6,y,12.500,2.400,1,CREAM)}
  else{const s=1-i.sq*.7;g.scale(1+i.sq*.5,s);sheep(0,8,1.200,0,0)}g.restore()};
 return{own:1,noHero:1,noZ:1,noBack:1,I,Y0,get gap(){return gap},get prop(){return prop},step(dt){if(hold){const q=cl(hold.g+(hold.y-ptr.y)*.75,prop,prop+15.500);str=hold.g+(hold.y-ptr.y)*.75>prop+15.500?1:0;gap+=(q-gap)*min(1,dt*16)}else{str=0;gap=max(prop,gap-dt*7)}
   I.forEach(i=>{i.sq=max(0,i.sq-dt*1.300);if(i===h||i.set)return;if(i.fly>0){i.fly-=dt;return}i.x+=(i.hx-i.x)*min(1,dt*9);i.y+=(i.hy-i.y)*min(1,dt*9)});I.forEach(i=>{if(i.set){i.x+=(50-i.x)*min(1,dt*14);i.y=Y0+gap*.02-i.l/2+.5}});
   E.t=gap/60;if(prop>36&&gap>50)win()},
  draw(){const q=lidU(),up=Y0-q+(str?sin(T*70)*.5:0),lo=Y0+(mode=='win'?sm(wt/1)*90:q*.05),dk=cl(q/45);
   // the morning outside
   g.save();wash('#9bdcf0');sun(74,24,7,'#ffb63d');disc(50,150,62,'#6fbf8b');ground(92,'#6fbf8b');[[20,30,5],[27,27,6.500],[34,30,5]].forEach(a=>disc(...a,'#fff'));sheep(30,93,1,T*6,0);sheep(62,93-abs(sin(T*3))*8,1,0,1);g.restore();dim(.5*(1-dk),()=>wash('#ff9d5c'));
   const L=VL-3,R=VR+3,m=50,e0=Y0-9-(mode=='win'?sm(wt/1)*130:0),e1=Y0-9+(mode=='win'?sm(wt/1)*130:0);
   I.filter(i=>i.set).forEach(i=>item(i,1));
   const lid=(y,ey,s)=>{g.beginPath();g.moveTo(L,s<0?VT-3:VB+3);g.lineTo(R,s<0?VT-3:VB+3);g.lineTo(R,ey);g.quadraticCurveTo(m,2*y-ey,L,ey);g.closePath()};
   g.fillStyle=mix(P.bg,P.sh,lerp(.25,1,dk));lid(up,e0,-1);g.fill();g.fillStyle=mix(P.bg,P.sh,lerp(.18,.8,dk));lid(lo,e1,1);g.fill();
   dim(.25+dk*.4,()=>{g.strokeStyle=mix(P.sh,'#ff9a8a',.35);g.lineWidth=.6;[-34,-12,14,38].forEach((x,i)=>{g.beginPath();g.moveTo(m+x,up-6);g.quadraticCurveTo(m+x+6,up-20,m+x-3,up-34);g.moveTo(m+x+2,up-18);g.quadraticCurveTo(m+x+8,up-24,m+x+9,up-34);g.stroke()})});
   g.strokeStyle=mix(P.bg,'#ffcf9a',lerp(.45,1,dk));g.lineWidth=1.200;g.beginPath();g.moveTo(L,e0);g.quadraticCurveTo(m,2*up-e0,R,e0);g.stroke();g.beginPath();g.moveTo(L,e1);g.quadraticCurveTo(m,2*lo-e1,R,e1);g.stroke();
   if(mode=='play'){dim(lerp(.32,1,cl(q/12)),()=>I.forEach(i=>i.set||i===h||item(i)));if(h)item(h)}},
  down(p){const b=I.filter(i=>!i.set&&near(p,i.x,i.y,12)).sort((a,b)=>hypot(a.x-p.x,a.y-p.y)-hypot(b.x-p.x,b.y-p.y))[0];if(b&&p.y>Y0+8){h=b;tick();return}if(p.y<Y0+16){hold={y:p.y,g:gap};tick()}},
  move(p){if(h){h.x=p.x;h.y=p.y}},
  up(){hold=null;if(h){const i=h;h=null;if(abs(i.x-50)<46&&i.y>Y0-gap-18&&i.y<Y0+14){if(i.k=='sheep'){i.sq=1;i.y=Y0-6;i.fly=.8;note(420,.35,.12,'triangle',0,300)}else if(i.l<=gap+.6&&i.l>prop){I.forEach(j=>j.set=0);i.set=1;prop=i.l;good(prop/6|0)}else bad()}}}}},

/* ======================= 31-40: the second night ======================= */

/* 31. One stroke again, bigger. Start from one of the two outer stars at the ends of
       the middle row: they are the only ones with an odd number of lines. */
strokeLevel([[50,46],[24,57],[76,57],[10,80],[38,77],[62,77],[90,80],[24,102],[50,109],[76,102]],[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7],[6,9],[7,8],[8,9],[4,5],[4,7],[5,9],[4,8],[5,8],[3,4],[5,6],[0,4],[0,5],[1,2],[7,9]]),

/* 32. As before, open eyes toggle what they look at, but each tap also turns that eye
       a quarter clockwise. Reading order: 4, 2, 2, 2, 1, 2, 2, 2. */
turnLevel(40,[1,0,1,3,0,0]),

/* 33. The light must pass through both diamonds before it reaches the eye.
       From the start tap mirrors 1, 3, 4, 6, 7, 8 of 9,
       counted along the rows from the top left. */
beamLevel({sr:1,mir:[15,33,23,25,13,1,18,35,6],bl:[30,36,2],gem:[20,21],eye:0,bits:328}),

/* 34. Five rings. Counting from the inside: the third drags the fifth, the fifth drags
       the first, the first drags the fourth, the fourth drags the second.
       So set them in that order: third, fifth, first, fourth, second. */
ringsLevel({Rd:[14,21,28,35,42],a:[4,9,5,2,7],M:[{0:1,3:-2},{1:1},{2:1,4:-1},{3:1,1:1},{4:1,0:1}],w:4.200,r:8}),

/* 35. A sliding picture. Tap a tile next to the gap to move it. Tiles by place, row by
       row 1-9: 5 4 1 2 5 6 9 8 7 4 1 2 5 8 9. */
()=>{const X=8,Y=18,z=28;let a=[...'632018475'].map(Number),ok=0;const pos=a.map((v,i)=>({v,x:i%3,y:i/3|0}));E.x=50;E.y=60;E.r=29;
 return{own:1,noZ:1,get a(){return a},step(dt){pos.forEach(t=>{const i=a.indexOf(t.v);t.x+=(i%3-t.x)*min(1,dt*18);t.y+=((i/3|0)-t.y)*min(1,dt*18)});ok=a.every((v,i)=>v==i)?ok+dt:0;if(ok>.8){E.o=1;win()}},
  draw(){const im=picture(),s=im.width/84;box(X-3,Y-3,90,90,5,P.ink);pos.forEach(t=>{if(t.v==8&&!ok)return;dim(t.v==8?ok*1.500:1,()=>{const q=ok?max(0,.5-ok):.5;g.save();g.beginPath();g.roundRect(X+t.x*z+q,Y+t.y*z+q,z-2*q,z-2*q,q*6);g.clip();g.drawImage(im,t.v%3*28*s,(t.v/3|0)*28*s,28*s,28*s,X+t.x*z,Y+t.y*z,z,z);g.restore()})})},
  down(p){const c=Math.floor((p.x-X)/z),r=Math.floor((p.y-Y)/z);if(c<0||r<0||c>2||r>2||ok)return;const i=r*3+c,b=a.indexOf(8);if(abs(b%3-c)+abs((b/3|0)-r)!=1)return note(150,.1,.1);[a[b],a[i]]=[a[i],a[b]];tick()}}},

/* 36. Balance by distance: pips times distance from the middle must match on both
       sides. Hooks from left to right: 1, 10, 9, 4, 2, 8 (or a mirror of it). */
()=>{E.y=26;E.r=14;const Wt=[4,10,1,9,2,8],I=Wt.map((w,i)=>({w,h:0,x:12.500+i*15,y:108,hx:12.500+i*15,hy:108,r:4.200+Math.sqrt(w)*.95})),hk=[-3,-2,-1,1,2,3];let th=0,vt=0,h=null,ok=0;const at=k=>({x:50+k*13.500*cos(th),y:44+k*13.500*sin(th)});
 return{I,at,hk,step(dt){const d=I.reduce((a,i)=>a+(i===h?0:i.h*i.w),0),q=cl(d*.011,-.24,.24);vt+=(q-th)*60*dt-vt*7*dt;th+=vt*dt;E.rot=th;I.forEach(i=>{if(i===h)return;if(!i.h)return homeStep(i,dt);const a=at(i.h);i.x+=(a.x-i.x)*min(1,dt*18);i.y+=(a.y+20-i.y)*min(1,dt*18)});const on=I.filter(i=>i.h&&i!==h).length;E.t=on/6*(1-min(1,abs(d)/14))*.8;ok=on==6&&!d&&abs(th)<.02?ok+dt:0;if(ok>.5)win()},
  back(){line(50,44,50,96,3,P.ink);poly([[36,97],[64,97],[53,88],[47,88]],P.ink);line(VL-1,97,VR+1,97,1.300,P.ink);const a=at(-3.400),b=at(3.400);line(a.x,a.y,b.x,b.y,3.200,P.ink);hk.forEach(k=>{const q=at(k),i=I.find(i=>i.h==k&&i!==h);line(q.x,q.y,q.x,q.y+(i?20-i.r:9),.8,P.ink);if(!i)ringAt(q.x,q.y+11,2,.9,P.ink)})},
  draw(){[...I].sort((a,b)=>(a===h)-(b===h)).forEach(i=>{disc(i.x,i.y,i.r,P.acc);const c=i.w<4?i.w:i.w<5?2:3;for(let k=0;k<i.w;k++){const r=k/c|0,m=min(c,i.w-r*c),R=Math.ceil(i.w/c);disc(i.x+(k%c-(m-1)/2)*2.300,i.y+(r-(R-1)/2)*2.100,.75,P.ink)}})},
  down(p){h=I.map(i=>[hypot(p.x-i.x,p.y-i.y),i]).sort((a,b)=>a[0]-b[0])[0];h=h[0]<10?h[1]:null;if(h){tick();h.h=0}},move(p){if(h){h.x=p.x;h.y=p.y}},
  up(){if(!h)return;if(h.y<92){const k=hk.map(k=>[abs(at(k).x-h.x),k]).sort((a,b)=>a[0]-b[0])[0];if(k[0]<9){const o=I.find(i=>i!==h&&i.h==k[1]);if(o)o.h=0;h.h=k[1];note(120+90/h.w,.2,.14,'triangle')}}h=null}}},

/* 37. The rolling room, harder. Right, left x5, right x2, left x5 (a quarter turn each). */
roomLevel({w:[48,7,17,10,27,39,41,38,45,4,2,30,47],s:0,t:13}),

/* 38. The two halves, harder. Swipes: right, down, down, right, right, up, right, up,
       right, up, left, up, left, left, up. */
halvesLevel({w:[43,45,24,27,8,16,39,30,33,18,7,35],L:21,Q:4}),

/* 39. Counting lashes on a bigger grid. Awake, left to right: row 1: 1 2 3; row 2: 3; row 3: 1; row 4: 1 2 3 4; row 5: 3. */
lashLevel(4,5,'13223522254324322433'),

/* 40. All three together. Merge the clouds and rain on the plant; strike the match and
       light the candle, keeping the cloud off it. Water plus light makes the plant grow
       until it tickles the eye. */
()=>{const G=104;E.x=74;E.y=27;E.r=14;const pl={x:74,y:88,r:.8,w:0,g:0},cd={x:42,y:80,h:24,on:0,o:0},C=[{x:22,y:22,m:1},{x:46,y:14,m:1},{x:20,y:46,m:1}],m=Match(15,74),B=Box(m,4,88,24,16,6.500);let h=null,rt=0;const D=Drops(d=>abs(d.x-pl.x)<10&&d.y>pl.y-3?(pl.w=min(1,pl.w+.013),1):abs(d.x-cd.x)<6&&d.y>cd.y-4?(cd.on&&(cd.on=0,fizz()),1):d.y>G);
 return{C,m,pl,cd,B,step(dt){B.step(dt);D.step(dt);if(m.lit&&near(m,cd.x,cd.y-3.500,5)&&!cd.on){cd.on=1;good(3)}cd.o+=(cd.on-cd.o)*min(1,dt*8);C.forEach(c=>{if(c.m>2){rt-=dt;while(rt<0){rt+=.035;D.add(c.x+(random()-.5)*16,c.y+6,0,30)}}});if(pl.w>.95&&cd.on)pl.g=min(1,pl.g+dt*.3);pl.r=lerp(.8,1.620,sm(pl.g));E.t=pl.g>.75?(pl.g-.75)*4:0;E.rot=pl.g>.7?sin(T*22)*.06:0;if(pl.g>=1)win()},
  back(){ground(G,P.sh)},draw(){D.draw();if(cd.on)dim(.08,()=>disc(cd.x,cd.y-6,52,'#ffd9a0'));plant({x:pl.x,y:G-16.300*pl.r,r:pl.r,o:cl(pl.w*.45+pl.g*.6),petal:'#ff8fb1',pot:'#e0703f',core:'#ffd23f',lx:E.lx,ly:E.ly});candle({x:cd.x,y:cd.y,h:cd.h,w:11,o:cd.o,wax:'#ff9d9a',fl:'#ffb04a',lx:E.lx,ly:E.ly});B.draw();C.forEach(c=>cloudAt(c.x,c.y,4.200+c.m*1.800,mix('#ffffff','#7a8bb0',(c.m-1)/2)))},
  down(p){if(m.hit(p))return m.down(p);h=grab(C,p,14);if(h){h.dx=h.x-p.x;h.dy=h.y-p.y;tick()}},
  move(p,dt){if(m.held)return B.move(p,dt);if(!h)return;h.x=cl(p.x+h.dx,VL+6,VR-6);h.y=cl(p.y+h.dy,VT+12,62);const o=C.find(c=>c!==h&&hypot(c.x-h.x,c.y-h.y)<13);if(o){h.m+=o.m;C.splice(C.indexOf(o),1);good(h.m*2)}},up(){m.up();h=null}}}
];

/* ---------- level 18 picture ---------- */
let picC=null;function picture(){const k=min(24,S*dpr);if(picS===k)return picC;picS=k;picC=document.createElement('canvas');picC.width=picC.height=Math.ceil(84*k);const og=g;g=picC.getContext('2d');g.scale(k,k);
 g.fillStyle=PAL[18][0];g.fillRect(0,0,84,84);sun(72,12,6.500,'#ff9d2e');[[8,13,5],[15,10,6.500],[22,13,5]].forEach(a=>disc(...a,'#fff'));
 g.fillStyle='#3f9c78';g.beginPath();g.moveTo(0,68);g.quadraticCurveTo(20,56,42,68);g.quadraticCurveTo(64,78,84,64);g.lineTo(84,84);g.lineTo(0,84);g.fill();
 for(let i=0;i<5;i++)disc(9+cos(i*TAU/5)*3,74+sin(i*TAU/5)*3,2.200,'#fff');disc(9,74,2,'#e4572e');line(9,80,9,84,1,'#23604a');sheep(73,80,.95,1,0);
 eye({x:42,y:42,r:29,o:1,iris:PAL[17][4],pup:PAL[18][0],lid:PAL[17][1],lash:PAL[17][2],shadow:0});g=og;return picC}

/* ---------- level 20 ends asleep, and leads into the dreams ---------- */
function sleep(){if(mode!=='play')return;mode='sleep';wt=0;E.t=0;[7,5,3,2,0].forEach((i,k)=>note(scale(i+2),1.1,.09,'sine',k*.32));save.max=max(save.max,20);save.cur=20;store()}

register({id:'eye',key:'half-asleep',hash:'level',title:'Half asleep',pal:EYE_PAL,levels:EYE_LEVELS,start:{},
 menu:{bg:NIGHT,sh:'#4b3d82',ink:'#d3c8f6',acc:'#ff7a66',iris:'#ff7a66'},
 hero:eye,core:e=>({x:e.x,y:e.y,r:e.r*.27}),
 // a moon that sets, a sun that rises, then rings that will not keep still
 backdrop(){const c=mix(P.bg,P.sh,.42),m=lv.moonLike?0:n;if(m>=30){const q=(m-30)/9;if(q>.45)stars((q-.45)*1.800);disc(lerp(VL+14,VR-14,q),lerp(40,22,sin(q*PI)),15,c);for(let i=0;i<4;i++){const x=VL-20+((i*47+T*1.200*(1+i*.3))%(VR-VL+40));cloudAt(x,26+i*21,6+i%2*3,mix(P.bg,P.sh,.26))}return}if(m<10){const k=m/9;stars(1-k*.6);if(m==4||m==6)return;const x=lerp(VR-20,VL+18,k),y=lerp(VT+30,VB+6,k*k);disc(x,y,17,c);disc(x-5,y-4,3.500,mix(c,P.bg,.5));disc(x+6,y+4,2.300,mix(c,P.bg,.5));disc(x+2,y-9,1.700,mix(c,P.bg,.5))}
  else if(m<20)disc(50,lerp(VB+50,VB-6,(m-10)/8),64,c);
  else{const M=max(VR-VL,VB-VT)*.62,st=17;for(let R=M-(RM?0:(T*1.600)%(st*2)),i=0;R>4;R-=st,i++){g.fillStyle=mix(P.bg,P.sh,i%2?0:.24);g.beginPath();for(let a=0;a<=60;a++){const t=a/60*TAU,q=R*(1+.045*sin(t*5+T*.35+R*.05));g.lineTo(50+q*cos(t),60+q*sin(t))}g.fill()}}},
 // z's drift up while it is asleep
 over(){if((lv.noZ&&mode!='sleep')||mode=='win')return;const a=cl(1-E.o*5)*(mode=='sleep'?cl(wt-1):1);if(a>0)for(let k=0;k<3;k++){const q=(T*.3+k/3)%1;zee(E.x+E.r*(.85+q*.7)+sin(q*7),E.y-E.r*(.75+q*.95),E.r*(.1+q*.13),P.ink,a*sin(q*PI)*.85)}},
 icon(x,y,done){eye({x,y,r:7.500,o:done?1:.55,lx:(ptr.x-x)/60,ly:(ptr.y-y)/60,iris:'#ff7a66',pup:NIGHT,lid:'#6a58b0',lash:'#d3c8f6',shadow:0})},
 mini(i,x,y,r,o,lit){const p=EYE_PAL[i],d=max(30,hypot(ptr.x-x,ptr.y-y));eye({x,y,r,o:o*.95,lx:(ptr.x-x)/d,ly:(ptr.y-y)/d,iris:p[4],pup:NIGHT,lid:mix(p[1],p[0],.35),lash:lit?P.ink:P.sh,shadow:0})}});
