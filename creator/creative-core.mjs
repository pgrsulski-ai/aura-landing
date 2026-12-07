export function calculate(kind,values){
 const read=(k,n=120)=>String(values[k]??"").trim().replace(/\s+/g," ").slice(0,n);
 const required=(k,n)=>{const s=read(k,n);if(!s)throw Error("Complete the "+k+" field.");return s;};
 const theme=()=>required("theme",60);
 if(kind==="artist"||kind==="title"){
  const word=theme(),style=read("style");
  const sets={Atmospheric:[["Velvet","Hollow","Silver","Quiet","Lunar","Fading"],["Echo","Orbit","Harbor","Signal","Tide","Skies"]],Epic:[["Iron","Golden","Wild","Crimson","Ancient","Storm"],["Crown","Horizon","Banner","Peak","Flame","Dawn"]],Electronic:[["Neon","Digital","Lucid","Analog","Midnight","Static"],["Circuit","Frequency","Pulse","Grid","Phase","Vector"]],Organic:[["Willow","Amber","Cedar","Open","Meadow","River"],["Roots","Wings","Trail","Fields","Bloom","Road"]]};
  const p=sets[style];if(!p)throw Error("Choose a style.");
  const offset=Math.max(0,Number(values.variant)||0)%6;
  const titleCase=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const w=titleCase(word);
  return p[0].map((x,i)=>{const a=p[0][(i+offset)%6],b=p[1][(i+offset*2)%6];return kind==="artist"?(i%2===0?a+" "+w:w+" "+b):(i%2===0?w+" at "+b:a+" "+w);}).join("\n");
 }
 if(kind==="metadata"){
  const title=required("title",120),artist=required("artist",100),genre=required("genre",80),lang=required("language",60),ai=required("ai",80);
  const tags=read("tags",200).split(",").map(x=>x.trim()).filter(Boolean).slice(0,10);
  return ["Track title: "+title,"Artist: "+artist,"Genre: "+genre,"Language: "+lang,"AI involvement: "+ai,"Credits: "+(read("credits",250)||"TO CONFIRM"),"Release notes: "+(read("notes",350)||"TO COMPLETE"),"Tags: "+[...new Set(tags)].join(", "),"Rights check: verify generator terms, audio, artwork and contributor permissions before publishing.","Disclosure: confirm destination-specific requirements; this draft is not proof of rights."].join("\n");
 }
 if(kind==="release"){
  const date=required("date",10),m=date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if(!m||Number(m[1])<2000||Number(m[1])>2100)throw Error("Choose a valid release date.");
  const d=new Date(date+"T12:00:00Z");
  if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==date)throw Error("Choose a valid release date.");
  const name=required("title",120),lead=Number(values.lead);
  if(![14,21,28,42].includes(lead))throw Error("Choose a planning window.");
  const tasks=[[-lead,"Confirm rights, contributor credits and artwork; prepare master."],[-14,"Verify audio export, metadata and distributor requirements. Check actual lead times."],[-7,"Prepare release announcement and short preview clips."],[-2,"Check listening links and confirm promotional materials."],[0,"Release day: check public listing and share your track."],[7,"Review genuine listener feedback and correct metadata issues."],[21,"Review campaign results and plan the next release."]];
  const grouped=new Map();
  for(const [delta,task] of tasks){const t=new Date(d);t.setUTCDate(t.getUTCDate()+delta);const key=t.toISOString().slice(0,10);grouped.set(key,[...(grouped.get(key)||[]),task]);}
  return "Release plan: "+name+"\n"+[...grouped].map(([day,arr])=>day+" — "+arr.join(" ")).join("\n")+"\nSuggested dates only. Follow your distributor's actual delivery deadlines.";
 }
 throw Error("Unknown tool.");
}
