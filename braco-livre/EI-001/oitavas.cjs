'use strict';
const vm=require('node:vm');
const assert=require('node:assert/strict');
const tm=require('../TM-001/TM-001_Casos.json');
const {original,experimental}=require('./experimento.cjs');

// Oráculo inverso. Converte o rótulo exibido de volta em MIDI.
function midi(label){
  const m=/^([A-G])([#b]*)(-?\d+)$/.exec(label);
  assert.ok(m,label);
  const alter=m[2].split('#').length-m[2].split('b').length;
  return 12*(Number(m[3])+1)+[0,2,4,5,7,9,11]['CDEFGAB'.indexOf(m[1])]+alter;
}
function capturar(html){
  const els={};
  const document={getElementById(id){
    return els[id]??={setAttribute(k,v){this[k]=v;}};
  }};
  const dados=[];
  const src=html.split('<script>').at(-1).split('if (document.readyState')[0];
  vm.runInNewContext(src+'\n('+function(){
    audioCtx={currentTime:0};
    ensureAudio=()=>audioCtx;
    scheduleStudioVisual=playStudioDrum=playStudyClick=()=>{};
    let calls=[];
    playInstrumentNote=(...args)=>calls.push(args);
    for(const c of campos)for(const tetrad of [false,true]){
      Object.assign(state,{rootNote:c.pc,hfMode:c.campo,useTetrads:tetrad,rhythmStyle:'piano_pop'});
      for(const d of getHarmonicDegreesList()){
        const base={tonica:c.notas_v20[0],campo:c.campo,cifra:d.chordName};
        const $=id=>document.getElementById(id);
        const info={...base,vozes:[]};
        for(const [instrumento,chordInstrument,chordAttackMode] of [
          ['piano_bloco','acoustic_grand_piano','block'],
          ['nylon_batida','acoustic_guitar_nylon','tight_strum']
        ]){
          Object.assign(state,{chordInstrument,chordAttackMode,bassMode:'root_fifth'});
          calls=[];
          updateChordInspector(d);
          playFullBlockChord(d.rootPitch,d.semis,1,1,.9);
          info.vozes.push({instrumento,calls,labels:$('inspector-chord-notes').textContent.split(' – '),
            aria:$('mini-piano-keys')['aria-label'],html:$('mini-piano-keys').innerHTML});
        }
        info.texto=$('inspector-bass-notes').textContent;
        state.progression=[d.index,d.index,d.index,d.index];
        calls=[];
        scheduleStepEvents(0,1);
        scheduleStepEvents(7,2);
        info.baixo=calls.filter(a=>a[0]==='bass');
        state.bassMode='pedal_root';
        updateChordInspector(d);
        info.pedal=$('inspector-bass-notes').textContent;
        state.bassMode='bass_off';
        updateChordInspector(d);
        info.off=$('inspector-bass-notes').textContent;
        dados.push(info);
      }
    }
    if(typeof spelledMidi==='function'){
      for(const [nome,n]of [['B#',60],['Cb',59],['B',59],['C',60],['B##',61],['Cbb',58]])
        limites.push(spelledMidi(nome,n));
      try{spelledMidi('Cb',60);limites.push('inválido aceito');}catch(err){limites.push(err.name);}
    }
  }.toString()+')();})();',{document,campos:tm.campos,dados,limites:dados.limites=[]});
  return {itens:JSON.parse(JSON.stringify(dados)),limites:dados.limites};
}
function checar(){
  const v=capturar(original),e=capturar(experimental);
  assert.deepEqual(e.limites,['B#3','Cb4','B3','C4','B##3','Cbb4','RangeError']);
  const vozes=[],baixos=[];
  let rotulos=0,incorretos=0,configs=0,exemplo;
  assert.equal(e.itens.length,336);
  for(const [i,b]of e.itens.entries()){
    const a=v.itens[i],{tonica,campo,cifra}=b;
    const c=tm.campos[Math.floor(i/14)];
    const esperado=(i%14<7?c.triades:c.tetrades)[i%7];
    // TM propõe outra enarmonia em alguns tons. O ensaio mantém a grafia da V20.
    const grafia=esperado.classes.map((_,k)=>c.notas_v20[(i%7+2*k)%7]);
    assert.deepEqual(a.baixo,b.baixo);assert.equal(b.baixo.length,2);
    const bass=b.baixo.map(x=>x[2]);
    assert.deepEqual(bass,[36+esperado.classes[0],36+esperado.classes[0]+(esperado.classes[2]-esperado.classes[0]+12)%12]);
    const extrair=s=>s.split(' (')[0].split(' ↔ ');
    const nomes=extrair(b.texto);
    assert.deepEqual(nomes.map(midi),bass);
    assert.deepEqual(nomes.map(s=>s.replace(/-?\d+$/,'')),[grafia[0],grafia[2]]);
    assert.equal(b.pedal,nomes[0]+' · fundamental');assert.equal(b.off,'Baixo desligado');
    if(a.texto!==b.texto)baixos.push({tonica,campo,cifra,observado:a.texto,esperado:nomes});
    for(const [j,y] of b.vozes.entries()){
      configs++;
      const x=a.vozes[j],notas=y.calls.map(x=>x[2]);
      assert.deepEqual(y.calls,x.calls);
      assert.deepEqual(y.labels.map(midi),notas);
      assert.deepEqual(y.labels.map(s=>s.replace(/-?\d+$/,'')),notas.map(n=>grafia[esperado.classes.indexOf(n%12)]));
      assert.equal(y.aria,'Vozes do acorde: '+y.labels.join(', '));
      assert.deepEqual([...y.html.matchAll(/>([^<>]+)<\/div>/g)].map(m=>m[1]),y.labels);
      rotulos+=notas.length;
      const erros=x.labels.filter((s,k)=>midi(s)!==notas[k]).length;
      if(erros){
        incorretos+=erros;
        vozes.push({tonica,campo,cifra,instrumento:y.instrumento,midi:notas,observado:x.labels,esperado:y.labels});
      }else assert.deepEqual(x.labels,y.labels);
      if(tonica==='Eb'&&campo==='minor'&&cifra==='Cb'&&j===0)
        exemplo={midi:notas,antes:x.labels,depois:y.labels,baixoAntes:a.texto,baixoDepois:b.texto};
    }
  }
  // O inventário de referência é verificado integralmente, não só em quantidade.
  assert.deepEqual(vozes,tm.divergencias_oitava);
  assert.deepEqual(baixos,tm.divergencias_baixo);
  assert.deepEqual([configs,vozes.length,incorretos,baixos.length],[672,42,61,12]);
  return {configuracoesVozes:configs,rotulos,configuracoesBaixo:e.itens.length,
    antes:{configuracoesComErro:vozes.length,rotulosComErro:incorretos,baixosComErro:baixos.length},
    depois:{configuracoesComErro:0,rotulosComErro:0,baixosComErro:0,alteracoesDeEventos:0},
    limites:e.limites,exemplo};
}
module.exports=checar;
if(require.main===module)console.log(JSON.stringify(checar(),null,2));
