/* ALPINE RUSH: 산마루(MARU) SUV 6대. 사진·외부 모델 없이 전부 수치로 그린 자체 디자인.
   좌표(m): +x 왼쪽, +y 위, +z 앞. 공통 얼굴 = 산봉우리 모양 주간등(제조사 고유 표시). */
window.SUV_KIT=function(THREE){
const sm=(v,a,b)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const lerpT=(t,z)=>{if(z<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(z<=t[i][0]){const u=(z-t[i-1][0])/(t[i][0]-t[i-1][0]);return mix(t[i-1][1],t[i][1],u);}return t[t.length-1][1];};
const SPEC={
 daon:{ko:'다온',en:'DAON',paint:0xe9ecea,roof:0x2d6f78,acc:0x2d6f78,L:4.05,HW:.86,zF:1.28,zR:-1.27,r:.37,w:.25,sill:.36,clad:.56,top:[[-2.02,1.05],[-1.2,1.06],[.7,1.03],[1.3,1.0],[2.03,.92]],
  cab:{foot:1.02,rf:.28,rr:-1.52,tail:-1.93,h:1.63,tum:.13},rake:.10,bow:.17,tRake:.05,tBow:.13,R:.17,RC:.10,flare:.035,arch:'round',lamp:'pill',grille:'slim',wheel:'five',cp:-1.05,rack:1},
 neoul:{ko:'너울',en:'NEOUL',paint:0x1f5f9e,roof:0x10151a,acc:0xbfd6e6,L:4.45,HW:.90,zF:1.42,zR:-1.40,r:.39,w:.26,sill:.34,clad:.50,top:[[-2.22,1.10],[-1.4,1.09],[.7,1.02],[1.4,.98],[2.23,.86]],
  cab:{foot:1.18,rf:.24,rr:-.98,tail:-2.10,h:1.57,tum:.17},rake:.20,bow:.22,tRake:.10,tBow:.15,R:.22,RC:.12,flare:.03,arch:'round',lamp:'blade',grille:'low',wheel:'turbine',cp:-1.25,duck:1},
 bau:{ko:'바우',en:'BAU',paint:0x6f7a4a,roof:0xe6e2d3,acc:0xe08a2c,L:4.45,HW:.91,zF:1.40,zR:-1.36,r:.43,w:.29,sill:.50,clad:.72,top:[[-2.2,1.20],[-1.3,1.20],[.7,1.19],[1.4,1.17],[2.2,1.12]],
  cab:{foot:.98,rf:.62,rr:-1.98,tail:-2.12,h:1.86,tum:.08},rake:.03,bow:.09,tRake:.02,tBow:.06,R:.09,RC:.07,flare:.085,arch:'hex',lamp:'hex',grille:'block',wheel:'steel',cp:-1.32,rack:2,ladder:1,skid:1},
 haemu:{ko:'해무',en:'HAEMU',paint:0xd7dde2,roof:0x15191d,acc:0xe2452f,L:4.72,HW:.94,zF:1.52,zR:-1.46,r:.43,w:.30,sill:.48,clad:.66,top:[[-2.34,1.17],[-1.4,1.17],[.8,1.11],[1.5,1.07],[2.35,.97]],
  cab:{foot:1.2,rf:.52,rr:-1.80,tail:-2.22,h:1.80,tum:.12},rake:.12,bow:.18,tRake:.06,tBow:.11,R:.14,RC:.09,flare:.09,arch:'hex',lamp:'split',grille:'mesh',wheel:'rally',cp:-1.42,rack:3,skid:1,stripe:1,vent:1},
 solgae:{ko:'솔개',en:'SOLGAE',paint:0xc2321f,roof:0x111417,acc:0x111417,L:4.6,HW:.95,zF:1.48,zR:-1.44,r:.42,w:.32,sill:.32,clad:.46,top:[[-2.28,1.10],[-1.5,1.10],[-.5,1.07],[.8,1.05],[1.5,1.02],[2.3,.86]],
  cab:{foot:1.2,rf:.26,rr:-1.10,tail:-2.02,h:1.53,tum:.19},rake:.22,bow:.24,tRake:.12,tBow:.15,R:.2,RC:.12,flare:.075,arch:'round',lamp:'blade',grille:'wide',wheel:'split',cp:-1.35,wing:1,vent:1,diff:1},
 mir:{ko:'미르',en:'MIR',paint:0x23292f,roof:0x0d1013,acc:0xf2b632,L:4.82,HW:.98,zF:1.56,zR:-1.52,r:.43,w:.34,sill:.34,clad:.52,top:[[-2.4,1.17],[-1.5,1.16],[-.5,1.11],[.9,1.09],[1.6,1.07],[2.41,.93]],
  cab:{foot:1.28,rf:.36,rr:-1.20,tail:-2.16,h:1.62,tum:.19},rake:.20,bow:.24,tRake:.12,tBow:.15,R:.17,RC:.1,flare:.10,arch:'hex',lamp:'blade',grille:'wide',wheel:'blade',cp:-1.45,wing:1,vent:1,diff:1,bar:1,stripe:2}
};
const M=(o)=>new THREE.MeshStandardMaterial(o);
const COM={clad:M({color:0x17191b,roughness:.72,metalness:.1,side:2}),gloss:M({color:0x07090b,roughness:.12,metalness:.5,side:2}),glass:M({color:0x3a4c5a,roughness:.09,metalness:.9,side:2}),
 metal:M({color:0xa9b0b5,roughness:.3,metalness:.85,side:2}),well:M({color:0x050607,roughness:1,side:2}),tire:M({color:0x141516,roughness:.93}),rimD:M({color:0x24282b,roughness:.35,metalness:.75,side:2}),rimL:M({color:0xb4babd,roughness:.28,metalness:.85,side:2}),
 lamp:M({color:0xdfeaf2,emissive:0xf4f8ff,emissiveIntensity:2.2,side:2}),amber:M({color:0x7a3c00,emissive:0xff8a1a,emissiveIntensity:.9,side:2}),lens:M({color:0x8ea3b0,roughness:.08,metalness:.6,emissive:0xbfd6ea,emissiveIntensity:.45,side:2})};
function draw(id){
 const S=SPEC[id],parts={},put=(k,g)=>{g=g.index?g.toNonIndexed():g;(parts[k]||(parts[k]=[])).push(g);};
 const N=S.L/2,F=N,T=-N,ys=S.sill,AR=S.r+.075;
 const top=z=>lerpT(S.top,z);
 // every front and rear part is drawn on a flat face, then bent together with the body
 const warp=(x,y,z)=>{const u=x/S.HW;if(z>S.zF+.1){const s=sm(z,S.zF+.1,F-.05);z-=s*(S.bow*u*u+S.rake*cl(y-.62,-.12,1));if(y<.62)z-=s*(.62-y)*.28;}
   else if(z<S.zR-.1){const s=sm(z,S.zR-.1,T+.05);z+=s*(S.tBow*u*u+S.tRake*cl(y-.7,0,1));if(y<.7)z+=s*(.7-y)*.22;}return [x,y,z];};
 const hw=z=>{const e=z>0?F-z:z-T,R=S.R*1.5;let k=1;if(e<R)k=1-(S.R*.62)/S.HW*(1-Math.sqrt(Math.max(0,1-((R-e)/R)**2)));const waist=.022*Math.exp(-((z/.75)**2)),hip=.02*Math.exp(-(((z-S.zR)/.7)**2))+.012*Math.exp(-(((z-S.zF)/.6)**2));return S.HW*k-waist+hip;};
 const sideX=(y,z)=>{const t=cl((y-ys)/(top(z)-ys),0,1);let k=1-.045*(1-t)*(1-t)-.03*sm(t,.72,1);k+=.012*Math.exp(-(((t-.70)/.07)**2))-.014*Math.exp(-(((t-.42)/.2)**2));return hw(z)*k;};
 const arch=z=>{let y=ys;for(const c of [S.zF,S.zR]){const d=Math.abs(z-c);if(S.arch==='hex'){const h=S.r+AR,a=AR*1.02,b=AR*.56;if(d<a)y=Math.max(y,d<b?h:h-(d-b)/(a-b)*(h-ys));}else if(d<AR)y=Math.max(y,S.r+Math.sqrt(AR*AR-d*d));}return y;};
 const zs=[];for(let z=T;z<F-1e-6;z+=.035)zs.push(z);zs.push(F);
 const grid=(k,rows,fn,rev)=>{const P=[],I=[],n=zs.length;for(let a=0;a<n;a++)for(let b=0;b<=rows;b++){P.push(...warp(...fn(zs[a],b/rows)));if(a&&b){const q=a*(rows+1)+b,w=q-rows-1;rev?I.push(w-1,w,q-1,w,q,q-1):I.push(w-1,q-1,w,w,q-1,q);}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();put(k,g);};
 const topY=(x,z)=>{const h=hw(z),u=Math.min(1,Math.abs(x)/h),t=top(z),hood=sm(z,S.cab.foot-.2,S.cab.foot+.1);return t+.045*(1-u*u)+hood*.028*(sm(u,.60,.52))*(1-sm(z,F-.5,F-.1)*.6);};
 for(const s of [1,-1]){
  grid('clad',4,(z,t)=>{const a=arch(z),b=Math.max(a,S.clad),y=mix(a,b,t);return [s*(sideX(y,z)+.012),y,z];},s<0);
  grid('paint',26,(z,t)=>{const y0=Math.max(arch(z),S.clad),R=S.RC,y1=top(z)-R*.75,h=sideX(y1,z);if(t<.5){const y=mix(y0,y1,t*2);return [s*sideX(y,z),y,z];}
    if(t<.75){const q=(t-.5)*4*Math.PI/2;return [s*(h-R+R*Math.cos(q)),y1+(topY(h-R,z)-y1)*Math.sin(q),z];}const x=(h-R)*(1-(t-.75)*4);return [s*x,topY(x,z),z];},s<0);
 }
 // polygon helpers. sheet = cut-out plate with thickness: map(u,v,d) puts it on a face
 const dense=(p,st=.07)=>{const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));for(let k=0;k<n;k++)o.push([mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)]);});return o;};
 const sheet=(k,poly,d0,d1,map,inset=.008)=>{const q=dense(poly),V=q.map(a=>new THREE.Vector2(...a));if(THREE.ShapeUtils.area(V)<0){V.reverse();q.reverse();}
   let cx=0,cy=0;q.forEach(a=>{cx+=a[0]/q.length;cy+=a[1]/q.length;});const P=[],tri=THREE.ShapeUtils.triangulateShape(V,[]),inn=q.map(a=>{const l=Math.hypot(a[0]-cx,a[1]-cy)||1,f=Math.max(0,1-inset/l);return [cx+(a[0]-cx)*f,cy+(a[1]-cy)*f];});
   // split big triangles so that plates follow the curved face
   const em=(A,B,C,n)=>{const l=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];const ab=l(A,B),bc=l(B,C),ca=l(C,A),x=Math.max(ab,bc,ca);if(n<=0||x<.16){for(const v of [A,B,C])P.push(...map(v[0],v[1],d1));return;}if(x===ab){const q=m(A,B);em(A,q,C,n-1);em(q,B,C,n-1);}else if(x===bc){const q=m(B,C);em(A,B,q,n-1);em(A,q,C,n-1);}else{const q=m(C,A);em(A,B,q,n-1);em(q,B,C,n-1);}};
   for(const t of tri)em(inn[t[0]],inn[t[1]],inn[t[2]],7);
   q.forEach((a,i)=>{const j=(i+1)%q.length,b=q[j],A=inn[i],B=inn[j];P.push(...map(a[0],a[1],d0),...map(b[0],b[1],d0),...map(B[0],B[1],d1),...map(a[0],a[1],d0),...map(B[0],B[1],d1),...map(A[0],A[1],d1));});
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();put(k,g);};
 const fr=(k,p,d0=.0,d1=.02,both=1,ins)=>{for(const s of both?[1,-1]:[1])sheet(k,p,d0,d1,(x,y,d)=>{const q=warp(s*x,y,F);q[2]+=d;return q;},ins);};
 const rr=(k,p,d0=.0,d1=.02,both=1,ins)=>{for(const s of both?[1,-1]:[1])sheet(k,p,d0,d1,(x,y,d)=>{const q=warp(s*x,y,T);q[2]-=d;return q;},ins);};
 const sd=(k,p,d0=.002,d1=.012,ins)=>{for(const s of [1,-1])sheet(k,p,d0,d1,(z,y,d)=>warp(s*(sideX(y,z)+d),y,z),ins);};
 const dk=(k,p,d0=.002,d1=.012,both=1,ins)=>{for(const s of both?[1,-1]:[1])sheet(k,p,d0,d1,(x,z,d)=>warp(s*x,topY(x,z)+d,z),ins);};
 const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
 const line=(p,w)=>{const L=[],R=[];p.forEach((a,i)=>{const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)],dx=b[0]-c[0],dy=b[1]-c[1],l=Math.hypot(dx,dy)||1;L.push([a[0]-dy/l*w/2,a[1]+dx/l*w/2]);R.unshift([a[0]+dy/l*w/2,a[1]-dx/l*w/2]);});return [...L,...R];};
 // closed ends
 for(const [z,y1] of [[F,top(F)-.02],[T,top(T)-.02]]){const h=y=>sideX(Math.max(y,S.sill),z)-.002;const L=[];for(let y=S.clad-.02;y<=y1+1e-6;y+=.04)L.push([h(y),y]);L.push([h(y1)-.05,y1+.045]);const R=L.map(a=>[-a[0],a[1]]).reverse();
   (z>0?fr:rr)('paint',[...L,...R],-.02,.002,0,.001);const c=[[h(ys),ys-.02],[h(S.clad)+.01,S.clad+.03]];(z>0?fr:rr)('clad',[c[0],c[1],[-c[1][0],c[1][1]],[-c[0][0],c[0][1]]],-.03,.018,0,.01);}
 // under body and wheel wells
 {const b=new THREE.BoxGeometry(S.HW*1.7,.16,S.L*.93);b.translate(0,ys+.06,0);put('well',b);for(const c of [S.zF,S.zR]){const g=new THREE.CylinderGeometry(AR+.02,AR+.02,S.HW*1.7,20,1,false,0,Math.PI);g.rotateZ(Math.PI/2);g.translate(0,S.r,c);put('well',g);}}
 // arch trims
 for(const c of [S.zF,S.zR]){const A=[],B=[],bw=S.arch==='hex'?.085:.06;if(S.arch==='hex'){const h=S.r+AR,a=AR*1.02,b=AR*.56;for(const [u,v] of [[-a,ys],[-b,h],[b,h],[a,ys]])A.push([c+u,v]);for(const [u,v] of [[-a-bw*1.15,ys],[-b-bw*.6,h+bw],[b+bw*.6,h+bw],[a+bw*1.15,ys]])B.unshift([c+u,v]);}
   else{for(let q=-10;q<=190;q+=10){const t=q*Math.PI/180;const y=Math.max(ys,S.r+Math.sin(t)*AR);A.unshift([c+Math.cos(t)*AR,y]);B.push([c+Math.cos(t)*(AR+bw),Math.max(ys,S.r+Math.sin(t)*(AR+bw))]);}}
   for(const q of B)q[1]=Math.min(q[1],top(c)-.05);sd(S.arch==='hex'||id==='daon'||id==='neoul'?'clad':'paint',[...A,...B],-.03,S.flare+.02,.014);}
 // doors, handles, side sculpt
 const dF=S.zF-AR-.14,dM=-.12,dR=S.zR+AR*.2;const seam=(p)=>sd('well',line(p,.011),.001,.0035,.001);
 const yb=z=>top(z)-S.RC*.7;seam([[dF,S.clad+.02],[dF-.01,yb(dF)]]);seam([[dM,S.clad+.02],[dM-.02,yb(dM)]]);{const e=S.zR+AR+.09;seam([[e+.02,S.clad+.02],[e,S.r+AR*.75],[e-.16,yb(e-.16)]]);}
 for(const z of [dM+.10,S.zR+AR+.10])sd('gloss',rect(z,top(z)-.185,z+.2,top(z)-.155),.0,.016,.006);
 sd('metal',rect(-.92,S.clad-.1,.86,S.clad-.075),.01,.03,.004);
 if(S.vent)sd('gloss',[[dF+.03,top(dF)-.30],[dF+.13,top(dF)-.12],[dF+.17,top(dF)-.12],[dF+.09,top(dF)-.30]],0,.014);
 // ----- cabin
 const C=S.cab,yB=z=>top(z)+.0,cHW=hw(-.4)-.075;
 const zfr=u=>mix(C.foot,C.rf,Math.pow(u,.94)),ztl=u=>mix(C.tail,C.rr,Math.pow(u,1.12)),cw=(u,z)=>{const b=mix(cHW,cHW-S.cab.tum,Math.pow(u,1.15));return b-.05*Math.pow(cl((z-.0)/1.3,0,1),2)-.05*Math.pow(cl((-z-1)/1.2,0,1),2);};
 const cy=(u,z)=>mix(Math.min(top(z),1.2)-.03,C.h+(z>-.3?-.018*Math.pow((z+.3),2)*3:-.035*Math.pow(z+.3,2)),u);
 const cabP=(u,v,s)=>{const z=mix(ztl(u),zfr(u),v);return [s*cw(u,z),cy(u,z),z];};
 const cabGrid=(k,u0,u1,v0,v1,o,nu=10,nv=30)=>{for(const s of [1,-1]){const P=[],I=[];for(let a=0;a<=nv;a++)for(let b=0;b<=nu;b++){const q=cabP(mix(u0,u1,b/nu),mix(v0,v1,a/nv),s);P.push(q[0]+s*o,q[1],q[2]);if(a&&b){const i=a*(nu+1)+b,w=i-nu-1;s<0?I.push(w-1,w,i-1,w,i,i-1):I.push(w-1,i-1,w,w,i-1,i);}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();put(k,g);}};
 cabGrid('glass',0,1,0,1,0);
 // screens: across from side to side, bowed
 const screen=(k,front,u0,u1,f,o)=>{const P=[],I=[],nx=16,nu=10;for(let a=0;a<=nu;a++)for(let b=0;b<=nx;b++){const u=mix(u0,u1,a/nu),z=front?zfr(u):ztl(u),x=(b/nx*2-1)*cw(u,z)*f,q=(x/cHW)**2,bw=front?.10:.05;P.push(x,cy(u,z)+o*.6,z+(front?1:-1)*(bw*(1-q)+o));if(a&&b){const i=a*(nx+1)+b,w=i-nx-1;front?I.push(w-1,w,i-1,w,i,i-1):I.push(w-1,i-1,w,w,i-1,i);}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();put(k,g);};
 screen('gloss',1,0,1,1,0);screen('glass',1,.06,.95,.93,.006);screen('gloss',0,0,1,1,0);screen('glass',0,.2,.88,.88,.006);
 // roof skin with rounded rim
 {const P=[],I=[],nx=20,nz=34,z0=C.rr-.05,z1=C.rf+.05,o=.012;for(let a=0;a<=nz;a++)for(let b=0;b<=nx;b++){const z=mix(z0,z1,a/nz),q=b/nx*2-1,e=Math.min(1,Math.min(a,nz-a)/3),w=cw(1,z)+o+.004,x=q*w,ed=Math.pow(Math.abs(q),7);P.push(x,cy(1,z)+.05*(1-ed)*mix(.35,1,Math.sqrt(e))-(ed>.99?.03:0),z+(a===nz?.05:a===0?-.03:0)*(1-q*q)*1.8);if(a&&b){const i=a*(nx+1)+b,h=i-nx-1;I.push(h-1,i-1,h,h,i-1,i);}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();put('roof',g);}
 // the slanted body-colour rear pillar, window rims, pillars
 const cabPoly=(k,p,o)=>{for(const s of [1,-1])sheet(k,p,-.004,o,(v,u,d)=>{const q=cabP(cl(u,-.02,1.01),v,s);q[0]+=s*d;return q;},.006);};
 const vOf=(z,u)=>(z-ztl(u))/(zfr(u)-ztl(u));
 const boxy=id==='bau';
 cabPoly('paint',boxy?[[vOf(S.cp-.10,0),0],[vOf(S.cp+.30,0),0],[vOf(S.cp+.10,1),1],[vOf(S.cp-.30,1),1]]:S.cab.rr>-1.3?[[0,0],[vOf(S.cp+.10,0),0],[vOf(S.cp-.12,.42),.42],[0,.50]]:[[0,0],[vOf(S.cp+.22,0),0],[vOf(S.cp-.02,1),1],[0,1]],.013);
 cabPoly('gloss',[[vOf(-.10,0),0],[vOf(-.02,0),0],[vOf(-.10,1),1],[vOf(-.17,1),1]],.007);
 cabPoly(boxy?'paint':'gloss',[[vOf(C.foot-.11,0),0],[1,0],[1,1],[vOf(C.rf-.09,1),1]],.009);
 cabPoly('gloss',[[0,0],[1,0],[1,.05],[0,.05]],.010);
 // mirrors
 for(const s of [1,-1]){const z=C.foot-.30,g=new THREE.SphereGeometry(.105,14,10);g.scale(1.05,.72,.62);g.translate(s*(cHW+.20),top(z)+.12,z);put('paint',g);const b=new THREE.BoxGeometry(.16,.03,.06);b.translate(s*(cHW+.07),top(z)+.06,z);put('gloss',b);}
 // ----- face. The mountain-peak light is shared by the whole family
 const W0=S.HW,ft=top(F),peak=(y,h,w,x0=0)=>fr('lamp',[[x0,y+h],[w,y],[w,y-.028],[x0+.02,y+h-.034],[x0,y+h-.034]],.02,.035,1,.003);
 const badge=(f,y)=>f('metal',[[0,y+.05],[.034,y-.004],[.058,y+.022],[.105,y-.05],[-.105,y-.05]],.022,.04,0,.006);
 const hex=(x,y,r)=>Array.from({length:6},(_,i)=>[x+Math.cos(i*Math.PI/3)*r,y+Math.sin(i*Math.PI/3)*r]);
 if(S.lamp==='pill'){fr('gloss',[[0,.80],[W0-.07,.80],[W0-.07,.69],[W0-.14,.63],[0,.63]],0,.02);fr('lens',[[W0-.34,.785],[W0-.1,.785],[W0-.1,.70],[W0-.15,.66],[W0-.34,.66]],.015,.035);fr('lamp',rect(W0-.32,.75,W0-.13,.775),.03,.042);peak(.70,.07,W0-.38);badge(fr,.845);}
 if(S.lamp==='blade'){const y=ft-.13;fr('gloss',[[0,y+.05],[W0-.10,y+.02],[W0-.05,y-.06],[W0-.34,y-.09],[0,y-.05]],0,.018);fr('lamp',[[W0-.36,y+.012],[W0-.09,y+.012],[W0-.075,y-.012],[W0-.36,y-.012]],.015,.034);fr('lens',[[W0-.34,y-.022],[W0-.08,y-.022],[W0-.10,y-.05],[W0-.32,y-.07]],.015,.03);peak(y-.012,.045,W0-.36);badge(fr,y+.10-.23+(id==='neoul'?0:-.0));}
 if(S.lamp==='hex'){fr('gloss',[[0,1.0],[W0-.05,1.0],[W0-.05,.80],[W0-.12,.74],[0,.74]],0,.03);for(const [x,r] of [[W0-.20,.095]]){fr('metal',hex(x,.872,r),.025,.045);fr('lens',hex(x,.872,r*.82),.04,.05);fr('lamp',line([[x-r*.6,.872],[x,.925],[x+r*.6,.872]],.028),.045,.058,1,.002);}for(let i=0;i<3;i++)fr('clad',rect(.05+i*.17,.78,.17+i*.17,.835),.02,.05);peak(.90,.05,W0-.34);badge(fr,1.055);}
 if(S.lamp==='split'){const y=ft-.12;fr('gloss',[[0,y+.035],[W0-.06,y+.02],[W0-.06,.66],[W0-.16,.60],[0,.60]],0,.022);fr('lamp',rect(W0-.40,y-.02,W0-.10,y+.006),.018,.036);fr('lens',[[W0-.27,.78],[W0-.09,.78],[W0-.11,.66],[W0-.24,.66]],.018,.04);fr('lamp',rect(W0-.23,.71,W0-.13,.735),.038,.05);peak(y-.012,.05,W0-.40);badge(fr,y-.13);for(let r=0;r<3;r++)for(let i=0;i<4;i++)fr('clad',hex(.10+i*.125+(r%2)*.062,.64+r*.055,.026),.02,.04);}
 // lower face
 if(S.grille==='slim'){fr('gloss',[[0,.52],[W0-.22,.52],[W0-.28,.42],[0,.42]],.012,.03);fr('metal',[[0,.40],[W0-.3,.40],[W0-.34,.365],[0,.365]],.015,.045);}
 if(S.grille==='low'||S.grille==='wide'){const y=S.grille==='low'?.60:.64;fr('gloss',[[0,y],[W0-.32,y],[W0-.20,.44],[W0-.26,.36],[0,.36]],.004,.024);for(let i=0;i<3;i++)fr('clad',rect(0,.41+i*.055,W0-.33+(2-i)*.03,.425+i*.055),.02,.045);fr('gloss',[[W0-.15,y+.02],[W0-.05,y-.02],[W0-.06,.42],[W0-.13,.38]],.0,.02);fr('lamp',rect(W0-.115,.50,W0-.095,y-.03),.018,.03);fr(S.grille==='wide'?'acc':'metal',[[0,.35],[W0-.2,.35],[W0-.03,.41],[W0-.03,.385],[W0-.18,.315],[0,.315]],.02,.07);}
 if(S.skid){fr('metal',[[0,S.sill+.14],[W0-.42,S.sill+.14],[W0-.50,S.sill-.03],[0,S.sill-.03]],.02,.055);for(const x of [W0-.30])fr('acc',rect(x-.035,S.sill+.03,x+.035,S.sill+.15),.02,.09);}
 // ----- tail
 const ty=top(T)-.12;
 rr('gloss',[[0,ty+.03],[W0-.06,ty+.03],[W0-.06,ty-.07],[W0-.3,ty-.09],[0,ty-.05]],0,.018);
 if(S.lamp==='hex'){rr('gloss',rect(W0-.17,.80,W0-.05,1.1),.0,.02);for(const y of [.86,.95,1.04])rr('red',rect(W0-.15,y-.028,W0-.07,y+.028),.018,.034);}
 else{rr('red',[[0,ty+.012],[W0-.3,ty-.022],[W0-.075,ty-.022],[W0-.075,ty-.052],[W0-.3,ty-.052],[0,ty-.018]],.016,.032,1,.003);rr('red',[[W0-.2,ty+.018],[W0-.075,ty+.018],[W0-.075,ty-.01],[W0-.2,ty-.01]],.016,.032,1,.003);}
 rr('clad',rect(0,S.clad+.0,.3,S.clad+.16),.0,.008);rr('metal',[[0,S.sill+.1],[W0-.36,S.sill+.1],[W0-.42,S.sill-.01],[0,S.sill-.01]],.02,.05);
 rr('well',line([[-W0+.12,S.clad+.2],[W0-.12,S.clad+.2]],.012),.004,.009,0,.001);
 badge(rr,ty-.17);
 if(S.diff){for(let i=0;i<3;i++)rr('gloss',rect(.08+i*.15,S.sill-.03,.10+i*.15,S.sill+.13),.02,.12);for(const s of [1,-1])for(const x of [.52,.64]){const g=new THREE.CylinderGeometry(.045,.045,.16,14,1,true);g.rotateX(Math.PI/2);const q=warp(s*x,S.sill+.07,T);g.translate(q[0],q[1],q[2]-.03);put('metal',g);}}
 // ----- hood and roof
 const hz0=C.foot+.12,hz1=F-.34;for(const x of [S.HW*.55])dk('well',line([[x,hz0],[x-.03,hz1]],.009),.001,.003,1,.001);dk('well',line([[-S.HW+.12,F-.12],[S.HW-.12,F-.12]],.01),.001,.003,0,.001);
 if(S.vent)dk('gloss',[[.16,hz0+.26],[.36,hz0+.20],[.34,hz0+.40],[.20,hz0+.46]],.001,.014);
 if(S.stripe===1){for(const x of [.09])dk('acc',rect(x,hz0-.1,x+.09,F-.13),.002,.005,1,.001);sd('acc',[[dF-.05,S.clad+.10],[dF-.05,S.clad+.2],[-1.0,S.clad+.29],[-1.0,S.clad+.25]],.002,.006,.001);}
 if(S.stripe===2)sd('acc',[[dF-.02,S.clad+.03],[dF-.02,S.clad+.055],[-1.0,S.clad+.055],[-1.0,S.clad+.03]],.002,.008,.001);
 const ry=C.h+.05,bx=(k,w,h,d,x,y,z,rx=0)=>{const g=new THREE.BoxGeometry(w,h,d);g.rotateX(rx);g.translate(x,y,z);put(k,g);},rw=cHW-C.tum;
 if(S.rack){for(const s of [1,-1]){bx('gloss',.035,.035,1.5,s*(rw-.06),ry+.045,-.62);for(const z of [.05,-1.25])bx('gloss',.03,.07,.08,s*(rw-.06),ry+.01,z);}
  if(S.rack>1){for(let i=0;i<5;i++)bx('clad',rw*2-.12,.022,.05,0,ry+.06,.05-i*.32);}}
 if(S.rack===3||S.bar){const y=ry+(S.bar?-.005:.05),z=C.rf-(S.bar?-.0:.02);bx('gloss',rw*1.6,.07,.09,0,y,z);for(let i=0;i<8;i++)bx('lamp',rw*.17,.036,.02,(i-3.5)*rw*.195,y,z+.046);}
 if(S.rack===2){bx('gloss',rw*1.5,.02,.03,0,ry+.115,.10);for(const s of [1,-1])bx('gloss',.02,.06,.03,s*rw*.74,ry+.09,.10);}
 const wing=(k,z,y,d,w)=>{const g=new THREE.BoxGeometry(w,.03,d,8,1,1);const p=g.attributes.position;for(let i=0;i<p.count;i++){const q=(p.getX(i)/w*2)**2;p.setZ(i,p.getZ(i)+q*.05);p.setY(i,p.getY(i)-q*.02);}g.rotateX(.12);g.translate(0,y,z);g.computeVertexNormals();put(k,g);};
 wing('roof',C.rr-.13,C.h+.0-.02,.26,rw*1.9);if(S.wing){wing('gloss',C.rr-.30,C.h+.05,.24,rw*1.95);for(const s of [1,-1])bx('gloss',.02,.09,.2,s*rw*.8,C.h+.0,C.rr-.24);}
 if(S.duck)rr('paint',[[0,top(T)+.02],[W0-.14,top(T)+.0],[W0-.16,top(T)-.05],[0,top(T)-.04]],-.02,.06);
 if(S.ladder){for(const s of [1])for(const x of [.42,.62])bx('gloss',.022,.62,.022,-x,1.5,T-.02+.06);for(let i=0;i<4;i++)bx('gloss',.2,.018,.022,-.52,1.26+i*.15,T-.02+.06);}
 // ----- meshes
 const car=new THREE.Group(),body=new THREE.Group();car.add(body);
 const red=M({color:0x4a0505,emissive:0xff1212,emissiveIntensity:1.1,side:2}),mats={...COM,red,paint:M({color:S.paint,roughness:.3,metalness:id==='daon'||id==='bau'?.08:.35,side:2}),roof:M({color:S.roof,roughness:.32,metalness:.2,side:2}),acc:M({color:S.acc,roughness:.45,metalness:.15,side:2})};
 let tris=0;for(const k in parts){let n=0;for(const g of parts[k])n+=g.attributes.position.count;const P=new Float32Array(n*3),Q=new Float32Array(n*3);let o=0;for(const g of parts[k]){P.set(g.attributes.position.array,o);Q.set(g.attributes.normal.array,o);o+=g.attributes.position.count*3;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));tris+=n/3;const m=new THREE.Mesh(g,mats[k]);m.name=k;m.castShadow=m.receiveShadow=k==='paint'||k==='clad'||k==='roof'||k==='glass';body.add(m);}
 wheels(car,S,id);return car;
}
function wheels(car,S,id){const list=[],r=S.r,w=S.w,x=S.HW+S.flare-w/2-.01;
 const tireG=(()=>{const p=[[r*.66,-w/2],[r*.93,-w/2],[r*.985,-w*.42],[r,-w*.3],[r,w*.3],[r*.985,w*.42],[r*.93,w/2],[r*.66,w/2]].map(a=>new THREE.Vector2(a[0],a[1]));const g=new THREE.LatheGeometry(p,40);g.rotateZ(-Math.PI/2);return g;})();
 const lug=new THREE.BoxGeometry(w*.42,r*.05,r*.10),rough=/bau|haemu/.test(id);
 for(const [z,front] of [[S.zF,true],[S.zR,false]])for(const s of [1,-1]){const pivot=new THREE.Group();pivot.position.set(s*x,r,z);car.add(pivot);const h=new THREE.Group();h.rotation.y=s>0?0:Math.PI;pivot.add(h);const spin=new THREE.Group();h.add(spin);
  const t=new THREE.Mesh(tireG,COM.tire);t.castShadow=true;spin.add(t);
  if(rough||id==='mir'){const I=new THREE.InstancedMesh(lug,COM.tire,52),m=new THREE.Matrix4();for(let k=0;k<52;k++){const a=k/52*Math.PI*2;m.makeRotationX(a);m.setPosition((k%2?1:-1)*w*.26,Math.cos(a)*r*1.005,Math.sin(a)*r*1.005);I.setMatrixAt(k,m);}spin.add(I);}
  const rim=/daon|haemu|solgae/.test(id)?COM.rimL:COM.rimD,add=(g,m)=>{const o=new THREE.Mesh(g,m);spin.add(o);return o;};
  const barrel=new THREE.CylinderGeometry(r*.67,r*.62,w*.8,32,1,true);barrel.rotateZ(Math.PI/2);add(barrel,COM.rimD);const back=new THREE.CircleGeometry(r*.64,28);back.rotateY(Math.PI/2);back.translate(w*.02,0,0);add(back,COM.well);
  const lip=new THREE.TorusGeometry(r*.655,r*.028,8,40);lip.rotateY(Math.PI/2);lip.translate(w*.44,0,0);add(lip,rim);
  const sp=(n,w0,w1,tw=0,mat=rim,d=.05)=>{for(let k=0;k<n;k++){const sh=new THREE.Shape([[-w0*r,r*.1],[w0*r,r*.1],[(w1+tw)*r,r*.645],[(-w1+tw)*r,r*.645]].map(a=>new THREE.Vector2(...a)));const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.006,bevelThickness:.008,bevelSegments:1});g.rotateZ(k/n*Math.PI*2);g.rotateY(Math.PI/2);g.translate(w*.40-d,0,0);add(g,mat);}};
  ({five:()=>sp(5,.10,.17),turbine:()=>sp(9,.035,.075,.14),steel:()=>{sp(6,.13,.20);},rally:()=>sp(8,.045,.07),split:()=>{sp(5,.04,.05,-.10);sp(5,.04,.05,.10);},blade:()=>{sp(7,.05,.10,.08);}})[S.wheel]();
  const cap=new THREE.CylinderGeometry(r*.13,r*.15,.05,6);cap.rotateZ(Math.PI/2);cap.translate(w*.40,0,0);add(cap,S.wheel==='blade'||S.wheel==='rally'?M({color:S.acc,roughness:.4,metalness:.3}):COM.metal);
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(r*.48,r*.48,.03,28).rotateZ(Math.PI/2),COM.metal);disc.position.x=w*.1;h.add(disc);
  if(/solgae|mir|haemu/.test(id)){const c=new THREE.Mesh(new THREE.BoxGeometry(.07,r*.42,r*.2),M({color:id==='solgae'?0xf0b428:id==='mir'?0xf2b632:0xe2452f,roughness:.45}));c.position.set(w*.14,r*.12,-r*.42);h.add(c);}
  list.push({pivot,spin,front,dir:s,roll:.37/r});}
}
// one mesh per material: every piece of the wheel that turns together
const WM=M({vertexColors:true,roughness:.36,metalness:.7,side:2});COM.wheel=WM;
function merge(list){let n=0;for(const [g] of list)n+=(g.index?g.index.count:g.attributes.position.count);const P=new Float32Array(n*3),Q=new Float32Array(n*3),C=new Float32Array(n*3);let o=0;
 for(const [g0,col] of list){const g=g0.index?g0.toNonIndexed():g0,c=new THREE.Color(col);P.set(g.attributes.position.array,o);Q.set(g.attributes.normal.array,o);for(let k=0;k<g.attributes.position.count;k++)c.toArray(C,o+k*3);o+=g.attributes.position.count*3;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));return g;}
