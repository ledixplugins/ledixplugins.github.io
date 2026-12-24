import {boot} from './emu.mjs';import fs from 'fs';
const s=await boot(),P=6,T=12,B={SCALE:8,CHORD:9,EFX:14};
const tap=(t,b)=>{s.btn(t,B[b]);s.btn(t+.15)};
tap(2.5,'SCALE');                              // start and end on OSC
tap(P+2.1,'SCALE');                            // MIX
for(let i=0;i<30;i++){s.enc(P+4.1+i*.05,7,1);s.enc(P+5.8+i*.05,7,-1)}   // K8 up and back
tap(P+7.7,'CHORD');tap(P+9.6,'EFX');tap(P+11.5,'SCALE');
// four chords, 3 s each: a held root and a right-hand figure
const ch=[[9,[21,24,28]],[5,[21,24,29]],[0,[19,24,28]],[7,[19,23,26]]],fig=[0,1,2,1,0,2,1,2];
ch.forEach(([r,u],c)=>{s.key(P+c*3+.02,r,2.75,100);fig.forEach((g,i)=>s.key(P+c*3+.02+i*.375,u[g],.26,90))});
s.run(P,30);const r=s.run(P+T,30);
const uniq=[],D=r.F.slice(0,360).map(f=>{let i=uniq.findIndex(u=>u.equals(f.fb));if(i<0){i=uniq.length;uniq.push(f.fb)}return{k:f.k,p:f.p,e:f.e,pads:f.pads,s:i}});
fs.writeFileSync('w.json',JSON.stringify(D));fs.writeFileSync('wb.bin',Buffer.concat(uniq));console.log(D.length,uniq.length,D[0].s,D[359].s,D.map(d=>d.s).join(' ').slice(0,900),D[0].e,D[359].e)
