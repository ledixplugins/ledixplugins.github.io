import * as THREE from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const W=1440,H=880,N=360,SEG=90,AMB=0xffab2e;
const o=document.getElementById('o'),c=o.getContext('2d');
const J=await (await fetch('syn.json')).json();
const load=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=u});
const P=[],L=[];for(let k=0;k<4;k++){P.push(await load(`p${k}.png`));L.push(await Promise.all([...Array(10).keys()].map(i=>load(`l${k}_${i}.png`))))}
const E=t=>t<0?0:t>1?1:t*t*t*(t*(6*t-15)+10),mix=(a,b,t)=>a+(b-a)*t;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new THREE.Scene();S.background=new THREE.Color(0x0f0e0d);S.fog=new THREE.Fog(0x0f0e0d,34,80);
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.22;
const cam=new THREE.PerspectiveCamera(30,W/H,.1,120);
const key=new THREE.DirectionalLight(0xffe9cf,1.0);key.position.set(-8,15,10);key.castShadow=true;key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-11,right:11,top:10,bottom:-9,near:2,far:40});key.shadow.bias=-.0008;key.shadow.radius=3;S.add(key);
const rim=new THREE.DirectionalLight(0xffb050,1.1);rim.position.set(8,6,-12);S.add(rim);
const front=new THREE.PointLight(0xffd2a0,6,26,1.6);front.position.set(0,4.5,9);S.add(front);
const M=(col,r=.5,m=0)=>new THREE.MeshStandardMaterial({color:col,roughness:r,metalness:m});
/* wood */
let rs=11;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
const wood=(w,h)=>{const t=document.createElement('canvas');t.width=w;t.height=h;const g=t.getContext('2d');g.fillStyle='#5b3d22';g.fillRect(0,0,w,h);for(let i=0;i<h*1.6;i++){const y=rnd()*h,a=rnd();g.strokeStyle=a<.5?`rgba(38,20,8,${.05+rnd()*.2})`:`rgba(150,108,66,${.03+rnd()*.13})`;g.lineWidth=.6+rnd()*2;g.beginPath();g.moveTo(0,y);const d=6+rnd()*10;g.bezierCurveTo(w*.3,y+rnd()*d-d/2,w*.6,y+rnd()*d-d/2,w,y+rnd()*d-d/2);g.stroke()}const T=new THREE.CanvasTexture(t);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;T.wrapS=T.wrapT=THREE.RepeatWrapping;return T};
const wT=wood(1024,512);const wM=new THREE.MeshStandardMaterial({map:wT,color:0xc9c4bc,roughness:.5});
const box=(w,h,d,x,y,z,m,p=S,r=.03)=>{const me=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.1,h/2.1,d/2.1)),m);me.position.set(x,y,z);me.castShadow=me.receiveShadow=true;p.add(me);return me};
const all=new THREE.Group();S.add(all);
const TW=15.32,PH=7.11,TILT=54*Math.PI/180,HY=.92;            /* the panel hinges at z=0, y=HY and leans back */
const KD=4.0;
/* base */
const dark=M(0x0b0b0d,.5);
box(TW,.5,KD+.5,0,.3,KD/2+.1,dark,all);box(TW,.62,.34,0,.42,KD+.3,wM,all,.05);
{const s=new THREE.Shape(),t=[[0,.05],[KD+.62,.05],[KD+.62,.95],[KD+.2,1.18],[.55,1.32]];s.moveTo(-PH*Math.cos(TILT)-.75,.05);for(const q of t.slice(1))s.lineTo(...q);
 const px=-PH*Math.cos(TILT),py=HY+PH*Math.sin(TILT);s.quadraticCurveTo(.1,1.45,-.12,1.75);s.lineTo(px+.18,py+.42);s.quadraticCurveTo(px-.1,py+.62,px-.45,py+.35);s.lineTo(px-.75,py-.6);s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:.36,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:16});const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.12,uv.getY(i)*.12);
 for(const sx of [-1,1]){const me=new THREE.Mesh(g,wM);me.rotation.y=-Math.PI/2;me.position.set(sx*(TW/2+.21)+.18,0,0);me.castShadow=me.receiveShadow=true;all.add(me)}
 box(TW,.3,PH*Math.cos(TILT)+.5,0,.2,-PH*Math.cos(TILT)/2-.2,dark,all)}
