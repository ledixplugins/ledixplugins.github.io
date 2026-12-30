/* Ledix Plugins: o motor da home e das páginas dos três instrumentos.
   Uma rolada = um passo. Cada <section class="pin" data-n> tem n+1 paradas; as cenas estão em FN.
   O 3D (lib/) carrega depois do texto; até lá, uma foto do instrumento na mesma pose segura a cena. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sm=t=>(t=cl(t),t*t*(3-2*t));
const BG='#0E0D0C',PN='#1A1816',INK='#CFC8BE',DIM='#5d5750',GOLD='#E5A918',PI=Math.PI;

/* ================= Fotos dos instrumentos =================
   Tiradas do próprio 3D, na pose de cada tela: aparecem na hora, e o 3D assume no mesmo lugar quando fica pronto.
   Limites da imagem nas medidas do modelo, a partir do centro da pose: [esquerda, direita, cima, baixo, folga] */
const FOTO={"capa-home":[-8.3305,9.3421,-2.7472,4.123,0.1767],"capa-keys":[-9.3113,8.251,-2.7457,4.334,0.1756],"capa-synth":[-10.3002,9.3553,-6.9169,6.2769,0.1966],"capa-pad":[-8.1381,7.7057,-5.2251,5.9607,0.169],"card-keys":[-9.2632,9.4397,-3.8755,5.323,0.272],"card-synth":[-10.3062,10.1057,-7.7679,6.7802,0.2969],"card-pad":[-7.068,8.1239,-6.701,6.44,0.2431]},IM={};
const foto=n=>{let i=IM[n];if(!i){i=IM[n]=new Image();i.onload=()=>{i.ok=true;dirty=true};i.src=IMG+n+'.webp'}return i};
const pinta=(g,n,cx,cy,k)=>{const i=foto(n),b=FOTO[n];if(i.ok)g.drawImage(i,cx+b[0]*k,cy+b[2]*k,(b[1]-b[0])*k,(b[3]-b[2])*k)};
const cabe=(n,x,y,w,h)=>{const[a,b,c,d,e]=FOTO[n],k=Math.min(w/(b-a-2*e),h/(d-c-2*e));return{k,cx:x+w/2-k*(a+b)/2,cy:y+h/2-k*(c+d)/2}};
const CEN={syn:[0,2.2,0],key:[0,.8,0],pad:[0,3.4,-2]};
function fit(c){const r=c.getBoundingClientRect?[c.clientWidth,c.clientHeight]:[0,0],d=Math.min(2,devicePixelRatio||1),w=Math.round(r[0]*d),h=Math.round(r[1]*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,r[0],r[1]);return[g,r[0],r[1]]}
const small=()=>innerWidth<=760&&innerHeight>=innerWidth,mono=(g,s)=>{g.font=s+'px "JetBrains Mono",monospace'};

/* ================= Dados da página ================= */
const IMG=new URL('img/',import.meta.url).href,IDS=['keys','synth','pad'];
const P={keys:{m:'key',N:6},synth:{m:'syn',N:5},pad:{m:'pad',N:4}};
const view=document.body.dataset.p,lang=document.documentElement.lang==='en'?'en':'pt';
/* os textos ficam no HTML; aqui só os que o desenho escreve na tela */
const EN={"Abertura":"Opening","Adoração":"Worship","Afinação, glide, mistura de modulação e velocidade do LFO":"Tuning, glide, modulation mix and LFO speed","Carregando o som…":"Loading the sound…","Contorno de volume, com o desenho do envelope":"Volume envelope, with the envelope drawing","Contorno do filtro, com o desenho do envelope":"Filter envelope, with the envelope drawing","Cordas":"Strings","Coro":"Choir","Cutoff, ênfase, contorno e acompanhamento do teclado, com a curva do filtro":"Cutoff, emphasis, contour and keyboard tracking, with the filter curve","Faixa e forma de onda dos três osciladores e a afinação fina dos osciladores 2 e 3":"Range and waveform of the three oscillators and the fine tuning of oscillators 2 and 3","Final":"Closing","Gerados pelo próprio motor do firmware, sem nada por cima.":"Made by the firmware’s own sound engine, with nothing added.","Ministração":"Ministry","Não consegui carregar este som. Tente de novo.":"Could not load this sound. Try again.","Parar":"Stop","Reverb, delay, chorus e drive":"Reverb, delay, chorus and drive","Sinos":"Bells","Tocar":"Play","Volume dos três osciladores e do ruído":"Volume of the three oscillators and the noise","ataque":"attack","quadrada":"square","serra":"saw","triângulo":"triangle","Órgão":"Organ"};
const tr=t=>lang==='en'&&EN[t]||t;
/* os 28 sons: número, tipo, nome, descrição, contorno e etiquetas vêm dos botões da página */
const SONS=$$('.list button').map(b=>[b.dataset.n,b.dataset.k,b.textContent,b.dataset.d,b.dataset.e,b.dataset.c]);
const NOMES=["WORSHIP SUB","DEEP SUB","CYNDEL SUB","SILK SUB","WARM BASS","SHEEP SUB","AMBER SUB","WARM LEAD","POP BASS","MOOGSYNTH","MOOGMINI","FUNK BASS","VALVE BASS","GRIT BASS","CASH BASS","SOUL BASS","RNB BASS","AMBER BASS","SUSAN BASS","DISCO BASS","GROOVE BASS","WALK BASS","ATMO PAD","HYPER BASS","DIZZY BASS","TALK BASS","DISCO ARP","808 BOOM"];
/* altura da onda de cada áudio, em hexadecimal */
const PEAK=["a3eee0dad9d7e2e9f4f4ecf0f7f4f0ece5e3e2e2e7e7f4fff7fdfbfdd3d2cdd2d5d7dedee5e7f4f4f4f0f0eef0eeeee30f0f0f0f0f0f0f0f", "ace5e3e9e9f0f2f0f4f4f9fbfffdf2e7dee2bfdeebe9ebe7e9eeece9ebecdee0dee5fbfdfde7f9f0eceef2ecdaf9eeab1c100f0f0f0f0f0f", "cdc4988d8e8e8c8a8a909393979694948e8c62ecb9a39b9a989a9a98d2b18a83868a898a89b7f6a0938d8e8ebeffab59110f0f0f0f0f0f0f", "afcde2d0c4c9cee5d2b98e9aaf9ba49794cbacdcd0e3f7c9d3d7d9e3c6c8b9bccdbfc9daf7f4d5c1cbdad2c3d2e3ffe9480f0f0f0f0f0f0f", "a9bcbcc1b17df7dee3e5e7d9e5ebdae0d7e0dcbc68f0dedadaded3d3d9e5cedae5e7b75bdceefff0ebe0c8ebe0dcdcd2c4c48820100f0f0f", "a4ac7b4e3920dcb9e7b45ac8c49068c1b97b4f3f1ecbace28d83cbff9e64d0c3795a321d221414121110100f0f0f0f0f0f0f0f0f0f0f0f0f", "b15152b9280fe055ff745c9d78bc50a3403fb4220fd24cb44f437e6b9d5ba95b5bd02d0fe378f0b7eec15ab95b5c5858584c0f0f0f0f0f0f", "8989f4e0a9e9afbfbae7aea1da919798d0b49ed0e29bc8cddad0ffa378a7e9d3da96cdc6b99ee2abd7aba3bac8a082a3972e14100f0f0f0f", "b2c4c8cd8d10f2d9fbf9f9a4e5e3d9d9d2dedc9010e5d3d9dede93d9c6cdc9e2e3da8d10f0f7f6e3e7ebc9d2bed9e7f7f7ff360f0f0f0f0f", "a7ab62a6e574e0bfabdade8e17d9b7b16a9effba14ceeba0bad3d29eb7b9b450a6c16fd7a9acecb7bc89be88af746c7b888d34100f0f0f0f", "bec466d0d298d9a9ace0e59714dcb1cba3b1da9e17ffd0a6bebebeafcbcdcd78ebf094f6b6aedc9ebc9dcea7c6bfc3b9b9b959100f0f0f0f", "bee337c9c96af7acb9e5e0830fe2b2ecac9be0860ff9fba6e9d7b997c3aed724c6c978f9a9acf294d7a6e2a1fff0e5e0e5c80f0f0f0f0f0f", "96a38db68d21e7d0ffd5b4a3e3d0baafa690a18224a798b4938394ac9dafa1b290ab8c26c6bcebbff9d7d5c8debcaeafaea95a160f0f0f0f", "8ecdc1c3f2ebbcd3dcd2c9c4ffd2bcaedee7d2c3bceee2d7cdc4e7c4aed0cdb9ced7b6c8dab6bce0f6c9babee0e0d0c1aed3a932100f0f0f", "a0b49db9b6afc9cb9de7e0c18adcaf88ffcea7c9d0dea9e0dec9f0dac4afaca482b2a957b19e9d6a91a168aba18c9d4651483b120f0f0f0f", "b99a13c3d596ee5db4f2ff5c0fe5c1dc8eb6e55d0ff6f078f9c4908d62be700fc1d598f97fb9d975b161c9aca9b1bed2ceb10f0f0f0f0f0f", "9ab7b4b7660faf7fffcebe76cdbab6c6aeacb46b10d098b7897a747b897e888c9db67110bcb9e2d5c4c8b2b6a9aca6a7a0971f0f0f0f0f0f", "ab9bbfbf490fe7a9ff8598a6bab9b6c9987ad36c0fd076d5bc97918cb2b7b48985da6f0fd3acd597f7bea6deb685acc39b700f0f0f0f0f0f", "e2d0d3c8e0ceebb9cbc3dee0d0b2dcffdcc18cc9d5d7d5c4afc4cbaccbd5dadcc3cbf0e7f2f2d5c9ae9bbee0e7d7d3730f0f0f0f0f0f0f0f", "9ec8eba9c6e2bad5cdf0c9da76c3c96bcea0a7b2a9ab6ebfba65c3c3ffcbe5f9d7f2c35bf6acb7e5a3b9d9d3b4eca16a68684d0f0f0f0f0f", "bea181b9ba9edac4d0d9d5a04bdababcabb4c6ab2be0dec6ffe9e0ced0dac897d9f7a9e9b7d0c8b4d0badcceb7abb1aba39e7823100f0f0f", "c8f9ffe5e3b6bc9b978d90a6aedcfdd2d3baa9a1978e8c9baba3cef7a48cb7e9a98ee9c994a9f0da9794bae3d5a69094b6e97b100f0f0f0f", "0f141e3758563a3c5c8a8eabc3c6a798a9a7c4c1cdfffbebc8ae9e5c342c2a211b181c2a4a5e6b74666a909ab4ab582a17121010100f0f0f", "b6bcecb7c1decbc6baffc1c39bc1b1a3e7bab1f0bfacbcd3bac9e0b9b4e5c6babfd2bfb4eeaeabd5b4bac1dcbfd3d0d7e0e0960f0f0f0f0f", "bededad0b7b7a1acc4cb9ecee9dedcbfbed3eccdc9b1cdbcb7cebfbcaed2a3789bbaabebf6beb1b2acced798b7d7ebc9c3d2ffc35e130f0f", "b4c3bcb4a9acbab9c4c9c8cbbfb7b18c88bec6ced3d5d7c991b1aea7a09ba09e7dafaeb4c1babcc1a3f9daffd5cbc4c1b9a7a42b100f0f0f", "b4beacffc6c9b7a1dab4d9c9a490bedccbc3dcc3c3d5ceb49ec4d0e3b9d0ecd5b6a1cedcdecdd0bfa6b1bec1d9e5aea6d0d564140f0f0f0f", "b9e5ebe5d7d5d3d2c9c9dcda94d2ced3c9d7dccecbdcd0c6e3cdeef6f6ecf7f6ffd3cec9d9b1bcd9d9ceced2d5cbcdd7d9d97d2815100f0f"];

