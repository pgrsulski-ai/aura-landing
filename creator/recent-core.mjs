export function toolPath(path){const m=String(path).match(/^\/tools\/([a-z0-9-]+)\.html$/);return m&&m[1]!=="creator-workspace"?m[1]:null;}
export function recentTools(value,allowed){try{const data=JSON.parse(value);return Array.isArray(data)?[...new Set(data.filter(x=>typeof x==="string"&&allowed.has(x)))].slice(0,8):[];}catch{return [];}}
export function recordRecent(current,id,allowed){return allowed.has(id)?[id,...current.filter(x=>x!==id&&allowed.has(x))].slice(0,8):current.slice(0,8);}
