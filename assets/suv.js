/* ALPINE RUSH: 쿠페형 SUV 6대. 사진·외부 모델 없이 전부 수치로 그린 자체 디자인. 만드는 법: 제작 자료/suv72.js */
window.SUV_KIT=function(THREE){
const LO='ontouchstart' in window,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sm=(v,a,b)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t);};
const lin=(t,z)=>{if(z<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(z<=t[i][0]){const u=(z-t[i-1][0])/(t[i][0]-t[i-1][0]||1);return mix(t[i-1][1],t[i][1],u);}return t[t.length-1][1];};
// piecewise straight line with rounded corners of width w
const cv=(t,w=.05)=>typeof t==='function'?t:z=>{let s=0;for(let i=0;i<9;i++)s+=lin(t,z+(i/8-.5)*w)*(i===0||i===8?.5:1);return s/8;};
const M=o=>new THREE.MeshStandardMaterial({side:2,...o});
const COM={clad:M({color:0x17191b,roughness:.72,metalness:.1}),gloss:M({color:0x07090b,roughness:.12,metalness:.5}),glass:M({color:0x3a4c5a,roughness:.09,metalness:.9}),metal:M({color:0xa9b0b5,roughness:.3,metalness:.85}),
 dark:M({color:0x2c3135,roughness:.42,metalness:.6}),well:M({color:0x050607,roughness:1}),tire:M({color:0x141516,roughness:.93}),rimD:M({color:0x24282b,roughness:.35,metalness:.75}),rimL:M({color:0x8d9498,roughness:.34,metalness:.8}),
 lamp:M({color:0xdfeaf2,emissive:0xf4f8ff,emissiveIntensity:2.2}),amber:M({color:0x7a3c00,emissive:0xff8a1a,emissiveIntensity:.9}),lens:M({color:0x8ea3b0,roughness:.08,metalness:.6,emissive:0xbfd6ea,emissiveIntensity:.35}),red:M({color:0x4a0505,emissive:0xff1212,emissiveIntensity:1.1}),pil:M({color:0x030405,roughness:.55,metalness:0}),seam:M({color:0x0a0b0c,roughness:.9})};
const SPEC=(()=>{
// 여섯 대가 함께 쓰는 마감: 이어진 유리 띠, 평평한 손잡이, 얇은 아래 덮개
const shell=(o,p)=>{const {S,pl,ln,rect,maps,G,B,RT,T,cv,spoil,trim,mirror,quilt}=o,K=S.cab,E=K.edge||.045,yl=cv(p.belt,.2),yU=z=>RT(z)-E-(p.top||.012);
  // windscreen and rear glass reach almost round the corner, so the pillars stay thin
  pl('wind','glass',[[0,p.ws[0]],[1.54,p.ws[0]],[1.54,p.ws[1]],[0,p.ws[1]]],.005,-.002);
  let bt=9;for(let u=3.55;u<=5;u+=.05){let y=K.h;for(let i=0;i<8;i++)y=RT(G(u,y)[2]);bt=Math.min(bt,y-E-.014);}pl('back','glass',[[0,p.bk[0]],[1.42,p.bk[0]],[1.42,bt],[0,bt]],.005,-.002);if(p.lip)spoil(p.lipk||'gloss',{deck:1,th:.024,...p.lip});
  let y0=yl(1),y1=yU(.3);for(let i=0;i<8;i++){y0=yl(G(1.76,y0)[2]);y1=yU(G(1.76,y1)[2]);}
  const q=[];for(let i=0;i<=8;i++){const y=y0+(y1-y0)*i/8;q.push([G(1.76,y)[2],y]);}const zf=q[8][0];for(let i=1;i<=24;i++){const z=zf+(p.end[0]-zf)*i/24;q.push([z,yU(z)]);}for(let i=1;i<p.end.length;i++)q.push(p.end[i]);const zt=q[q.length-1][0],zb=q[0][0];for(let i=1;i<24;i++){const z=zt+(zb-zt)*i/24;q.push([z,yl(z)]);}
  {const U=q.slice(0,9+24+p.end.length-1),hi=z=>{for(let i=1;i<U.length;i++)if(z>=U[i][0]){const a=U[i-1],b=U[i],d=a[0]-b[0];return d>1e-6?b[1]+(a[1]-b[1])*(z-b[0])/d:b[1];}return U[U.length-1][1];};quilt('glass',zb,zt+.002,44,z=>yl(z),z=>Math.max(yl(z)+.001,hi(z)),.008);}
  for(const z of p.pil){const a=yl(z)+.004,b=yU(z)-.004;ln('cside',[[z,a],[z-.012,b]],.05,'pil',.0105);ln('cside',[[z,a-.02],[z-.012,b]],.005,'seam',.012);}
  if(p.chrome){const c=[];for(let i=0;i<=20;i++){const z=zb-.02+(zt-zb+.04)*i/20;c.push([z,yl(z)-.013]);}ln('cside',c,.010,p.chrome,.007);}
  for(const d of p.doors)ln('side',d,.006);
  for(const [z,y] of p.han){const a=[z,y],b=[z-.19,y+.004];ln('side',[[a[0],a[1]-.013],[b[0],b[1]-.013]],.004);ln('side',[[a[0],a[1]+.013],[b[0],b[1]+.013]],.004);ln('side',[[a[0],a[1]-.013],[a[0],a[1]+.013]],.004);ln('side',[[b[0],b[1]-.013],[b[0],b[1]+.013]],.004);}
  if(p.arch)trim(p.arch[0],[[-.012,-.10],[-.004,.003],[.006,.008],[p.arch[1],.008],[p.arch[1]+.008,-.004]],p.arch[2]||.3);
  if(p.sp)spoil(p.spk||'roof',p.sp);mirror(...p.mir);};
// 바람막이 휠: 넓은 날개 사이에 가는 틈
const blade=(w,n,pts,mt,o=0,d=.04)=>{const k=5;for(let i=0;i<k;i++)w.sp(n,pts.map(([r,a,b])=>[r,a+(b-a)*i/k,a+(b-a)*(i+1)/k]),mt,d,o);};
const mark=(pl,y,d=.012)=>{pl('front','metal',[[0,y],[.034,y],[.011,y+.040],[0,y+.029]],d,0,.002);pl('front','metal',[[.040,y],[.062,y],[.035,y+.032],[.025,y+.023]],d,0,.002);};
const crease=(z,y,line,amp,{sm})=>{const d=y-line;return d<0?amp*(1-sm(-d,0,.17)):amp*(1-sm(d,0,.035));};
const both=(f)=>f;
return {
// 다온: 작은 도심형. 둥글린 상자, 짧은 앞뒤, 위로 올라가는 창 아래선
daon:{paint:0xe9ecea,roof:0x2d6f78,acc:0x2d6f78,pm:.08,HW:.815,zF:1.27,zR:-1.27,r:.375,w:.235,trk:.035,gap:.045,arch:'round',rim:.78,rimC:'L',
 sec:[[.26,-.07],[.40,.0],[.60,.030],[.78,.032],[.90,.015],[1.05,-.05]],plan:[[-2.0,-.11],[-1.3,-.005],[0,-.02],[1.25,0],[2.0,-.11]],fl:{f:.045,r:.055,b:.04,w:.62},
 nose:[[.24,1.82],[.34,1.91],[.50,1.95],[.66,1.945],[.78,1.90],[.90,1.78],[1.0,1.62]],tail:[[.28,-1.80],[.42,-1.89],[.66,-1.935],[.90,-1.945],[1.02,-1.955],[1.12,-1.96]],
 top:[[-2.05,1.135],[-1.86,1.12],[-1.7,1.095],[-1.3,1.085],[-0.4,1.02],[0.6,0.985],[1.1,0.985],[1.5,0.93],[1.95,0.83]],sill:[[-2,.31],[-1.75,.26],[1.75,.25],[2,.30]],clad:[[-2,.40],[-1.75,.33],[0,.315],[1.75,.32],[2,.33]],edge:.075,crown:.045,F:{R:.40,n:2.5,bow:.13},B:{R:.34,n:2.6,bow:.09},crease:.06,nr:.10,
 hood:(x,z,{sm})=>.012*sm(x,.28,.50)*(1-sm(x,.56,.70)),side:(z,y,h)=>-.018*h.sm(1.0-Math.abs(z),0,.5)*h.sm(y,.34,.48)*(1-h.sm(y,.52,.70)),
 cab:{base:.92,h:1.58,f:[[.92,1.30],[1.02,1.13],[1.30,.76],[1.58,.36]],r:[[.92,-1.90],[1.10,-1.84],[1.28,-1.60],[1.44,-1.26],[1.58,-.86]],rr:.14,sec:[[.92,.755],[1.05,.735],[1.58,.605]],plan:[[-1.9,-.12],[-1.1,-.025],[0,0],[1.2,-.03]],top:[[-1.6,1.34],[-1.1,1.475],[-.55,1.56],[-.1,1.585],[.4,1.57]],F:{R:.24,n:2.4,bow:.20},B:{R:.24,n:2.5,bow:.09},Rz:.22,Rz2:.24,edge:.055,crown:.03},
 wheel:w=>{blade(w,5,[[.12,-.07,.07],[.34,-.14,.14],[w.R-.05,-.38,.38]]);},
 build(o){const {pl,ln,rr,rect,box}=o;
  shell(o,{belt:[[-1.7,1.195],[-.9,1.115],[.2,1.045],[1.2,1.03]],ws:[1.02,1.525],bk:[1.13,1.49],end:[-.95,[-1.20,1.365],[-1.52,1.20]],pil:[-.07],doors:[[[.86,.34],[.84,.62],[.80,.95]],[[-.08,.34],[-.08,1.0]],[[-.76,.34],[-.86,.62],[-.92,.90],[-.92,1.04]]],han:[[.13,.89],[-.62,.925]],arch:['gloss',.020],mir:[.90,1.10,.80,.15,'acc']});
  // face: smooth body-coloured nose, two soft square lamps joined by a hairline of light
  pl('front','gloss',[[0,.690],[.44,.690],[.47,.655],[.52,.640],[.68,.640],[.715,.675],[.715,.745],[.68,.780],[.52,.780],[.47,.765],[.44,.730],[0,.730]],.006,-.004,.004);
  pl('front','lamp',rr(.500,.655,.700,.765,.035),.011,.004,.002);pl('front','gloss',rr(.516,.669,.684,.751,.026),.014,.006,.002);pl('front','lens',rr(.540,.686,.605,.734,.012),.018,.01,.003);pl('front','lens',rr(.616,.686,.668,.734,.012),.018,.01,.003);pl('front','lamp',rect(0,.707,.500,.713),.011,.004,.001);
  mark(pl,.610,.008);
  pl('front','gloss',[[0,.315],[.46,.315],[.56,.345],[.50,.435],[0,.435]],.008,-.03,.014);for(let i=0;i<2;i++)pl('front','dark',rect(0,.350+i*.036,.45-i*.0,.358+i*.036),.016,.004,.002);pl('front','gloss',[[.655,.40],[.690,.40],[.715,.545],[.690,.55]],.006,-.012,.006);
  ln('deck',[[0.6,1.1],[0.62,1.45],[0.56,1.53]],.006,'seam',.006);
  pl('rear','gloss',[[0,.805],[.44,.805],[.50,.770],[.69,.770],[.72,.800],[.72,.880],[.69,.905],[.50,.905],[.44,.865],[0,.865]],.006,-.004,.004);pl('rear','red',rr(.515,.785,.705,.892,.03),.011,.004,.002);pl('rear','gloss',rr(.532,.800,.688,.877,.02),.014,.006,.002);pl('rear','red',rr(.555,.822,.665,.856,.012),.018,.008,.002);pl('rear','red',rect(0,.831,.515,.839),.011,.004,.001);
  pl('rear','gloss',[[0,.33],[.52,.33],[.62,.39],[.54,.47],[0,.47]],.008,-.03,.012);pl('rear','clad',rect(0,.56,.24,.665),.004,-.008,.006);
 }},
// 너울: 지붕이 꼬리까지 한 번에 흐르는 쿠페형
neoul:{paint:0x1f5f9e,roof:0x10151a,acc:0xbfd6e6,lift:.055,HW:.865,zF:1.45,zR:-1.45,r:.42,w:.255,trk:.035,gap:.045,arch:'round',rim:.80,rimC:'D',
 sec:[[.26,-.08],[.40,-.005],[.60,.028],[.80,.034],[.92,.015],[1.08,-.06]],plan:[[-2.3,-.17],[-1.5,-.012],[-.1,-.035],[1.4,0],[2.25,-.15]],fl:{f:.050,r:.075,b:.04,w:.75},
 nose:[[.25,2.10],[.35,2.20],[.49,2.24],[.64,2.23],[.74,2.18],[.83,2.05],[.95,1.82]],tail:[[.32,-2.02],[.46,-2.12],[.70,-2.19],[.90,-2.235],[1.02,-2.265],[1.16,-2.29]],
 top:[[-2.35,1.165],[-2.16,1.135],[-1.98,1.09],[-1.76,1.075],[-1.7,1.075],[-0.8,1.02],[0.3,0.975],[1.15,0.985],[1.6,0.93],[2,0.845],[2.25,0.785]],sill:[[-2.3,.33],[-2.0,.27],[2.0,.24],[2.25,.29]],clad:[[-2.3,.50],[-2.0,.41],[0,.365],[2.0,.36],[2.25,.36]],edge:.060,crown:.050,F:{R:.42,n:2.5,bow:.16},B:{R:.38,n:2.5,bow:.12},crease:.07,nr:.11,
 hood:(x,z,{sm})=>.014*sm(x,.26,.48)*(1-sm(x,.54,.72)),side:(z,y,h)=>-.030*h.sm(1.15-Math.abs(z),0,.7)*h.sm(y,.34,.50)*(1-h.sm(y,.56,.78))+crease(z,y,.845-.03*z,.010,h)*h.sm(1.9-Math.abs(z),0,.7),
 cab:{base:.92,h:1.60,f:[[.92,1.42],[1.02,1.24],[1.30,.78],[1.60,.20]],r:[[.92,-2.17],[1.08,-2.10],[1.28,-1.80],[1.46,-1.42],[1.60,-1.0]],rr:.14,sec:[[.92,.785],[1.05,.755],[1.60,.575]],plan:[[-2.2,-.23],[-1.2,-.045],[0,0],[1.3,-.04]],top:[[-1.9,1.33],[-1.3,1.49],[-.7,1.575],[-.1,1.60],[.5,1.575]],F:{R:.28,n:2.35,bow:.24},B:{R:.28,n:2.4,bow:.12},Rz:.26,Rz2:.30,edge:.055,crown:.035},
 wheel:w=>{blade(w,10,[[.12,-.035,.035],[.40,-.02,.09],[w.R-.045,.06,.36]]);},
 build(o){const {pl,ln,rect,rr,tube}=o;
  shell(o,{belt:[[-2,1.185],[-1.2,1.10],[.1,1.035],[1.3,1.025]],ws:[1.02,1.535],bk:[1.13,1.47],end:[-1.10,[-1.40,1.375],[-1.76,1.195]],pil:[-.12],chrome:'acc',doors:[[[.98,.34],[.95,.62],[.90,.94]],[[-.13,.34],[-.13,.99]],[[-.88,.35],[-.99,.62],[-1.06,.90],[-1.06,1.02]]],han:[[.09,.885],[-.74,.915]],arch:['clad',.032],mir:[.95,1.10,.92,.15]});
  // face: one unbroken line of light folded down at the ends
  pl('front','gloss',[[0,.668],[.52,.668],[.66,.640],[.755,.610],[.775,.655],[.70,.690],[.54,.704],[0,.704]],.006,-.004,.004);pl('front','lamp',[[0,.684],[.52,.684],[.67,.662],[.765,.636],[.768,.646],[.68,.674],[.53,.696],[0,.696]],.011,.004,.0015);
  for(let i=0;i<3;i++){const a=.55+i*.058;pl('front','lens',[[a,.6655-i*.011],[a+.044,.658-i*.011],[a+.044,.671-i*.010],[a,.678-i*.010]],.010,.003,.002);}
  mark(pl,.590,.008);
  pl('front','gloss',[[0,.30],[.50,.30],[.60,.335],[.50,.455],[0,.465]],.008,-.03,.012);for(let i=0;i<3;i++)pl('front','dark',rect(0,.342+i*.034,.47,.349+i*.034),.016,.004,.002);pl('front','gloss',[[.665,.385],[.705,.40],[.745,.545],[.715,.55]],.006,-.014,.006);
  ln('deck',[[0.63,1.2],[0.65,1.55],[0.58,1.73]],.006,'seam',.006);
  pl('rear','gloss',[[0,.885],[.50,.885],[.76,.860],[.77,.905],[.52,.930],[0,.930]],.006,-.004,.004);pl('rear','red',[[0,.901],[.50,.901],[.76,.876],[.763,.889],[.51,.914],[0,.914]],.012,.004,.0015);
  pl('rear','gloss',[[0,.35],[.52,.35],[.66,.42],[.56,.49],[0,.505]],.008,-.03,.012);pl('rear','clad',rect(0,.60,.25,.71),.004,-.008,.006);
 }},
// 바우: 반듯하지만 모서리를 다듬은 정통 SUV
bau:{paint:0x6f7a4a,roof:0xe6e2d3,acc:0xe08a2c,pm:.08,HW:.875,zF:1.46,zR:-1.44,r:.405,w:.255,trk:.03,gap:.055,arch:'sq',rim:.72,rimC:'D',tread:1,
 sec:[[.34,-.06],[.48,-.005],[.70,.018],[.96,.020],[1.08,.008],[1.22,-.04]],plan:[[-2.3,-.10],[-1.5,-.005],[0,-.015],[1.4,0],[2.2,-.09]],fl:{f:.030,r:.035,b:.05,w:.40},
 nose:[[.34,2.08],[.44,2.15],[.62,2.185],[.86,2.18],[1.00,2.14],[1.10,2.05],[1.2,1.90]],tail:[[.38,-2.06],[.50,-2.13],[.78,-2.165],[1.06,-2.175],[1.22,-2.185]],
 top:[[-2.3,1.225],[-2.08,1.2],[-1.9,1.165],[-0.5,1.145],[1,1.135],[1.6,1.105],[2.2,1.055]],sill:[[-2.2,.42],[-1.95,.35],[1.95,.34],[2.2,.40]],clad:[[-2.2,.50],[-1.95,.45],[0,.43],[1.95,.44],[2.2,.48]],edge:.055,crown:.030,F:{R:.30,n:2.8,bow:.09},B:{R:.26,n:2.9,bow:.06},crease:.045,nr:.08,
 hood:(x,z,{sm})=>.016*sm(.56-x,0,.10),side:(z,y,h)=>-.016*h.sm(1.05-Math.abs(z),0,.35)*h.sm(y,.46,.58)*(1-h.sm(y,.66,.80)),
 cab:{base:1.08,h:1.76,f:[[1.08,1.22],[1.18,1.10],[1.50,.84],[1.80,.56]],r:[[1.08,-2.11],[1.22,-2.06],[1.40,-1.84],[1.60,-1.50],[1.76,-1.12]],rr:.14,sec:[[1.08,.82],[1.20,.80],[1.80,.685]],plan:[[-2.1,-.08],[-1.2,-.015],[0,0],[1.1,-.02]],top:[[-1.75,1.52],[-1.2,1.665],[-.6,1.74],[-.1,1.76],[.6,1.745]],F:{R:.20,n:2.7,bow:.14},B:{R:.20,n:2.8,bow:.06},Rz:.18,Rz2:.18,edge:.05,crown:.025},
 wheel:w=>{blade(w,6,[[.12,-.075,.075],[.34,-.10,.10],[w.R-.05,-.25,.25]]);},
 build(o){const {pl,ln,rect,rr,tube,box}=o;
  shell(o,{belt:[[-2,1.225],[1.2,1.205]],ws:[1.19,1.735],bk:[1.25,1.69],end:[-1.16,[-1.46,1.515],[-1.80,1.24]],pil:[-.02],doors:[[[.92,.46],[.91,.8],[.90,1.10]],[[-.03,.46],[-.03,1.10]],[[-.82,.47],[-.92,.76],[-.98,.96],[-.98,1.11]]],han:[[.18,1.01],[-.70,1.015]],arch:['clad',.040,.42],mir:[.985,1.27,.86,.15,'clad']});
  pl('cside','paint',[[-1.03,1.165],[-1.23,1.165],[-1.10,1.625],[-.93,1.640]],.012,-.004,.008);
  // face: flush dark panel, round six-sided lamps, four slim slots
  const hex=(x,y,r)=>{const a=[];for(let i=0;i<6;i++){const t=i/6*Math.PI*2;a.push([x+Math.cos(t)*r,y+Math.sin(t)*r]);}return a;};
  pl('front','gloss',[[0,.785],[.60,.785],[.735,.800],[.765,.865],[.735,.945],[.60,.960],[0,.960]],.007,-.004,.006);pl('front','lamp',hex(.640,.873,.078),.013,.005,.002);pl('front','gloss',hex(.640,.873,.066),.016,.008,.002);pl('front','lens',hex(.640,.873,.048),.021,.012,.004);pl('front','lamp',rect(0,.869,.555,.877),.012,.004,.001);
  mark(pl,.690,.008);
  pl('front','clad',[[0,.42],[.58,.42],[.74,.50],[.74,.60],[.58,.62],[0,.62]],.010,-.02,.012);for(let i=0;i<2;i++)pl('front','gloss',rr(-.0001,.50+i*.05,.44,.528+i*.05,.008).map(a=>[Math.max(0,a[0]),a[1]]),.014,.004,.003);pl('front','metal',[[0,.415],[.34,.415],[.30,.468],[0,.468]],.016,.0,.006);
  pl('front','amber',[[.70,.555],[.74,.555],[.74,.575],[.70,.575]],.016,.006,.002);
  ln('deck',[[0.7,1.02],[0.7,1.75],[0.62,1.87]],.006,'seam',.006);
  for(const x of [.60])tube('clad',[[x,1.735,.34],[x,1.782,.24],[x,1.797,-.3],[x,1.755,-.86],[x,1.695,-.98]],.015);
  pl('rear','gloss',[[.665,.80],[.755,.80],[.755,1.035],[.665,1.035]],.006,-.004,.006);pl('rear','red',rr(.678,.925,.742,1.022,.012),.012,.004,.002);pl('rear','red',rr(.678,.813,.742,.910,.012),.012,.004,.002);pl('rear','gloss',rect(0,.905,.665,.940),.006,-.004,.003);
  pl('rear','clad',[[0,.44],[.58,.44],[.74,.50],[.74,.60],[.58,.63],[0,.63]],.010,-.02,.012);pl('rear','metal',[[0,.44],[.34,.44],[.30,.49],[0,.49]],.016,0,.006);pl('rear','clad',rect(0,.72,.25,.83),.004,-.008,.006);
 }},
// 해무: 랠리 감각의 스포츠 SUV. 떠 있는 지붕, 칼로 자른 듯한 꼬리
haemu:{paint:0xd7dde2,roof:0x15191d,acc:0xe2452f,HW:.865,zF:1.43,zR:-1.41,r:.405,w:.255,trk:.035,gap:.055,arch:'round',rim:.73,rimC:'D',cap:1,cal:0xe2452f,tread:1,
 sec:[[.32,-.07],[.46,0],[.66,.028],[.88,.034],[.99,.018],[1.14,-.05]],plan:[[-2.2,-.12],[-1.4,-.008],[0,-.035],[1.4,0],[2.2,-.13]],fl:{f:.055,r:.070,b:.05,w:.55},
 nose:[[.32,2.02],[.42,2.11],[.58,2.16],[.74,2.155],[.86,2.10],[.96,1.98],[1.06,1.80]],tail:[[.38,-1.94],[.52,-2.04],[.78,-2.10],[1.0,-2.135],[1.12,-2.155],[1.25,-2.17]],
 top:[[-2.25,1.245],[-2.08,1.22],[-1.9,1.18],[-1.76,1.165],[-1.5,1.165],[-0.7,1.095],[0.3,1.055],[1.1,1.055],[1.55,1.01],[2.15,0.9]],sill:[[-2.15,.42],[-1.9,.34],[1.95,.32],[2.15,.38]],clad:[[-2.15,.54],[-1.9,.46],[0,.42],[1.95,.42],[2.15,.44]],edge:.065,crown:.045,F:{R:.38,n:2.5,bow:.13},B:{R:.32,n:2.6,bow:.09},crease:.055,nr:.09,
 hood:(x,z,{sm})=>.020*sm(.42-x,0,.12),side:(z,y,h)=>-.032*h.sm(1.05-Math.abs(z),0,.5)*h.sm(y,.44,.58)*(1-h.sm(y,.64,.84))+crease(z,y,.915-.03*z,.010,h)*h.sm(1.85-Math.abs(z),0,.6),
 cab:{base:1.0,h:1.66,f:[[1.0,1.34],[1.10,1.17],[1.38,.78],[1.68,.32]],r:[[1.0,-2.08],[1.18,-2.00],[1.36,-1.72],[1.52,-1.36],[1.66,-.96]],rr:.14,sec:[[1.0,.80],[1.13,.775],[1.68,.615]],plan:[[-2.1,-.15],[-1.2,-.03],[0,0],[1.2,-.03]],top:[[-1.75,1.40],[-1.2,1.545],[-.6,1.64],[-.15,1.665],[.4,1.65]],F:{R:.24,n:2.5,bow:.20},B:{R:.22,n:2.6,bow:.09},Rz:.22,Rz2:.24,edge:.05,crown:.03},
 wheel:w=>{blade(w,6,[[.12,-.06,.06],[.36,-.05,.09],[w.R-.05,-.10,.32]]);},
 build(o){const {pl,ln,rect,rr,tube}=o;
  shell(o,{belt:[[-1.9,1.275],[-1.0,1.185],[.2,1.115],[1.25,1.105]],ws:[1.10,1.615],bk:[1.225,1.565],end:[-.78,[-.98,1.41],[-1.14,1.205]],pil:[-.09],doors:[[[.93,.44],[.91,.70],[.87,1.02]],[[-.10,.44],[-.10,1.06]],[[-.82,.45],[-.94,.72],[-1.0,.98],[-1.0,1.10]]],han:[[.12,.965],[-.70,1.0]],arch:['clad',.036,.40],mir:[.965,1.18,.86,.15]});
  pl('cside','paint',[[-1.0,1.175],[-1.78,1.175],[-1.62,1.30],[-1.40,1.415],[-1.16,1.475],[-1.01,1.475],[-1.03,1.42],[-1.20,1.20]],.013,-.004,.010);
  // face: thin dark visor with two rows of small lights
  pl('front','gloss',[[0,.745],[.58,.745],[.735,.725],[.765,.765],[.735,.815],[.58,.830],[0,.830]],.007,-.004,.005);for(let i=0;i<4;i++){const a=.445+i*.072;pl('front','lamp',[[a,.768-i*.003],[a+.054,.766-i*.003],[a+.058,.806-i*.004],[a+.004,.809-i*.004]],.013,.005,.002);}for(let i=0;i<5;i++)pl('front','lens',rect(.045+i*.078,.782,.092+i*.078,.794),.012,.004,.002);
  mark(pl,.655,.008);
  pl('front','clad',[[0,.395],[.56,.395],[.72,.47],[.70,.57],[.54,.60],[0,.60]],.010,-.025,.012);for(let i=0;i<3;i++)pl('front','dark',rect(0,.475+i*.036,.48,.485+i*.036),.018,.006,.002);pl('front','metal',[[0,.39],[.36,.39],[.31,.44],[0,.44]],.016,0,.006);pl('front','acc',[[.60,.445],[.68,.485],[.68,.50],[.60,.46]],.016,.006,.002);
  ln('deck',[[0.64,1.14],[0.66,1.5],[0.6,1.73]],.006,'seam',.006);pl('deck','acc',[[.30,1.36],[.345,1.36],[.338,1.80],[.30,1.80]],.0035,.002,0);pl('side','acc',[[.80,.468],[-.70,.468],[-.70,.480],[.80,.480]],.006,.001,0);
  pl('rear','gloss',[[0,.930],[.56,.930],[.745,.915],[.755,.995],[.56,1.010],[0,1.010]],.007,-.004,.005);for(let i=0;i<4;i++){const a=.46+i*.070;pl('rear','red',[[a,.950-i*.002],[a+.052,.950-i*.002],[a+.052,.990-i*.002],[a,.990-i*.002]],.013,.005,.002);}pl('rear','red',rect(0,.966,.45,.974),.012,.004,.001);
  pl('rear','clad',[[0,.44],[.56,.44],[.72,.52],[.70,.61],[.54,.64],[0,.64]],.010,-.025,.012);pl('rear','metal',[[0,.44],[.36,.44],[.31,.49],[0,.49]],.016,0,.006);pl('rear','clad',rect(0,.725,.25,.835),.004,-.008,.006);
  for(const x of [.53])tube('clad',[[x,1.642,.12],[x,1.686,.02],[x,1.694,-.35],[x,1.640,-.80],[x,1.590,-.90]],.013);
 }},
// 솔개: 고성능. 낮은 코, 넓은 뒤 어깨
solgae:{paint:0xc2321f,roof:0x111417,acc:0x111417,lift:.065,HW:.875,zF:1.46,zR:-1.43,r:.42,w:.28,trk:.045,gap:.040,arch:'round',rim:.81,rimC:'L',cal:0xf0b428,
 sec:[[.22,-.08],[.36,-.005],[.56,.022],[.78,.038],[.90,.022],[1.06,-.07]],plan:[[-2.25,-.13],[-1.5,0],[-.15,-.05],[1.4,0],[2.25,-.15]],fl:{f:.070,r:.105,b:.03,w:.70},
 nose:[[.20,2.12],[.30,2.20],[.44,2.235],[.62,2.225],[.70,2.19],[.78,2.08],[.90,1.84]],tail:[[.30,-2.00],[.44,-2.10],[.68,-2.165],[.88,-2.205],[1.0,-2.245],[1.15,-2.28]],
 top:[[-2.35,1.165],[-2.14,1.125],[-1.96,1.075],[-1.78,1.062],[-1.6,1.065],[-0.7,0.985],[0.3,0.945],[1.1,0.965],[1.55,0.935],[2,0.835],[2.25,0.76]],sill:[[-2.25,.30],[-1.95,.23],[2.0,.20],[2.25,.24]],clad:[[-2.25,.44],[-1.95,.31],[0,.275],[2.0,.26],[2.25,.27]],edge:.055,crown:.040,F:{R:.40,n:2.6,bow:.17},B:{R:.36,n:2.5,bow:.11},crease:.06,nr:.05,
 hood:(x,z,{sm})=>-.022*sm(x,.30,.40)*(1-sm(x,.46,.74))*sm(z,.95,1.4),side:(z,y,h)=>-.050*h.sm(1.10-Math.abs(z),0,.75)*h.sm(y,.30,.48)*(1-h.sm(y,.56,.80))+crease(z,y,.80-.05*z,.012,h)*h.sm(1.2-Math.abs(z),0,.6),
 cab:{base:.90,h:1.53,f:[[.90,1.38],[1.0,1.20],[1.26,.77],[1.53,.24]],r:[[.90,-2.13],[1.06,-2.05],[1.22,-1.78],[1.38,-1.42],[1.53,-.98]],rr:.14,sec:[[.90,.765],[1.02,.735],[1.53,.560]],plan:[[-2.1,-.20],[-1.2,-.04],[0,0],[1.3,-.04]],top:[[-1.8,1.25],[-1.2,1.42],[-.6,1.515],[-.1,1.535],[.5,1.515]],F:{R:.27,n:2.35,bow:.23},B:{R:.25,n:2.5,bow:.11},Rz:.25,Rz2:.27,edge:.05,crown:.032},
 wheel:w=>{blade(w,5,[[.12,-.05,.07],[.38,.02,.10],[w.R-.045,.07,.22]]);blade(w,5,[[.12,-.07,.05],[.38,-.10,-.02],[w.R-.045,-.22,-.07]]);},
 build(o){const {pl,ln,rect,rr,cyl}=o;
  shell(o,{belt:[[-1.9,1.165],[-1.1,1.085],[.1,1.005],[1.3,.995]],ws:[.995,1.47],bk:[1.10,1.42],end:[-.92,[-1.20,1.335],[-1.60,1.155]],pil:[-.14],doors:[[[.97,.30],[.94,.60],[.89,.90]],[[-.15,.30],[-.15,.95]],[[-.86,.31],[-.98,.60],[-1.05,.88],[-1.05,1.0]]],han:[[.07,.855],[-.74,.895]],arch:['paint',.020],mir:[.955,1.065,.90,.15,'gloss']});
  // face: one slim dark visor, blade-like lights on its upper edge, wide mouth with air curtains
  pl('front','gloss',[[0,.610],[.36,.610],[.56,.585],[.760,.560],[.790,.625],[.740,.668],[.50,.672],[.34,.655],[0,.655]],.006,-.004,.005);
  pl('front','lamp',[[.40,.646],[.52,.659],[.735,.655],[.780,.620],[.785,.628],[.742,.665],[.515,.669],[.40,.654]],.012,.004,.001);for(let i=0;i<3;i++){const a=.545+i*.066;pl('front','lamp',[[a,.602-i*.006],[a+.046,.597-i*.006],[a+.062,.640-i*.004],[a+.016,.643-i*.004]],.011,.004,.002);}
  mark(pl,.540,.008);
  pl('front','gloss',[[0,.255],[.52,.255],[.60,.30],[.545,.475],[.49,.505],[0,.505]],.008,-.035,.012);for(let i=0;i<4;i++)pl('front','dark',rect(0,.300+i*.045,.49-i*.012,.308+i*.045),.016,.002,.002);
  pl('front','gloss',[[.655,.29],[.755,.33],[.785,.485],[.745,.505],[.665,.40]],.008,-.03,.008);
  ln('deck',[[0.62,1.16],[0.63,1.55],[0.56,1.71]],.006,'seam',.006);
  pl('rear','gloss',[[0,.850],[.48,.850],[.78,.880],[.785,.925],[.50,.900],[0,.900]],.006,-.004,.004);pl('rear','red',[[0,.868],[.48,.868],[.775,.897],[.777,.910],[.49,.883],[0,.883]],.012,.004,.0015);
  pl('rear','gloss',[[0,.32],[.58,.32],[.76,.43],[.73,.50],[.58,.485],[0,.485]],.008,-.03,.012);for(const x of [.555,.645])cyl('metal',.034,.034,.10,x,.43,-2.055,'z',24),cyl('well',.028,.028,.104,x,.43,-2.055,'z',24);for(let i=0;i<3;i++)pl('rear','clad',[[.08+i*.13,.32],[.09+i*.13,.32],[.09+i*.13,.44],[.08+i*.13,.44]],.05,0,.002);pl('rear','clad',rect(0,.57,.25,.68),.004,-.008,.006);
 }},
// 미르: 긴 휠베이스의 기함. 배 옆구리처럼 뒤로 모이는 몸
mir:{paint:0x23292f,roof:0x0d1013,acc:0xf2b632,HW:.895,zF:1.58,zR:-1.56,r:.41,w:.265,trk:.03,gap:.045,arch:'round',rim:.81,rimC:'D',cap:1,cal:0xf2b632,
 sec:[[.28,-.08],[.42,-.005],[.64,.024],[.88,.032],[1.0,.018],[1.16,-.06]],plan:[[-2.45,-.19],[-1.6,-.015],[0,-.022],[1.55,0],[2.4,-.13]],fl:{f:.045,r:.060,b:.04,w:.75},
 nose:[[.27,2.26],[.36,2.335],[.50,2.37],[.72,2.372],[.90,2.345],[.98,2.29],[1.08,2.08]],tail:[[.34,-2.22],[.48,-2.32],[.76,-2.385],[1.0,-2.41],[1.12,-2.425],[1.25,-2.435]],
 top:[[-2.5,1.21],[-2.32,1.185],[-2.14,1.14],[-1.9,1.13],[-1.7,1.13],[-0.7,1.08],[0.4,1.055],[1.3,1.06],[1.8,1.03],[2.35,0.965]],sill:[[-2.4,.36],[-2.15,.29],[2.1,.27],[2.4,.32]],clad:[[-2.4,.46],[-2.15,.37],[0,.345],[2.1,.34],[2.4,.36]],edge:.050,crown:.035,F:{R:.34,n:2.7,bow:.13},B:{R:.40,n:2.5,bow:.12},crease:.06,nr:.06,
 hood:(x,z,{sm})=>.014*sm(x,.30,.46)*(1-sm(x,.54,.74)),side:(z,y,h)=>-.024*h.sm(1.25-Math.abs(z),0,.6)*h.sm(y,.38,.54)*(1-h.sm(y,.60,.82))+crease(z,y,.925-.02*z,.009,h)*h.sm(2.0-Math.abs(z),0,.7),
 cab:{base:1.0,h:1.7,f:[[1.0,1.48],[1.10,1.30],[1.38,.86],[1.70,.28]],r:[[1.0,-2.34],[1.18,-2.25],[1.36,-1.98],[1.54,-1.58],[1.70,-1.10]],rr:.14,sec:[[1.0,.825],[1.13,.795],[1.70,.615]],plan:[[-2.35,-.22],[-1.3,-.04],[0,0],[1.4,-.035]],top:[[-2.05,1.42],[-1.4,1.59],[-.7,1.69],[-.1,1.71],[.6,1.68]],F:{R:.27,n:2.45,bow:.23},B:{R:.28,n:2.5,bow:.11},Rz:.25,Rz2:.30,edge:.055,crown:.035},
 wheel:w=>{blade(w,8,[[.12,-.05,.05],[.40,-.075,.075],[w.R-.045,-.20,.20]]);w.sp(8,[[.42,-.008,.008],[w.R-.05,-.010,.010]],w.acc,.02);},
 build(o){const {pl,ln,rect,rr}=o;
  shell(o,{belt:[[-2.2,1.235],[-1.2,1.165],[.2,1.115],[1.4,1.105]],ws:[1.10,1.635],bk:[1.215,1.575],end:[-1.22,[-1.58,1.46],[-1.99,1.248]],pil:[-.10],chrome:'acc',doors:[[[1.06,.37],[1.03,.68],[.98,1.02]],[[-.11,.37],[-.11,1.07]],[[-1.0,.38],[-1.12,.68],[-1.19,.98],[-1.19,1.10]]],han:[[.14,.965],[-.86,.99]],arch:['gloss',.018],mir:[.985,1.18,.98,.155]});
  // face: upright grille with five metal bars, flat lamps joined to it, calm body panel, five full-width blades below
  pl('front','acc',[[0,.704],[.425,.704],[.452,.728],[.452,.893],[0,.899]],.007,-.004,.002);pl('front','gloss',[[0,.713],[.420,.713],[.443,.733],[.443,.886],[0,.891]],.009,.001,.002);
  for(let i=0;i<5;i++){const y=.728+i*.0325,w=i?.439:.430;pl('front','metal',[[0,y],[w,y-.001*i],[w,y+.0165-.001*i],[0,y+.0165]],.024,.006,.004);}
  pl('front','gloss',[[.458,.738],[.70,.746],[.800,.766],[.808,.868],[.70,.886],[.462,.892]],.008,-.004,.004);
  pl('front','lamp',[[.474,.874],[.70,.868],[.792,.852],[.788,.784],[.796,.784],[.801,.859],[.70,.877],[.474,.883]],.013,.004,.001);
  for(let i=0;i<3;i++){const x=.486+i*.082;pl('front','lens',[[x,.776+i*.001],[x+.066,.777+i*.001],[x+.066,.850-i*.002],[x,.852-i*.002]],.013,.004,.004);pl('front','lamp',[[x+.012,.806],[x+.054,.806],[x+.054,.822],[x+.012,.822]],.017,.010,.002);}
  mark(pl,.620,.008);
  pl('front','gloss',[[0,.375],[.64,.375],[.775,.405],[.800,.545],[.70,.560],[0,.566]],.008,-.030,.010);
  for(let i=0;i<5;i++){const y=.424+i*.0235;pl('front','metal',[[0,y],[.66,y],[.790,y+.001],[.791,y+.012],[.66,y+.012],[0,y+.012]],.022,.004,.003);}
  pl('front','acc',[[0,.388],[.62,.388],[.76,.409],[.76,.415],[.62,.395],[0,.395]],.012,.002,0);
  ln('deck',[[0.66,1.28],[0.68,1.7],[0.62,1.92]],.006,'seam',.006);
  pl('rear','gloss',[[0,.985],[.78,.985],[.78,1.030],[0,1.030]],.006,-.004,.004);pl('rear','red',rect(0,1.003,.772,1.014),.012,.004,.0015);for(const a of [.66,.725])pl('rear','red',[[a,.80],[a+.012,.80],[a+.018,.985],[a+.006,.985]],.010,.0,.002);
  pl('rear','gloss',[[0,.38],[.56,.38],[.71,.45],[.62,.52],[0,.53]],.008,-.03,.012);pl('rear','acc',rect(0,.485,.52,.491),.014,.004,0);pl('rear','clad',rect(0,.64,.26,.75),.004,-.008,.006);
 }}
};})();

function draw(id,opt={}){
 const S=SPEC[id],parts={},put=(k,g)=>{g=g.index?g.toNonIndexed():g;(parts[k]||(parts[k]=[])).push(g);};
 const LF=S.lift||0,SY=S.sy||1,YB=y=>(y-LF)/SY,HB=YB(S.r),AR=S.r+(S.gap||.06),sec=cv(S.sec,S.crease||.035),plan=cv(S.plan,.5),nose=cv(S.nose,S.nr||.05),tail=cv(S.tail,S.nr||.05),T=cv(S.top,.22),sill=cv(S.sill,.12),zs1=S.zF+AR+.05,zs2=S.zR-AR-.05;
 // distance from the wheel centre, 1 = edge of the opening. shape: round, squarish or six-sided
 const nm=(z,y,c)=>{const a=Math.abs(z-c)/AR,b=Math.max(0,y-HB)*SY/AR;if(S.arch==='hex')return Math.pow(Math.pow(b,16)+Math.pow(.80*a+.50*b,16)+Math.pow(1.0*a,16),1/16);const n=S.arch==='sq'?3.2:2;return Math.pow(Math.pow(a,n)+Math.pow(b,n),1/n);};
 const arch=z=>{let q=-1;for(const c of [S.zF,S.zR]){if(nm(z,HB,c)>=1)continue;let a=HB,b=HB+AR*1.2;for(let i=0;i<24;i++){const m=(a+b)/2;nm(z,m,c)<1?a=m:b=m;}q=Math.max(q,a);}return q;};
 const fl=S.fl,W=(y,z)=>{let x=S.HW+sec(y)+plan(z);for(const [c,k] of [[S.zF,fl.f],[S.zR,fl.r]]){const d=nm(z,y,c);x+=k*(1-sm(d,1+fl.b,1+fl.b+fl.w));}return x+(S.side?S.side(z,y,{sm,mix,cl,nm}):0);};
 const se=(t,n)=>{const c=Math.cos(t),s=Math.sin(t),r=Math.pow(Math.pow(Math.abs(c),n)+Math.pow(Math.abs(s),n),-1/n);return [c*r,s*r];};
 const wrap=(o)=>(u,y,ins=0)=>{const f=o.f(y)-ins,r=o.r(y)+ins,a=o.z1?o.z1:f-o.Rz,b=o.z2?o.z2:r+(o.Rz2||o.Rz);let z,x;
   if(u>=2&&u<=3){z=mix(a,b,u-2);return [o.W(y,z)-ins,y,z];}
   const F=u<2,E=F?f:r,A=F?a:b,k=F?o.F:o.B;if(u>1&&u<4){const [c,s]=se((F?2-u:u-3)*Math.PI/2,k.n);z=A+(E-A)*s;const w=o.W(y,z)-ins;x=w-k.R+k.R*c;z-=(F?1:-1)*k.bow*(x/w)**2*s;return [x,y,z];}
   const w=o.W(y,E)-ins;x=(w-k.R)*(F?u:5-u);return [x,y,E-(F?1:-1)*k.bow*(x/w)**2];};
 const B=wrap({f:nose,r:tail,W,z1:zs1,z2:zs2,F:S.F,B:S.B});
 const K=S.cab,cf=cv(K.f,.06),cr=cv(K.r,K.rr||.06),cs=cv(K.sec,.04),cp=cv(K.plan||[[0,0]],.4),RT=cv(K.top,.3);
 const G=wrap({f:cf,r:cr,W:(y,z)=>cs(y)+cp(z),Rz:K.Rz||.16,Rz2:K.Rz2||K.Rz||.16,F:K.F,B:K.B});
 const nrm=(P,u,v)=>{const e=.0015,a=P(Math.max(0,u-e),v),b=P(Math.min(5,u+e),v),c=P(u,v-e),d=P(u,v+e),p=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l=Math.hypot(...n)||1;let m=n.map(t=>t/l);if(u<.002||u>4.998)m[0]=0;return m;};
 // grid over (u list) x (v list) with exact normals, mirrored to both sides
 const grid=(k,us,nv,Pt)=>{for(const s of [1,-1]){const P=[],N=[],I=[],m=nv+1;us.forEach((u,i)=>{for(let j=0;j<=nv;j++){const [p,n]=Pt(u,j/nv,i);P.push(s*p[0],p[1],p[2]);N.push(s*n[0],n[1],n[2]);if(i&&j){const q=i*m+j,w=q-m;s<0?I.push(w-1,w,q-1,w,q,q-1):I.push(w-1,q-1,w,w,q-1,q);}}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);put(k,g);}};
 // columns: denser where the wheel openings start
 const uz=z=>2+(zs1-z)/(zs1-zs2),us=[];for(let i=0;i<=4;i++)us.push(i/5);for(let i=0;i<=8;i++)us.push(1+i/8);
 {const q=[];for(let z=zs1-.03;z>zs2+.01;z-=LO?.07:.05)q.push(z);for(const c of [S.zF,S.zR])for(const s of [1,-1]){let a=0,b=AR*1.4;for(let i=0;i<30;i++){const m=(a+b)/2;nm(c+m,HB,c)<1?a=m:b=m;}for(const e of LO?[-.018,-.004,.0005]:[-.024,-.010,-.002,.0005])q.push(c+s*(a+e));}q.sort((a,b)=>b-a);for(const z of q)us.push(uz(z));}
 for(let i=0;i<=8;i++)us.push(3+i/8);for(let i=1;i<=5;i++)us.push(4+i/5);
 const RE=S.edge||.05,TC={},Tz=u=>{if(TC[u])return TC[u];let y=T(B(u,1)[2]);for(let i=0;i<10;i++)y=(y+T(B(u,y,RE)[2]))/2;return TC[u]=y;},yb=u=>{const z=B(u,.6)[2];return Math.max(sill(z),u>=2&&u<=3?arch(z):-1);};
 const clad=cv(S.clad,.1),yc=u=>Math.max(yb(u)+.002,clad(B(u,.6)[2])),on=(P,u,y)=>[P(u,y),nrm(P,u,y)];
 grid('clad',us,4,(u,t)=>{const y=mix(yb(u),yc(u),t);const q=on(B,u,y);q[0]=q[0].map((v,i)=>v+q[1][i]*.012*(t<.999?1:0));return q;});
 // painted wall up to the shoulder, then the rounded edge into the deck
 const PF=(u,v)=>{const t=Tz(u);if(v<=1)return B(u,mix(yc(u),t-RE,v));const a=(v-1)*Math.PI/2;return B(u,t-RE+RE*Math.sin(a),RE*(1-Math.cos(a)));};
 const n1=LO?10:15,n2=LO?3:4,n3=n1+n2;grid('paint',us,n3,(u,q)=>{const v=q*n3<=n1+1e-6?q*n3/n1:1+(q*n3-n1)/n2,p=PF(u,v);let n=v<1?nrm(B,u,p[1]):null;if(!n){const a=(v-1)*Math.PI/2,h=nrm(B,u,Tz(u)-RE),c=Math.cos(a),l=Math.hypot(h[0]*c,h[2]*c,Math.sin(a)+h[1]*c)||1;n=[h[0]*c/l,(Math.sin(a)+h[1]*c)/l,h[2]*c/l];}return [p,n];});
 // deck: bonnet and shoulders
 const NZ=B(1,Tz(1),RE)[2]+.03,crown=S.crown??.03,DH=(x,z,xe)=>T(z)+crown*(1-(x/Math.max(.05,xe))**2)*sm(xe,0,.5)+(S.hood?S.hood(x,z,{sm,mix,cl})*sm(z,.2,.6)*sm(xe,.2,.6)*sm(xe-x,.02,.14)*sm(NZ-z,.06,.28):0);
 const edge=us.map(u=>{const t=Tz(u);return B(u,t,RE);});const xeAt=z=>{let b=.9;for(let i=1;i<edge.length;i++)if((edge[i][2]-z)*(edge[i-1][2]-z)<=0){const d=edge[i][2]-edge[i-1][2];b=mix(edge[i-1][0],edge[i][0],d?(z-edge[i-1][2])/d:0);break;}return b;};
 const mono=[];edge.forEach((e,i)=>mono.push(i?Math.min(mono[i-1],e[2]):e[2]));grid('paint',us.map((_,i)=>i),LO?8:12,(i,t)=>{const e=edge[i],x=e[0]*(1-t),z=mix(e[2],mono[i],Math.min(1,t*4)),h=DH(x,z,e[0]),d=.004,dx=(DH(x+d,z,e[0])-DH(Math.max(0,x-d),z,e[0]))/(x<d?x+d:2*d),dz=(DH(x,z+d,e[0])-DH(x,z-d,e[0]))/(2*d),l=Math.hypot(dx,1,dz);return [[x,h,z],[-dx/l*(x>0),1/l,-dz/l]];});
 // cabin: black glasshouse, then roof
 const gu=[];for(let i=0;i<=4;i++)gu.push(i/4);for(let i=1;i<=12;i++)gu.push(1+i/12);for(let i=1;i<=18;i++)gu.push(2+i/18);for(let i=1;i<=12;i++)gu.push(3+i/12);for(let i=1;i<=4;i++)gu.push(4+i/4);
 const RE2=K.edge||.045,Rz=u=>{let y=K.h;for(let i=0;i<4;i++)y=RT(G(u,y)[2]);return y;};
 const cb=K.base;grid('pil',gu,8,(u,t)=>{const y=mix(cb,Rz(u)-RE2,t);return on(G,u,y);});
 const redge=gu.map(u=>G(u,Rz(u),RE2));const RH=(x,z,xe)=>RT(z)+(K.crown??.03)*(1-(x/Math.max(.05,xe))**2)*sm(xe,0,.4);
 grid('roof',gu,4,(u,t)=>{const a=t*Math.PI/2,y=Rz(u)-RE2,h=nrm(G,u,y),c=Math.cos(a),n=[h[0]*c,Math.sin(a)+h[1]*c,h[2]*c],l=Math.hypot(...n);return [G(u,y+RE2*Math.sin(a),RE2*(1-c)),n.map(v=>v/l)];});
 grid('roof',gu.map((_,i)=>i),7,(i,t)=>{const e=redge[i],x=e[0]*(1-t),z=e[2],d=.004,h=RH(x,z,e[0]),dx=(RH(x+d,z,e[0])-RH(x-d,z,e[0]))/(2*d),dz=(RH(x,z+d,e[0])-RH(x,z-d,e[0]))/(2*d),l=Math.hypot(dx,1,dz);return [[x,h,z],[-dx/l*(x>0),1/l,-dz/l]];});
 // plates on the surfaces. coordinates: side (z,y), front and rear (x,y), top (x,z)
 const dense=(p,st=.06)=>{const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));for(let k=0;k<n;k++)o.push([mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)]);});return o;};
 const unit=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l);},cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
 const sheet=(k,poly,d0,d1,map,ins=.006,st=.06)=>{const q=dense(poly,st),V=q.map(a=>new THREE.Vector2(...a));if(THREE.ShapeUtils.area(V)<0){V.reverse();q.reverse();}const n=q.length;
   const inn=q.map((a,i)=>{const p=q[(i+n-1)%n],c=q[(i+1)%n],d=unit([c[0]-p[0],c[1]-p[1]]);if(a[0]===0){const e=unit(p[0]===0?[c[0],c[1]-a[1]]:[-p[0],a[1]-p[1]]);return [0,a[1]+e[0]*ins];}return [a[0]-d[1]*ins,a[1]+d[0]*ins];});
   for(const s of [1,-1]){const P=[],N=[],mp=(a,d)=>{const p=map(Math.abs(a[0])<1e-9?0:a[0],a[1],d);return [s*p[0],p[1],p[2]];},cache={},vt=a=>cache[a]||(cache[a]=(()=>{const p=mp(a,d1);return [p,unit(sub(p,mp(a,d1-.02)))];})());
    const em=(A,B,C,m)=>{const l=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),h=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],ab=l(A,B),bc=l(B,C),ca=l(C,A),x=Math.max(ab,bc,ca);if(m<=0||x<st*1.6){const o=[A,B,C],q=o.map(vt),w=cross(sub(q[1][0],q[0][0]),sub(q[2][0],q[0][0])),nn0=q[0][1];if(w[0]*nn0[0]+w[1]*nn0[1]+w[2]*nn0[2]<0)q.reverse();for(const [p,nn] of q){P.push(...p);N.push(...nn);}return;}if(x===ab){const q=h(A,B);em(A,q,C,m-1);em(q,B,C,m-1);}else if(x===bc){const q=h(B,C);em(A,B,q,m-1);em(A,q,C,m-1);}else{const q=h(C,A);em(A,B,q,m-1);em(q,B,C,m-1);}};
    for(const t of THREE.ShapeUtils.triangulateShape(V,[]))em(inn[t[0]],inn[t[1]],inn[t[2]],7);
    if(d1-d0>.0015)q.forEach((a,i)=>{const j=(i+1)%n;if(a[0]===0&&q[j][0]===0)return;const A=mp(a,d0),B=mp(q[j],d0),C=mp(inn[j],d1),D=mp(inn[i],d1),f=unit(cross(sub(B,A),sub(D,A)));for(const v of [A,B,C,A,C,D]){P.push(...v);N.push(...f);}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));put(k,g);}};
 const find=(P,y,ax,v,a,b)=>{const up=P(b,y)[ax]>P(a,y)[ax];for(let i=0;i<26;i++){const m=(a+b)/2;(P(m,y)[ax]<v)===up?a=m:b=m;}return (a+b)/2;};
 const off=(P,u,y,d)=>{const p=P(u,y),n=nrm(P,u,y);return [p[0]+n[0]*d,p[1]+n[1]*d,p[2]+n[2]*d];};
 const mSide=(P,a=1,b=4)=>(z,y,d)=>off(P,find(P,y,2,z,a,b),y,d),mF=P=>(x,y,d)=>{const s=x<0?-1:1,p=off(P,find(P,y,0,Math.abs(x),0,2),y,d);return [s*p[0],p[1],p[2]];},mR=P=>(x,y,d)=>{const s=x<0?-1:1,p=off(P,find(P,y,0,Math.abs(x),5,3),y,d);return [s*p[0],p[1],p[2]];};
 const maps={side:mSide(B),front:mF(B),rear:mR(B),cside:mSide(G,1.5,3.55),wind:(u,y,d)=>{const p=off(G,Math.abs(u),y,d);return [u<0?-p[0]:p[0],p[1],p[2]];},back:(u,y,d)=>{const p=off(G,5-Math.abs(u),y,d);return [u<0?-p[0]:p[0],p[1],p[2]];},deck:(x,z,d)=>[x,DH(Math.abs(x),z,xeAt(z))+d,z],roof:(x,z,d)=>{let xe=.6;for(let i=1;i<redge.length;i++)if((redge[i][2]-z)*(redge[i-1][2]-z)<=0){xe=Math.max(redge[i][0],redge[i-1][0]);break;}return [x,RH(Math.abs(x),z,xe)+d,z];}};
 const pl=(on,k,p,d1=.006,d0=0,ins,st)=>{if(on==='cside')p=dense(p,.05).map(([z,y])=>[cl(z,G(3.38,y)[2],G(1.74,y)[2]),y]);sheet(k,p,d0,d1,maps[on],ins,st);};
 const line=(p,w)=>{const L=[],R=[];p.forEach((a,i)=>{const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)],d=unit([b[0]-c[0],b[1]-c[1]]);L.push([a[0]-d[1]*w/2,a[1]+d[0]*w/2]);R.unshift([a[0]+d[1]*w/2,a[1]-d[0]*w/2]);});return [...L,...R];};
 const dense2=p=>{const o=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.04));for(let k=1;k<=n;k++)o.push([mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)]);}return o;};
 const ln=(on,p,w=.007,k='seam',d=.003)=>{if(k==='seam'&&w<.012){w=Math.max(.0095,w*1.5);d+=.003;}pl(on,k,line(dense2(p),w),d,d-.001,0,.05);};
 const rect=(a,b,c,d,s=0)=>[[a,b],[c,b],[c+s,d],[a+s,d]],rr=(x0,y0,x1,y1,r,n=4)=>{const o=[];for(const [cx,cy,a] of [[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]])for(let i=0;i<=n;i++){const t=(a+i/n)*Math.PI/2;o.push([cx+Math.cos(t)*r,cy+Math.sin(t)*r]);}return o;};
 // solids
 const box=(k,w,h,d,x,y,z,r=.012,rx=0,ry=0,both=1)=>{for(const s of both&&x?[1,-1]:[1]){const sh=new THREE.Shape(rr(-w/2+r,-h/2+r,w/2-r,h/2-r,Math.min(r,w/3,h/3)).map(a=>new THREE.Vector2(...a))),g=new THREE.ExtrudeGeometry(sh,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:2});g.translate(0,0,-Math.max(.001,d-2*r)/2);g.rotateX(rx);g.rotateY(ry*s);g.translate(s*x,y,z);put(k,g);}};
 const tube=(k,p,r,n=8)=>{for(const s of p.some(a=>a[0])?[1,-1]:[1]){const c=new THREE.CatmullRomCurve3(p.map(a=>new THREE.Vector3(s*a[0],a[1],a[2])),false,'catmullrom',.15);put(k,new THREE.TubeGeometry(c,p.length*4,r,Math.min(n,r<.0145?6:8),false));}};
 const cyl=(k,r1,r2,l,x,y,z,ax='x',n=20,both=1)=>{for(const s of both&&x?[1,-1]:[1]){const g=new THREE.CylinderGeometry(r1,r2,l,n);if(ax==='x')g.rotateZ(-Math.PI/2*s);if(ax==='z')g.rotateX(Math.PI/2);g.translate(s*x,y,z);put(k,g);}};
 // trim that follows the wheel opening. pr=[distance outwards(m), height off the body(m)]
 const trim=(k,pr,lo)=>{for(const c of [S.zF,S.zR]){const L=[],D=q=>{const a=Math.cos(q),b=Math.sin(q);let lo2=.3,h=2;for(let i=0;i<24;i++){const m=(lo2+h)/2;nm(c+a*AR*m,HB+Math.max(0,b)*AR*m/SY,c)<1?lo2=m:h=m;}return [a*AR*lo2,b*AR*lo2/SY];};
   const e0=D(0),y0=lo??HB-.12;for(let i=0;i<5;i++)L.push([e0[0],mix(y0,HB,i/5)]);for(let i=0;i<=40;i++){const [a,b]=D(i/40*Math.PI);L.push([a,HB+b]);}for(let i=1;i<=5;i++)L.push([-e0[0],mix(HB,y0,i/5)]);
   for(const s of [1,-1]){const P=[],I=[],m=pr.length;L.forEach((a,i)=>{const p=L[Math.max(0,i-1)],q=L[Math.min(L.length-1,i+1)],t=unit([q[0]-p[0],q[1]-p[1]]),nx=t[1],ny=-t[0];pr.forEach(([o,h],j)=>{const y=Math.min(a[1]+ny*o,T(c)-.02),ys=Math.max(y,sill(c+a[0])+.01),v=maps.side(c+a[0]+nx*o,ys,h);P.push(s*v[0],v[1]+Math.min(0,y-ys),v[2]);if(i&&j){const b=i*m+j,w=b-m;s<0?I.push(w-1,w,b-1,w,b,b-1):I.push(w-1,b-1,w,w,b-1,b);}});});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);const gg=S.arch==='hex'?g.toNonIndexed():g;gg.computeVertexNormals();put(k,gg);}}};
 // floor and wheel wells
 {const z0=nose(.6)-.25,z1=tail(.6)+.25,g=new THREE.BoxGeometry(S.HW*1.6,.14,z0-z1);g.translate(0,sill(0)+.09,(z0+z1)/2);put('well',g);for(const c of [S.zF,S.zR]){const h=new THREE.CylinderGeometry(AR*1.12,AR*1.12,S.HW*1.66,24,1,true,0,Math.PI);h.rotateZ(Math.PI/2);h.scale(1,Math.min(1,(Math.min(T(c),T(c+AR*.8)+.05)-.115-HB)/(AR*1.12)),1);h.translate(0,HB,c);put('well',h);for(const s of [1,-1]){const y0=Math.max(sill(c-AR),sill(c+AR))+.03,y1=Math.min(HB+AR,T(c)-.06,T(c+AR)-.12),b=new THREE.PlaneGeometry(AR*2.3,y1-y0);b.rotateY(Math.PI/2);b.translate(s*(S.HW-S.w-.14),(y0+y1)/2,c);put('well',b);}}}
 const door=(h,u0,u1,mid,y0,y1)=>{ln('side',u0);ln('side',mid);ln('side',u1);};
 const mirror=(x,y,z,w=.17,k='paint')=>{tube('gloss',[[x-.17,y-.075,z+.03],[x-.09,y-.05,z+.01],[x-.03,y-.02,z]],.013);for(const s of [1,-1]){const g=new THREE.SphereGeometry(1,20,14),p=g.attributes.position,e=v=>Math.sign(v)*Math.pow(Math.abs(v),.55);for(let i=0;i<p.count;i++)p.setXYZ(i,e(p.getX(i))*w/2,e(p.getY(i))*.040*(p.getZ(i)>0?1-.25*p.getZ(i):1),e(p.getZ(i))*(p.getZ(i)>0?.075:.035));g.computeVertexNormals();g.rotateY(.14*s);g.translate(s*x,y,z);put(k,g);}box('gloss',w-.035,.052,.006,x,y,z-.034,.003);};
 const spoil=(k,{w,z0,z1,up=0,th=.03,sweep=.12,deck})=>{const RT=deck?T:cv(K.top,.3);const nx=28,nz=8,top=[],bot=[],y0=x=>deck?maps.deck(x,z0,0)[1]:maps.roof(x,z0,0)[1];for(let i=0;i<=nx;i++){const s=i/nx*2-1;for(let j=0;j<=nz;j++){const t=j/nz,x=w*s*(1-.05*t),z=mix(z0,z1+sweep*s*s,t),y=y0(Math.abs(w*s))+.004+RT(z)-RT(z0)+up*t*t-.012*s**8;top.push([x,y,z]);bot.push([x,y-th*Math.pow(1-t,.7)-.006,z]);}}const mesh=(P,I)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P.flat(),3));g.setIndex(I);g.computeVertexNormals();put(k,g);};const I=[],m=nz+1;for(let i=1;i<=nx;i++)for(let j=1;j<=nz;j++){const q=i*m+j,r=q-m;I.push(r-1,r,q-1,r,q,q-1);}mesh(top,I);mesh(bot,I);const rim=[];for(let j=0;j<=nz;j++)rim.push(j);for(let i=1;i<=nx;i++)rim.push(i*m+nz);for(let j=nz-1;j>=0;j--)rim.push(nx*m+j);const P=[],J=[];rim.forEach((q,i)=>{P.push(top[q],bot[q]);if(i)J.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i);});mesh(P,J);};
 const quilt=(k,z0,z1,nz,lo,hi,d)=>{const a=G(1.74,1)[2];grid(k,Array.from({length:nz+1},(_,i)=>i/nz),6,(t,v)=>{const zz=mix(z0,z1,t),y=mix(lo(zz),hi(zz),v),z=cl(zz,G(3.38,y)[2],G(1.74,y)[2]),u=find(G,y,2,z,1.5,3.55),n=nrm(G,u,y),p=G(u,y);return [p.map((c,i)=>c+n[i]*d),n];});};
 S.build({quilt,spoil,nz:NZ,S,mirror,pl,ln,rect,rr,box,tube,cyl,trim,line,maps,T,RT,B,G,AR,cv,sm,mix,cl,zs1,zs2,nose,tail,xeAt});
 const car=new THREE.Group(),body=new THREE.Group();car.add(body);const PHY=!('ontouchstart' in window),pm={color:opt.color??S.paint,roughness:.3,metalness:S.pm??.35};
 const mats={...COM,paint:PHY?new THREE.MeshPhysicalMaterial({side:2,...pm,clearcoat:.16,clearcoatRoughness:.1}):M(pm),roof:M({color:S.roof,roughness:.32,metalness:.2}),acc:M({color:S.acc,roughness:.45,metalness:.15})};
 let tris=0;for(const k in parts){let n=0;for(const g of parts[k]){if(!g.attributes.normal)g.computeVertexNormals();n+=g.attributes.position.count;}const P=new Float32Array(n*3),Q=new Float32Array(n*3);let o=0;for(const g of parts[k]){P.set(g.attributes.position.array,o);Q.set(g.attributes.normal.array,o);o+=g.attributes.position.count*3;}
  for(let i=1;i<P.length;i+=3)P[i]=LF+P[i]*SY;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));tris+=n/3;const m=new THREE.Mesh(g,mats[k]);if(!mats[k])throw Error('mat '+k);m.name=k;m.castShadow=m.receiveShadow=!/lamp|seam|red/.test(k);body.add(m);}
 wheels(car,S);car.userData.tris=tris;return car;
}
// wheels: rounded tyre, deep rim, spokes that dip towards the hub
function wheels(car,S){const r=S.r,w=S.w,x=S.HW+S.trk-w/2,R=S.rim||.70,rough=S.tread;
 const lathe=(p,n=48)=>{const g=new THREE.LatheGeometry(p.map(a=>new THREE.Vector2(a[0]*r,a[1]*w)),n);g.rotateZ(-Math.PI/2);return g;};
 const tireG=lathe([[R-.02,-.40],[R+.01,-.47],[R+.10,-.50],[.90,-.49],[.955,-.44],[.985,-.36],[1,-.24],[1,.24],[.985,.36],[.955,.44],[.90,.49],[R+.10,.50],[R+.01,.47],[R-.02,.40]],LO?32:40);
 const spoke=(pts,d,prof,seg=8)=>{ // pts: half outline [radius, a0, a1] along the spoke, prof(radius)=axial position
   const P=[],n=pts.length,at=(q,s,b)=>{const [rad,a0,a1]=q,a=s?a1:a0;return [(prof(rad)-b*d/r*1)*1,rad*Math.cos(a/rad),rad*Math.sin(a/rad)];},ps=(...v)=>{for(const a of v)P.push(a[0]*r,a[1]*r,a[2]*r);};
   for(let i=1;i<n;i++){const A=pts[i-1],B=pts[i],a=at(A,0,0),b=at(A,1,0),c=at(B,1,0),e=at(B,0,0),a2=at(A,0,1),b2=at(A,1,1),c2=at(B,1,1),e2=at(B,0,1);ps(a,b,c,a,c,e);ps(a2,a,e,a2,e,e2);ps(b,b2,c2,b,c2,c);if(i===n-1)ps(e,c,c2,e,c2,e2);}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g;};
 const list=[];for(const [z,front] of [[S.zF,true],[S.zR,false]])for(const s of [1,-1]){const pivot=new THREE.Group();pivot.position.set(s*x,r,z);car.add(pivot);const h=new THREE.Group();h.rotation.y=s>0?0:Math.PI;pivot.add(h);const spin=new THREE.Group();h.add(spin);const add=(g,m)=>{const o=new THREE.Mesh(g,m);o.castShadow=m===COM.tire;spin.add(o);return o;};
  add(tireG,COM.tire);
  if(rough){const n=rough>1?22:30,g=new THREE.BoxGeometry(w*.40,r*(rough>1?.085:.05),r*(rough>1?.17:.11)),I=new THREE.InstancedMesh(g,COM.tire,n*2),g2=new THREE.BoxGeometry(w*.16,r*.16,r*.10),J=new THREE.InstancedMesh(g2,COM.tire,n*2),m=new THREE.Matrix4();for(let k=0;k<n*2;k++){const a=k/(n*2)*Math.PI*2,sd=k%2?1:-1;m.makeRotationX(a);m.multiply(new THREE.Matrix4().makeRotationY(sd*.22));m.setPosition(sd*w*.21,Math.cos(a)*r*.995,Math.sin(a)*r*.995);I.setMatrixAt(k,m);m.makeRotationX(a);m.setPosition(sd*w*.445,Math.cos(a)*r*.93,Math.sin(a)*r*.93);J.setMatrixAt(k,m);}I.castShadow=J.castShadow=true;spin.add(I,J);}
  const rim=S.rimC==='L'?COM.rimL:COM.rimD,two=S.rimC==='2',f=.47*w/r;
  add(lathe([[R-.03,-.42],[R-.06,-.30],[R-.09,.1],[R-.055,.36],[R-.03,.455],[R+.005,.475],[R+.012,.44]]),rim);const bk=new THREE.CircleGeometry(r*(R-.06),32);bk.rotateY(Math.PI/2);bk.translate(-w*.12,0,0);add(bk,COM.well);
  const dip=q=>f*(.90-.62*Math.pow(1-cl(q/(R-.04),0,1),1.4)),sp=(n,pts,mt=rim,d=.05,o=0)=>{for(let k=0;k<n;k++){const g=spoke(pts,d,dip);g.rotateX((k+o)/n*Math.PI*2);add(g,mt);}};
  S.wheel({sp,R,COM,add,r,w,f,THREE,dip,rim,acc:M({color:S.acc,roughness:.4,metalness:.3})});
  const cap=new THREE.CylinderGeometry(r*.10,r*.13,.05,6);cap.rotateZ(-Math.PI/2);cap.translate(dip(0)*r+.012,0,0);add(cap,S.cap?M({color:S.acc,roughness:.4,metalness:.3}):COM.dark);
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(r*.50,r*.50,.03,32).rotateZ(Math.PI/2),COM.metal);disc.position.x=-w*.06;h.add(disc);const cg=new THREE.Mesh(new THREE.BoxGeometry(.07,r*.40,r*.18),S.cal?M({color:S.cal,roughness:.45}):COM.dark);cg.position.set(-w*.03,r*.16,-r*.42);h.add(cg);
  list.push({pivot,spin,front,dir:s,roll:.37/r});}
 car.userData.wheels=list;}
