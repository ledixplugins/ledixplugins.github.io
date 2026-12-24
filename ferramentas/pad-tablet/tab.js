import * as THREE from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const W=1440,H=880,N=400,SEG=100,AMB=0xffab2e;
const o=document.getElementById('o'),c=o.getContext('2d');
const J=await (await fetch('pad.json')).json();
const load=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=u});
const E=t=>t<0?0:t>1?1:t*t*t*(t*(6*t-15)+10),mix=(a,b,t)=>a+(b-a)*t;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new THREE.Scene();S.background=new THREE.Color(0x0f0e0d);S.fog=new THREE.Fog(0x0f0e0d,34,80);
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.22;
const cam=new THREE.PerspectiveCamera(30,W/H,2,120);
const key=new THREE.DirectionalLight(0xffe9cf,1.0);key.position.set(-8,15,10);key.castShadow=true;key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-11,right:11,top:10,bottom:-9,near:2,far:40});key.shadow.bias=-.0008;key.shadow.radius=3;S.add(key);
const rim=new THREE.DirectionalLight(0xffb050,1.1);rim.position.set(8,6,-12);S.add(rim);
const front=new THREE.PointLight(0xffd2a0,6,26,1.6);front.position.set(0,4.5,9);S.add(front);
const M=(col,r=.5,m=0)=>new THREE.MeshStandardMaterial({color:col,roughness:r,metalness:m});
const P=[],MT=[];for(let k=0;k<4;k++)P.push(await load(`p${k}.png`));for(let k=0;k<16;k++)MT.push(await load(`f${k}.png`));const HT=await load('hit.png');
let rs=11;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;

S.environmentIntensity=.55;front.intensity=0;key.intensity=.8;key.position.set(-7,12,9);rim.intensity=2.2;rim.position.set(7,7,-10);
const rim2=new THREE.DirectionalLight(0x9fdcff,1.1);rim2.position.set(-9,5,-7);S.add(rim2);
const SW=11.8,SH=8.2,BZ=.42,BW=SW+BZ*2,BH=SH+BZ*2,TK=.26,RD=.62;
const path=(w,h,r)=>{const s=new THREE.Shape(),a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-Math.PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,Math.PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,Math.PI/2,Math.PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,Math.PI,Math.PI*1.5);return s};
const flat=(w,h,r)=>{const g=new THREE.ShapeGeometry(path(w,h,r),24),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};
const pc=document.createElement('canvas');pc.width=P[0].width;pc.height=P[0].height;const pg=pc.getContext('2d');const PT=new THREE.CanvasTexture(pc);PT.colorSpace=THREE.SRGBColorSpace;PT.anisotropy=16;
const scrM=new THREE.MeshBasicMaterial({map:PT,toneMapped:false});
function tablet(mir){const g=new THREE.Group();const al=new THREE.MeshStandardMaterial({color:0x9a9da3,roughness:.36,metalness:.95});
 const body=new THREE.Mesh(new THREE.ExtrudeGeometry(path(BW-.08,BH-.08,RD),{depth:TK-.08,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:6,curveSegments:32}),al);body.position.z=-TK+.04;body.castShadow=!mir;g.add(body);
 const gl=new THREE.Mesh(flat(BW-.05,BH-.05,RD),new THREE.MeshBasicMaterial({color:0x070708,toneMapped:false}));gl.position.z=.02;g.add(gl);
 const sc=new THREE.Mesh(flat(SW,SH,.2),scrM);sc.position.z=.035;g.add(sc);
 const cm=new THREE.Mesh(new THREE.CircleGeometry(.05,32),new THREE.MeshStandardMaterial({color:0x10131a,roughness:.1}));cm.position.set(0,BH/2-BZ/2,.03);g.add(cm);
 for(const [x,w] of [[BW/2-1.5,.9]]){const b=new THREE.Mesh(new RoundedBoxGeometry(w,.05,.1,3,.02),al);b.position.set(x,BH/2+.005,-TK/2+.02);g.add(b)}
 for(const y of [BH/2-1.3,BH/2-2.0]){const b=new THREE.Mesh(new RoundedBoxGeometry(.05,.55,.1,3,.02),al);b.position.set(BW/2+.005,y,-TK/2+.02);g.add(b)}
 /* a slim stand behind */
 const st=new THREE.Mesh(new RoundedBoxGeometry(3.4,BH*.74,.09,3,.04),new THREE.MeshStandardMaterial({color:0x24262a,roughness:.5,metalness:.8}));st.geometry.translate(0,-BH*.37,0);st.position.set(0,BH*.16,-TK-.03);st.rotation.x=.62;st.castShadow=!mir;g.add(st);return g}
const TI=-.26,T=tablet(false);T.rotation.x=TI;T.position.y=BH/2*Math.cos(TI)+.06;const D=new THREE.Group();D.add(T);S.add(D);
/* its reflection under a dark, half-clear floor */
const T2=tablet(true);T2.rotation.x=TI;T2.position.y=T.position.y;const D2=new THREE.Group();D2.add(T2);D2.scale.y=-1;S.add(D2);
const add=(col,op,map)=>new THREE.MeshBasicMaterial({color:col,opacity:op,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,map,fog:false,toneMapped:false});
const tex=(w,h,f)=>{const t=document.createElement('canvas');t.width=w;t.height=h;f(t.getContext('2d'),w,h);return new THREE.CanvasTexture(t)};
const upT=tex(32,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.abs((x+.5)/w-.5)*2;d.data.set([255,255,255,255*(1-a*a)*Math.pow(y/h,1.8)],(y*w+x)*4)}g.putImageData(d,0,0)});
const dotT=tex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const ND=240,dg=new THREE.BufferGeometry(),dp=new Float32Array(ND*3),seed=[...Array(ND)].map(()=>[rnd()*26-13,rnd()*11,rnd()*18-9,1+Math.floor(rnd()*2),rnd()*6.28]);dg.setAttribute('position',new THREE.BufferAttribute(dp,3));S.add(new THREE.Points(dg,new THREE.PointsMaterial({size:.14,map:dotT,color:0xffd9a0,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false})));

