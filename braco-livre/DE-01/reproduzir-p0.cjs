// Experimento isolado sobre o HTML de referência. Não mede a saída do navegador.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const arquivo = path.resolve(__dirname, '..', 'upload', 'Braco_Livre_V20.html');
const html = fs.readFileSync(arquivo, 'utf8');
const programa = html.split('<script>').at(-1).split('if (document.readyState')[0];
const casos = require('../TM-001/TM-001_Casos.json');
const sha = require('node:crypto').createHash('sha256').update(html).digest('hex');
assert.equal(sha, casos.fontes_sha256['Braco_Livre_V20.html']);

async function ensaio(bpm) {
  const elementos = new Map();
  const document = {getElementById(id) {
    if (!elementos.has(id)) elementos.set(id, {setAttribute() {}});
    return elementos.get(id);
  }};
  const sandbox = {document, setInterval: () => 1, clearInterval() {}};
  const trecho = `
  return (async function() {
    const tempos = {base:[], escala:[], clique:[]};
    const nada = () => {};
    audioCtx = {currentTime:0};
    ensureAudio = () => audioCtx;
    prepareSelectedAudio = resumeStudioContext = async () => {};
    updateHarmonyCompatibility = refreshTempoControls = syncStudioTransport = nada;
    scheduleStudioVisual = stopScaleLoop = stopSources = nada;
    playStudioDrum = playStudioBass = nada;
    setSoundStatus = msg => {throw new Error(msg)};
    playFullBlockChord = (r, s, t) => tempos.base.push(t);
    playWarmStudioNote = (m, t) => tempos.escala.push(t);
    playStudyClick = (t, forte) => tempos.clique.push([t, forte]);
    Object.assign(state, {looperBpm:${bpm}, scaleBpm:${bpm}, withJam:true,
      scaleClick:true, playbackTarget:'all', scalePath:[{midi:64},{midi:59}]});
    await toggleStudioTransport();
    for(let i=1; i<=48; i++){
      audioCtx.currentTime=i*.025;
      schedulerLoop();
      scaleScheduler();
    }
    Object.assign(state, {rootNote:3, hfMode:'minor', useTetrads:false,
      chordInstrument:'acoustic_grand_piano', chordAttackMode:'block'});
    const acorde = getHarmonicDegreesList()[5];
    updateChordInspector(acorde);
    return {tempos, rotulo:document.getElementById('inspector-chord-notes').textContent};
  })();
  })();`;
  const {tempos, rotulo} = await vm.runInNewContext(programa+trecho, sandbox);
  const ms = t => Math.round(t * 1000);
  const base = ms(tempos.base[0]), escala = ms(tempos.escala[0]);
  const clique = ms(tempos.clique[0][0]);
  const caso = casos.divergencias_oitava.find(c => c.tonica==='Eb' &&
    c.cifra==='Cb' && c.instrumento==='piano_bloco');
  const esperado = caso.esperado.join(' – ');
  assert.equal(rotulo, caso.observado.join(' – '));
  assert.notEqual(rotulo, esperado);
  assert.equal(base, 60);
  assert.equal(escala - base, 60000/bpm);
  assert.equal(clique, escala);
  assert.equal(tempos.clique[0][1],false);
  return {bpm, base, escala, clique, atraso_ms:escala-base, rotulo, esperado};
}

(async () => {
  const resultados = [];
  for(const bpm of [60,100,200]) resultados.push(await ensaio(bpm));
  console.log(JSON.stringify(resultados,null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