// one mesh per material: every piece of the wheel that turns together
const WM=M({vertexColors:true,roughness:.36,metalness:.7,side:2});COM.wheel=WM;
function merge(list){let n=0;for(const [g] of list)n+=(g.index?g.index.count:g.attributes.position.count);const P=new Float32Array(n*3),Q=new Float32Array(n*3),C=new Float32Array(n*3);let o=0;
 for(const [g0,col] of list){const g=g0.index?g0.toNonIndexed():g0,c=new THREE.Color(col);P.set(g.attributes.position.array,o);Q.set(g.attributes.normal.array,o);for(let k=0;k<g.attributes.position.count;k++)c.toArray(C,o+k*3);o+=g.attributes.position.count*3;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));return g;}
const TPL={},share=o=>{o.userData.shared=true;return o;};for(const k in COM)share(COM[k]);
function template(id){if(TPL[id])return TPL[id];const g=draw(id),S=SPEC[id],pivots=g.children.slice(1),h=pivots[0].children[0],spin=h.children[0],metal=[],tire=[];
 for(const o of spin.children){if(o.isInstancedMesh){const m=new THREE.Matrix4();for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);tire.push([(o.geometry.toNonIndexed()).applyMatrix4(m),0xffffff]);}}else if(o.material===COM.tire)tire.push([o.geometry,0xffffff]);else metal.push([o.geometry,o.material.color,o.material===COM.rimL||o.material===COM.rimD]);}
 const still=h.children.slice(1).map(o=>[o.geometry.clone().applyMatrix4(new THREE.Matrix4().makeTranslation(o.position.x,o.position.y,o.position.z)),o.material.color]);
 let a=9,b=-9;for(const o of g.children[0].children){const p=o.geometry.attributes.position.array;for(let i=2;i<p.length;i+=3){a=Math.min(a,p[i]);b=Math.max(b,p[i]);}}S.len=2*Math.max(b,-a);S.L=S.len;
 return TPL[id]={S,body:g.children[0].children.map(o=>({k:o.name,g:share(o.geometry),m:o.material,sh:o.castShadow})),at:pivots.map(p=>p.position.toArray()),mv:{},metalL:metal,tire:share(merge(tire)),metal:share(merge(metal)),still:share(merge(still))};}
