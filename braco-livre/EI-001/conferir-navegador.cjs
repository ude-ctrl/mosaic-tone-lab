// Valida uma captura existente. Para obter outra, executar a página da bancada.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {testes}=JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,'navegador.json'),'utf8'));
const ativos=testes.filter(t=>t.compat);
const v20=ativos.find(t=>t.file==='Braco_Livre_V20.html' && t.w===1280);
const copia=ativos.filter(t=>t.file==='Braco_Livre_experimental.html');
assert.deepEqual(copia.map(t=>t.bpm),[60,100,200]);
for(const t of ativos){
  assert.deepEqual(t.erros,[]);
  assert.equal(t.excecao,undefined);
  if(t.file.startsWith('Braco')){
    assert.deepEqual(t.alvos,['Tudo','Escala','Harmonia']);
    assert.equal(t.licoes+t.modos,0);
    if(t.w===360)assert.equal(t.esc,'false');
  }else{
    assert.ok(t.semTitulo.includes('Nenhum solo'));
    assert.deepEqual(t.txt.slice(1),['ensaio A','Repetições: 1','72']);
  }
}
for(const t of [v20,...copia]){
  const original=t===v20;
  const tempos=nome=>t.chamadas.filter(c=>c[0]===nome);
  const acorde=tempos('playFullBlockChord')[0][1];
  const nota=tempos('playWarmStudioNote')[0][1];
  const click=tempos('playStudyClick');
  assert.equal(Math.round((nota-acorde)*1000),original?1000:0);
  assert.equal(click.filter(c=>Math.abs(c[1]-nota)<.001).length,1);
  assert.equal(click[0][1],nota);
  assert.equal(click[0][3],!original);
  assert.equal(t.inspetor[1],original?'Cb3 – Gb4 – Cb4 – Eb5':'Cb4 – Gb4 – Cb5 – Eb5');
  assert.equal(t.inspetor[2],original?'Cb2 ↔ Gb3 (5ª justa)':'Cb3 ↔ Gb3 (5ª justa)');
  assert.deepEqual(t.transporte,['stopped','stopped','playing','paused','playing','stopped']);
}
console.log('Captura conferida. Os dois P0 foram reproduzidos na referência e não ocorreram na cópia.');
