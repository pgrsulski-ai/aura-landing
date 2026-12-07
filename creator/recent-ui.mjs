import {catalog} from './tool-catalog.mjs';
import {recentTools,recordRecent,toolPath} from './recent-core.mjs';
const allowed=new Set(catalog.map(t=>t.id)),key='aura.creator.recent.v1',favKey='aura.creator.favorites.v1',holder=document.getElementById('aura-recent'),favorites=document.getElementById('aura-favorite-tools');
function render(){let recent=[],saved=[];try{recent=recentTools(localStorage.getItem(key),allowed);saved=JSON.parse(localStorage.getItem(favKey)||'[]');if(!Array.isArray(saved))saved=[];}catch{}
function fill(el,ids,empty){if(!el)return;el.replaceChildren();if(!ids.length){const p=document.createElement('p');p.className='muted';p.textContent=empty;el.append(p);return;}for(const id of ids){const t=catalog.find(t=>t.id===id);if(!t)continue;const a=document.createElement('a');a.className='aura-quick-tool';a.href=t.url;a.textContent=t.title;el.append(a);}}fill(holder,recent,'Open a tool to start your history.');fill(favorites,[...new Set(saved.filter(id=>allowed.has(id)))].slice(0,8),'Save tools in the directory to find them here.');}
if(holder||favorites){render();window.addEventListener('storage',e=>{if(e.key===key||e.key===favKey||e.key===null)render();});}
