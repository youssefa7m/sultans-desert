import fs from 'node:fs';
import path from 'node:path';
const root=process.argv[2]||'.', out=process.argv[3]||'dist';
const base=new URL(process.env.SITE_BASE_URL||'https://sultans-desert.youssef-hammou2016.workers.dev/');
if(base.protocol!=='https:' || base.pathname!=='/' || base.search || base.hash) throw Error('SITE_BASE_URL must be an HTTPS origin');
const old='https://youssefa7m.github.io/sultans-desert/';
const rebase=(s)=>s.replaceAll(old,base.href).replaceAll(base.href+'index.html',base.href).replace(new RegExp(base.href.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^"<>\\s]+)\\.html(?=["<>\\s]|$)','g'),base.href+'$1');
fs.mkdirSync(out,{recursive:true});
const allowed=/\.(?:html|js|css|png|webp|jpe?g|xml)$/i;
const files=fs.readdirSync(root,{withFileTypes:true}).filter(x=>x.isFile()&&(allowed.test(x.name)||x.name==='robots.txt'));
for(const f of files){
 let bytes=fs.readFileSync(path.join(root,f.name));
 if(/\.(html|xml|txt)$/i.test(f.name)){
  let s=rebase(bytes.toString('utf8'));
  if(/\.html$/i.test(f.name)) s=s.replace(/<\/head>/i,'<script defer src="ads-measurement.js?v=20270102"></script></head>').replace(/script\.js\?v=20261231ads/g,'script.js?v=20270102duration').replace(/booking-language\.js\?v=20261229cash/g,'booking-language.js?v=20270102duration').replace(/booking-receipt\.js\?v=20261230safety/g,'booking-receipt.js?v=20270102duration').replace(/package-reviews\.js\?v=20261231(?:trust)?/g,'package-reviews.js?v=20270102duration');
  if(/^(?:index|(?:fr|es|ar|it)-index)\.html$/.test(f.name)){
   const schema={"@context":"https://schema.org","@type":"Organization","@id":base.href+'#organization',"name":"Sultans Desert","url":base.href,"logo":base.href+'logo.png',"email":"sultansdesert@gmail.com","telephone":"+212640140173"};
   if(!s.includes('"@type":"Organization"'))s=s.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
  }
  if(/^(?:index|(?:fr|es|ar|it)-index|(?:fr-|es-|ar-|it-)?package-[a-z0-9-]+)\.html$/.test(f.name)) s=s.replace('</body>','<script defer src="live-package-photos.js?v=20270101"></script></body>');
  bytes=Buffer.from(s);
 }
 fs.writeFileSync(path.join(out,f.name),bytes);
}
console.log(`Prepared ${files.length} public files for ${base.href}.`);
