/* Estúdio comum do AURA Keys e do AURA Pad em 3D: luz, câmera e formas.
   A câmera usa as mesmas medidas do desenho em linha: k = pixels por unidade no plano central */
/* cantos de cada peça, para a página encaixar o instrumento no espaço livre */
export function corners(T,rig,all,at){const r=rig.rotation.clone(),q=all.position.clone(),b=new T.Box3(),o=[];rig.rotation.set(0,0,0);all.position.set(0,0,0);rig.updateMatrixWorld(true);
 all.traverse(m=>{if(!m.isMesh||!m.castShadow)return;m.geometry.boundingBox||m.geometry.computeBoundingBox();for(const[c,M]of m.userData.partes||[[m.geometry.boundingBox,null]]){b.copy(c);for(let i=0;i<8;i++){const v=new T.Vector3(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z);if(M)v.applyMatrix4(M);v.applyMatrix4(m.matrixWorld);o.push(v.x-at[0],v.y-at[1],v.z-at[2])}}});
 rig.rotation.copy(r);all.position.copy(q);return o}
/* junta num só desenho as peças paradas do mesmo grupo e material: imagem igual, bem menos trabalho para a placa de vídeo.
   soltas = peças que se movem sozinhas e ficam de fora */
export function junta(T,all,soltas=[]){const N=new Map(),fora=new Set(soltas);all.traverse(m=>{if(!m.isMesh||m.children.length||m.material.transparent||fora.has(m))return;const k=[m.parent.uuid,m.material.uuid,m.castShadow,m.receiveShadow].join();N.has(k)?N.get(k).push(m):N.set(k,[m])});
 for(const L of N.values()){if(L.length<2)continue;const A={position:[],normal:[],uv:[]},I=[],partes=[];let n=0;
  for(const m of L){m.updateMatrix();const g=m.geometry.clone();g.computeBoundingBox();partes.push([g.boundingBox.clone(),m.matrix.clone()]);g.applyMatrix4(m.matrix);const c=g.attributes.position.count;for(const a in A){const v=g.attributes[a].array;for(let i=0;i<v.length;i++)A[a].push(v[i])}if(g.index)for(let i=0;i<g.index.count;i++)I.push(g.index.getX(i)+n);else for(let i=0;i<c;i++)I.push(i+n);n+=c}
  const g=new T.BufferGeometry();for(const a in A)g.setAttribute(a,new T.Float32BufferAttribute(A[a],a==='uv'?2:3));g.setIndex(I);const o=L[0],q=new T.Mesh(g,o.material);q.castShadow=o.castShadow;q.receiveShadow=o.receiveShadow;q.userData.partes=partes;o.parent.add(q);for(const m of L){m.parent.remove(m)}}}
export function studio(T,{parts,exposure=1,env=.5,key=1.6,fill=.7,rim=1.2,scale=1,dim=.6,sun=0xfff1dd,front=0}){
 const R=new T.WebGLRenderer({antialias:true,alpha:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=exposure;
 const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.5,160),rig=new T.Group(),all=new T.Group();S.add(rig);rig.add(all);all.scale.setScalar(scale);
 {const e=new T.Scene(),b=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};e.background=new T.Color(0x0e0d0c);
  b(0xffffff,6,9,3,-4,9,4);b(0xfff0dc,3,3,8,-10,2,2);b(0xffc27a,3,3,9,10,3,-3);b(0xdfe6ee,1.6,10,2,0,3,11);b(0xffffff,front,14,3,0,-1.5,11);const p=new T.PMREMGenerator(R);S.environment=p.fromScene(e,.03).texture;S.environmentIntensity=env;p.dispose()}
 const lt=(c,i,x,y,z)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);S.add(l);return l};
 const kl=lt(sun,key,-9,15,12);kl.castShadow=true;kl.shadow.mapSize.set(2048,2048);Object.assign(kl.shadow.camera,{left:-13,right:13,top:12,bottom:-11,near:2,far:46});kl.shadow.bias=-.0006;kl.shadow.normalBias=.02;kl.shadow.radius=4;lt(0xfff3e4,fill,13,5,7);lt(0xffb866,rim,9,6,-12);
 /* cada peça tem os próprios materiais, para escurecer enquanto outra está acesa */
 const mats=Array.from({length:parts+1},()=>[]),own=(p,m)=>{m.userData={c:m.color.clone()};mats[p].push(m);return m};
 const std=(p,c,r=.5,m=0,x={})=>own(p,new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...x}));
 const rb=(w,h,d,r,s=2)=>{r=Math.min(r,w/2.02,h/2.02,d/2.02);s=s*2+1;const g=new T.BoxGeometry(1,1,1,s,s,s).toNonIndexed(),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3(),q=new T.Vector3(),b=[w/2-r,h/2-r,d/2-r],e=.5/s;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);q.copy(v);q.x-=Math.sign(q.x)*e;q.y-=Math.sign(q.y)*e;q.z-=Math.sign(q.z)*e;q.normalize();p.setXYZ(i,b[0]*Math.sign(v.x)+q.x*r,b[1]*Math.sign(v.y)+q.y*r,b[2]*Math.sign(v.z)+q.z*r);n.setXYZ(i,q.x,q.y,q.z)}return g};
 const mesh=(g,m,x,y,z,p=all)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q};
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c),go=()=>{const g=c.getContext('2d');g.clearRect(0,0,w,h);f(g,w,h);t.needsUpdate=true};t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;go();document.fonts?.load('800 20px Archivo').then(go).catch(()=>{});return t};
 const gold=()=>new T.MeshBasicMaterial({color:0xe5a918,transparent:true,opacity:0,toneMapped:false});
 let pw=0,ph=0;
 return{R,S,all,warm:()=>R.compileAsync(S,cam),corners:at=>corners(T,rig,all,at),own,std,rb,mesh,canvas,gold,
  frame(o){const{w,h}=o;if(pw!==w||ph!==h){pw=w;ph=h;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(w,h,false)}
   cam.aspect=w/h;cam.fov=2*Math.atan(h/(2*o.k*o.D))*180/Math.PI;cam.position.set(0,0,o.D);cam.near=Math.max(.3,o.D-24);cam.far=o.D+40;cam.setViewOffset(w,h,w/2-o.cx,h/2-o.cy,w,h);cam.updateProjectionMatrix();
   rig.rotation.set(o.pitch,o.yaw,o.roll||0);all.position.set(-o.at[0],-o.at[1],-o.at[2]);
   let any=0;for(let i=1;i<=parts;i++)any=Math.max(any,o.lit(i));mats.forEach((a,p)=>{const f=1-any*(p?1-o.lit(p):1)*dim;for(const m of a)m.color.copy(m.userData.c).multiplyScalar(f)});S.environmentIntensity=env*(1-.35*any);R.render(S,cam)}}}
