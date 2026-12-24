import * as THREE from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const n=+new URLSearchParams(location.search).get('n')||1,W=1440,H=880,FPS=30;
const o=document.getElementById('o'),c=o.getContext('2d');
const D=await (await fetch('w.json')).json(),FB=new Uint8Array(await (await fetch('wb.bin')).arrayBuffer());
const N=D.length;
await Promise.all(['800 100px Archivo','500 40px Archivo'].map(f=>document.fonts.load(f)));
const load=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=u});const logo=await load('logo.png'),splash=await load('splash.png');
const AMB=0xffab2e,CY=0x6fdcff,RED=0xff5a36;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
const S=new THREE.Scene();S.background=new THREE.Color(0x0f0e0d);S.fog=new THREE.Fog(0x0f0e0d,20,46);
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.13;
const cam=new THREE.PerspectiveCamera(30,W/H,.1,80);
const key=new THREE.DirectionalLight(0xffe9cf,.62);key.position.set(-5,9,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:2,far:22});key.shadow.bias=-.0006;key.shadow.radius=3;S.add(key);
const rim=new THREE.DirectionalLight(0xffb050,.8);rim.position.set(5,3,-8);S.add(rim);
const wallL=new THREE.PointLight(0xffc070,5,14,1.6);wallL.position.set(0,2.4,-2.4);S.add(wallL);
const X=x=>(x-476)/100,Z=y=>(y-194)/100;
const M=(col,r=.5,m=0,e=0)=>new THREE.MeshStandardMaterial({color:col,roughness:r,metalness:m,emissive:e||0});
const box=(x,y,w,h,ht,y0,mat,rad=.03,p=S)=>{const g=new RoundedBoxGeometry(w/100,ht,h/100,3,Math.min(rad,ht/2*.98,w/200,h/200)),me=new THREE.Mesh(g,mat);me.position.set(X(x+w/2),y0+ht/2,Z(y+h/2));me.castShadow=me.receiveShadow=true;p.add(me);return me};
/* body */
const white=M(0xd9d6d0,.45),dark=M(0x0b0b0d,.45),blk=M(0x111114,.3);
box(14,10,924,196,.62,0,white,.12);box(14,196,924,186,.36,0,white,.1);box(30,204,892,172,.2,.2,dark,.02);box(14,200,20,182,.62,0,white,.08);box(917,200,21,182,.62,0,white,.08);
/* printed labels on the top face */
{const t=document.createElement('canvas');t.width=2772;t.height=588;const g=t.getContext('2d');g.scale(3,3);g.translate(-14,-10);g.fillStyle='#2a2a2c';g.textAlign='center';
 const tx=(s,x,y,z=6,w=600)=>{g.font=`${w} ${z}px Archivo`;g.fillText(s,x,y)};
 [271,328,385,440,497,551,608,666].forEach((x,i)=>tx('K'+(i+1),x,22,6.5));tx('PITCH',56,42);tx('MOD',100,42);[727,786,845,899].forEach((x,i)=>tx('FADER'+(i+1),x,31,5.5));tx('SMK 37 PRO',80,170,13,800);
 g.fillStyle='#d8772a';['▶','Ⅱ','●','«','»','◁','▷','UNDO'].forEach((s,i)=>tx(s,[271,327,383,440,496,552,608,664][i],176,i==7?5:8));
 g.fillStyle='#55555a';for(let i=0;i<22;i++)tx('CHN '+(i+1),58+i*39.6,196,4.2,500);
 const T=new THREE.CanvasTexture(t);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(9.24,1.96),new THREE.MeshStandardMaterial({map:T,transparent:true,roughness:.5}));m.rotation.x=-Math.PI/2;m.position.set(X(476),.624,Z(108));m.receiveShadow=true;S.add(m)}
