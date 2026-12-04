(()=>{
 const key='aura_optional_v3',box=document.getElementById('consent');
 const analytics=document.getElementById('allow-analytics'),ads=document.getElementById('allow-ads');
 let activeAnalytics=false,activeAds=false;
 function read(){try{const v=JSON.parse(localStorage.getItem(key)||'null');if(v&&typeof v.analytics==='boolean'&&typeof v.ads==='boolean')return v}catch{}return null;}
 let preference=read();
 function banner(parent,kind){
  if(!parent||parent.querySelector('iframe'))return;
  const frame=document.createElement('iframe');frame.title='Advertisement';frame.loading='lazy';frame.referrerPolicy='no-referrer';frame.setAttribute('sandbox','allow-scripts allow-popups');
  frame.style.cssText='border:0;max-width:100%;display:block;margin:auto';
  const mobile=parent.getBoundingClientRect().width<728;
  if(kind==='banner'){
   const k=mobile?'0145bd638879ae0edaa2e70318c9a12b':'db1960d57597b200aefb48bb9ae8c154',w=mobile?320:728,h=mobile?50:90;
   frame.width=w;frame.height=h;
   frame.srcdoc='<!doctype html><html><body style="margin:0"><script>atOptions={key:"'+k+'",format:"iframe",height:'+h+',width:'+w+',params:{}};<\/script><script src="https://bicea.org/22/'+k+'"><\/script></body></html>';
  }else{
   frame.width='100%';frame.height='300';
   frame.srcdoc='<!doctype html><html><body style="margin:0"><div id="container-710c77ff2287e00bc75801f83d3a8e0b"></div><script async data-cfasync="false" src="https://bicea.org/21/710c77ff2287e00bc75801f83d3a8e0b"><\/script></body></html>';
  }
  parent.replaceChildren(frame);parent.hidden=false;
 }
 function load(v){
  if(v.analytics&&!activeAnalytics){activeAnalytics=true;const el=document.createElement('script');el.src='https://cloud.umami.is/script.js';el.defer=true;el.setAttribute('data-website-id','bdc702c8-89c0-4ba8-9b87-d46700c82245');document.head.append(el);}
  if(v.ads&&!activeAds){activeAds=true;for(const id of ['banner','native-ad']){const parent=document.getElementById(id);if(parent){parent.hidden=false;banner(parent,id==='banner'?'banner':'native');}}}
  // AdSense requires a reviewed, configured CMP; no direct popunder scripts.
 }
 function show(){analytics.checked=preference?.analytics||false;ads.checked=preference?.ads||false;box.hidden=false;}
 function save(v){try{localStorage.setItem(key,JSON.stringify(v))}catch{}const revoke=(activeAnalytics&&!v.analytics)||(activeAds&&!v.ads);preference=v;box.hidden=true;if(revoke){location.reload();return;}load(v);}
 if(preference)load(preference);else show();
 document.getElementById('accept').onclick=()=>save({analytics:true,ads:true});
 document.getElementById('reject').onclick=()=>save({analytics:false,ads:false});
 document.getElementById('save-preferences').onclick=()=>save({analytics:analytics.checked,ads:ads.checked});
 document.getElementById('preferences').onclick=show;
 window.addEventListener('storage',e=>{if(e.key!==key&&e.key!==null)return;const v=read();if((activeAnalytics&&!v?.analytics)||(activeAds&&!v?.ads)){location.reload();return;}preference=v;if(v){box.hidden=true;load(v)}else show();});
})();