function build(id,opt={}){const t=template(id),S=t.S,car=new THREE.Group(),body=new THREE.Group();car.add(body);let red=null;
 for(const q of t.body){let m=q.m;if(q.k==='red')m=red=m.clone();else if(q.k==='paint'&&(opt.color!=null||isPat(opt))){m=m.clone();if(opt.color!=null)m.color.set(opt.color);if(isPat(opt))pattern(m,opt,S);}else if(q.k==='roof'&&(roofOf(S,opt)!=null||isPat(opt))){m=m.clone();if(roofOf(S,opt)!=null)m.color.set(roofOf(S,opt));if(isPat(opt))pattern(m,opt,S);}else m.userData.shared=true;
  if(m!==q.m)m.userData.shared=false;const o=new THREE.Mesh(q.g,m);o.name=q.k;o.castShadow=o.receiveShadow=q.sh;body.add(o);}
 car.userData.wheels=t.at.map((p,i)=>{const s=i%2?-1:1,pivot=new THREE.Group();pivot.position.fromArray(p);car.add(pivot);const h=new THREE.Group();h.rotation.y=s>0?0:Math.PI;pivot.add(h);const spin=new THREE.Group();h.add(spin);
  const a=new THREE.Mesh(t.tire,COM.tire);a.castShadow=true;spin.add(a,new THREE.Mesh(opt.wheel!=null?rims(t,opt.wheel):t.metal,WM));h.add(new THREE.Mesh(t.still,WM));return {pivot,spin,front:i<2,dir:s,roll:.37/S.r};});
 car.userData.body=body;car.userData.len=S.len;car.userData.brakeMat={set emissiveIntensity(v){red.emissiveIntensity=v>2?4:1.1;}};return car;}
