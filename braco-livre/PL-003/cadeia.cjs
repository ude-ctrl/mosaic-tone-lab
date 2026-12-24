'use strict';
// No physical IO. Exercise the actual capture processor, listener, UI diagnostics
// and scoring functions, using a simulated USB channel and minimal UI doubles.
const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const js=f=>fs.readFileSync(__dirname+'/../praticlab/'+f+'.js','utf8');
const Lab=require('../praticlab/engine.js'),Guitar=require('../praticlab/guitar.js');
const main=js('praticlab');
const slice=(a,b)=>main.slice(main.indexOf('  function '+a+'('),main.indexOf('  function '+b+'('));
const noop=()=>{};
const node=()=>({disconnect:noop,connect:noop});
const element=()=>({style:{setProperty:noop},classList:{add:noop,remove:noop},dataset:{},
    hidden:false,append:noop,focus:noop,open:false,showModal(){this.open=true},close(){this.open=false}});
const panel={},$=id=>panel[id]??=element();
$('gate').value='.005';$('channel').options=[{},{}];
let stopped=false,receiver,processor;
const track={getSettings:()=>({channelCount:2,deviceId:'usb'}),stop:()=>{stopped=true}};
const context={sampleRate:48000,currentTime:0,resume:async()=>{},createChannelSplitter:node,
 createMediaStreamSource:node,audioWorklet:{addModule:async()=>{}}};
const document={addEventListener:noop,createElement:element,querySelectorAll:()=>[],
 querySelector:q=>q==='dialog[open]'?$('overlay').open:{firstChild:element()}};
const score={correct:0,total:0,index:0,streak:0,mode:'learn',done:false,run:null,repeat:false,
 seq:Lab.exercise(9,'penta').seq,game:()=>false,buttons:()=>Array.from({length:12},element),
 msg:noop,refresh:noop,flash:noop,label:n=>n.letter+n.octave,target:()=>score.seq[score.index]};
const box=vm.createContext(Object.assign(score,{Lab,Guitar,$,document,window:document,
 navigator:{mediaDevices:{getUserMedia:async()=>({getTracks:()=>[track],getAudioTracks:()=>[track]}),
 enumerateDevices:async()=>[{kind:'audioinput',deviceId:'usb',label:'USB'}]}},
 Option:class{},AudioWorkletProcessor:class{constructor(){this.port={postMessage:data=>receiver({data})}}},
 registerProcessor:(id,C)=>{processor=new C()},
 AudioWorkletNode:class{constructor(){this.port={close:noop,set onmessage(cb){receiver=cb}}}connect(){}disconnect(){}},
 sampleRate:48000,currentFrame:0,noop,context}));
vm.runInContext([js('diagnostics'),js('devices'),js('capture'),slice('judge','finish'),slice('input','start'),
 'installDevices({$,input,stop:noop,msg:noop,audio:()=>context,update:noop})'].join('\n'),box);
function inject(note,ms,amp=.14){
 const start=box.currentFrame;
 while(box.currentFrame-start<48*ms){
  const signal=Float32Array.from({length:128},(_,i)=>note?amp*Math.sin(2*Math.PI*440*2**((note-69)/12)*(box.currentFrame+i)/48000):0);
  context.currentTime=box.currentFrame/48000;processor.process([[signal]]);box.currentFrame+=128;
 }
}
async function run(){
 $('connect').onclick();await $('allow').onclick();
 assert(receiver);$('calibrate').onclick();inject(0,2150);assert.match($('floor').textContent,/Limiar/);
 for(const n of [40,45,50,55,59,64]){inject(n,250);inject(0,150)}
 assert.equal($('countStrings').textContent,'6 / 6');assert.equal(score.total,0);
 $('close').onclick();inject(0,300);assert.equal(score.total,0);
 inject(45,550);assert.deepEqual([score.correct,score.total,score.index],[1,1,1]);
 inject(0,150);inject(45,250);assert.deepEqual([score.correct,score.total,score.index],[1,2,1]);
 inject(0,150);inject(48,200);assert.deepEqual([score.correct,score.total,score.index],[2,3,2]);
 inject(0,150);assert.equal($('actual').textContent,Lab.name(48));
 $('off').onclick();assert(stopped);assert.equal(receiver,null);
 console.log('Simulação aprovada · calibração, seis cordas sem pontuar, silêncio, acerto, erro, recuperação, último evento e desligamento.');
}
run().catch(e=>{console.error(e);process.exitCode=1});