/* panel group: x right, y up along the panel, z out of it */
const G=new THREE.Group();G.position.set(0,HY,0);G.rotation.x=-(Math.PI/2-TILT);all.add(G);
box(TW,PH,.3,0,PH/2,-.17,dark,G,.02);
const pc=document.createElement('canvas');pc.width=P[0].width;pc.height=P[0].height;const pg=pc.getContext('2d');const PT=new THREE.CanvasTexture(pc);PT.colorSpace=THREE.SRGBColorSpace;PT.anisotropy=16;
const pM=new THREE.MeshStandardMaterial({map:PT,color:0xd2d2d6,roughness:.75,emissive:0xffffff,emissiveMap:PT,emissiveIntensity:.3});
{const m=new THREE.Mesh(new THREE.PlaneGeometry(TW,PH),pM);m.position.set(0,PH/2,0);m.receiveShadow=true;G.add(m)}
const X=x=>x/100-TW/2,Y=y=>PH-y/100;
const uvp=(g,x,y,w,h)=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*w)/1532,1-(y+(1-u.getY(i))*h)/711)};
/* raised parts keep the panel's own drawing on top */
const raise=(x,y,w,h,z,mat=pM)=>{box(w/100,h/100,z,X(x+w/2),Y(y+h/2),z/2-.005,M(0x0a0a0c,.4),G,.02);const g=new THREE.PlaneGeometry(w/100-.02,h/100-.02);uvp(g,x+1,y+1,w-2,h-2);const m=new THREE.Mesh(g,mat);m.position.set(X(x+w/2),Y(y+h/2),z+.003);G.add(m)};
for(const [x,y,w,h] of J[0].b)raise(x,y,w,h,w<60&&h<45?.1:.08);
const lit=new THREE.MeshBasicMaterial({map:PT,toneMapped:false});raise(509,32,665,56,.035,lit);
/* wooden strip and plates */
box(TW,.34,.1,0,PH-6.93-.0,.04,wM,G,.03);for(const [x,y,w,h] of [[46,678,63,30],[1338,678,148,30]])raise(x,y,w,h,.13);
box(TW,.16,.12,0,PH-.09,.04,wM,G,.03);
/* knobs */
const blk=M(0x121214,.42),blkD=M(0x0d0d0f,.6),sil=new THREE.MeshStandardMaterial({color:0xc9c9cd,roughness:.3,metalness:.85}),silD=new THREE.MeshStandardMaterial({color:0x5d5d62,roughness:.45,metalness:.6});
const kn=J[0].d.map(d=>{const r=d.r[2]/100*.36,cx=X(d.r[0]+d.r[2]/2),cy=Y(d.r[1]+d.r[3]/2),g=new THREE.Group(),m=d.dim?blkD:blk;
 const a=new THREE.Mesh(new THREE.CylinderGeometry(r*.9,r*1.02,.24,48),m);a.rotation.x=Math.PI/2;a.position.z=.12;a.castShadow=true;g.add(a);
 for(let j=0;j<24;j++){const t=j*Math.PI/12,q=new THREE.Mesh(new THREE.BoxGeometry(.018,.018,.2),m);q.position.set(r*.98*Math.cos(t),r*.98*Math.sin(t),.12);g.add(q)}
 const s=new THREE.Mesh(new THREE.CylinderGeometry(r*.7,r*.76,.07,48),d.dim?silD:sil);s.rotation.x=Math.PI/2;s.position.z=.265;s.castShadow=true;g.add(s);
 const p=new THREE.Mesh(new THREE.BoxGeometry(r*.13,r*.66,.012),d.red?new THREE.MeshBasicMaterial({color:0xff5a2a}):M(0x0a0a0a,.6));p.position.set(0,r*.36,.306);g.add(p);const p2=new THREE.Mesh(new THREE.BoxGeometry(r*.13,.012,.16),new THREE.MeshBasicMaterial({color:d.dim?0x77736a:0xf2ede4}));p2.position.set(0,r*.99,.13);g.add(p2);
 g.position.set(cx,cy,0);G.add(g);return g});