// what the driver sees of the bonnet: the pieces in front of the windscreen
const HD={};
// 기본 무늬(1 두 줄, 2 한 줄, 4 옆 줄, 8 투톤)와 고급 무늬(1 산맥, 2 체커, 4 스피드, 8 카본, 16 육각, 32 불꽃)는 비트로 겹침. 고른 것만 셰이더에 들어감
const PATS=['up*bd(.075,.235,abs(P.x))','up*max(bd(.20,.50,P.x),bd(.135,.165,P.x))','sd*max(bd(uPy-.285-.030*P.z,uPy-.165-.012*P.z,P.y),bd(uPy-.325-.034*P.z,uPy-.305-.033*P.z,P.y))','1.-smoothstep(uPy-.350-fw(P.y),uPy-.350+fw(P.y),P.y)'];
const GPAT=[
 // 산맥: 옆면 아래에서 솟는 두 겹 산줄기와 눈 덮인 봉우리
 '{float g=smoothstep(1.02,.35,u),r1=(.13+.27*tri(P.z*.62+.12)+.10*tri(P.z*1.55+.4)+.035*tri(P.z*4.1))*g,r2=(.05+.20*tri(P.z*.83+.55)+.09*tri(P.z*2.1+.2)+.03*tri(P.z*5.3+.3))*g,b=uPy-.52,w=fw(P.y);float m1=sd*(1.-smoothstep(b+r1-w,b+r1+w,P.y)),m2=sd*(1.-smoothstep(b+r2-w,b+r2+w,P.y));C=mix(C,uPh*.55+C*.18,m1);float cap=smoothstep(b+r2-.055-.03*tri(P.z*7.),b+r2-.050-.03*tri(P.z*7.)+w,P.y);C=mix(C,mix(uPh,vec3(.86,.89,.92),cap),m2);}',
 // 체커: 뒤쪽에서 앞으로 갈수록 작아지는 깃발 무늬
 '{vec2 q=(sd>.5?vec2(P.z,P.y-uPy):vec2(P.z,P.x))/.125,c=fract(q)-.5,i=floor(q);float par=mod(i.x+i.y,2.),k=clamp((.22-u)/.75,0.,1.)*.52,w=fw(q.x)+fw(q.y),d=max(abs(c.x),abs(c.y));C=mix(C,uPh,par*step(.03,k)*(1.-smoothstep(k-w*.5,k+w*.5,d))*max(sd,up));}',
 // 스피드: 뒤로 갈수록 굵어지는 비스듬한 칼자국
 '{float a=P.z+(sd>.5?(P.y-uPy)*.95:abs(P.x)*.9),k=clamp((.75-u)/1.5,0.,1.),q=a/.21,w=fw(q),c=abs(fract(q)-.5);C=mix(C,uPh,step(.02,k)*(1.-smoothstep(k*.44-w,k*.44+w,c))*smoothstep(.9,1.,sd)*smoothstep(uPy-.42,uPy-.36,P.y+.10*k));}',
 // 카본: 보닛과 지붕, 옆면 맨 아래에 짜임이 보이는 검은 천
 '{float m=max(up*smoothstep(.62,.72,N.y)*(P.z>0.?1.-smoothstep(uHw-.20,uHw-.19,abs(P.x)):1.),sd*(1.-smoothstep(uPy-.42,uPy-.415,P.y)));vec2 q=(sd>.5?vec2(P.z,P.y):P.xz)/.034;float far=smoothstep(.9,.25,fw(q.x)+fw(q.y)),t=mod(floor(q.x)+floor(q.y),2.),e=t>.5?fract(q.x):fract(q.y);C=mix(C,vec3(.018,.020,.023)+vec3(.050,.054,.060)*mix(.4,(t>.5?.95:.25)*(.55+.45*sin(e*3.1416)),far),m);}',
 // 육각: 뒤에서 흩어지는 벌집
 '{vec2 q=(sd>.5?vec2(P.z,P.y-uPy):vec2(P.z,P.x))/.092,r=vec2(1.,1.7320508),a=mod(q,r)-r*.5,b=mod(q-r*.5,r)-r*.5,g=dot(a,a)<dot(b,b)?a:b,id=q-g;float d=max(abs(g.x),dot(abs(g),r*.5)),n=fract(sin(dot(floor(id*2.+.5),vec2(12.989,78.23)))*43758.5),k=clamp((.30-id.x*.092/uL)*1.15,0.,1.),w=fw(d),on=step(n,k*1.15);C=mix(C,uPh*(.72+.28*fract(n*7.)),on*(1.-smoothstep(.43-w,.43+w,d))*max(sd,up));}',
 // 불꽃: 앞에서 뒤로 뻗는 두 겹 불길
 '{float t=(uL-P.z)/uL,v=sd>.5?(P.y-uPy+.62)*6.4:abs(P.x)*6.2+1.3;v+=.42*sin(t*5.2+v*.7)*t;float a=abs(fract(v*.5)-.5)*2.,b=abs(fract(v*.5+.37)-.5)*2.,l=.26+.80*pow(a,1.7)*(.75+.25*sin(floor(v*.5)*2.4))+.18*pow(b,2.4),w=fw(t)*1.5,m=(1.-smoothstep(l-w,l+w,t))*max(sd,up);C=mix(C,uPh,m);float l2=l*.62-.05;C=mix(C,mix(uPh,vec3(1.,.72,.10),.88),(1.-smoothstep(l2-w,l2+w,t))*m);float l3=l*.27-.05;C=mix(C,vec3(1.,.93,.62),(1.-smoothstep(l3-w,l3+w,t))*m);}'];
