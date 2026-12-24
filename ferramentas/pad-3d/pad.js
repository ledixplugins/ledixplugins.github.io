import * as THREE from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const W=1440,H=880,N=400,SEG=100,AMB=0xffab2e;
const o=document.getElementById('o'),c=o.getContext('2d');
const J=await (await fetch('pad.json')).json();
const load=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=u});
const E=t=>t<0?0:t>1?1:t*t*t*(t*(6*t-15)+10),mix=(a,b,t)=>a+(b-a)*t;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new THREE.Scene();S.background=new THREE.Color(0x0f0e0d);S.fog=new THREE.Fog(0x0f0e0d,34,80);
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.22;
const cam=new THREE.PerspectiveCamera(30,W/H,.1,120);
const key=new THREE.DirectionalLight(0xffe9cf,1.0);key.position.set(-8,15,10);key.castShadow=true;key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-11,right:11,top:10,bottom:-9,near:2,far:40});key.shadow.bias=-.0008;key.shadow.radius=3;S.add(key);
const rim=new THREE.DirectionalLight(0xffb050,1.1);rim.position.set(8,6,-12);S.add(rim);
const front=new THREE.PointLight(0xffd2a0,6,26,1.6);front.position.set(0,4.5,9);S.add(front);
const M=(col,r=.5,m=0)=>new THREE.MeshStandardMaterial({color:col,roughness:r,metalness:m});
const P=[],MT=[];for(let k=0;k<4;k++)P.push(await load(`p${k}.png`));for(let k=0;k<16;k++)MT.push(await load(`m${k}.png`));
let rs=11;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
const wood=(w,h)=>{const t=document.createElement('canvas');t.width=w;t.height=h;const g=t.getContext('2d');g.fillStyle='#5b3d22';g.fillRect(0,0,w,h);for(let i=0;i<h*1.6;i++){const y=rnd()*h,a=rnd();g.strokeStyle=a<.5?`rgba(38,20,8,${.05+rnd()*.2})`:`rgba(150,108,66,${.03+rnd()*.13})`;g.lineWidth=.6+rnd()*2;g.beginPath();g.moveTo(0,y);const d=6+rnd()*10;g.bezierCurveTo(w*.3,y+rnd()*d-d/2,w*.6,y+rnd()*d-d/2,w,y+rnd()*d-d/2);g.stroke()}const T=new THREE.CanvasTexture(t);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;T.wrapS=T.wrapT=THREE.RepeatWrapping;return T};
const wT=wood(1024,512);const wM=new THREE.MeshStandardMaterial({map:wT,color:0xe2eae0,roughness:.5});
const box=(w,h,d,x,y,z,m,p=S,r=.03)=>{const me=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.1,h/2.1,d/2.1)),m);me.position.set(x,y,z);me.castShadow=me.receiveShadow=true;p.add(me);return me};


const X0=15,Y0=15,PW=1422,PHp=847,TW=PW/100,PH=PHp/100,TILT=36*Math.PI/180,HY=.95;  /* the panel inside the drawn wooden border */
const dark=M(0x0c0c0e,.5),cy=Math.cos(TILT),sy=Math.sin(TILT);
/* wedge body and wooden frame */
{const s=new THREE.Shape(),bz=-PH*cy,by=HY+PH*sy;s.moveTo(.42,.05);s.lineTo(.42,HY-.05);s.quadraticCurveTo(.4,HY+.26,.05,HY+.36);s.lineTo(bz-.1,by+.36);s.quadraticCurveTo(bz-.42,by+.34,bz-.45,by);s.lineTo(bz-.3,.05);s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:.34,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:16});const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.12,uv.getY(i)*.12);
 const all=S;for(const sx of [-1,1]){const me=new THREE.Mesh(g,wM);me.rotation.y=-Math.PI/2;me.position.set(sx*(TW/2+.21)+.18,0,0);me.castShadow=me.receiveShadow=true;all.add(me)}
 box(TW,HY,.4,0,HY/2+.02,.2,wM,S,.06);const bk=new THREE.Shape();bk.moveTo(0,.05);bk.lineTo(0,HY-.1);bk.lineTo(bz,by-.1);bk.lineTo(bz,.05);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(bk,{depth:TW,bevelEnabled:false}),dark);m.rotation.y=-Math.PI/2;m.position.x=TW/2;m.castShadow=true;S.add(m)}
