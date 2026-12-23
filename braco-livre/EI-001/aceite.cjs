// Aceite do experimento. O diagnóstico original continua em DE-01/reproduzir-p0.cjs.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {original,experimental,hash}=require('./experimento.cjs');
const tm=require('../TM-001/TM-001_Casos.json');
const root=path.resolve(__dirname,'..');
function executar(dir,script){
  return execFileSync(process.execPath,[script],{cwd:dir,encoding:'utf8'});
}
function baselines(){
  for(const [file,digest] of Object.entries(tm.fontes_sha256)){
    const folder=file.endsWith('.html')?'upload':'';
    assert.equal(hash(fs.readFileSync(path.join(root,folder,file))),digest,file);
  }
  const diag=JSON.parse(executar(root,'DE-01/reproduzir-p0.cjs'));
  assert.deepEqual(diag,require('../DE-01/resultado-p0-v20.json'));
  const anterior=executar(root,'tests.cjs');
  for(const re of [/hc: 336\b/,/err: 0\b/,/pc: 2412\b/,/issues: 0\b/])assert.match(anterior,re);
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ei-test-'));
  try{
    fs.mkdirSync(path.join(dir,'upload'));
    fs.writeFileSync(path.join(dir,'upload','Braco_Livre_V20.html'),experimental);
    fs.copyFileSync(path.join(root,'tests.cjs'),path.join(dir,'tests.cjs'));
    assert.equal(executar(dir,'tests.cjs'),anterior);
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
  return {acordes:336,percursos:2412,divergenciasNasDuasVersoes:0,diagnosticoDE01Preservado:true};
}
async function main(){
  const verificacoes=baselines();
  const oitavas=require('./oitavas.cjs')();
  const transporte=await require('./transporte.cjs')();
  const contrato=await require('./ei.cjs')();
  const resultado={referencia:hash(original),experimental:hash(experimental),verificacoes,oitavas,transporte,contrato};
  if(process.argv.includes('--conferir')){
    assert.deepEqual(JSON.parse(JSON.stringify(resultado)),require('./resultado.json'));
    console.log('Aceite EI-001 reproduzido. A captura de navegador é independente.');
  }else console.log(JSON.stringify(resultado,null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
