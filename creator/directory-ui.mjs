import {matchesTool,loadFavorites} from './directory-core.mjs';
const controls=document.getElementById('tool-directory'),grid=document.getElementById('tool-grid');
if(controls&&grid){
 const search=document.getElementById('tool-search'),category=document.getElementById('tool-category'),only=document.getElementById('tool-saved'),count=document.getElementById('tool-count'),empty=document.getElementById('tool-empty'),notice=document.getElementById('tool-storage');
 const key='aura.creator.favorites.v1',cards=[...grid.querySelectorAll('[data-tool-id]')].map(el=>({el,id:el.dataset.toolId,group:el.dataset.category,text:el.textContent+' '+el.dataset.keywords,title:el.querySelector('h2').textContent}));
 const valid=new Set(cards.map(t=>t.id));let saved=new Set(),persistent=true;
 function unavailable(){persistent=false;notice.hidden=false;notice.textContent='Device storage is unavailable. Favorites are kept for this page visit only.';}
 try{saved=loadFavorites(localStorage.getItem(key),valid);}catch{unavailable();}
 function render(){let shown=0;for(const tool of cards){const selected=saved.has(tool.id);tool.button.setAttribute('aria-pressed',String(selected));tool.button.textContent=selected?'★ Saved':'☆ Save';tool.el.hidden=!matchesTool(tool,search.value,category.value,only.checked,saved);if(!tool.el.hidden)shown++;}count.textContent=shown+' of '+cards.length+' tools · '+saved.size+' saved';empty.hidden=shown!==0;}
 for(const tool of cards){const button=document.createElement('button');button.type='button';button.className='directory-save';button.setAttribute('aria-label','Favorite: '+tool.title);tool.button=button;tool.el.append(button);button.addEventListener('click',()=>{if(saved.has(tool.id))saved.delete(tool.id);else saved.add(tool.id);if(persistent){try{localStorage.setItem(key,JSON.stringify([...saved]));}catch{unavailable();}}render();if(tool.el.hidden)only.focus();});}
 search.addEventListener('input',render);category.addEventListener('change',render);only.addEventListener('change',render);
 document.getElementById('tool-reset').addEventListener('click',()=>{search.value='';category.value='all';only.checked=false;render();search.focus();});
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){saved=loadFavorites(e.key===null?null:e.newValue,valid);render();}});
 const params=new URLSearchParams(location.search);const initial=params.get('category');only.checked=params.get('saved')==='1';search.value=(params.get('q')||'').slice(0,200);if([...category.options].some(o=>o.value===initial))category.value=initial;render();controls.hidden=false;if(location.hash==='#tool-directory')controls.scrollIntoView({block:'start'});
}