function pattern(m,o,S){const T=S.top;let y=T[0][1];for(let i=1;i<T.length;i++)if(T[i-1][0]<=0&&T[i][0]>=0){const a=T[i-1],b=T[i];y=a[1]+(b[1]-a[1])*(0-a[0])/(b[0]-a[0]||1);}
 const n=o.pat|0,g=o.gpat|0,U={uPc:{value:new THREE.Color(o.pcol??0xffffff)},uPh:{value:new THREE.Color(o.gcol??0xffffff)},uPy:{value:y+(S.lift||0)},uL:{value:S.len/2},uHw:{value:S.HW}},on=PATS.filter((_,i)=>n>>i&1);
 const code='{vec3 P=vPo,N=normalize(vNo),C=diffuseColor.rgb;float up=smoothstep(.25,.42,N.y),sd=smoothstep(.45,.6,abs(N.x))*(1.-up),u=P.z/uL;'+(n&8?'C=mix(C,uPc,'+PATS[3]+');':'')+GPAT.filter((_,i)=>g>>i&1&&(i===3||i===0)).reverse().join('')+GPAT.filter((_,i)=>g>>i&1&&i!==3&&i!==0).join('')+on.filter(q=>q!==PATS[3]).map(q=>'C=mix(C,uPc,clamp('+q+',0.,1.));').join('')+'diffuseColor.rgb=C;}';
 m.customProgramCacheKey=()=>'pat'+n+'_'+g;m.onBeforeCompile=q=>{Object.assign(q.uniforms,U);q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPo,vNo;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPo=position;vNo=normal;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPo,vNo;uniform vec3 uPc,uPh;uniform float uPy,uL,uHw;float fw(float x){return max(fwidth(x),.0008);}float bd(float a,float b,float x){float w=fw(x);return smoothstep(a-w,a+w,x)-smoothstep(b-w,b+w,x);}float tri(float x){return abs(fract(x)-.5)*2.;}').replace('#include <color_fragment>','#include <color_fragment>\n'+code);};return m;}
const isPat=o=>!!(o.pat||o.gpat);
const roofOf=(S,o)=>o.roof==='body'?(o.color??S.paint):o.roof??(o.color!=null?0x15191d:null);
const rims=(t,c)=>t.mv[c]||(t.mv[c]=share(merge(t.metalL.map(([g,k,r])=>[g,r?c:k]))));
function hood(id,opt={}){const t=template(id),f=t.S.cab.f[1][0];const L=HD[id]||(HD[id]=t.body.filter(q=>/^(paint|acc|gloss|seam)$/.test(q.k)).map(q=>{const p=q.g.attributes.position.array,n=q.g.attributes.normal.array,cut=q.k==='gloss'?f+.14:f-.04,P=[],N=[],up={acc:.004,gloss:.008,seam:.005}[q.k]||0;
  const my=Math.max(...t.S.top.filter(q=>q[0]>0).map(q=>q[1]))+.015;for(let k=0;k<p.length;k+=9)if(!(Math.min(Math.abs(p[k]),Math.abs(p[k+3]),Math.abs(p[k+6]))>t.S.HW-.14&&Math.max(p[k+1],p[k+4],p[k+7])>my)&&Math.min(p[k+2],p[k+5],p[k+8])>cut&&Math.min(p[k+1],p[k+4],p[k+7])>.62)for(let j=0;j<9;j++){P.push(p[k+j]+(j%3===1?up:0));N.push(n[k+j]);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return {k:q.k,g:share(g),m:q.m};}));
 return L.map(q=>{if(q.k!=='paint')return q;const m=q.m.clone();m.userData.shared=false;if(opt.color!=null)m.color.set(opt.color);if(isPat(opt))pattern(m,opt,t.S);m.roughness=.55;m.metalness=.12;return {...q,m};});}
return {SPEC,build,hood,COM};};
