/* Πόλη του Φωτός: δικό της σκηνικό. Τρεις πλατείες: διάδοση (φάρος, σκιά), ανάκλαση (καθρέφτες), διάθλαση (πρίσμα, νερό).
   Όλη η στατική γεωμετρία ενώνεται σε 3 πλέγματα, για να τρέχει άνετα σε κινητό. Οι γωνίες των ακτίνων υπολογίζονται με τους πραγματικούς νόμους. */
(function(){
const RB=[0xff3b3b,0xff8a2a,0xffe03a,0x4dff6a,0x35d6ff,0x4a6bff,0xb04dff],TINT={lg1:0xffc84a,lg2:0x6fd8ff,lg3:0xff7ad0};
window.LIGHTW=function(X){
const {T,sc,gt,rnd,solids}=X,K=(h,f)=>{const c=new T.Color(h);f=f==null?1:f;return[c.r*f,c.g*f,c.b*f]};
/* ---- χτίστης γεωμετρίας ---- */
function B(){const P=[],C=[],o={P,C};
 const tri=(a,b,c,q)=>{P.push(...a,...b,...c);const m=Array.isArray(q[0])?q:[q,q,q];C.push(...m[0],...m[1],...m[2])};
 const quad=(a,b,c,d,q)=>{const m=Array.isArray(q[0])?q:[q,q,q,q];tri(a,b,c,[m[0],m[1],m[2]]);tri(a,c,d,[m[0],m[2],m[3]])};
 const rot=(x,z,ry,cx,cz)=>{const s=Math.sin(ry),k=Math.cos(ry);return[cx+x*k+z*s,cz-x*s+z*k]};
 o.tri=tri;o.quad=quad;
 o.box=(x,y,z,w,h,d,ry,col,f)=>{f=f||[1,1,1,1,1];const v=(a,b,c)=>{const q=rot(a*w/2,c*d/2,ry||0,x,z);return[q[0],y+b*h,q[1]]},s=k=>col.map(e=>e*k);
  quad(v(-1,0,1),v(1,0,1),v(1,1,1),v(-1,1,1),s(f[0]));quad(v(1,0,-1),v(-1,0,-1),v(-1,1,-1),v(1,1,-1),s(f[1]));quad(v(1,0,1),v(1,0,-1),v(1,1,-1),v(1,1,1),s(f[2]));quad(v(-1,0,-1),v(-1,0,1),v(-1,1,1),v(-1,1,-1),s(f[3]));quad(v(-1,1,1),v(1,1,1),v(1,1,-1),v(-1,1,-1),s(f[4]))};
 /* κόλουρος κώνος με n πλευρές. fx: ψεύτικη σκίαση ανά πλευρά */
 o.cyl=(x,y,z,r0,r1,h,n,col,fx,ry)=>{for(let i=0;i<n;i++){const a=i/n*6.2832+(ry||0),b=(i+1)/n*6.2832+(ry||0),k=fx?.55+.45*Math.max(-.6,Math.cos((a+b)/2-.7)):1,q=col.map(e=>e*k),p=(t,r,yy)=>[x+Math.sin(t)*r,yy,z+Math.cos(t)*r];
   if(r1>.001)quad(p(a,r0,y),p(b,r0,y),p(b,r1,y+h),p(a,r1,y+h),q);else tri(p(a,r0,y),p(b,r0,y),[x,y+h,z],q);if(r1>.05)tri(p(a,r1,y+h),p(b,r1,y+h),[x,y+h,z],col)}};
 o.gem=(x,y,z,r,h,col,ry)=>{o.cyl(x,y,z,.02,r,h*.38,6,col,1,ry);o.cyl(x,y+h*.38,z,r,0,h*.62,6,col.map(e=>e*1.15),1,ry)};
 /* ακτίνα: οριζόντια και κάθετη λωρίδα από το a στο b */
 o.ray=(a,b,w,c0,c1)=>{c1=c1||c0;const dx=b[0]-a[0],dz=b[2]-a[2],L=Math.hypot(dx,dz)||1,nx=-dz/L*w/2,nz=dx/L*w/2,Z=[0,0,0];
  const s=(px,py,pz)=>{quad(a,b,[b[0]+px,b[1]+py,b[2]+pz],[a[0]+px,a[1]+py,a[2]+pz],[c0,c1,Z,Z])};s(nx,0,nz);s(-nx,0,-nz);s(0,w/2,0);s(0,-w/2,0)};
 o.beam=(a,b,col,g)=>{g=g||1;o.ray(a,b,2.4*g,col.map(e=>e*.45));o.ray(a,b,.7*g,col.map(e=>e*1.2+.12))};
 o.mesh=(mat,par)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array(P),3));g.setAttribute("color",new T.BufferAttribute(new Float32Array(C),3));g.computeVertexNormals();const m=new T.Mesh(g,mat);(par||sc).add(m);return m};
 return o}
