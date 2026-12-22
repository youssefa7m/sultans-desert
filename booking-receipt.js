/* Sultans Desert: local quote and request PDF. No personal data leaves the
   browser unless the existing contact buttons are used. */
(() => {
  "use strict";
  const packages = {
    "Quad 30 min + Camel 20 min":252,"Quad 1 hour + Camel 20 min":270,
    "Quad 1 hour + Lunch":315,"Quad 1 hour + Dinner":315,
    "Quad 1 hour + Camel + Lunch":405,"Quad 1 hour + Camel + Dinner":405,
    "Camel 20 min + Lunch":225,"Camel 20 min + Dinner":225,
    "Lunch + Pool":180,"Dinner + Pool":180,"Quad 2 hours + Camel + Lunch":585,
    "Buggy 1 hour + Camel + Dinner for 2 people":2250
  };
  const rates = {"Quad Ride — 30 Minutes":180,"Quad Ride — 1 Hour":198,
    "Quad Ride — 2 Hours":342,"Camel Ride — 20 Minutes":100,"Camel Ride — 1 Hour":135};
  const el = id => document.getElementById(id);
  const val = id => el(id)?.value?.trim() || "";
  const mad = n => new Intl.NumberFormat("en", {maximumFractionDigits:0}).format(n) + " MAD";
  let signature, requestId;
  function quote(activity, people, privateMode, transport, option = "") {
    const rows = [], pending = [];
    if (!activity || !Number.isInteger(people) || people < 1 || people > 30)
      return {rows, pending:["Select an experience and a valid number of guests."], total:null, subtotal:0};
    const isPack = Object.hasOwn(packages, activity);
    const base = activity.replace(/^Private /, "").replace(/ \((?:with|without) transport\)$/, "");
    const namedPrivate = /^Private /.test(activity);
    privateMode = privateMode || namedPrivate;
    const camel = /^Camel Ride/.test(base), quad = /^Quad Ride/.test(base);
    if (isPack) {
      if (activity.startsWith("Buggy")) {
        if (people === 2) rows.push(["Package for 2 people", packages[activity]]);
        else pending.push("Buggy package price for this group size");
      } else rows.push([people + " guests × " + mad(packages[activity]), packages[activity]*people]);
      if (privateMode) pending.push("Exclusive private package supplement");
      if (transport === "outside") pending.push("Pickup outside the free 7 km area");
      else if (transport === "included") rows.push(["Eligible package pickup & return", 0]);
    } else {
      if (Object.hasOwn(rates,base)) {
        if (quad && /2 people sharing one quad/i.test(option)) pending.push("Shared-quad activity price");
        else rows.push([people + " guests × " + mad(rates[base]),rates[base]*people]);
      } else pending.push("Activity price");
      if (camel && privateMode) {
        const noTransport = activity.endsWith("(without transport)");
        const withTransport = activity.endsWith("(with transport)");
        const wantsTransport = withTransport || (!noTransport && transport !== "none");
        rows.push([wantsTransport ? "Private camel + round-trip transport" : "Private camel supplement", wantsTransport ? 400 : 150]);
        if (transport === "outside") pending.push("Pickup outside Marrakech; transport price to confirm");
      } else {
        if (privateMode) {
          if (quad && /(?:1 Hour|2 Hours)$/.test(base)) rows.push(["Private quad supplement",700]);
          else pending.push("Private tour supplement");
        }
        if (transport === "paid" || transport === "outside") rows.push(["Round-trip transport",300]);
        if (transport === "outside") pending.push("Pickup outside Marrakech; transport price to confirm");
      }
    }
    const subtotal = rows.reduce((sum, row) => sum + row[1],0);
    return {rows,pending,subtotal,total:pending.length ? null : subtotal};
  }
  function snapshot() {
    const activity = val("activity"), people = Number(val("people"));
    const mode = el("tour-private")?.checked || /^Private /.test(activity) ? "Private" : "Shared / Group";
    const transport = val("booking-transport");
    const option = val("selected-card-option");
    const selectedTransport = el("booking-transport")?.selectedOptions[0]?.textContent.trim() || "Not specified";
    const q = quote(activity,people,mode==="Private",transport,option);
    const result = {name:val("customer-name"),phone:val("customer-phone"),activity,people,mode,
      date:val("date"),option,transport,transportLabel:selectedTransport,notes:val("notes"),
      consent:!!el("review-followup-consent")?.checked,quote:q};
    const key = JSON.stringify(result);
    if (key !== signature) { signature=key; requestId=crypto.randomUUID(); }
    result.id=requestId;
    result.reference="SD-"+requestId.replace(/-/g,"").slice(0,12).toUpperCase();
    result.amount=q.total===null ? (q.rows.length ? mad(q.subtotal)+" known subtotal + price to confirm" : "Price to confirm") : mad(q.total);
    return result;
  }
  function valid(s) {
    return el("booking-form").reportValidity() && s.name.length >= 2 &&
      s.phone.replace(/\D/g,"").length >= 8 && s.activity && /^\d{4}-\d{2}-\d{2}$/.test(s.date) &&
      Number.isInteger(s.people) && s.people>=1 && s.people<=30;
  }
  function updateTransport(reset) {
    const activity=val("activity"), transport=el("booking-transport");
    if (!transport) return;
    const previous=transport.value;
    let options;
    if (activity.endsWith("(without transport)")) options=[["none","No pickup — private camel only"]];
    else if (activity.endsWith("(with transport)")) options=[["paid","Round-trip transport included in private camel supplement"],["outside","Outside Marrakech — confirm transport"]];
    else if (Object.hasOwn(packages,activity)) options=[["included","Pickup & return within 7 km of Koutoubia (included)"],["none","I will meet you at the meeting point"],["outside","Pickup outside the 7 km area — confirm price"]];
    else options=[["none","No transport — I will make my own way"],["paid","Round-trip transport from Marrakech"],["outside","Outside Marrakech — confirm transport"]];
    const key=JSON.stringify(options);
    if (transport.dataset.options!==key) {
      transport.replaceChildren(...options.map(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;return o;}));
      transport.dataset.options=key;
      if (!reset && options.some(([v])=>v===previous)) transport.value=previous;
    } else if(reset) transport.selectedIndex=0;
    transport.disabled = options.length===1;
    refresh();
  }
  function refresh() {
    const q=quote(val("activity"),Number(val("people")),!!el("tour-private")?.checked,val("booking-transport"),val("selected-card-option"));
    el("booking-price").textContent=q.total===null ? (q.rows.length ? mad(q.subtotal)+" + quote" : "Price to confirm") : mad(q.total);
    el("booking-price-label").textContent=q.total===null ? "Known subtotal / quote" : "Estimated total to pay on arrival";
    const list=el("booking-price-lines");
    list.replaceChildren(...q.rows.map(([label, price])=>{const li=document.createElement("li");li.textContent=label+" · "+mad(price);return li;}));
    el("booking-price-note").textContent=q.pending.length ? q.pending.join("; ")+". Final price and availability are confirmed by Sultans Desert." : "Cash on arrival. No online payment. Availability and any special requests must be confirmed.";
  }
  // An image-backed A4 PDF preserves the logo and names in any language.
  // The PDF is generated entirely on-device, without a CDN or external API.
  function imagePDF(canvas) {
    const b64=canvas.toDataURL("image/jpeg",.95).split(",")[1];
    const jpg=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
    const encoder=new TextEncoder(), chunks=[], offsets=[0];let size=0;
    function add(s){const b=typeof s==="string"?encoder.encode(s):s;chunks.push(b);size+=b.length;}
    function obj(n,head,stream){offsets[n]=size;add(n+" 0 obj\n"+head);if(stream){add("\nstream\n");add(stream);add("\nendstream");}add("\nendobj\n");}
    add("%PDF-1.4\n");
    obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
    obj(2,"<< /Type /Pages /Count 1 /Kids [3 0 R] >>");
    obj(3,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>");
    obj(4,"<< /Type /XObject /Subtype /Image /Width "+canvas.width+" /Height "+canvas.height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jpg.length+" >>",jpg);
    const ops=encoder.encode("q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n");obj(5,"<< /Length "+ops.length+" >>",ops);
    const xref=size;add("xref\n0 6\n0000000000 65535 f \n"+offsets.slice(1).map(n=>String(n).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");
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
    field("Guest",s.name);field("Phone / WhatsApp",s.phone);field("Experience",s.activity);
    field("Date • Guests • Tour type",s.date+"   |   "+s.people+" guests   |   "+s.mode);
    field("Transport",s.transportLabel);
    if(s.option)field("Selected option",s.option);
    ctx.fillStyle="#f7efe6";ctx.fillRect(64,y-8,1112,167);
    text(s.quote.total===null?"KNOWN SUBTOTAL / QUOTE":"ESTIMATED TOTAL TO PAY ON ARRIVAL",88,y+35,muted,"700",23);
    for(const line of wrap(s.amount,1058,43,2,"700")){text(line,88,y+86,ink,"700",43);y+=49;}
    y+=123;
    for(const line of wrap(s.quote.rows.map(([l,p])=>l+": "+mad(p)).join("  |  "),1112,26,3)){text(line,64,y,ink,"400",26);y+=32;}
    if(s.quote.pending.length){for(const line of wrap("To confirm: "+s.quote.pending.join("; "),1112,24,2)){text(line,64,y,gold,"600",24);y+=29;}}
    if(s.notes&&y<1435){for(const line of wrap("Requests: "+s.notes,1112,24,Math.min(3,Math.floor((1500-y)/29)))){text(line,64,y,muted,"400",24);y+=29;}}
    ctx.fillStyle="#2e2118";ctx.fillRect(0,1540,1240,214);
    text("PAYMENT: CASH ON ARRIVAL",64,1590,"#fff","700",30);
    text("Send your request by WhatsApp or email. Only our reply confirms the booking.",64,1635,"#fff","400",24);
    text("+212 640 140 173   •   sultansdesert@gmail.com",64,1685,"#f5d3af","600",27);
    return imagePDF(canvas);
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
  window.SDBooking={quote,snapshot,valid,refresh,updateTransport,createPDF};
  document.addEventListener("DOMContentLoaded",()=>{
    const form=el("booking-form");if(!form)return;
    form.addEventListener("input",refresh);form.addEventListener("change",refresh);
    el("download-booking-pdf").addEventListener("click",download);
    updateTransport(true);
  });
})();
