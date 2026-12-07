export function trimAudio(channels,rate,start,end,fadeIn=0,fadeOut=0){
 if(!Array.isArray(channels)||channels.length<1||channels.length>8||!Number.isInteger(rate)||rate<8000||rate>192000)throw Error("Invalid audio.");
 const len=channels[0].length;
 if(!len||!channels.every(c=>c.length===len)||![start,end,fadeIn,fadeOut].every(Number.isFinite)||start<0||end<=start||end>len/rate+1e-8||fadeIn<0||fadeOut<0||fadeIn+fadeOut>end-start+1e-8)throw Error("Check trim boundaries and fade lengths.");
 const first=Math.round(start*rate),last=Math.min(len,Math.round(end*rate)),n=last-first;
 if(n<1||n*channels.length>12e6)throw Error("Choose a nonempty selection within the sample limit.");
 const fi=Math.round(fadeIn*rate),fo=Math.round(fadeOut*rate);
 if(fi+fo>n)throw Error("Fades exceed the selection.");
 return channels.map(c=>{const out=new Float32Array(n);for(let i=0;i<n;i++){let gain=1;if(fi&&i<fi)gain*=fi===1?0:i/(fi-1);if(fo&&i>=n-fo)gain*=fo===1?0:(n-1-i)/(fo-1);const v=c[first+i];if(!Number.isFinite(v))throw Error("Invalid sample.");out[i]=v*gain;}return out;});
}
export function gainAudio(channels,mode,db){
 if(!Array.isArray(channels)||!channels.length||channels.length>8||!["gain","peak"].includes(mode)||!Number.isFinite(db)||(mode==="gain"&&(db< -60||db>24))||(mode==="peak"&&(db< -30||db>0)))throw Error("Invalid gain settings.");
 const len=channels[0].length;if(!len||len*channels.length>12e6||!channels.every(c=>c.length===len))throw Error("Invalid audio length.");
 let peak=0;for(const c of channels)for(const v of c){if(!Number.isFinite(v))throw Error("Invalid sample.");peak=Math.max(peak,Math.abs(v));}
 const target=10**(db/20),factor=mode==="gain"?target:peak===0?1:target/peak;
 let clipped=0,after=0;const out=channels.map(c=>{const a=new Float32Array(len);for(let i=0;i<len;i++){const v=c[i]*factor;if(Math.abs(v)>1+1e-9)clipped++;a[i]=Math.max(-1,Math.min(1,v));after=Math.max(after,Math.abs(a[i]));}return a;});
 return {channels:out,peakBefore:peak,peakAfter:after,clipped,factor};
}