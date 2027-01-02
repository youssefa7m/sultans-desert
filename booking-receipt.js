/* Sultans Desert: local quote and request PDF. No personal data leaves the
   browser unless the existing contact buttons are used. */
(() => {
  "use strict";
  const packages = {
  "Quad 30 min + Camel 20 min": 230,
  "Quad 1 hour + Camel 20 min": 250,
  "Quad 30 min + Lunch": 330,
  "Quad 1 hour + Lunch": 350,
  "Quad 30 min + Dinner": 280,
  "Quad 1 hour + Dinner": 300,
  "Quad 30 min + Camel + Lunch": 380,
  "Quad 1 hour + Camel + Lunch": 400,
  "Quad 30 min + Camel + Dinner": 330,
  "Quad 1 hour + Camel + Dinner": 350,
  "Camel 20 min + Lunch": 300,
  "Camel 20 min + Dinner": 200,
  "Lunch + Pool": 280,
  "Dinner + Pool": 180
};
  const pickupTariffs = {"Quad 30 min + Camel 20 min":[0,340,180,120,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"Quad 1 hour + Camel 20 min":[0,320,140,60,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"Quad 30 min + Lunch":[0,320,140,60,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"Quad 1 hour + Lunch":[0,300,100,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"Quad 30 min + Camel + Lunch":[0,300,80,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"Quad 1 hour + Camel + Lunch":[0,300,40,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"Camel 20 min + Lunch":[0,300,140,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"Lunch + Pool":[0,300,140,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]};
  const rates = {"Camel Ride — 20 Minutes":100,"Camel Ride — 1 Hour":135,
    "Traditional Moroccan Lunch":150,"Moroccan Dinner and Show":180};
  const quads = {"Quad Ride — 1 Hour":200,"Private Quad Ride — 1 Hour":350,"Private Quad Ride — 2 Hours":450};
  const isPrivateQuad = a => /^Private Quad Ride — (?:1 Hour|2 Hours)$/.test(a);
  const privateQuadOfferActive = () => {
    const d = new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Casablanca",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
    const v = Object.fromEntries(d.map(x=>[x.type,x.value]));
    return v.year+v.month+v.day <= "20270129";
  };
  const privateQuadOffer = a => isPrivateQuad(a) && privateQuadOfferActive();
  const privateQuadAmount = (a,people,count) => {
    const standard = quads[a]*count+100*(people-count);
    return privateQuadOffer(a) ? Math.round(standard*.9) : standard;
  };
  const buggy = {"Private Standard Buggy — 2 Hours (without transport)":2000,
    "Private Standard Buggy — 2 Hours (with transport)":2500,
    "Private Top Buggy — 2 Hours (without transport)":3000,
    "Private Top Buggy — 2 Hours (with transport)":4000};
  const isQuad = a => Object.prototype.hasOwnProperty.call(quads,a);
  const isPack = a => Object.prototype.hasOwnProperty.call(packages,a);
  const hasQuad = a => isQuad(a) || (isPack(a) && a.startsWith("Quad"));
  const isEvening = a => isPack(a) && a.includes("Dinner");
  // Fixed departure windows approved by the operator. No exact time is promised.
  const scheduleWindow = a => /^Private (?:Quad Ride|Camel Ride|Standard Buggy|Top Buggy)/.test(a) ? "09:30–11:00" : !isPack(a) ? "" : isEvening(a) ? "13:00–15:00" : a==="Lunch + Pool" ? "09:30–10:30" : "09:00–10:30";
  const scheduleCopy = {"en": ["Departure / pickup", "Morocco local time", "Your guide confirms the exact pickup or camp meeting time."], "fr": ["Départ / prise en charge", "heure locale du Maroc", "Votre guide confirme l’heure exacte et le lieu de rendez-vous."], "es": ["Salida / recogida", "hora local de Marruecos", "Tu guía confirmará la hora exacta y el punto de encuentro."], "ar": ["وقت الانطلاق والاستلام", "بتوقيت المغرب", "سيؤكد المرشد الوقت الدقيق ومكان الالتقاء أو الوصول إلى المخيم."], "it": ["Partenza / prelievo", "ora locale del Marocco", "La guida confermerà l’orario esatto e il punto di incontro."]};
  function showSchedule(){
    const e=el("booking-schedule-window");if(!e)return;
    const w=scheduleWindow(val("activity"));
    e.hidden=!w;if(!w){e.textContent="";return;}
    const language=el("site-language")?.value||"en", [label,tz,note]=scheduleCopy[language]||scheduleCopy.en;
    const minimumCopy = {"en": "Minimum 2 guests.", "fr": "Minimum 2 personnes.", "es": "Mínimo 2 personas.", "ar": "الحد الأدنى شخصان.", "it": "Minimo 2 persone."};
    const strong=document.createElement("bdi");strong.dir="ltr";strong.textContent=w;
    e.replaceChildren(document.createTextNode(label+": "),strong,document.createTextNode(" ("+tz+"). "+note+(isPack(val("activity")) && !isEvening(val("activity")) ? " "+(minimumCopy[language]||minimumCopy.en) : "")));
  }
  const maxGuests = a => isPrivateQuad(a) ? 15 : 30;
  const minGuests = a => (isPack(a) && !isEvening(a)) || a==="Traditional Moroccan Lunch" ? 2 : 1;
  const isBuggy = a => Object.prototype.hasOwnProperty.call(buggy,a);
  const el = id => document.getElementById(id);
  const val = id => el(id)?.value?.trim() || "";
  const mad = n => new Intl.NumberFormat("en", {maximumFractionDigits:0}).format(n) + " MAD";
  function newRequestId() {
    if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    const h = Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
    return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
  }
  let signature, requestId;
  function quote(activity, people, privateMode, transport, count = Math.ceil(people/2)) {
    const rows = [], pending = [];
    if(isPrivateQuad(activity) && people>15)return {rows,pending:["Private quad groups are limited to 15 guests."],total:null,subtotal:0};
    if (!activity || !Number.isInteger(people) || people < 1 || people > 30)
      return {rows,pending:["Select an experience and a valid number of guests."],total:null,subtotal:0};
    privateMode = privateMode || /^Private /.test(activity);
    const packageSelected=isPack(activity);
    const base=activity.replace(/^Private /,"");
    if (packageSelected) {
      rows.push([people+" guest"+(people===1?"":"s")+" × "+mad(packages[activity]),people*packages[activity]]);
      if(people<minGuests(activity)) pending.push("This experience requires at least 2 guests.");
      if(hasQuad(activity)){
        count=Number(count); const baseCount=Math.ceil(people/2);
        if(!Number.isInteger(count)||count<baseCount||count>people) pending.push("Number of quads");
        else if(count>baseCount)rows.push([(count-baseCount)+" extra quad"+(count-baseCount===1?"":"s")+" × "+mad(200),(count-baseCount)*200]);
      }
      if(transport==="outside") pending.push("Pickup outside the 7 km area");
      else if(transport==="included"){
        if(people>18)pending.push("Pickup for more than 18 guests to confirm");
        else if(isEvening(activity))rows.push(["Evening pickup & return within 7 km",0]);
        else rows.push(["Daytime round-trip pickup (booking total)",pickupTariffs[activity][people]]);
      } else if(transport==="none")rows.push(["Meet at camp — no transport",0]);
    } else if(isBuggy(activity)) {
      if(people>2) pending.push("Additional buggies for more than 2 guests");
      else rows.push(["1 buggy, up to 2 guests · "+(activity.includes("(with transport)")?"transport included":"without transport"),buggy[activity]]);
      if(transport==="outside")pending.push("Transport outside Marrakech to confirm");
    } else {
      if(isQuad(activity)) {
        let unit=quads[activity];
        if(privateMode&&activity==="Quad Ride — 1 Hour")unit=450;
        count=Number(count);
        if(!Number.isInteger(count)||count<Math.ceil(people/2)||count>people) pending.push("Number of quads");
        else if(isPrivateQuad(activity)) rows.push(["Private quad · "+people+" guest"+(people===1?"":"s")+" · "+count+" quad"+(count===1?"":"s")+(privateQuadOffer(activity)?" (10% offer)":""),privateQuadAmount(activity,people,count)]);
        else rows.push([count+" quad"+(count===1?"":"s")+" × "+mad(unit),count*unit]);
      } else if(/^Camel Ride/.test(base)) {
        const unit=privateMode?(base.includes("20 Minutes")?150:180):rates[base];
        if(Number.isFinite(unit))rows.push([people+" guests × "+mad(unit),people*unit]);
        else pending.push("Camel price");
      } else if(Object.prototype.hasOwnProperty.call(rates,activity)) {
        if(people<minGuests(activity)) pending.push("This experience requires at least 2 guests.");
        rows.push([people+" guests × "+mad(rates[activity]),people*rates[activity]]);
        if(privateMode)pending.push("Exclusive private experience supplement");
      } else pending.push("Activity price");
      if(transport==="paid"||transport==="outside"){
        if(isPrivateQuad(activity)){
          rows.push(["Private round-trip transport (group total)",people<=3?300:400]);
          if(transport==="outside")pending.push("Outside Marrakech: additional 100–250 MAD per group depending on distance, to confirm");
        } else if(activity==="Hot Air Balloon Ride"||people>18||transport==="outside") pending.push("Transport price to confirm"); else rows.push(["Private round-trip transport",/^Private Camel Ride/.test(activity)&&people===2?300:people<=8?500:950]);
      }
    }
    const subtotal=rows.reduce((sum,row)=>sum+row[1],0);
    return {rows,pending,subtotal,total:pending.length?null:subtotal};
  }
  function quadCount(){
    const count=Number(val("quad-count")),people=Number(val("people"));
    return count||Math.ceil(people/2);
  }
  function updateCount(reset=false){
    const activity=val("activity"),people=Number(val("people")),field=el("quad-count-field"),input=el("quad-count");
    if(!field||!input)return;
    const enabled=hasQuad(activity)&&Number.isInteger(people)&&people>=1&&people<=maxGuests(activity);
    field.hidden=!enabled;input.disabled=!enabled;
    if(!enabled)return;
    const old=Number(input.value), min=Math.ceil(people/2),max=people;
    const key=min+":"+max;
    if(input.dataset.range!==key||reset){
      input.replaceChildren(...Array.from({length:max-min+1},(_,i)=>{const o=document.createElement("option");o.value=min+i;o.textContent=(min+i)+" quad"+(min+i===1?"":"s");return o;}));
      input.dataset.range=key;
      if(!reset&&old>=min&&old<=max)input.value=String(old);
    }
  }
  function snapshot() {
    const activity = val("activity"), people = Number(val("people"));
    const mode = /^Private /.test(activity) ? "Private" : "Standard";
    const transport = val("booking-transport");
    const option = hasQuad(activity) ? quadCount()+" quad"+(quadCount()===1?"":"s")+" (up to 2 guests per quad)" : isBuggy(activity) ? "1 buggy for up to 2 guests" : val("selected-card-option");
    const selectedTransport = el("booking-transport")?.selectedOptions[0]?.textContent.trim() || "Not specified";
    const q = quote(activity,people,mode==="Private",transport,quadCount());
    const result = {name:val("customer-name"),phone:val("customer-phone"),activity,people,mode,
      date:val("date"),scheduleWindow:scheduleWindow(activity),option,transport,transportLabel:selectedTransport,notes:val("notes"),
      consent:!!el("review-followup-consent")?.checked,safetyConsent:window.SDSafety?.consent(activity)||null,quote:q};
    const key = JSON.stringify(result);
    if (key !== signature) { signature=key; requestId=newRequestId(); }
    result.id=requestId;
    result.reference="SD-"+requestId.replace(/-/g,"").slice(0,12).toUpperCase();
    result.amount=q.total===null ? (q.rows.length ? mad(q.subtotal)+" known subtotal + price to confirm" : "Price to confirm") : mad(q.total);
    return result;
  }
  function valid(s) {
    return el("booking-form").reportValidity() && s.name.length >= 2 &&
      s.phone.replace(/\D/g,"").length >= 8 && s.phone.replace(/\D/g,"").length <= 15 && s.activity && /^\d{4}-\d{2}-\d{2}$/.test(s.date) &&
      Number.isInteger(s.people) && s.people>=minGuests(s.activity) && s.people<=maxGuests(s.activity) && (!hasQuad(s.activity)||!!s.safetyConsent);
  }
  function updateTransport(reset) {
    const activity=val("activity"), transport=el("booking-transport");
    if (!transport) return;
    const previous=transport.value;
    let options;
    if (isBuggy(activity) && activity.endsWith("(without transport)")) options=[["none","No pickup — buggy only"]];
    else if (isBuggy(activity) && activity.endsWith("(with transport)")) options=[["paid","Round-trip transport included in buggy price"],["outside","Outside Marrakech — confirm transport"]];
    else if (isPack(activity)) options=[["included",isEvening(activity)?"Free evening pickup & return within 7 km":"Daytime pickup & return within 7 km (calculated below)"],["none","I will come directly to the camp"],["outside","Pickup outside the 7 km area — confirm price"]];
    else options=[["none","No transport — I will make my own way"],["paid","Private round-trip transport from Marrakech"],["outside","Outside Marrakech — confirm transport"]];
    const key=JSON.stringify(options);
    if (transport.dataset.options!==key) {
      transport.replaceChildren(...options.map(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;return o;}));
      transport.dataset.options=key;
      if (!reset && options.some(([v])=>v===previous)) transport.value=previous;
    } else if(reset) transport.selectedIndex=0;
    transport.disabled = options.length===1;
    const peopleField=el("people"); if(peopleField)peopleField.min=String(minGuests(activity));
    updateCount(reset);refresh();
  }
  function refresh() {
    const peopleInput=el("people");if(peopleInput)peopleInput.max=String(maxGuests(val("activity")));
    updateCount();showSchedule();window.SDSafety?.refresh();
    const q=quote(val("activity"),Number(val("people")),/^Private /.test(val("activity")),val("booking-transport"),quadCount());
    el("booking-price").textContent=q.total===null ? (q.rows.length ? mad(q.subtotal)+" + quote" : "Price to confirm") : mad(q.total);
    el("booking-price-label").textContent=q.total===null ? "Known subtotal / quote" : "Estimated total to pay on arrival";
    const list=el("booking-price-lines");
    list.replaceChildren(...q.rows.map(([label, price])=>{const li=document.createElement("li");li.textContent=label+" · "+mad(price);return li;}));
    el("booking-price-note").textContent=q.pending.length ? q.pending.join("; ")+". Final price and availability are confirmed by Sultans Desert." : "Cash on arrival. No online payment. Availability and any special requests must be confirmed.";
    const offer = el("private-quad-offer-note");if(offer){offer.hidden=!privateQuadOffer(val("activity"));}
  }
  // An image-backed A4 PDF preserves the logo and names in any language.
  // The PDF is generated entirely on-device, without a CDN or external API.
  function imagePDF(canvas) {
    const canvases=Array.isArray(canvas)?canvas:[canvas];
    const images=canvases.map(c=>Uint8Array.from(atob(c.toDataURL("image/jpeg",.95).split(",")[1]),ch=>ch.charCodeAt(0)));
    const encoder=new TextEncoder(), chunks=[], offsets=[0];let size=0;
    function add(s){const b=typeof s==="string"?encoder.encode(s):s;chunks.push(b);size+=b.length;}
    function obj(n,head,stream){offsets[n]=size;add(n+" 0 obj\n"+head);if(stream){add("\nstream\n");add(stream);add("\nendstream");}add("\nendobj\n");}
    add("%PDF-1.4\n");
    obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
    obj(2,"<< /Type /Pages /Count "+canvases.length+" /Kids ["+canvases.map((_,i)=>(3+3*i)+" 0 R").join(" ")+"] >>");
    canvases.forEach((c,i)=>{const n=3+3*i,jpg=images[i];
      obj(n,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 "+(n+1)+" 0 R >> >> /Contents "+(n+2)+" 0 R >>");
      obj(n+1,"<< /Type /XObject /Subtype /Image /Width "+c.width+" /Height "+c.height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jpg.length+" >>",jpg);
      const ops=encoder.encode("q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n");obj(n+2,"<< /Length "+ops.length+" >>",ops);
    });
    const count=3+3*canvases.length;
    const xref=size;add("xref\n0 "+count+"\n0000000000 65535 f \n"+offsets.slice(1).map(n=>String(n).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+count+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");
    return new Blob(chunks,{type:"application/pdf"});
  }
  async function createPDF(s) {
    const canvas=document.createElement("canvas");canvas.width=1240;canvas.height=1754;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#fff";ctx.fillRect(0,0,1240,1754);
    const ink="#2e2118", gold="#b36b32", muted="#6f6259";
    const font=(weight,size)=>ctx.font=weight+" "+size+"px Arial, sans-serif";
    const text=(value,x,y,color=ink,weight="400",size=30)=>{font(weight,size);ctx.fillStyle=color;ctx.fillText(String(value),x,y);};
    const wrap=(content,width,size,maxLines=4,weight="400")=>{
      font(weight,size); const lines=[]; let line="";
      for (const word of String(content).replace(/\s+/g," ").split(" ")) {
        const units=ctx.measureText(word).width>width?Array.from(word):[word];
        for(const unit of units){const candidate=line+(line&&units.length===1?" ":"")+unit;
          if(ctx.measureText(candidate).width>width&&line){lines.push(line);line=unit;} else line=candidate;}
      }
      if(line)lines.push(line);
      if(lines.length>maxLines){lines.length=maxLines;while(ctx.measureText(lines[maxLines-1]+"…").width>width)lines[maxLines-1]=lines[maxLines-1].slice(0,-1);lines[maxLines-1]+="…";}
      return lines;
    };
    const logo=new Image();logo.src=new URL("logo.png",location.href).href;
    await logo.decode(); // fail closed: request PDF must always have real logo
    ctx.fillStyle="#f7efe6";ctx.fillRect(0,0,1240,220);
    ctx.drawImage(logo,64,23,193,171);
    text("SULTANS DESERT",300,92,ink,"700",43);
    text("AGAFAY  •  MARRAKECH",300,138,gold,"700",25);
    text("BOOKING REQUEST",64,286,ink,"700",48);
    text("PENDING CONFIRMATION  •  NOT A PAID TICKET",64,339,gold,"700",26);
    text("Reference: "+s.reference,64,394,ink,"700",30);
    ctx.fillStyle="#ded4ca";ctx.fillRect(64,419,1112,2);
    let y=453;
    function field(label,value){
      text(label.toUpperCase(),64,y,muted,"700",22);y+=30;
      for(const line of wrap(value,1110,30,2)){text(line,64,y,ink,"600",30);y+=35;}y+=11;
    }
    field("Guest",s.name);field("Phone / WhatsApp",s.phone);field("Experience",s.activity.replace(/^Quad 1 hour(?= \+)/,"Quad 40–45 min"));
    field("Date • Guests • Tour type",s.date+"   |   "+s.people+" guests   |   "+s.mode);
    field("Transport",s.transportLabel);
    if(s.scheduleWindow)field("Departure / pickup window (Morocco local time)",s.scheduleWindow+" — exact time to be confirmed");
    if(s.option)field("Selected option",s.option);
    ctx.fillStyle="#f7efe6";ctx.fillRect(64,y-8,1112,167);
    text(s.quote.total===null?"KNOWN SUBTOTAL / QUOTE":"ESTIMATED TOTAL TO PAY ON ARRIVAL",88,y+35,muted,"700",23);
    for(const line of wrap(s.amount,1058,43,2,"700")){text(line,88,y+86,ink,"700",43);y+=49;}
    y+=123;
    for(const line of wrap(s.quote.rows.map(([l,p])=>l+": "+mad(p)).join("  |  "),1112,26,3)){text(line,64,y,ink,"400",26);y+=32;}
    if(s.quote.pending.length){for(const line of wrap("To confirm: "+s.quote.pending.join("; "),1112,24,2)){text(line,64,y,gold,"600",24);y+=29;}}
    if(privateQuadOffer(s.activity) && y<1400){text("10% off private quad activity until Jan 29, 2027; transport excluded from discount.",64,y,gold,"600",22);y+=29;}
    if(s.notes&&y<1435){for(const line of wrap("Requests: "+s.notes,1112,24,Math.min(3,Math.floor((1500-y)/29)))){text(line,64,y,muted,"400",24);y+=29;}}
    ctx.fillStyle="#2e2118";ctx.fillRect(0,1540,1240,214);
    text("PAYMENT: CASH ON ARRIVAL (MAD OR EUR)",64,1590,"#fff","700",30);
    text("EUR equivalent: confirm before the activity. Only our reply confirms the booking.",64,1635,"#fff","400",24);
    text("+212 640 140 173   •   sultansdesert@gmail.com",64,1685,"#f5d3af","600",27);
    if(!s.safetyConsent)return imagePDF(canvas);
    const second=document.createElement("canvas");second.width=1240;second.height=1754;
    const c2=second.getContext("2d"),copy=window.SDSafety.getCopy(s.safetyConsent.lang),rtl=s.safetyConsent.lang==="ar";
    c2.fillStyle="#fff";c2.fillRect(0,0,1240,1754);c2.fillStyle="#f7efe6";c2.fillRect(0,0,1240,190);
    c2.drawImage(logo,64,16,166,150);c2.fillStyle=ink;c2.font="700 42px Arial,sans-serif";c2.fillText("SULTANS DESERT",260,88);
    const x=rtl?1176:64;c2.textAlign=rtl?"right":"left";c2.direction=rtl?"rtl":"ltr";
    let y2=245;
    function block(v,size,weight,color,margin=16){
      c2.font=weight+" "+size+"px Arial,sans-serif";c2.fillStyle=color;
      const words=String(v).split(/\s+/),lines=[];let line="";
      for(const w of words){const n=line?line+" "+w:w;if(c2.measureText(n).width>1112&&line){lines.push(line);line=w;}else line=n;}if(line)lines.push(line);
      for(const l of lines){c2.fillText(l,x,y2);y2+=Math.round(size*1.29);}y2+=margin;
    }
    block(copy.title,37,"700",ink,15);block(copy.intro,27,"400",muted,22);
    copy.rules.forEach((rule,i)=>block((i+1)+". "+rule,26,"400",ink,16));
    c2.fillStyle="#e9f1e4";c2.fillRect(64,y2-8,1112,Math.min(200,1510-y2));y2+=30;
    block(copy.accepted,29,"700","#40563b",5);block(copy.accept,25,"600",ink,8);
    block(copy.ref+": "+s.reference,23,"600",muted,4);block(copy.date+": "+s.safetyConsent.at,22,"400",muted,4);
    y2=Math.max(y2+12,1580);block(copy.footer,23,"400",muted,4);
    return imagePDF([canvas,second]);
  }
  async function download() {
    const s=snapshot();
    if(!valid(s)){alert("Please enter valid booking details first.");return;}
    const button=el("download-booking-pdf");button.disabled=true;
    try{
      const blob=await createPDF(s),url=URL.createObjectURL(blob), a=document.createElement("a");
      a.href=url;a.download=s.reference+".pdf";document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      el("booking-pdf-status").textContent="PDF ready. Send your request via WhatsApp or email for confirmation.";
    }catch(error){console.error(error);el("booking-pdf-status").textContent="Could not generate PDF. Please try again.";}
    finally{button.disabled=false;}
  }
  window.SDBooking={quote,snapshot,valid,refresh,updateTransport,createPDF,scheduleWindow,privateQuadOffer,privateQuadOfferActive};
  document.addEventListener("DOMContentLoaded",()=>{
    const form=el("booking-form");if(!form)return;
    if(!privateQuadOfferActive()){document.querySelectorAll("[data-private-quad-discount]").forEach(node=>node.hidden=true);document.querySelectorAll("[data-private-quad-regular]").forEach(node=>node.hidden=false);}
    
    form.addEventListener("input",refresh);form.addEventListener("change",refresh);
    el("download-booking-pdf").addEventListener("click",download);
    el("site-language")?.addEventListener("change",showSchedule);
    updateTransport(true);
  });
})();
