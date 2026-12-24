'use strict';
// Auditoria REV-001. Só vetores numéricos em memória. Sem reprodução ou arquivos de áudio.
const path = require('node:path');
const assert = require('node:assert/strict');
if (!process.argv[2] || !process.argv[3]) throw Error('Passe caminhos de PL-002/praticlab e PL-003/praticlab, nessa ordem.');
const Lab = require(path.resolve(process.argv[2], 'engine.js'));
const Guitar = require(path.resolve(process.argv[3], 'guitar.js'));
const sin = (hz,t)=>Math.sin(2*Math.PI*hz*t);
const cases=[
  ['controle 110 Hz', [45], t=>.13*sin(110,t)],
  ['pulso 110 Hz 45 ms', [], t=>t<.045?.13*sin(110,t):0],
  ['120 Hz sem guitarra', [], t=>.012*sin(120,t)],
  ['180 Hz sem guitarra', [], t=>.012*sin(180,t)],
  ['duas fontes 220+329,63 Hz', [], t=>.08*(sin(220,t)+sin(329.63,t))],
  ['duas fontes 220+330 Hz', [], t=>.08*(sin(220,t)+sin(330,t))],
  ['dois tons próximos 110+112 Hz', [45],t=>.075*(sin(110,t)+.95*sin(112,t))],
  ['trêmolo contínuo', [45], t=>.1*(1+.86*sin(8,t))*sin(110,t)],
  ['vibrato ±30 cents', [45], t=>.1*Math.sin(2*Math.PI*110*t+.32*sin(6,t))],
  ['vibrato ±60 cents', [45], t=>.1*Math.sin(2*Math.PI*110*t+.64*sin(6,t))],
  ['2 ataques, 25 ms de pausa', [45,45], t=>t>=.25&&t<.275?0:.1*sin(110,t)],
  ['2 ataques, 100 ms de pausa', [45,45], t=>t>=.25&&t<.35?0:.1*sin(110,t)],
  ['110 Hz depois ruído', [45], t=>t<.25?.13*sin(110,t):.04*random()]
];
let seed;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed/2147483648)-1}
function trial(fn,rate,newer,hopMs){
 seed=5;
 const size=Math.ceil(rate*(newer?0.048:0.04)),win=new Float32Array(size);
 const samples=Float32Array.from({length:rate*.8},(_,i)=>fn(i/rate));
 const detect=Lab.detector(rate),track=Lab.tracker(true),listen=Guitar.create(rate);
 const out=[];let last=null,seen=new Set();
 for(let step=1;step*hopMs<800;step++){
   const time=step*hopMs,end=Math.round(time*rate/1000);
   win.fill(0);win.set(samples.subarray(Math.max(0,end-size),end),Math.max(0,size-end));
   let midi;
   if(newer){
     const result=listen(win,time,.005);
     midi=result.event?.midi;
     last=result.quiet?null:result.stable?.midi;
   }else{
     const rms=Math.sqrt(win.reduce((s,x)=>s+x*x,0)/size),quiet=rms<.005;
     const p=quiet?null:detect(win);last=p?.midi;
     midi=track(p,quiet,time,rms);
   }
   if(last!=null)seen.add(last);
   if(midi!=null)out.push(midi);
 }
 return {out,last,seen};
}
for(const rate of [44100,48000]){
 const report=[];
 for(const [name,expected,fn] of cases){
   const row={caso:name,esperado:expected.join(',')||'∅'};
   for(const [profile,modern,hop] of [['PL-002',false,1000/60],['PL-003',true,10],['PL-003/60',true,1000/60],['PL-003/30',true,1000/30]]){
     const {out,last,seen}=trial(fn,rate,modern,hop);
     if(name.startsWith('controle'))assert.deepEqual(out,expected);
     row[profile]=(out.join(',')||'∅')+(name.includes('ruído')?' / '+(last??'∅'):name.includes('pulso')?' / '+([...seen].join(',')||'∅'):'');
   }
   report.push(row);
 }
 console.log(rate);console.table(report);
}
