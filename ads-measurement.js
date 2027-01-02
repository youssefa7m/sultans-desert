(() => {
  "use strict";
  const tagId = "AW-18667788527";
  const events = {
    booking: tagId + "/V5rGCLTmvdkdEO-xv8VF",
    whatsapp: tagId + "/7_V7CM7e39odEO-xv8VF"
  };
  const key = "sd-ad-measurement-choice-v1";
  const copy = {
    en: ["Advertising measurement", "Allow Google Ads to measure booking requests and WhatsApp clicks using cookies? Optional. Booking works either way. We do not send your name, phone number or message.", "Allow", "Decline", "Privacy choices", "Google privacy policy"],
    fr: ["Mesure publicitaire", "Autoriser Google Ads à mesurer les demandes de réservation et les clics WhatsApp avec des cookies ? C’est facultatif. Vous pouvez réserver dans tous les cas. Nous ne transmettons ni nom, ni numéro, ni message.", "Accepter", "Refuser", "Choix de confidentialité", "Confidentialité Google"],
    es: ["Medición publicitaria", "¿Permitir que Google Ads mida solicitudes de reserva y clics de WhatsApp mediante cookies? Es opcional. Puedes reservar igualmente. No enviamos tu nombre, teléfono ni mensaje.", "Aceptar", "Rechazar", "Preferencias de privacidad", "Privacidad de Google"],
    it: ["Misurazione pubblicitaria", "Consentire a Google Ads di misurare richieste di prenotazione e clic WhatsApp tramite cookie? È facoltativo. Puoi prenotare comunque. Non inviamo nome, telefono o messaggi.", "Accetta", "Rifiuta", "Preferenze privacy", "Privacy Google"],
    ar: ["قياس الإعلانات", "هل تسمح لـ Google Ads بقياس طلبات الحجز والنقر على واتساب باستخدام ملفات تعريف الارتباط؟ هذا اختياري والحجز متاح في الحالتين. لا نرسل اسمك أو رقم هاتفك أو رسالتك.", "قبول", "رفض", "خيارات الخصوصية", "خصوصية Google"]
  };
  const selectedLang = () => {
    const lang = (new URLSearchParams(location.search).get("lang") || document.documentElement.lang || "en").toLowerCase().split("-")[0];
    return Object.hasOwn(copy,lang) ? lang : "en";
  };
  const allowed = () => {
    try { return localStorage.getItem(key) === "allow"; } catch { return false; }
  };
  const getChoice = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  let choice = getChoice();
  let tagStarted = false;
  const bookings = new Set();
  let lastWA = 0;
  function initTag() {
    if (!allowed()) return;
    if (tagStarted) {
      window.gtag("consent","update",{ad_storage:"granted",analytics_storage:"denied",ad_user_data:"granted",ad_personalization:"denied"});
      return;
    }
    tagStarted = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    window.gtag("consent","default",{ad_storage:"denied",analytics_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    window.gtag("set","ads_data_redaction",true);
    window.gtag("set","allow_ad_personalization_signals",false);
    window.gtag("consent","update",{ad_storage:"granted",analytics_storage:"denied",ad_user_data:"granted",ad_personalization:"denied"});
    window.gtag("js",new Date());
    window.gtag("config",tagId,{send_page_view:false,allow_ad_personalization_signals:false});
    const script = document.createElement("script");
    script.async = true; script.src = "https://www.googletagmanager.com/gtag/js?id=" + tagId;
    document.head.append(script);
  }
  function record(name, extra={}) {
    if (!allowed() || !tagStarted) return false;
    try {
      window.gtag("event","conversion",{send_to:events[name],...extra});
      return true;
    } catch { return false; }
  }
  window.SDAds = Object.freeze({
    booking(id) {
      if (typeof id !== "string" || !/^[a-f0-9-]{36}$/i.test(id) || bookings.has(id)) return;
      if (record("booking",{transaction_id:id})) bookings.add(id);
    },
    whatsapp() {
      if (Date.now() - lastWA < 1200) return;
      if (record("whatsapp")) lastWA = Date.now();
    }
  });
  function revoke() {
    if (tagStarted) window.gtag("consent","update",{ad_storage:"denied",analytics_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    for (const item of document.cookie.split(";")) {
      const name = item.split("=")[0].trim();
      if (/^_gcl_/.test(name)) {
        document.cookie = name + "=; Path=/; Max-Age=0; SameSite=Lax; Secure";
        document.cookie = name + "=; Path=/; Domain=sultansdesert.com; Max-Age=0; SameSite=Lax; Secure";
      }
    }
  }
  function setChoice(next) {
    choice = next;
    try { localStorage.setItem(key,next); } catch { choice = "decline"; }
    if (next === "allow" && allowed()) initTag(); else revoke();
  }
  if (choice === "allow") initTag();
  document.addEventListener("click",event => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    let url; try { url = new URL(link.href,location.href); } catch { return; }
    if (url.protocol === "https:" && ((url.hostname === "wa.me" && url.pathname.replace(/\/$/,"") === "/212640140173") || (url.hostname === "api.whatsapp.com" && url.searchParams.get("phone") === "212640140173"))) window.SDAds.whatsapp();
  },true);
  function mount() {
    if (document.querySelector("#sd-privacy-options")) return;
    const css = document.createElement("style");
    css.textContent = '#sd-privacy-options{font:inherit;display:block;margin:8px auto;padding:3px 8px;background:transparent;border:1px solid currentColor;border-radius:5px;color:inherit;font-size:12px;cursor:pointer} #sd-privacy-panel{box-sizing:border-box;position:fixed;z-index:2147480000;bottom:12px;left:12px;width:min(340px,calc(100vw - 24px));padding:12px 14px;background:#fffdf9;color:#30291f;border:1px solid #d9cbb7;border-radius:10px;box-shadow:0 3px 18px #0002;font:13px/1.45 system-ui,sans-serif;text-align:start} #sd-privacy-panel[hidden],#sd-privacy-options[hidden]{display:none} #sd-privacy-panel strong{display:block;font-size:14px} #sd-privacy-panel p{margin:5px 0;color:inherit;font:inherit} #sd-privacy-panel a{color:#59432b;font-size:11px;text-decoration:underline} #sd-privacy-panel .sd-privacy-buttons{display:flex;gap:8px;margin-top:9px} #sd-privacy-panel button{flex:1;font:inherit;font-weight:600;padding:8px;border:1px solid #8b7357;border-radius:6px;background:#fffdf9;color:#392d20;cursor:pointer;min-height:36px} #sd-privacy-panel button:focus-visible,#sd-privacy-options:focus-visible{outline:2px solid #bd772b;outline-offset:2px}';
    document.head.append(css);
    const locale = selectedLang(), labels = copy[locale];
    const panel = document.createElement("aside");
    panel.id = "sd-privacy-panel"; panel.setAttribute("aria-label",labels[0]); panel.dir = locale === "ar" ? "rtl" : "ltr";
    const heading = document.createElement("strong"); heading.textContent=labels[0];
    const message = document.createElement("p"); message.textContent=labels[1];
    const policy = document.createElement("a"); policy.textContent=labels[5]; policy.href="https://policies.google.com/privacy"; policy.target="_blank"; policy.rel="noopener noreferrer";
    const controls = document.createElement("div"); controls.className="sd-privacy-buttons";
    const accept = document.createElement("button"); accept.type="button"; accept.textContent=labels[2];
    const decline = document.createElement("button"); decline.type="button"; decline.textContent=labels[3];
    controls.append(accept,decline); panel.append(heading,message,policy,controls);
    const settings = document.createElement("button"); settings.id="sd-privacy-options"; settings.type="button"; settings.textContent=labels[4]; settings.hidden = !choice;
    panel.hidden = choice === "allow" || choice === "decline";
    function finish(value) { setChoice(value); panel.hidden=true; settings.hidden=false; }
    accept.addEventListener("click",()=>finish("allow")); decline.addEventListener("click",()=>finish("decline"));
    settings.addEventListener("click",()=>{panel.hidden=!panel.hidden;if(!panel.hidden)accept.focus();});
    (document.querySelector("footer") || document.body).append(settings);
    document.body.append(panel);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",mount,{once:true}); else mount();
})();