const G=new THREE.Group();G.position.set(0,HY,0);G.rotation.x=-(Math.PI/2-TILT);S.add(G);
box(TW,.3,.3,0,PH+.13,.03,wM,G,.05);box(TW,.24,.26,0,-.1,.02,wM,G,.05);
const pc=document.createElement('canvas');pc.width=P[0].width;pc.height=P[0].height;const pg=pc.getContext('2d');const PT=new THREE.CanvasTexture(pc);PT.colorSpace=THREE.SRGBColorSpace;PT.anisotropy=16;
const pM=new THREE.MeshStandardMaterial({map:PT,color:0xd2d2d6,roughness:.7,emissive:0xffffff,emissiveMap:PT,emissiveIntensity:.34});const lit=new THREE.MeshBasicMaterial({map:PT,toneMapped:false});
const uvp=(g,x,y,w,h)=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*w)/1452,1-(y+(1-u.getY(i))*h)/886)};
{const g=new THREE.PlaneGeometry(TW,PH);uvp(g,X0,Y0,PW,PHp);const m=new THREE.Mesh(g,pM);m.position.set(0,PH/2,0);m.receiveShadow=true;G.add(m)}
const X=x=>(x-X0)/100-TW/2,Y=y=>PH-(y-Y0)/100;
const rr=(w,h,r)=>{const s=new THREE.Shape(),a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);const g=new THREE.ShapeGeometry(s,8),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};
/* a raised part: group with a dark body and the panel's own drawing on top */
const raise=([x,y,w,h],z,mat=pM,r=.08,body=M(0x141518,.55))=>{const g=new THREE.Group();box(w/100,h/100,z,0,0,z/2-.01,body,g,Math.min(r,z*.48));const q=rr(w/100-.03,h/100-.03,r);uvp(q,x+1.5,y+1.5,w-3,h-3);const m=new THREE.Mesh(q,mat);m.position.z=z+.004;g.add(m);g.position.set(X(x+w/2),Y(y+h/2),0);G.add(g);return g};
const kB=J.keys.map(r=>raise(r,.2,pM.clone(),.08,M(0x1c1e22,.5)));kB.forEach(g=>{g.mat=g.children[1].material;g.mat.map=g.mat.emissiveMap=PT});
const COL={low:0xff5f45,snare:0xffc25e,tom:0x8fe07a,cym:0x6fd6ff};
const dB=J.drums.map(r=>{const g=raise(r,.24,pM,.09,M(0x191b1f,.5));g.col=new THREE.Color(COL[r[4]]||0xffffff);return g});
J.btn.forEach(r=>raise(r,.09,pM,.07));J.lcd.forEach(r=>raise(r,.05,lit,.08));J.sel.forEach(r=>raise(r,.05,lit,.07));
{const [x,y,w,h]=J.play,b=new THREE.Mesh(new THREE.CylinderGeometry(w/200,w/195,.16,64),M(0x1a1408,.5));b.rotation.x=Math.PI/2;b.position.set(X(x+w/2),Y(y+h/2),.08);b.castShadow=true;G.add(b);const q=new THREE.CircleGeometry(w/200-.005,64);uvp(q,x,y,w,h);const m=new THREE.Mesh(q,lit);m.position.set(X(x+w/2),Y(y+h/2),.165);G.add(m)}
{const [a,b]=J.val.split('/').map(Number),[x,y,w,h]=J.slide,t=a/b;const k=new THREE.Mesh(new THREE.CylinderGeometry(.11,.125,.14,40),new THREE.MeshStandardMaterial({color:0xc9c9cd,roughness:.35,metalness:.7}));k.rotation.x=Math.PI/2;k.position.set(X(x+9+(w-18)*t),Y(y+h/2),.07);k.castShadow=true;G.add(k)}
/* floor, rings, dust, glow */
const flx=new THREE.Mesh(new THREE.PlaneGeometry(120,120),new THREE.MeshStandardMaterial({color:0x030303,roughness:1,envMapIntensity:.4,emissive:0x0b0d0e}));flx.rotation.x=-Math.PI/2;flx.receiveShadow=true;S.add(flx);flx.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_fragment>","#include <lights_physical_fragment>\nmaterial.specularColor=vec3(0.);material.specularF90=0.;")};
const add=(col,op,map)=>new THREE.MeshBasicMaterial({color:col,opacity:op,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,map,fog:false,toneMapped:false});
const tex=(w,h,f)=>{const t=document.createElement('canvas');t.width=w;t.height=h;f(t.getContext('2d'),w,h);return new THREE.CanvasTexture(t)};
const upT=tex(32,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.abs((x+.5)/w-.5)*2;d.data.set([255,255,255,255*(1-a*a)*Math.pow(y/h,1.8)],(y*w+x)*4)}g.putImageData(d,0,0)});
const dotT=tex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const aur=[0,1,2].map(()=>{const a=new THREE.Mesh(new THREE.RingGeometry(.99,1,128),add(0x9fd8e6,0));a.rotation.x=-Math.PI/2;a.position.y=.03;S.add(a);return a});
const ND=240,dg=new THREE.BufferGeometry(),dp=new Float32Array(ND*3),seed=[...Array(ND)].map(()=>[rnd()*26-13,rnd()*11,rnd()*18-9,1+Math.floor(rnd()*2),rnd()*6.28]);dg.setAttribute('position',new THREE.BufferAttribute(dp,3));S.add(new THREE.Points(dg,new THREE.PointsMaterial({size:.14,map:dotT,color:0xffd9a0,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false})));

