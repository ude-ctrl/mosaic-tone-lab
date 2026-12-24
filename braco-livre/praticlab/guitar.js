'use strict';
// Detector for a single guitar note, independent of the score or expected target.
const Guitar=(()=>{
  function estimate(rate){
    const stride=Math.max(1,Math.floor(rate/16000)),sr=rate/stride;
    const maximum=Math.ceil(sr/75),minimum=Math.floor(sr/1400);
    const tmp=new Float32Array(Math.ceil(sr*.048)+2);
    const error=new Float64Array(maximum+2);
    return function(wave,previousMidi=null){
      const size=Math.floor(wave.length/stride),count=size-maximum-2;
      if(count<maximum)return null;
      // Average before downsampling, remove DC and smooth high partials.
      let mean=0;
      for(let i=0,k=0;i<size;i++){
        let s=0;
        for(let j=0;j<stride;j++)s+=wave[k++];
        tmp[i]=s/stride;mean+=tmp[i];
      }
      mean/=size;
      let a=0,b=0;
      const mix=1-Math.exp(-2*Math.PI*2600/sr);
      for(let i=0;i<size;i++){
        a+=(tmp[i]-mean-a)*mix;b+=(a-b)*mix;tmp[i]=b;
      }
      let ref=0;
      const start=size-count;
      for(let i=start;i<size;i++)ref+=tmp[i]*tmp[i];
      if(ref<1e-9)return null;
      let power=ref,best=0,residual=1;
      // Use the same recent samples at every lag. Normalize by the energy
      // of both windows so decaying amplitudes do not dominate the estimate.
      for(let lag=1;lag<=maximum+1;lag++){
        power+=tmp[start-lag]**2-tmp[size-lag]**2;
        let diff=0;
        for(let j=start;j<size;j++){
          const d=tmp[j]-tmp[j-lag];diff+=d*d;
        }
        error[lag]=diff/(ref+power);
        const l=lag-1;
        if(l<minimum||error[l]>.18||error[l]>=error[l-1]||error[l]>error[lag])continue;
        const left=error[l-1],mid=error[l],right=error[lag];
        const offset=(left-right)/(2*(left-2*mid+right)||1);
        const loss=Math.max(0,mid+.25*(right-left)*offset);
        // A strong overtone also gives a short period. Prefer a longer one
        // only if it explains materially more of the signal.
        // If a fresh pick adds a dominant octave above a fading note, a weak
        // remaining fundamental at the previous pitch need not be a new pick.
        const oldTail=previousMidi!==null && residual<.055 &&
          Math.abs(69+12*Math.log2(sr/(l+offset)/440)-previousMidi)<.45;
        if(!best||(!oldTail&&Math.abs((l+offset)/best-2)<.045 && loss<residual*.50&&residual-loss>.025)){
          best=l+offset;residual=loss;
          if(loss<.023)break;
        }
      }
      if(!best)return null;
      const freq=sr/best,exact=69+12*Math.log2(freq/440),midi=Math.round(exact);
      if(!Number.isFinite(midi)||midi<39||midi>88)return null;
      return {midi,freq,cents:Math.round((exact-midi)*100),quality:1-residual};
    }
  }
  function create(rate){
    const pitch=estimate(rate);
    let prior=null,candidate=null,since=0,active=null,quietAt=null,attackAt=-Infinity;
    let previous=0,peakLevel=0,emitted=-Infinity,stable=null,stability=0;
    return (wave,now,gate=.005)=>{
      let sum=0,peak=0;
      const count=Math.round(rate*.012);
      for(let i=wave.length-count;i<wave.length;i++){
        const v=wave[i];sum+=v*v;peak=Math.max(peak,Math.abs(v));
      }
      const rms=Math.sqrt(sum/count);
      const quiet=rms<(active?gate*.62:gate);
      let event=null;
      if(quiet){
        if(quietAt===null)quietAt=now;
        candidate=null;
        if(now-quietAt>=22){active=stable=prior=null;peakLevel=0}
      }else{
        const attack=(previous<gate||rms>previous*1.5)&&now-emitted>95;
        if(attack){prior=active;attackAt=now;candidate=null;peakLevel=0}
        quietAt=null;peakLevel=Math.max(peakLevel,rms);
        const p=now-attackAt>=30?pitch(wave,prior):null;
        if(p&&Math.abs(p.cents)<=45&&p.quality>=.84){
          if(candidate!==p.midi){candidate=p.midi;since=now;stability=0}
          stability++;
          const repeated=active===p.midi&&attackAt>emitted;
          const harmonic=active!==null&&[12,19,24].includes(p.midi-active);
          const tail=active!==null&&rms<peakLevel*.14;
          const suppress=(tail||harmonic)&&attackAt<=emitted;
          if(!suppress&&stability>=2&&now-since>=15&&now-attackAt>=48){
            if(active!==p.midi||repeated){
              emitted=now;active=p.midi;peakLevel=rms;event=p;
            }
            stable=p;
          }
        }else candidate=null;
      }
      previous=rms;
      return {event,stable,peak,rms,quiet};
    }
  }
  return {create,estimate};
})();
if(typeof module!=='undefined')module.exports=Guitar;
