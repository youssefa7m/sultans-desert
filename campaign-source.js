(() => {
  "use strict";
  const query = new URLSearchParams(location.search);
  const active = query.get("utm_source") === "google" &&
    query.get("utm_medium") === "cpc" &&
    query.get("utm_campaign") === "private_quad_jan2027";
  const label = active ? "Campaign: Google Ads / Private Quad Jan 2027" : "";
  window.SDCampaign = Object.freeze({label});
  if (!active) return;
  // Carry this fixed label through same-site navigation, not to third parties.
  document.addEventListener("DOMContentLoaded", () => {
    for (const a of document.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#")) continue;
      const target = new URL(href, location.href);
      if (target.origin === location.origin &&
          /(?:\.html$|\/$|fr-quad-prive-agafay$|fr-offre-quad-prive$|fr-index$)/.test(target.pathname)) {
        target.searchParams.set("utm_source", "google");
        target.searchParams.set("utm_medium", "cpc");
        target.searchParams.set("utm_campaign", "private_quad_jan2027");
        a.href = target.href;
      } else if (target.origin === "https://wa.me" && target.pathname === "/212640140173") {
        const initial = target.searchParams.get("text") || "Bonjour Sultans Desert, je souhaite en savoir plus sur vos activités.";
        target.searchParams.set("text", initial + "\n" + label);
        a.href = target.href;
      } else if (target.protocol === "mailto:" && target.pathname === "sultansdesert@gmail.com") {
        const initial = target.searchParams.get("body") || "Bonjour Sultans Desert,";
        target.searchParams.set("body", initial + "\n" + label);
        a.href = target.href;
      }
    }
  });
})();