const GER='Gerados pelo próprio motor do firmware, sem nada por cima.';

/* ================= Tela viva do Keys =================
   As sete páginas do teclado redesenhadas em código, na grade original de 240 x 240. Girar um knob muda o valor e o desenho */
const OCT=['LO',"32'","16'","8'","4'","2'"],n127=['0','64','127',v=>Math.round(v*127)+''],cen=['0','5','10',v=>{const d=v*10-5;return Math.abs(d)<.005?'0':(d>0?'+':'')+d.toFixed(2)}],oct=['LO','',"2'",v=>OCT[Math.round(v*5)]],
 PG=[['CTRL','Controllers',['TUNE','GLIDE','MOD MIX','LFO RATE'],[.5,40/127,0,60/127],1,.72,29,34],['OSC','Oscillators',['OSC 1','OSC 2','OSC 3','DETUNE 2'],[.2,.4,.6,.5],0,.6,61,30],['MIX','Mixer',['OSC 1','OSC 2','OSC 3','NOISE'],[1,84/127,47/127,0],2,.9,89,26],['FILT','Filter',['CUTOFF','EMPHASIS','CONTOUR','KBD CTRL'],[15/127,33/127,12/127,0],0,.72,115.5,27],['F.ENV','Filter Contour',['ATTACK','DECAY','SUSTAIN','RELEASE'],[0,72/127,1,84/127],2,.35,147,36],['A.ENV','Loudness Contour',['ATTACK','DECAY','SUSTAIN','RELEASE'],[0,77/127,1,0],0,.8,183.5,37],['FX','Effects',['REVERB','DELAY','CHORUS','DRIVE'],[0,0,0,13/127],0,.55,213,22]],
 PGT=['Afinação, glide, mistura de modulação e velocidade do LFO','Faixa e forma de onda dos três osciladores e a afinação fina dos osciladores 2 e 3','Volume dos três osciladores e do ruído','Cutoff, ênfase, contorno e acompanhamento do teclado, com a curva do filtro','Contorno do filtro, com o desenho do envelope','Contorno de volume, com o desenho do envelope','Reverb, delay, chorus e drive'];
const fmt=(p,i)=>p===1?(i<3?oct:cen):p===0&&!i?['0','5','10',v=>(v*10).toFixed(1)]:n127;
const val=PG.map(p=>[...p[3]]);let pg=0,pick=0,tcv=null;
function tela(){if(!tcv){tcv=document.createElement('canvas');tcv.width=tcv.height=960}const g=tcv.getContext('2d'),P0=PG[pg],V=val[pg],BG='#080808',PN='#181818',LN='#303030',DM='#58544f',WH='#f0ece0',MU='#a8a498',INK='#101010',OG='#f86818',FL='#401c08';
 g.setTransform(4,0,0,4,0,0);g.fillStyle=BG;g.fillRect(0,0,240,240);g.textBaseline='alphabetic';g.lineCap='butt';g.lineJoin='round';
 /* tx: y é o topo das maiúsculas, como no firmware (3.0.0) */
 const tx=(s,x,y,z,c=WH,a='center',w=650)=>{g.font=`${w} ${z}px "Inter Tight","Segoe UI",Arial,sans-serif`;g.letterSpacing='0px';g.textAlign=a;g.fillStyle=c;g.fillText(s,x,y+z*.735);return g.measureText(s).width},rr=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},
  ln=(a,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();a.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()},dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},
  luz=(x,y,r,a)=>{const q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,`rgba(248,104,24,${a})`);q.addColorStop(1,'rgba(248,104,24,0)');dot(x,y,r,q)},
  brilho=(x,y)=>{luz(x,y,8,.8);dot(x,y,2.9,OG)},
  lamp=(x,y,t,on)=>{dot(x,y,5.6,'#202020');if(on)luz(x,y,10,.8);dot(x,y,3.6,on?'#ffae74':DM);tx(t,x,y+9,11,on?WH:MU)};
 /* o alto: preset, bateria e as sete páginas */
 tx('000',12,10,15,MU,'left',500);tx('WORSHIP SUB',43,7,18,WH,'left',680);g.fillStyle=MU;g.fillRect(207,9,23,10);g.fillRect(230,12,2,4);g.fillStyle=BG;g.fillRect(208,10,21,8);g.fillStyle=WH;for(let i=0;i<4;i++)g.fillRect(209+i*5,11,4,6);
 g.font='650 11px "Inter Tight","Segoe UI",Arial,sans-serif';g.letterSpacing='0px';const W=PG.map(q=>g.measureText(q[0]).width),gap=(216-W.reduce((a,b)=>a+b,0))/6;let nx=12;PG.forEach((q,i)=>{tx(q[0],nx,31,11,i===pg?WH:MU,'left');if(i===pg){g.fillStyle=OG;g.fillRect(nx,43,W[i],2)}nx+=W[i]+gap});g.fillStyle=LN;g.fillRect(0,47,240,1);
 /* o knob do controle escolhido, com a escala */
 const f=fmt(pg,pick)[3],cx=79,cy=124,v=pg===1&&pick<3?Math.round(V[pick]*5)/5:V[pick],env=(pg===4||pg===5)&&pick!==2,meio=pg===1&&pick===3,at=u=>(-135+270*u)*PI/180,ray=(u,a,b,w,c)=>{const t=at(u);ln([[cx+Math.sin(t)*a,cy-Math.cos(t)*a],[cx+Math.sin(t)*b,cy-Math.cos(t)*b]],c,w)},
  num=(u,s,c)=>{const t=at(u);tx(s,cx+Math.sin(t)*70.5,cy-Math.cos(t)*70.5-4,11,c)},ms=Math.pow(12000,V[pick]);
 if(pg===1&&pick<3)OCT.forEach((s,i)=>{const on=i===Math.round(v*5);ray(i/5,54,62,1.8,on?WH:DM);num(i/5,s,on?WH:MU)});
 else if(env){const L=m=>Math.log(m)/Math.log(12000);for(const d of[1,10,100,1000,10000])for(let k=1;k<10&&d*k<=10000;k++){const u=L(d*k),on=u<=v+.004;if(d*k===10000)break;ray(u,54,k===1?62:59,k===1?1.8:1,on?WH:DM);if(k===1)num(u,d===1000?'1':String(d),on?WH:MU)}ray(1,54,62,1.8,v>.996?WH:DM);num(1,'12',v>.996?WH:MU);tx('ms',9,84,9,MU,'center',600);tx('s',150,78,9,MU,'center',600)}
 else for(let i=0;i<=50;i++){const u=i/50,b=i%5===0,on=meio?(u<=.5?u>=v-.002:u<=v+.002):u<=v+.004;ray(u,54,b?62:59,b?1.8:1,on?WH:DM);if(b)num(u,String(meio?Math.abs(5-i/5):i/5),on?WH:MU)}
 {const t=at(v);dot(cx,cy+3,50,'#000');let q=g.createRadialGradient(cx-16,cy-20,6,cx,cy,50);q.addColorStop(0,'#54514d');q.addColorStop(1,'#181716');dot(cx,cy,50,q);for(let i=0;i<48;i++){const a=i/48*2*PI+t+.065;ln([[cx+Math.sin(a)*44.5,cy-Math.cos(a)*44.5],[cx+Math.sin(a)*50,cy-Math.cos(a)*50]],i&1?'#0e0e0d':'#45423e',2)}
  dot(cx,cy,41.8,BG);q=g.createConicGradient(-.75,cx,cy);[[0,251],[.1,187],[.24,229],[.37,157],[.5,241],[.62,179],[.76,221],[.88,161],[1,251]].forEach(([p,l])=>q.addColorStop(p,`rgb(${l},${l},${l-2})`));dot(cx,cy,40,q);g.strokeStyle='rgba(0,0,0,.07)';g.lineWidth=1;for(let r=37;r>6;r-=2.4){g.beginPath();g.arc(cx,cy,r,0,7);g.stroke()}
  g.lineCap='round';ln([[cx+Math.sin(t)*34,cy-Math.cos(t)*34],[cx+Math.sin(t)*51,cy-Math.cos(t)*51]],OG,4.4);g.lineCap='butt';tx(f(V[pick]),cx,cy-11,30,INK,'center',750);if(env)tx(ms<9.95?ms.toFixed(1)+' ms':ms<999.5?Math.round(ms)+' ms':(ms/1000).toFixed(1)+' s',cx,178,11,OG)}
 /* a janela do som: 62 x 45 */
 rr(158,56,75,62,7,LN);rr(159,57,73,60,6,'#000');const X0=164,Y0=65,H=45,mid=Y0+H/2,pol=(p,n,w=1.9)=>{const a=[];for(let i=0;i<n;i++)p.forEach(([x,y])=>a.push([X0+(i+x/100)*62/n,mid-y*.215]));ln(a,WH,w)},TRI=[[0,0],[25,100],[75,-100],[100,0]],SAW=[[0,0],[50,100],[50,-100],[100,0]];
 if(pg===0)pol(TRI,1+Math.floor(V[3]*4));
 if(pg===1){const o=pick===3?1:pick;pol(o===2?SAW:TRI,[1,1,2,3,4,6][Math.round(V[o]*5)])}
 if(pg===2)V.forEach((q,i)=>{for(let k=0;k<10;k++){g.fillStyle=q>.004&&q>k*.1+.008?i===pick?OG:WH:PN;g.fillRect(X0+i*16.25,Y0+H-(k+1)*4.5+1,13,3.5)}});
 if(pg===3){const xc=X0+3+62*V[0]*.93,e=V[1],pk=Math.max(0,e-.3)*15,y=x=>Math.min(Y0+H,Math.max(Y0,83+3.4*Math.log(1+Math.exp(Math.min(60,(x-xc)/2.1)))-pk*Math.exp(-(((x-xc)/3)**2)))),a=[];for(let x=X0;x<=X0+62;x+=.5)a.push([x,y(x)]);g.beginPath();g.moveTo(X0,Y0+H);a.forEach(q=>g.lineTo(...q));g.lineTo(X0+62,Y0+H);g.closePath();g.fillStyle=FL;g.fill();ln(a,WH,1.6);brilho(Math.min(X0+62,xc),y(Math.min(X0+62,xc)))}
 if(pg===4||pg===5){const X=[0,50+250*V[0]];X.push(X[1]+50+300*V[1]);X.push(X[2]+160);X.push(X[3]+50+220*V[3]);const tot=Math.max(620,X[4]),s=Y0+H-H*V[2],a=[Y0+H,Y0,s,s,Y0+H].map((y,i)=>[X0+X[i]*62/tot,y]);g.beginPath();a.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=FL;g.fill();ln(a,WH,1.9);brilho(...a[pick+1])}
 if(pg===6){const q=V[pick],A=H/2,sen=(n,h,ph,G,c,w)=>{const a=[];for(let x=0;x<=62;x+=.5)a.push([X0+x,mid-h*Math.max(-1,Math.min(1,G*Math.sin(x/62*2*PI*n+ph)))]);ln(a,c,w)};
  if(pick<2){if(pick===1){g.fillStyle=LN;g.fillRect(X0,mid,62,1)}rr(X0,Y0,4,H,2,OG);if(q>.004&&pick===0)for(let i=1;i<12;i++){const u=1-i/12,h=A*(.25+.75*q)*u*(u+.5)/1.5*[1,.69,.88,.56,.94,.75,.81,.63][i&7];g.fillStyle=`rgba(240,236,224,${.25+.75*u})`;g.fillRect(X0+4+i*3,mid-h,2,2*h+1)}
   if(q>.004&&pick===1)for(let i=1,h=A*(.15+.85*q);i<4;i++,h*=.6)rr(X0+i*15,mid-h,4,2*h+1,2,WH)}
  else if(pick===2){if(q>.004){const c=`rgba(248,104,24,${.24+.76*q})`;sen(2,A-3,-.6,1,c,1.4);sen(2,A-3,.6,1,c,1.4)}sen(2,A-3,0,1,WH,1.9)}
  else{g.fillStyle=LN;g.fillRect(X0,Y0+3,62,1);g.fillRect(X0,Y0+H-3,62,1);const G=.74+4.3*q;sen(2,A-3,0,G,WH,1.9);if(G>1){const u=Math.asin(1/G);for(let k=0;k<4;k++){const m=k*PI,y=mid-(A-3)*(k&1?-1:1);ln([[X0+(m+u)/(4*PI)*62,y],[X0+(m+PI-u)/(4*PI)*62,y]],OG,1.9)}}}}
 /* as lâmpadas da página */
 const on=i=>V[i]>.004;if(pg===0){lamp(170,132,'OSC',0);lamp(196,132,'FILT',on(2));lamp(222,132,'SQR',0);lamp(177,163,'GLIDE',on(1));lamp(217,163,'MONO',1)}
 if(pg===1)lamp(195.5,141,['TRI','TRI','SAW'][pick===3?1:pick],1);
 if(pg===2){['1','2','3'].forEach((n,i)=>lamp(170+26*i,132,n,on(i)));lamp(177,163,'NOISE',on(3));lamp(217,163,'WHITE',1)}
 if(pg===3){lamp(170,141,'LP',1);lamp(196,141,'HP',0);lamp(222,141,'MOD',0)}
 if(pg===6)lamp(195.5,141,['ROOM','ANALOG','MULTI','TUBE'][pick],on(pick));
 /* os quatro valores; o escolhido na placa de alumínio */
 for(let i=0;i<4;i++){const x=4+i*176/3,h=i===pick,s=fmt(pg,i)[3](V[i]);if(h){const q=g.createLinearGradient(x,0,x+56,0);q.addColorStop(0,'#f0f0f0');q.addColorStop(1,'#c2c2c2');rr(x,189,56,47,8,q)}tx(P0[2][i],x+28,196,10,h?INK:MU,'center',680);tx(s,x+28,211,s.length>4?18:21,h?INK:WH,'center',720)}
 G3.keys?.R?.touch();return tcv}
