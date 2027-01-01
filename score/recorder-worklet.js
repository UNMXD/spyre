// PCM capture only; no microphone signal is sent to the speakers.
class ReactPCM extends AudioWorkletProcessor {
  constructor(){super();this.active=true;this.frames=0;this.channels=[];this.port.onmessage=e=>{if(e.data==='stop'){this.flush();this.active=false;this.port.postMessage({done:true})}}}
  flush(){if(!this.frames)return;const chunks=this.channels.map(ch=>ch.slice(0,this.frames));this.port.postMessage({chunks},chunks.map(ch=>ch.buffer));this.frames=0}
  process(inputs){if(!this.active)return false;const input=inputs[0];if(!input||!input.length)return true;if(!this.channels.length)this.channels=Array.from({length:Math.min(2,input.length)},()=>new Float32Array(4096));const len=input[0].length;if(this.frames+len>4096)this.flush();for(let ch=0;ch<this.channels.length;ch++)this.channels[ch].set(input[ch]||input[0],this.frames);this.frames+=len;if(this.frames>=4096)this.flush();return true}
}
registerProcessor('react-pcm',ReactPCM);
