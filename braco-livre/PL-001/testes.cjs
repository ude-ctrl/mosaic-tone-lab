const assert=require('node:assert/strict');
const Lab=require('../praticlab/engine.js');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
let paths=0,tones=0;
for(let root=0;root<12;root++)for(const [kind,intervals] of Object.entries({
  major:[0,2,4,5,7,9,11,12], minor:[0,2,3,5,7,8,10,12], penta:[0,3,5,7,10,12,15,17,19,22,24,27],third:[4,-1,0,-3]
})){
  const expected=intervals.map(v=>v+(kind==='third'?60+(root>9?root-12:root):40+((root+8)%12||12)));
  for(const dir of ['up','down','both']){
    const ex=Lab.exercise(root,kind,dir);
    assert.deepEqual(ex.seq.map(x=>x.midi),dir==='up'?expected:dir==='down'?[...expected].reverse():expected.concat(expected.slice(0,-1).reverse()));
    for(const n of ex.seq){
      assert(ex.all.includes(n)&&n.f>=0&&n.f<=24);
      assert.equal(n.midi,[64,59,55,50,45,40][n.s]+n.f);
    }
    paths++;
  }
}
for(const rate of [44100,48000,96000]){
  const detect=Lab.detector(rate),buf=new Float32Array(rate>48000?4096:2048);
  assert.equal(detect(buf),null);
  for(let m=40;m<=84;m++){
    const f=440*2**((m-69)/12);
    for(let i=0;i<buf.length;i++)buf[i]=.18*Math.sin(2*Math.PI*f*i/rate)+.06*Math.sin(4*Math.PI*f*i/rate);
    assert.equal(detect(buf)?.midi,m);tones++;
  }
}
const a=Lab.tracker(),p={midi:45,cents:0};
assert.deepEqual([0,30,60,90,120].map(t=>a(p,false,t)),[null,null,45,null,null]);
a(null,true,150);a(null,true,230);
assert.deepEqual([260,290,320].map(t=>a(p,false,t)),[null,null,45]);
for(let c=0;c<16;c++){
  assert.equal(Lab.midiNote([144+c,45,65]),45);
  for(const d of [[144+c,45,0],[128+c,45,30],[176+c,45,127],[192+c,33]])assert.equal(Lab.midiNote(d),null);
}
console.log({paths,tones,midi:80});
if(process.argv.includes('--v20')){
 const html=fs.readFileSync(__dirname+'/../upload/Braco_Livre_V20.html','utf8');
 const banks=JSON.parse(html.split('id="sample-banks">')[1].split('</script>')[0]);
 for(const bank of ['electric_guitar_clean','acoustic_guitar_nylon']){
   const results=[];
   for(const [note,data] of Object.entries(banks[bank])){
     if(+note>84)continue;
     const raw=execFileSync('ffmpeg',['-loglevel','error','-i','pipe:0','-ar','44100','-ac','1','-f','f32le','pipe:1'],{input:Buffer.from(data,'base64'),maxBuffer:4e6});
     const x=new Float32Array(raw.buffer,raw.byteOffset,raw.length/4);
     const detect=Lab.detector(44100),track=Lab.tracker();
     let first=null;
     for(let t=0;t<600&&first===null;t+=30){
       const off=t*44.1,w=x.subarray(off,off+2048);
       if(w.length<2048)break;
       const quiet=Math.sqrt(w.reduce((s,v)=>s+v*v,0)/w.length)<.005;
       first=track(detect(w),quiet,t);
     }
     results.push([+note,first]);
   }
   const errors=results.filter(([a,b])=>a!==b);
   console.log(bank,results.length-errors.length,'/',results.length,errors);
 }
}
