(() => {
'use strict';
const endpoint = 'https://rnytitvqrtliwtsnkaqs.supabase.co/rest/v1/';
const api = 'sb_publishable_MUi5AvqpG0iDh4yK_BkvDQ_-2bDez19';
const headers = {apikey:api,'Content-Type':'application/json'};
const labels = {
 en:{heading:'Guest reviews',sub:'Real experiences, shared by travelers after their completed booking.',all:'All experiences',no:'No published reviews yet',unavailable:'Reviews are temporarily unavailable.',more:'Show more',leave:'Share your experience',instructions:'Enter the invitation code received after your completed booking. Your review is published immediately on the experience you booked.',code:'Private invitation code',name:'First name or nickname (public)',rating:'Your rating',party:'You traveled with',comment:'Your experience',consent:'I agree to publish my nickname, rating, group type and comment. Do not include private information.',send:'Publish my review',sending:'Publishing…',success:'Thank you! Your review is published on your booked experience.',error:'Unable to publish. Check your invitation code and details, or contact us.',review:'review',reviews:'reviews',verified:'Completed booking',solo:'Solo',couple:'Couple',family:'Family',group:'Group'},
 fr:{heading:'Avis des voyageurs',sub:'De vraies expériences, partagées après une réservation effectuée.',all:'Toutes les expériences',no:'Aucun avis publié pour le moment',unavailable:'Les avis sont temporairement indisponibles.',more:'Voir plus',leave:'Partagez votre expérience',instructions:'Entrez le code reçu après votre réservation effectuée. Votre avis est publié directement sur l’expérience réservée.',code:'Code d’invitation privé',name:'Prénom ou pseudonyme (public)',rating:'Votre note',party:'Vous avez voyagé',comment:'Votre expérience',consent:'J’accepte la publication de mon pseudonyme, ma note, mon type de groupe et mon commentaire, sans données privées.',send:'Publier mon avis',sending:'Publication…',success:'Merci ! Votre avis est publié sur l’expérience réservée.',error:'Publication impossible. Vérifiez votre code et les informations ou contactez-nous.',review:'avis',reviews:'avis',verified:'Réservation effectuée',solo:'Solo',couple:'Couple',family:'Famille',group:'Groupe'},
 es:{heading:'Opiniones de viajeros',sub:'Experiencias reales compartidas después de una reserva realizada.',all:'Todas las experiencias',no:'Todavía no hay opiniones publicadas',unavailable:'Las opiniones no están disponibles temporalmente.',more:'Ver más',leave:'Comparte tu experiencia',instructions:'Introduce el código recibido después de tu reserva realizada. Tu opinión se publica directamente en la experiencia reservada.',code:'Código de invitación privado',name:'Nombre o apodo (público)',rating:'Tu valoración',party:'Viajaste con',comment:'Tu experiencia',consent:'Acepto publicar mi apodo, valoración, tipo de grupo y comentario, sin datos privados.',send:'Publicar mi opinión',sending:'Publicando…',success:'¡Gracias! Tu opinión se publicó en la experiencia reservada.',error:'No se pudo publicar. Revisa el código y los datos o contáctanos.',review:'opinión',reviews:'opiniones',verified:'Reserva realizada',solo:'Solo',couple:'Pareja',family:'Familia',group:'Grupo'},
 ar:{heading:'آراء المسافرين',sub:'تجارب حقيقية يشاركها الزبناء بعد إتمام الحجز والنشاط.',all:'جميع التجارب',no:'لا توجد تقييمات منشورة بعد',unavailable:'التقييمات غير متاحة مؤقتاً.',more:'عرض المزيد',leave:'شارك تجربتك',instructions:'أدخل رمز الدعوة الذي تلقيته بعد إتمام النشاط. سيُنشر تقييمك مباشرة في صفحة النشاط الذي حجزته.',code:'رمز الدعوة الخاص',name:'الاسم الأول أو المستعار (للعموم)',rating:'تقييمك',party:'سافرت مع',comment:'تجربتك',consent:'أوافق على نشر الاسم المستعار والتقييم ونوع المجموعة والتعليق دون معلومات خاصة.',send:'نشر تقييمي',sending:'جارٍ النشر…',success:'شكراً! تم نشر تقييمك ضمن النشاط الذي حجزته.',error:'تعذر النشر. تحقق من الرمز والمعلومات أو تواصل معنا.',review:'تقييم',reviews:'تقييمات',verified:'حجز مكتمل',solo:'فردي',couple:'ثنائي',family:'عائلة',group:'مجموعة'},
 it:{heading:'Recensioni dei viaggiatori',sub:'Esperienze vere, condivise dopo il completamento della prenotazione.',all:'Tutte le esperienze',no:'Non ci sono ancora recensioni pubblicate',unavailable:'Recensioni temporaneamente non disponibili.',more:'Mostra altro',leave:'Condividi la tua esperienza',instructions:'Inserisci il codice ricevuto dopo la prenotazione completata. La recensione viene pubblicata direttamente sulla tua esperienza.',code:'Codice di invito privato',name:'Nome o soprannome (pubblico)',rating:'La tua valutazione',party:'Hai viaggiato con',comment:'La tua esperienza',consent:'Acconsento a pubblicare soprannome, valutazione, tipo di gruppo e commento, senza dati privati.',send:'Pubblica recensione',sending:'Pubblicazione…',success:'Grazie! La recensione è pubblicata sulla tua esperienza.',error:'Impossibile pubblicare. Controlla codice e dati oppure contattaci.',review:'recensione',reviews:'recensioni',verified:'Prenotazione completata',solo:'Solo',couple:'Coppia',family:'Famiglia',group:'Gruppo'}
};
const packs = ['Quad 30 min + Camel 20 min','Quad 1 hour + Camel 20 min','Quad 30 min + Lunch','Quad 1 hour + Lunch','Quad 30 min + Dinner','Quad 1 hour + Dinner','Quad 30 min + Camel + Lunch','Quad 1 hour + Camel + Lunch','Quad 30 min + Camel + Dinner','Quad 1 hour + Camel + Dinner','Camel 20 min + Lunch','Camel 20 min + Dinner','Lunch + Pool','Dinner + Pool','Quad Ride — 1 Hour','Private Quad Ride — 1 Hour','Private Quad Ride — 2 Hours','Camel Ride — 20 Minutes','Camel Ride — 1 Hour','Private Camel Ride — 20 Minutes','Private Camel Ride — 1 Hour','Private Standard Buggy — 2 Hours (without transport)','Private Standard Buggy — 2 Hours (with transport)','Private Top Buggy — 2 Hours (without transport)','Private Top Buggy — 2 Hours (with transport)','Traditional Moroccan Lunch','Moroccan Dinner and Show','Hot Air Balloon Ride'];
function lang(){
 const requested = new URLSearchParams(location.search).get('lang');
 const path = location.pathname.match(/\/(fr|es|ar|it)-/);
 let saved; try { if (document.querySelector('[data-sd-package-reviews][data-review-home=true]') && /\/(?:index\.html)?$/.test(location.pathname)) saved=localStorage.getItem('sultans-desert-language'); } catch (_) {}
 return labels[requested] && requested || path?.[1] || (labels[saved] && saved) || (labels[document.documentElement.lang] ? document.documentElement.lang : 'en');
}
const l = lang(), t = labels[l];
const words = {
 fr:[['Private Standard Buggy','Buggy standard privé'],['Private Top Buggy','Buggy premium privé'],['Private Quad Ride','Quad privé'],['Private Camel Ride','Dromadaire privé'],['Quad Ride','Quad'],['Camel Ride','Dromadaire'],['Hot Air Balloon Ride','Montgolfière'],['Traditional Moroccan Lunch','Déjeuner marocain'],['Moroccan Dinner and Show','Dîner marocain et spectacle'],['without transport','sans transport'],['with transport','avec transport'],['2 Hours','2 h'],['1 Hour','1 h'],['1 hour','1 h'],['20 Minutes','20 min'],['Camel','Dromadaire'],['Lunch','Déjeuner'],['Dinner','Dîner'],['Pool','Piscine']],
 es:[['Private Standard Buggy','Buggy estándar privado'],['Private Top Buggy','Buggy premium privado'],['Private Quad Ride','Quad privado'],['Private Camel Ride','Camello privado'],['Quad Ride','Quad'],['Camel Ride','Paseo en camello'],['Hot Air Balloon Ride','Globo aerostático'],['Traditional Moroccan Lunch','Almuerzo marroquí'],['Moroccan Dinner and Show','Cena marroquí y espectáculo'],['without transport','sin transporte'],['with transport','con transporte'],['2 Hours','2 h'],['1 Hour','1 h'],['1 hour','1 h'],['20 Minutes','20 min'],['Camel','Camello'],['Lunch','Almuerzo'],['Dinner','Cena'],['Pool','Piscina']],
 ar:[['Private Standard Buggy','باغي خاص عادي'],['Private Top Buggy','باغي خاص فاخر'],['Private Quad Ride','كواد خاص'],['Private Camel Ride','جولة خاصة بالجمل'],['Quad Ride','كواد'],['Camel Ride','جولة بالجمل'],['Hot Air Balloon Ride','منطاد'],['Traditional Moroccan Lunch','غداء مغربي'],['Moroccan Dinner and Show','عشاء مغربي وعرض'],['without transport','بدون نقل'],['with transport','مع النقل'],['2 Hours','ساعتان'],['1 Hour','ساعة'],['1 hour','ساعة'],['20 Minutes','20 دقيقة'],['30 min','30 دقيقة'],['20 min','20 دقيقة'],['Quad','كواد'],['Camel','جمل'],['Lunch','غداء'],['Dinner','عشاء'],['Pool','مسبح']],
 it:[['Private Standard Buggy','Buggy standard privato'],['Private Top Buggy','Buggy premium privato'],['Private Quad Ride','Quad privato'],['Private Camel Ride','Cammello privato'],['Quad Ride','Quad'],['Camel Ride','Cammello'],['Hot Air Balloon Ride','Mongolfiera'],['Traditional Moroccan Lunch','Pranzo marocchino'],['Moroccan Dinner and Show','Cena marocchina e spettacolo'],['without transport','senza trasporto'],['with transport','con trasporto'],['2 Hours','2 h'],['1 Hour','1 h'],['1 hour','1 h'],['20 Minutes','20 min'],['Camel','Cammello'],['Lunch','Pranzo'],['Dinner','Cena'],['Pool','Piscina']]
};
function label(s){const display=s.replace(/^Quad 1 hour(?= \+)/,l==="ar"?"Quad 40–45 دقيقة":"Quad 40–45 min");return (words[l]||[]).reduce((v,[a,b])=>v.replaceAll(a,b),display)}
function el(tag, className, content){const e=document.createElement(tag);if(className)e.className=className;if(content!==undefined)e.textContent=content;return e}
function stars(r){const e=el('span','sd-rv-stars','★'.repeat(r)+'☆'.repeat(5-r));e.setAttribute('aria-label',r+' / 5');return e}
async function apiCall(path,init={}){
 const res=await fetch(endpoint+path,{...init,headers:{...headers,...init.headers}});
 if(!res.ok)throw new Error('review API');
 return res.json();
}
const root=document.querySelector('[data-sd-package-reviews]');
if(!root)return;
root.dir=l==='ar'?'rtl':'ltr';root.lang=l;root.setAttribute('translate','no');
root.classList.add('sd-rv-section');
const configured=(root.dataset.packNames||'').split('|').filter(Boolean);
const home=root.dataset.reviewHome==='true';
const options=home?packs:configured;
if(!home && !options.length)return;
const banner=el('div','sd-rv-header');
banner.append(el('span','sd-rv-kicker','SULTANS DESERT'),el('h2','',t.heading),el('p','',t.sub));
const summary=el('p','sd-rv-summary');summary.setAttribute('role','status');banner.append(summary);root.append(banner);
const filter=el('select','sd-rv-filter');
filter.setAttribute('aria-label',t.all);
if(home) {const o=el('option','',t.all);o.value='';filter.append(o)}
for(const p of options){const o=el('option','',label(p));o.value=p;filter.append(o)}
if(home||options.length>1)root.append(filter);else filter.value=options[0];
let selected=home?'':options[0], generation=0,offset=0, countAll=0;
let summaries=[];
const grid=el('div','sd-rv-grid');grid.setAttribute('aria-live','polite');root.append(grid);
const more=el('button','sd-rv-more',t.more);more.type='button';more.hidden=true;root.append(more);
const top=home?el('a','sd-rv-top'):null;
if(top){top.hidden=true;top.setAttribute('translate','no');top.href='#reviews';const hero=document.querySelector('.hero h1')||document.querySelector('h1');hero?.insertAdjacentElement('afterend',top)}
function describe(rows){
 const n=rows.reduce((a,r)=>a+Number(r.review_count),0);
 const total=rows.reduce((a,r)=>a+Number(r.review_count)*Number(r.average_rating),0);
 return {n,avg:n?total/n:0};
}
function renderSummary(){
 const all=describe(summaries);countAll=all.n;
 const s=describe(selected?summaries.filter(x=>x.package_name===selected):summaries);
 const describeText=v=>v.n?('★ '+v.avg.toLocaleString(l,{minimumFractionDigits:1,maximumFractionDigits:1})+' / 5 · '+v.n.toLocaleString(l)+' '+(v.n===1?t.review:t.reviews)):t.no;
 summary.textContent=describeText(s);
 if(top){top.hidden=!all.n;top.textContent=all.n?describeText(all):'';}
}
async function getStats(){summaries=await apiCall('rpc/package_review_stats',{method:'POST',body:'{}'});renderSummary()}
function card(r){
 const a=el('article','sd-rv-card');
 const row=el('div','sd-rv-line');row.append(stars(Number(r.rating)),el('span','sd-rv-badge',t.verified));a.append(row,el('h3','',r.display_name),el('p','sd-rv-pack', label(r.package_name)+' · '+(t[r.traveller_type]||r.traveller_type)),el('p','sd-rv-comment',r.comment),el('time','',new Date(r.created_at).toLocaleDateString(l,{year:'numeric',month:'short',day:'numeric'})));return a;
}
async function load(reset=true){
 const g=++generation;
 if(reset){offset=0;grid.replaceChildren()}
 more.hidden=true;
 try{
 const params=new URLSearchParams({select:'id,package_name,display_name,traveller_type,rating,comment,created_at',visible:'eq.true',order:'created_at.desc,id.desc',limit:'12',offset:String(offset)});
 if(selected) params.set('package_name','eq.'+selected);
 const rows=await apiCall('package_reviews?'+params);
 if(g!==generation)return;
 if(reset&&!rows.length)grid.append(el('p','sd-rv-empty',t.no));
 for(const r of rows)grid.append(card(r));offset+=rows.length;
 const n=selected?describe(summaries.filter(x=>x.package_name===selected)).n:countAll;
 more.hidden=offset>=n||!rows.length;
 }catch(e){if(g===generation){grid.replaceChildren(el('p','sd-rv-empty',t.unavailable));more.hidden=true}}
}
filter.addEventListener('change',()=>{selected=filter.value;renderSummary();load()});
more.addEventListener('click',()=>load(false));
function activate(p){
 if(!home||!packs.includes(p))return;
 filter.value=p;selected=p;renderSummary();load();root.scrollIntoView({behavior:'smooth',block:'start'});
}
if(home){
 document.querySelectorAll('button[data-package]').forEach(button=>{
 const p=button.dataset.package;if(!packs.includes(p)||button.parentElement.closest('.sd-rv-section'))return;
 const link=el('button','sd-rv-card-link',t.heading);link.type='button';link.dataset.reviewPack=p;
 link.addEventListener('click',()=>activate(p));button.insertAdjacentElement('afterend',link);
 });
}
function buildForm(){
 const area=el('div','sd-rv-form-wrap');area.append(el('h3','',t.leave),el('p','',t.instructions));
 const form=el('form','sd-rv-form');form.autocomplete='off';
 function field(title, input){const field=el('label','sd-rv-field');field.append(el('span','',title),input);form.append(field);return input}
 const code=el('input');code.type='text';code.required=true;code.maxLength=64;code.placeholder='SDMMT-…';code.spellcheck=false;code.autocomplete='off';field(t.code,code);
 const name=el('input');name.type='text';name.required=true;name.minLength=2;name.maxLength=40;field(t.name,name);
 const ratings=el('fieldset','sd-rv-choices');ratings.append(el('legend','',t.rating));const rateRow=el('div','sd-rv-rating-row');
 for(let i=1;i<=5;i++){const label=el('label','sd-rv-rate');const input=el('input');input.type='radio';input.name='rating';input.value=String(i);input.required=true;const value=el('span','', ''+i);label.append(input,elementStar(i),value);rateRow.append(label)}
 function elementStar(i){const x=el('span','sd-rv-pick-star','★');x.setAttribute('aria-hidden','true');return x}
 ratings.append(rateRow);form.append(ratings);
 const travellers=el('fieldset','sd-rv-choices');travellers.append(el('legend','',t.party));const partyRow=el('div','sd-rv-party-row');
 for(const type of ['solo','couple','family','group']){const lab=el('label','sd-rv-type');const input=el('input');input.type='radio';input.name='traveller';input.value=type;input.required=true;lab.append(input,el('span','',t[type]));partyRow.append(lab)}travellers.append(partyRow);form.append(travellers);
 const comment=el('textarea');comment.rows=4;comment.maxLength=2000;comment.required=true;field(t.comment,comment);
 const consentLabel=el('label','sd-rv-consent');const consent=el('input');consent.type='checkbox';consent.required=true;consentLabel.append(consent,el('span','',t.consent));form.append(consentLabel);
 const submit=el('button','sd-rv-submit',t.send);submit.type='submit';const status=el('p','sd-rv-status');status.setAttribute('role','status');form.append(submit,status);area.append(form);root.append(area);
 form.addEventListener('submit',async e=>{
 e.preventDefault();if(!form.reportValidity())return;
 const raw=code.value.trim();const token=/^sdmmt-/i.test(raw)?raw.toUpperCase():raw.toLowerCase();
 if(!/^(?:SDMMT-[A-F0-9]{16}|[a-f0-9]{64})$/.test(token)){status.textContent=t.error;return}
 submit.disabled=true;status.textContent=t.sending;
 try{
 const data=new FormData(form);
 await apiCall('rpc/submit_package_review',{method:'POST',body:JSON.stringify({p_token:token,p_display_name:name.value.trim(),p_traveller_type:data.get('traveller'),p_rating:Number(data.get('rating')),p_comment:comment.value.trim(),p_publish_consent:consent.checked})});
 form.reset();status.textContent=t.success;
 try{await getStats();await load()}catch{summary.textContent=t.unavailable}
 }catch(e){status.textContent=t.error}finally{submit.disabled=false}
 });
}
buildForm();
(async()=>{try{await getStats()}catch{summary.textContent=t.unavailable;if(top)top.hidden=true}await load()})();
})();
