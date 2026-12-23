// Gera uma cópia portátil em stdout. --teste usa entradas simuladas e exibe o resultado.
const fs=require('node:fs');
const read=path=>fs.readFileSync(__dirname+'/../praticlab/'+path,'utf8');
let html=read('index.html')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,path)=>'<style>'+read(path)+'</style>')
  .replace(/<script src="([^"]+)"><\/script>/g,(_,path)=>'<script>'+read(path)+'</script>')
  .replace('<a id="catalogLink" href="../../#/timbres">Tone Lab</a>',
    '<select aria-label="Timbres do Tone Lab" id="catalogLink" style="width:160px;height:34px;margin:0"><option value="">Tone Lab · timbres</option></select>');
const presets=JSON.parse(read('../../data/site-catalog-v0.1.json')).presets.map(({name,role,amp})=>({name,role,amp}));
function timbres(items){
  const select=document.getElementById('catalogLink'),info=document.getElementById('preset');
  items.forEach(p=>select.add(new Option(p.name+' · '+p.role,p.name)));
  select.onchange=()=>{
    const p=items[select.selectedIndex-1];
    info.hidden=!p;
    info.firstElementChild.textContent=p?[p.name,p.role,'Amp '+p.amp].join(' · '):'';
  };
}
html=html.replace('</body>',()=>'<script>('+timbres.toString()+')('+JSON.stringify(presets).replaceAll('<','\\u003c')+')</script></body>');
if(process.argv.includes('--teste')){
  html=html.replace('<body>','<body><script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){}}})</script>');
  html=html.replace('</body>',()=>'<script>('+test.toString()+')().catch(e=>{console.error("FALHOU "+e);document.title="FALHOU "+e})</script></body>');
}
process.stdout.write(html);
async function test(){
  const $=id=>document.getElementById(id),q=s=>document.querySelector(s);
  const wait=n=>new Promise(r=>setTimeout(r,n));
  const check=(ok,label)=>{if(!ok)throw Error(label);console.error('OK '+label)};
  let signal=0,ended=false,denied=false;
  const node=()=>({connect(){},disconnect(){}});
  class Audio {
    get currentTime(){return performance.now()/1000}
    get sampleRate(){return 44100}
    async resume(){}
    createMediaStreamSource(){return node()}
    createChannelSplitter(){return node()}
    createAnalyser(){return {...node(),getFloatTimeDomainData(buf){
      for(let i=0;i<buf.length;i++)buf[i]=.2*Math.sin(i*signal*2*Math.PI/44100)
    }}}
    createGain(){return {...node(),gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}}}
    createOscillator(){return {...node(),frequency:{},start(){},stop(){}}}
  }
  window.AudioContext=Audio;
  const track={getSettings:()=>({deviceId:'guitar',channelCount:2}),stop(){ended=true}};
  Object.defineProperty(navigator,'mediaDevices',{value:{
    async getUserMedia(){if(denied)throw {name:'NotAllowedError'};return {getTracks:()=>[track],getAudioTracks:()=>[track]}},
    async enumerateDevices(){return [{deviceId:'guitar',label:'Teste guitarra',kind:'audioinput'}]}
  }});
  const port={name:'Teste',id:'midi',state:'connected',async open(){},async close(){}};
  const midi={inputs:new Map([['midi',port]])};
  Object.defineProperty(navigator,'requestMIDIAccess',{value:async()=>midi});
  const click=id=>$(id).click(),text=id=>$(id).textContent;
  $('root').value='9';$('lesson').value='penta';$('direction').value='up';click('reset');
  $('catalogLink').value='MU CLEAN';$('catalogLink').onchange();
  check($('catalogLink').options.length===41&&text('preset').includes('Fd65Dk'),'catálogo portátil');
  check(document.documentElement.scrollWidth<=innerWidth,'largura');
  for(let i=0;i<12;i++)q('.dot.active').click();
  check(text('score')==='12 acertos em 12'&&text('clue')==='Sequência concluída','Aprender');
  q('[data-mode=game]').click();
  for(let i=0;i<8;i++)q('.dot').click();
  check(text('clue')==='Desafio concluído'&&$('steps').children.length===8,'Desafio');
  q('[data-mode=learn]').click();
  click('connect');q('[data-input=midi]').click();click('allow');await wait(80);
  check(text('connection')==='MIDI conectado','MIDI');
  const send=data=>port.onmidimessage({data});
  send([144,45,100]);click('close');send([144,45,0]);send([128,45,100]);send([176,45,100]);
  check(text('score')==='0 acertos','filtro de comandos e painel');
  send([145,45,70]);check(text('score')==='1 acerto em 1','Note On');
  port.state='disconnected';midi.onstatechange();
  check(!port.onmidimessage&&text('source')==='Braço virtual','desconexão');
  click('reset');click('connect');q('[data-input=audio]').click();denied=true;click('allow');await wait(30);
  check(text('notice').includes('negado'),'permissão recusada');
  denied=false;click('allow');await wait(60);
  check(text('connection')==='Áudio conectado'&&$('devices').value==='guitar','áudio');
  click('close');await wait(950);signal=110;await wait(410);
  check(text('score')==='1 acerto em 1','Lá2 sustentado');
  click('connect');click('off');click('close');check(ended,'liberou áudio');
  q('[data-mode=pace]').click();$('bpm').value=180;click('play');
  await wait(1550);q('.dot.active').click();await wait(330);
  check(text('score')==='1 acerto em 1'&&text('pos')==='2 / 12','treino com contagem');
  click('play');click('connect');
  check($('panel').getBoundingClientRect().right<=innerWidth,'largura do painel');
  console.error('PASSOU');document.title='PASSOU';
}
