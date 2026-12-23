// Caracteriza PL-001 em 7e6afd7. Sucesso reproduz os problemas da referência.
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const Lab = require('../praticlab/engine.js');
const js = fs.readFileSync(__dirname+'/../praticlab/praticlab.js','utf8');
function trecho(de, ate) {
  const i=js.indexOf('  function '+de+'('), j=js.indexOf(ate,i+1);
  assert(i>=0 && j>i, 'Revisar extração de '+de);
  return js.slice(i,j);
}
const fonte = [
  trecho('hear','  function msg('),
  trecho('input','  function start('),
  trecho('start',"  ['lesson','root','direction']"),
  trecho('analyse','  async function enableAudio(')
].join('\n');
function bancada(source='audio') {
  const noop=()=>{};
  const ctx={
    currentTime:0,sampleRate:48000,
    createChannelSplitter:()=>({connect:noop}),
    createAnalyser:()=>({getFloatTimeDomainData:buf=>{
      const fim=Math.round(b.ms*48);
      for(let i=0;i<buf.length;i++) {
        const t=(fim-buf.length+i)/48000;
        buf[i]=b.volume(t)*Math.sin(2*Math.PI*110*t);
      }
    }})
  };
  const b={
    ctx,Lab,source,ms:0,stream:true,src:{connect:noop,disconnect:noop},frame:0,
    analyser:null,split:null,blockedUntil:0,run:null,completed:false,index:0,
    seq:Lab.exercise(0,'third').seq,mode:'learn',loop:false,click:true,
    attempts:0,correct:0,emitidos:[],recebidos:[],sons:[],fila:[],
    $:k=>({hidden:true,value:k==='gate'?.005:0}),
    audio:()=>ctx,sound:(m,t,d)=>b.sons.push([m,t,d]),performance:{now:()=>b.ms},
    requestAnimationFrame:f=>{b.frameFn=f;return 1},
    draw:noop,refresh:noop,playUI:noop,msg:noop,meter:noop,
    isThird:()=>true,bpm:()=>60,setInterval:f=>{b.pump=f;return 1},
    setTimeout:(fn,d)=>{b.fila.push([b.ms+d,fn]);return 1}
  };
  b.Lab={...Lab,tracker:()=>{
    const real=Lab.tracker();
    return (...args)=>{const m=real(...args);if(m!==null)b.emitidos.push([m,b.ms]);return m};
  }};
  vm.runInNewContext(fonte,b);
  return b;
}
function captura(ouvir,volume) {
  const b=bancada();
  b.input=m=>b.recebidos.push([m,b.ms]);
  b.volume=volume;
  if(ouvir)b.hear({midi:45});
  b.analyse();
  for(b.ms=0;b.ms<=1500;b.ms+=30)b.frameFn(b.ms);
  return {detector:b.emitidos,exercicio:b.recebidos};
}
const la=t=>t<.30?0:.18;
const casos={
  semGuia:captura(false,la),
  comGuia:captura(true,la),
  tardia:captura(true,t=>t<.90?0:.18),
  doisAtaques:captura(false,t=>t<.30?0:t<.60?.18:t<.90?.03:.18),
  comPausa:captura(false,t=>t<.30?0:t<.60?.18:t<.90?0:.18)
};
console.log(JSON.stringify(casos,null,2));
assert.deepEqual(Object.values(casos).map(r=>r.exercicio.length),[1,0,1,1,2]);
assert.equal(casos.comGuia.detector[0][0],45);
assert(casos.comGuia.detector[0][1]<850);
function evoluir(source,atraso) {
  const b=bancada(source);
  b.mode='pace';b.start();
  // Quatro pulsos de preparação a partir de 90 ms. Primeiro alvo em 4090 ms.
  for(let ms=0;ms<=4090+atraso;ms+=5) {
    b.ms=ms;b.ctx.currentTime=ms/1000;
    if(ms%25===0)b.pump();
    const atual=b.fila.filter(([t])=>t<=ms+1e-6);
    b.fila=b.fila.filter(([t])=>t>ms+1e-6);
    atual.forEach(([,fn])=>fn());
  }
  assert.equal(b.index,0);
  assert(b.run.started);
  b.input(64);
  return {source,atraso,acertos:b.correct,vozes:b.sons.filter(([,t,d])=>Math.abs(t-4.09)<.001&&d>1).map(x=>x[0])};
}
const ritmos=[evoluir('audio',100),evoluir('audio',3500),evoluir('midi',100)];
console.log(ritmos);
assert.deepEqual(ritmos.map(x=>x.acertos),[1,1,1]);
assert.deepEqual(ritmos.map(x=>x.vozes),[[],[],[48,55,60]]);
console.log('Comportamento original reproduzido. Sem interface física ou saída acústica.');
