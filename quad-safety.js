(function(){
  "use strict";
  const copies={
    en:{title:"Quad safety: enjoy the desert safely",intro:"We are here to give you a great experience. Please follow these rules so everyone can enjoy the ride safely.",rules:[
      "Wear a properly fitted, fastened helmet and protective equipment throughout the ride.",
      "Follow your guide in single file, keep a safe distance, and stay on the designated route. Never overtake the guide or other riders. No drifting, racing, wheelies or stunts.",
      "The guide sets a safe pace according to the terrain, conditions and your driving ability. Only drive when the guide approves. The guide may slow or stop the activity if anyone rides unsafely.",
      "Drivers must be at least 17 and approved by the guide. Never ride under the influence of alcohol or drugs. Passengers may ride only on vehicles designed and approved for their number of occupants.",
      "If you have a heart condition or another health concern, consult a healthcare professional before taking part, even as a passenger. Do not drive if it is not medically appropriate. If cleared to participate, discuss riding as a passenger with the guide on a suitable vehicle.",
      "Tell your guide immediately if you feel unwell, dizzy, short of breath or uncomfortable; stop safely when instructed."
    ],accept:"I have read the quad safety rules and agree to follow them. I will explain them to everyone in my party.",accepted:"Safety rules accepted",ref:"Booking reference",date:"Acceptance time (UTC)",footer:"Your safety and enjoyment come first. This is a booking request, not a confirmed ticket."},
    fr:{title:"Sécurité en quad : profitez du désert en toute prudence",intro:"Nous sommes là pour vous faire vivre une belle expérience. Respectez ces consignes pour que chacun profite de la balade en toute sécurité.",rules:[
      "Portez un casque bien ajusté et attaché ainsi que les équipements de protection pendant toute la balade.",
      "Suivez le guide en file indienne, gardez vos distances et restez sur le parcours prévu. Ne dépassez jamais le guide ni les autres participants. Dérapages volontaires, courses, roues arrière et figures interdits.",
      "Le guide adapte l’allure au terrain, aux conditions et à votre capacité de conduite. Ne conduisez qu’avec son accord. Il peut ralentir ou arrêter l’activité en cas de conduite dangereuse.",
      "Il faut avoir au moins 17 ans pour conduire et obtenir l’accord du guide. Alcool et drogues interdits. Les passagers ne peuvent prendre place que sur un véhicule conçu et autorisé pour le nombre d’occupants.",
      "En cas de problème cardiaque ou de santé, demandez l’avis d’un professionnel de santé avant de participer, même comme passager. Ne conduisez pas si cela est déconseillé. Si votre participation est autorisée, discutez avec le guide de la possibilité de voyager comme passager sur un véhicule adapté.",
      "Prévenez immédiatement le guide si vous vous sentez mal, étourdi, essoufflé ou inconfortable ; arrêtez-vous en sécurité selon ses consignes."
    ],accept:"J’ai lu les consignes de sécurité en quad et je m’engage à les respecter. Je les expliquerai à tous les membres de mon groupe.",accepted:"Consignes de sécurité acceptées",ref:"Référence de réservation",date:"Acceptation (UTC)",footer:"Votre sécurité et votre plaisir passent avant tout. Ceci est une demande, pas un billet confirmé."},
    es:{title:"Seguridad en quad: disfruta del desierto con prudencia",intro:"Queremos que vivas una experiencia inolvidable. Sigue estas normas para que todos disfruten de la ruta con seguridad.",rules:[
      "Usa un casco bien ajustado y abrochado y el equipo de protección durante todo el recorrido.",
      "Sigue al guía en fila, mantén una distancia segura y no salgas de la ruta indicada. Nunca adelantes al guía ni a otros participantes. No se permiten derrapes intencionados, carreras, caballitos ni acrobacias.",
      "El guía fija un ritmo seguro según el terreno, las condiciones y tu habilidad. Conduce solo con su permiso; puede reducir la velocidad o detener la actividad si alguien conduce de forma peligrosa.",
      "Edad mínima para conducir: 17 años y autorización del guía. No conduzcas bajo los efectos del alcohol o drogas. Los pasajeros solo pueden viajar en vehículos diseñados y autorizados para su número de ocupantes.",
      "Si tienes una afección cardíaca u otro problema de salud, consulta a un profesional sanitario antes de participar, incluso como pasajero. No conduzcas si no es médicamente adecuado. Si puedes participar, habla con el guía sobre viajar como pasajero en un vehículo apropiado.",
      "Avisa de inmediato al guía si te encuentras mal, tienes mareos, falta de aire o molestias; detente con seguridad cuando te lo indique."
    ],accept:"He leído las normas de seguridad en quad y me comprometo a cumplirlas. Se las explicaré a todo mi grupo.",accepted:"Normas de seguridad aceptadas",ref:"Referencia de reserva",date:"Aceptación (UTC)",footer:"Tu seguridad y disfrute son lo primero. Esta es una solicitud, no una reserva confirmada."},
    ar:{title:"سلامة الكواد: استمتعوا بالصحراء بأمان",intro:"نحن هنا لنقدم لكم تجربة رائعة. يرجى الالتزام بهذه التعليمات حتى يستمتع الجميع بالجولة بأمان.",rules:[
      "ارتدوا خوذة مناسبة ومربوطة بإحكام ومعدات الوقاية طوال الجولة.",
      "اتبعوا المرشد في صف واحد واتركوا مسافة آمنة والتزموا بالمسار المحدد. يمنع تجاوز المرشد أو المشاركين، والانزلاق المتعمد والسباق والقيادة على عجلتين والحركات الاستعراضية.",
      "يحدد المرشد السرعة الآمنة حسب المسار والظروف وقدرة السائق. لا تقودوا إلا بعد موافقته. يمكنه إبطاء الجولة أو إيقافها عند القيادة الخطرة.",
      "الحد الأدنى لسن السائق 17 سنة مع موافقة المرشد. يمنع القيادة تحت تأثير الكحول أو المخدرات. يسمح بالركاب فقط على مركبة مصممة ومعتمدة لعددهم.",
      "إذا كنتم تعانون من مشكلة في القلب أو حالة صحية أخرى، استشيروا مختصاً صحياً قبل المشاركة، حتى بصفتكم ركاباً. لا تقودوا إذا كان ذلك غير مناسب طبياً. وإذا سمح لكم بالمشاركة، ناقشوا مع المرشد إمكانية الركوب كمرافق على مركبة مناسبة.",
      "أخبروا المرشد فوراً إذا شعرتم بالتعب أو الدوار أو ضيق التنفس أو عدم الارتياح، وتوقفوا بأمان وفق تعليماته."
    ],accept:"قرأت تعليمات سلامة الكواد وأوافق على الالتزام بها وشرحها لجميع أفراد مجموعتي.",accepted:"تمت الموافقة على تعليمات السلامة",ref:"مرجع طلب الحجز",date:"وقت الموافقة (UTC)",footer:"سلامتكم واستمتاعكم أولويتنا. هذا طلب حجز وليس تذكرة مؤكدة."},
    it:{title:"Sicurezza in quad: goditi il deserto con prudenza",intro:"Vogliamo offrirti una splendida esperienza. Segui queste regole affinché tutti possano godersi il percorso in sicurezza.",rules:[
      "Indossa sempre un casco della misura giusta, allacciato, e le protezioni durante tutta l’escursione.",
      "Segui la guida in fila, mantieni la distanza di sicurezza e resta sul percorso indicato. Non superare la guida o gli altri partecipanti. Derapate volontarie, gare, impennate e acrobazie vietate.",
      "La guida stabilisce un ritmo sicuro secondo il terreno, le condizioni e la tua capacità. Guida solo con la sua approvazione; può rallentare o fermare l’attività in caso di guida pericolosa.",
      "Per guidare occorre avere almeno 17 anni e l’approvazione della guida. Vietato guidare sotto l’effetto di alcol o droghe. I passeggeri possono salire solo su veicoli progettati e autorizzati per quel numero di occupanti.",
      "Se hai problemi cardiaci o altre condizioni di salute, consulta un professionista sanitario prima di partecipare, anche come passeggero. Non guidare se non è appropriato dal punto di vista medico. Se autorizzato a partecipare, valuta con la guida il viaggio come passeggero su un veicolo adatto.",
      "Avvisa subito la guida se ti senti male, hai vertigini, fiato corto o disagio; fermati in sicurezza secondo le istruzioni."
    ],accept:"Ho letto le regole di sicurezza in quad e mi impegno a rispettarle. Le spiegherò a tutti i membri del gruppo.",accepted:"Regole di sicurezza accettate",ref:"Riferimento prenotazione",date:"Accettazione (UTC)",footer:"La tua sicurezza e il tuo divertimento vengono prima di tutto. Questa è una richiesta, non una prenotazione confermata."}
  };
  const el=id=>document.getElementById(id);
  const applies=a=>/(^|\s)quad(\s|$)/i.test(a||"");
  const language=()=>copies[el("site-language")?.value]?el("site-language").value:"en";
  const getCopy=(l=language())=>copies[l]||copies.en;
  let acceptedAt=null,renderedLang=null;
  function refresh(){
    const field=el("quad-safety-field"),check=el("quad-safety-accept"),active=applies(el("activity")?.value);
    if(!field||!check)return;
    field.hidden=!active;check.disabled=!active;check.required=active;
    if(!active){check.checked=false;acceptedAt=null;}
    const lang=language();
    if(renderedLang===lang)return;
    renderedLang=lang;
    const c=getCopy(lang);
    for(const id of ["quad-safety-info","quad-safety-field"]){
      const box=el(id);if(!box)continue;
      box.querySelector(".sd-safety-title").textContent=c.title;
      box.querySelector(".sd-safety-intro").textContent=c.intro;
      box.querySelector(".sd-safety-rules").replaceChildren(...c.rules.map(rule=>{const li=document.createElement("li");li.textContent=rule;return li;}));
      box.dir=lang==="ar"?"rtl":"ltr";box.classList.add("notranslate");box.setAttribute("translate","no");
    }
    el("quad-safety-accept-label").textContent=c.accept;
  }
  function consent(a){if(!applies(a))return null;return el("quad-safety-accept")?.checked&&acceptedAt?{version:"QD-SAFETY-20261230",at:acceptedAt,lang:language()}:null;}
  function record(c){return c?"Quad safety rules accepted ("+c.version+", "+c.lang+", "+c.at+")":"";}
  document.addEventListener("DOMContentLoaded",()=>{
    el("quad-safety-accept")?.addEventListener("change",e=>{acceptedAt=e.target.checked?new Date().toISOString():null;});
    el("site-language")?.addEventListener("change",refresh);
    new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});refresh();
  });
  window.SDSafety={applies,refresh,consent,record,getCopy};
})();
