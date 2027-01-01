(() => {
 'use strict';
 const host='https://rnytitvqrtliwtsnkaqs.supabase.co', root='https://sultansdesert.com/';
 const packId=href=>{
  try{const u=new URL(href,location.href);if(u.origin!==location.origin&&u.origin!==root.slice(0,-1))return null;return u.pathname.match(/(?:^|\/)(?:fr-|es-|ar-|it-)?package-([a-z0-9-]+?)(?:\.html)?\/?$/)?.[1]||null}catch{return null}
 };
 const safeUrl=value=>{
  try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password)return null;if(u.origin===root.slice(0,-1)&&/^\/sd-media-[a-z0-9-]+\.(?:webp|jpe?g|png)$/i.test(u.pathname))return u.href;if(u.origin===host&&/^\/storage\/v1\/object\/public\/website-pack-photos\/[a-z0-9-]+\/[a-f0-9-]+\.jpg$/i.test(u.pathname))return u.href;return null}catch{return null}
 };
 const targets=[];
 const page=packId(location.href);
 if(page){
  const img=document.querySelector('main.pack-layout > img.pack-img, main .detail > img');
  const h=document.querySelector('main h1');
  if(img)targets.push({id:page,img,alt:h?.textContent?.trim()});
 } else {
   for(const c of document.querySelectorAll('article')){
    const a=[...c.querySelectorAll('a[href]')].find(x=>packId(x.href));
    const img=c.querySelector('img');if(a&&img)targets.push({id:packId(a.href),img,alt:c.querySelector('h3')?.textContent?.trim()});
   }
 }
 if(!targets.length)return;
 const old=new Map();
 function apply(photos){
  for(const {id,img,alt} of targets){
   const url=safeUrl(photos[id]);if(!url){const v=old.get(img);if(v){img.src=v.src;img.alt=v.alt;if(v.srcset)img.srcset=v.srcset;else img.removeAttribute('srcset');old.delete(img)}continue}
   if(!old.has(img))old.set(img,{src:img.getAttribute('src'),alt:img.alt,srcset:img.getAttribute('srcset')});
   if(img.src!==url){img.removeAttribute('srcset');img.src=url;if(alt)img.alt=alt;}
  }
 }
 let busy=false;
 async function refresh(){if(busy)return;busy=true;try{const r=await fetch(host+'/functions/v1/website-pack-photo-sync',{cache:'no-store',signal:AbortSignal.timeout?AbortSignal.timeout(5000):undefined});if(r.ok){const result=await r.json();if(result.photos&&typeof result.photos==='object')apply(result.photos)}}catch{}finally{busy=false}}
 refresh();
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();