/* keys C3 to C5 */
const x0=183/100-.34-TW/2,ww=13.69/15,KY=.62;const WK=[0,2,4,5,7,9,11],keys=[];let wi=0;
for(let k=0;k<25;k++){const isW=WK.includes(k%12),m=isW?M(0xb9b5ac,.6):M(0x121215,.42);m.emissive=new THREE.Color(0);let me,x,z,w;
 if(isW){x=x0+(wi+.5)*ww;w=ww-.03;z=KD-.35;me=box(w,.4,KD-.12,x,KY,KD/2+.03,m,all,.05);wi++}else{x=x0+wi*ww;w=.5;z=KD*.5;me=box(w,.46,KD*.6,x,KY+.24,KD*.3+.03,m,all,.07)}
 keys.push({me,m,x,z,w,y:me.position.y})}
/* wheels */
box(1.36,.5,KD-.12,-TW/2+.72,KY-.03,KD/2+.03,dark,all);const wh=[-TW/2+.42,-TW/2+1.0].map(x=>{const g=new THREE.Group();const y=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,.36,64),M(0x1a1a1d,.5));y.rotation.z=Math.PI/2;y.castShadow=true;g.add(y);for(let i=0;i<48;i++){const a=i*Math.PI/24,q=new THREE.Mesh(new THREE.BoxGeometry(.34,.02,.03),M(0x2c2c30,.5));q.position.set(0,.85*Math.sin(a),.85*Math.cos(a));q.rotation.x=-a;g.add(q)}const n=new THREE.Mesh(new THREE.BoxGeometry(.35,.03,.05),new THREE.MeshBasicMaterial({color:0xf5f2ec}));n.position.y=.86;g.add(n);g.position.set(x,.26,KD/2);all.add(g);return g});
/* floor, rings, dust, glow */
const flx=new THREE.Mesh(new THREE.PlaneGeometry(120,120),new THREE.MeshStandardMaterial({color:0x030303,roughness:1,envMapIntensity:.4,emissive:0x0b0d0e}));flx.rotation.x=-Math.PI/2;flx.receiveShadow=true;S.add(flx);flx.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_fragment>","#include <lights_physical_fragment>\nmaterial.specularColor=vec3(0.);material.specularF90=0.;")};
const add=(col,op,map)=>new THREE.MeshBasicMaterial({color:col,opacity:op,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,map,fog:false,toneMapped:false});
const tex=(w,h,f)=>{const t=document.createElement('canvas');t.width=w;t.height=h;f(t.getContext('2d'),w,h);return new THREE.CanvasTexture(t)};
const upT=tex(32,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.abs((x+.5)/w-.5)*2;d.data.set([255,255,255,255*(1-a*a)*Math.pow(y/h,1.8)],(y*w+x)*4)}g.putImageData(d,0,0)});
const dotT=tex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const fx=keys.map(k=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(k.w*.95,1),add(AMB,0,upT));b.geometry.translate(0,.5,0);b.position.set(k.x,k.y+.2,k.z-.3);S.add(b);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:AMB,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,toneMapped:false}));s.position.set(k.x,k.y+.3,k.z-.2);s.scale.setScalar(2.1);S.add(s);return{b,s}});
const aur=[0,1,2].map(()=>{const a=new THREE.Mesh(new THREE.RingGeometry(.99,1,128),add(0x9fd8e6,0));a.rotation.x=-Math.PI/2;a.position.y=.03;S.add(a);return a});
const ND=240,dg=new THREE.BufferGeometry(),dp=new Float32Array(ND*3),seed=[...Array(ND)].map(()=>[rnd()*26-13,rnd()*11,rnd()*18-9,1+Math.floor(rnd()*2),rnd()*6.28]);dg.setAttribute('position',new THREE.BufferAttribute(dp,3));S.add(new THREE.Points(dg,new THREE.PointsMaterial({size:.14,map:dotT,color:0xffd9a0,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false})));
/* music, in frames: [preset, start, length, key] */
const ev=[];const n=(k,s,l,q)=>ev.push([k*SEG+s,l,q]);
n(0,8,34,0);n(0,45,20,7);n(0,68,18,5);
[19,21,23,24,23,21,19].forEach((q,i)=>n(1,8+i*11.25|0,i==6?12:9,q));
[[8,15,9],[27,6,9],[36,9,21],[48,15,7],[66,6,9],[75,10,4]].forEach(a=>n(2,...a));
[5,9,12,16].forEach((q,i)=>n(3,8+i*5,76-i*5,q));
function presetAt(f){const k=Math.floor(f/SEG)%4;return{k,t:f-k*SEG}}
const ang=(i,f)=>{const {k,t}=presetAt(f),a=J[(k+3)%4].d[i].a,b=J[k].d[i].a,dl=J[0].d[i].r[0]/1532*5;return mix(a,b,E((t-dl)/16))};
let lp=null;
function panel(f){const {k,t}=presetAt(f),on=ev.some(e=>f>=e[0]&&f<e[0]+e[1]+4),li=on?Math.floor(f/3)%10:-1,sig=k*100+li;if(sig===lp)return;lp=sig;pg.drawImage(P[k],0,0);if(on){const im=L[k][li];/* strip starts at x=256,y=32 of the panel; draws at 2x */
 pg.drawImage(im,(509-256)*2,0,665*2,112,509*2,64,665*2,112);pg.drawImage(im,(334-256)*2,0,26*2,112,334*2,64,26*2,112)}PT.needsUpdate=true}
