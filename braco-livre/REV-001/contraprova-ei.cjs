'use strict';
// Caracterização de PL-003 (09757cb). Usa apenas cópia confiável da bancada.
// Executar com Node.js 24 e o caminho de braco-livre da revisão experimental.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createRequire} = require('node:module');
const assert = require('node:assert/strict');
if (!process.argv[2]) throw Error('Uso: node contraprova-ei.cjs CAMINHO_PARA_BRACO_LIVRE');
const test = path.resolve(process.argv[2], 'PL-003', 'cadeia.cjs');
const original = fs.readFileSync(test, 'utf8');
const marker = original.indexOf('async function run(){');
assert(marker > 0, 'A bancada mudou. Revisar adaptação antes de executar.');
const exercise = `
(async () => {
  $('connect').onclick();
  await $('allow').onclick();
  $('close').onclick();
  inject(0,200);
  score.mode='pace';
  score.run={started:true,hit:false};
  if(score.seq[0].midi!==45 || score.seq[1].midi!==48)throw Error('Sequência inesperada');
  inject(45,30);
  const antes=score.total;
  if(mudarAlvo){ score.index=1; score.run.hit=false; }
  inject(45,120);
  const resultado=[antes,score.seq[score.index].midi,$('actual').textContent,
                   score.total,score.correct,score.run.hit];
  $('off').onclick();
  return resultado;
})()
`;
async function run(mudarAlvo) {
  const args = {mudarAlvo, console, require:createRequire(test), __dirname:path.dirname(test)};
  return Array.from(await vm.runInNewContext(original.slice(0,marker)+exercise,args));
}
(async () => {
  const controle=await run(false), fronteira=await run(true);
  console.log('Tentativas antes, alvo MIDI final, altura ouvida, tentativas, acertos, consumiu');
  console.log('Sem troca',controle);
  console.log('Com troca',fronteira);
  assert.deepEqual(controle,[0,45,'Lá2',1,1,true]);
  assert.deepEqual(fronteira,[0,48,'Lá2',1,0,true]);
  console.log('Falha de fronteira reproduzida. Troca de índice simulada, sem dispositivo físico.');
})().catch(err=>{console.error(err);process.exitCode=1});
