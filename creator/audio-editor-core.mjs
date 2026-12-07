export function editAudio(channels,rate,opts){
 if(!Array.isArray(channels)||channels.length<1||channels.length>8||!Number.isInteger(rate)||rate<8000||rate>192000)throw Error("Unsupported audio configuration.");
 const size=channels[0].length;if(!size||!channels.every(c=>c.length===size)||size*channels.length>28000000)throw Error("Invalid or oversized decoded audio.");
 const {start,end,gainDb,fadeIn,fadeOut,normalize}=opts;
 if(![start,end,gainDb,fadeIn,fadeOut].every(Number.isFinite)||start<0||end>size/rate+1e-8||end<=start||gainDb< -36||gainDb>18||fadeIn<0||fadeOut<0||fadeIn+fadeOut>end-start+1e-8)throw Error("Check the selection, gain and fade lengths.");
 const first=Math.round(start*rate),last=Math.min(size,Math.round(end*rate)),length=last-first;
 if(length<2)throw Error("Choose a longer audio selection.");
 const fi=Math.round(fadeIn*rate),fo=Math.round(fadeOut*rate),gain=10**(gainDb/20);
 const result=channels.map(()=>new Float32Array(length));let peak=0;
 for(let c=0;c<channels.length;c++){for(let i=0;i<length;i++){let x=channels[c][first+i];if(!Number.isFinite(x))throw Error("Invalid audio sample.");let envelope=1;if(fi>0)envelope=Math.min(envelope,i/Math.max(1,fi-1));if(fo>0)envelope=Math.min(envelope,(length-1-i)/Math.max(1,fo-1));x*=gain*envelope;result[c][i]=x;peak=Math.max(peak,Math.abs(result[c][i]));}}
 const scale=normalize&&peak>0?10**(-1/20)/peak:1;let clipped=0,finalPeak=0;
 for(const channel of result){for(let i=0;i<channel.length;i++){const x=channel[i]*scale;if(Math.abs(x)>1)clipped++;channel[i]=Math.max(-1,Math.min(1,x));finalPeak=Math.max(finalPeak,Math.abs(channel[i]));}}
 return {channels:result,duration:length/rate,peakDb:finalPeak?20*Math.log10(finalPeak):null,clipped,normalized:!!normalize};
}
export function waveform(channels,bins=240){
 if(!Array.isArray(channels)||!channels.length||!Number.isInteger(bins)||bins<1||bins>1200)throw Error("Invalid waveform settings.");
 const length=channels[0].length;if(!length||!channels.every(c=>c.length===length))throw Error("Invalid channel lengths.");
 const peaks=new Float32Array(bins);for(const channel of channels){for(let i=0;i<length;i++){const v=Math.abs(channel[i]);if(!Number.isFinite(v))throw Error("Invalid sample.");const b=Math.min(bins-1,Math.floor(i*bins/length));if(v>peaks[b])peaks[b]=v;}}return peaks;
}
