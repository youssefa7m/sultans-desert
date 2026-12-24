(() => {
  "use strict";
  const filters = [...document.querySelectorAll("[data-pack-filter]")];
  const cards = [...document.querySelectorAll("#packs [data-pack-category]")];
  const status = document.getElementById("pack-count");
  const langPicker = document.getElementById("site-language");
  let filter = "all";
  const translations={
    en:{count:n=>n+" packages",quad:"Number of quads (up to 2 guests per quad)",quadOption:n=>n+(n===1?" quad":" quads"),send:"SEND REQUEST BY WHATSAPP ↗",email:"PREFER EMAIL? SEND REQUEST",notice:"When you use a send button, your contact and trip details are saved as a booking request and the chosen messaging app opens. Press Send in that app to get in touch with us. Your booking is not confirmed until we reply."},
    fr:{count:n=>n+" forfaits",quad:"Nombre de quads (2 personnes maximum par quad)",quadOption:n=>n+(n===1?" quad":" quads"),send:"ENVOYER LA DEMANDE PAR WHATSAPP ↗",email:"ENVOYER LA DEMANDE PAR E-MAIL",notice:"Lorsque vous utilisez un bouton d’envoi, vos coordonnées et les détails de votre séjour sont enregistrés comme demande de réservation et l’application choisie s’ouvre. Appuyez sur Envoyer dans cette application. Votre réservation n’est confirmée qu’après notre réponse."},
    es:{count:n=>n+" paquetes",quad:"Número de quads (hasta 2 personas por quad)",quadOption:n=>n+(n===1?" quad":" quads"),send:"ENVIAR SOLICITUD POR WHATSAPP ↗",email:"ENVIAR SOLICITUD POR CORREO",notice:"Al pulsar un botón de envío, tus datos de contacto y de viaje se guardan como solicitud de reserva y se abre la aplicación elegida. Pulsa Enviar en esa aplicación. Tu reserva no se confirma hasta que respondamos."},
    ar:{count:n=>n+" باقة",quad:"عدد الدراجات الرباعية (Quad) — شخصان كحد أقصى لكل دراجة",quadOption:n=>n===1?"دراجة رباعية واحدة":n+" دراجات رباعية",send:"إرسال طلب الحجز عبر واتساب ↗",email:"إرسال الطلب عبر البريد الإلكتروني",notice:"عند الضغط على زر الإرسال، تُحفظ بيانات الاتصال والرحلة كطلب حجز ويُفتح تطبيق المراسلة المختار. اضغط على إرسال داخل التطبيق. لا يصبح الحجز مؤكداً حتى نرد عليك."},
    it:{count:n=>n+" pacchetti",quad:"Numero di quad (massimo 2 persone per quad)",quadOption:n=>n+" quad",send:"INVIA LA RICHIESTA SU WHATSAPP ↗",email:"INVIA LA RICHIESTA VIA E-MAIL",notice:"Quando usi un pulsante di invio, i tuoi recapiti e i dettagli del viaggio vengono salvati come richiesta di prenotazione e si apre l’app scelta. Premi Invia nell’app. La prenotazione è confermata solo dopo la nostra risposta."}
  };
  const locale=()=>translations[langPicker?.value]||translations.en;
  const mark=(element, text)=>{ if(element){element.setAttribute("translate","no");element.classList.add("notranslate");if(element.textContent!==text)element.textContent=text;} };
  const countLabel=document.querySelector('label[for="quad-count"]');
  const quadSelect=document.getElementById("quad-count");
  const localize=()=>{
    const l=locale();
    mark(document.querySelector('#booking-form button[type="submit"]'),l.send);
    mark(document.getElementById("send-email"),l.email);
    mark(document.querySelector(".booking-data-notice"),l.notice);
    mark(countLabel,l.quad);
    if(quadSelect){
      quadSelect.setAttribute("translate","no");quadSelect.classList.add("notranslate");
      [...quadSelect.options].forEach(o=>mark(o,l.quadOption(Number(o.value))));
    }
    if(status)mark(status,l.count(cards.filter(c=>!c.hidden).length));
  };
  const show=(value)=>{
    filter=value;
    filters.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.packFilter===filter)));
    cards.forEach(c=>c.hidden=filter!=="all"&&c.dataset.packCategory!==filter);
    localize();
  };
  filters.forEach(b=>b.addEventListener("click",()=>show(b.dataset.packFilter)));
  langPicker?.addEventListener("change",localize);
  document.addEventListener("DOMContentLoaded",localize,{once:true});
  if(quadSelect)new MutationObserver(localize).observe(quadSelect,{childList:true});
  const date=document.getElementById("date");
  if(date){
    try{
      const parts=new Intl.DateTimeFormat("en",{timeZone:"Africa/Casablanca",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
      const get=type=>parts.find(p=>p.type===type)?.value;
      date.min=[get("year"),get("month"),get("day")].join("-");
    }catch(_){const now=new Date();date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");}
  }
  show("all");
})();
