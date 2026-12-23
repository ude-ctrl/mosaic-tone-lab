'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const icons={
    play:'M7 4l12 8-12 8Z',stop:'M5 5h14v14H5Z',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
    metro:'M9 3h6l5 18H4ZM11 16l8-12M7 16h10',bolt:'M13 2L4 14h7l-1 8 10-13h-8Z',
    plug:'M9 3v6m6-6v6M5 9h14M7 9v4a5 5 0 0010 0V9m-5 9v4',
    swap:'M3 8h17l-4-4M21 16H4l4 4',prev:'M6 5v14M18 5L9 12l9 7Z',
    next:'M18 5v14M6 5l9 7-9 7Z',reset:'M4 4v6h6M4 10a8 8 0 118 10',
    loop:'M3 10V8a3 3 0 013-3h14l-3-3m3 3-3 3M21 14v2a3 3 0 01-3 3H4l3 3m-3-3 3-3',
    volume:'M3 9v6h4l5 4V5L7 9ZM16 8a6 6 0 010 8M19 5a10 10 0 010 14',
    wave:'M2 11v2m4-7v12m4-16v20m4-15v10m4-13v16m4-10v4',
    keys:'M2 4h20v16H2ZM6 4v8h2V4m8 0v8h2V4M7 12v8m10-8v8M12 4v16'
  };
  function icon(el,key){
    el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="'+(['play','stop'].includes(key)?'currentColor':'none')+'"><path d="'+icons[key]+'"/></svg>';
  }
  document.querySelectorAll('[data-icon]').forEach(el=>icon(el,el.dataset.icon));
  const read=(key,def)=>{try{return JSON.parse(localStorage.getItem('pl.'+key))??def}catch{return def}};
  const save=(key,val)=>{try{localStorage.setItem('pl.'+key,JSON.stringify(val))}catch{}};
  const params=new URLSearchParams(location.search);
  const preset=params.get('timbre');
  if(preset){
    $('preset').hidden=false;
    $('preset').firstElementChild.textContent='Tone Lab · '+preset.slice(0,80);
    if(params.has('id')&&$('catalogLink').tagName==='A')$('catalogLink').href='../../#/timbre/'+encodeURIComponent(params.get('id'));
  }
  Lab.notes.forEach((note,i)=>$('root').add(new Option(note,i)));
  const prefs=read('prefs',{});
  function restore(key,fallback){$(key).value=prefs[key]??fallback;if($(key).selectedIndex<0)$(key).value=fallback}
  restore('root',9);restore('lesson','penta');restore('direction','up');
  $('bpm').value=Math.min(180,Math.max(40,Number(prefs.bpm)||60));
  const bpm=()=>Math.min(180,Math.max(40,Math.round(+$('bpm').value||60)));
  function remember(){save('prefs',{root:$('root').value,lesson:$('lesson').value,direction:$('direction').value,bpm:bpm()})}
  let mode='learn',exercise,seq,index,correct,attempts,completed,showDegrees=false,loop=false,click=true;
  let ctx,run=null,voices=new Set(),blockedUntil=0;
  let source='',tab='audio',stream,analyser,frame,access,port,src,split,epoch=0,working=false;
  const isThird=()=>$('lesson').value==='third';
  const recordKey=()=>$('root').value+'_'+$('lesson').value;
  const best=()=>read('records',{})[recordKey()]||0;
  function audio(){
    const A=window.AudioContext||window.webkitAudioContext;
    if(!A)throw Error('Áudio indisponível');
    if(!ctx)ctx=new A({latencyHint:'interactive'});
    if(ctx.state==='suspended')ctx.resume().catch(()=>msg('Ative o som no navegador.'));
    return ctx;
  }
  function sound(midi,at,seconds,level=.13,type='triangle'){
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.frequency.value=440*2**((midi-69)/12);osc.type=type;
    gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(level,at+.008);
    gain.gain.exponentialRampToValueAtTime(.0001,at+seconds);
    osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+seconds+.015);
    voices.add(osc);osc.onended=()=>{voices.delete(osc);gain.disconnect()};
  }
  function hear(n){
    try{const ac=audio();sound(n.midi,ac.currentTime,.87);blockedUntil=performance.now()+850}
    catch{msg('O som não iniciou. Confira o navegador.')}
  }
  function msg(s){$('message').textContent=s}
  const pressed=(id,v)=>$(id).setAttribute('aria-pressed',String(v));
  function playUI(){
    const p=$('play');icon(p.querySelector('i'),run?'stop':'play');
    p.querySelector('span').textContent=run?'Parar':mode==='pace'?'Iniciar treino':mode==='game'?'Novo desafio':'Ouvir sequência';
  }
  function stop(){
    if(run){clearInterval(run.timer);run.timers.forEach(clearTimeout);run=null}
    for(const o of voices){try{o.stop()}catch{}}
    voices.clear();playUI();
  }
  function scramble(notes){
    const items=[];
    while(items.length<8){
      let deck=notes.slice();
      while(deck.length&&items.length<8){
        const choices=deck.filter(n=>!items.length||n.midi!==items[items.length-1].midi);
        if(!choices.length)break;
        const picked=choices[Math.floor(Math.random()*choices.length)];
        items.push(picked);deck.splice(deck.indexOf(picked),1);
      }
    }
    return items;
  }
  function setup(){
    stop();
    const game=mode==='game';
    $('direction').disabled=game;
    $('prev').disabled=$('next').disabled=$('loop').disabled=$('click').disabled=game;
    ['slower','faster','bpm'].forEach(id=>$(id).disabled=game);
    exercise=Lab.exercise(+$('root').value,$('lesson').value,$('direction').value);
    seq=game?scramble(exercise.shape):exercise.seq;
    index=correct=attempts=0;completed=false;
    document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
    $('explain').textContent=game?'Encontre oito alvos em ordem aleatória. Cada primeira tentativa certa vale um ponto. Se errar, veja a posição sugerida e tente o próximo alvo. A barra indica o avanço na rodada.':
      mode==='pace'?'Depois de quatro batidas de preparação, toque uma nota por pulso ou uma terça por compasso. O exercício conta as alturas certas durante cada alvo. A precisão em milissegundos depende de calibração futura. Selecione Repetir para continuar.':
      'Siga o círculo dourado. Toque a nota no braço virtual ou conecte um instrumento. O estudo espera por você. Em Terças dos acordes, identifique a terça de cada acorde da progressão. Use Ouvir sequência como demonstração.';
    $('clue').textContent='';draw();refresh();
    msg(game?'Recorde neste exercício · '+best()+'/8':mode==='pace'?'Inicie o treino para acompanhar o pulso.':'Toque a nota em destaque.');
    remember();
  }
  function draw(){
    const {start,end,all}=exercise;
    const count=end-start+1,cols='repeat('+count+',minmax(0,1fr))';
    const neck=$('neck');neck.textContent='';
    if(neck.previousElementSibling.classList.contains('fnums'))neck.previousElementSibling.remove();
    const nums=document.createElement('div');nums.className='fnums';nums.style.gridTemplateColumns=cols;
    const strings=document.createElement('div');strings.className='strings';
    for(const label of ['E','B','G','D','A','E']){const s=document.createElement('span');s.textContent=label;strings.append(s)}
    const wood=document.createElement('div');wood.className='wood';wood.style.gridTemplateColumns=cols;
    for(let i=0;i<count;i++){
      const f=start+i;const num=document.createElement('span');num.textContent=f;nums.append(num);
      if(i){const div=document.createElement('i');div.className='fret';div.style.left=i/count*100+'%';if(f===1)div.style.width='6px';wood.append(div)}
      if([3,5,7,9,12,15,17,19,21].includes(f)){
        for(const y of (f===12?[33.33,66.67]:[50])){
          const dot=document.createElement('i');dot.className='inlay';dot.style.left=(i+.5)/count*100+'%';dot.style.top=y+'%';wood.append(dot);
        }
      }
    }
    for(let s=0;s<6;s++){
      const line=document.createElement('i');line.className='wire';line.style.top=(s+.5)*100/6+'%';line.style.height=(1+s*.46)+'px';wood.append(line);
    }
    for(const n of all){
      const b=document.createElement('button');b.className='dot'+(n.degree==='1'?' root':'')+(n.extra?' extra':'');
      b.dataset.key=n.s+'-'+n.f;b.style.gridColumn=n.f-start+1;b.style.gridRow=n.s+1;b.textContent=showDegrees?n.degree:n.letter;
      b.title=n.note+n.octave+' · '+(n.s+1)+'ª corda · casa '+n.f;b.setAttribute('aria-label',b.title);
      b.onclick=()=>{if(!run||mode==='pace')hear(n);input(n.midi,b)};
      wood.append(b);
    }
    neck.before(nums);neck.append(strings,wood);
    $('steps').textContent='';
    seq.forEach((n,i)=>{
      const b=document.createElement('button');b.textContent=mode==='game'?'?':isThird()?n.chord:n.letter;
      b.disabled=mode==='game';b.title='Passo '+(i+1);b.onclick=()=>seek(i);
      $('steps').append(b);
    });
  }
  function refresh(){
    const n=seq[index],game=mode==='game';
    const k=n.s+'-'+n.f;
    document.querySelectorAll('.dot').forEach(b=>b.classList.toggle('active',!completed&&!game&&b.dataset.key===k));
    [...$('steps').children].forEach((b,i)=>{
      b.classList.toggle('now',i===index&&!completed);
      b.classList.toggle('done',(i<index||completed)&&!b.classList.contains('wrong'));
      if(game&& (i<index||completed))b.textContent=seq[i].letter;
    });
    const rail=$('steps'),button=rail.children[index];
    if(button.offsetLeft-rail.offsetLeft<rail.scrollLeft||button.offsetLeft-rail.offsetLeft+button.offsetWidth>rail.scrollLeft+rail.clientWidth)
      rail.scrollLeft=button.offsetLeft-rail.offsetLeft-rail.clientWidth/2;
    $('pos').textContent=(index+1)+' / '+seq.length;
    $('target').textContent=completed?'✓':game&&isThird()?n.chord:n.letter+n.octave;
    $('listen').disabled=completed||!!run;
    $('task').textContent=completed?'Resultado':game?'Desafio · '+(index+1)+' de 8':isThird()?'Terça de '+n.chord:'Próxima nota · '+n.note+n.octave;
    $('clue').textContent=completed?(game?'Desafio concluído':'Sequência concluída'):game?(isThird()?'Toque a terça de '+n.chord:'Encontre '+n.note+n.octave):
      (n.s+1)+'ª corda · '+(n.f===0?'corda solta':'casa '+n.f);
    $('tip').textContent=completed?(game?'Seu recorde é '+best()+'/8. Inicie outro desafio.':'Recomece ou escolha outro exercício.'):
      game?(isThird()?'Vale qualquer oitava.':'Encontre a nota na oitava indicada.'):isThird()?'A terça de '+n.chord+' é '+n.note+'. Conte quatro tempos.':
      n.degree==='1'?'Esta é a tônica. Use-a como referência.':'Grau '+n.degree+' em '+Lab.notes[+$('root').value]+'. '+(n.s===0?'A 1ª corda é a mais aguda.':'');
    $('progress').style.width=(completed?100:index*100/seq.length)+'%';
    $('score').textContent=game?correct+' / 8 pontos':correct+' '+(correct===1?'acerto':'acertos')+(attempts?' em '+attempts:'');
    $('source').textContent=source==='audio'?'Áudio · USB / mic':source==='midi'?'Entrada MIDI':'Braço virtual';
    $('connection').textContent=source==='audio'?'Áudio conectado':source==='midi'?'MIDI conectado':'Conectar instrumento';
    $('connect').classList.toggle('live',!!source);
  }
  function seek(i){
    if(mode==='game')return;
    stop();completed=false;index=(i+seq.length)%seq.length;correct=attempts=0;
    refresh();hear(seq[index]);msg('Pratique a partir de '+seq[index].note+'.');
  }
  function input(m,button=null){
    if(!$('overlay').hidden||completed||(run&&mode!=='pace'))return;
    if(mode==='pace'&&(!run||!run.started||run.hit))return;
    const n=seq[index],anyOctave=mode==='game'&&isThird();
    const ok=anyOctave?(m-n.midi)%12===0:m===n.midi;
    if(button){
      const cl=ok?'hit':'miss';button.classList.add(cl);setTimeout(()=>button.classList.remove(cl),280);
    }
    attempts++;if(ok)correct++;
    const heard=ok?n.note+(n.octave+(m-n.midi)/12):Lab.name(m);
    msg(ok?'Acertou · '+heard:'Você tocou '+heard+'. O alvo era '+n.note+n.octave+' ('+(n.s+1)+'ª, casa '+n.f+').');
    if(mode==='pace'){run.hit=true;if(!ok)$('steps').children[index].classList.add('wrong');refresh();return}
    if(mode==='game'&&!ok)$('steps').children[index].classList.add('wrong');
    if(ok||mode==='game'){
      if(index+1<seq.length)index++;
      else if(loop&&mode==='learn'){index=0;msg('Volta completa. Continue!')}
      else{
        completed=true;
        if(mode==='game'){
          const records=read('records',{});records[recordKey()]=Math.max(best(),correct);save('records',records);
        }
        if(ok)msg('Muito bem! '+correct+' de '+attempts+' tentativas.');
      }
    }
    refresh();
  }
  function start(){
    if(run){stop();refresh();msg('Reprodução interrompida.');return}
    if(mode==='game'){setup();return}
    let ac;
    try{ac=audio()}catch{msg('O navegador não conseguiu iniciar o áudio.');return}
    if(completed||mode==='pace')index=0;
    completed=false;correct=attempts=0;draw();
    const r=run={next:ac.currentTime+.09,beat:mode==='pace'?-4:0,idx:index,timers:new Set(),started:false,hit:false};
    const beats=isThird()?4:1;
    const ui=(t,fn)=>{
      const id=setTimeout(()=>{r.timers.delete(id);if(run===r)fn()},Math.max(0,1000*(t-ac.currentTime)));
      r.timers.add(id);
    };
    function pump(){
      if(run!==r)return;
      if(r.next<ac.currentTime-.15)r.next=ac.currentTime+.06;
      while(r.next<ac.currentTime+.1){
        const t=r.next,bt=r.beat,i=r.idx,d=60/bpm();
        if(bt>=0&&i>=seq.length&&!loop){
          clearInterval(r.timer);
          ui(t,()=>{
            if(mode==='pace'&&!r.hit){attempts++;$('steps').children[index].classList.add('wrong')}
            run=null;playUI();
            if(mode==='pace'){completed=true;msg('Treino finalizado · '+correct+' de '+attempts+' notas.')}
            else{index=0;msg('Sua vez. Comece em '+seq[0].note+'.')}
            refresh();
          });return;
        }
        if(bt<0){
          sound(84,t,.065,.08,'sine');ui(t,()=>msg('Prepare-se · '+(-bt)));
        }else{
          if(i>=seq.length){r.idx=0;continue}
          if(click)sound(bt%4===0?89:82,t,.045,.055,'sine');
          if(bt%beats===0){
            const n=seq[i];
            if(mode==='learn')sound(n.midi,t,Math.min(2.8,d*beats*.94));
            if(isThird()&&source!=='audio'){
              const base=n.midi-(n.degree==='1'?3:4)-12;
              for(const m of [base,base+7,base+12])sound(m,t,d*3.6,.05,'sine');
            }
            ui(t,()=>{
              if(mode==='pace'&&r.started&&!r.hit){attempts++;$('steps').children[index].classList.add('wrong');msg('Tente a próxima nota.')}
              if(i===0&&r.started)draw();
              if(!r.started)msg(mode==='pace'?'Toque no pulso.':'Ouça e siga o destaque.');
              r.started=true;r.hit=false;index=i;refresh();
            });
          }
          if((bt+1)%beats===0)r.idx++;
        }
        r.beat++;r.next+=d;
      }
    }
    playUI();refresh();r.timer=setInterval(pump,25);pump();
  }
  ['lesson','root','direction'].forEach(id=>$(id).onchange=()=>{
    if(id==='lesson'&&isThird()){$('root').value=0;$('direction').value='up'}
    setup();
  });
  $('bpm').onchange=()=>{$('bpm').value=bpm();remember()};
  for(const [id,delta] of [['slower',-5],['faster',5]])$(id).onclick=()=>{$('bpm').value=bpm()+delta;$('bpm').onchange()};
  $('reset').onclick=setup;$('prev').onclick=()=>seek(index-1);$('next').onclick=()=>seek(index+1);
  $('listen').onclick=()=>hear(seq[index]);$('play').onclick=start;
  $('loop').onclick=()=>pressed('loop',loop=!loop);$('click').onclick=()=>pressed('click',click=!click);
  $('labels').onclick=()=>{showDegrees=!showDegrees;$('labels').querySelector('span').textContent=showDegrees?'Mostrar notas':'Mostrar graus';
    const missed=[...$('steps').children].map(b=>b.classList.contains('wrong'));
    draw();missed.forEach((v,i)=>{if(v)$('steps').children[i].classList.add('wrong')});refresh()};
  document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;setup()});
  $('clear').onclick=()=>{if(confirm('Apagar os recordes dos desafios neste navegador?')){save('records',{});setup()}};
  // A entrada não é ligada à saída e os dados de execução não são gravados.
  const notice=s=>$('notice').textContent=s;
  function setDevices(...rows){$('devices').textContent='';$('devices').append(...rows)}
  function meter(label,note,value){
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
    const buf=new Float32Array(analyser.fftSize);
    const detect=Lab.detector(rate),attack=Lab.tracker();
    let prev=-100;
    function tick(now){
      if(!stream)return;
      frame=requestAnimationFrame(tick);
      if(now-prev<22)return;
      prev=now;
      analyser.getFloatTimeDomainData(buf);
      let rms=0;for(const v of buf)rms+=v*v;
      rms=Math.sqrt(rms/buf.length);
      const quiet=rms<Number($('gate').value),p=quiet?null:detect(buf);
      const note=attack(p,quiet,now);
      const display=p?Lab.name(p.midi)+' · '+(p.cents>=0?'+':'')+p.cents+' ¢':'—';
      meter(quiet?'Sem sinal':p?'Nota detectada':'Sinal indefinido',display,Math.sqrt(rms)*2.6);
      if(note!==null&&now>blockedUntil)input(note);
    }
    frame=requestAnimationFrame(tick);
  }
  async function enableAudio(id=''){
    if(!navigator.mediaDevices?.getUserMedia){notice('Áudio indisponível. Abra diretamente no Chrome ou Edge em HTTPS ou localhost.');return}
    clean();refresh();const token=++epoch;busy(true);notice('Autorize o acesso à entrada de áudio no navegador.');
    try{
      const ac=audio();await ac.resume();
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
    stop();refresh();$('overlay').hidden=false;choose(source||tab);$('close').focus();
  };
  function close(){
    if(working||(!source&&access))disconnect('Entrada cancelada.');
    $('overlay').hidden=true;$('connect').focus();
  }
  $('close').onclick=close;
  $('overlay').onclick=e=>{if(e.target===$('overlay'))close()};
  $('off').onclick=()=>disconnect();
  document.querySelectorAll('[data-input]').forEach(b=>b.onclick=()=>choose(b.dataset.input));
  $('allow').onclick=()=>tab==='audio'?enableAudio():enableMidi();
  $('devices').onchange=()=>tab==='audio'?enableAudio($('devices').value):midiPorts();
  $('channel').onchange=()=>{if(stream&&source==='audio')analyse()};
  document.addEventListener('keydown',e=>{
    if(!$('overlay').hidden){
      if(e.key==='Escape')close();
      if(e.key==='Tab'){
        const list=[...$('panel').querySelectorAll('button,select')].filter(n=>!n.disabled&&n.offsetWidth);
        const first=list[0],last=list[list.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
      }
      return;
    }
    if(e.ctrlKey||e.metaKey||e.altKey||/SELECT|INPUT|TEXTAREA/.test(e.target.tagName))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();seek(index+(e.key==='ArrowLeft'?-1:1))}
    if(e.code==='Space'&&!e.repeat&&!/BUTTON|SUMMARY/.test(e.target.tagName)){e.preventDefault();start()}
  });
  function leave(){
    stop();if(source||access||working)disconnect('Entrada desligada ao sair. Reconecte para tocar.');refresh();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()});
  window.addEventListener('pagehide',leave);
  setup();
})();
