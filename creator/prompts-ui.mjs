import {matchesPrompt} from './prompts-core.mjs';
const $=id=>document.getElementById(id),grid=$('prompt-grid');
if(grid){const search=$('prompt-search'),genre=$('prompt-genre'),mood=$('prompt-mood'),vocal=$('prompt-vocal'),count=$('prompt-count'),empty=$('prompt-empty'),random=$('prompt-random'),cards=[...grid.querySelectorAll('[data-prompt-card]')].map(el=>({el,title:el.querySelector('h2').textContent,prompt:el.querySelector('.prompt').textContent,genre:el.dataset.genre,mood:el.dataset.mood,vocal:el.dataset.vocal}));let visible=[];
function filter(){visible=cards.filter(x=>matchesPrompt(x,search.value,genre.value,mood.value,vocal.value));const set=new Set(visible);for(const x of cards)x.el.hidden=!set.has(x);count.textContent=visible.length+' of '+cards.length+' prompts';empty.hidden=visible.length!==0;random.disabled=!visible.length;}
function clear(){search.value='';genre.value='';mood.value='';vocal.value='';filter();}
for(const el of [search,genre,mood,vocal])el.addEventListener(el===search?'input':'change',filter);
$('prompt-reset').addEventListener('click',()=>{clear();search.focus();});random.addEventListener('click',()=>{if(!visible.length)return;const x=visible[Math.floor(Math.random()*visible.length)];x.el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});x.el.querySelector('button').focus({preventScroll:true});});
function revealHash(){const id=location.hash.slice(1),x=cards.find(c=>c.el.id===id);if(!x)return;if(x.el.hidden)clear();x.el.scrollIntoView({block:'start'});}
window.addEventListener('hashchange',revealHash);filter();if(location.hash)requestAnimationFrame(revealHash);
}