function camera(f){const a=f/N*Math.PI*2,h=-.08+.34*Math.sin(a),r=26.9-.9*Math.cos(a);cam.position.set(Math.sin(h)*r,11.6+.6*Math.cos(a),Math.cos(h)*r);cam.lookAt(0,2.2,-.6);cam.updateMatrixWorld()}
const sm=document.createElement('canvas');sm.width=360;sm.height=220;const s2=sm.getContext('2d');
window.draw=f=>{panel(f);kn.forEach((g,i)=>g.rotation.z=-ang(i,f)*Math.PI/180);
 let en=0;keys.forEach((k,i)=>{let v=0,dn=0,ag=0;for(const [s,l,q] of ev)if(q===i&&f>=s){const t=f-s;const on=t<l,vv=on?1:Math.exp(-(t-l)/4),d=on?Math.min(1,(t+1)/2):Math.exp(-(t-l)/1.4);if(vv>v){v=vv;ag=t}dn=Math.max(dn,d)}if(v<.01)v=0;en=Math.max(en,v);
  k.me.position.y=k.y-.13*dn;k.m.emissive.setHex(AMB).multiplyScalar((WK.includes(i%12)?.42:.5)*v);const x=fx[i];x.b.material.opacity=.42*v;x.b.scale.y=.4+3.2*(1-Math.exp(-(ag+1)/3));x.b.lookAt(cam.position.x,x.b.position.y,cam.position.z);x.s.material.opacity=.38*v});
 wh[1].rotation.x=-.55+.55*(f>=SEG&&f<2*SEG?Math.sin(Math.PI*E((f-SEG-40)/45)):0);wh[0].rotation.x=0;
 aur.forEach((a,i)=>{const t=((f/N*4+i/3)%1);a.scale.setScalar(8+t*11);a.material.opacity=.2*Math.sin(Math.PI*t)});
 for(let i=0;i<ND;i++){const s=seed[i],t=f/N;dp[i*3]=s[0]+.4*Math.sin(6.283*t+s[4]);dp[i*3+1]=(s[1]+11*t*s[3])%11;dp[i*3+2]=s[2]}dg.attributes.position.needsUpdate=true;
 camera(f);R.render(S,cam);c.globalCompositeOperation='source-over';c.drawImage(R.domElement,0,0);
 s2.filter='brightness(.6) contrast(2.8)';s2.drawImage(R.domElement,0,0,360,220);s2.filter='none';c.globalCompositeOperation='lighter';c.globalAlpha=.3;c.filter='blur(14px)';c.imageSmoothingQuality='high';c.drawImage(sm,0,0,W,H);c.filter='none';c.globalAlpha=1;c.globalCompositeOperation='source-over'};
window.jpg=()=>o.toDataURL('image/jpeg',.95);window.ready=1;