const TPL={},share=o=>{o.userData.shared=true;return o;};for(const k in COM)share(COM[k]);
function template(id){if(TPL[id])return TPL[id];const g=draw(id),S=SPEC[id],pivots=g.children.slice(1),h=pivots[0].children[0],spin=h.children[0],metal=[],tire=[];
 for(const o of spin.children){if(o.isInstancedMesh){const m=new THREE.Matrix4();for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);tire.push([(o.geometry.toNonIndexed()).applyMatrix4(m),0xffffff]);}}else if(o.material===COM.tire)tire.push([o.geometry,0xffffff]);else metal.push([o.geometry,o.material.color]);}
 const still=h.children.slice(1).map(o=>[o.geometry.clone().applyMatrix4(new THREE.Matrix4().makeTranslation(o.position.x,o.position.y,o.position.z)),o.material.color]);
 return TPL[id]={S,body:g.children[0].children.map(o=>({k:o.name,g:share(o.geometry),m:o.material,sh:o.castShadow})),at:pivots.map(p=>p.position.toArray()),tire:share(merge(tire)),metal:share(merge(metal)),still:share(merge(still))};}
function build(id,opt={}){const t=template(id),S=t.S,car=new THREE.Group(),body=new THREE.Group();car.add(body);let red=null;
 for(const q of t.body){let m=q.m;if(q.k==='red')m=red=m.clone();else if(q.k==='paint'&&opt.color!=null){m=m.clone();m.color.set(opt.color);}else if(q.k==='roof'&&opt.color!=null){m=m.clone();m.color.set(0x15191d);}else m.userData.shared=true;
  if(m!==q.m)m.userData.shared=false;const o=new THREE.Mesh(q.g,m);o.name=q.k;o.castShadow=o.receiveShadow=q.sh;body.add(o);}
 car.userData.wheels=t.at.map((p,i)=>{const s=i%2?-1:1,pivot=new THREE.Group();pivot.position.fromArray(p);car.add(pivot);const h=new THREE.Group();h.rotation.y=s>0?0:Math.PI;pivot.add(h);const spin=new THREE.Group();h.add(spin);
  const a=new THREE.Mesh(t.tire,COM.tire);a.castShadow=true;spin.add(a,new THREE.Mesh(t.metal,WM));h.add(new THREE.Mesh(t.still,WM));return {pivot,spin,front:i<2,dir:s,roll:.37/S.r};});
 car.userData.body=body;car.userData.brakeMat={set emissiveIntensity(v){red.emissiveIntensity=v>2?4:1.1;}};return car;}
// what the driver sees of the bonnet: the pieces in front of the windscreen
const HD={};
function hood(id,opt={}){const t=template(id),f=t.S.cab.foot;const L=HD[id]||(HD[id]=t.body.filter(q=>/^(paint|acc|gloss|well)$/.test(q.k)).map(q=>{const p=q.g.attributes.position.array,n=q.g.attributes.normal.array,cut=q.k==='gloss'?f+.14:f-.04,P=[],N=[],up={acc:.012,gloss:.008,well:.005}[q.k]||0;
  for(let k=0;k<p.length;k+=9)if(Math.min(p[k+2],p[k+5],p[k+8])>cut&&Math.min(p[k+1],p[k+4],p[k+7])>t.S.clad+.12)for(let j=0;j<9;j++){P.push(p[k+j]+(j%3===1?up:0));N.push(n[k+j]);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return {k:q.k,g:share(g),m:q.m};}));
 return L.map(q=>{if(q.k!=='paint')return q;const m=q.m.clone();m.userData.shared=false;if(opt.color!=null)m.color.set(opt.color);m.roughness=.55;m.metalness=.12;return {...q,m};});}
return {SPEC,build,hood,COM};};