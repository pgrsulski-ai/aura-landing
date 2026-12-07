export function analyze(channels,rate){
 if(!Array.isArray(channels)||channels.length<1||channels.length>32||!Number.isFinite(rate)||rate<=0)throw Error("Invalid audio.");
 const frames=channels[0].length;if(!frames||!channels.every(c=>c.length===frames))throw Error("Invalid channel lengths.");
 let max=0,square=0,near=0,n=0;const peaks=new Float32Array(180);
 for(const channel of channels){for(let i=0;i<frames;i++){const v=channel[i];if(!Number.isFinite(v))throw Error("Invalid sample.");const a=Math.abs(v);max=Math.max(max,a);square+=v*v;near+=a>=0.999?1:0;n++;const bin=Math.min(179,Math.floor(i*180/frames));if(a>peaks[bin])peaks[bin]=a;}}
 const db=x=>x===0?null:20*Math.log10(x);
 return {duration:frames/rate,rate,channels:channels.length,frames,peak:db(max),rms:db(Math.sqrt(square/n)),near,nearPercent:near/n*100,peaks:Array.from(peaks)};
}
export function wav(channels,rate){
 if(!Array.isArray(channels)||!channels.length||channels.length>8||!Number.isInteger(rate)||rate<8000||rate>192000)throw Error("Unsupported WAV configuration.");
 const frames=channels[0].length;if(!frames||!channels.every(c=>c.length===frames))throw Error("Invalid channel lengths.");
 const bytes=frames*channels.length*2;if(bytes>100*1024*1024)throw Error("WAV output exceeds 100 MB.");
 const buffer=new ArrayBuffer(44+bytes),v=new DataView(buffer);
 const tag=(at,s)=>{for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i));};
 tag(0,"RIFF");v.setUint32(4,36+bytes,true);tag(8,"WAVE");tag(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,channels.length,true);v.setUint32(24,rate,true);v.setUint32(28,rate*channels.length*2,true);v.setUint16(32,channels.length*2,true);v.setUint16(34,16,true);tag(36,"data");v.setUint32(40,bytes,true);
 let at=44;for(let i=0;i<frames;i++)for(const c of channels){const sample=c[i];if(!Number.isFinite(sample))throw Error("Invalid sample.");const x=Math.max(-1,Math.min(1,sample));v.setInt16(at,Math.round(x<0?x*32768:x*32767),true);at+=2;}
 return buffer;
}