const matS=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.12}),matG=()=>new T.MeshBasicMaterial({vertexColors:true}),matA=()=>new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});
const S=B(),G=B(),FX=[];
/* ---- ουρανός ---- */
{const c=document.createElement("canvas");c.width=8;c.height=256;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,256);[[0,"#0a0a2c"],[.26,"#1c1450"],[.4,"#4a2a7c"],[.465,"#b0508c"],[.497,"#ffb070"],[.503,"#2a1a4a"],[1,"#0c0a22"]].forEach(q=>g.addColorStop(q[0],q[1]));x.fillStyle=g;x.fillRect(0,0,8,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.SphereGeometry(520,24,32),new T.MeshBasicMaterial({map:t,side:T.DoubleSide,fog:false,depthWrite:false}));m.position.y=-14;sc.add(m)}
/* ---- έδαφος ---- */
const X0=-116,ZT=-66,GW=232,GD=82,CX=[-62,0,62],PZ=-37;
{const W=2048,H=Math.round(W*GD/GW),mk=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c},c=mk(W,H),e=mk(W/2,H/2),x=c.getContext("2d"),y=e.getContext("2d"),k=W/GW;x.scale(k,k);y.scale(k/2,k/2);[x,y].forEach(q=>q.translate(-X0,-ZT));
 x.fillStyle="#23214a";x.fillRect(X0,ZT,GW,GD);y.fillStyle="#000";y.fillRect(X0,ZT,GW,GD);
 let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=X0;i<X0+GW;i+=4)for(let j=ZT;j<ZT+GD;j+=4){x.fillStyle=["#2a2856","#25234e","#2f2c60","#211f46"][Math.floor(r()*4)];x.fillRect(i+.06,j+.06,3.88,3.88)}
 /* λεωφόρος */
 x.fillStyle="#3a3870";x.fillRect(X0,-7.8,GW,17);for(let i=X0;i<X0+GW;i+=6){x.fillStyle=(i/6&1)?"#403e7a":"#3b3972";x.fillRect(i+.06,-7.7,5.88,5.4);x.fillRect(i+.06,-2.1,5.88,5.4);x.fillRect(i+.06,3.5,5.88,5.4)}
 const line=(p,col,w)=>{[[y,w*3,.22],[y,w,1],[x,w,1]].forEach(([q,ww,al])=>{q.globalAlpha=al;q.strokeStyle=col;q.lineWidth=ww;q.lineCap="round";q.beginPath();p.forEach((z,i)=>i?q.lineTo(z[0],z[1]):q.moveTo(z[0],z[1]));q.stroke();q.globalAlpha=1})};
 const TC=["#ffc84a","#6fd8ff","#ff7ad0"];
 CX.forEach((cx,i)=>{const t=TC[i];line([[cx-30.4,-8.2],[cx+30.4,-8.2]],t,.28);line([[cx-30.4,8.6],[cx+30.4,8.6]],t,.28);
  /* πλατεία */
  x.fillStyle="#2d2b5e";x.beginPath();x.arc(cx,PZ,24,0,7);x.fill();
  if(i===0)for(let a=0;a<24;a++){x.fillStyle=a%2?"#45407c":"#35316a";x.beginPath();x.moveTo(cx,PZ);x.arc(cx,PZ,23.4,a/24*6.2832,(a+1)/24*6.2832);x.fill()}
  if(i===1){x.save();x.beginPath();x.arc(cx,PZ,23.4,0,7);x.clip();for(let a=-24;a<24;a+=3)for(let b=-24;b<24;b+=3){x.fillStyle=((a+b)/3&1)?"#4d6796":"#2c3a6c";x.fillRect(cx+a,PZ+b,3,3)}x.restore()}
  if(i===2)for(let a=0;a<7;a++){x.fillStyle=["#6a3048","#6e4438","#6c6236","#36623f","#2f5a70","#34407e","#543478"][a];x.beginPath();x.arc(cx,PZ,23.4-a*2,0,7);x.fill()}
  [x,y].forEach(q=>{q.strokeStyle=t;q.lineWidth=.35;q.beginPath();q.arc(cx,PZ,24,0,7);q.stroke()});
  /* διάδρομοι */
  [8.5].forEach(d=>line([[cx+d,-8.2],[cx+d,-21.500]],t,.22));[-17,0,17].forEach(d=>{line([[cx+d,-8.2],[cx+d,-9.4]],t,.22);const g=y.createRadialGradient(cx+d,-6.5,0,cx+d,-6.5,6);g.addColorStop(0,"#5a4a30");g.addColorStop(1,"#0000");y.fillStyle=g;y.fillRect(cx+d-6,-12.5,12,12)})});
 [-31,31].forEach(q=>{x.fillStyle="#3a3870";x.fillRect(q-3,ZT,6,58);line([[q,-9],[q,-60]],"#a79bff",.16)});
 /* σκιά: λάμπα και εμπόδιο, η σκιά ορίζεται από τις εφαπτόμενες ακτίνες */
 {const L=[-79,-49],O=[-80,-42],R=1.3,dx=O[0]-L[0],dz=O[1]-L[1],d=Math.hypot(dx,dz),a=Math.atan2(dz,dx),h=Math.asin(R/d),far=21,t0=Math.sqrt(d*d-R*R);
  const g=y.createRadialGradient(L[0],L[1],0,L[0],L[1],22);g.addColorStop(0,"#b98a3c");g.addColorStop(.5,"#4a3718");g.addColorStop(1,"#0000");y.fillStyle=g;y.beginPath();y.arc(L[0],L[1],22,0,7);y.fill();
  [[x,"#100e28"],[y,"#000"]].forEach(([q,f])=>{q.fillStyle=f;q.beginPath();q.moveTo(L[0]+Math.cos(a-h)*t0,L[1]+Math.sin(a-h)*t0);q.lineTo(L[0]+Math.cos(a-h)*far,L[1]+Math.sin(a-h)*far);q.lineTo(L[0]+Math.cos(a+h)*far,L[1]+Math.sin(a+h)*far);q.lineTo(L[0]+Math.cos(a+h)*t0,L[1]+Math.sin(a+h)*t0);q.fill()})}
 const tx=q=>{const t=new T.CanvasTexture(q);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
 const m=new T.Mesh(new T.PlaneGeometry(GW,GD),new T.MeshStandardMaterial({map:tx(c),emissiveMap:tx(e),emissive:0xffffff,emissiveIntensity:.9,roughness:.45,metalness:.1}));m.rotation.x=-Math.PI/2;m.position.set(X0+GW/2,0,ZT+GD/2);sc.add(m);
 const o=new T.Mesh(new T.PlaneGeometry(900,700),new T.MeshStandardMaterial({color:0x17143a,roughness:1}));o.rotation.x=-Math.PI/2;o.position.set(0,-.25,-120);sc.add(o)}
