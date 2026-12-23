// Produz uma cópia isolada. A V20 é somente entrada e nunca é aberta para escrita.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { fontes_sha256 } = require('../TM-001/TM-001_Casos.json');
const arquivo = 'Braco_Livre_V20.html';
const original = fs.readFileSync(path.join(__dirname,'..','upload',arquivo),'utf8');
const hash = s => createHash('sha256').update(s).digest('hex');
assert.equal(hash(original), fontes_sha256[arquivo], 'A referência não corresponde à auditada');

function candidata(html) {
  let copy = html;
  function editar(antes, depois) {
    const p = copy.indexOf(antes);
    assert.ok(p >= 0 && p === copy.lastIndexOf(antes), 'Trecho inesperado: '+antes);
    copy = copy.slice(0,p) + depois + copy.slice(p+antes.length);
  }

  // Uma partida conjunta prepara os dois estados antes de ocupar o passo zero.
  // Sem a âncora explícita, a entrada em uma reprodução existente continua quantizada.
  editar('function startJamLooperNow(preserveScale=false) {',
         'function startJamLooperNow(preserveScale=false, together=null) {');
  editar("jamStartTime=joinScale?nextTempoBeat('scale'):ctx.currentTime+.06;",
         "jamStartTime=together ?? (joinScale?nextTempoBeat('scale'):ctx.currentTime+.06);");
  editar('schedulerLoop();\n        schedulerTimerId = setInterval',
         'if(together===null)schedulerLoop();\n        schedulerTimerId = setInterval');
  editar('function startScaleLoopNow(){','function startScaleLoopNow(together=null){');
  editar("scaleNextTime=joinJam?nextTempoBeat('jam'):ctx.currentTime+.06;",
         "scaleNextTime=together ?? (joinJam?nextTempoBeat('jam'):ctx.currentTime+.06);");
  editar('scaleScheduler();state.scaleIntervalId=',
         'if(together!==null)schedulerLoop();\n        scaleScheduler();state.scaleIntervalId=');
  editar("if(state.playbackTarget!=='scale')startJamLooperNow();if(state.playbackTarget!=='harmony')startScaleLoopNow();",
    `if(state.playbackTarget==='all' && state.withJam){
              const together=audioCtx.currentTime+.06;
              startJamLooperNow(false,together);
              startScaleLoopNow(together);
            }else{
              if(state.playbackTarget!=='scale')startJamLooperNow();
              if(state.playbackTarget!=='harmony')startScaleLoopNow();
            }`);

  // Um atraso longo não deve reposicionar apenas a fila mais adiantada no compasso.
  editar('function scaleScheduler(){', `function recoverLinkedClocks(){
        if(!state.withJam || !state.looperPlaying || !state.scaleLoopPlaying)return;
        const first=Math.min(nextStepTime,scaleNextTime), now=audioCtx.currentTime;
        if(first>=now-.15)return;
        const shift=now+.025-first;
        nextStepTime+=shift;
        scaleNextTime+=shift;
        for(const kind of ['scale','jam']){
          for(const event of tempoTimeline[kind]){
            if(event.time>=first-1e-8)event.time+=shift;
          }
        }
        if(pendingMusic && pendingMusic.time>=first-1e-8)pendingMusic.time+=shift;
      }
      function scaleScheduler(){`);
  for (const key of ['scaleNextTime','nextStepTime']) {
    const check='if('+key+'<audioCtx.currentTime-.15)';
    editar(check,'recoverLinkedClocks();\n        '+check);
  }

  // Conservar a letra e o acidente antes de calcular a oitava. Não alterar MIDI.
  editar('function updateChordInspector(degObj,fromPlayback=false) {',
    `function spelledMidi(name,midi){
        const token=/^([A-G])([b#]*)$/.exec(name);
        if(!token)throw new RangeError('Grafia inválida');
        const natural={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[token[1]];
        const delta=[...token[2]].reduce((s,a)=>s+(a==='#'?1:-1),0);
        const octave=(midi-natural-delta)/12-1;
        if(!Number.isInteger(octave))throw new RangeError('Grafia incompatível com MIDI');
        return name+octave;
      }
      function updateChordInspector(degObj,fromPlayback=false) {`);
  editar('${degObj.rootName}3 + ${degObj.notesText}',
         '${spelledMidi(degObj.rootName,48+degObj.rootPitch)} + ${degObj.notesText}');
  editar('${degObj.rootName}2 · fundamental','${spelledMidi(degObj.rootName,36+degObj.rootPitch)} · fundamental');
  editar('${degObj.rootName}2 ↔ ${fifthName}${Math.floor(fifthMidi/12)-1}',
         '${spelledMidi(degObj.rootName,36+degObj.rootPitch)} ↔ ${spelledMidi(fifthName,fifthMidi)}');
  editar('actual.map(m=>`${names.get(m%12)}${Math.floor(m/12)-1}`)',
         'actual.map(m=>spelledMidi(names.get(m%12),m))');
  return copy;
}
const experimental=candidata(original);
module.exports={ original, experimental, hash };
if(require.main===module){
  const temp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'ei-001-'));
  const destino=path.join(temp,'experimental.html');
  fs.writeFileSync(destino,experimental,{flag:'wx'});
  console.log(destino);
}