/* demonstração: cada página fica 4 s na tela e um knob se mexe; quem toca assume, e a demonstração volta 9 s depois */
let tAt=-1,tHold=0,tB=null,tLast=0,dv=-1,dvT=0,grab=null;
let shown=-1;const rest=()=>{if(tB){val[tB[0]][PG[tB[0]][4]]=tB[1];tB=null}};
function setPg(i,user){rest();pg=(i+7)%7;pick=PG[pg][4];tAt=performance.now();if(user)tHold=tAt+9000;tvUI(true)}
function tvUI(full){const r=$('.tv');if(!r)return;tela();$('#tvc').getContext('2d').drawImage(tcv,0,0);$$('.kn button',r).forEach((b,i)=>{b.style.setProperty('--a',(-135+270*val[pg][i])+'deg');b.classList.toggle('on',i===pick);const s=fmt(pg,i)[3](val[pg][i]);b.setAttribute('aria-valuenow',Math.round(val[pg][i]*127));b.setAttribute('aria-valuetext',s);if(full)b.setAttribute('aria-label',PG[pg][2][i])});
 if(full){shown=pg;$('#tvn').textContent=PG[pg][0];$('#tvp').textContent=tr(PGT[pg]);$$('.tabs button',r).forEach((b,i)=>b.setAttribute('aria-pressed',i===pg));const d=$('#tvd');if(!still){d.style.animation='none';void d.offsetWidth;d.style.animation=''}}}
/* a demonstração: um knob se mexe e a página troca; devolve true na hora da troca */
function demo(now,dur){if(tAt<0||tLast<now-1500)tAt=now;const i=PG[pg][4],u=(now-tAt)/dur;tLast=now;if(!tB)tB=[pg,val[pg][i]];if(u>=1){rest();pg=(pg+1)%7;pick=PG[pg][4];tAt=now;return true}const k=u<.12?0:Math.sin(PI*cl((u-.12)/.8))**2;val[pg][i]=mix(tB[1],PG[pg][5],k);pick=i;return false}
const DIVE=1500;
function vivo(el,p,T){const now=performance.now(),R=G3.keys?.R,r=$('.tv',el),top=el.getBoundingClientRect().top,c=$('#dive'),w=r.clientWidth,h=r.clientHeight;
 const box=$('#tvc').getBoundingClientRect(),o0=r.getBoundingClientRect(),W=box.width,cx=box.left-o0.left+W/2,cy=box.top-o0.top+W/2,dive=u=>{const q=sm(u),k1=W/SCR.SIDE,k0=Math.min(w/(small()?22:26),h/14),z=Math.exp(mix(Math.log(k0),Math.log(k1),q)),v=sm(u*1.25);
  R.draw({w,h,cx:mix(w*.5,cx,q),cy:mix(h*.52,cy,q),k:z,D:mix(34,11,q),yaw:mix(-.55,0,v),pitch:mix(.62,PI/2,v),roll:0,open:0,lit:()=>0,t:0,at:SCR.SCREEN.map((s,i)=>mix([0,.8,0][i],s,sm(u*1.6)))});const g=c.getContext('2d'),W2=R.el.width,H2=R.el.height;if(c.width!==W2||c.height!==H2){c.width=W2;c.height=H2}else g.clearRect(0,0,W2,H2);g.drawImage(R.el,0,0)};
 if(dv!==2){if(still||!R){if(top<h*.6){dv=2;r.classList.add('go');setPg(0)}}
  else if(dv<1){const s=SC.find(x=>x.e.id==='stage');if(dv<0||dirty||ow2!==w+'x'+h){ow2=w+'x'+h;pg=0;pick=1;tela();dive(0);dv=0;if(s?.p>=0)s.f(s.e,s.p,T)}if(top<2){dv=1;dvT=now;pg=0;pick=1;tela()}}
  if(dv===1){const u=cl((now-dvT)/DIVE);dive(u);c.style.opacity=1-sm((u-.8)/.2);if(u>.78)r.classList.add('go');if(u>=1){dv=2;setPg(0)}}return}
 if(top>h*.4||top<-h*.6)return;if(shown!==pg)setPg(pg);
 /* demonstração automática */
 if(!still&&!grab&&now>tHold&&demo(now,4200))setPg(pg);tLast=now;tvUI()}
let ow2='';
function wireTela(){const r=$('.tv');if(!r)return;dv=-1;tB=null;$$('.tabs button',r).forEach((b,i)=>b.onclick=()=>setPg(i,true));
 $$('.kn button',r).forEach((b,i)=>{const set=v=>{rest();val[pg][i]=cl(v);pick=i;tHold=performance.now()+9000;tAt=tHold;tvUI()};
  b.onpointerdown=e=>{if(e.button)return;if(tB){tB=null}grab={x:e.clientX,y:e.clientY,v:val[pg][i]};pick=i;tHold=performance.now()+9000;b.setPointerCapture(e.pointerId);b.classList.add('drag')};
  b.onpointermove=e=>{if(grab)set(grab.v+(e.clientX-grab.x+grab.y-e.clientY)/190)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{grab=null;b.classList.remove('drag')};
  b.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();set(val[pg][i]+d*(pg===1&&i<3?.2:.04))}});
 $$('.kn button',r).forEach(b=>b.addEventListener('dragstart',e=>e.preventDefault()));setPg(0);r.classList.remove('go')}