/* wheels */
for(const x of [56,100]){box(x-20,46,40,104,.03,.61,dark,.02);const w=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.28,48),M(0x151517,.55));w.rotation.z=Math.PI/2;w.scale.set(1,1,1);w.position.set(X(x),.34,Z(98));w.castShadow=true;S.add(w)}
/* screen */
box(134,27,84,82,.05,.6,M(0x050506,.12),.05);
const sc=document.createElement('canvas');sc.width=sc.height=240;const sg=sc.getContext('2d'),im=sg.createImageData(240,240);const big=document.createElement('canvas');big.width=big.height=960;const bg=big.getContext('2d');
const TS=new THREE.CanvasTexture(big);TS.colorSpace=THREE.SRGBColorSpace;TS.anisotropy=8;TS.generateMipmaps=true;TS.minFilter=THREE.LinearMipmapLinearFilter;
const scr=new THREE.Mesh(new THREE.PlaneGeometry(.72,.72),new THREE.MeshBasicMaterial({map:TS,toneMapped:false}));scr.rotation.x=-Math.PI/2;scr.position.set(X(176),.655,Z(68));S.add(scr);
function setScreen(i){const d=im.data,p=i*115200;for(let k=0;k<57600;k++){const v=FB[p+k*2]<<8|FB[p+k*2+1];d[k*4]=(v>>11&31)*8.23;d[k*4+1]=(v>>5&63)*4.05;d[k*4+2]=(v&31)*8.23;d[k*4+3]=255}sg.putImageData(im,0,0);bg.imageSmoothingEnabled=true;bg.imageSmoothingQuality='high';bg.drawImage(sc,0,0,960,960);TS.needsUpdate=true}
/* buttons */
const btns=[];const B=[[146,117,28,13],[179,117,28,13],[146,132,28,15],[179,132,28,15],[146,151,28,14],[179,151,28,14]];for(let i=0;i<6;i++){B[6+i]=[716+i*32,137,30,14];B[12+i]=[716+i*32,154,30,14]}
box(140,111,73,60,.03,.61,dark,.02);box(710,131,207,43,.03,.61,dark,.02);const BL=["KNOB","FADER","<",">","OCT −","OCT +","ARP","REPEAT","SCALE","CHORD","GLOBE","BT","PATCH","PARA","EFX","SEQ","PLAY","REC"];
B.forEach((r,i)=>{const m=box(...r,.06,.635,M(0x26262b,.5),.02);btns[i]=m;const t=document.createElement('canvas');t.width=240;t.height=112;const g=t.getContext('2d');g.fillStyle='#eee';g.font='700 48px Archivo';g.textAlign='center';g.fillText(BL[i],120,74);const T=new THREE.CanvasTexture(t);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;const q=new THREE.Mesh(new THREE.PlaneGeometry(r[2]/100,r[3]/100),new THREE.MeshBasicMaterial({map:T,transparent:true,opacity:.75}));q.rotation.x=-Math.PI/2;q.position.set(m.position.x,.698,m.position.z);S.add(q)});
/* knobs */
const KX=[271,328,385,440,497,551,608,666],kn=KX.map((x,i)=>{const g=new THREE.Group(),m=M(0x17171a,.38);
 const a=new THREE.Mesh(new THREE.CylinderGeometry(.165,.185,.24,40),m),b=new THREE.Mesh(new THREE.CylinderGeometry(.14,.165,.05,40),M(0x2a2a2f,.3));b.position.y=.145;a.castShadow=true;g.add(a,b);for(let j=0;j<18;j++){const r=new THREE.Mesh(new THREE.BoxGeometry(.018,.2,.018),m);r.position.set(.178*Math.cos(j*Math.PI/9),0,.178*Math.sin(j*Math.PI/9));g.add(r)}
 const p=new THREE.Mesh(new THREE.BoxGeometry(.022,.012,.1),new THREE.MeshBasicMaterial({color:i==7&&n==5?AMB:0xf5f0e6}));p.position.set(0,.176,-.075);g.add(p);g.position.set(X(x),.75,Z(48));S.add(g);return g});
