// Valida uma captura existente. Para obter outra, executar a página da bancada.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {testes,erro}=JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,'navegador.json'),'utf8'));
assert.equal(erro,undefined);
const v20='Braco_Livre_V20.html', copia='Braco_Livre_experimental.html', estudio='estudio-de-solos.html';
const ativos=testes.filter(t=>t.compat);
assert.equal(testes.length,17);
assert.equal(ativos.length,15);
for(const t of ativos){
  assert.deepEqual(t.erros,[]);
  assert.equal(t.excecao,undefined);
  if(t.file.startsWith('Braco')){
    assert.deepEqual(t.alvos,['Tudo','Escala','Harmonia']);
    assert.equal(t.licoes+t.modos,0);
    assert.equal(t.tonalidade,'Sol Maior (G)');
    if(t.w===360)assert.deepEqual([t.menu,t.menuApos,t.esc],['false','true','false']);
  }else{
    assert.ok(t.semTitulo.includes('Nenhum solo'));
    assert.deepEqual(t.txt.slice(1),['ensaio A','Repetições: 1','72']);
  }
}
for(const [file,w] of [[v20,360],[estudio,360],[estudio,1280]])
  assert.equal(ativos.filter(t=>t.file===file&&t.w===w).length,1);

function conferir(t){
  const original=t.file===v20;
  const pulso=60/t.bpm;
  const caso=[t.file,t.fonte,t.bpm].join(' ');
  const chamadas=nome=>t.chamadas.filter(c=>c[0]===nome);
  const acorde=chamadas('playFullBlockChord')[0][1];
  const nota=chamadas('playWarmStudioNote')[0][1];
  const clique=chamadas('playStudyClick');
  const proximo=(a,b)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=.001,caso);
  proximo(nota,acorde+(original?pulso:0));
  assert.equal(clique.filter(c=>c[1]<nota+pulso-.001).length,1,caso);
  proximo(clique[0][1],nota);
  assert.equal(clique[0][3],!original,caso);

  // Conferir as fontes do primeiro ataque, incluindo cada voz e oscilador.
  for(const [canal,alvo] of [['chords',acorde],['melody',nota],['click',nota]]){
    const fontes=t.inicios.filter(e=>e[0]===canal&&e[1]<alvo+pulso-.001);
    assert.ok(fontes.length,caso);
    if(canal==='click')assert.equal(fontes.length,1,caso);
    const tipo=t.fonte==='samples'&&canal!=='click'?'AudioBufferSourceNode':'OscillatorNode';
    for(const [,inicio,agora,no] of fontes){
      proximo(inicio,alvo);
      assert.ok(Number.isFinite(agora)&&agora<=inicio,caso);
      assert.equal(no,tipo,caso);
    }
  }
  assert.equal(t.inspetor[1],original?'Cb3 – Gb4 – Cb4 – Eb5':'Cb4 – Gb4 – Cb5 – Eb5');
  assert.equal(t.inspetor[2],original?'Cb2 ↔ Gb3 (5ª justa)':'Cb3 ↔ Gb3 (5ª justa)');
  assert.deepEqual(t.transporte,['stopped','stopped','playing','paused','playing','stopped']);
}
for(const file of [v20,copia])for(const fonte of ['synth','samples'])for(const bpm of [60,100,200]){
  const casos=ativos.filter(t=>t.file===file&&t.w===1280&&t.fonte===fonte&&t.bpm===bpm);
  assert.equal(casos.length,1);
  conferir(casos[0]);
}
console.log('12 partidas conferidas com síntese e amostras. Os dois P0 foram reproduzidos na V20 e não ocorreram na cópia.');
