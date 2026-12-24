/* AURA Synth em 3D: as mesmas medidas da cena do site (ferramentas/synth-3d), montadas em peças que se separam.
   Peças: 0 corpo, 1 osciladores, 2 mixer e filtro, 3 LFO e envelopes, 4 efeitos, 5 teclas */
import{corners,junta}from'./base3d.js';
const D=[[206,110,70,-76],[300,116,56,135],[644,110,70,0],[738,116,56,135],[1075,110,70,0],[1322,100,87,135,1],[115,273,70,131],[207,273,70,-19],[299,273,70,-99],[391,273,70,-135],[483,273,70,-135],[575,273,70,-135],[907,264,87,-92,1],[1016,273,70,-77],[1108,273,70,-85],[1200,273,70,-135],[1292,273,70,-135],[167,425,56,-84],[249,425,56,-135],[331,425,56,-135],[413,425,56,-135],[539,425,56,-135],[621,425,56,-52],[746,425,56,-135],[828,425,56,-49],[910,425,56,135],[992,425,56,3],[1117,425,56,-135],[1199,425,56,-30],[1281,425,56,135],[1363,425,56,-135],[248,554,56,-27],[335,554,56,54],[695,554,56,0],[782,554,56,-54],[869,554,56,0],[1229,554,56,0],[1316,554,56,-54]];
const B=[[455,32,48,56],[1180,32,48,56],[1240,38,88,44],[1336,38,48,44],[1392,38,48,44],[1448,38,48,44],[84,172,104,36],[375,136,40,38],[522,172,104,36],[810,136,40,38],[953,172,104,36],[1167,136,40,38],[659,299,40,38],[705,299,40,38],[55,443,40,38],[1436,444,40,38],[150,581,62,46],[597,581,62,46],[1131,581,62,46]];
const ROW=[18,252,413,543,677];
export function build(T,panel,names){
 const TW=15.32,PH=7.11,TILT=54*Math.PI/180,HY=.92,KD=4,cl=v=>Math.min(1,Math.max(0,v));
 const R=new T.WebGLRenderer({antialias:true,alpha:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.3;
 const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.5,160),rig=new T.Group(),all=new T.Group();S.add(rig);rig.add(all);all.position.set(0,-2.2,0);
 /* estúdio: caixas de luz que aparecem no metal dos knobs */
 {const e=new T.Scene(),b=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};e.background=new T.Color(0x0b0a09);
  b(0xffffff,7,9,3,-4,9,4);b(0xfff0dc,4,3,8,-10,2,2);b(0xffc27a,4,3,9,10,3,-3);b(0xdfe6ee,2,10,2,0,3,11);const p=new T.PMREMGenerator(R);S.environment=p.fromScene(e,.03).texture;S.environmentIntensity=.55;p.dispose()}
 const key=new T.DirectionalLight(0xfff1dd,2.1);key.position.set(-9,15,12);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-13,right:13,top:12,bottom:-11,near:2,far:46});key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=4;S.add(key);
 const fill=new T.DirectionalLight(0xfff3e4,1);fill.position.set(13,5,7);S.add(fill);
 const rim=new T.DirectionalLight(0xffb866,1.7);rim.position.set(9,6,-12);S.add(rim);
 /* cada peça tem os próprios materiais, para poder escurecer enquanto outra está acesa */
 const mats=[[],[],[],[],[],[]],own=(p,m)=>{m.userData={c:m.color.clone(),e:m.emissiveIntensity??0};mats[p].push(m);return m};
 const std=(p,c,r=.5,m=0,x={})=>own(p,new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...x}));
 const rbox=(w,h,d,r)=>{r=Math.min(r,w/2.1,h/2.1,d/2.1);const s=new T.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-h/2);s.lineTo(a,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-b);s.lineTo(w/2,b);s.quadraticCurveTo(w/2,h/2,a,h/2);s.lineTo(-a,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,b);s.lineTo(-w/2,-b);s.quadraticCurveTo(-w/2,-h/2,-a,-h/2);const t=r*.6,g=new T.ExtrudeGeometry(s,{depth:d-2*t,bevelEnabled:true,bevelSize:0,bevelThickness:t,bevelSegments:2,curveSegments:3});g.translate(0,0,-(d-2*t)/2);
  /* chanfro: encolhe as pontas em z */
  const q=g.attributes.position;for(let i=0;i<q.count;i++)if(Math.abs(q.getZ(i))>d/2-t*.4){q.setX(i,q.getX(i)*(1-2*t/w));q.setY(i,q.getY(i)*(1-2*t/h))}g.computeVertexNormals();return g};
 const mesh=(g,m,x,y,z,p)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q};
 const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
 const wood=std(0,0xffffff,.48,0,{map:tex(1024,512,(g,w,h)=>{g.fillStyle='#5f3d21';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const y=rnd()*h,a=rnd(),d=6+rnd()*10;g.strokeStyle=a<.5?`rgba(34,17,6,${.06+rnd()*.24})`:`rgba(166,116,66,${.03+rnd()*.14})`;g.lineWidth=.6+rnd()*2;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd()*d-d/2,w*.6,y+rnd()*d-d/2,w,y+rnd()*d-d/2);g.stroke()}})});
 const dark=std(0,0x101012,.5);
 mesh(rbox(TW,.5,KD+.5,.03),dark,0,.3,KD/2+.1,all);const lip=mesh(rbox(TW,.62,.34,.05),wood,0,.42,KD+.3,all);mesh(rbox(TW,.3,PH*Math.cos(TILT)+.5,.03),dark,0,.2,-PH*Math.cos(TILT)/2-.2,all);
 const sides=[];{const s=new T.Shape(),px=-PH*Math.cos(TILT),py=HY+PH*Math.sin(TILT);s.moveTo(px-.75,.05);for(const q of[[KD+.62,.05],[KD+.62,.95],[KD+.2,1.18],[.55,1.32]])s.lineTo(...q);s.quadraticCurveTo(.1,1.45,-.12,1.75);s.lineTo(px+.18,py+.42);s.quadraticCurveTo(px-.1,py+.62,px-.45,py+.35);s.lineTo(px-.75,py-.6);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:.36,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:16}),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.12,uv.getY(i)*.12);
  for(const d of[-1,1]){const m=mesh(g,wood,d*(TW/2+.21)+.18,0,0,all);m.rotation.y=-Math.PI/2;sides.push([m,m.position.x,d])}}
 /* costas fechadas, para poder girar */
 {const px=-PH*Math.cos(TILT),py=HY+PH*Math.sin(TILT);mesh(rbox(TW,py-.5,.12,.03),dark,0,(py-.5)/2+.1,px-.62,all);mesh(rbox(TW,.14,.62,.03),wood,0,py+.1,px-.24,all)}
 /* painel */
 const G=new T.Group();G.position.set(0,HY,0);G.rotation.x=TILT-Math.PI/2;all.add(G);
 const back=mesh(rbox(TW,PH,.12,.02),dark,0,PH/2,-.95,G);
 const PT=new T.Texture(panel);PT.colorSpace=T.SRGBColorSpace;PT.anisotropy=R.capabilities.getMaxAnisotropy();PT.needsUpdate=true;
 /* visor vivo: troca de timbre e desenha a onda, na posição do visor real */
  const vc=document.createElement('canvas');vc.width=1995;vc.height=168;const vg=vc.getContext('2d'),VT=new T.CanvasTexture(vc);VT.colorSpace=T.SRGBColorSpace;VT.anisotropy=R.capabilities.getMaxAnisotropy();
  let vk='';const visor=t=>{const q=t/2.4,n=Math.floor(q),f=q-n,nm=names&&names[n%names.length],on=Math.min(1,f*5),k=Math.floor(t*24)+'';if(k===vk)return;vk=k;const pw=panel.width/1532;vg.drawImage(panel,509*pw,32*pw,665*pw,56*pw,0,0,1995,168);if(nm){vg.fillStyle='#020304';vg.fillRect(30,18,1200,132);vg.save();vg.scale(3,3);vg.fillStyle='#7fe6ff';vg.strokeStyle='#7fe6ff';vg.shadowColor='#36bfe6';vg.shadowBlur=9;vg.textBaseline='middle';
   vg.font='700 22.7px "JetBrains Mono",monospace';const s=String(n%names.length+1).padStart(2,'0')+' '+nm;vg.fillText(s.slice(0,Math.ceil(s.length*on)),121,19.5);if(on<1)vg.fillRect(122+Math.ceil(s.length*on)*13.6,10,10,18);vg.shadowBlur=3;vg.globalAlpha=.82;vg.font='500 10.9px "JetBrains Mono",monospace';vg.fillText('MIDI: SMK-37 PRO',121,41);vg.globalAlpha=1;
   const A=13*Math.min(1,f*3)*Math.pow(1-f,.6),w=n%3;vg.lineWidth=1.5;vg.shadowBlur=6;vg.beginPath();for(let x=0;x<=96;x+=1){const u=(x/96*(2+n%4)+t*.7)%1,y=w===0?Math.sin(u*6.283):w===1?1-2*u:1-4*Math.abs(u-.5);x?vg.lineTo(13+x,28-y*A):vg.moveTo(13,28-y*A)}vg.stroke();vg.restore()}VT.needsUpdate=true};visor(1);
 const U={f:{value:0},b:{value:PT}},edge=[];
 /* troca de acabamento: uma faixa que varre o painel da esquerda para a direita */
 const mixer=m=>{m.onBeforeCompile=s=>{s.uniforms.uF=U.f;s.uniforms.uB=U.b;s.fragmentShader='uniform float uF;uniform sampler2D uB;float fE(float x){return smoothstep(0.,1.,(uF*1.22-x)/.22);}\n'+s.fragmentShader.replace('#include <map_fragment>','vec4 fC=mix(texture2D(map,vMapUv),texture2D(uB,vMapUv),fE(vMapUv.x));diffuseColor*=vec4(pow(fC.rgb,vec3(mix(1.,1.35,fE(vMapUv.x))))*mix(1.,.5,fE(vMapUv.x)),1.);').replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=fC.rgb*mix(1.,.1,fE(vMapUv.x));')};return m};
 const X=x=>x/100-TW/2,Y=y=>PH-y/100;
 const uvp=(g,x,y,w,h)=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*w)/1532,1-(y+(1-u.getY(i))*h)/711);return g};
 mesh(rbox(TW,.34,.1,.03),wood,0,PH-6.94,.04,G);mesh(rbox(TW,.18,.12,.03),wood,0,PH-.09,.04,G);
 const pcb=tex(2048,256,(g,w,h)=>{g.fillStyle='#12110f';g.fillRect(0,0,w,h);g.strokeStyle='#8a6a1c';g.lineWidth=2;for(let i=0;i<90;i++){let x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){x+=(rnd()-.3)*160;g.lineTo(x,y);const d=(rnd()-.5)*60;x+=Math.abs(d);y+=d;g.lineTo(x,y)}g.stroke();g.fillStyle='#d0a00e';g.beginPath();g.arc(x,y,4,0,7);g.fill()}for(let i=0;i<14;i++){const x=rnd()*w,y=20+rnd()*(h-90);g.fillStyle='#c9c2b4';for(let k=0;k<8;k++){g.fillRect(x+6+k*12,y-6,5,52)}g.fillStyle='#050505';g.fillRect(x,y,104,40)}});
 const rows=[1,2,3,4].map(p=>{const a=ROW[p-1],b=ROW[p],h=(b-a)/100,y=Y((a+b)/2),g=new T.Group(),kn=new T.Group(),bd=new T.Group();G.add(g,kn,bd);
  const ed=std(p,0x17181a,.55);edge.push(ed);mesh(rbox(TW-.01,h-.012,.26,.02),ed,0,y,-.135,g);
  const f=own(p,mixer(new T.MeshStandardMaterial({map:PT,color:0xdfe5ee,roughness:.72,emissive:0xffffff,emissiveMap:PT,emissiveIntensity:.36}))),pl=(x,yy,w,H,z,m)=>mesh(uvp(new T.PlaneGeometry(w/100,H/100),x,yy,w,H),m,X(x+w/2),Y(yy+H/2),z,g);
  pl(1,a+1,1530,b-a-2,.001,f).castShadow=false;const cap=std(p,0x0c0c0e,.4);
  for(const[x,yy,w,H]of B)if(yy>=a&&yy<b){const z=w<60&&H<45?.1:.07;mesh(rbox(w/100,H/100,z,.02),cap,X(x+w/2),Y(yy+H/2),z/2-.004,g);pl(x+1,yy+1,w-2,H-2,z+.003,f)}
  if(p===1){const q=mesh(new T.PlaneGeometry(6.65,.56),own(1,new T.MeshBasicMaterial({map:VT,toneMapped:false})),X(509+332.5),Y(60),.02,g);q.castShadow=false}
  const blk=std(p,p===4?0x141416:0x17171a,.38),met=std(p,p===4?0x6a6a70:0xd6d6da,p===4?.42:.26,.92),ink=std(p,0x0a0a0a,.6),red=own(p,new T.MeshBasicMaterial({color:0xff5a2a})),wh=own(p,new T.MeshBasicMaterial({color:p===4?0x77736a:0xf2ede4})),sh=std(p,0x8d8f94,.35,.9);
  for(const[x,yy,w,ang,rd]of D)if(yy>=a&&yy<b){const r=w/100*.36,q=new T.Group();q.position.set(X(x+w/2),Y(yy+w/2),0);q.rotation.z=-ang*Math.PI/180;kn.add(q);
   const cy=(m,r1,r2,H,z,s=48)=>{const c=mesh(new T.CylinderGeometry(r1,r2,H,s),m,0,0,z,q);c.rotation.x=Math.PI/2;return c};
   cy(blk,r*.92,r*1.02,.24,.13);for(let j=0;j<28;j++){const t=j*Math.PI/14,o=mesh(new T.BoxGeometry(.02,.018,.2),blk,r*.98*Math.cos(t),r*.98*Math.sin(t),.12,q);o.rotation.z=t;o.castShadow=false}
   cy(met,r*.7,r*.76,.07,.275);cy(sh,.045,.045,.7,-.24,12);mesh(new T.BoxGeometry(r*.13,r*.62,.012),rd?red:ink,0,r*.36,.315,q).castShadow=false;mesh(new T.BoxGeometry(r*.13,.012,.16),wh,0,r*.995,.14,q).castShadow=false}
  const bm=std(p,0xffffff,.45,.15,{map:pcb});const bo=mesh(rbox(TW-.7,h-.22,.07,.02),std(p,0x0d0c0b,.6),0,y,-.5,bd),bp=mesh(new T.PlaneGeometry(TW-.74,h-.26),bm,0,y,-.46,bd);{const u=bp.geometry.attributes.uv;for(let i=0;i<4;i++)u.setY(i,u.getY(i)*.6+p*.13)}
  for(let i=0;i<9;i++)mesh(new T.CylinderGeometry(.09,.09,.22,16),std(p,i%3?0x24221f:0x8b6914,.4,.5),-6.6+i*1.62+(p%2)*.4,y+(i%2?.3:-.3)*h*.6,-.35,bd).rotation.x=Math.PI/2;
  /* contorno dourado da peça acesa */
  const gold=new T.MeshBasicMaterial({color:0xe5a918,transparent:true,opacity:0,toneMapped:false}),ln=(w,H,x,yy)=>{const m=new T.Mesh(new T.BoxGeometry(w,H,.03),gold);m.position.set(x,yy,.012);g.add(m)};ln(TW,.035,0,y+h/2);ln(TW,.035,0,y-h/2);ln(.035,h,-TW/2,y);ln(.035,h,TW/2,y);
  return{g,kn,bd,gold}});
 /* teclas e rodas */
 const K=new T.Group();all.add(K);const x0=1.49-TW/2,ww=13.69/15,W=[0,2,4,5,7,9,11],keys=[];let wi=0;mesh(rbox(TW-.1,.12,KD-.1,.02),std(5,0x0c0c0d,.6),0,.5,KD/2+.03,K);
 for(let k=0;k<25;k++){const w=W.includes(k%12),m=std(5,w?0xd8d3c8:0x141417,w?.42:.36);m.emissive=new T.Color(0xffa826);m.emissiveIntensity=0;const q=w?mesh(rbox(ww-.03,.4,KD-.12,.05),m,x0+(wi+++.5)*ww,.62,KD/2+.03,K):mesh(rbox(.5,.46,KD*.6,.07),m,x0+wi*ww,.86,KD*.3+.03,K);keys.push({q,m,w,y:q.position.y})}
 mesh(rbox(1.36,.5,KD-.12,.04),std(5,0x101012,.5),-TW/2+.72,.59,KD/2+.03,K);const rub=std(5,0x242428,.5),wl=own(5,new T.MeshBasicMaterial({color:0xf5f2ec}));
 for(const[x,a]of[[-TW/2+.42,0],[-TW/2+1,-.5]]){const g=new T.Group();g.position.set(x,.26,KD/2);g.rotation.x=a;K.add(g);const c=mesh(new T.CylinderGeometry(.85,.85,.36,64),rub,0,0,0,g);c.rotation.z=Math.PI/2;for(let i=0;i<48;i++){const t=i*Math.PI/24,r=mesh(new T.BoxGeometry(.34,.02,.03),rub,0,.85*Math.sin(t),.85*Math.cos(t),g);r.rotation.x=-t;r.castShadow=false}mesh(new T.BoxGeometry(.35,.03,.05),wl,0,.86,0,g).castShadow=false}
 junta(T,all,[lip,back,...sides.map(s=>s[0])]);
 let pw=0,ph=0;const ARP=[0,7,12,16,19,24,19,16,12,7];
 /* o: {w,h,cx,cy,k,D,yaw,pitch,roll,open,hot,lit(n),t} — a mesma câmera do desenho em linha */
 const e0=new T.Color(0x17181a),e1=new T.Color(0x6d7074);
 return{el:R.domElement,warm:()=>R.compileAsync(S,cam),silver(img){const t=new T.Texture(img);t.colorSpace=T.SRGBColorSpace;t.anisotropy=PT.anisotropy;t.needsUpdate=true;U.b.value=t},pts(e){pose({open:e,lit:()=>0,t:0});return corners(T,rig,all,[0,2.2,0])},draw(o){U.f.value=o.f||0;visor(o.t);edge.forEach(m=>m.userData.c.copy(e0).lerp(e1,o.f||0));const{w,h,open:e}=o;if(pw!==w||ph!==h){pw=w;ph=h;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(w,h,false)}
  cam.aspect=w/h;cam.fov=2*Math.atan(h/(2*o.k*o.D))*180/Math.PI;cam.position.set(0,0,o.D);cam.near=Math.max(.5,o.D-26);cam.far=o.D+40;cam.setViewOffset(w,h,w/2-o.cx,h/2-o.cy,w,h);cam.updateProjectionMatrix();
  rig.rotation.set(o.pitch,o.yaw,o.roll||0);
  pose(o);R.render(S,cam)}};
 function pose(o){const e=o.open;rows.forEach((r,i)=>{const n=i+1,L=o.lit(n),v=e*(2.5-n)*.62,z=e*(.7+n*.62)+L*1.1;r.g.position.set(0,v,z);r.kn.position.set(0,v,z+e*(.55+L*.35));r.bd.position.set(0,v,z-e*(.55+L*.25));r.gold.opacity=cl(L*1.2)*.95;r.bd.visible=e>.01});
  const L5=o.lit(5);K.position.set(0,e*.62+L5*.3,e*1.5+L5*1.1);rim.intensity=o.glow===undefined?1.7:.3+o.glow*.25;lip.position.z=KD+.3+e*.5;sides.forEach(([m,x,d])=>m.position.x=x+d*e*.85);back.visible=true;
  const any=Math.max(...[1,2,3,4,5].map(o.lit));mats.forEach((a,p)=>{const f=1-any*(p?1-o.lit(p):1)*.56;for(const m of a){m.color.copy(m.userData.c).multiplyScalar(f);if(p!==5&&m.emissiveIntensity!==undefined)m.emissiveIntensity=m.userData.e*f*(1+(p?o.lit(p):0)*(p===4?1.6:.5))}});S.environmentIntensity=.55-.2*any;
  keys.forEach((q,i)=>{let v=0;if(L5>.2){const s=o.t*5,j=Math.floor(s);for(let b=0;b<3;b++)if(ARP[(j-b+100)%10]===i)v=Math.max(v,Math.exp(-(s-j+b)*1.1))}q.m.emissiveIntensity=v*L5*1.3;q.q.position.y=q.y-.12*v*L5})}}