/* faders */
[[727,92],[786,95],[845,108],[899,70]].forEach(([x,y])=>{box(x-3,42,6,80,.02,.61,dark,.01);box(x-13,y-7,26,15,.16,.63,blk,.04)});
/* pads */
box(244,75,450,93,.02,.615,M(0xcfccc6,.6),.04);
const PX=[249,305,361,417,474,530,586,642],pads=[];for(let p=0;p<16;p++){const m=M(0x6d7078,.5);m.emissive=new THREE.Color(0);pads[p]=box(PX[p%8],p<8?80:123,45,37,.12,.625,m,.05)}
/* keys: the first is C */
const WK=[0,2,4,5,7,9,11],keys=[];let wi=0;const ww=(912-40)/22;for(let k=0;k<37;k++){const s=k%12,isW=WK.includes(s);const g=new THREE.Group();let m;
 if(isW){const x=40+wi*ww;m=M(0xf3f0ea,.62);m.emissive=new THREE.Color(0);const me=box(x+.7,209,ww-1.4,170,.3,.34,m,.03,g);keys[k]={g,m,x:X(x+ww/2),z:Z(340),w:ww/100,me};wi++}
 else{const x=40+wi*ww-11;m=M(0x121215,.5);m.emissive=new THREE.Color(0);const me=box(x,209,22,102,.3,.5,m,.035,g);keys[k]={g,m,x:X(x+11),z:Z(285),w:.2,me}}
 g.position.set(0,0,0);S.add(g)}
