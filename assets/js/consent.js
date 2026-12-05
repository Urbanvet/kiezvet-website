/* KiezVet consent banner
   - Google (Tag Manager + Google Ads) loads only after the visitor clicks "Akzeptieren".
   - Choice is stored in localStorage ("kv-consent") so the banner is not shown on every visit.
   - Footer link [data-cookie-settings] reopens the banner; rejecting later revokes consent.
   The Consent Mode defaults and window.kvLoadGTM() live in the <head> of every page. */
(function () {
  "use strict";
  var KEY = "kv-consent";
  var VERSION = 1;
  var EN = document.documentElement.lang === "en";
  var privacyUrl = (EN ? "../" : "") + "datenschutz.html";

  var T = EN ? {
    title: "Cookies and Google Ads",
    text: "With your consent we use Google Ads to measure whether our ads bring people to us (for example a phone call) and to show our ads again to visitors later (remarketing). For this, cookies are set and data is sent to Google, also to the USA. You can withdraw your consent at any time via “Cookie settings” at the bottom of every page.",
    more: "Privacy policy (German)",
    accept: "Accept",
    reject: "Decline"
  } : {
    title: "Cookies und Google Ads",
    text: "Mit Ihrer Einwilligung nutzen wir Google Ads, um zu messen, ob unsere Anzeigen Menschen zu uns führen (zum Beispiel einen Anruf), und um Besucherinnen und Besuchern später erneut Anzeigen von uns zu zeigen (Remarketing). Dafür werden Cookies gesetzt und Daten an Google übertragen, auch in die USA. Sie können Ihre Einwilligung jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite widerrufen.",
    more: "Datenschutzerklärung",
    accept: "Akzeptieren",
    reject: "Ablehnen"
  };

  function read() {
    try {
      var c = JSON.parse(window.localStorage.getItem(KEY) || "null");
      return c && c.v === VERSION ? c : null;
    } catch (e) { return null; }
  }
  function save(ads) {
    try { window.localStorage.setItem(KEY, JSON.stringify({ v: VERSION, ads: ads, ts: new Date().toISOString() })); } catch (e) {}
  }
  function gtagSafe() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(arguments);
  }
  function clearGoogleCookies() {
    var names = ["_gcl_au", "_gcl_aw", "_gcl_dc", "_gcl_gb", "_gcl_gs"];
    var host = location.hostname;
    var domains = ["", host, "." + host, "." + host.replace(/^www\./, "")];
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (names.indexOf(name) === -1 && name.indexOf("_gcl_") !== 0) return;
      domains.forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  function accept() {
    save(true);
    gtagSafe("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
    if (typeof window.kvLoadGTM === "function") window.kvLoadGTM();
    hide();
  }
  function reject() {
    var wasLoaded = !!window.kvGTM;
    save(false);
    gtagSafe("consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    clearGoogleCookies();
    hide();
    if (wasLoaded) window.location.reload(); // unload Google scripts that already ran on this page
  }

  var box;
  function build() {
    box = document.createElement("div");
    box.className = "consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-labelledby", "consent-title");
    box.setAttribute("aria-describedby", "consent-text");
    box.innerHTML =
      '<p class="consent-title" id="consent-title">' + T.title + '</p>' +
      '<p class="consent-text" id="consent-text">' + T.text + ' <a href="' + privacyUrl + '"' + (EN ? ' hreflang="de"' : '') + '>' + T.more + '</a></p>' +
      '<div class="consent-actions">' +
        '<button type="button" class="btn btn--primary" data-consent="reject">' + T.reject + '</button>' +
        '<button type="button" class="btn btn--primary" data-consent="accept">' + T.accept + '</button>' +
      '</div>';
    box.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-consent]");
      if (!b) return;
      if (b.getAttribute("data-consent") === "accept") accept(); else reject();
    });
    document.body.appendChild(box);
  }
  function show() {
    if (!box) build();
    box.hidden = false;
    document.documentElement.classList.add("has-consent-banner");
  }
  function hide() {
    if (box) box.hidden = true;
    try { document.dispatchEvent(new Event("kv:consent-answered")); } catch (e) {}
    document.documentElement.classList.remove("has-consent-banner");
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-cookie-settings]");
    if (!t) return;
    e.preventDefault();
    show();
  });

  if (!read()) show();
})();
