import fs from 'fs';
const wasm=fs.readFileSync('/home/claude/ledixplugins.github.io/firmware/aura-keys/teste/felucca.wasm');
export async function boot(faders=[0,0,0,0]){
  const {instance}=await WebAssembly.instantiate(wasm,{});const ex=instance.exports;ex._initialize();ex.web_nor_erase();
  ex.web_smk_wheel(0,535);ex.web_smk_wheel(1,615);for(let i=0;i<4;i++)ex.web_smk_fader(i,faders[i]);ex.web_boot();
  const sr=ex.web_sample_rate();let now=0;const L=[],R=[],frames=[];let lastD=-1,fb=null;
  const q=[];
  const S={ex,sr,q,at(t,f){q.push([t,f])},
    btn(t,...ids){const m=ids.reduce((a,b)=>a|(1<<b),0)>>>0;q.push([t,()=>ex.web_smk_buttons(m)])},
    key(t,k,d,v=100){q.push([t,()=>{ex.web_smk_key(k,v);S.K[k]=v}]);q.push([t+d,()=>{ex.web_smk_key(k,0);S.K[k]=0}])},
    pad(t,p,v=110,d=.08){q.push([t,()=>{ex.web_smk_pad(p,v);S.P[p]=v}]);q.push([t+d,()=>{ex.web_smk_pad(p,0);S.P[p]=0}])},
    enc(t,e,n){q.push([t,()=>{ex.web_smk_enc(e,n);S.E[e]+=n}])},
    K:new Array(37).fill(0),P:new Array(16).fill(0),E:new Array(8).fill(0),
    run(T,fps=30){ // continue from now to T; returns audio + frames of this part
      q.sort((a,b)=>a[0]-b[0]);const t0=now/sr;const A=[],B=[],F=[];let nf=0;
      while(now/sr<T){while(q.length&&q[0][0]<=now/sr)q.shift()[1]();
        ex.web_render(128);A.push(new Float32Array(ex.memory.buffer,ex.web_out_l(),128).slice());B.push(new Float32Array(ex.memory.buffer,ex.web_out_r(),128).slice());now+=128;
        if((now/sr-t0)*fps>=nf){const d=ex.web_screen_draws();if(d!==lastD){lastD=d;fb=Buffer.from(new Uint8Array(ex.memory.buffer,ex.web_screen(),115200).slice())}
          F.push({fb,pads:Array.from(new Uint32Array(ex.memory.buffer,ex.web_smk_pad_rgb(),16)),leds:ex.web_smk_leds(),k:S.K.slice(),p:S.P.slice(),e:S.E.slice()});nf++}
      }return {A,B,F,t0}}};
  return S}
export function wav(path,sr,A,B){const n=A.length*128,b=Buffer.alloc(44+n*8);b.write('RIFF',0);b.writeUInt32LE(36+n*8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(3,20);b.writeUInt16LE(2,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*8,28);b.writeUInt16LE(8,32);b.writeUInt16LE(32,34);b.write('data',36);b.writeUInt32LE(n*8,40);let o=44;for(let i=0;i<A.length;i++)for(let j=0;j<128;j++){b.writeFloatLE(A[i][j],o);b.writeFloatLE(B[i][j],o+4);o+=8}fs.writeFileSync(path,b)}
export function ppm(path,fb){const o=Buffer.alloc(240*240*3);for(let i=0;i<57600;i++){const v=(fb[i*2]<<8)|fb[i*2+1];o[i*3]=((v>>11)&31)*255/31;o[i*3+1]=((v>>5)&63)*255/63;o[i*3+2]=(v&31)*255/31}fs.writeFileSync(path,Buffer.concat([Buffer.from('P6 240 240 255\n'),o]))}
export const rms=(A,a=0,b=1e9)=>{let s=0,n=0,p=0;for(let i=a;i<Math.min(b,A.length);i++)for(const x of A[i]){s+=x*x;n++;p=Math.max(p,Math.abs(x))}return [20*Math.log10(Math.sqrt(s/n)+1e-9),p]};