/* ================= Som ================= */
let ac=null,an=null,src=null,sel=0,playing=false,t0=0,dur=1,ask=0;const bufs={};
function stopSound(){ask++;if(src){src.onended=null;try{src.stop()}catch{}src=null}playing=false;paint()}
function paint(){const b=$('#play');if(!b)return;const s=SONS[sel];b.textContent=tr(playing?'Parar':'Tocar');b.classList.toggle('live',playing);$('#name').textContent=s[2];$('#kind').textContent=s[0]+' · '+s[1];$('#desc').textContent=s[3];$('#envp').setAttribute('points',s[4]);$('#tags').replaceChildren($('#tags').firstElementChild,...s[5].split('|').map(x=>Object.assign(document.createElement('li'),{textContent:x})));$$('.list button').forEach((e,i)=>{e.setAttribute('aria-pressed',i===sel);e.classList.toggle('live',i===sel&&playing)})}
async function play(i){stopSound();sel=i;const me=++ask;paint();$('#msg').textContent=tr('Carregando o som…');try{ac=ac||new AudioContext();ac.resume();if(!an){an=ac.createAnalyser();an.fftSize=2048;an.connect(ac.destination)}
 bufs[i]=bufs[i]||await fetch('/firmware/aura-keys/timbres/audio/'+SONS[i][0]+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b));if(me!==ask)return;
 src=ac.createBufferSource();src.buffer=bufs[i];src.connect(an);src.onended=()=>{src=null;playing=false;paint()};src.start();t0=ac.currentTime;dur=bufs[i].duration;playing=true;$('#msg').textContent=tr(GER);paint()}catch{if(me===ask)$('#msg').textContent=tr('Não consegui carregar este som. Tente de novo.')}}
function ouv(el,p,T){const c=$('#scope'),[g,w,h]=fit(c);
 const pk=PEAK[sel],n=pk.length/2,pr=playing?cl((ac.currentTime-t0)/dur):0,z=w/n;for(let i=0;i<n;i++){const v=parseInt(pk.substr(i*2,2),16)/255,H=Math.max(3,v*h*.3);g.fillStyle=i/n<pr?GOLD:'#3a3632';g.fillRect(i*z+1,h-H,Math.max(1,z-3),H)}
 const mid=h*.34;if(playing){const d=new Float32Array(2048);an.getFloatTimeDomainData(d);let s=0;for(let i=1;i<900;i++)if(d[i-1]<0&&d[i]>=0){s=i;break}line(g,w,x=>mid-d[Math.min(2047,s+Math.floor(x/w*1000))]*h*.62,GOLD,2.4)}else line(g,w,x=>{const u=x/w;return mid+Math.sin(u*9+T*.8)*Math.cos(u*4-T*.4)*h*.16*Math.sin(PI*u)},DIM,1.6)}
function wireSound(){const b=$('#play');if(!b)return;b.onclick=()=>playing?stopSound():play(sel);$('#nxt').onclick=()=>play((sel+1)%28);$$('.list button').forEach((e,i)=>e.onclick=()=>playing&&i===sel?stopSound():play(i));paint()}

/* ================= Cenas ================= */
const step=(r,i)=>$$('.step',r).forEach((e,n)=>e.classList.toggle('on',n===i));
let kick=0;
const DUST=[...Array(90)].map((_,i)=>[(i*.61803)%1,(i*.41421)%1,.3+(i*.73)%1]);
/* fundo vivo dos cards, um por produto: 0 Keys, relevo dourado · 1 Synth, espectro com filtro, laranja · 2 Pad, anéis que respiram, verde-água · 3 em breve, poeira */
function campo(i,g,w,h,T,mx,my){const A=(x,y,s,a)=>{g.globalAlpha=a;g.fillRect(x-s/2,y-s/2,s,s)},z=Math.max(1,w/720);g.fillStyle=['#E5A918','#E8843F','#7FD4C1','#A39A8F'][i];
 if(i===0){const C=64,N=20;for(let r=0;r<N;r++){const v=r/(N-1),y0=h*(.17+.85*Math.pow(v,1.5)),am=h*(.06+.075*v),sx=w*(.95+.75*v);for(let c=0;c<=C;c++){const u=c/C,q=Math.sin(u*10+T*1.1+r*.34)*Math.sin(u*4.3-T*.55+r*.21),x=w/2+(u-.5)*sx+mx*(4+18*v);if(x<0||x>w)continue;A(x,y0-am*(q+.6)+my*6*v,z*(1.5+1.9*v+Math.max(0,q)*1.8),(.3+.7*Math.max(0,q))*(.5+.5*v))}}}
 else if(i===1){const C=58,c0=.5+.3*Math.sin(T*.55);for(let c=0;c<=C;c++){const u=c/C,e=Math.exp(-(((u-c0)/.07)**2)),cut=u>c0?Math.min(1,(u-c0)*2.4):0,top=h*(.42-.27*e+.62*cut+.035*Math.sin(u*22+T*2.3)*Math.cos(u*7-T)),x=u*w+mx*10;for(let k=0;k<22;k++){const y=top+k*h*.036;if(y>h)break;A(x,y+my*5,z*(k?2.3+e:3.2+e*2.4),Math.min(1,(k?.85:1)*Math.pow(.92,k)*(.62+.38*e+(k?0:.2))))}}}
 else if(i===2){const R=Math.hypot(w,h)*.56,br=.5+.5*Math.sin(T*.8);for(let j=0;j<12;j++){const p=(T*.045+j/12)%1,r=R*(.12+p*.95),n=Math.round(26+p*110),a=Math.sin(PI*p)*(.62+.38*br);for(let k=0;k<n;k++){const t=k/n*2*PI+j*.5+T*.03*(j%2?1:-1),x=w/2+Math.cos(t)*r+mx*14*p,y=h*.56+Math.sin(t)*r*.8+my*9*p;if(x>0&&x<w&&y>0&&y<h)A(x,y,z*(2+1.9*p+1.6*br*Math.max(0,Math.sin(t*3+T))),a)}}}
 else for(const[x,y,q]of DUST)A(((x+T*.008*q)%1)*w,((y+Math.sin(T*.2+q*9)*.02+1)%1)*h,z*(1+q),.1+.2*q);
 g.globalAlpha=1}
let mx=0,my=0,sx=0,sy=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});
/* encaixa o instrumento, na pose dada, dentro de um retângulo da tela */
function encaixe(R,e,yaw,pitch,x,y,w,h,roll=0){const cR=Math.cos(roll),sR=Math.sin(roll);R.P0??=R.pts(0);R.P1??=R.pts(1);const a=R.P0,b=R.P1,cY=Math.cos(yaw),sY=Math.sin(yaw),cP=Math.cos(pitch),sP=Math.sin(pitch);let x0=9e9,x1=-9e9,y0=9e9,y1=-9e9;
 for(let i=0;i<a.length;i+=3){const p0=mix(a[i],b[i],e),q0=mix(a[i+1],b[i+1],e),p=p0*cR-q0*sR,q=p0*sR+q0*cR,r=mix(a[i+2],b[i+2],e),X=p*cY+r*sY,Z=-p*sY+r*cY,Y=q*cP-Z*sP,s=44/(44-q*sP-Z*cP),u=X*s,v=Y*s;if(u<x0)x0=u;if(u>x1)x1=u;if(v<y0)y0=v;if(v>y1)y1=v}
 const k=Math.min(w/(x1-x0),h/(y1-y0));return{k,cx:x+w/2-k*(x0+x1)/2,cy:y+h/2+k*(y0+y1)/2}}
const TOQUE=matchMedia('(hover:none)');
const host=(R,s)=>{if(s.firstChild!==R.el)s.replaceChildren(R.el)},HP=[.6,.5,.62],OPEN0={roll:0,open:0,lit:()=>0,D:44};
/* o instrumento dentro do card: a mesma conta serve para o teclado da abertura pousar no lugar certo */
const noCard=(R,i,W,H)=>encaixe(R,0,-.45,HP[i],W*.09,H*.2,W*.82,H*.7);
function home(el,p,T){const now=performance.now(),t=p*3,u=cl(t),s=small(),box=$('.drum',el),drum=$('#drum'),o=$('.over',el),[g,w,h]=fit(o),A=sm(u/.4),B=sm((u-.62)/.38),W=box.offsetWidth,H=box.offsetHeight,R0=G3.keys?.R,o3=$('#o3');
 if(R0||G3.keys?.fail)GL('synth');if(G3.synth?.R||G3.synth?.fail)GL('pad');sx+=(mx-sx)*.06;sy+=(my-sy)*.06;const sway=still?0:Math.sin(T*.55)*.02;
 o3.classList.toggle('on',!!R0);o.style.opacity=R0?0:1;
 if(R0){const n=still?1:Math.floor(T/1.7)%7;if(n!==pg){rest();pg=n;pick=PG[n][4];tela()}}
 if(u<1){const nar=w<1100,k0=Math.min(w/(s?20:nar?38:31),h/(s?14:12.5)),k1=Math.min(w/(s?19:21),h/12.5),q=(a,b,c)=>mix(mix(a,b,A),c,B),sweep=mix(-11,11,cl((u-.2)/.5)),F=R0?noCard(R0,0,W,H):cabe('card-keys',W*.09,H*.2,W*.82,H*.7),
   L=box.offsetLeft,O=box.offsetTop,cx=q(w*(s?.5:nar?.3:.4),w*.5,L+F.cx),cy=q(h*(s?.46:.6),h*(s?.45:.55),O+F.cy),z={k:q(k0,k1,F.k),yaw:q(-.7,.1,-.45),pitch:q(.32,1.02,.6)};
  if(R0){host(R0,o3);o3.style.transform=`rotate(${-3*B}deg)`;o3.style.transformOrigin=`${mix(cx,L+W/2,B)}px ${mix(cy,O+H/2,B)}px`;R0.draw({...OPEN0,...z,w,h,cx,cy,t:T,yaw:z.yaw+(sway+sx*.05)*(1-B),sweep:[sweep,(1-B)*sm(u*8)]})}
  else{g.save();g.translate(cx,cy);g.rotate(-3*PI/180*B);pinta(g,B>.6?'card-keys':'capa-home',0,0,z.k);g.restore()}}
 $('.word',el).style.transform=`translateY(${-sm((u-.12)/.5)*85}vh) scale(${1+u*.12})`;const f=$('.foot',el);f.style.opacity=1-cl(u*4);f.style.visibility=u>.25?'hidden':'visible';
 box.style.opacity=sm((u-.68)/.3);box.style.visibility=u>.68?'visible':'hidden';$('.dots',el).style.opacity=cl((u-.8)/.2);
 const a=Math.max(0,t-1)+(t>1?kick*.07:0),near=cl(Math.round(a),0,2),RR=H*1.02;
 $$('.card',drum).forEach((c,i)=>{const d=i-a,on=Math.abs(d)<1.45,id=IDS[i],m=id&&P[id].m;c.style.transform=`translateZ(${-RR}px) rotateX(${-d*62}deg) translateZ(${RR}px) rotateZ(${-3+d*2}deg)`;c.style.visibility=on&&u>.68?'visible':'hidden';c.classList.toggle('front',i===near);if(m)c.tabIndex=i===near&&u===1?0:-1;
  if(!on||u<=.68)return;const R=m&&G3[id]?.R,mine=R&&(i||u>=1),lit=TOQUE.matches?i===near:c.matches(':hover,:focus-visible'),key=[W,H,d.toFixed(3),!!mine,lit,m&&foto('card-'+id).ok].join(),front=i===near&&!still;c.classList.toggle('lit',lit);if(lit)c._l=now;const show=now-(c._l??-1e4)<600;if(!front&&!(show&&!still)&&c._k===key&&(!mine||$('.g3',c).firstChild===R.el))return;c._k=key;
  if(show){const[g,w,h]=fit($('.bg',c));campo(i,g,w,h,T,front?sx:0,front?sy:0)}
  if(!m)return;const[g,w,h]=fit($('.ln',c)),sl=$('.g3',c);sl.classList.toggle('on',!!R);
  if(mine){const F=noCard(R,i,w,h);host(R,sl);const live=front?1:0;R.draw({...OPEN0,...F,w,h,t:T,f:0,yaw:-.45+d*.5+live*(sway*2+sx*.16),pitch:HP[i]+live*sy*.06})}
  else if(!R&&(i||u>=1)){const F=cabe('card-'+id,w*.09,h*.2,w*.82,h*.7);pinta(g,'card-'+id,F.cx,F.cy,F.k)}});
 step($('#hs'),u<.86?-1:near);$$('.dots i',el).forEach((e,i)=>e.classList.toggle('on',i===near))}
