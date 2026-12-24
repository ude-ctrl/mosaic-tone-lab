'use strict';
// Numeric test signals only. No playback, recording or export.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const Lab=require('../praticlab/engine.js');
const Guitar=process.argv.includes('--base')?null:require('../praticlab/guitar.js');
const rows={};
function run(samples,rate,modern){
  const size=Math.ceil(rate*(modern ? .048 : .040)),buf=new Float32Array(size);
  const detect=Lab.detector(rate),track=Lab.tracker(true),listen=modern?Guitar.create(rate):null;
  const events=[];
  for(let i=1;;i++){
    const now=i*(modern?10:1000/60),end=Math.round(rate*now/1000);
    if(end>samples.length)break;
    buf.fill(0);
    buf.set(samples.subarray(Math.max(0,end-size),end),Math.max(0,size-end));
    let m;
    if(modern)m=listen(buf,now,.005).event?.midi;
    else{
      const rms=Math.sqrt(buf.reduce((s,v)=>s+v*v,0)/size);
      m=track(rms<.005?null:detect(buf),rms<.005,now,rms);
    }
    if(m!=null)events.push([m,Math.round(now)]);
  }
  return events;
}
function test(name,wave,rate,expected){
  for(const modern of Guitar?[false,true]:[false]){
    const got=run(wave,rate,modern),key=name+' '+(modern?'v3':'v2');
    const r=rows[key]??={pass:0,n:0,wrongFirst:0,extra:0,missing:0,delay:[]};
    r.n++;
    if(JSON.stringify(got.map(e=>e[0]))===JSON.stringify(expected))r.pass++;
    else if(process.argv.includes('--detail')&&modern)console.log(name,rate,expected,JSON.stringify(got));
    if(got[0]&&got[0][0]!==expected[0])r.wrongFirst++;
    r.extra+=Math.max(0,got.length-expected.length);
    r.missing+=Math.max(0,expected.length-got.length);
    if(got.length&&got[0][0]===expected[0])r.delay.push(got[0][1]);
  }
}
let seed=37;
const noise=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648)-1;
function tone(rate,n,dur,fn){
  const step=2*Math.PI*440*2**((n-69)/12)/rate;
  return Float32Array.from({length:Math.round(rate*dur)},(_,i)=>fn(step*i,i/rate));
}
const main=(p,t)=>.15*(Math.sin(p)+.62*Math.sin(2*p)+.32*Math.sin(3*p))*Math.exp(-3*t);
for(const rate of [44100,48000,96000]){
  for(const n of [40,45,50,55,59,64,72,76,83,88]){
    test('limpo',tone(rate,n,.45,main),rate,[n]);
    test('harmonico2',tone(rate,n,.45,p=>.035*Math.sin(p)+.20*Math.sin(2*p)+.012*Math.sin(3*p)),rate,[n]);
    test('ataque',tone(rate,n,.45,(p,t)=>.18*Math.sin(2*p)+Math.min(1,Math.max(0,(t-.03)*55))*.125*Math.sin(p)),rate,[n]);
    test('cauda',tone(rate,n,.65,(p,t)=>.12*Math.exp(-t*2)*Math.sin(2*p)+.16*Math.exp(-t*12)*Math.sin(p)),rate,[n]);
    test('saturado',tone(rate,n,.48,(p,t)=>.36*Math.tanh(21*main(p,t))+.008*noise()),rate,[n]);
    test('repetida',tone(rate,n,.55,(p,t)=>main(p,t%0.275)*(t%.275>.21?.2:1)),rate,[n,n]);
    for(const step of [1,5,12]){
      if(n+step>88)continue;
      const ray=tone(rate,n,.52,(p,t)=>t<.22?main(p,t):.27*main(p,t)+main(p*2**(step/12),t-.22));
      test('troca',ray,rate,[n,n+step]);
    }
  }
  for(const f of [50,60])test('rede',Float32Array.from({length:rate/2},(_,i)=>.06*Math.sin(2*Math.PI*f*i/rate)),rate,[]);
  test('ruido',Float32Array.from({length:rate/2},()=>noise()*.025),rate,[]);
}
if(process.argv.includes('--controle')){
  for(const rate of [44100,48000]){
    for(let n=40;n<=88;n++){
      const cents=30*noise(),phase=2.4*noise(),amp=.022+.14*(1+noise())/2;
      const wave=tone(rate,n,.7,(v,t)=>{
        const p=v*2**(cents/1200);
        return amp*(Math.sin(p+phase)*.57+Math.sin(2*p)*.76+.33*Math.sin(3*p+phase)+.15*Math.sin(4*p))*Math.exp(-2.5*t)+.001*noise();
      });
      test('controle',wave,rate,[n]);
    }
  }
}
if(process.argv.includes('--v20')){
  const html=fs.readFileSync(__dirname+'/../upload/Braco_Livre_V20.html','utf8');
  const banks=JSON.parse(html.split('id="sample-banks">')[1].split('</script>')[0]);
  for(const bank of ['electric_guitar_clean','acoustic_guitar_nylon'])for(const [m,data] of Object.entries(banks[bank])){
    const raw=execFileSync('ffmpeg',['-loglevel','error','-i','pipe:0','-t','1.5','-ar','44100','-ac','1','-f','f32le','pipe:1'],{input:Buffer.from(data,'base64')});
    const wave=new Float32Array(raw.buffer,raw.byteOffset,raw.length/4);
    test('V20',wave,44100,[+m]);
    test('V20Drive',wave.map(v=>.27*Math.tanh(v*26)),44100,[+m]);
  }
}
// Deliberately include a negative control that is indistinguishable
// from a played note on a single input channel.
if(process.argv.includes('--vazamento')){
  const echo=tone(48000,45,.9,(p,t)=>.12*Math.sin(p)*Math.exp(-t*8));
  test('guiaNaEntrada',echo,48000,[]);
}
for(const [key,r] of Object.entries(rows)){
  const times=r.delay.sort((a,b)=>a-b);r.medianMs=times.length?times[Math.floor(times.length/2)]:null;
  delete r.delay;
}
console.table(rows);
if(Guitar){
  for(const key of ['limpo','rede','ruido'])assert.equal(rows[key+' v3'].pass,rows[key+' v3'].n);
}
