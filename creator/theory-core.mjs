export function scaleTheory(root,mode){
 const letters="CDEFGAB",natural=[0,2,4,5,7,9,11],modes={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],harmonic:[0,2,3,5,7,8,11],dorian:[0,2,3,5,7,9,10],mixolydian:[0,2,4,5,7,9,10]};
 const m=String(root).match(/^([A-G])([#b]?)$/);if(!m||!Object.hasOwn(modes,mode))throw Error("Choose a supported key and scale.");
 const intervals=modes[mode],first=letters.indexOf(m[1]),tonic=natural[first]+(m[2]==="#"?1:m[2]==="b"?-1:0),mod=x=>((x%12)+12)%12;
 const notes=intervals.map((v,i)=>{const j=(first+i)%7,d=mod(tonic+v-natural[j]+6)-6;return letters[j]+(d>0?"#".repeat(d):"b".repeat(-d));});
 const qualities={"4,7":["","major"],"3,7":["m","minor"],"3,6":["dim","diminished"],"4,8":["aug","augmented"]},romans=["I","II","III","IV","V","VI","VII"];
 const degrees=intervals.map((v,i)=>{const third=mod(intervals[(i+2)%7]-v),fifth=mod(intervals[(i+4)%7]-v),q=qualities[third+","+fifth];if(!q)throw Error("Unsupported triad.");const roman=(q[1]==="minor"||q[1]==="diminished"?romans[i].toLowerCase():romans[i])+(q[1]==="diminished"?"°":q[1]==="augmented"?"+":"");return {degree:i+1,note:notes[i],roman,chord:notes[i]+q[0],tones:[notes[i],notes[(i+2)%7],notes[(i+4)%7]]};});
 return {notes,degrees};
}
export function progression(root,mode,pattern){
 const presets={pop:[1,5,6,4],turnaround:[1,6,2,5],folk:[1,4,1,5],minor:[1,6,3,7],cadence:[2,5,1],circle:[1,4,7,3,6,2,5,1],cinematic:[1,6,4,5]};
 if(!Object.hasOwn(presets,pattern))throw Error("Choose a progression.");
 const r=scaleTheory(root,mode),chords=presets[pattern].map(i=>r.degrees[i-1]);return {chords:chords.map(x=>x.chord),romans:chords.map(x=>x.roman),tones:chords.map(x=>x.tones)};
}