/* ---- ορίζοντας από γυάλινους πύργους ---- */
{const BD=[0x2c2a66,0x343078,0x28346e,0x3c2c6c],WN=[0xffd890,0xfff2cc,0x9fe4ff,0xffa8dc];
 const tower=(x,z,w,d,h,q)=>{const c=K(BD[q%4]),n=Math.max(2,Math.round(w/2.3)),m=Math.round(h/3.1),tn=K(RB[(q*3)%7],.8);
  S.box(x,0,z,w,h,d,0,c);if(q%3===0)S.box(x,h,z,w*.62,h*.16,d*.62,0,c.map(e=>e*1.3));if(q%4===1)S.cyl(x,h,z,w*.36,0,h*.2,4,K(0x8f8ad8),0,.785);
  for(let i=0;i<n;i++)for(let j=1;j<m;j++){const s=rnd();if(s>.5)continue;const ww=w/n,px=x-w/2+ww*(i+.5),py=j*3.1,k=K(WN[Math.floor(s*7.9)%4],.35+rnd()*.5);G.quad([px-ww*.32,py,z+d/2+.06],[px+ww*.32,py,z+d/2+.06],[px+ww*.32,py+1.7,z+d/2+.06],[px-ww*.32,py+1.7,z+d/2+.06],k)}
  if(q%2===0)[-1,1].forEach(s=>G.box(x+s*w/2,0,z+d/2,.28,h,.28,0,tn));if(q%5===0)G.box(x,h+.1,z+d/2,w,.5,.3,0,tn)};
 let q=0;for(let x=-124;x<=124;x+=11.5)tower(x+rnd()*3,-68-rnd()*5,6.5+rnd()*2.5,6,7+rnd()*9,q++);
 for(let x=-170;x<=170;x+=15)tower(x+rnd()*6,-92-rnd()*14,9+rnd()*4,9,15+rnd()*17,q++);
 for(let x=-230;x<=230;x+=26)tower(x+rnd()*10,-135-rnd()*20,13+rnd()*6,12,24+rnd()*24,q++)}
