/* AURA Pad num tablet: as medidas da cena original (ferramentas/pad-tablet). As áreas da tela sobem como peças de vidro.
   Peças: 0 tablet, 1 tons, 2 drum pads, 3 tom e atalhos, 4 visor e pânico */
import{studio}from'./base3d.js';
const SW=11.8,SH=8.2,BZ=.42,BW=SW+BZ*2,BH=SH+BZ*2,TK=.26,RD=.62;
export function build(T,first,AREA){
 const{R,all,warm,corners,own,std,rb,mesh,gold,frame}=studio(T,{parts:4,exposure:1.05,env:.6,key:1.3,fill:.6,rim:2.2,dim:.4,scale:15/BW});
 const path=(w,h,r)=>{const s=new T.Shape(),a=w/2,b=h/2,q=Math.PI/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-q,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,q);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,q,q*2);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,q*2,q*3);return s};
 /* x,y,w,h em pontos do app (1180 x 820): a mesma textura cobre a tela e as peças */
 const face=(x,y,w,h,r)=>{const g=new T.ShapeGeometry(path(w/100,h/100,r),12),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+w/2+p.getX(i)*100)/1180,1-(y+h/2-p.getY(i)*100)/820);return g};
 const al=std(0,0x9a9da3,.36,.95),body=mesh(new T.ExtrudeGeometry(path(BW-.08,BH-.08,RD),{depth:TK-.08,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:6,curveSegments:32}),al,0,0,-TK+.04);
 mesh(new T.ShapeGeometry(path(BW-.05,BH-.05,RD),24),std(0,0x070708,.18),0,0,.02).castShadow=false;mesh(new T.CircleGeometry(.05,32),std(0,0x10131a,.1),0,BH/2-BZ/2,.03);
 mesh(rb(.9,.05,.1,.02),al,BW/2-1.5,BH/2+.005,-TK/2+.02);for(const y of[BH/2-1.3,BH/2-2])mesh(rb(.05,.55,.1,.02),al,BW/2+.005,y,-TK/2+.02);
 const tx=i=>{const t=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();t.needsUpdate=true;return t},TX={D:tx(first)},M=[],lit=p=>{const m=own(p,new T.MeshBasicMaterial({map:TX.D,toneMapped:false}));M.push(m);return m};
 const base=lit(0),scr=mesh(face(0,0,1180,820,.2),base,0,0,.035);scr.castShadow=false;
 const G=[0,1,2,3,4].map(p=>{if(!p)return;const g=new T.Group(),f=lit(p),sd=std(p,0x2b2f36,.25,.3),bars=gold();all.add(g);let x0=9e9,y0=9e9,x1=0,y1=0;for(const[x,y,w,h]of AREA[p]){const X=(x+w/2)/100-SW/2,Y=SH/2-(y+h/2)/100;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+w);y1=Math.max(y1,y+h);mesh(rb(w/100-.01,h/100-.01,.16,.05),sd,X,Y,-.082,g);const q=mesh(face(x,y,w,h,.06),f,X,Y,.002,g);q.castShadow=false}
  x0-=5;y0-=5;x1+=5;y1+=5;for(const[x,y,w,h]of[[x0,y0,x1-x0,2.5],[x0,y1,x1-x0+2.5,2.5],[x0,y0,2.5,y1-y0],[x1,y0,2.5,y1-y0]])mesh(new T.BoxGeometry(w/100,h/100,.03),bars,(x+w/2)/100-SW/2,SH/2-(y+h/2)/100,0,g).castShadow=false;g.visible=false;return{g,bars}});
 const OUT=[0,[-.75,.75,1.7],[.75,.1,1.2],[-.55,.45,2.7],[0,1.1,1.6]];let now='D';
 return{el:R.domElement,warm,parts:{G},add(n,i){TX[n]=tx(i)},pts(e){pose({open:e,lit:()=>0});return corners([0,0,0])},draw(o){const{open:e,t}=o;
  /* a tela do app viva: troca de tom devagar, mais rápido quando os tons estão em foco, e a bateria toca */
  const a=o.lit(1)>.5,b=o.lit(2)>.5,want=b?(Math.floor(t*2.6)%2?'B':'E'):['D','E','G'][Math.floor(t/(a?.95:3.4))%3];if(want!==now&&TX[want]){now=want;M.forEach(m=>m.map=TX[now])}
  pose(o);base.userData.c.setScalar(1-.8*e);frame({...o,at:o.at||[0,0,0]})}};
 function pose(o){const e=o.open,n=15/BW;for(let p=1;p<5;p++){const L=o.lit(p),q=G[p],a=OUT[p];q.g.visible=e>.002;q.g.position.set(a[0]*e/n,a[1]*e/n,.05+(a[2]*e+L*1.3)/n);q.bars.opacity=Math.min(1,L*1.2)*.95}}}