/* wall */
const WL=new THREE.Group();const wz=-2.75,ws=4.3;const wm=new THREE.Mesh(new THREE.PlaneGeometry(ws,ws),new THREE.MeshBasicMaterial({map:TS,toneMapped:false,fog:false}));WL.add(wm);
const fr=new THREE.Mesh(new RoundedBoxGeometry(ws+.3,ws+.3,.3,4,.12),M(0x141416,.35,.6));fr.position.z=-.17;WL.add(fr);WL.position.set(0,ws/2+.25,wz);S.add(WL);
/* floor with the wall's reflection */
const rf=new THREE.Mesh(new THREE.PlaneGeometry(ws,ws),new THREE.MeshBasicMaterial({map:TS,transparent:true,opacity:.16,fog:false}));rf.scale.y=-1;rf.position.set(0,-ws/2-.25,wz);rf.material.side=THREE.DoubleSide;S.add(rf);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x060607,roughness:.85,metalness:0,transparent:true,opacity:.86}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
const k8l=new THREE.PointLight(0xffb050,0,7,1.7);k8l.position.set(3.2,2.6,1.6);S.add(k8l);
/* light */
const add=(col,op,map)=>new THREE.MeshBasicMaterial({color:col,opacity:op,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,map,fog:false,toneMapped:false});
const tex=(w,h,f)=>{const t=document.createElement('canvas');t.width=w;t.height=h;f(t.getContext('2d'),w,h);return new THREE.CanvasTexture(t)};
const beamT=tex(128,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.abs(x/w-.5)*2,sp=.12+.88*y/h,v=Math.max(0,1-a/sp);d.data.set([255,255,255,255*v*v*Math.pow(1-y/h,1.4)*.9],(y*w+x)*4)}g.putImageData(d,0,0)});
const upT=tex(32,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.abs((x+.5)/w-.5)*2;d.data.set([255,255,255,255*(1-a*a)*Math.pow(y/h,1.8)],(y*w+x)*4)}g.putImageData(d,0,0)});
const dotT=tex(128,128,(g)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const ringT=tex(256,256,(g)=>{g.strokeStyle='#fff';g.lineWidth=7;g.shadowColor='#fff';g.shadowBlur=12;g.beginPath();g.roundRect(28,40,200,176,26);g.stroke()});
const beams=[-4.6,-2.7,2.7,4.6].map((x,i)=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(4,11),add([AMB,RED,RED,AMB][i],.2,beamT));b.position.set(x,5.2,-5.4);S.add(b);b.geometry.translate(0,-5.5,0);b.position.y=10.4;return b});
const keyFx=keys.map(k=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(k.w*.95,1),add(AMB,0,upT));b.geometry.translate(0,.5,0);b.position.set(k.x,.64,k.z-.1);S.add(b);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:AMB,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,toneMapped:false}));s.position.set(k.x,.72,k.z);s.scale.setScalar(1.1);S.add(s);return{b,s}});
const padFx=pads.map(p=>{const r=new THREE.Mesh(new THREE.PlaneGeometry(1,1),add(RED,0,ringT));r.rotation.x=-Math.PI/2;r.position.set(p.position.x,.78,p.position.z);S.add(r);const b=new THREE.Mesh(new THREE.PlaneGeometry(.42,1),add(RED,0,upT));b.geometry.translate(0,.5,0);b.position.set(p.position.x,.75,p.position.z);S.add(b);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:0xff8a50,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,toneMapped:false}));s.position.set(p.position.x,.8,p.position.z);s.scale.setScalar(1.3);S.add(s);return{r,b,s}});
const NP=260,pg=new THREE.BufferGeometry(),pp=new Float32Array(NP*3),seed=[];let rs=7;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;for(let i=0;i<NP;i++)seed.push([rnd()*14-7,rnd()*6,rnd()*9-5,1+Math.floor(rnd()*2),rnd()*6.28]);pg.setAttribute('position',new THREE.BufferAttribute(pp,3));
const dust=new THREE.Points(pg,new THREE.PointsMaterial({size:.1,map:dotT,color:0xffd9a0,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));S.add(dust);
/* pad aura: soft cyan rings growing around the keyboard */
const aur=[0,1,2].map(()=>{const a=new THREE.Mesh(new THREE.RingGeometry(.985,1,96),add(CY,0));a.rotation.x=-Math.PI/2;a.position.y=.03;S.add(a);return a});const hz=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:CY,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));hz.position.set(0,2,-9);hz.scale.set(26,14,1);S.add(hz);
const arc=new THREE.Mesh(new THREE.RingGeometry(.27,.325,64),add(AMB,1)),arc0=new THREE.Mesh(new THREE.RingGeometry(.27,.325,64,1,Math.PI*1.25-4.3,4.3),add(0x553a10,.9));for(const a of [arc0,arc]){a.rotation.x=-Math.PI/2;a.position.set(X(666),a===arc?.66:.655,Z(48));a.visible=n==5;S.add(a)}
/* time series: seconds since each pad hit / key release */
const since=(get,i)=>{for(let k=0;k<=i;k++)if(get(i-k)&&(i-k==0||!get(i-k-1)))return k;return 999};
const hasPad=[0,1,0,1,1,1,1][n],hasDrum=[0,1,0,0,1,1,1][n],hasBass=1;
const E=t=>t<0?0:t>1?1:t*t*t*(t*(6*t-15)+10),mix=(a,b,t)=>a+(b-a)*t;
/* cameras: [frame, position, target]; the last equals the first so the loop closes */
const wide=[[0,9.8,19.6],[0,0,-1]];
/* [frame, position, aim x/z, pixel row of the pads, wall scale] */
const C={1:[[0,...wide,905,1],[36,[-1.9,6.4,8.2],[-.6,0,-1],960,.74],[72,[-1.2,6.0,8.0],[-.5,0,-1],960,.74],[100,[-5.4,4.8,9.4],[-1.5,0,-1],900,.74],[138,[-4.7,4.6,9.6],[-1.4,0,-1],900,.74],[172,[3.8,8.6,18.4],[0,0,-1],905,1],[228,[-4.2,8.4,18.2],[0,0,-1],905,1],[288,...wide,905,1]],
2:[[0,[-5.8,5.2,10.4],[-1.1,0,-1],930,.8],[144,[-2.4,5.8,10.8],[-.8,0,-1],930,.8],[288,[-5.8,5.2,10.4],[-1.1,0,-1],930,.8]],
3:[[0,[3.4,6.6,13.4],[0,0,-1],930,.95],[144,[-3.4,7.2,13.8],[0,0,-1],930,.95],[288,[3.4,6.6,13.4],[0,0,-1],930,.95]],
4:[[0,[2.2,7.6,8.2],[0,0,-1],960,.72],[132,[-1.2,7.8,8.0],[0,0,-1],960,.72],[172,[-3.2,6.8,10.6],[-.5,0,-1],930,.8],[234,[-2.2,7.0,10.8],[-.4,0,-1],930,.8],[288,[2.2,7.6,8.2],[0,0,-1],960,.72]],
5:[[0,[5.2,5.6,9.4],[.7,0,-1],950,.78],[144,[5.8,4.9,8.4],[.8,0,-1],950,.78],[288,[5.2,5.6,9.4],[.7,0,-1],950,.78]],
6:[[0,[-3.6,9.0,19.4],[0,0,-1],880,1],[144,[3.6,9.8,19.6],[0,0,-1],880,1],[288,[-3.6,9.0,19.4],[0,0,-1],880,1]]}[n];
if(n==1)C.splice(0,C.length,[0,...wide,905,1],[22,[-1.9,6.4,8.2],[-.6,0,-1],960,.74],[36,[-1.4,6.1,8.0],[-.5,0,-1],960,.74],[50,[-5.0,4.8,9.4],[-1.5,0,-1],900,.74],[72,[-4.6,4.6,9.6],[-1.4,0,-1],900,.74],[92,[3.4,8.8,18.6],[0,0,-1],905,1],[144,[-3.6,8.6,18.4],[0,0,-1],905,1]);else for(const q of C)q[0]*=N/288;
C.splice(0,C.length,[0,[-6.5,12.9,26.4],[0,0,-1],900,1],[72,[6.5,12.1,26.6],[0,0,-1],900,1],[144,[-6.5,12.9,26.4],[0,0,-1],900,1]);
const LIM={1:425,2:468,3:415,4:468,5:468,6:632}[n];const _v=new THREE.Vector3();
function camera(f){const a=f/N*Math.PI*2,h=-.12+.36*Math.sin(a),r=12.9-.5*Math.cos(a);cam.position.set(Math.sin(h)*r,6.7+.4*Math.cos(a),Math.cos(h)*r);const k=.72;WL.scale.setScalar(k);WL.position.y=ws*k/2+.72;rf.scale.set(k,-k,1);rf.position.y=-(ws*k/2+.72);cam.lookAt(0,1.22,-.6);cam.updateMatrixWorld()}
/* text */
const T={2:['Primeiro,\no baixo','28 sons de fábrica\ndentro do teclado'],3:['Entra o pad','Uma tecla escolhe o tom\ne ele soa sem parar'],4:['Agora,\na bateria','16 peças nos pads\ne o baixo na outra mão'],5:['E o som\nna sua mão','Gire um knob\ne ouça o filtro abrir'],6:['Instale grátis','No M-Vave SMK-37 Pro,\ndireto pelo navegador']}[n];
const font=(z,w=800,s=112)=>{c.font=`${w} ${z}px Archivo`;c.fontStretch=s>105?'expanded':'normal'};
function txt(s,x,y,z,lh,col='#f7f3ea',w=800){font(z,w,w>700?112:100);c.fillStyle=col;s.split('\n').forEach((l,i)=>c.fillText(l,x,y+i*lh))}
const words=[['uma bateria','#ff6a45',0],['um baixo','#ffab2e',36],['uma banda','#ffffff',72]];
function overlay(f){
 let g=c.createLinearGradient(0,0,0,OY+560);g.addColorStop(0,'rgba(5,5,6,.96)');g.addColorStop(.68,'rgba(5,5,6,.76)');g.addColorStop(1,'rgba(5,5,6,0)');c.fillStyle=g;c.fillRect(0,0,W,OY+560);
 g=c.createLinearGradient(0,OY+1070,0,SH);g.addColorStop(0,'rgba(5,5,6,0)');g.addColorStop(.3,'rgba(5,5,6,.84)');g.addColorStop(1,'rgba(5,5,6,.98)');c.fillStyle=g;c.fillRect(0,OY+1070,W,SH);
 c.save();c.translate(0,OY);
 c.textAlign='left';c.textBaseline='alphabetic';
 if(n==1){txt('AURA Keys, o firmware grátis',64,96,36,0,'#ffc766',600);txt('Seu teclado vira',64,196,84,0,'#f7f3ea');
  let i=words.length-1;while(i>0&&f<words[i][2])i--;const t=E((f-words[i][2])/9),lead=f<9&&i==0?1:t;c.save();c.beginPath();c.rect(0,214,W,170);c.clip();const pr=words[(i+words.length-1)%words.length];
  if(lead<1)txt(pr[0],64,340-170*lead,126,0,pr[1]);const k=Math.exp(-(f-words[i][2])/5);txt(words[i][0],64,340+170*(1-lead),126,0,words[i][1]);c.restore();
 }else{const two=T[0].includes('\n');const z=n==6?112:two?120:126;const a=E((f+2)/10),b2=E((f-4)/10);c.save();c.beginPath();c.rect(0,20,W,two?290:200);c.clip();txt(T[0],64,(two?168:190)+(1-a)*300,z,124);c.restore();c.globalAlpha=b2;txt(T[1],64,(two?368:280)+(1-b2)*24,42,54,'#cfc8ba',500);c.globalAlpha=1}
 if(n==6){const t=E((f-20)/12),p=1+.014*Math.exp(-(f%18)/5);c.globalAlpha=t;c.textAlign='center';font(50,800,100);c.fillStyle='#f7f3ea';c.fillText('Toque no link',540,1150);c.save();c.translate(540,1246+(1-t)*40);c.scale(p,p);c.fillStyle='#ffab2e';c.beginPath();c.roundRect(-400,-60,800,120,28);c.fill();font(52,800,100);c.fillStyle='#120d05';c.fillText('ledixplugins.com.br',0,18);c.restore();c.globalAlpha=1;c.textAlign='left'}
 /* the band meter */
 if(n==6){c.restore();return}const items=[['Baixo','#ffab2e',hasBass],['Pad','#6fdcff',hasPad],['Bateria','#ff5a36',hasDrum]],cw=304,y=1246;
 items.forEach(([l,col,on],i)=>{const x=64+i*(cw+20);let lv=0;if(on){if(i==0){lv=Math.max(...D[f].k.map((v,k)=>v&&!(n==3&&f<60)?1:0));const s=Math.min(...keys.map((_,k)=>since(q=>D[q].k[k],f)));lv=(n==3&&f<72)||(n==1&&f<36)||(n==4&&f<72)?0:Math.max(lv*.75,Math.exp(-s/9))}else if(i==1)lv=.72+.12*Math.sin(f/N*Math.PI*8);else lv=Math.max(...[0,1,2,3,4,5,6,7].map(p=>Math.exp(-since(q=>D[q].p[p],f)/(p==0?8:5))*(p==2?.55:1)))}
  const act=lv>.03;c.globalAlpha=on?1:.34;font(32,700,100);c.fillStyle=act?'#f7f3ea':'#8d877c';c.fillText(l,x,y);c.fillStyle='rgba(255,255,255,.13)';c.beginPath();c.roundRect(x,y+20,cw,10,5);c.fill();if(act){c.fillStyle=col;c.shadowColor=col;c.shadowBlur=18;c.beginPath();c.roundRect(x,y+20,Math.max(10,cw*lv),10,5);c.fill();c.shadowBlur=0}c.globalAlpha=1});if(n==1){c.textAlign='center';font(34,600,100);c.fillStyle='#ffc766';c.fillText('Ligue o som',540,1340);c.textAlign='left'}c.restore()
}
const sm=document.createElement('canvas');sm.width=360;sm.height=220;const s2=sm.getContext('2d');
let lastS=-1;
function hero(f){let g=c.createLinearGradient(0,0,760,0);g.addColorStop(0,'rgba(5,5,6,.97)');g.addColorStop(.55,'rgba(5,5,6,.8)');g.addColorStop(1,'rgba(5,5,6,0)');c.fillStyle=g;c.fillRect(0,0,760,480);
c.textAlign='left';font(30,600,100);c.fillStyle='#ffc766';c.fillText('Free, by Ledix Plugins',56,112);font(76,800,112);c.fillStyle='#f7f3ea';c.fillText('AURA Keys',56,196);font(30,500,100);c.fillStyle='#cfc8ba';c.fillText('Your SMK-37 Pro',56,254);c.fillText('becomes a whole band',56,292);
c.fillStyle='#ffab2e';c.beginPath();c.roundRect(56,336,424,68,16);c.fill();font(28,800,100);c.fillStyle='#120d05';c.textAlign='center';c.fillText('Go to ledixplugins.com.br',268,380);c.textAlign='left'}
window.draw=f=>{const d=D[f];if(n==6){if(lastS<0){bg.fillStyle='#060708';bg.fillRect(0,0,960,960);bg.imageSmoothingQuality='high';bg.drawImage(splash,0,0,960,960);TS.needsUpdate=true;lastS=0}}else if(d.s!==lastS){setScreen(d.s);lastS=d.s}
 const kick=hasDrum?Math.exp(-since(i=>D[i].p[0],f)/4):0,sn=hasDrum?Math.exp(-since(i=>D[i].p[1],f)/5):0;
 keys.forEach((k,i)=>{const on=d.k[i]>0,s=since(q=>D[q].k[i],f);let len=0;while(s<N&&f-s+len<N&&D[f-s+len].k[i])len++;const rel=Math.max(0,s-len);const v=s>N?0:on?1:Math.exp(-rel/4);const dp=on?Math.min(1,(s+1)/2):Math.exp(-rel/1.4);const hold=n==3&&f<72;const col=hold?CY:AMB;
  k.g.rotation.x=0;k.g.position.y=-.085*dp*(s>N?0:1);k.m.emissive.setHex(col).multiplyScalar(.55*v);const fx=keyFx[i];fx.b.material.color.setHex(col);fx.b.material.opacity=.6*v;fx.b.scale.y=.3+2.6*(on?1-Math.exp(-(s+1)/3):1+rel*.05);fx.b.lookAt(cam.position.x,fx.b.position.y,cam.position.z);fx.s.material.color.setHex(col);fx.s.material.opacity=.75*v});
 pads.forEach((p,i)=>{const s=since(q=>D[q].p[i],f),drum=(n==1||n>=4);const v=drum?Math.exp(-s/5):0;const c0=d.pads[i],r=c0>>16&255,g=c0>>8&255,b=c0&255;const L=x=>Math.pow(x/255,.62);p.material.emissive.setRGB(L(r)*.5+v*.95,L(g)*.5*(1-v*.6)+v*.2,L(b)*.5*(1-v*.8)+v*.06);p.position.y=.685-.03*(s<3&&drum?1:0);const fx=padFx[i];fx.r.material.opacity=.95*v;fx.r.scale.setScalar(.55+.9*(1-Math.exp(-s/6)));fx.b.material.opacity=.75*v;fx.b.scale.y=.2+2.2*(1-Math.exp(-(s+1)/3));fx.b.lookAt(cam.position.x,fx.b.position.y,cam.position.z);fx.s.material.opacity=.5*v});
 kn.forEach((k,i)=>{k.rotation.y=-(i==0?.9:[0,.4,-.7,.2,-.3,.6,-.5,0][i]);if(i==7)k.rotation.y=-((n==5?(d.e[7]-D[0].e[7])/30*4.3-2.15:0))});
 if(n==5){const v=Math.max(.02,(d.e[7]-D[0].e[7])/30);arc.geometry.dispose();arc.geometry=new THREE.RingGeometry(.27,.325,64,1,Math.PI*1.25-4.3*v,4.3*v)}beams.forEach((b,i)=>{b.material.opacity=(i==0||i==3?.3+.6*sn:.24+.7*kick)*(hasDrum?1:.8);b.rotation.z=(i<2?1:-1)*(.16+.1*Math.sin(f/N*Math.PI*4+i))});
 wallL.intensity=5;k8l.intensity=9*Math.max(0,(d.e[7]-D[0].e[7])/30);hz.material.opacity=hasPad?(n==3?.3+.07*Math.sin(f/N*Math.PI*4):.1):0;aur.forEach((a,i)=>{const t=((f/N*4+i/3)%1);a.scale.setScalar(4.6+t*7);a.material.opacity=.16*hasPad*Math.sin(Math.PI*t)});
 for(let i=0;i<NP;i++){const s=seed[i],t=f/N;pp[i*3]=s[0]+.3*Math.sin(6.283*t+s[4]);pp[i*3+1]=(s[1]+6*t*s[3]/2*2)%6;pp[i*3+2]=s[2]}pg.attributes.position.needsUpdate=true;
 camera(f);R.render(S,cam);c.globalCompositeOperation='source-over';c.filter='none';c.drawImage(R.domElement,0,0);
 s2.filter='brightness(.62) contrast(2.8)';s2.drawImage(R.domElement,0,0,360,220);s2.filter='none';c.globalCompositeOperation='lighter';c.globalAlpha=.42;c.filter='blur(14px)';c.imageSmoothingQuality='high';c.drawImage(sm,0,0,W,H);c.filter='none';c.globalAlpha=1;c.globalCompositeOperation='source-over';if(false){c.fillStyle=`rgba(255,190,110,${.34*Math.exp(-f/2)})`;c.fillRect(0,0,W,SH)}if(n==6&&f>N-14){c.fillStyle=`rgba(5,5,6,${(f-N+14)/14*.0})`;c.fillRect(0,0,W,SH)}};
beams.forEach(b=>b.visible=false);hz.visible=false;fl.material.color.setHex(0x040404);fl.material.opacity=.9;window.jpg=q=>o.toDataURL('image/jpeg',.95);window.ready=1;
