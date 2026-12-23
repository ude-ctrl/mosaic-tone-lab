'use strict';
// O índice da corda começa em zero na primeira corda aguda.
const Lab = (() => {
  const tuning = [64,59,55,50,45,40];
  const notes = ['Dó','Ré♭','Ré','Mi♭','Mi','Fá','Fá♯','Sol','Lá♭','Lá','Si♭','Si'];
  const letters = ['Dó','Ré','Mi','Fá','Sol','Lá','Si'];
  const natural = [0,2,4,5,7,9,11];
  const rootLetters = [0,1,1,2,2,3,3,4,5,5,6,6];
  const chroma = n => (n%12+12)%12;
  const name = m => notes[chroma(m)]+(Math.floor(m/12)-1);
  function spelled(root,degree,midi){
    const i=(rootLetters[root]+degree-1)%7;
    const off=chroma(midi-natural[i]+6)-6;
    const acc=off>0?'♯'.repeat(off):'♭'.repeat(-off);
    return {letter:'CDEFGAB'[i]+acc,note:letters[i]+acc,
      octave:(midi-natural[i]-off)/12-1};
  }
  function exercise(root,kind,dir='up'){
    let shape=[],seq=[],all=[];
    function push(s,f,g,d,chord=''){
      const midi=tuning[s]+f;
      const {note,octave,letter}=spelled(root,g,midi);
      const event={s,f,midi,note,octave,letter,degree:d,chord};
      shape.push(event);
      return event;
    }
    const from=chroma(root-4)||12;
    if(kind==='third'){
      const offset=chroma(root+5)-5;
      const move=offset < -2 ? offset+12 : offset;
      const chordRoots=[0,7,9,5];
      const labels=[1,5,6,4].map((g,i)=>spelled(root,g,root+chordRoots[i]).letter+(i===2?'m':''));
      [[1,5,3],[2,4,7],[2,5,1],[2,2,6]].forEach(([s,f,g],i)=>push(s,f+move,g,String(g),labels[i]));
    }else if(kind==='penta'){
      const degrees=[1,3,4,5,7],names=['1','♭3','4','5','♭7'];
      [[0,3],[0,2],[0,2],[0,2],[0,3],[0,3]].forEach((frets,i)=>{
        frets.forEach(delta=>{
          let k=shape.length%5;
          push(5-i,from+delta,degrees[k],names[k]);
        });
      });
    }else{
      const offsets=kind==='minor'?[0,2,3,5,7,8,10,12]:[0,2,4,5,7,9,11,12];
      offsets.forEach((delta,i)=>{
        const s=5-Math.floor(i/3),g=i%7+1;
        push(s,40+from+delta-tuning[s],g,(kind==='minor'&&[3,6,7].includes(g)?'♭':'')+g);
      });
    }
    seq=shape.slice();
    if (dir==='down') seq.reverse();
    if (dir==='both') seq.push(...shape.slice(0,-1).reverse());
    const lo=Math.min(...shape.map(x=>x.f)),hi=Math.max(...shape.map(x=>x.f));
    const start=Math.max(0,Math.floor((hi+lo-6)/2)),end=start+6;
    for(let s=0;s<6;s++)for(let f=start;f<=end;f++){
      const actual=shape.find(n=>n.s===s&&n.f===f);
      const midi=tuning[s]+f;
      const same=shape.find(n=>chroma(n.midi)===chroma(midi));
      if(actual)all.push(actual);
      else if(same)all.push({...same,s,f,midi,chord:'',octave:same.octave+(midi-same.midi)/12,extra:true});
    }
    return {seq,shape,all,start,end};
  }
  // Diferença quadrática normalizada pelo acumulado (YIN), com interpolação local.
  function detector(rate){
    const stride=Math.max(1,Math.floor(rate/12000));
    const sr=rate/stride, max=Math.ceil(sr/72), min=Math.max(2,Math.floor(sr/1400));
    const cost=new Float64Array(max+2);
    return function pitch(wave){
      const count=Math.floor(wave.length/stride)-max-2;
      if(count<max)return null;
      let sum=0;
      for(let lag=1;lag<=max+1;lag++){
        let v=0;
        for(let i=0;i<count*stride;i+=stride){
          const d=wave[i]-wave[i+lag*stride];
          v+=d*d;
        }
        sum+=v;
        cost[lag]=sum>0?v*lag/sum:1;
        if(lag<=min+1||cost[lag-1]>.15||cost[lag]<cost[lag-1])continue;
        const a=cost[lag-2],b=cost[lag-1],c=cost[lag];
        const den=2*(a-2*b+c);
        const freq=sr/(lag-1+(den?(a-c)/den:0));
        const exact=69+12*Math.log2(freq/440);
        const midi=Math.round(exact);
        if(!Number.isFinite(exact)||midi<39||midi>88)return null;
        return {midi,cents:Math.round((exact-midi)*100),freq};
      }
      return null;
    };
  }
  function tracker(fast=false){
    let last=null,stable=0,emitted=null,silentAt=null,prevLevel=0,lastAttack=-Infinity;
    return (p,quiet,now,level=0)=>{
      // Detect a second pick after a distinct trough, even without digital silence.
      if(fast && !quiet && prevLevel>0 && level>prevLevel*2.6 && level>.011 && now-lastAttack>105){
        emitted=null;stable=0;
      }
      prevLevel=level;
      if(quiet){
        if(silentAt===null)silentAt=now;
        if(now-silentAt>(fast?28:65))emitted=null;
      }else silentAt=null;
      if(!p||quiet||Math.abs(p.cents)>43){stable=0;last=null;return null}
      if(last!==p.midi){last=p.midi;stable=0}
      if(++stable>=(fast?2:3)&&last!==emitted){lastAttack=now;emitted=last;return last}
      return null;
    };
  }
  function midiNote(d){return d&&d.length===3&&(d[0]&240)===144&&d[2]>0&&d[1]<128?d[1]:null}
  return {exercise,notes,name,tuning,detector,tracker,midiNote};
})();
if(typeof module!=='undefined')module.exports=Lab;
