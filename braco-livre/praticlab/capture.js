// Capture only. No monitoring, network or storage. The processor never writes
// to its output, even when pulled by the audio destination.
class GuitarCapture extends AudioWorkletProcessor {
  constructor(){
    super();
    this.hop=Math.round(sampleRate/100);
    this.data=new Float32Array(this.hop);
    this.at=0;
  }
  process(inputs){
    const samples=inputs[0]?.[0];
    if(samples)for(let i=0;i<samples.length;i++){
      this.data[this.at++]=samples[i];
      if(this.at===this.hop){
        this.port.postMessage({block:this.data,time:(currentFrame+i+1)*1000/sampleRate});
        this.at=0;
      }
    }
    return true;
  }
}
registerProcessor('guitar-capture',GuitarCapture);