/* Synth real: enquanto o 3D carrega, a foto segura a cena */
const G3={},SCR={SCREEN:[0,0,0],SIDE:1};const PAD={1:[[24.0, 174.5, 139.4, 109.1], [169.38, 174.5, 139.4, 109.1], [314.76, 174.5, 139.4, 109.1], [24.0, 289.6, 139.4, 109.1], [169.38, 289.6, 139.4, 109.1], [314.76, 289.6, 139.4, 109.1], [24.0, 404.8, 139.4, 109.1], [169.38, 404.8, 139.4, 109.1], [314.76, 404.8, 139.4, 109.1], [24.0, 519.9, 139.4, 109.1], [169.38, 519.9, 139.4, 109.1], [314.76, 519.9, 139.4, 109.1]],2:[[464, 174.5, 167, 301.8], [639, 174.5, 167, 301.8], [814, 174.5, 167, 301.8], [989, 174.5, 167, 301.8], [464, 484.2, 167, 301.8], [639, 484.2, 167, 301.8], [814, 484.2, 167, 301.8], [989, 484.2, 167, 301.8]],3:[[24,640,347,82],[379,644,76,74],[24,732,103,54],[133,732,103,54],[242,732,103,54],[351,732,103,54]],4:[[182,20,556,45],[756,28,83,29],[1021,23,40,40],[1069,23,87,40]]};
const again=async(f,n=3)=>{for(;;)try{return await f()}catch(e){if(!--n)throw e;await new Promise(r=>setTimeout(r,700))}};
const pic=u=>again(()=>fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.blob()}).then(b=>createImageBitmap(b,{imageOrientation:'flipY'})));
/* trabalho pesado do 3D só com a página parada: a rolagem nunca espera por ele */
const calma=()=>new Promise(r=>{const f=()=>tw||finger?setTimeout(f,100):r();f()});
const LOAD={async synth(T,lib){const[m,i]=await Promise.all([import(lib+'synth3d.js'),pic(IMG+'painel.webp'),...['700','500'].map(w=>document.fonts?.load(w+' 22px "JetBrains Mono"').catch(()=>{}))]),x=(await calma(),m.build(T,i,NOMES));if(view!=='home')pic(IMG+'painel-prata.webp').then(x.silver).catch(()=>{});return x},
 async keys(T,lib){const m=await import(lib+'keys3d.js');SCR.SCREEN=m.SCREEN;SCR.SIDE=m.SIDE;await Promise.all(['500','700'].map(w=>document.fonts?.load(w+' 12px "Inter Tight"'))).catch(()=>{});await calma();return m.build(T,tela())},
 async pad(T,lib){const[m,i]=await Promise.all([import(lib+'pad3d.js'),pic(IMG+'pad-D.webp')]),x=(await calma(),m.build(T,i,PAD));for(const n of['E','G','B'])pic(IMG+`pad-${n}.webp`).then(b=>x.add(n,b)).catch(()=>{});return x}};
function GL(id){const s=G3[id]??={R:null,el:document.createElement('div')};if(!s.asked){s.asked=true;s.el.id='gl';(async()=>{try{const lib='./lib/',T=await import(lib+'three.module.min.js'),x=await LOAD[id](T,lib);
 if(view==='home'&&id!=='keys'){/* primeiro desenho escondido, no tamanho do card */await x.warm().catch(()=>{});await calma();const b=$('.drum'),w=b.offsetWidth,h=b.offsetHeight,i=IDS.indexOf(id);x.draw({...OPEN0,...noCard(x,i,w,h),w,h,t:0,f:0,yaw:-.45,pitch:HP[i]});await new Promise(r=>setTimeout(r,60));await calma()}
 s.el.append(x.el);x.el.addEventListener('webglcontextlost',()=>{s.R=null;s.el.classList.remove('on');dirty=true});s.R=x;dirty=true;requestAnimationFrame(()=>s.el.classList.add('on'))}catch(e){s.fail=true;console.warn('3D indisponível',id,e)}})()}return s.el}
/* visualizador: vai e volta devagar entre 29 graus de um lado e 40 do outro; o arrasto assume e, ao soltar, ele retoma o balanço */
const LA=-29*PI/180,LB=40*PI/180;let yaw=-.4,vel=0,dir=1,held=null,wait=0,fT=0,fA=0,last=0;
function fin(el,p,T){const slot=$('#turn'),R=G3.synth?.R;$('.fin').classList.toggle('on',!!R);if(!R)return;if(slot.firstChild!==R.el)slot.replaceChildren(R.el);
 const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;const w=slot.clientWidth,h=slot.clientHeight,s=small();
 if(!held||!held.on){const free=!still&&now>wait;if(yaw>LB-.05)dir=-1;if(yaw<LA+.05)dir=1;vel+=((free?dir*.24:0)-vel)*(1-Math.exp(-dt*(free?1.6:3)));yaw+=vel*dt;if(yaw<LA||yaw>LB){yaw=cl(yaw,LA,LB);vel*=-.15}}
 fA=still?fT:fA+(fT-fA)*(1-Math.exp(-dt*4.2));if(Math.abs(fT-fA)<.002)fA=fT;const pulse=still?0:Math.sin(T*1.5);
 slot.setAttribute('aria-valuenow',Math.round(yaw*180/PI));$('.glow').style.opacity=.75+pulse*.25;
 R.draw({w,h,cen:CEN.syn,cx:w*(s?.5:.645),cy:h*(s?.5:.545),k:s?Math.min(w/19.5,h/14.2):Math.min(w*.69/18.6,h/13.9)*(1+pulse*.008),D:62,yaw,pitch:.36,roll:0,open:0,lit:()=>0,t:T,f:fA,glow:.5+pulse*.5})}