/* κάγκελο, φανάρια με κρύσταλλο, συστάδες κρυστάλλων */
S.box(0,0,10.2,230,.7,.5,0,K(0x5a56a0));G.box(0,.7,10.2,230,.14,.24,0,K(0xa79bff,.8));
CX.forEach((cx,i)=>{const t=[TINT.lg1,TINT.lg2,TINT.lg3][i];
 [-25.500,-14,14,25.500].forEach(d=>{const x=cx+d;S.cyl(x,0,9.2,.5,.4,.4,8,K(0x6c68b4));S.cyl(x,.4,9.2,.13,.1,4.4,6,K(0x8f8ad8));G.gem(x,4.7,9.2,.55,2,K(t,1.1))});
 [[-24.500,-19.500,1],[24.500,-19.500,1.2],[-23.500,-54,1.5],[23.500,-54,1.3]].forEach(([dx,z,s],j)=>{const x=cx+dx;[[0,0,5.4],[1.3,.5,3.4],[-1.1,.8,2.8],[.3,-1.2,3.8]].forEach(([a,b,h],n)=>G.gem(x+a*s,-.7,z+b*s,.72*s,h*s,K(i===2?RB[(n*2+j)%7]:t,.55+.12*n),n));solids.push([x,z,1.9*s])})});
/* ---- 1. διάδοση: φάρος, σκιά ---- */
{const x=CX[0],z=PZ-3;S.cyl(x,0,z,4.4,4.1,1.1,16,K(0x6c68b4));for(let i=0;i<5;i++){const r=k=>2.7-1.05*k/5;S.cyl(x,1.1+i*3,z,r(i),r(i+1),3,16,K(i%2?0xffb63a:0xf4f0ff))}
 S.cyl(x,16.1,z,2.5,2.5,.4,16,K(0x5a56a0));G.cyl(x,16.5,z,1.25,1.25,2.1,12,K(0xfff0b8,1.4));S.cyl(x,18.6,z,2,0,1.9,12,K(0xff8a4a));S.box(x,1.1,z+2.6,1.4,2.4,.3,0,K(0x3a3466));solids.push([x,z,4.4]);
 const g=new T.Group();g.position.set(x,17.500,z);sc.add(g);const b=B(),Z=[0,0,0],n=10;[0,Math.PI].forEach(a0=>{const c=Math.cos(a0);for(let i=0;i<n;i++){const p=t=>[c*46,Math.sin(t)*5.2-4,Math.cos(t)*5.2],a=i/n*6.2832,e=(i+1)/n*6.2832,q=K(0xffdf8a,.13);b.tri([c*.8,0,0],p(a),p(e),[q,Z,Z])}});const m=b.mesh(matA(),g);FX.push({w:"lg1",m,lo:.45,hi:1.15,t:t=>{g.rotation.y=t*.38}});
 /* λάμπα και εμπόδιο της σκιάς */
 S.cyl(-79,0,-49,.6,.4,2.2,8,K(0x6c68b4));G.cyl(-79,2.2,-49,.8,.8,1.2,10,K(0xffe6a0,1.3));S.cyl(-80,0,-42,1.3,1.3,3.6,12,K(0xb9b4f0));solids.push([-79,-49,.9],[-80,-42,1.4]);
 /* ευθύγραμμη δέσμη πάνω από την πλατεία */
 const l=B();l.beam([x+4,2.2,-52],[x+20,2.2,-27],K(0xffd24a));l.mesh(FX[FX.length-1].m.material);S.box(x+3.500,0,-52.800,1.8,3,1.8,.57,K(0x5a56a0));S.box(x+20.4,0,-26.300,3,4,.5,.57,K(0xf4f0ff));solids.push([x+3.5,-52.8,1.3],[x+20.4,-26.3,1.6]);FX.push({w:"lg1",path:[[x+4,2.2,-52],[x+20,2.2,-27]],c:0xffe9a0})}
