import {calculate} from './creative-core.mjs';
for(const form of document.querySelectorAll('form[data-creative]')){
 const out=form.querySelector('[data-output]'),status=form.querySelector('[data-status]');let value='',variant=0;
 const set=(el,v)=>{el.textContent=v;};
 form.addEventListener('submit',e=>{e.preventDefault();try{value=calculate(form.dataset.creative,{...Object.fromEntries(new FormData(form)),variant:variant++});set(out,value);set(status,'Result ready.');}catch(err){value='';set(out,'No result.');set(status,err.message);}});
 form.addEventListener('input',()=>{value='';set(status,'Inputs changed. Generate a fresh result before copying.');});
 form.querySelector('[data-copy-output]').addEventListener('click',async()=>{if(!value){set(status,'Generate a result first.');return;}try{await navigator.clipboard.writeText(value);set(status,'Copied.');}catch{set(status,'Clipboard unavailable. Select the result and copy it manually.');}});
}