export function pcmSize(rate,depth,channels,seconds){
 if(![8000,16000,22050,32000,44100,48000,88200,96000,176400,192000].includes(rate)||![8,16,24,32].includes(depth)||!Number.isInteger(channels)||channels<1||channels>8||!Number.isFinite(seconds)||seconds<=0||seconds>86400)throw Error("Choose valid audio parameters (up to 24 hours).");
 const frames=Math.round(rate*seconds),bytes=frames*channels*depth/8;return {frames,bytes,bitrate:rate*channels*depth};
}
export function transpose(input,shift,spelling){
 if(typeof input!=="string"||input.length>5000||!Number.isInteger(shift)||shift< -12||shift>12||!["sharp","flat"].includes(spelling))throw Error("Invalid transposition settings.");
 const notes={C:0,D:2,E:4,F:5,G:7,A:9,B:11},names=spelling==="flat"?["C","Db","D","Eb","E","F","Gb","G","Ab","A","Bb","B"]:["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
 const move=(root,acc)=>names[(notes[root]+(acc==="#"||acc==="♯"?1:acc==="b"||acc==="♭"?-1:0)+shift+24)%12];
 const suffix=String.raw`(?:maj|min|dim|aug|sus|add|m|M|°|ø|\+|-|[#b♯♭]?\d+|\([^()\n]*\))*`;
 const re=new RegExp("^([A-G])([#b♯♭]?)("+suffix+")(?:/([A-G])([#b♯♭]?))?$");
 let count=0,unknown=[];
 const output=input.replace(/[^\s|,;]+/g,token=>{const m=token.match(re);if(!m){if(!/^(?:N\.?C\.?|-+|:+|%|\/+)$/i.test(token))unknown.push(token);return token;}count++;return move(m[1],m[2])+m[3]+(m[4]?"/"+move(m[4],m[5]):"");});
 return {output,count,unknown:[...new Set(unknown)]};
}
export function interval(bpm){if(!Number.isFinite(bpm)||bpm<30||bpm>240)throw Error("Tempo must be 30–240 BPM.");return 60/bpm;}