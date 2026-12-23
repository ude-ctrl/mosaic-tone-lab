'use strict'
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(require('node:path').join(__dirname,'..',p),'utf8'),src=read('upload/Braco_Livre_V20.html').split('<script>').at(-1).split('if (document.readyState')[0]
const solo=read('upload/estudio-de-solos.html').split('<script>')[1].split('</script>')[0]
const [bl,txt]=require('./EI-001_Eventos.json').musicas,ref=JSON.parse(read('BL-001_teste_player.json'))
const rows=[]
function eq(id,observado,esperado,tipo='atual'){
 assert.deepEqual(JSON.parse(JSON.stringify(observado)),esperado,id)
 rows.push({id,tipo,observado})
}
function session(mem={},failure=false){
 const nodes={}
 const get=id=>nodes[id]??={value:'',children:[],style:{},textContent:'',append(){},replaceChildren(...a){this.children=a}}
 get('app').hidden=true
 const c={document:{getElementById:get,createElement:()=>({append(){}})},localStorage:{getItem:k=>mem[k],setItem(k,v){if(failure)throw Error('quota');mem[k]=v}},print(){}}
 vm.createContext(c);vm.runInContext(solo,c)
 return {get,mem,parse:c.parse,start(s){get('txt').value=s;get('go').onclick()},file:f=>get('file').onchange({target:{files:[f]}})}
}
async function run(){
 const {parse}=session(),tab=txt.textoOriginal.replaceAll('\r',''),t='[Solo]\n'+tab
 for(const [id,s,n] of [['I01',tab,0],['I02',t,1],['I03','[Verso]\n'+tab,0],['I04','[Intro]\n'+tab+'\n[Interlúdio]\n'+tab,2],['I05','[Solo]\ne|',1],['I06','[Solo]\nE7 Am',0],['I07',bl.textoOriginal,1],['I08','\ufeff[Solo]\r\n'+txt.textoOriginal,1]])eq(id,parse(s).length,n)
 const mixed='[Solo]\nC7M Bm7(b5)\nC°\nE7 Am\nP.M.---\n'+tab
 eq('I09',parse(mixed)[0].body,'E7 Am\nP.M.---\n'+tab)
 const tech=String.raw`e|0-10h12p10/14\12b14r12~x-|`
 eq('I10',parse('[Solo]\n'+tech)[0].body,tech)
 const repeat=parse(t+'\nParte 2\n'+tab)
 eq('I11',[repeat.length,repeat[1].same,repeat[1].key===repeat[0].key],[2,'Parte 1',false])
 const sections=parse(t+'\n'+t)
 eq('D01',[sections.length,sections[0].key===sections[1].key],[2,true])
 const a=session();a.start(mixed);a.get('obs').oninput({target:{value:'A'}});a.get('ramp').checked=true;a.get('rep').onclick()
 const b='[Solo]\nF G\n'+tab
 await a.file(new File([b],'B.txt'))
 eq('D02',[a.mem.cifra===b,a.get('obs').value,a.get('rep').textContent,+a.get('bpm').value],[true,'A','Repetições: 1',72])
 const reopened=session(a.mem)
 eq('D03',[reopened.get('txt').value===b,+reopened.get('bpm').value,reopened.get('app').hidden],[true,70,true])
 const bad=session({},true);bad.start(t);bad.get('rep').onclick()
 eq('D04',[bad.get('app').hidden,bad.get('msg').textContent,bad.mem,bad.get('rep').textContent],[false,'',{},'Repetições: 1'])
 let resolve;const old=a.file({text:()=>new Promise(r=>resolve=r)});await a.file(new File([b],'B.txt'));resolve(t);await old
 eq('D05',a.mem.cifra===t,true)
 const shared={},x=session(shared),y=session(shared);x.start(t);y.start('[Intro]\n'+tab)
 x.get('rep').onclick();y.get('rep').onclick()
 eq('D06',Object.keys(JSON.parse(shared.estudo)).map(k=>k.split('|')[0]),['Intro'])
 const z=session({estudo:'{'});z.start(t);z.get('rep').onclick()
 eq('D07',JSON.parse(z.mem.estudo)[parse(t)[0].key].r,1)
 // Exercício de importação estrito, restrito aos dois exemplos sem técnicas.
 function candidate(s){
  const lines=s.split(/\r?\n/);const start=lines.findIndex(l=>l.startsWith('e|'))
  if(start<0)return null
  const group=lines.slice(start,start+6)
  if(group.length!==6||!group.every((l,i)=>l.startsWith('eBGDAE'[i]+'|')&&l.length===group[0].length&&/^[eBGDAE]\|[-|0-9]+\|$/.test(l)))return null
  const events=new Map()
  for(let i=0;i<6;i++)for(const m of group[i].matchAll(/\d+/g)){
   if(m[0].length>2||+m[0]>22)return null
   if(!events.has(m.index))events.set(m.index,[])
   events.get(m.index).push([start+i+1,m.index+1,i+1,+m[0]])
  }
  return [...events.entries()].sort((a,b)=>a[0]-b[0]).map(e=>e[1])
 }
 const events=m=>m.secoes[0].partes[0].eventos
 for(let m of [bl,txt]){
  const lines=m.textoOriginal.split(/\r?\n/)
  const match=o=>lines[o.linha-1].slice(o.coluna-1,o.fimExclusivo-1)===o.token
  for(const e of events(m)){
   if(e.origemAcorde)assert.ok(match(e.origemAcorde)&&e.acorde===e.origemAcorde.token)
   for(const n of e.notas){
    assert.ok(match(n.origem));assert.equal(n.casa,+n.origem.token)
    assert.equal(n.midi,m.afinacaoMidi[n.corda-1]+m.capotraste+n.casa)
   }
  }
  eq('E-'+m.id,candidate(m.textoOriginal),events(m).map(e=>e.notas.map(n=>[n.origem.linha,n.origem.coluna,n.corda,n.casa])),'contrato')
 }
 eq('E03',events(txt).map(e=>[e.inicio,e.duracaoMusicalSeminimas,e.notas.map(n=>n.midi)]),[[null,null,[65]],[null,null,[64,64]]],'contrato')
 eq('E04',events(bl).map(e=>[e.compasso,e.inicio,e.duracaoMusicalSeminimas,e.acorde,e.notas[0].midi]),ref.eventos.map(e=>[e.compasso,e.inicio_em_tempos,e.duracao_em_tempos,e.acorde,e.midi]),'contrato')
 const els={},out={}
 vm.runInNewContext(src+'\n('+function(){
  syncStudioTransport=()=>{};out.shapes=[]
  for(const [systemKey,regionKey]of [['caged','A'],['3nps','0'],['3nps','3']]){
   Object.assign(state,{systemKey,regionKey,cagedLayer:'scale'})
   const {path}=computeScaleAndPath()
   out.shapes.push(ref.eventos.filter(e=>path.some(n=>n.sIdx===e.corda-1&&n.fret===e.casa&&n.midi===e.midi)).length)
  }
  Object.assign(state,{hfMode:'minor',rootNote:3,useTetrads:false})
  const d=getHarmonicDegreesList()[5]
  updateChordInspector(d);out.pitch=d.rootPitch;out.piano=els['inspector-chord-notes'].textContent;out.bass=els['inspector-bass-notes'].textContent
  Object.assign(state,{rootNote:2,hfMode:'minor',scaleKey:'dorian',progression:[0,3,0,3],withJam:true})
  out.compatible=updateHarmonyCompatibility();out.linked=state.withJam
 }.toString()+')();})();',{els,ref,out,document:{getElementById:id=>els[id]??={setAttribute(){}}},clearInterval(){}})
 eq('M01',out.shapes,[4,0,4]);eq('M02',[out.pitch,out.piano.split(' ')[0],out.bass.split(' ')[0]],[11,'Cb3','Cb2'])
 eq('M03',[out.compatible,out.linked],[false,false])
 const spell=(m,base,acc)=>(m-base-acc)/12-1
 eq('M04',[spell(59,0,-1),spell(47,0,-1),spell(60,11,1)],[4,3,3],'contrato')
 assert.equal(bl.ritmo.aproximado,false)
 assert.ok(txt.ritmo.aproximado && txt.gradeSugerida.aproximado && !txt.gradeSugerida.confirmada)
 assert.ok([bl,txt].flatMap(events).flatMap(e=>e.notas).every(n=>n.duracaoAudivelMedidaSegundos===null))
 const [A,B]=bl.player.intervalo,loop=events(bl).filter(e=>e.inicio>=A&&e.inicio<B)
 assert.deepEqual([A,B],[ref.repeticao.inicio_inclusivo_em_tempos,ref.repeticao.fim_exclusivo_em_tempos])
 assert.deepEqual(bl.player.bpmPorVolta,ref.repeticao.bpm_por_volta)
 const inicial=bl.bpmReferencia*bl.player.percentualInicial/100
 let time=0,plan=[],pulsos=[]
 for(let i=0;i<bl.player.voltas;i++){
  const bpm=Math.min(bl.player.tetoBpm,inicial+Math.max(0,i-2)*2)
  const len=(B-A)*60/bpm
  for(let beat=A;beat<B;beat++)pulsos.push(time+(beat-A)*60/bpm)
  assert.ok(Math.abs(len-ref.repeticao.duracoes_esperadas_segundos[i])<1e-6)
  for(let e of loop)plan.push({volta:i+1,bpm,evento:e.id,t:time+(e.inicio-A)*60/bpm,duracao:e.duracaoMusicalSeminimas*60/bpm,midi:e.notas[0].midi})
  time+=len
 }
 const exit=events(bl).find(e=>e.inicio===B)
 eq('L01',plan.map(p=>p.midi),Array(7).fill([59,60]).flat(),'contrato')
 eq('L02',plan.filter((p,i)=>i%2===0).map(p=>p.bpm),ref.repeticao.bpm_por_volta,'contrato')
 eq('L03',[exit.compasso,exit.notas[0].midi,time.toFixed(6)],[4,57,'53.787390'],'contrato')
 const tocados=[...plan,{t:time,midi:exit.notas[0].midi,evento:exit.id}]
 assert.equal(pulsos.length,56)
 for(let i=0;i<plan.length;i++){
  assert.ok(Math.abs(plan[i].t+plan[i].duracao-tocados[i+1].t)<1e-8)
  assert.ok(Math.abs(plan[i].t-pulsos[4*i])<1e-8)
 }
 assert.equal(tocados.filter(x=>x.evento===exit.id).length,1)
 // Modelo mínimo de regressão da contagem e invalidação. Não toca áudio.
 let generation=0,valid=false,active=false,count=0,queue=[]
 function jump(t){generation++;queue=[];valid=t===A;active=true}
 function finish(g){if(g===generation&&valid&&active){count++;valid=false}}
 jump(A);let g=generation;queue.push(g);active=false;finish(g);assert.equal(count,0)
 active=true;finish(g);finish(g);eq('L04',count,1,'modelo')
 jump(A);g=generation;queue.push(g);jump(8);finish(g);finish(generation)
 eq('L05',[count,queue.length,valid],[1,0,false],'modelo')
 jump(A);finish(generation);eq('L06',count,2,'modelo')
 return {verificacoes:rows.length,filas:plan,pulsos:pulsos.length,saida:tocados.at(-1),inspetor:out,resultados:rows}
}
module.exports=run
if(require.main===module)run().then(r=>console.log(JSON.stringify(r,null,2))).catch(e=>{console.error(e);process.exitCode=1})
