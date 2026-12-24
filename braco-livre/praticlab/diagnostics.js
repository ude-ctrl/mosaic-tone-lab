'use strict';
function diagnostics($){
  const strings=[40,45,50,55,59,64],letters=['E2','A2','D3','G3','B3','E4'];
  let calibration=null,marked=new Set(),clipUntil=-1,displayAt=-Infinity,threshold=null,history=[];
  const boxes=strings.map((m,i)=>{
    const b=document.createElement('div');
    b.title=(6-i)+'ª corda · '+Lab.name(m);
    b.textContent=letters[i];$('openStrings').append(b);return b;
  });
  function reset(){
    history=[];marked.clear();$('heard').textContent='Aguardando a primeira nota.';
    $('countStrings').textContent='0 / 6';
    boxes.forEach((el,i)=>{el.textContent=letters[i];el.className=''});
  }
  function cancel(){
    if(calibration)$('calText').textContent='Medição cancelada.';
    calibration=null;$('calibrate').disabled=false;
  }
  function clear(){
    cancel();reset();clipUntil=-1;threshold=null;displayAt=-Infinity;
    $('calText').textContent='Abafe as cordas por 2 segundos ao medir.';
    $('floor').textContent='';$('volume').textContent='—';
  }
  $('calibrate').onclick=()=>{
    calibration={start:null,values:[]};
    $('calText').textContent='Medindo o ruído… Mantenha as cordas abafadas.';
    $('calibrate').disabled=true;
  };
  $('resetStrings').onclick=reset;
  $('gate').onchange=()=>{threshold=null;$('floor').textContent='';cancel();$('calText').textContent='Sensibilidade manual ativa.'};
  const gate=()=>threshold??Number($('gate').value);
  function sample(r,now){
    if(calibration){
      const c=calibration;c.start??=now;c.values.push(r.rms);
      if(now-c.start>=2000){
        cancel();
        const floor=c.values.sort((a,b)=>a-b)[Math.floor(c.values.length*.92)];
        if(floor>.012||c.values.length<20){
          $('calText').textContent='Ruído alto ou poucas leituras. Confira o canal e repita em silêncio.';
        }else{
          threshold=Math.max(.0012,3*floor);
          $('floor').textContent='Limiar medido · '+Math.round(20*Math.log10(threshold))+' dBFS';
          $('calText').textContent='Ruído medido. Toque as cordas soltas uma a uma.';
          reset();
        }
      }
    }
    if(r.peak>.989)clipUntil=now+650;
    const event=r.event;
    if(event&&!calibration){
      const m=event.midi,i=strings.indexOf(m);
      if(i>=0){
        marked.add(m);boxes[i].className='matched';boxes[i].textContent='✓ '+letters[i];
        $('countStrings').textContent=marked.size+' / 6';
      }
      history.push(Lab.name(m));if(history.length>6)history.shift();
      $('heard').textContent=history.join('   ·   ');
    }
    if(now-displayAt<65&&!event)return;
    displayAt=now;
    const note=r.stable,db=Math.round(20*Math.log10(Math.max(r.rms,1e-6)));
    $('volume').textContent=db<=-95?'Sem sinal':db+' dBFS';
    $('reading').textContent=now<clipUntil?'Pico alto · reduza o ganho':calibration?'Medindo ruído':r.quiet?(r.rms>.0002?'Abaixo do limiar':'Sem sinal'):note?'Nota estável':'Aguardando estabilidade';
    $('pitch').textContent=note&&!r.quiet&&!calibration?Lab.name(note.midi)+' · '+(note.cents>=0?'+':'')+note.cents+' ¢':'—';
    const value=Math.max(0,Math.min(100,(db+70)*100/70))+'%';
    $('level').style.width=value;$('signal').style.setProperty('--amp',value);
  }
  return {sample,clear,cancel,gate};
}
