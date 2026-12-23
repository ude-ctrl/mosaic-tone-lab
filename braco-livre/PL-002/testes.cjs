'use strict';
const assert=require('node:assert/strict');
const Lab=require('../praticlab/engine.js');
const Tabs=require('../praticlab/tab.js');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const x=Tabs.parse(Tabs.demo);
assert.deepEqual(x.parts.map(p=>[p.title,p.seq.length]),[['Intro',8],['Solo',9]]);
assert.equal(x.total,17);assert(x.symbols);
assert.deepEqual(Tabs.parse(Tabs.demo,4).parts.map(p=>p.seq.length),[4,4,4,4,1]);
const t=['e|--12--15-','B|---------','G|---------','D|---------','A|-0-------','E|---------'].join('\n');
assert.deepEqual(Tabs.parse(t).parts[0].seq.map(n=>n.midi),[45,76,79]);
assert.throws(()=>Tabs.parse(t.replace('B|---------','B|--5------')),/simultâneas/);
assert.throws(()=>Tabs.parse('Am C Dm E'),/acordes/);
assert.throws(()=>Tabs.parse(t.slice(0,12)),/seis linhas/);
assert.throws(()=>Tabs.parse(t.replace('15','25')),/24/);
function play(samples,rate,fast){
 const size=fast?Math.ceil(rate*.040):rate>48000?4096:2048;
 const detect=Lab.detector(rate),track=Lab.tracker(fast),events=[];
 const every=fast?1:2;
 for(let i=0;i*rate/60<samples.length;i+=every){
   const end=Math.round(i*rate/60),buf=new Float32Array(size);
   buf.set(samples.subarray(Math.max(0,end-size),end),Math.max(0,size-end));
   const rms=Math.sqrt(buf.reduce((s,v)=>s+v*v,0)/size);
   const quiet=rms<.005;
   const m=track(quiet?null:detect(buf),quiet,i*1000/60,rms);
   if(m!==null)events.push([m,Math.round(i*1000/60)]);
 }
 return events;
}
const synth=(rate,m,seconds=.3)=>Float32Array.from({length:rate*seconds},(_,i)=>{
 const v=2*Math.PI*440*2**((m-69)/12)*i/rate;
 return .12*Math.sin(v)+.07*Math.sin(2*v)+.015*Math.sin(3*v)
});
const median=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
const times=[[],[]];
for(const rate of [44100,48000,96000]){
 for(let m=40;m<=88;m++){
   const input=synth(rate,m);
   for(const fast of [false,true]){
     const result=play(input,rate,fast);
     assert.deepEqual(result.map(e=>e[0]),[m],JSON.stringify({rate,m,fast,result}));
     if(m<=84)times[+fast].push(result[0][1]);
   }
 }
 const input=new Float32Array(rate);
 input.set(synth(rate,45,.22));input.set(synth(rate,45,.22),rate*.3);
 input.set(synth(rate,48,.2),rate*.52);input.set(synth(rate,50,.2),rate*.72);
 assert.deepEqual(play(input,rate,true).map(e=>e[0]),[45,45,48,50]);
 assert.equal(play(new Float32Array(rate),rate,true).length,0);
}
console.log('Sintéticos · medianas em ms (cadência anterior / atual)',times.map(median));
if(process.argv.includes('--v20')){
 const html=fs.readFileSync(__dirname+'/../upload/Braco_Livre_V20.html','utf8');
 const banks=JSON.parse(html.split('id="sample-banks">')[1].split('</script>')[0]);
 const ms=[[],[]],miss=[],extra=[];
 for(const bank of ['electric_guitar_clean','acoustic_guitar_nylon']){
   for(const [note,data] of Object.entries(banks[bank])){
     const raw=execFileSync('ffmpeg',['-loglevel','error','-i','pipe:0','-t','0.6','-ar','44100','-ac','1','-f','f32le','pipe:1'],{input:Buffer.from(data,'base64')});
     const input=new Float32Array(raw.buffer,raw.byteOffset,raw.length/4);
     for(const fast of [false,true]){
       if(!fast&&+note>84)continue;
       const result=play(input,44100,fast);
       if(result[0]?.[0]!==+note)miss.push([bank,note,fast,result]);
       else if(+note<=84)ms[+fast].push(result[0][1]);
       if(result.length>1)extra.push([bank,note,fast,JSON.stringify(result)]);
     }
   }
 }
 console.log('V20 · primeira leitura correta até MIDI 84',ms.map(a=>a.length),'medianas (ms)',ms.map(median),{miss,extra});
}