/* ---- 2. ανάκλαση: ζικ ζακ ανάμεσα σε παράλληλους καθρέφτες ---- */
{const x=CX[1],y=2.6,N=-47,F=-27,P=[[-24,-37],[-18,N],[-6,F],[6,N],[18,F],[24,-37]].map(q=>[x+q[0],y,q[1]]);
 const mir=(mx,mz,s)=>{S.box(mx,0,mz-s*.45,5.6,.5,1.4,0,K(0x6c68b4));S.box(mx,.5,mz-s*.3,5.4,5,.35,0,K(0xb58a4a));
  const f=mz-s*.1,c=[K(0x9fd8ff,.75),K(0xdff4ff,.95),K(0xffffff,.9),K(0xc0b8ff,.7)],a=[mx-2.4,.9,f],b=[mx+2.4,.9,f],d=[mx+2.4,5.1,f],e=[mx-2.4,5.1,f];s>0?G.quad(a,b,d,e,c):G.quad(b,a,e,d,c);solids.push([mx,mz-s*.3,1.5],[mx-1.9,mz-s*.3,1],[mx+1.9,mz-s*.3,1])};
 mir(x-18,N,1);mir(x+6,N,1);mir(x-6,F,-1);mir(x+18,F,-1);
 const b=B();for(let i=0;i<P.length-1;i++)b.beam(P[i],P[i+1],K(0x5fe0ff));const m=b.mesh(matA());FX.push({w:"lg2",m,lo:.45,hi:1.2},{w:"lg2",path:P,c:0xc8f6ff});
 /* κάθετες στα σημεία πρόσπτωσης */
 P.slice(1,5).forEach(q=>{const s=q[2]===N?1:-1;for(let i=0;i<5;i++)G.box(q[0],y-.05,q[2]+s*(.6+i*1.3),.14,.1,.7,0,K(0xffffff,.8))});
 S.box(P[0][0]-.8,0,P[0][2]+1,1.8,3.4,1.8,.54,K(0x5a56a0));S.cyl(P[5][0]+.7,0,P[5][2]-1,1.2,1.2,1.4,10,K(0x5a56a0));G.gem(P[5][0]+.6,1.3,P[5][2]-.9,1,2.8,K(0x9ff0ff));solids.push([P[0][0]-.8,P[0][2]+1,1.3],[P[5][0]+.7,P[5][2]-1,1.3])}