function wireFin(){const t=$('#turn');if(!t)return;const set=n=>{fT=n;$('.sw').classList.toggle('b',!!n);$$('.sw button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));$('.fin img').src=IMG+(n?'prateado':'grafite')+'.webp';dirty=true};$$('.sw button').forEach((b,i)=>b.onclick=()=>set(i));set(fT);
 t.onpointerdown=e=>{if(e.button)return;held={id:e.pointerId,x:e.clientX,y:e.clientY,on:e.pointerType==='mouse',px:e.clientX,pt:e.timeStamp};vel=0;if(held.on)t.setPointerCapture(e.pointerId)};
 t.onpointermove=e=>{if(!held||held.id!==e.pointerId)return;if(!held.on){const dx=Math.abs(e.clientX-held.x),dy=Math.abs(e.clientY-held.y);if(Math.max(dx,dy)<8)return;if(dy>dx){held=null;return}held.on=true;held.px=e.clientX;t.setPointerCapture(e.pointerId)}
  const d=(e.clientX-held.px)/t.clientWidth*(small()?4.4:3.6),q=Math.max(8,e.timeStamp-held.pt)/1000;yaw=cl(yaw+d,LA,LB);vel=mix(vel,cl(d/q,-5,5),.5);held.px=e.clientX;held.pt=e.timeStamp;t.classList.add('drag');dirty=true};
 const up=e=>{if(!held||held.id!==e.pointerId)return;if(e.timeStamp-held.pt>90)vel=0;if(Math.abs(vel)>.1)dir=Math.sign(vel);held=null;wait=performance.now()+1300;t.classList.remove('drag')};t.onpointerup=t.onpointercancel=up;
 t.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();e.stopPropagation();yaw=cl(yaw+d*.18,LA,LB);vel=0;wait=performance.now()+2500;dirty=true}}
function stage(el,p,T){const d=P[view],m=d.m,N=d.N,c=$('canvas',el),R=G3[view]?.R,[g,w,h]=fit(c),s=small(),nar=w<1100,t=p*(N+3),a=cl(t),A=mix(a,sm(a),.5),b=sm(t-1),u=t-2,i=cl(Math.round(u),0,N+1),open=sm(u)*(1-sm(u-N)),L=n=>sm(1-Math.abs(u-n)/.8),hot=i>0&&i<=N&&u>.5?i:-1,q=(x,y,z)=>mix(mix(x,y,A),z,b);
 const K=m==='syn'?[31,33,17]:m==='key'?[31,32,16]:[30,31,17],yF=mix(-.55,.4,cl(u/(N+1))),pF=m==='key'?.62:.5,ex=$('#exp',el).offsetLeft,F=!s&&R?encaixe(R,open,yF,pF,w*.035,mix(96,m==='pad'?100:84+h*.1,open),ex-w*.065,h-mix(96+h*.07,84+h*(m==='pad'?.2:.17),open)):{cx:w*(s?.5:.33),cy:h*(s?.36:.54),k:Math.min(w/(s?21:nar?36:K[1]),h/(s?24:K[2]))};
 /* três poses: abertura, cantinho, tela inteira */
 const C=POSE[m],A0=m==='pad'?[.35,-.38,.38,.95,.15]:[.72,.34,0,0,0],fy=s?$('.foot',el).offsetTop-14:0,wy=s?$('.word',el).offsetTop+$('.word',el).offsetHeight:0,fh=m==='syn'?cl(fy-wy+h*.1,h*.24,h*.33):cl(fy-wy+44,h*.19,h*.27),cx0=(x,y,w,h)=>R?encaixe(R,0,A0[0],A0[1],x,y,w,h,A0[4]):cabe('capa-'+view,x,y,w,h),E0=s?cx0(w*(m==='pad'?.08:.04),fy-fh,w*(m==='pad'?.84:.92),fh):m==='pad'?cx0(w*.05,h*A0[2],w*(nar?.52:.56),h*(A0[3]-A0[2])):null,o={cen:CEN[m],cx:q(E0?E0.cx:w*(s?.5:nar?.3:.36),w*(s?C.sx:C.x),F.cx),cy:q(E0?E0.cy:h*(s?.45:.59),s?h*C.sy:Math.max(h*C.y,C.top?84+C.top*w/C.k:0),F.cy),
  k:q(E0?E0.k:Math.min(w/(s?21:nar?38:K[0]),h/(s?24:12.5)),s?w/C.sk:Math.max(w/C.k,h/C.k*1.25),F.k),D:q(44,C.D,44),
  yaw:q(A0[0],C.yaw,yF),pitch:q(A0[1],C.pitch,pF),roll:q(A0[4],C.roll,0)};
 if(!still&&R){o.yaw+=Math.sin(T*.55)*.02;o.pitch+=Math.sin(T*.4+1)*.012}
 if(R){const slot=G3[view].el;if(slot.firstChild!==R.el)slot.replaceChildren(R.el);if(m==='key'&&$('#vivo').getBoundingClientRect().top>h*.5){if(hot===1&&!still)demo(performance.now(),2600);else if(hot!==1&&(pg!==1||pick!==PG[1][4]||tB)){rest();pg=1;pick=PG[1][4];tela()}if(hot===1){if(!still||!tcv)tela();const c=$('#mini');c.getContext('2d').drawImage(tcv,0,0)}}R.draw({...o,w,h,open,lit:n=>n>N?0:L(n)*open,t:T})}
 else{g.save();g.translate(o.cx,o.cy);g.rotate(A0[4]-o.roll);pinta(g,'capa-'+view,0,0,o.k);g.restore()}
 /* peças soltas na base, como os discos do Halo */
 const lift=sm((a-.35)/.65)*(1-sm((t-1)/.6)),pr=[[s?.2:.5,s?.585:.97,s?.075:.15,-.5],[s?.86:.87,s?.565:.98,s?.05:.10,.6]];
 $$('.prop',el).forEach((e,n)=>{const z=pr[n],W=Math.max(w,h*1.2)*z[2];e.style.width=W+'px';e.style.opacity=cl(lift*3);e.style.visibility=lift>.01?'visible':'hidden';e.style.transform=`translate(${w*z[0]-W/2}px,${h*(z[1]+(1-lift)*.45)-W/2}px) rotate(${(1-lift)*z[3]*90+(still?0:Math.sin(T*.5+n*2)*2)}deg)`});
 $('.word',el).style.transform=`translateY(${-sm(a*1.25)*115}vh)`;const f=$('.foot',el);f.style.opacity=1-cl(t*2.5);f.style.visibility=t>.4?'hidden':'visible';$('.halo',el).classList.toggle('on',t>.62&&t<1.35);step($('#exp'),t<1.6?-1:i);}
/* k: larguras do instrumento na tela; s*: celular em pé */
const POSE={syn:{x:.055,y:.55,k:20,top:6.1,D:24,yaw:-.62,pitch:.42,roll:.04,sx:.34,sy:.33,sk:14},key:{x:.0,y:.44,k:17,D:22,yaw:-.7,pitch:.62,roll:.06,sx:.34,sy:.36,sk:14},pad:{x:.06,y:.55,k:17,D:24,yaw:-.62,pitch:.42,roll:.05,sx:.34,sy:.36,sk:14}};

/* mosaico: [x,y,largura,altura] em % em cada parada */
const TL=[[[0,0,49.4,100],[0,0,32.5,49],[-33.7,0,32.5,49]],[[50.6,0,49.4,49],[33.7,0,66.3,49],[0,0,49.4,49],[-51,0,49.4,49]],[[50.6,51,49.4,49],[33.7,51,66.3,49],[0,51,49.4,49],[-51,51,49.4,49]],[[0,102,49.4,49],[0,51,32.5,49],[-33.7,51,32.5,49]],[[102,0,49.4,100],[102,0,49.4,100],[50.6,0,49.4,100],[0,0,100,100],[0,0,100,49]],...[0,1,2].map(i=>{const x=i*33.75;return[[x,102,32.5,49],[x,102,32.5,49],[x,102,32.5,49],[x,102+i*12,32.5,49],[x,51,32.5,49]]})].map(k=>{while(k.length<5)k.push(k[k.length-1]);return k});
/* espaço do texto no pé do cartão: título mais as linhas que o parágrafo ocupa nessa largura */
function texto(e,w){const u=cl(.62*innerWidth/1440+.38*innerHeight/810,1,1.9),q=$('div',e);e._c??=[$('p',q).textContent.length,$('h3',q).textContent.length];const n=Math.ceil(e._c[0]/(Math.min(w-36*u,430*u)/(7.2*u))),t=Math.ceil(e._c[1]/((w-36*u)/(8.6*u)));return(30+21.5*n+31*t)*u}
/* celular em pé: caixas de tamanho fixo, duas por tela, com 12px entre elas; cada passo traz o par seguinte */
const passos=e=>e.id==='mos'&&small()?3:+e.dataset.n;
function mos(el,p,T){const s=small(),t=p*4,i=Math.min(3,Math.floor(t)),f=t-i;$$('.tile',el).forEach((e,n)=>{const d=n-p*6,r=s?[0,0,100,0]:TL[n][i].map((v,q)=>mix(v,TL[n][i+1][q],f)),vis=s?d>-1&&d<2:r[0]>-r[2]&&r[0]<100&&r[1]<100&&r[1]>-r[3];e.style.visibility=vis?'visible':'hidden';e.style.left=r[0]+'%';e.style.top=s?`calc(${d*50}% + ${d*6}px)`:r[1]+'%';e.style.width=r[2]+'%';e.style.height=s?'calc(50% - 6px)':r[3]+'%';if(!vis)return;
 const[g,w,h]=fit($('canvas',e)),lt=e.classList.contains('lt'),pad=s?16:26,H=h-(s?$('div',e).offsetHeight+26:innerHeight<=640?60:texto(e,w));if(H<30||w<50)return;g.save();g.translate(pad,pad*.8);g.lineWidth=1.5;g.lineJoin='round';V[e.dataset.v](g,w-pad*2,H-pad*.8,T,lt?'#141518':INK,lt?'#141518':GOLD,lt?'#7f858f':DIM);g.restore()})}
const line=(g,w,f,c,lw=1.6,s=2)=>{g.beginPath();g.strokeStyle=c;g.lineWidth=lw;for(let x=0;x<=w;x+=s)x?g.lineTo(x,f(x)):g.moveTo(x,f(x));g.stroke()};
const dot=(g,x,y,r,c)=>{g.beginPath();g.fillStyle=c;g.arc(x,y,r,0,7);g.fill()};
const tri=q=>1-4*Math.abs(q-.5),saw=q=>1-2*q,sqr=q=>q<.5?1:-1;
const V={
 osc(g,w,h,T,I,A,D){const F=[tri,saw,sqr],N=['triângulo','serra','quadrada'],s=small(),n=h>(s?150:260)?3:1,z=h/n;for(let j=0;j<n;j++){const q=T/2.6+j,a=Math.floor(q)%3,b=(a+1)%3,m=sm((q%1-.6)/.4),y0=z*(j+(s?.62:.5));line(g,w,x=>{const u=(x/w*4+T*.15)%1;return y0-mix(F[a](u),F[b](u),m)*z*(s?.25:.3)},j?I:A,j?1.3:2.2);mono(g,13);g.fillStyle=D;g.fillText(tr(N[m>.5?b:a]),0,z*j+12)}},
 filt(g,w,h,T,I,A,D){const c=.5+.28*Math.sin(T*.8),y=x=>{const u=x/w,pk=Math.exp(-(((u-c)/.035)**2))*.22;return h*(.32-pk+(u>c?Math.min(.68,(u-c)*2.6):0))};g.lineWidth=1;g.strokeStyle=D;for(let x=0;x<w;x+=9){g.beginPath();g.moveTo(x,h);g.lineTo(x,Math.min(h,y(x)+6));g.stroke()}line(g,w,x=>Math.min(h,y(x)),A,2.4);dot(g,c*w,y(c*w),6,I);mono(g,13);g.fillStyle=I;g.fillText('cutoff',Math.min(w-52,c*w+12),12)},
 env(g,w,h,T,I,A,D){const X=[0,.16,.36,.7,1],Y=[1,.05,.45,.45,1],L=['ataque','decay','sustain','release'];const f=u=>{let k=0;while(k<3&&u>X[k+1])k++;return mix(Y[k],Y[k+1],Math.pow((u-X[k])/(X[k+1]-X[k]),.7))};const H=h-22;for(let k=1;k<4;k++){g.strokeStyle=D;g.lineWidth=1;g.setLineDash([3,5]);g.beginPath();g.moveTo(X[k]*w,0);g.lineTo(X[k]*w,H);g.stroke();g.setLineDash([])}line(g,w,x=>f(x/w)*H,A,2.4);const u=(T*.33)%1;dot(g,u*w,f(u)*H,6,I);mono(g,w<330?11:13);L.forEach((l,k)=>{g.fillStyle=u>=X[k]&&u<X[k+1]?I:D;g.fillText(w<240?l[0].toUpperCase():tr(l),X[k]*w+2,h-4)})},
 lfo(g,w,h,T,I,A,D){line(g,w,x=>h*.5-Math.sin(x/w*2*PI-T*1.4)*h*.32,D,1.2);line(g,w,x=>{const a=x/w*2*PI-T*1.4;return h*.5-Math.sin(a)*h*.32-Math.sin(x*.16+Math.cos(a)*5)*h*.13},A,2)},
 poly(g,w,h,T,I,A,D){const z=w/12;for(let i=0;i<12;i++){const a=cl(Math.sin(T*1.1-i*.42)*1.4),H=8+a*(h-12);g.strokeStyle=I;g.lineWidth=1.3;g.strokeRect(i*z+2,h-H,z-6,H);if(a>.5){g.fillStyle=A;g.fillRect(i*z+2,h-H,z-6,5)}}},
 grid(g,w,h,T,I,A,D,rows,cols,on,sp){const zw=w/cols,zh=h/rows,q=Math.floor(T*sp)%cols;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const s=on(r,c);g.lineWidth=1;if(s){g.fillStyle=c===q?A:D;g.fillRect(c*zw+2,r*zh+2,zw-4,zh-4)}else{g.strokeStyle=D;g.globalAlpha=c===q?1:.45;g.strokeRect(c*zw+2.5,r*zh+2.5,zw-5,zh-5);g.globalAlpha=1}}},
 seq(g,w,h,...a){V.grid(g,w,h,...a,small()?8:4,small()?8:16,small()?(r,c)=>(r*5+c*3)%7===0||(c+r)%5===0:(r,c)=>[0,3,1,2,0,1,3,2,0,2,1,3,2,0,3,1][c]===r,6)},
 arp(g,w,h,...a){V.grid(g,w,h,...a,5,8,(r,c)=>[4,3,2,1,0,1,2,3][c]===r,5)},
 drum(g,w,h,...a){const S=['x...x...x...x...','....x.......x...','x.x.x.x.x.x.x.x.','..............x.'];V.grid(g,w,h,...a,4,small()?8:16,(r,c)=>S[r][c]==='x',5)},
 swell(g,w,h,T,I,A,D){for(let j=0;j<9;j++){const b=.5+.5*Math.sin(T*.7),k=(j+1)/9;line(g,w,x=>{const u=x/w;return h*.9-Math.sin(PI*u)**2*h*.85*k*(.35+.65*b)-Math.sin(u*8+T+j*.4)*h*.02},j===8?A:D,j===8?2.2:1,4)}},
 names(g,w,h,T,I,A,D){const N=['WARM LEAD','DISCO ARP','ATMO PAD','808 BOOM','SHEEP SUB','TALK BASS','FUNK BASS','VALVE BASS','DIZZY BASS','HYPER BASS','POP BASS','WORSHIP SUB'],z=Math.min(58,h/3.2,w/7),q=T*.7,b=Math.floor(q),f=sm((q%1-.55)/.45);g.save();g.beginPath();g.rect(0,0,w,h);g.clip();g.font=`700 ${z*.86}px Archivo,sans-serif`;for(let k=-6;k<8;k++){const y=h/2+(k-f)*z,o=Math.abs(k-f);g.globalAlpha=cl(1-o*.2);g.fillStyle=o<.5?A:I;g.fillText(N[((b+k)%12+12)%12],0,y+z*.3)}g.restore();if(w>620)line(g,w*.5,x=>0,'transparent'),g.save(),g.translate(w*.5,0),V.swave(g,w*.5,h,T,A,D),g.restore()},
 swave(g,w,h,T,A,D){for(let j=0;j<7;j++)line(g,w,x=>{const u=x/w;return h*.5+Math.sin(u*9+T*.9+j*.35)*Math.cos(u*4-T*.5+j*.2)*h*.36*Math.sin(PI*u)},j===3?A:D,j===3?2.2:1,4)},
 echo(g,w,h,T,I,A,D){const n=5,u=(T*.6)%1.6;for(let j=0;j<n;j++){const x0=j/n*w,a=Math.pow(.66,j),hit=cl(1-Math.abs(u*n/1.2-j)*1.1);g.save();g.translate(x0,0);line(g,w/n-6,x=>h*.5-Math.sin(x*.55)*Math.exp(-x/(w/n)*2.6)*h*.45*a*(.6+.4*hit),hit>.3?A:j?D:I,2,1);g.restore()}},
 set(g,w,h,T,I,A,D){const R=['Abertura','Adoração','Ministração','Final'],K=['D','G','E','A'],n=h<120?3:4,z=h/n,q=Math.floor(T/1.8)%n;R.slice(0,n).forEach((r,i)=>{g.strokeStyle=D;g.lineWidth=1;g.beginPath();g.moveTo(0,(i+1)*z-1);g.lineTo(w,(i+1)*z-1);g.stroke();g.fillStyle=i===q?A:I;g.font=`${i===q?700:500} ${Math.min(20,z*.46,w/8)}px Archivo,sans-serif`;g.fillText(tr(r),i===q?14:0,i*z+z*.64);if(i===q)dot(g,4,i*z+z*.5,4,A);g.textAlign='right';g.fillText(K[i],w,i*z+z*.64);g.textAlign='left'})},
 tone(g,w,h,T,I,A,D){const N=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],R=Math.min(w,h)*.4,q=T/2,a=[2,7,4,9][Math.floor(q)%4],b=[2,7,4,9][(Math.floor(q)+1)%4],f=sm((q%1-.5)/.5);g.save();g.translate(w/2,h/2);N.forEach((n,i)=>{const t=i/12*2*PI-PI/2,o=(i===a?1-f:0)+(i===b?f:0),x=Math.cos(t)*R,y=Math.sin(t)*R,r=R*.21;g.beginPath();g.arc(x,y,r,0,7);g.strokeStyle=o>.1?A:D;g.stroke();if(o){g.globalAlpha=o;dot(g,x,y,r,A);g.globalAlpha=1}g.fillStyle=o>.5?'#141518':I;g.font=`600 ${Math.max(11,R*.15)}px Archivo,sans-serif`;g.textAlign='center';g.fillText(n,x,y+R*.05)});for(let j=0;j<5;j++){g.beginPath();g.globalAlpha=.7-j*.13;g.strokeStyle=A;g.arc(0,0,R*(.12+((T*.18+j/5)%1)*.52),0,7);g.stroke()}g.restore()},
 hits(g,w,h,T,I,A,D){const c=4,r=h>w*.6?4:2,zw=w/c,zh=h/r,q=Math.floor(T*4),S=[0,5,2,7,0,3,5,2];for(let i=0;i<c*r;i++){const on=S[q%8]===i,a=on?1-(T*4%1):0;g.strokeStyle=I;g.lineWidth=1.2;g.strokeRect((i%c)*zw+3,Math.floor(i/c)*zh+3,zw-6,zh-6);g.globalAlpha=a;g.fillStyle=A;g.fillRect((i%c)*zw+3,Math.floor(i/c)*zh+3,zw-6,zh-6);g.globalAlpha=1}},
 fade(g,w,h,T,I,A,D){const N=['Piano','Rhodes','Órgão','Cordas','Pad','Coro','Synth','Sinos'],z=w/8,H=h-26;N.forEach((n,i)=>{const x=z*(i+.5),v=.5+.42*Math.sin(T*.55+i*1.7),y=H*(1-v);g.strokeStyle=D;g.lineWidth=2;g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();g.strokeStyle=A;g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,H);g.stroke();const k=Math.min(17,z*.36);g.fillStyle=PN;g.strokeStyle=I;g.lineWidth=1.4;g.fillRect(x-k,y-6,k*2,12);g.strokeRect(x-k,y-6,k*2,12);g.fillStyle=I;g.textAlign='center';g.font=`500 ${Math.min(14,z*.3)}px Archivo,sans-serif`;g.fillText(tr(n),x,h-3)});g.textAlign='left'},
 metro(g,w,h,T,I,A,D){const a=Math.sin(T*PI*1.2)*.55,x=w/2,y=h*.96,R=h*.82;g.strokeStyle=D;g.beginPath();g.moveTo(x-h*.34,h);g.lineTo(x-h*.13,0);g.lineTo(x+h*.13,0);g.lineTo(x+h*.34,h);g.closePath();g.stroke();g.strokeStyle=A;g.lineWidth=2.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a)*R,y-Math.cos(a)*R);g.stroke();dot(g,x+Math.sin(a)*R*.68,y-Math.cos(a)*R*.68,8,I);const b=Math.floor(T*1.2)%4;for(let i=0;i<4;i++)dot(g,12+i*20,8,i===b?6:3.5,i===b?A:D)}
};

