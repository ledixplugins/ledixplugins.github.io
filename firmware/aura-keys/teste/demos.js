/* "Ouça tocando": frases curtas tocadas no próprio firmware do teclado virtual (as teclas, os pads e os knobs se mexem de verdade).
   Qualquer tecla do visitante, ou outro botão, interrompe a frase. */
(()=>{
const box=document.getElementById("demos"),s=.125;let T=[],vivo=null,solta=[];
const at=(t,f)=>T.push(setTimeout(f,t*1000));
const key=(t,k,d,v=100)=>{at(t,()=>{AK.keyEl[k]?.classList.add("dn");AK.send({type:"key",k,vel:v})});at(t+d,()=>up(k))};
const up=k=>{AK.keyEl[k]?.classList.remove("dn");AK.send({type:"key",k,vel:0})};
const pad=(t,p,v=100,d=.06)=>{at(t,()=>AK.PSET[p](v));at(t+d,()=>AK.PSET[p](0))};
const btn=(t,m)=>at(t,()=>AK.send({type:"buttons",mask:m}));
const tap=(t,b)=>{btn(t,1<<b);btn(t+.1,0)};
const bank=(t,p)=>{btn(t,1<<12);pad(t+.08,p);btn(t+.2,0)};          // PATCH + pad
const enc=(t,e,n)=>at(t,()=>AK.send({type:"enc",e,n}));
const base=(b,r)=>{for(let e=0;e<8;e++)key(b+e*2*s,e%4==3?r+12:r,s*1.5,e%2?90:114)};
const bate=t=>{for(let q=0;q<16;q+=2)pad(t+q*s,2,q%4?64:92,.05);for(const q of[0,4,8,12])pad(t+q*s+.004,0,116,.05);for(const q of[4,12])pad(t+q*s+.008,1,116,.05)};
const D={
 bass(){bank(0,0);pad(.4,13);[2,10,7,9].forEach((r,i)=>base(.8+i*2,r));key(8.8,2,1.4,118);return 10.4},
 lead(){bank(0,0);pad(.4,7);[[[0,6,21],[6,2,19],[8,4,17],[12,4,14]],[[0,6,22],[6,2,21],[8,7,17]],[[0,3,19],[3,3,22],[6,2,26],[8,6,24],[14,2,22]],[[0,4,21],[4,4,25],[8,12,26]]].forEach((m,b)=>m.forEach(([q,d,k])=>key(.8+b*2+q*s,k,d*s*.95,106)));return 9.6},
 filt(){bank(0,0);pad(.4,9);tap(.55,12);const F=[0,0,12,0,0,10,0,12,0,0,12,0,15,12,10,7];for(let b=0;b<4;b++)for(let q=0;q<16;q++)key(1+b*2+q*s,2+F[q],s*.8,q%4?84:112);for(let i=0;i<20;i++)enc(.7+i*.02,7,-4);for(let i=0;i<62;i++)enc(1.05+i*.066,7,1);for(let i=0;i<30;i++)enc(5.4+i*.045,7,-1);for(let i=0;i<30;i++)enc(7+i*.045,7,1);return 9.3},
 pad(){bank(0,5);key(.6,2,.3);bank(3.4,0);pad(3.8,7);[[0,4,21],[4,2,26],[6,6,24],[12,4,21],[16,6,22],[22,2,21],[24,10,17]].forEach(([q,d,k])=>key(4.4+q*s*1.4,k,d*s*1.3,92));const f=11.4;bank(f,5);key(f+.6,2,.2);bank(f+1.1,0);return f+1.6},
 kit(){bank(0,0);pad(.4,13);bank(.8,6);[2,10,7,9].forEach((r,i)=>{base(1.4+i*2,r);bate(1.4+i*2)});pad(9.4,0,118);pad(9.41,7,104);bank(10.4,0);return 10.8},
 arp(){bank(0,0);pad(.4,9);tap(.6,6);[[14,17,21],[10,14,17],[7,10,14],[9,13,16]].forEach((c,i)=>c.forEach(k=>key(1+i*2,k,1.93)));tap(9.3,6);return 9.6}};
// o que cada frase precisa desfazer se for interrompida
const FIM={arp(){tap(.02,6)},pad(){if(D.t<11.4&&D.t>.6){bank(.02,5);key(.5,2,.2);bank(1,0)}else if(D.t>=11.4&&D.t<12)bank(.5,0)},kit(){bank(.02,0)}};
function para(){if(!vivo)return 0;const n=vivo;T.forEach(clearTimeout);T=[];D.t=(performance.now()-D.t0)/1000;for(let k=0;k<37;k++)if(AK.keyEl[k]?.classList.contains("dn"))up(k);for(let p=0;p<16;p++)AK.PSET[p](0);AK.send({type:"buttons",mask:0});
 box.querySelector(`[data-demo=${n}]`).setAttribute("aria-pressed","false");vivo=null;const f=FIM[n];if(f&&!(n==="arp"&&(D.t<.6||D.t>9.3))){f();return n==="pad"?1400:300}return 60}
box.addEventListener("click",e=>{const b=e.target.closest("[data-demo]");if(!b||!window.AK)return;const n=b.dataset.demo,era=vivo;const w=para();if(era===n)return;
 b.setAttribute("aria-pressed","true");vivo=n;D.t0=performance.now()+w;setTimeout(()=>{if(vivo!==n)return;D.t0=performance.now();const t=D[n]();at(t,()=>{b.setAttribute("aria-pressed","false");vivo=null;T=[]})},w)});
document.getElementById("stage").addEventListener("pointerdown",()=>para(),true);
addEventListener("keydown",e=>{if(!e.repeat&&/^[a-z]$/i.test(e.key)&&!e.ctrlKey&&!e.metaKey)para()},true);
addEventListener("aura-on",()=>setTimeout(()=>{box.classList.remove("off");box.querySelectorAll("button").forEach(b=>b.disabled=false)},4300));
})();
