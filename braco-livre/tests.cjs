const fs=require("fs"),vm=require("vm")
const src=fs.readFileSync('upload/Braco_Livre_V20.html','utf8').split('<script>').at(-1).split('if (document.readyState')[0]
const tests= `
let hc=0,err=[],pc=0,issues=[],groups={};
for(let r=0;r<12;r++){
state.rootNote=r;
for(let hfMode of ['major','minor']) for(let useTetrads of [true,false]){
Object.assign(state,{hfMode,useTetrads});
let scale=(hfMode==='major'?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10]).map(a=>(r+a)%12);
for(let [i,d] of getHarmonicDegreesList().entries()){
hc++;const target=Array.from({length:useTetrads?4:3},(_,j)=>scale[(i+j*2)%7]);
const actual=[...new Set(d.guitarFrets.split(' – ').flatMap((f,i)=>f==='x'?[]:[([40,45,50,55,59,64][i]+Number(f))%12]))].sort()
if(d.pitchClasses.join()!=target.join()||actual.join()!=target.sort().join())err.push(d);
}
if(r===1&&hfMode==='major'&&!useTetrads)console.log(NOTES_PT[r],ROOT_NAMES[r],getHarmonicDegreesList().map(a=>a.chordName))
}
for(let [scaleKey,spec] of Object.entries(SCALES_MAP)){
for(let [systemKey,regions,layers,expected] of [['3nps',spec.intervals.length===7?7:0,['scale'],18],['pentabox',scaleKey.startsWith('penta_')?5:0,['scale'],12],['diagonal',scaleKey.startsWith('penta_')?3:0,['scale'],null],['caged',5,['scale','chord','arpeggio'],null]]){
for(let i=0;i<regions;i++)for(let cagedLayer of layers){
let regionKey=systemKey==='caged'?'CAGED'[i]:String(i);
Object.assign(state,{scaleKey,systemKey,regionKey,cagedLayer});
pc++;groups[systemKey]=(groups[systemKey]||0)+1;
try{
let {path}=computeScaleAndPath();
if(!path.length||(expected&&path.length!==expected)||path.some((n,k)=>n.fret<0||n.fret>22||(k&&n.midi<=path[k-1].midi)||!spec.intervals.includes(n.semi)))throw Error("invalid path")
}catch(e){issues.push([r,scaleKey,systemKey,regionKey,cagedLayer,e.message])}
}
}
}
}
console.log({hc,err:err.length,pc,groups,issues:issues.length},issues.slice(0,10))
})();`
vm.runInNewContext(src+tests,{console})