/* ---- 3. διάθλαση: πρίσμα και νερό (νόμος Snell) ---- */
{const cx=CX[2]-4,cz=PZ,s=13,h=s*.866,y=2.4,A=[0,-h*2/3],Bp=[-s/2,h/3],Cp=[s/2,h/3];
 const nL=[-.866,-.5],nR=[.866,-.5],refr=(d,n,e)=>{let k=-(d[0]*n[0]+d[1]*n[1]);const r=e,q=1-r*r*(1-k*k);const t=r*k-Math.sqrt(q);return[r*d[0]+t*n[0],r*d[1]+t*n[1]]};
 const al=.36,d0=[Math.cos(al),-Math.sin(al)],E=[(A[0]*.5+Bp[0]*.5),(A[1]*.5+Bp[1]*.5)],hit=(p,d)=>{const t=((A[0]-p[0])*nR[0]+(A[1]-p[1])*nR[1])/(d[0]*nR[0]+d[1]*nR[1]);return[p[0]+d[0]*t,p[1]+d[1]*t]},V=(p,yy)=>[cx+p[0],yy==null?y:yy,cz+p[1]];
 const src=[E[0]-d0[0]*17,E[1]-d0[1]*17],w=B(),cr=B();w.beam(V(src),V(E),K(0xffffff,.8));const wall=[];
 RB.forEach((c,i)=>{const n=1.42+i*.052,d1=refr(d0,nL,1/n),p=hit(E,d1),d2=refr(d1,[-nR[0],-nR[1]],n),q=[p[0]+d2[0]*17,p[1]+d2[1]*17];w.ray(V(p,y),V(q,y),1.1,K(c,.28));{const a=V(E),b=V(p),z=V(q),r=(u,v,k0,k1)=>{const dx=v[0]-u[0],dz=v[2]-u[2],l=Math.hypot(dx,dz),X=-dz/l,Zz=dx/l;cr.quad([u[0]+X*k0,y+.01*i,u[2]+Zz*k0],[v[0]+X*k1,y+.01*i,v[2]+Zz*k1],[v[0]-X*k1,y+.01*i,v[2]-Zz*k1],[u[0]-X*k0,y+.01*i,u[2]-Zz*k0],K(c));cr.quad([u[0],y-k0,u[2]],[v[0],y-k1,v[2]],[v[0],y+k1,v[2]],[u[0],y+k0,u[2]],K(c))};r(a,b,.04,.1);r(b,z,.1,.4)}wall.push(q);if(i===3)FX.push({w:"lg3",path:[V(src),V(E),V(p),V(q)],c:0xffffff})});
 const m=w.mesh(matA());FX.push({w:"lg3",m,lo:.5,hi:1.2});{const q=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false});FX.push({w:"lg3",m:cr.mesh(q),lo:.6,hi:1.25})}
 /* γυαλί */
 const g=B(),H=5.4,f=(a,b,c0,c1)=>g.quad(V(a,.5),V(b,.5),V(b,H),V(a,H),[c0,c0,c1,c1]);f(Bp,Cp,K(0x5a7ad0,.16),K(0xcfe6ff,.2));f(Cp,A,K(0x7a5ad0,.16),K(0xe6cfff,.18));f(A,Bp,K(0x5ab0d0,.16),K(0xcffff4,.18));g.tri(V(Bp,H),V(Cp,H),V(A,H),[K(0x7fc0ff,.22),K(0xff98de,.22),K(0xffffff,.3)]);g.mesh(matA());
 S.cyl(cx,0,cz,s*.68,s*.64,.5,3,K(0x6c68b4),0,Math.PI);[[A,Bp],[Bp,Cp],[Cp,A]].forEach(([a,b])=>{[.5,H].forEach(yy=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);G.box(cx+(a[0]+b[0])/2,yy,cz+(a[1]+b[1])/2,L,.14,.14,-Math.atan2(b[1]-a[1],b[0]-a[0]),K(0xffffff,.9))});G.box(cx+a[0],.5,cz+a[1],.16,H-.5,.16,0,K(0xffffff,.9))});solids.push([cx,cz,4.6],[cx+Bp[0]*.7,cz+Bp[1]*.6,2],[cx+Cp[0]*.7,cz+Cp[1]*.6,2]);
 {const p=V(src);S.box(p[0]-.7,0,p[2]+.3,1.8,3.2,1.8,al,K(0x5a56a0));solids.push([p[0]-.7,p[2]+.3,1.3])}
 /* οθόνη με το φάσμα */
 {const a=wall[0],b=wall[6],k=[(a[0]+b[0])/2,(a[1]+b[1])/2],an=-Math.atan2(b[1]-a[1],b[0]-a[0]),L=Math.hypot(b[0]-a[0],b[1]-a[1])+4;const ox=Math.sin(an)*.6,oz=Math.cos(an)*.6,sg=((k[0]+ox)**2+(k[1]+oz)**2)>(k[0]**2+k[1]**2)?1:-1;S.box(cx+k[0]+ox*sg,0,cz+k[1]+oz*sg,L,4.8,.5,an,K(0xf4f0ff));solids.push([cx+k[0]+ox*sg,cz+k[1]+oz*sg,1.8],[cx+a[0],cz+a[1],1.3],[cx+b[0],cz+b[1],1.3])}
 /* δεξαμενή: η δέσμη πλησιάζει την κάθετη μέσα στο νερό (n = 1,33) */
 {const tx=CX[2]+15,tz=-51,W=10,D=4.4,h1=4.4,th=.95,tr=Math.asin(Math.sin(th)/1.33),a=[tx-1.5,h1,tz],u=[a[0]-Math.sin(th)*6.5,h1+Math.cos(th)*6.5,tz],v=[a[0]+Math.tan(tr)*(h1-.5),.5,tz];
  S.box(tx,0,tz,W+.6,.5,D+.6,0,K(0x6c68b4));const t=B();t.box(tx,.5,tz,W,h1-.5,D,0,K(0x2a9fff,.13),[1,.5,.8,.8,1.5]);t.mesh(matA());[-1,1].forEach(i=>[-1,1].forEach(j=>G.box(tx+i*W/2,.5,tz+j*D/2,.12,h1,.12,0,K(0xbfe8ff,.8))));
  const r=B();[[u,a],[a,v]].forEach(q=>{r.ray(q[0],q[1],1.6,K(0x7dff6a,.5));r.ray(q[0],q[1],.5,K(0xb6ff5a,1.3))});r.mesh(m.material);for(let i=0;i<7;i++)G.box(a[0],h1-3.4+i*1.1,tz+.02,.1,.55,.1,0,K(0xffffff,.8));solids.push([tx-2.5,tz,2.7],[tx+2.5,tz,2.7]);S.box(u[0]-.5,0,tz,.3,u[1],.3,0,K(0x8f8ad8));S.box(u[0]-.3,u[1]-.4,tz,1.6,.9,.9,0,K(0x5a56a0))}}
