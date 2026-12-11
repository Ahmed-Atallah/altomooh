/* ALTOMOOH — house3d.js
   A dependency-free 3D brick-house renderer (Canvas 2D, perspective projection, painter's algorithm).
   One brick = one 5-minute focus block. The plan below is the whole house, in build order. */
(()=>{'use strict';
const BH=.5,BT=.5,BASE=.22,COURSES=8,WX=8,WZ=6;

/* ---------- Plan: every brick in build order ---------- */
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const WALLS=[
 {id:'F',axis:'x',fixed:2.75,a:-4,b:4},
 {id:'R',axis:'z',fixed:3.75,a:-2.5,b:2.5},
 {id:'B',axis:'x',fixed:-2.75,a:-4,b:4,rev:true},
 {id:'L',axis:'z',fixed:-3.75,a:-2.5,b:2.5,rev:true}
];
const OPEN={
 F:[{k:'door',a:-.8,b:.8,c0:0,c1:4},{k:'win',a:-3.3,b:-1.9,c0:3,c1:5},{k:'win',a:1.9,b:3.3,c0:3,c1:5}],
 B:[{k:'win',a:-.7,b:.7,c0:3,c1:5}],
 R:[{k:'win',a:-1,b:1,c0:3,c1:5}],
 L:[{k:'win',a:-1,b:1,c0:3,c1:5}]
};
function pieces(a,b,odd){const o=[];let c=a;if(odd){o.push([a,a+.5]);c=a+.5;}while(c+1<=b+1e-6){o.push([c,c+1]);c+=1;}if(b-c>1e-6)o.push([c,b]);return o;}
function clip(p,q,ops,j){let seg=[[p,q]];for(const op of ops){if(j<op.c0||j>op.c1)continue;const nx=[];for(const[s,e]of seg){if(e<=op.a||s>=op.b){nx.push([s,e]);continue;}if(s<op.a)nx.push([s,op.a]);if(e>op.b)nx.push([op.b,e]);}seg=nx;}return seg.filter(([s,e])=>e-s>=.24);}

const PLAN=[];
function add(b){b.i=PLAN.length;PLAN.push(b);return b;}
// walls, course by course, walking around the house
for(let j=0;j<COURSES;j++){
 const y=BASE+BH*(j+.5);
 for(const w of WALLS){
  let ps=pieces(w.a,w.b,j%2===1),out=[];
  for(const[p,q]of ps)for(const[s,e]of clip(p,q,OPEN[w.id]||[],j))out.push([s,e]);
  out.sort((m,n)=>w.rev?n[0]-m[0]:m[0]-n[0]);
  for(const[s,e]of out){const m=(s+e)/2,l=e-s;
   add(w.axis==='x'?{c:[m,y,w.fixed],s:[l,BH,BT],k:'wall',w:w.id,j}:{c:[w.fixed,y,m],s:[BT,BH,l],k:'wall',w:w.id,j});}
 }
}
// gables on the two short walls
const GW=[5,4,3,2,1];
for(let k=0;k<GW.length;k++){
 const y=BASE+BH*(COURSES+k+.5),n=GW[k];
 for(const[wid,x]of[['R',3.75],['L',-3.75]])for(let i=0;i<n;i++){add({c:[x,y,-n/2+i+.5],s:[BT,BH,1],k:'wall',w:wid,j:COURSES+k});}
}
// roof tiles, eaves upward, both slopes alternating
const yE=BASE+BH*COURSES,yR=yE+BH*GW.length,EZ=3.4,EY=yE-.1,RY=yR+.15;
const TH=Math.atan2(RY-EY,EZ),SL=Math.hypot(EZ,RY-EY),ROWS=5,COLS=4,TW=9/COLS,TLEN=SL/ROWS+.07,TTH=.14;
for(let r=0;r<ROWS;r++)for(const side of[1,-1])for(let c=0;c<COLS;c++){
 const s=(r+.5)/ROWS,z=side*EZ*(1-s),y=EY+(RY-EY)*s,x=-4.5+TW*(c+.5);
 const nz=Math.sin(TH)*side*TTH/2,ny=Math.cos(TH)*TTH/2;
 add({c:[x,y+ny,z+nz],s:[TW-.04,TTH,TLEN],rx:side*TH,k:'roof',w:side>0?'F':'B',j:r,bias:-1.1});
}
// chimney
for(let j=0;j<6;j++){const y=5.4+BH*(j+.5);
 if(j%2===0){add({c:[2.4,y,-1.45],s:[1,BH,BT],k:'chim',j});add({c:[2.4,y,-.95],s:[1,BH,BT],k:'chim',j});}
 else{add({c:[1.9,y,-1.2],s:[BT,BH,1],k:'chim',j});add({c:[2.9,y,-1.2],s:[BT,BH,1],k:'chim',j});}
}
const TOTAL=PLAN.length;

/* ---------- Geometry helpers ---------- */
const CORNERS=[];for(let ix=0;ix<2;ix++)for(let iy=0;iy<2;iy++)for(let iz=0;iz<2;iz++)CORNERS.push([ix?1:-1,iy?1:-1,iz?1:-1]);
const FACES=[{v:[4,5,7,6],n:[1,0,0]},{v:[0,1,3,2],n:[-1,0,0]},{v:[2,3,7,6],n:[0,1,0]},{v:[1,5,7,3],n:[0,0,1]},{v:[0,4,6,2],n:[0,0,-1]}];
// orient every face counter-clockwise when seen from outside, so one screen-space test culls back faces
FACES.forEach(f=>{const P=f.v.map(i=>CORNERS[i]),a=[P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]],b=[P[2][0]-P[0][0],P[2][1]-P[0][1],P[2][2]-P[0][2]],c=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];if(c[0]*f.n[0]+c[1]*f.n[1]+c[2]*f.n[2]<0)f.v.reverse();});
function prep(b){const rx=b.rx||0,cs=Math.cos(rx),sn=Math.sin(rx),h=b.s.map(v=>v/2);
 b.off=CORNERS.map(([x,y,z])=>{const px=x*h[0],py=y*h[1],pz=z*h[2];return[px,py*cs-pz*sn,py*sn+pz*cs];});
 b.nrm=FACES.map(f=>{const[x,y,z]=f.n;return[x,y*cs-z*sn,y*sn+z*cs];});return b;}
