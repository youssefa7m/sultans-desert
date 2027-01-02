// Localized booking labels. Values, pricing calculation, receipt and submission code remain untouched.
(() => {
  const picker=document.getElementById('site-language'), form=document.getElementById('booking-form');
  if(!picker || !form) return;
  const text={
    en:["Full name","WhatsApp / phone number","Choose an experience","Preferred date","Number of people","Pickup / transport","Pickup area or special requests","Your full name","Hotel, pickup area or questions","Select an activity or package","Packages","Individual / private activities","Download booking request PDF ↓","Save a copy with your booking reference. This is a request, not a confirmed or paid ticket.","Payment method: Cash on arrival (MAD or EUR)","No online payment is required. Prices are set in MAD; the equivalent EUR amount can be confirmed before the activity. Your request is not confirmed until we reply.","I agree to receive one optional WhatsApp message asking for a review after my experience."],
    fr:["Nom complet","WhatsApp / numéro de téléphone","Choisissez votre excursion","Date souhaitée","Nombre de personnes","Prise en charge / transport","Lieu de prise en charge ou demandes particulières","Votre nom complet","Hôtel, lieu de prise en charge ou questions","Sélectionnez une excursion ou un forfait","Forfaits","Activités individuelles / privées","Télécharger la demande de réservation en PDF ↓","Conservez une copie avec votre référence. Ce document est une demande, pas un billet confirmé ou payé.","Paiement : en espèces à l’arrivée (MAD ou EUR)","Aucun paiement en ligne. Les prix sont fixés en MAD ; le montant équivalent en EUR peut être confirmé avant l’activité. Votre demande ne sera confirmée qu’après notre réponse.","J’accepte de recevoir un message WhatsApp facultatif me demandant un avis après mon excursion."],
    es:["Nombre completo","WhatsApp / teléfono","Elige una experiencia","Fecha preferida","Número de personas","Recogida / transporte","Lugar de recogida o peticiones especiales","Tu nombre completo","Hotel, lugar de recogida o preguntas","Selecciona una experiencia o paquete","Paquetes","Actividades individuales / privadas","Descargar solicitud de reserva en PDF ↓","Guarda una copia con tu referencia. Es una solicitud, no un billete confirmado o pagado.","Pago: en efectivo a la llegada (MAD o EUR)","No se requiere pago en línea. Los precios se fijan en MAD; el importe equivalente en EUR se puede confirmar antes de la actividad. Tu solicitud no se confirma hasta que respondamos.","Acepto recibir un mensaje opcional de WhatsApp para solicitar mi opinión después de la actividad."],
    ar:["الاسم الكامل","واتساب / رقم الهاتف","اختر النشاط","التاريخ المفضل","عدد الأشخاص","مكان الالتقاء / النقل","مكان الالتقاء أو طلبات خاصة","اسمك الكامل","الفندق أو مكان الالتقاء أو الاستفسارات","اختر نشاطاً أو باقة","الباقات","الأنشطة الفردية والخاصة","تحميل طلب الحجز PDF ↓","احتفظ بنسخة تحتوي على مرجع الحجز. هذا طلب وليس تذكرة مؤكدة أو مدفوعة.","طريقة الأداء: نقداً عند الوصول (الدرهم أو اليورو)","لا يلزم الأداء عبر الإنترنت. الأسعار محددة بالدرهم المغربي، ويمكن تأكيد المبلغ المعادل باليورو قبل النشاط. لا يتأكد طلبك حتى نرد عليك.","أوافق على تلقي رسالة اختيارية واحدة عبر واتساب لطلب تقييمي بعد النشاط."],
    it:["Nome completo","WhatsApp / numero di telefono","Scegli un’esperienza","Data preferita","Numero di persone","Punto di ritrovo / trasporto","Punto di ritrovo o richieste speciali","Il tuo nome completo","Hotel, punto di ritrovo o domande","Seleziona un’attività o un pacchetto","Pacchetti","Attività individuali / private","Scarica la richiesta di prenotazione PDF ↓","Conserva una copia con il riferimento della richiesta. Non è un biglietto confermato o pagato.","Pagamento: in contanti all’arrivo (MAD o EUR)","Non è richiesto alcun pagamento online. I prezzi sono fissati in MAD; l’importo equivalente in EUR può essere confermato prima dell’attività. La richiesta è confermata solo dopo la nostra risposta.","Accetto di ricevere un messaggio WhatsApp facoltativo per chiedermi una recensione dopo l’esperienza."]
  };
  const units={
    en:["Quad","30 minutes","1 hour","2 hours","Camel","20 minutes","Lunch","Dinner","Pool","Private","guided","with transport","without transport","Standard Buggy","Top Buggy","Hot Air Balloon Ride","person"],
    fr:["Quad","30 min","1 heure","2 heures","Dromadaire","20 min","Déjeuner","Dîner","Piscine","Privé","avec guide","transport inclus","sans transport","Buggy Standard","Buggy Top","Vol en montgolfière","personne"],
    es:["Quad","30 min","1 hora","2 horas","Dromedario","20 min","Almuerzo","Cena","Piscina","Privado","con guía","transporte incluido","sin transporte","Buggy Standard","Buggy Top","Vuelo en globo","persona"],
    ar:["دراجة رباعية","30 دقيقة","ساعة واحدة","ساعتان","جمل","20 دقيقة","غداء","عشاء","مسبح","خاص","مع مرشد","مع النقل","بدون نقل","عربة باجي عادية","عربة باجي مميزة","منطاد الهواء الساخن","شخص"],
    it:["Quad","30 min","1 ora","2 ore","Dromedario","20 min","Pranzo","Cena","Piscina","Privato","con guida","trasporto incluso","senza trasporto","Buggy Standard","Buggy Top","Volo in mongolfiera","persona"]
  };
  const opts=document.getElementById('activity');
  const originals=[...opts.options].map(o=>o.textContent);
  function mark(e,s){if(!e)return;e.setAttribute('translate','no');e.classList.add('notranslate');if(e.textContent!==s)e.textContent=s;}
  const set=(selector,s)=>mark(document.querySelector(selector),s);
  function localize(){
    const l=text[picker.value]?picker.value:'en', a=text[l],u=units[l];
    ['customer-name','customer-phone','activity','date','people','booking-transport','notes'].forEach((id,i)=>set('label[for="'+id+'"]',a[i]));
    document.getElementById('customer-name').placeholder=a[7];
    document.getElementById('notes').placeholder=a[8];
    [...opts.querySelectorAll('optgroup')].forEach((o,i)=>{o.label=a[10+i];o.setAttribute('translate','no')});
    opts.setAttribute('translate','no');opts.classList.add('notranslate');
    const terms=[[/Private/g,u[9]],[/Standard Buggy/g,u[13]],[/Top Buggy/g,u[14]],[/Hot Air Balloon Ride/g,u[15]],[/\bQuad\b|\bquad\b/g,u[0]],[/40–45 min/g,l==="ar"?"40–45 دقيقة":"40–45 min"],[/30 min(?:utes)?/g,u[1]],[/1 hour/g,u[2]],[/2 hours|2h/g,u[3]],[/Camel|camel/g,u[4]],[/20 min(?:utes)?/g,u[5]],[/Lunch/g,u[6]],[/Dinner/g,u[7]],[/Pool/g,u[8]],[/guided/g,u[10]],[/without transport/g,u[12]],[/with transport|transport included/g,u[11]],[/DH\/person/g,'MAD/'+u[16]]];
    const re=new RegExp(terms.map(([r])=>r.source).join('|'),'g');
    [...opts.options].forEach((o,i)=>mark(o,i===0?a[9]:originals[i].replace(re,x=>terms.find(([r])=>new RegExp('^(?:'+r.source+')$').test(x))[1])));
    set('#download-booking-pdf',a[12]);
    const status=document.getElementById('booking-pdf-status');if(status && (!status.dataset.ready || status.textContent===status.dataset.previous)){mark(status,a[13]);status.dataset.previous=a[13];status.dataset.ready='1';}
    set('.cash-note strong',a[14]);set('.cash-note span',a[15]);
    // Do not replace checkbox or other controls, only the consent's separate text span.
    set('label[for="review-followup-consent"] span',a[16]);
  }
  localize();
  picker.addEventListener('change',localize);
  document.addEventListener('DOMContentLoaded',localize,{once:true});
})();