/* ================= Rolagem: uma rolada = um passo ================= */
let SC=[],stops=[],tw=null,dirty=true,ow='',lastW=0,lastDir=0,low=9e9,idle=0,finger=false;
const html=document.documentElement,FN={home,stage,vivo,ouv,mos,fin};
function measure(){stops=[];SC.forEach(s=>{const n=passos(s.e),y=s.e.offsetTop,r=s.e.offsetHeight-s.k.clientHeight;for(let i=0;i<=n;i++)stops.push(Math.round(y+(n?r*i/n:0)))});stops.push($('.plain').offsetTop)}
function go(y,ms=680){y=cl(y,0,html.scrollHeight-innerHeight);if(still||Math.abs(y-scrollY)<2){scrollTo(0,y);tw=null;return}tw={a:scrollY,b:y,t:performance.now(),ms}}
/* passo seguinte a partir do destino atual: nenhum comando se perde durante o giro */
function jump(dir){const y=tw?tw.b:scrollY,i=dir>0?stops.findIndex(s=>s>y+4):stops.findLastIndex(s=>s<y-4);if(i<0)return false;const n=dir>0?i:i+1;go(stops[i],view==='home'?(n===1?2300:680):n===1?1700:n===2?1200:680);return true}
/* na abertura da home, roladas a mais não contam: ela sempre para no primeiro instrumento */
let queue=0,chegou=-1e4;const abre=()=>view==='home'&&tw&&tw.b===stops[1]&&tw.a<tw.b;
const press=dir=>{if(dir>0&&queue>=0&&(abre()||performance.now()-chegou<250))return;if(!tw){jump(dir);return}const u=(performance.now()-tw.t)/tw.ms;queue=Math.sign(queue)===-dir?dir:cl(queue+dir,-2,2)};
/* um gesto = um passo. A inércia só decresce; quando a força volta a subir, é um gesto novo */
let phase='up',peak=0,buf=[],gT=0,carry=false;
addEventListener('wheel',e=>{if(e.ctrlKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 const now=performance.now(),a=Math.abs(e.deltaY)*(e.deltaMode?32:1),dir=Math.sign(e.deltaY),gap=now-lastW,end=stops[stops.length-1],y=scrollY,turned=dir!==lastDir;let g=false;lastW=now;lastDir=dir;
 if((gap>140&&!(a<4&&gap<400&&!turned))||turned){g=true;phase='up';buf=[a];peak=a}
 else{buf.push(a);if(buf.length>3)buf.shift();const m=[...buf].sort((x,y)=>x-y)[buf.length>>1];
  if(phase==='up'){peak=Math.max(peak,m);if(m<peak*.75){phase='down';low=m}else if(!tw&&now-gT>650&&m>=12)g=true}
  else{low=Math.min(low,m);if(m>low*1.6&&m>low+3){g=true;phase='up';peak=m;buf=[a]}}}
 const close=now-gT<220;if(g){carry=false;gT=now}
 if(!tw&&y>=end-2&&dir>0){if(carry)e.preventDefault();return}
 if(!tw&&y>end+2){if(y-a>end)return;e.preventDefault();carry=true;go(end,200);return}
 e.preventDefault();if(!g)return;carry=true;
 if(tw&&close)return;press(dir)},{passive:false});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const sp=e.key===' '&&!e.target.closest('a,button,summary'),d=e.key==='ArrowDown'||e.key==='ArrowRight'||e.key==='PageDown'||(sp&&!e.shiftKey)?1:e.key==='ArrowUp'||e.key==='ArrowLeft'||e.key==='PageUp'||(sp&&e.shiftKey)?-1:0;if(!d)return;const end=stops[stops.length-1];if(!tw&&(scrollY>end+2||(scrollY>=end-2&&d>0)))return;e.preventDefault();if(e.repeat&&tw)return;press(d)});
