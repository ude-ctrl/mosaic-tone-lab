'use strict';
function installDevices({$,input,stop,msg,audio,update}){
  let ctx,source='',tab='audio',stream,analyser,frame,access,port,src,split,epoch=0,working=false;
  function refresh(){update(source)}
  // A entrada não é ligada à saída e os dados de execução não são gravados.
  const notice=s=>$('notice').textContent=s;
  function setDevices(...rows){$('devices').textContent='';$('devices').append(...rows)}
  function meter(label,note,value){
    $('actual').textContent=note.split(' · ')[0];
    $('signal').style.setProperty('--amp',Math.min(100,value*100)+'%');
    $('reading').textContent=label;$('pitch').textContent=note;
    $('level').style.width=Math.min(100,Math.max(0,value*100))+'%';
  }
  function clean(){
    if(frame)cancelAnimationFrame(frame);
    if(src)src.disconnect();
    if(split)split.disconnect();
    if(analyser)analyser.disconnect();
    if(stream)stream.getTracks().forEach(t=>{t.onended=null;t.stop()});
    if(port){port.onmidimessage=null;try{port.close().catch(()=>{})}catch{}}
    if(access)access.onstatechange=null;
    port=stream=src=split=access=frame=analyser=null;
    source='';$('off').hidden=true;meter('Aguardando sinal','—',0);
  }
  function busy(v){working=v;$('allow').disabled=v;$('devices').disabled=v||!source;$('channel').disabled=v}
  function disconnect(reason='Entrada desligada.'){
    epoch++;clean();busy(false);
    setDevices(new Option('Autorize para listar entradas',''));
    $('allow').textContent=tab==='audio'?'Ativar áudio':'Ativar MIDI';
    $('allow').hidden=false;notice(reason);msg(reason);refresh();
  }
  function choose(which){
    if((working||source||access)&&tab!==which)disconnect();
    tab=which;
    document.querySelectorAll('[data-input]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.input===tab)));
    $('audioFields').hidden=tab!=='audio';
    $('how').textContent=tab==='audio'?'Conecte a interface USB ou use o microfone. Na MOSAIC, desligue Loopback. Use fones, som limpo e uma nota por vez.':'Conecte um teclado ou controlador que transmita notas MIDI. Uma pedaleira que troca presets pode enviar apenas comandos.';
    $('allow').textContent=tab==='audio'?'Ativar áudio':'Ativar MIDI';
    if(!source&&!working)notice('');
  }
  function analyse(){
    if(frame)cancelAnimationFrame(frame);
    if(split)split.disconnect();
    if(analyser)analyser.disconnect();
    const rate=ctx.sampleRate;
    analyser=ctx.createAnalyser();analyser.fftSize=rate>96000?8192:rate>48000?4096:2048;
    split=ctx.createChannelSplitter(2);src.disconnect();src.connect(split);
    split.connect(analyser,Number($('channel').value));
    const buffer=new Float32Array(analyser.fftSize),buf=buffer.subarray(-Math.ceil(rate*.040));
    const detect=Lab.detector(rate),attack=Lab.tracker(true);
    let prev=-100;
    function tick(now){
      if(!stream)return;
      frame=requestAnimationFrame(tick);
      if(now-prev<9)return;
      prev=now;
      analyser.getFloatTimeDomainData(buffer);
      let rms=0;for(const v of buf)rms+=v*v;
      rms=Math.sqrt(rms/buf.length);
      const quiet=rms<Number($('gate').value),p=quiet?null:detect(buf);
      const note=attack(p,quiet,now,rms);
      const display=p?Lab.name(p.midi)+' · '+(p.cents>=0?'+':'')+p.cents+' ¢':'—';
      meter(quiet?'Sem sinal':p?'Nota detectada':'Sinal indefinido',display,Math.sqrt(rms)*2.6);
      if(note!==null)input(note);
    }
    frame=requestAnimationFrame(tick);
  }
  async function enableAudio(id=''){
    if(!navigator.mediaDevices?.getUserMedia){notice('Áudio indisponível. Abra diretamente no Chrome ou Edge em HTTPS ou localhost.');return}
    clean();refresh();const token=++epoch;busy(true);notice('Autorize o acesso à entrada de áudio no navegador.');
    try{
      const ac=ctx=audio();await ac.resume();
      if(token!==epoch)return;
      const s=await navigator.mediaDevices.getUserMedia({audio:{
        ...(id?{deviceId:{exact:id}}:{}),channelCount:{ideal:2},
        echoCancellation:false,autoGainControl:false,noiseSuppression:false
      },video:false});
      if(token!==epoch){s.getTracks().forEach(t=>t.stop());return}
      stream=s;
      const track=s.getAudioTracks()[0],info=track.getSettings?track.getSettings():{};
      track.onended=()=>{if(token===epoch)disconnect('A entrada de áudio foi desconectada.')};
      const devices=await navigator.mediaDevices.enumerateDevices();
      if(token!==epoch)return;
      const inputs=devices.filter(d=>d.kind==='audioinput');
      setDevices(...inputs.map((d,i)=>new Option(d.label||'Entrada '+(i+1),d.deviceId)));
      if(inputs.some(d=>d.deviceId===info.deviceId))$('devices').value=info.deviceId;
      $('channel').value='0';$('channel').options[1].disabled=info.channelCount===1;
      src=ac.createMediaStreamSource(s);analyse();source='audio';$('off').hidden=false;
      $('allow').hidden=true;busy(false);refresh();
      notice('Toque uma nota. Confira o nível e feche esta janela para treinar.');msg('Áudio ativo. Toque o alvo.');
    }catch(err){
      if(token!==epoch)return;
      disconnect(err.name==='NotAllowedError'?'Acesso negado. Libere o microfone nas permissões do site.':err.name==='NotFoundError'?'Entrada não encontrada. Confira o cabo e tente novamente.':'Falha na entrada. Confira o dispositivo, permissões e outros aplicativos.');
    }
  }
  function midiPorts(){
    if(!access)return;
    const items=[...access.inputs.values()].filter(p=>p.state!=='disconnected');
    const id=$('devices').value;
    setDevices(...items.map((p,i)=>new Option(p.name||'MIDI '+(i+1),p.id)));
    $('devices').disabled=!items.length;
    if(items.some(p=>p.id===id))$('devices').value=id;
    const p=access.inputs.get($('devices').value);
    if(p===port&&p)return;
    if(port){port.onmidimessage=null;port.close().catch(()=>{})}
    port=p||null;source='';refresh();
    if(!p){disconnect('Nenhuma entrada MIDI disponível. Conecte um controlador e tente de novo.');return}
    source='midi';refresh();$('allow').hidden=true;$('off').hidden=false;
    p.onmidimessage=ev=>{
      const m=Lab.midiNote(ev.data);
      if(m===null||p!==port)return;
      meter('Nota MIDI '+m,Lab.name(m),ev.data[2]/127);input(m);
    };
    p.open().catch(()=>{if(p===port)disconnect('Não foi possível abrir a porta MIDI.')});
    notice('Toque uma tecla. Confira a nota e feche esta janela para treinar.');msg('MIDI ativo. Toque o alvo.');
  }
  async function enableMidi(){
    if(!navigator.requestMIDIAccess){notice('MIDI indisponível neste navegador. Use Chrome ou Edge no computador, ou escolha Áudio.');return}
    clean();refresh();const token=++epoch;busy(true);notice('Autorize a entrada MIDI no navegador.');
    try{
      const midi=await navigator.requestMIDIAccess({sysex:false});
      if(token!==epoch)return;
      access=midi;busy(false);$('off').hidden=false;access.onstatechange=midiPorts;midiPorts();
    }catch(err){if(token===epoch)disconnect('MIDI indisponível. Confira as permissões do site e o dispositivo.')}
  }
  $('connect').onclick=()=>{
    stop();refresh();$('overlay').showModal();choose(source||tab);$('close').focus();
  };
  function close(){
    if(working||(!source&&access))disconnect('Entrada cancelada.');
    $('overlay').close();$('connect').focus();
  }
  $('close').onclick=close;
  $('overlay').oncancel=e=>{e.preventDefault();close()};
  $('off').onclick=()=>disconnect();
  document.querySelectorAll('[data-input]').forEach(b=>b.onclick=()=>choose(b.dataset.input));
  $('allow').onclick=()=>tab==='audio'?enableAudio():enableMidi();
  $('devices').onchange=()=>tab==='audio'?enableAudio($('devices').value):midiPorts();
  $('channel').onchange=()=>{if(stream&&source==='audio')analyse()};

  function leave(){
    stop();if(source||access||working)disconnect('Entrada desligada ao sair. Reconecte para tocar.');
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()});
  window.addEventListener('pagehide',leave);
}
