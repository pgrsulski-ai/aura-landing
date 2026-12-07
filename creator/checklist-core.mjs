export function summarize(keys,values){
 if(!Array.isArray(keys)||new Set(keys).size!==keys.length)throw Error("Invalid checklist.");
 const states={done:0,open:0,unchecked:0};
 for(const k of keys){const v=values?.[k];if(v==="done")states.done++;else if(v==="open")states.open++;else states.unchecked++;}
 return {...states,total:keys.length,complete:states.done===keys.length&&keys.length>0};
}