/* ουράνιο τόξο και προβολείς πίσω από την πόλη */
{const b=B(),n=40;RB.forEach((c,i)=>{const r0=118-i*3.2,r1=r0-3.2,q=K(c,.2);for(let j=0;j<n;j++){const a=j/n*Math.PI,e=(j+1)/n*Math.PI,p=(t,r)=>[Math.cos(t)*r*1.15,Math.sin(t)*r*.82-6,-170],f=t=>q.map(v=>v*Math.min(1,Math.sin(t)*2.2));b.quad(p(a,r0),p(e,r0),p(e,r1),p(a,r1),[f(a),f(e),f(e),f(a)])}});FX.push({m:b.mesh(matA()),lo:.55,hi:1.6});
 [-104,-34,38,100].forEach((x,i)=>{const s=B(),Z=[0,0,0],c=K([0xffd890,0x8fe0ff,0xff9ade,0xb0a0ff][i],.26);s.quad([-.8,0,0],[.8,0,0],[7,95,0],[-7,95,0],[c,c,Z,Z]);const g=new T.Group();g.position.set(x,8,-112);sc.add(g);s.mesh(matA(),g);FX.push({t:t=>{g.rotation.z=Math.sin(t*.22+i*1.7)*.42}})})}
S.mesh(matS());G.mesh(matG());
/* σωματίδια φωτός */
{const n=150,p=new Float32Array(n*3),c=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(rnd()-.5)*210;p[i*3+1]=1+rnd()*13;p[i*3+2]=-58+rnd()*64;const k=K(RB[i%7]);c.set(k,i*3)}const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(p,3));g.setAttribute("color",new T.BufferAttribute(c,3));const m=new T.Points(g,new T.PointsMaterial({map:gt,vertexColors:true,size:1.1,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));sc.add(m);FX.push({t:t=>{m.position.y=Math.sin(t*.5)*.8;m.position.x=Math.sin(t*.13)*3}})}
/* παλμοί φωτός που τρέχουν πάνω στις δέσμες */
FX.forEach(f=>{if(!f.path)return;const sp=new T.Sprite(new T.SpriteMaterial({map:gt,color:f.c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));sp.scale.set(4.4,4.4,1);sc.add(sp);const L=[];let tot=0;for(let i=0;i<f.path.length-1;i++){const a=f.path[i],b=f.path[i+1],l=Math.hypot(b[0]-a[0],b[2]-a[2]);L.push(l);tot+=l}
 f.t=t=>{let d=(t*15)%(tot+7),i=0;sp.visible=d<tot;if(!sp.visible)return;while(d>L[i]){d-=L[i];i++}const a=f.path[i],b=f.path[i+1],k=d/L[i];sp.position.set(a[0]+(b[0]-a[0])*k,a[1],a[2]+(b[2]-a[2])*k)}});
/* ---- σπίτια: άλλο σχήμα σε κάθε συνοικία ---- */
function house(H,g,w,k){const s=B(),l=B(),t=TINT[w],wl=K([0xd9d4f6,0xc6d6f4,0xf0d2ea][k]);let lamp=[0,8,0];
 s.box(0,0,0,8.6,.45,7.6,0,K(0x5a56a0));s.box(0,.45,-.2,6.6,4,5,0,wl);s.box(0,4.45,-.2,7.1,.35,5.5,0,K(0x6c68b4));s.box(-1.7,.45,2.32,1.5,2.6,.14,0,K(0x3a3466));
 [[.9,1.3,2.1,1.9]].forEach(([x,y,a,b])=>{s.box(x+a/2,y-.15,2.32,a+.3,b+.3,.1,0,K(0x6c68b4));l.box(x+a/2,y,2.36,a,b,.1,0,K(0xffe2a0,1.2))});[-1,1].forEach(q=>l.box(q*3.32,1.6,-.4,.1,1.5,2.6,0,K(0xffd890,1)));l.box(0,4.8,2.55,7.1,.14,.14,0,K(t,1.2));
 if(w==="lg1"){s.cyl(-1.9,4.8,-.9,1.25,.9,4.2,12,K(0xf4f0ff));s.cyl(-1.9,6,-.9,1.17,1.05,1.1,12,K(0xffb63a));s.cyl(-1.9,9,-.9,1.35,1.35,.25,12,K(0x5a56a0));l.cyl(-1.9,9.25,-.9,.75,.75,1.2,10,K(0xffe9a0,1.4));s.cyl(-1.9,10.45,-.9,1.15,0,1.1,10,K(0xff8a4a));s.box(1.6,4.8,-.3,2.6,.9,2.6,0,wl);lamp=[-1.9,9.9,-.9]}
 else if(w==="lg2"){[-2.1,0,2.1].forEach((x,i)=>{s.box(x,4.8,-.8,.2,1.5+i%2*.6,.2,0,K(0x8f8ad8));const y=5.6+i%2*.6,c=[K(0x8fcfff,.55),K(0xd8f2ff,.8),K(0xffffff,.85),K(0xb8b0ff,.55)];l.quad([x-.95,y,.5],[x+.95,y,.5],[x+.95,y+2.1,-1],[x-.95,y+2.1,-1],c);s.quad([x+1.05,y-.1,.42],[x-1.05,y-.1,.42],[x-1.05,y+2.2,-1.15],[x+1.05,y+2.2,-1.15],K(0xb58a4a))});lamp=[0,7.4,0]}
 else{const c=RB.map(q=>K(q,.95));for(let i=0;i<7;i++){const x0=-3.4+i*6.8/7,x1=x0+6.8/7;l.quad([x0,4.8,2.3],[x1,4.8,2.3],[x1,8.6,-.2],[x0,8.6,-.2],c[i]);l.quad([x1,4.8,-2.7],[x0,4.8,-2.7],[x0,8.6,-.2],[x1,8.6,-.2],c[i].map(v=>v*.6))}[-1,1].forEach(q=>{const a=[q*3.4,4.8,2.3],b=[q*3.4,4.8,-2.7],d=[q*3.4,8.6,-.2];q>0?s.tri(a,b,d,K(0xe8e4ff)):s.tri(b,a,d,K(0xe8e4ff))});lamp=[0,7.6,1]}
 s.mesh(matS(),g);const m=l.mesh(matG(),g);H.gl.position.set(...lamp);H.gl.material.color.set(t);H.gl.scale.set(w==="lg3"?6:12,w==="lg3"?6:12,1);H.wg.position.set(1.8,2.4,3.2);H.wg.scale.set(8,6,1);H.led.position.set(-.5,2.4,2.45);
 H.fx=on=>m.material.color.setScalar(on?1:.2)}
let br={};
return{house,refresh(lit){const f=w=>[0,1,2].filter(i=>lit[w+i]).length/3;br={lg1:f("lg1"),lg2:f("lg2"),lg3:f("lg3")};const all=(br.lg1+br.lg2+br.lg3)/3;FX.forEach(q=>{if(q.m){const b=q.w?br[q.w]:all;q.m.material.color.setScalar(q.lo+(q.hi-q.lo)*b)}})},tick(){const t=performance.now()/1000;FX.forEach(q=>q.t&&q.t(t))}}}
})();
