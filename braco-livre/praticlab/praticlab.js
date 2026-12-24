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
  Lab.notes.forEach((note,i)=>$('root').add(new Option(note,i)));
  const prefs=read('prefs',{});
  function restore(key,fallback){$(key).value=prefs[key]??fallback;if($(key).selectedIndex<0)$(key).value=fallback}
  restore('root',9);restore('lesson','penta');restore('direction','up');
  $('bpm').value=Math.min(180,Math.max(40,Number(prefs.bpm)||60));
  const bpm=()=>Math.min(180,Math.max(40,Math.round(+$('bpm').value||60)));
  function remember(){save('prefs',{root:$('root').value,lesson:$('lesson').value,direction:$('direction').value,bpm:bpm()})}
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
  const pressed=(id,v)=>$(id).setAttribute('aria-pressed',String(v));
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
  const all=s=>[...document.querySelectorAll(s)];
  const el=(tag,cls='',text='')=>{const a=document.createElement(tag);a.className=cls;a.textContent=text;return a};
  const label=n=>n.letter+n.octave;
  const pos=n=>(n.s+1)+'ª corda · '+(n.f?'casa '+n.f:'solta');
  let source='',mode='learn',solo=false,book=null,part=0,degree=false,scale,seq=[],index=0,correct=0,total=0,streak=0,done=false;
  let ctx,run=null,voices=new Set(),repeat=false,metronome=true,boardStart=-1;
  const third=()=>!solo&&$('lesson').value==='third';
  const speed=()=>solo?Number($('speed').value):1;
  const game=()=>mode==='game';
  const target=()=>seq[index];
  const msg=(s,state='')=>{$('message').textContent=s;$('live').className=state};
  const buttons=()=>all('#notes .gem');
  function update(s){
    source=s;
    $('connection').textContent=s==='audio'?'Áudio conectado':s==='midi'?'MIDI conectado':'Conectar instrumento';
    $('connect').classList.toggle('live',!!s);
    $('source').textContent=s==='audio'?'Áudio':s==='midi'?'MIDI':'Toque';
  }
  function pluck(n,t,d=.9){
    for(const [k,level] of [[1,.16],[2,.052],[3,.026],[4,.012]])
      sound(n.midi+12*Math.log2(k),t,d/Math.sqrt(k),level,'sine');
  }
  function hear(n){
    try{const a=audio();pluck(n,a.currentTime)}
    catch{msg('Som indisponível neste navegador.')}
  }
  function playUI(){
    icon($('play').querySelector('i'),run?'stop':'play');
    $('play').querySelector('span').textContent=run?'Parar':game()?'Novo desafio':mode==='pace'?'Iniciar treino':solo?'Ouvir trecho':'Ouvir escala';
    $('listen').disabled=done||!!run;
  }
  function stop(){
    if(run){clearInterval(run.pump);run.ids.forEach(clearTimeout);run=null}
    for(const v of voices)try{v.stop()}catch{}
    voices.clear();playUI();
    $('notes').getAnimations().forEach(a=>a.cancel());
  }
  function track(){
    $('notes').getAnimations().forEach(a=>a.cancel());
    $('notes').style.transition='';
    $('notes').replaceChildren();
    seq.forEach((n,i)=>{
      const b=el('button','gem',game()?'?':n.f);
      b.style.left='calc(var(--offset) + '+i+' * var(--step))';
      b.style.top=((game()?2.5:n.s)+.5)/6*100+'%';
      b.title=game()?'Alvo '+(i+1):'Passo '+(i+1)+' · '+label(n)+' · '+pos(n);
      b.setAttribute('aria-label',b.title);
      if(!game())b.append(el('small','',n.tech||n.chord||n.letter));
      b.disabled=game();b.onclick=()=>seek(i);
      $('notes').append(b);
    });
  }
  const tuning=['e','B','G','D','A','E'];
  tuning.forEach((k,i)=>{
    const lane=el('span','',k);lane.prepend(el('small','',i+1));
    $('lanes').append(lane);
    const wire=el('i');wire.style.setProperty('--g',1+i*.32+'px');$('ruler').append(wire);
  });
  function board(){
    const n=target();
    if(boardStart>=0&&n.f>=boardStart&&n.f<=boardStart+6)return;
    boardStart=solo?Math.max(0,Math.min(18,n.f-3)):scale.start;
    const nums=$('numbers'),wood=el('div','wood'),strings=el('div','strings');
    nums.replaceChildren();
    for(let f=boardStart;f<=boardStart+6;f++)nums.append(el('span','',f));
    tuning.forEach((k,s)=>{
      strings.append(el('span','',k));
      for(let f=boardStart;f<=boardStart+6;f++){
        const midi=Lab.tuning[s]+f;
        const a=(solo?seq:scale.all).find(x=>x.s===s&&x.f===f);
        const b=el('button','cell');
        const dot=el('span','dot'+(a?.degree==='1'?' root':'')+(a?.extra?' extra':''),a?(degree&&!solo?a.degree:a.letter):'');
        b.dataset.key=s+'-'+f;
        b.dataset.midi=midi;
        b.style.setProperty('--g',1+s*.48+'px');
        if((s===2&&[3,5,7,9,15,17,19,21].includes(f))||(f%12===0&&f&&[1,3].includes(s)))b.classList.add('inlay');
        b.title=Lab.name(midi)+' · '+pos({s,f});b.setAttribute('aria-label',b.title);
        b.append(dot);
        const touch=()=>{if(run&&mode==='learn')return;hear({midi});input(midi,b)};
        let tapped=false;
        b.onpointerdown=e=>{tapped=e.button===0&&e.isPrimary&&e.pointerType!=='touch';if(tapped)touch()};
        b.onclick=e=>{if(!tapped||!e.detail)touch();tapped=false};
        wood.append(b);
      }
    });
    $('neck').replaceChildren(strings,wood);
  }
  function refresh(){
    board();
    const n=target();
    all('.cell').forEach(b=>b.firstChild.classList.toggle('active',!done&&!game()&&b.dataset.key===n.s+'-'+n.f));
    buttons().forEach((b,i)=>{
      b.classList.toggle('active',i===index&&!done);
      b.classList.toggle('past',i<index);
    });
    $('notes').style.setProperty('--x','calc('+(-index)+' * var(--step))');
    $('target').textContent=done?'✓':game()&&third()?n.chord:label(n);
    $('clue').textContent=done?(game()?'Desafio concluído':'Treino concluído'):game()?(third()?'Qual a terça de '+n.chord+'?':'Encontre '+Lab.name(n.midi)):(n.chord?n.chord+' · ':'')+pos(n);
    $('score').textContent=correct+' / '+(game()?8:total);
    $('streak').textContent=streak;
    $('progress').style.width=(done?100:index*100/seq.length)+'%';
    $('pos').textContent=(index+1)+' / '+seq.length;
    playUI();
  }
  function setup(){
    stop();
    $('editor').hidden=$('catalog').hidden=true;$('studio').hidden=false;
    $('scaleFields').hidden=solo;$('soloFields').hidden=!solo;
    $('eyebrow').textContent=solo?'Tirador de Solo · Parte '+(part+1)+' de '+book.parts.length:'Estúdio de guitarra · '+Lab.notes[+$('root').value];
    $('title').textContent=solo?book.parts[part].title:$('lesson').selectedOptions[0].text;
    document.title=$('title').textContent+' · PraticLab';
    if(solo&&game())mode='learn';
    all('[data-mode]').forEach(b=>{b.hidden=solo&&b.dataset.mode==='game';b.setAttribute('aria-pressed',String(b.dataset.mode===mode))});
    for(const id of ['direction','prev','next','loop','click','slower','faster','bpm'])$(id).disabled=game();
    scale=Lab.exercise(+$('root').value,$('lesson').value,$('direction').value);
    seq=solo?book.parts[part].seq.slice(+$('from').value-1,+$('to').value):game()?scramble(scale.shape):scale.seq;
    done=false;index=correct=total=streak=0;boardStart=-1;
    if(!source)$('actual').textContent='—';
    $('tip').textContent=game()?'Oito alvos sorteados. A primeira tentativa em cada um vale um ponto.':
      mode==='pace'?'Ouça quatro batidas de preparação. Toque '+(third()?'uma terça por compasso.':'uma nota por pulso.')+' A pista avança sozinha.':
      solo?'Clique na pista para estudar um passo. Ajuste De e Até para repetir só um trecho.':
      'Clique nas casas do braço ou toque na guitarra. A pista espera você acertar.';
    $('explain').textContent=$('tip').textContent;
    msg(game()?'Recorde neste exercício · '+best()+'/8':mode==='pace'?'Inicie o treino para tocar no tempo.':'Toque a nota dourada.');
    track();refresh();remember();
  }
  function seek(i){
    if(game())return;
    stop();index=(i+seq.length)%seq.length;done=false;correct=total=streak=0;
    track();refresh();hear(target());msg('Continue a partir de '+label(target())+'.');
  }
  function flash(dot,ok){
    clearTimeout(dot.timer);
    dot.classList.remove('hit','miss');
    if(dot.textContent==='')dot.textContent='×';
    dot.classList.add(ok?'hit':'miss');
    dot.timer=setTimeout(()=>{dot.classList.remove('hit','miss');if(dot.textContent==='×')dot.textContent=''},ok?550:660);
  }
  function judge(m,b){
    const n=target(),ok=m!==null&&(game()&&third()?(m-n.midi)%12===0:n.midi===m);
    const gem=buttons()[index];
    total++;if(ok){correct++;streak++}else streak=0;
    if(game()){gem.textContent=n.f;gem.style.top=(n.s+.5)*100/6+'%'}
    gem.classList.remove('hit','miss');gem.classList.add(ok?'hit':'miss');
    const expected=document.querySelector('[data-key="'+n.s+'-'+n.f+'"]');
    // A single pitch may occur on multiple strings. Never imply that the
    // audio interface has located the player's fretting hand.
    const played=b||null;
    if(ok||mode!=='learn'||!played)flash(expected.firstChild,ok);
    if(played&&expected!==played&&(!ok||b))flash(played.firstChild,ok);
    const actual=m===null?'—':Lab.name(m);
    $('actual').textContent=actual;
    const octave=!ok&&m!==null&&(m-n.midi)%12===0;
    const reason=octave?' · Outra oitava. ': ' · ';
    msg(ok?'Acertou · '+actual:(m===null?'Passou':'Ouvi '+actual)+reason+(mode==='learn'?'Tente ':'Alvo ')+Lab.name(n.midi),ok?'good':'bad');
    return ok;
  }
  function finish(){
    done=true;
    if(game()){
      const records=read('records',{});records[recordKey()]=Math.max(best(),correct);save('records',records);
    }
    msg(correct+' acertos em '+total+' tentativas.'+(game()?' Recorde · '+best()+'/8':''),correct===total?'good':'');
    refresh();
  }
  function advance(timed){
    if(repeat){index=0;track();refresh();msg('Mais uma volta.');return true}
    if(solo&&$('auto').checked&&part+1<book.parts.length){
      choosePart(part+1);if(timed)start();return true;
    }
    return false;
  }
  function input(m,b){
    if($('studio').hidden||document.querySelector('dialog[open]')||done)return;
    if(mode==='pace'&&(!run||!run.started||run.hit))return;
    if(mode==='learn'&&run)return;
    const ok=judge(m,b);
    if(mode==='pace'){run.hit=true;refresh();return}
    if(ok||game()){
      if(index+1<seq.length)index++;
      else if(game()||!advance(false)){finish();return}
    }
    refresh();
  }
  function start(){
    if(run){stop();refresh();msg('Pausado.');return}
    if(game()){setup();return}
    let ac;try{ac=audio()}catch{msg('Habilite o som neste navegador.');return}
    if(done)index=0;
    done=false;correct=total=streak=0;track();
    const pace=mode==='pace',beats=third()?4:1;
    const r=run={ids:new Set(),beat:pace?-4:0,idx:index,next:ac.currentTime+.08,started:false,hit:false};
    function ui(t,fn){
      const id=setTimeout(()=>{r.ids.delete(id);if(r===run)fn()},Math.max(0,(t-ac.currentTime)*1000));
      r.ids.add(id);
    }
    function pump(){
      if(r!==run)return;
      if(r.next<ac.currentTime-.12)r.next=ac.currentTime+.04;
      while(r.next<ac.currentTime+.09){
        const t=r.next,bt=r.beat,d=60/bpm()/speed(),i=r.idx;
        if(i>=seq.length&&!repeat){
          clearInterval(r.pump);
          ui(t,()=>{
            if(pace&&!r.hit)judge(null);
            run=null;$('notes').style.transition='';
            if(solo&&$('auto').checked&&part+1<book.parts.length){advance(true);return}
            if(pace)finish();
            else{index=0;msg('Sua vez. Toque '+label(seq[0])+'.');refresh()}
          });return;
        }
        if(bt<0){
          sound(86,t,.05,.07,'sine');ui(t,()=>msg('Prepare-se · '+(-bt)));
        }else{
          if(i>=seq.length){r.idx=0;continue}
          if(metronome)sound(bt%4?87:92,t,.034,.048,'sine');
          if(bt%beats===0){
            const n=seq[i];
            if(!pace)pluck(n,t,Math.min(1.9,d*beats*.93));
            if(third()&&source!=='audio'){
              const bass=n.midi-(n.degree==='1'?3:4)-12;
              for(const m of [bass,bass+7,bass+12])sound(m,t,d*3.65,.046,'sine');
            }
            ui(t,()=>{
              if(pace&&r.started&&!r.hit)judge(null);
              if(!i&&r.started)track();
              if(!r.started)msg(pace?'Toque agora.':'Ouça a sequência.');
              r.started=true;r.hit=false;index=i;refresh();
              if(i+1===seq.length)$('notes').getAnimations().forEach(a=>a.cancel());
              if(i+1<seq.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
                const strip=$('notes'),step=parseFloat(getComputedStyle(strip).getPropertyValue('--step'));
                strip.style.transition='none';
                strip.getAnimations().forEach(a=>a.cancel());
                strip.animate([{transform:'translateX('+(-i*step)+'%)'},{transform:'translateX('+(-(i+1)*step)+'%)'}],{duration:d*beats*1000,easing:'linear',fill:'forwards'});
              }
            });
          }
          if((bt+1)%beats===0)r.idx++;
        }
        r.next+=d;r.beat++;
      }
    }
    refresh();r.pump=setInterval(pump,20);pump();
  }
  function choosePart(i){
    solo=true;part=i;$('part').selectedIndex=i;
    const group=book.parts[i];
    for(const id of ['from','to']){
      $(id).replaceChildren(...group.seq.map((n,k)=>new Option(k+1,k+1)));
    }
    $('to').value=group.seq.length;
    $('tech').textContent=book.symbols?'Técnicas indicadas na tab. O treino avalia apenas as casas numeradas.':'';
    setup();
  }
  $('parse').onclick=()=>{
    try{
      const content=$('paste').value;
      book=Tabs.parse(content,+$('chunk').value);
      $('problem').textContent='';
      save('tab',{content,chunk:$('chunk').value});
      $('part').replaceChildren(...book.parts.map((p,i)=>new Option((i+1)+' · '+p.title+' ('+p.seq.length+')',i)));
      mode='learn';choosePart(0);scrollTo(0,0);
    }catch(err){$('problem').textContent=err.message}
  };
  const saved=read('tab',null);
  if(saved){$('paste').value=saved.content;$('chunk').value=saved.chunk}
  $('demo').onclick=()=>{$('paste').value=Tabs.demo;$('problem').textContent=''};
  $('erase').onclick=()=>{
    $('paste').value='';$('problem').textContent='';book=null;$('resume').hidden=true;save('tab',null);
  };
  $('part').onchange=()=>choosePart(+$('part').value);
  for(const id of ['from','to'])$(id).onchange=()=>{
    if(+$('from').value>+$('to').value)$(id==='from'?'to':'from').value=$(id).value;
    setup();
  };
  $('resume').onclick=()=>{solo=true;setup()};
  function editor(){
    stop();$('studio').hidden=$('catalog').hidden=true;$('editor').hidden=false;$('resume').hidden=!book;
    document.title='Tirador de Solo · PraticLab';
  }
  $('edit').onclick=editor;
  function reference(t){
    $('preset').hidden=!t;$('preset').firstElementChild.textContent=t?'Tone Lab · '+t+' — selecione o timbre na pedaleira.':'';
  }
  const refId=params.get('id');
  if(refId&&/^[a-z0-9-]+$/.test(refId)&&location.pathname.includes('/braco-livre/praticlab/')){
    const back=el('a','','Voltar à ficha');back.href='../../#/timbre/'+refId;$('preset').insertBefore(back,$('remove'));
  }
  reference(params.get('timbre')?.slice(0,90));$('remove').onclick=()=>reference('');
  let presets;
  async function catalog(){
    $('studio').hidden=$('editor').hidden=true;$('catalog').hidden=false;document.title='Tone Lab · PraticLab';
    try{
      if(!presets)presets=(await (await fetch('../../data/site-catalog-v0.1.json')).json()).presets;
      const term=$('find').value.trim().toLowerCase();
      const results=presets.filter(p=>[p.name,p.role,p.amp].join(' ').toLowerCase().includes(term));
      $('presets').replaceChildren(...results.map(p=>{
        const b=el('button');b.append(el('b','',p.name),el('small','',p.role+' · '+p.amp),el('span','cap','Usar como referência'));
        b.onclick=()=>{reference(p.name+' · '+p.amp);location.hash='estudio'};return b;
      }));
      if(!results.length)$('presets').textContent='Nenhum timbre encontrado.';
    }catch{$('presets').textContent='Não foi possível abrir o catálogo neste endereço.'}
  }
  $('find').oninput=catalog;
  function route(){
    stop();
    const view=location.hash==='#solo'?'solo':location.hash==='#timbres'?'timbres':'estudio';
    all('nav a').forEach(a=>a.hash==='#'+view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    if(view==='solo')editor();
    else if(view==='timbres')catalog();
    else{solo=false;setup()}
    scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);
  $('bpm').onchange=()=>{$('bpm').value=bpm();remember()};
  for(const [id,v] of [['slower',-5],['faster',5]])$(id).onclick=()=>{$('bpm').value=bpm()+v;$('bpm').onchange()};
  ['root','direction','lesson'].forEach(id=>$(id).onchange=()=>{
    if(id==='lesson'&&third()){$('root').value=0;$('direction').value='up'}setup()
  });
  $('reset').onclick=setup;$('play').onclick=start;$('next').onclick=()=>seek(index+1);$('prev').onclick=()=>seek(index-1);
  $('loop').onclick=()=>{pressed('loop',repeat=!repeat);if(repeat)$('auto').checked=false};
  $('auto').onchange=()=>{if($('auto').checked)pressed('loop',repeat=false)};
  $('click').onclick=()=>pressed('click',metronome=!metronome);
  $('listen').onclick=()=>hear(target());
  $('labels').onclick=()=>{degree=!degree;$('labels').querySelector('span').textContent=degree?'Mostrar notas':'Mostrar graus';boardStart=-1;refresh()};
  $('toggleBoard').onclick=()=>{$('board').hidden=!$('board').hidden;$('toggleBoard').textContent=$('board').hidden?'Exibir braço':'Ocultar braço'};
  $('guide').onclick=()=>{stop();$('help').showModal()};
  $('dismiss').onclick=()=>$('help').close();
  $('clear').onclick=()=>{if(confirm('Apagar recordes neste navegador?')){save('records',{});setup();$('help').close()}};
  all('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;setup()});
  document.addEventListener('keydown',e=>{
    if($('studio').hidden||document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||/SELECT|INPUT|TEXTAREA/.test(e.target.tagName))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();seek(index+(e.key==='ArrowLeft'?-1:1))}
    if(e.code==='Space'&&!e.repeat&&!/BUTTON|SUMMARY/.test(e.target.tagName)){e.preventDefault();start()}
  });
  $('catalogLink').addEventListener('click',()=>{$('find').value=''});
  installDevices({$,input,stop,msg,audio,update});route();
})();