const fl=new THREE.Mesh(new THREE.PlaneGeometry(140,140),new THREE.MeshBasicMaterial({color:0x0f0e0d,transparent:true,opacity:.87,toneMapped:false,fog:false}));fl.rotation.x=-Math.PI/2;S.add(fl);
const sh=new THREE.Mesh(new THREE.PlaneGeometry(140,140),new THREE.ShadowMaterial({opacity:.18}));sh.rotation.x=-Math.PI/2;sh.position.y=.004;sh.receiveShadow=true;S.add(sh);
const aur=[0,1,2].map(()=>{const a=new THREE.Mesh(new THREE.RingGeometry(.99,1,160),add(0x7fdcf2,0));a.rotation.x=-Math.PI/2;a.position.y=.03;S.add(a);return a});
const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:0xffb050,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));halo.scale.set(26,17,1);halo.position.set(0,5,-6);S.add(halo);
/* light of a hit, over the screen */
const COL={low:0xff5f45,snare:0xffc25e,tom:0x8fe07a,cym:0x6fd6ff};
const SX=x=>x/100-SW/2,SY=y=>SH/2-y/100;
const spr=(r,col,k)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,toneMapped:false}));s.position.set(SX(r[0]+r[2]/2),SY(r[1]+r[3]/2),.25);s.scale.set(r[2]/100*k,r[3]/100*k,1);T.add(s);return s};
const dS=J.drums.map(r=>spr(r,COL[r[4]]||0xffffff,2.1)),kS=J.keys.map(r=>spr(r,AMB,2.3));
const ev=[];for(let b=0;b<4;b++){const t=b*100;for(let e=0;e<8;e++){if(!(b==3&&e>5))ev.push([e==7?3:2,t+e*12.5])}for(const q of b%2?[0,37.5,50]:[0,50,62.5])ev.push([0,t+q]);for(const q of b==3?[25]:[25,75])ev.push([1,t+q])}
ev.push([7,0]);[[4,375],[4,381.25],[5,387.5],[6,393.75]].forEach(e=>ev.push(e));
const TN=[2,9,11,7];
/* the app's own hit light, fading as in the app (.32 s, ease-out) */
const hit=(i,f)=>{let v=0;for(const [p,t] of ev)if(p===i)for(const q of [f-t,f-t+N])if(q>=0&&q<11)v=Math.max(v,Math.pow(1-q/11,1.7));return v};
function panel(f){const k=Math.floor(f/SEG)%4,t=f-k*SEG,m=Math.floor(f/3)%16;pg.globalAlpha=1;pg.drawImage(P[k],0,0);pg.drawImage(MT[m],1500,44,230,84,1500,44,230,84);
 J.drums.forEach((r,i)=>{const v=hit(i,f);if(v>.004){pg.globalAlpha=v;const q=r.slice(0,4).map(x=>Math.round(x*2));pg.drawImage(HT,...q,...q)}});pg.globalAlpha=1;PT.needsUpdate=true}
function camera(f){const a=f/N*Math.PI*2,h=.05+.4*Math.sin(a),r=23.4-.8*Math.cos(a);cam.position.set(Math.sin(h)*r,7.6+.6*Math.cos(a),Math.cos(h)*r);cam.lookAt(0,3.85,-.6);cam.updateMatrixWorld()}
const sm=document.createElement('canvas');sm.width=360;sm.height=220;const s2=sm.getContext('2d');
window.draw=f=>{panel(f);dS.forEach((s,i)=>s.material.opacity=.2*hit(i,f));const k=Math.floor(f/SEG)%4,t=f-k*SEG;kS.forEach((s,i)=>s.material.opacity=i===TN[k]?.03+.14*Math.exp(-t/10):0);
 aur.forEach((a,i)=>{const u=((f/N*4+i/3)%1);a.scale.setScalar(6.5+u*12);a.material.opacity=.3*Math.sin(Math.PI*u)});
 for(let i=0;i<ND;i++){const s=seed[i],t=f/N;dp[i*3]=s[0]+.4*Math.sin(6.283*t+s[4]);dp[i*3+1]=(s[1]+11*t*s[3])%11;dp[i*3+2]=s[2]-3}dg.attributes.position.needsUpdate=true;
 camera(f);R.render(S,cam);c.globalCompositeOperation='source-over';c.drawImage(R.domElement,0,0);
 s2.filter='brightness(.6) contrast(2.8)';s2.drawImage(R.domElement,0,0,360,220);s2.filter='none';c.globalCompositeOperation='lighter';c.globalAlpha=.22;c.filter='blur(14px)';c.imageSmoothingQuality='high';c.drawImage(sm,0,0,W,H);c.filter='none';c.globalAlpha=1;c.globalCompositeOperation='source-over'};
window.jpg=()=>o.toDataURL('image/jpeg',.95);window.ready=1;