PLAN.forEach(prep);
// decor (free): door, windows, foundation. Each appears once the surrounding wall is built.
function reqFor(wid,c1){let m=0;for(const b of PLAN)if(b.w===wid&&b.k==='wall'&&b.j<=c1+1)m=Math.max(m,b.i+1);return m;}
const DECOR=[];
function dbox(o){DECOR.push(prep(o));return o;}
dbox({c:[0,.11,0],s:[8.7,.22,6.7],col:'#4a4f58',k:'slab',req:0});
dbox({c:[0,.06,3.55],s:[2.6,.12,.9],col:'#5c626c',k:'step',req:0});
{const d=OPEN.F[0],yc=BASE+BH*(d.c1+1)/2,hh=BH*(d.c1+1);
 dbox({c:[0,yc,2.78],s:[d.b-d.a,hh,.16],col:'#2d2119',k:'door',req:reqFor('F',d.c1)});
 dbox({c:[.5,yc,2.9],s:[.1,.1,.06],col:'#E6BD72',k:'knob',req:reqFor('F',d.c1)});}
for(const w of WALLS)for(const o of OPEN[w.id]||[]){if(o.k!=='win')continue;
 const yc=BASE+BH*(o.c0+o.c1+1)/2,hh=BH*(o.c1-o.c0+1),m=(o.a+o.b)/2,l=o.b-o.a,req=reqFor(w.id,o.c1);
 const c=w.axis==='x'?[m,yc,w.fixed]:[w.fixed,yc,m],s=w.axis==='x'?[l,hh,.14]:[.14,hh,l];
 dbox({c,s,col:'#23303d',k:'glass',req,lit:true});
}

/* ---------- Palettes ---------- */
const PAL=[
 {wall:[14,30,41],roof:[220,9,21],name:'Terracotta'},
 {wall:[36,26,60],roof:[24,18,26],name:'Sandstone'},
 {wall:[42,10,77],roof:[215,9,23],name:'Limestone'},
 {wall:[218,7,27],roof:[41,58,48],name:'Charcoal'},
 {wall:[8,20,52],roof:[205,8,25],name:'Rose clay'}
];
function hsl(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return[f(0)*255,f(8)*255,f(4)*255];}
function hex(c){const n=parseInt(c.slice(1),16);return[n>>16&255,n>>8&255,n&255];}

