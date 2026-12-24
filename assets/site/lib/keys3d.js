/* AURA Keys no M-Vave SMK-37 Pro branco: as medidas da cena original (ferramentas/teclado-3d), em peças que se separam.
   Peças: 0 corpo, 1 tela, 2 knobs, 3 pads, 4 faders, 5 teclas, 6 rodas. A tela é o canvas vivo da página */
import{studio,junta}from'./base3d.js';
const X=x=>(x-476)/100,Z=y=>(y-194)/100,H=Math.PI/2;
export const SCALE=16.8/9.24,SCREEN=[X(176)*SCALE,.655*SCALE,Z(68)*SCALE],SIDE=.72*SCALE;
export function build(T,screen){
 const{R,all,warm,corners,own,std,rb,mesh,canvas,gold,frame}=studio(T,{parts:6,exposure:1.06,env:.55,key:2.05,fill:.7,rim:1.3,dim:.45,sun:0xfffaf2,front:2.6,scale:SCALE});
 const G=[null,1,2,3,4,5,6].map(()=>{const g=new T.Group();all.add(g);return g}),box=(p,x,y,w,h,ht,y0,m,r=.03,par=G[p])=>mesh(rb(w/100,ht,h/100,r),m,X(x+w/2),y0+ht/2,Z(y+h/2),par);
 const white=std(0,0xecebe8,.46),dark=std(0,0x0b0b0d,.45);
 box(0,14,10,924,196,.62,0,white,.12);box(0,14,196,924,186,.36,0,white,.1);box(0,30,204,892,172,.2,.2,dark,.02);box(0,14,200,20,182,.62,0,white,.08);box(0,917,200,21,182,.62,0,white,.08);
 const flat=(p,x,y,w,h,y0,m,par=G[p])=>{const q=mesh(new T.PlaneGeometry(w/100,h/100),m,X(x+w/2),y0,Z(y+h/2),par);q.rotation.x=-H;q.castShadow=false;return q};
 const lab=canvas(2772,588,g=>{g.save();g.scale(3,3);g.translate(-14,-10);g.fillStyle='#2a2a2c';g.textAlign='center';const tx=(s,x,y,z=6,w=600)=>{g.font=`${w} ${z}px Archivo`;g.fillText(s,x,y)};
  [271,328,385,440,497,551,608,666].forEach((x,i)=>tx('K'+(i+1),x,22,6.5));tx('PITCH',56,42);tx('MOD',100,42);[727,786,845,899].forEach((x,i)=>tx('FADER'+(i+1),x,31,5.5));tx('SMK 37 PRO',80,170,13,800);
  g.fillStyle='#d8772a';['▶','Ⅱ','●','«','»','◁','▷','UNDO'].forEach((s,i)=>tx(s,[271,327,383,440,496,552,608,664][i],176,i==7?5:8));g.fillStyle='#55555a';for(let i=0;i<22;i++)tx('CHN '+(i+1),58+i*39.6,196,4.2,500);g.restore()});
 flat(0,14,10,924,196,.624,std(0,0xffffff,.5,0,{map:lab,transparent:true}));
 /* o que aparece embaixo quando as peças sobem */
 let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
 const pcb=std(0,0xffffff,.5,.1,{map:canvas(1024,256,(g,w,h)=>{sd=11;g.fillStyle='#12110f';g.fillRect(0,0,w,h);g.strokeStyle='#8a6a1c';g.lineWidth=2;for(let i=0;i<60;i++){let x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){x+=(rnd()-.3)*120;g.lineTo(x,y);const d=(rnd()-.5)*50;x+=Math.abs(d);y+=d;g.lineTo(x,y)}g.stroke();g.fillStyle='#d0a00e';g.beginPath();g.arc(x,y,4,0,7);g.fill()}for(let i=0;i<9;i++){g.fillStyle='#050505';g.fillRect(rnd()*w,rnd()*(h-50),80,34)}})});
 flat(0,139,32,74,72,.627,pcb);flat(0,250,80,438,83,.627,pcb);for(const x of[56,100])flat(0,x-17,49,34,98,.627,dark);
 /* botões da mesa */
 const B=[[146,117,28,13],[179,117,28,13],[146,132,28,15],[179,132,28,15],[146,151,28,14],[179,151,28,14]];for(let i=0;i<6;i++){B[6+i]=[716+i*32,137,30,14];B[12+i]=[716+i*32,154,30,14]}
 box(0,140,111,73,60,.03,.61,dark,.02);box(0,710,131,207,43,.03,.61,dark,.02);const cap=std(0,0x26262b,.5);
 ['KNOB','FADER','<','>','OCT −','OCT +','ARP','REPEAT','SCALE','CHORD','GLOBE','BT','PATCH','PARA','EFX','SEQ','PLAY','REC'].forEach((s,i)=>{box(0,...B[i],.06,.635,cap,.02);flat(0,...B[i],.698,std(0,0xffffff,.6,0,{transparent:true,opacity:.85,map:canvas(240,112,g=>{g.fillStyle='#eee';g.font='700 44px Archivo';g.textAlign='center';g.fillText(s,120,72)})}))});
 /* 1 tela */
 box(1,134,27,84,82,.05,.6,std(1,0x08080a,.14,0,{envMapIntensity:1.6}),.05);box(1,142,35,68,66,.16,.47,std(1,0x15151a,.5),.02);
 const TS=new T.CanvasTexture(screen);TS.colorSpace=T.SRGBColorSpace;TS.anisotropy=R.capabilities.getMaxAnisotropy();
 flat(1,140,32,72,72,.655,own(1,new T.MeshBasicMaterial({map:TS,toneMapped:false}))).receiveShadow=false;
 /* 2 knobs */
 const kb=std(2,0x2b2b30,.36,.3,{envMapIntensity:4}),kt=std(2,0x45454c,.3,.3,{envMapIntensity:3.4}),shf=std(2,0x9a9da2,.35,.9),wh=own(2,new T.MeshBasicMaterial({color:0xf5f0e6})),KA=[.9,0,.4,-.7,.2,-.3,.6,-.5];
 const kn=[271,328,385,440,497,551,608,666].map(x=>{const g=new T.Group();g.position.set(X(x),.75,Z(48));G[2].add(g);mesh(new T.CylinderGeometry(.165,.185,.24,48),kb,0,0,0,g);mesh(new T.CylinderGeometry(.14,.165,.05,48),kt,0,.145,0,g);mesh(new T.CylinderGeometry(.035,.035,.5,12),shf,0,-.3,0,g);
  for(let j=0;j<24;j++){const t=j*Math.PI/12,r=mesh(new T.BoxGeometry(.014,.2,.014),kb,.177*Math.cos(t),0,.177*Math.sin(t),g);r.rotation.y=-t;r.castShadow=false}mesh(new T.BoxGeometry(.022,.012,.1),wh,0,.172,-.075,g).castShadow=false;flat(0,x-13,35,26,26,.6275,dark);return g});
 /* 3 pads */
 box(3,244,75,450,93,.024,.615,std(3,0xcfccc6,.6),.012);const pads=[249,305,361,417,474,530,586,642].flatMap((x,c)=>[80,123].map((y,r)=>{const m=std(3,c||r?0x7f8bb0:0xe9e7e2,.5);m.emissive=new T.Color(0);const q=box(3,x,y,45,37,.12,.625,m,.05);return{m,q,i:c+r*8,y:q.position.y}}));
 /* 4 faders */
 const fb=std(4,0x303036,.32,.3,{envMapIntensity:4.4}),fd=std(4,0x9a9da2,.35,.9),FY=[92,95,108,70],fad=[727,786,845,899].map((x,i)=>{box(0,x-3,42,6,80,.02,.612,dark,.01);const g=new T.Group();G[4].add(g);box(4,x-13,FY[i]-7,26,15,.16,.63,fb,.04,g);box(4,x-1.5,FY[i]-1.5,3,3,.4,.25,fd,.01,g);box(4,x-11,FY[i]-.6,22,1.2,.006,.788,own(4,new T.MeshBasicMaterial({color:0xe8e4da})),.003,g);return g});
 /* 5 teclas: a primeira é dó */
 const W=[0,2,4,5,7,9,11],ww=872/22,keys=[];let wi=0;for(let k=0;k<37;k++){const w=W.includes(k%12),x=40+wi*ww,m=std(5,w?0xf6f5f2:0x141417,w?.6:.45);m.emissive=new T.Color(0xffa826);m.emissiveIntensity=0;const q=w?box(5,x+.7,209,ww-1.4,170,.3,.34,m,.03):box(5,x-11,209,22,102,.3,.5,m,.035);if(w)wi++;keys.push({q,m,y:q.position.y})}
 /* 6 rodas */
 const rub=std(6,0x1c1c1f,.5,.1,{envMapIntensity:2.4}),wl=own(6,new T.MeshBasicMaterial({color:0x6a6a70})),whe=[56,100].map((x,i)=>{box(6,x-20,46,40,104,.03,.61,std(6,0x131316,.4,.1,{envMapIntensity:2}),.02);const g=new T.Group();g.position.set(X(x),.34,Z(98));G[6].add(g);const c=mesh(new T.CylinderGeometry(.48,.48,.28,64),rub,0,0,0,g);c.rotation.z=H;mesh(new T.BoxGeometry(.24,.012,.03),wl,0,.48,0,g).castShadow=false;g.rotation.x=i?.5:0;return g});
 /* contorno dourado da peça acesa */
 const ring=[0,[134,27,84,82,.66],[248,26,441,44,.63],[244,75,450,93,.645],[712,38,202,88,.64],[36,206,880,176,.5],[34,44,88,108,.645]].map((r,p)=>{if(!p)return;const m=gold(),[x,y,w,h,y0]=r;for(const a of[[x,y,w,2],[x,y+h-2,w,2],[x,y,2,h],[x+w-2,y,2,h]]){const q=box(p,...a,.02,y0,m,.004);q.castShadow=false}return m});
 const OUT=[0,[-.5,2.6,-.4],[0,3.6,-.4],[0,1.75,-.4],[.7,2.6,-.4],[0,.85,1.5],[-.8,1.6,-.4]],ARP=[0,7,12,16,19,24,28,24,19,16,12,7],AMB=new T.Color(0xffa826);
 junta(T,all,[...pads.map(p=>p.q),...keys.map(k=>k.q)]);
 return{el:R.domElement,warm,parts:{G,kn,pads},touch(){TS.needsUpdate=true},pts(e){pose({open:e,lit:()=>0,t:0});return corners([0,.8,0])},draw(o){pose(o);frame({...o,at:o.at||[0,.8,0]})}};
 function pose(o){const{open:e,t}=o,n=SCALE;
  for(let p=1;p<7;p++){const L=o.lit(p),a=OUT[p];G[p].position.set(a[0]*e/n,(a[1]*e+L*(p===5?.35:1.1))/n,(a[2]*e+(p===5?L*.7:0))/n);ring[p].opacity=Math.min(1,L*1.2)*.95}
  kn.forEach((k,i)=>k.rotation.y=-KA[i]-o.lit(2)*Math.sin(t*1.5+i*.7)*1.1);
  pads.forEach(q=>{const s=t*7-q.i,v=o.lit(3)*Math.exp(-(((s%16)+16)%16)*.55);q.m.emissive.copy(AMB).multiplyScalar(v*.95);q.q.position.y=q.y-.03*v});
  fb.emissive.setScalar(o.lit(4)*.16);fad.forEach((g,i)=>g.position.z=o.lit(4)*Math.sin(t*1.3+i*1.2)*.17);whe[0].rotation.x=o.lit(6)*Math.sin(t*2.2)*.6;whe[1].rotation.x=.5+o.lit(6)*Math.sin(t*1.4)*.5;
  const L5=o.lit(5);keys.forEach((q,i)=>{let v=0;if(L5>.2){const s=t*5,j=Math.floor(s);for(let b=0;b<3;b++)if(ARP[(j-b+120)%12]===i)v=Math.max(v,Math.exp(-(s-j+b)*1.1))}v*=L5;if(o.sweep)v=Math.exp(-(((q.q.position.x*n-o.sweep[0])/1.5)**2))*o.sweep[1];q.m.emissiveIntensity=v*.95;q.q.position.y=q.y-.07*v})}}
