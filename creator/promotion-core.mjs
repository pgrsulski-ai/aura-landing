export function promotion(input,platform){
 if(!["youtube","tiktok"].includes(platform))throw Error("Choose a supported platform.");
 const get=(k,max)=>{const s=String(input[k]??"").trim();if(s.length>max)throw Error(k+" is too long.");return s;};
 const title=get("title",100),artist=get("artist",100),genre=get("genre",80),story=get("story",1200),credits=get("credits",500),link=get("link",500),keywords=get("keywords",300),disclosure=get("disclosure",300),format=get("format",40),language=get("language",5);
 if(!title||!artist)throw Error("Enter track and artist names.");
 if(link&&!/^https:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::[0-9]{1,5})?(?:[/?#][^\s<>]*)?$/i.test(link))throw Error("Use a public HTTPS link without credentials.");
 if(!["en","pl"].includes(language)||!["official audio","music video","lyric video","short clip"].includes(format))throw Error("Invalid language or format.");
 const pl=language==="pl",formatPL={"official audio":"Oficjalne audio","music video":"Teledysk","lyric video":"Lyric video","short clip":"Fragment utworu"};
 const tags=[genre,...keywords.split(/[,;\n]/),pl?"nowamuzyka":"newmusic",pl?"muzykaniezalezna":"independentmusic"].map(t=>t.normalize("NFKC").replace(/[^\p{L}\p{N}_]/gu,"")).filter(Boolean).map(t=>"#"+t.toLowerCase());
 const hashtags=[...new Set(tags)].slice(0,8).join(" "),full=artist+" – "+title;
 const titles=[full+" ("+(pl?formatPL[format]:format)+")",full,genre?full+" | "+genre:full+" | "+(pl?"Nowa muzyka":"New music")];
 const description=[full,story,genre?(pl?"Gatunek: ":"Genre: ")+genre:"",credits?(pl?"Twórcy i źródła: ":"Credits: ")+credits:"",disclosure,link?(pl?"Posłuchaj: ":"Listen: ")+link:"",pl?"Napisz w komentarzu, co sądzisz o utworze.":"Tell us what you think of the track.",hashtags].filter(Boolean).join("\n\n");
 const caption=[full,story?Array.from(story).slice(0,240).join(""):"",credits,disclosure,link,pl?"Który fragment najbardziej Ci się podoba?":"Which part is your favorite?",hashtags].filter(Boolean).join("\n\n");
 return {titles:[...new Set(titles.map(s=>Array.from(s).slice(0,100).join("")))],description,caption,hashtags};
}
export function storyboard(input){
 const total=Number(input.total),max=Number(input.clip),concept=String(input.concept??"").trim(),style=String(input.style??"").trim(),subject=String(input.subject??"").trim(),ratio=String(input.ratio);
 if(!Number.isInteger(total)||total<5||total>600||!Number.isInteger(max)||max<3||max>30||!concept||concept.length>500||style.length>200||subject.length>200||!["9:16","16:9","1:1"].includes(ratio))throw Error("Enter a concept and valid durations (5–600 seconds, clips of 3–30 seconds).");
 const n=Math.ceil(total/max);if(n>60)throw Error("Use longer clips to keep the plan within 60 scenes.");
 const beats=["Establish the setting and central subject","Introduce a meaningful action or visual motif","Develop movement and emotional contrast","Build toward a visual turning point","Show the consequence or strongest visual moment","Close with a memorable image"];
 return Array.from({length:n},(_,i)=>{const start=Math.floor(i*total/n),end=Math.floor((i+1)*total/n);const beat=n===1?"Establish the subject, develop a visual action and close with a memorable image":beats[i===n-1?5:Math.floor(i*5/(n-1))];return {start,end,prompt:[concept,subject&&"Consistent subject: "+subject,style&&"Visual style: "+style,beat,"Frame: "+ratio,"Duration: "+(end-start)+" seconds","Keep continuity with neighboring scenes; avoid unintended text."].filter(Boolean).join(". ")};});
}