let ty=null,fired=false;
addEventListener('touchstart',e=>{finger=true;ty=e.touches.length===1?e.touches[0].clientY:null;fired=false},{passive:true});
for(const n of['touchend','touchcancel'])addEventListener(n,()=>{finger=false;ty=null},{passive:true});
addEventListener('touchmove',e=>{if(ty===null)return;if(held?.on||grab){if(e.cancelable)e.preventDefault();return}const d=ty-e.touches[0].clientY,end=stops[stops.length-1],y=scrollY;if(y>end+2||(y>=end-2&&d>0&&!fired))return;if(e.cancelable)e.preventDefault();if(!fired&&Math.abs(d)>24){fired=true;press(Math.sign(d))}},{passive:false});
/* barra de rolagem ou toque em notebook: ao parar, encaixa no passo mais próximo */
addEventListener('scroll',()=>{clearTimeout(idle);if(tw)return;idle=setTimeout(()=>{marca();const y=scrollY,end=stops[stops.length-1];if(finger||tw||y>=end)return;const n=stops.reduce((a,b)=>Math.abs(b-y)<Math.abs(a-y)?b:a);if(Math.abs(n-y)>3)go(n,420)},260)},{passive:true});
function loop(now){kick=0;if(tw){const u=cl((now-tw.t)/tw.ms),e=tw.ms>1000?sm(u):1-Math.pow(1-Math.pow(u,1.35),3);scrollTo(0,mix(tw.a,tw.b,e));kick=u>.6&&tw.ms<1000?Math.sin(PI*(u-.6)/.4)*Math.sign(tw.b-tw.a):0;if(u>=1){if(abre())chegou=now;tw=null;kick=0;dirty=true;marca()}if(queue&&u>=.8){const d=Math.sign(queue);queue-=d;if(!jump(d))queue=0}}
 const vh=innerHeight,k=innerWidth+'x'+vh,force=dirty||ow!==k;if(ow!==k||!stops.length)measure();dirty=false;ow=k;
 for(const s of SC){const r=s.e.getBoundingClientRect();if(r.bottom<=0||r.top>=vh){if(s.e.id==='ouv'&&playing)stopSound();continue}const n=passos(s.e);let p=cl(-r.top/(r.height-s.k.clientHeight));if(still&&n)p=Math.round(p*n)/n;if(force||p!==s.p||kick||((s.e.id==='mos'||s.e.id==='ouv'||s.e.id==='fin'||s.e.id==='vivo'||s.e.id==='home'||(s.e.id==='stage'&&G3[view]?.R))&&!still)){s.p=p;s.f(s.e,p,still?1:now/1000)}}
 $$('.more a').forEach(a=>{const lit=a.matches(':hover,:focus-visible');if(lit&&(!still||!a._l)){const[g,w,h]=fit($('.bg',a));campo(IDS.indexOf(a.dataset.m),g,w,h,still?1:now/1000,still?0:mx,still?0:my)}a._l=lit});
 for(const c of CAMPO){const r=c.getBoundingClientRect();if(r.bottom>0&&r.top<vh&&(force||!still)){const[g,w,h]=fit(c);campo(0,g,w,h,still?1:now/1000,still?0:mx,still?0:my)}}
 if(force)$$('.more a').forEach(a=>{const[g,w,h]=fit($('.ln',a)),n='card-'+a.dataset.m,F=w<430?cabe(n,w*.2,h*.36,w*.76,h*.56):cabe(n,w*.36,h*.16,w*.58,h*.7);pinta(g,n,F.cx,F.cy,F.k)});
 requestAnimationFrame(loop)}
/* ================= Página ================= */
const bar=$('#bar'),sol=()=>bar.classList.toggle('sol',scrollY>30);
addEventListener('scroll',sol,{passive:true});
const guarda=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}},pega=k=>{try{const v=sessionStorage.getItem(k);sessionStorage.removeItem(k);return v}catch{return null}};
/* topo de uma âncora: nas cenas é o passo exato; no fim da página, logo abaixo do menu */
function ancora(id){let e=null;try{e=id&&document.getElementById(decodeURIComponent(id))}catch{}if(!e)return null;return Math.round(e.getBoundingClientRect().top+scrollY)}
/* links da própria página rolam com a mesma suavidade dos passos */
addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button||a.target||a.hasAttribute('download'))return;const u=new URL(a.href);
 if(a.dataset.l){try{localStorage.setItem('aura-lang',a.dataset.l)}catch{}if(a.hasAttribute('aria-current')){e.preventDefault();return}/* o outro idioma abre no mesmo passo */const i=stops.findIndex(s=>Math.abs(s-scrollY)<6);guarda('aura-passo',i);return}
 if(u.origin!==location.origin||u.pathname!==location.pathname)return;
 const y=u.hash.length>1?ancora(u.hash.slice(1)):0;if(y===null)return;e.preventDefault();history.pushState({y},'',u.hash||location.pathname);queue=0;go(y,1000);if(u.hash){const t=document.getElementById(u.hash.slice(1));if(t&&!t.classList.contains('anc')){t.tabIndex=-1;t.focus({preventScroll:true})}}});
addEventListener('popstate',e=>{const y=e.state?.y??ancora(location.hash.slice(1))??0;tw=null;scrollTo(0,y);dirty=true});
/* voltar do navegador e recarregar devolvem o ponto em que a pessoa estava. Ao recarregar, o navegador perde o que é gravado no pagehide: por isso o ponto também é gravado a cada parada da rolagem */
const marca=()=>{try{history.replaceState({y:scrollY},'')}catch{}};addEventListener('pagehide',()=>{marca();stopSound()});
if('scrollRestoration'in history)history.scrollRestoration='manual';
/* instaladores: destaca o do sistema de quem visita; no celular, avisa */
{const ua=navigator.userAgent,touch=/Android|iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),plat=(navigator.userAgentData?.platform||navigator.platform||'')+' '+ua,os=touch?'':/Win/.test(plat)?'win':/Mac/.test(plat)?'mac':'',n=$('#mobile-note');
 if(n&&touch)n.hidden=false;if(os)$(`.dl[data-os=${os}]`)?.classList.add('rec')}
for(const n of view==='home'?['capa-home',...IDS.map(i=>'card-'+i)]:P[view]?['capa-'+view]:[])foto(n);
const CAMPO=$$('.campo');if(view==='home')GL('keys');else if(P[view])$('#stage canvas').after(GL(view));
SC=$$('.pin').map(e=>({e,k:$('.stick',e),f:FN[e.id],p:-1}));
wireSound();wireFin();wireTela();
/* Apoie: copiar a chave Pix */
$$('[data-copy]').forEach(b=>b.onclick=async()=>{const k=$('#pix-key'),m=$('#pix-msg');try{await navigator.clipboard.writeText(k.textContent);m.textContent=b.dataset.ok}catch{const r=document.createRange();r.selectNodeContents(k);const s=getSelection();s.removeAllRanges();s.addRange(r);let ok=false;try{ok=document.execCommand('copy')}catch{}m.textContent=ok?b.dataset.ok:b.dataset.no}});
const nx=$('#next'),hr=$('#hear');if(nx)nx.onclick=()=>jump(1);if(hr)hr.onclick=()=>go($('#ouv').offsetTop,1100);
function chega(){measure();const nav=performance.getEntriesByType('navigation')[0]?.type,passo=pega('aura-passo'),volta=nav&&nav!=='navigate'?history.state?.y:null,y=passo!==null&&passo>=0?stops[passo]:volta??ancora(location.hash.slice(1));if(y!=null)scrollTo(0,y);html.classList.remove('vai');sol();dirty=true}
chega();document.fonts?.ready.then(()=>{const y=ancora(location.hash.slice(1)),junto=y!==null&&Math.abs(y-scrollY)<innerHeight;measure();if(junto&&!tw)scrollTo(0,y);dirty=true});
requestAnimationFrame(loop);

