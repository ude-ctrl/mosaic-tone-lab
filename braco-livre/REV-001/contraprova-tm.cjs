'use strict';
// Caracteriza PL-002. Os totais abaixo documentam a revisão de referência.
const path=require('node:path'),assert=require('node:assert/strict');
const base=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const Lab=require(path.join(base,'praticlab/engine.js'));
const Tabs=require(path.join(base,'praticlab/tab.js'));
const demo=require(path.join(base,'EI-001/EI-001_Eventos.json')).musicas.find(x=>x.id==='BL-001');
const expected=[64,59,60,57];
const counts={posicoes:0,outraCorda:0,outraGrafia:0,tercasCorretas:0};
for(let root=0;root<12;root++)for(const kind of ['major','minor','penta','third']){
  const {shape,all}=Lab.exercise(root,kind);
  for(const [i,n] of shape.entries()){
    counts.posicoes++;
    if(all.some(b=>b.s!==n.s&&b.midi===n.midi))counts.outraCorda++;
    if(n.note+n.octave!==Lab.name(n.midi))counts.outraGrafia++;
    if(kind==='third'){
      const chordRoot=(root+[0,7,9,5][i])%12;
      assert.equal((n.midi-chordRoot)%12,[4,4,3,4][i]);
      counts.tercasCorretas++;
    }
  }
}
assert.deepEqual(counts,{posicoes:384,outraCorda:142,outraGrafia:58,tercasCorretas:48});
const parse=t=>Tabs.parse(t).parts.flatMap(p=>p.seq);
assert.deepEqual(parse(demo.textoOriginal).map(n=>n.midi),expected);
const bend=parse(demo.textoOriginal.replace('5---','5b7-')).map(n=>n.f);
assert.deepEqual(bend,[5,7,4,5,2]);
console.log(counts,{bend});