/* ---------- View ---------- */
const LIGHT=(()=>{const v=[-.55,.85,.62],m=Math.hypot(...v);return v.map(x=>x/m);})();
function HouseView(canvas,opt={}){
 const o=Object.assign({interactive:true,auto:true,style:0,zoom:1,yaw:-.62,pitch:.44},opt);
 const ctx=canvas.getContext('2d');
 let W=0,H=0,dpr=1,built=0,shown=0,preview=false,run=false,raf=0,last=0,idle=0,drag=null,pts=new Map(),pinch=0;
 let yaw=o.yaw,pitch=o.pitch,zoom=o.zoom,style=o.style,auto=o.auto,t0=performance.now(),inView=true,t=0;
 const anim=new Map(),rnd=mulberry(7),jit=PLAN.map(()=>rnd()*12-6);
 let pal=PAL[style%PAL.length],wallRGB=[],roofRGB=[];
 function recolor(){pal=PAL[style%PAL.length];wallRGB=PLAN.map((b,i)=>b.k==='roof'?hsl(pal.roof[0],pal.roof[1],pal.roof[2]+jit[i]*.35):b.k==='chim'?hsl(14,28,30+jit[i]*.4):hsl(pal.wall[0]+jit[i]*.12,pal.wall[1],pal.wall[2]+jit[i]*.5));}
 recolor();
 function resize(){const r=canvas.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=Math.max(2,r.width);H=Math.max(2,r.height);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);}
 const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
 const io='IntersectionObserver'in window?new IntersectionObserver(e=>{inView=e[0].isIntersecting;if(inView)kick();}):null;io&&io.observe(canvas);

 function cam(){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),D=20.5/zoom,f=Math.min(W,H*1.35)*1.12*zoom;
  return{cy,sy,cp,sp,D,f,tx:0,ty:2.5,tz:0};}
 let C;
 function proj(x,y,z){x-=C.tx;y-=C.ty;z-=C.tz;const x1=x*C.cy+z*C.sy,z1=-x*C.sy+z*C.cy,y2=y*C.cp-z1*C.sp,z2=y*C.sp+z1*C.cp,d=C.D-z2,k=C.f/d;return[W/2+x1*k,H*.55-y2*k,d,k];}
 const sh=(rgb,s,nl)=>{const w=nl>.55?(nl-.55)*.34:0,c=nl<.25?(.25-nl)*.5:0;return`rgb(${Math.min(255,rgb[0]*s*(1+w)*(1-c*.25))|0},${Math.min(255,rgb[1]*s*(1+w*.55)*(1-c*.1))|0},${Math.min(255,rgb[2]*s*(1-w*.5)*(1+c*.35))|0})`};

 function horizon(){return H*.55-C.f*Math.tan(pitch);}
 // Studio backdrop: deep graphite with a faint aurum halo behind the model (no cartoon sky/landscape)
 function sky(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#07090d');g.addColorStop(.6,'#0d1118');g.addColorStop(1,'#141a24');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const hg=ctx.createRadialGradient(W/2,H*.46,0,W/2,H*.46,Math.max(W,H)*.62);hg.addColorStop(0,'rgba(230,189,114,.16)');hg.addColorStop(.45,'rgba(230,189,114,.05)');hg.addColorStop(1,'rgba(230,189,114,0)');ctx.fillStyle=hg;ctx.fillRect(0,0,W,H);}
 // Circular display plinth with a gold hairline rim and measured rings
 function disc(y,r,n){const p=[];for(let i=0;i<n;i++){const a=i/n*6.2832;p.push(proj(Math.cos(a)*r,y,Math.sin(a)*r));}return p;}
 function poly(p){ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();}
 function ground(){const R=6.2,top=disc(0,R,72),bot=disc(-.55,R,72),ctr=proj(0,0,0);
  // soft glow under the plinth
  const gl=ctx.createRadialGradient(ctr[0],ctr[1]+top[0][3]*.8,0,ctr[0],ctr[1]+top[0][3]*.8,R*ctr[3]*1.5);gl.addColorStop(0,'rgba(230,189,114,.14)');gl.addColorStop(1,'rgba(230,189,114,0)');ctx.fillStyle=gl;ctx.fillRect(0,0,W,H);
  // side (thickness): join bottom and top silhouette
  ctx.fillStyle='#0a0d12';poly(bot);ctx.fill();
  const g=ctx.createRadialGradient(ctr[0],ctr[1],0,ctr[0],ctr[1],R*ctr[3]);g.addColorStop(0,'#2a2f38');g.addColorStop(.7,'#1b1f27');g.addColorStop(1,'#12151b');
  // thickness band: fill quads for the visible half
  for(let i=0;i<72;i++){const a=top[i],b=top[(i+1)%72],c=bot[(i+1)%72],d=bot[i];if(a[1]+b[1]<2*ctr[1])continue;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fillStyle='rgb('+(16+((i*3)%7))+','+(19+((i*3)%7))+','+(25+((i*3)%7))+')';ctx.fill();}
  ctx.fillStyle=g;poly(top);ctx.fill();
  ctx.strokeStyle='rgba(230,189,114,.55)';ctx.lineWidth=1.2;poly(top);ctx.stroke();
  for(const r of[5.2,4.7]){ctx.strokeStyle=r>5?'rgba(230,189,114,.16)':'rgba(255,255,255,.06)';ctx.lineWidth=1;poly(disc(0,r,72));ctx.stroke();}
  // compass ticks
  ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=1;for(let i=0;i<24;i++){const a=i/24*6.2832,r0=R-.5,r1=R-(i%6===0?.05:.28);const p0=proj(Math.cos(a)*r0,0,Math.sin(a)*r0),p1=proj(Math.cos(a)*r1,0,Math.sin(a)*r1);ctx.beginPath();ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p1[0],p1[1]);ctx.stroke();}}
 function shadow(h){const sx=-LIGHT[0]/LIGHT[1]*h,sz=-LIGHT[2]/LIGHT[1]*h,P=[];for(const[x,z]of[[-4.3,-3.3],[4.3,-3.3],[4.3,3.3],[-4.3,3.3]]){P.push(proj(x,0,z));P.push(proj(x+sx,0,z+sz));}
  P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];for(const p of P){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p);}for(const p of P.slice().reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p);}
  const hull=lo.slice(0,-1).concat(up.slice(0,-1));ctx.beginPath();hull.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle='rgba(0,0,0,.45)';ctx.fill();}

 function faceList(b,col,dy,items,alpha,ghost){
  const cx=b.c[0],cy=b.c[1]+dy,cz=b.c[2],P=b.off.map(p=>proj(cx+p[0],cy+p[1],cz+p[2]));
  for(let f=0;f<5;f++){const F=FACES[f],n=b.nrm[f];const v0=P[F.v[0]];
   // back-face test in view space using projected winding
   const a=P[F.v[0]],bb=P[F.v[1]],c=P[F.v[2]],area=(bb[0]-a[0])*(c[1]-a[1])-(bb[1]-a[1])*(c[0]-a[0]);
   if(area>=0)continue;
   let d=0;for(const i of F.v)d+=P[i][2];d/=4;
   const nl=Math.max(0,n[0]*LIGHT[0]+n[1]*LIGHT[1]+n[2]*LIGHT[2]);
   const ao=.88+.16*Math.min(1,Math.max(0,b.c[1]-.2)/5.2);items.push({d:d+(b.bias||0),P:F.v.map(i=>P[i]),col,s:(.40+.62*nl+(f===2?.08:0))*ao,nl,f,a:alpha,g:ghost,b});}
 }
 function render(now){
  C=cam();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.lineJoin='round';sky();ground();
  const total=TOTAL,vis=preview?total:Math.min(total,shown|0);
  shadow((2+4.6*Math.min(1,(vis+30)/total))*.42);
  {const c0=proj(0,0,0),r=c0[3]*5.4,g=ctx.createRadialGradient(c0[0],c0[1],r*.2,c0[0],c0[1],r);g.addColorStop(0,'rgba(0,0,0,.38)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.translate(c0[0],c0[1]);ctx.scale(1,.42);ctx.translate(-c0[0],-c0[1]);ctx.fillStyle=g;ctx.fillRect(c0[0]-r,c0[1]-r,r*2,r*2);ctx.restore();}
  const items=[];
  for(const b of DECOR){if(!(preview||vis>=b.req))continue;const rgb=b.k==='glass'?(vis>=total?[255,206,120]:hex(b.col)):hex(b.col);
   faceList(b,rgb,0,items,1,false);}
  let latest=-1;
  for(let i=0;i<vis;i++){const b=PLAN[i];let dy=0,al=1;const a=anim.get(i);
   if(a){const p=(now-a)/650;if(p<0)continue;if(p<1){dy=(1-p)*(1-p)*2.4;al=Math.min(1,p*3);}else anim.delete(i);}
   faceList(b,wallRGB[i],dy,items,al,false);latest=i;}
  if(!preview&&vis<total){ // blueprint of the next layer
   for(let i=vis;i<Math.min(total,vis+26);i++)faceList(PLAN[i],null,0,items,.055,true);}
  const spr=[];
  const all=items.concat(spr.map(s=>({sp:s,d:s.d})));
  all.sort((a,b)=>b.d-a.d);
  for(const it of all){
   if(it.sp){const s=it.sp,g=ctx.createRadialGradient(s.x-s.r*.3,s.y-s.r*.5,s.r*.1,s.x,s.y,s.r);const cols=[['#6f9a5c','#315a3a'],['#5b8a52','#25472f'],['#8cae6a','#44683d']][s.c];g.addColorStop(0,cols[0]);g.addColorStop(1,cols[1]);
    ctx.strokeStyle='#4a3626';ctx.lineWidth=Math.max(1.5,s.r*.12);ctx.beginPath();ctx.moveTo(s.x,s.y+s.r*.4);ctx.lineTo(s.x,s.y+s.r*1.15);ctx.stroke();ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill();continue;}
   ctx.beginPath();it.P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
   if(it.g){ctx.strokeStyle='rgba(240,200,130,'+it.a+')';ctx.lineWidth=1;ctx.stroke();continue;}
   ctx.globalAlpha=it.a;ctx.fillStyle=sh(it.col,it.s,it.nl);ctx.fill();
   ctx.strokeStyle='rgba(0,0,0,.30)';ctx.lineWidth=Math.max(.5,it.P[0][3]*.026);ctx.stroke();ctx.globalAlpha=1;
   if(it.b&&it.a>=1&&(it.b.k==='glass'||it.b.k==='door')){const B=it.b,thinZ=B.s[2]<B.s[0],big=thinZ?(it.f===3||it.f===4):(it.f===0||it.f===1);
    if(big){const p=it.P,mx=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],m01=mx(p[0],p[1]),m12=mx(p[1],p[2]),m23=mx(p[2],p[3]),m30=mx(p[3],p[0]),lw=Math.max(.8,p[0][3]*.045);
     if(B.k==='glass'){ // glass: sky reflection sheen, mullions, stone sill
      ctx.save();ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.clip();
      const gx=ctx.createLinearGradient(p[0][0],p[0][1],p[2][0],p[2][1]);const lit=vis>=total;gx.addColorStop(0,lit?'rgba(255,214,140,.55)':'rgba(150,185,215,.34)');gx.addColorStop(.5,lit?'rgba(255,190,100,.18)':'rgba(120,150,180,.06)');gx.addColorStop(1,'rgba(0,0,0,.25)');ctx.fillStyle=gx;ctx.fillRect(Math.min(p[0][0],p[2][0])-4,Math.min(p[0][1],p[2][1])-4,Math.abs(p[2][0]-p[0][0])+8,Math.abs(p[2][1]-p[0][1])+8);ctx.restore();
      ctx.strokeStyle='rgba(18,14,10,.85)';ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(m01[0],m01[1]);ctx.lineTo(m23[0],m23[1]);ctx.moveTo(m12[0],m12[1]);ctx.lineTo(m30[0],m30[1]);ctx.stroke();
      ctx.strokeStyle='rgba(230,189,114,.55)';ctx.lineWidth=lw*1.2;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.stroke();
     }else{ // door: two inset panels
      const k=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],pa=[.14,.52,.86];ctx.strokeStyle='rgba(255,230,190,.16)';ctx.lineWidth=lw;
      for(const[u0,u1,v0,v1]of[[.16,.84,.1,.45],[.16,.84,.55,.92]]){const A=k(k(p[0],p[1],u0),k(p[3],p[2],u0),v0),Bq=k(k(p[0],p[1],u1),k(p[3],p[2],u1),v0),Cc=k(k(p[0],p[1],u1),k(p[3],p[2],u1),v1),D=k(k(p[0],p[1],u0),k(p[3],p[2],u0),v1);ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(Bq[0],Bq[1]);ctx.lineTo(Cc[0],Cc[1]);ctx.lineTo(D[0],D[1]);ctx.closePath();ctx.stroke();}}}}

   if(!preview&&it.b&&it.b.i===latest&&vis<total){const pulse=.35+.25*Math.sin(now/260);ctx.fillStyle='rgba(255,208,120,'+pulse+')';ctx.fill();ctx.strokeStyle='rgba(255,226,160,.95)';ctx.lineWidth=1.6;ctx.stroke();}
  }
  { // soft vignette for depth
   const vg=ctx.createRadialGradient(W/2,H*.5,Math.min(W,H)*.35,W/2,H*.5,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.38)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);}
  if(vis>=total){ // warm light spilling from the windows onto the plinth
   {const c0=proj(0,0,3.4),r=c0[3]*3.6,g=ctx.createRadialGradient(c0[0],c0[1],0,c0[0],c0[1],r);g.addColorStop(0,'rgba(255,200,120,.30)');g.addColorStop(1,'rgba(255,200,120,0)');ctx.save();ctx.translate(c0[0],c0[1]);ctx.scale(1,.4);ctx.translate(-c0[0],-c0[1]);ctx.fillStyle=g;ctx.fillRect(c0[0]-r,c0[1]-r,r*2,r*2);ctx.restore();}
   const g=ctx.createRadialGradient(W/2,H*.62,0,W/2,H*.62,Math.min(W,H)*.6);g.addColorStop(0,'rgba(255,200,120,.10)');g.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
 }
 function frame(now){raf=0;if(!run)return;const dt=Math.min(.05,(now-(last||now))/1000);last=now;t+=dt;
  if(shown<built){shown=Math.min(built,shown+dt*(built-shown>8?40:4));}
  else if(shown>built)shown=built;
  idle+=dt;if(auto&&!drag&&idle>1.6)yaw+=dt*.16;
  render(now);if(inView&&!document.hidden)raf=requestAnimationFrame(frame);else run=false;}
 function kick(){if(!run){run=true;last=0;}if(!raf&&inView)raf=requestAnimationFrame(frame);}

 function setBuilt(n,animate){n=Math.max(0,Math.min(TOTAL,n|0));if(n>built&&animate!==false){const now=performance.now();let k=0;for(let i=Math.max(built,n-14);i<n;i++)anim.set(i,now+k++*170);shown=n;}else{shown=n;}
  built=n;if(animate===false)shown=n;kick();}
 if(o.interactive){
  canvas.style.touchAction='none';canvas.style.cursor='grab';
  canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);drag={x:e.clientX,y:e.clientY};idle=0;canvas.style.cursor='grabbing';if(pts.size===2){const[a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);}});
  canvas.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);idle=0;
   if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=Math.max(.6,Math.min(1.7,zoom*d/pinch));pinch=d;}
   else if(drag){yaw-=(e.clientX-drag.x)*.008;pitch=Math.max(.18,Math.min(1.15,pitch+(e.clientY-drag.y)*.005));drag={x:e.clientX,y:e.clientY};}kick();});
  const up=e=>{pts.delete(e.pointerId);pinch=0;if(!pts.size){drag=null;canvas.style.cursor='grab';}else{const[p]=[...pts.values()];drag={x:p[0],y:p[1]};}};
  canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.6,Math.min(1.7,zoom*Math.exp(-e.deltaY*.0012)));idle=0;kick();},{passive:false});
  canvas.addEventListener('dblclick',()=>api.reset());
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick();});
 const api={setBuilt,get built(){return built;},setPreview(v){preview=!!v;kick();},setStyle(i){style=i;recolor();kick();},setAuto(v){auto=!!v;idle=0;},get auto(){return auto;},
  reset(){yaw=o.yaw;pitch=o.pitch;zoom=o.zoom;idle=0;kick();},kick,resize,destroy(){run=false;cancelAnimationFrame(raf);ro.disconnect();io&&io.disconnect();}};
 kick();return api;
}
HouseView.TOTAL=TOTAL;HouseView.PALETTES=PAL.map(p=>p.name);
window.HouseView=HouseView;
})();