{const g=new THREE.PlaneGeometry(.8,.33);uvp(g,27,864.5,46.5,19);const b=box(.88,.4,.08,-TW/2+.95,.55,.42,M(0x0c0c0e,.4),S,.03);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:PT,emissive:0xffffff,emissiveMap:PT,emissiveIntensity:.5}));m.position.set(b.position.x,.55,.465);S.add(m)}
const fr=new THREE.PointLight(0xffd9b0,14,14,1.6);fr.position.set(-2,2.6,6);S.add(fr);
G.updateWorldMatrix(true,true);S.updateMatrixWorld(true);const NR=new THREE.Vector3(0,cy,sy);
const ringT=tex(256,256,g=>{g.strokeStyle='#fff';g.lineWidth=6;g.shadowColor='#fff';g.shadowBlur=14;g.beginPath();g.roundRect(26,26,204,204,18);g.stroke()});
const glow=(g,w,h,col)=>{const o={};const f=new THREE.Mesh(rr(w-.03,h-.03,.08),add(col,0));f.position.z=.255;g.add(f);o.f=f;const r=new THREE.Mesh(new THREE.PlaneGeometry(w*1.25,h*1.25),add(col,0,ringT));r.position.z=.29;g.add(r);o.r=r;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,toneMapped:false}));s.position.z=.4;s.scale.set(w*2.1,h*1.7,1);g.add(s);o.s=s;return o};
const dF=dB.map((g,i)=>glow(g,J.drums[i][2]/100,J.drums[i][3]/100,g.col)),kF=kB.map((g,i)=>glow(g,J.keys[i][2]/100,J.keys[i][3]/100,AMB));
/* 72 BPM: a beat is 25 frames, a bar 100. Drums in eighths of a beat pair: [pad, frame] */
const ev=[];for(let b=0;b<4;b++){const t=b*100;for(let e=0;e<8;e++){if(!(b==3&&e>5))ev.push([e==7?3:2,t+e*12.5])}for(const q of b%2?[0,37.5,50]:[0,50,62.5])ev.push([0,t+q]);for(const q of b==3?[25]:[25,75])ev.push([1,t+q])}
ev.push([7,0]);[[4,375],[4,381.25],[5,387.5],[6,393.75]].forEach(e=>ev.push(e));
const TN=[2,9,11,7];                                       /* D A B G */
const lvl=[...MT.keys()];let lp=null;
function panel(f){const k=Math.floor(f/SEG)%4,m=Math.floor(f/3)%16,sig=k*100+m;if(sig===lp)return;lp=sig;pg.drawImage(P[k],0,0);pg.drawImage(MT[m],2000,48);PT.needsUpdate=true}
function camera(f){const a=f/N*Math.PI*2,h=.06+.33*Math.sin(a),r=21.9-.7*Math.cos(a);cam.position.set(Math.sin(h)*r,13.1+.6*Math.cos(a),Math.cos(h)*r-2);cam.lookAt(0,2.0,-3.05);cam.updateMatrixWorld()}
const sm=document.createElement('canvas');sm.width=360;sm.height=220;const s2=sm.getContext('2d');
window.draw=f=>{panel(f);
 dB.forEach((g,i)=>{let v=0,d=0;for(const [p,t] of ev)if(p===i)for(const q of [f-t,f-t+N])if(q>=0&&q<60){v=Math.max(v,Math.exp(-q/6));d=Math.max(d,q<3?1:Math.exp(-(q-3)/2.5))}g.position.z=-.09*d;const o=dF[i];o.f.material.opacity=.5*v;o.r.material.opacity=.8*v;o.r.scale.setScalar(.92+.2*(1-v));o.s.material.opacity=.42*v});
 const k=Math.floor(f/SEG)%4,t=f-k*SEG;kB.forEach((g,i)=>{const on=i===TN[k],off=i===TN[(k+3)%4];const v=on?1:off?Math.exp(-t/7):0;g.position.z=on?-.08*Math.min(1,(t+1)/3):off?-.08*Math.exp(-t/2):0;const o=kF[i],pulse=.5+.5*Math.cos(t/100*Math.PI*2);o.f.material.opacity=on?.16*Math.exp(-t/8):0;o.r.material.opacity=(on?.25+.12*pulse:.2*v);o.r.scale.setScalar(on?1+.25*Math.exp(-t/9):1);o.s.material.opacity=on?.07+.03*pulse+.14*Math.exp(-t/10):.2*v});
 aur.forEach((a,i)=>{const u=((f/N*4+i/3)%1);a.position.z=-3.2;a.scale.setScalar(8+u*10);a.material.opacity=.3*Math.sin(Math.PI*u);a.material.color.setHex(0x7fdcf2)});
 for(let i=0;i<ND;i++){const s=seed[i],t=f/N;dp[i*3]=s[0]+.4*Math.sin(6.283*t+s[4]);dp[i*3+1]=(s[1]+11*t*s[3])%11;dp[i*3+2]=s[2]-3}dg.attributes.position.needsUpdate=true;
 camera(f);R.render(S,cam);c.globalCompositeOperation='source-over';c.drawImage(R.domElement,0,0);
 s2.filter='brightness(.6) contrast(2.8)';s2.drawImage(R.domElement,0,0,360,220);s2.filter='none';c.globalCompositeOperation='lighter';c.globalAlpha=.3;c.filter='blur(14px)';c.imageSmoothingQuality='high';c.drawImage(sm,0,0,W,H);c.filter='none';c.globalAlpha=1;c.globalCompositeOperation='source-over'};
window.jpg=()=>o.toDataURL('image/jpeg',.95);window.ready=1;
