'use strict';
const vm=require('node:vm');
const assert=require('node:assert/strict');
const {original,experimental}=require('./experimento.cjs');
const ref=require('../DE-01/resultado-p0-v20.json');
const ms=t=>Math.round(1000*t);
const perto=(x,y)=>assert.ok(Math.abs(x-y)<1e-7, x+' diferente de '+y);

// Mesmo caminho do botão Tudo. O relógio não avança durante suspensão.
async function simular(html,bpm,modo){
  const elements={};
  const document={getElementById:id=>elements[id]??={setAttribute(){}}};
  const src=html.split('<script>').at(-1).split('if (document.readyState')[0];
  const r={bpm,modo,acordes:[],notas:[],cliques:[],fortes:[],passos:[]};
  const code=src+'\nreturn ('+ (async function(){
    const nada=()=>{};
    audioCtx={currentTime:0,state:'running',
      async suspend(){this.state='suspended';},async resume(){this.state='running';}};
    masterGain={gain:{cancelScheduledValues:nada,setTargetAtTime:nada}};
    ensureAudio=()=>audioCtx;
    prepareSelectedAudio=async()=>{};
    syncStudioTransport=refreshTempoControls=syncTopTempo=scheduleStudioVisual=nada;
    setSoundStatus=msg=>{throw Error(msg);};
    playStudioDrum=playStudioBass=nada;
    playFullBlockChord=(root,s,t)=>r.acordes.push(t);
    playWarmStudioNote=(m,t)=>r.notas.push(t);
    playStudyClick=(t,accent)=>{r.cliques.push(t);if(accent)r.fortes.push(t);};
    const agendar=scheduleStepEvents;
    scheduleStepEvents=(n,t)=>{r.passos.push([n,t]);agendar(n,t);};
    const {modo,bpm}=r;
    Object.assign(state,{
      looperBpm:bpm,scaleBpm:modo==='independente'?80:bpm,withJam:modo!=='independente',
      playbackTarget:['base','entrada'].includes(modo)?'harmony':modo==='escala'?'scale':'all',
      scaleClick:modo!=='semClique',scaleSubdivision:modo==='subdivisao'?2:1,
      rhythmStyle:'piano_pop',drumKit:modo==='metro'?'wood_metro':'warm_studio',
      scalePath:[64,59,60,57].map(midi=>({midi}))
    });
    await toggleStudioTransport();
    function tick(i){
      if(audioCtx.state!=='suspended')audioCtx.currentTime=i*.025;
      if(modo==='atrasoInverso'){scaleScheduler();schedulerLoop();}
      else{schedulerLoop();scaleScheduler();}
    }
    for(let i=1;i<=400;i++){
      if(modo.startsWith('atraso') && i>=48 && i<63)continue;
      tick(i);
      if(modo==='entrada'&&i===4)await selectPlaybackTarget('all');
      if(modo==='velocidade'&&i===4){
        applyTempo('jam',bpm===100?80:100);
        r.fronteira=tempoTimeline.jam.at(-1).time;
      }
      if(modo==='pausa'&&i===7){
        await toggleStudioTransport();
        r.suspenso=studioPaused && audioCtx.state==='suspended';
        const n=r.passos.length+r.notas.length+r.cliques.length;
        for(let k=1;k<=20;k++)tick(i+k);
        r.naPausa=r.passos.length+r.notas.length+r.cliques.length-n;
        await toggleStudioTransport();
        r.retomado=!studioPaused&&audioCtx.state==='running';
      }
    }
  }).toString()+')();})();';
  await vm.runInNewContext(code,{document,r,setInterval:()=>1,clearInterval(){},
    setTimeout:fn=>{fn();return 1;},clearTimeout(){}});
  return structuredClone(r);
}
function pares(r){
  assert.ok(r.notas.length>=5 && r.cliques.length>=5);
  const n=Math.min(r.notas.length,r.cliques.length);
  assert.ok(Math.abs(r.notas.length-r.cliques.length)<=1);
  return Math.max(...r.notas.slice(0,n).map((s,i)=>Math.abs(s-r.cliques[i])));
}
function regular(arr,step){
  assert.ok(arr.length>=3);
  for(let i=1;i<arr.length;i++)perto(arr[i]-arr[i-1],step);
}
function partida(r){
  perto(r.acordes[0],.06);perto(r.notas[0],.06);perto(r.cliques[0],.06);
  assert.equal(r.cliques.filter(t=>t<.061).length,1);
  assert.equal(r.fortes.filter(t=>t<.061).length,1);
  for(let i=0;i<r.cliques.length;i++)assert.equal(r.fortes.includes(r.cliques[i]),i%4===0);
  for(let i=0;i<r.passos.length;i++)assert.equal(r.passos[i][0],i%64);
}
async function suite(){
  const resultados=[];
  for(const caso of ref){
    const {bpm}=caso,p=60/bpm;
    const run=modo=>simular(experimental,bpm,modo);
    const a=await simular(original,bpm,'tudo'),b=await run('tudo');
    assert.deepEqual([a.acordes[0],a.notas[0],a.cliques[0]].map(ms),[caso.base,caso.escala,caso.clique]);
    assert.ok(!a.fortes.includes(a.cliques[0]));
    partida(b);regular(b.notas,p);regular(b.cliques,p);perto(pares(b),0);
    const controles=['entrada','base','escala','independente','pausa','velocidade','semClique','subdivisao','metro','atraso','atrasoInverso'];
    const reg={bpm,antesMs:[a.acordes[0],a.notas[0],a.cliques[0]].map(ms),
      depoisMs:[b.acordes[0],b.notas[0],b.cliques[0]].map(ms),acentosNoInicio:b.fortes.filter(t=>t<.061).length};
    for(const modo of controles){
      const r=await run(modo);
      if(['entrada','base','escala','independente'].includes(modo)){
        const v=await simular(original,bpm,modo);
        for(const k of ['acordes','notas','cliques','fortes','passos'])assert.deepEqual(r[k],v[k]);
      }
      switch(modo){
        case 'entrada':
          perto(r.notas[0],.06+p);perto(r.cliques[0],r.notas[0]);regular(r.notas,p);
          reg.entradaNaBaseAtivaMs=ms(r.notas[0]);break;
        case 'base':
          assert.ok(r.acordes.length);assert.equal(r.notas.length+r.cliques.length,0);break;
        case 'escala':
          assert.equal(r.acordes.length,0);regular(r.notas,p);perto(pares(r),0);break;
        case 'independente':
          regular(r.passos.map(x=>x[1]),p/4);regular(r.notas,.75);regular(r.cliques,.75);break;
        case 'pausa':
          assert.ok(r.suspenso && r.retomado);assert.equal(r.naPausa,0);
          for(const k of ['acordes','notas','cliques','fortes','passos'])assert.deepEqual(r[k],b[k]);break;
        case 'velocidade':
          partida(r);perto(r.fronteira,.06+p);perto(r.notas[1],r.fronteira);
          regular(r.notas.slice(1),60/(bpm===100?80:100));perto(pares(r),0);
          reg.novoBpm=bpm===100?80:100;break;
        case 'semClique':
          assert.equal(r.cliques.length,0);perto(r.acordes[0],r.notas[0]);break;
        case 'subdivisao':
          partida(r);regular(r.notas,p/2);regular(r.cliques,p);break;
        case 'metro':
          partida(r);regular(r.cliques,p);perto(pares(r),0);break;
        default:{
          const v=await simular(original,bpm,modo);
          partida(r);perto(pares(r),0);
          const espera=r.passos.at(-1)[1]-.06-(r.passos.length-1)*p/4;
          assert.ok(espera>0);
          reg[modo]={desvioOriginalMs:ms(pares(v)),desvioCandidataMs:ms(pares(r)),esperaGlobalMs:ms(espera)};
          assert.ok(reg[modo].desvioOriginalMs>0);
          break;
        }
      }
    }
    reg.cenariosConferidos=['tudo',...controles];
    resultados.push(reg);
  }
  return resultados;
}
module.exports=suite;
if(require.main===module)suite().then(x=>console.log(JSON.stringify(x,null,2))).catch(e=>{console.error(e);process.exitCode=1;});
