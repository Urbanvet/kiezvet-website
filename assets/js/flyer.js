/* Event pop-up: Weihnachtsfest & Eröffnungsparty, Sa 12.12.2026, 14–18 Uhr.
   - Shown once per visit: on the first page someone opens (sessionStorage), again on a later visit.
   - Never after the party ends (12.12.2026 18:00).
   - Waits until the cookie banner has been answered, so only one window is open at a time.
   - Closes via ✕, the "Schließen" button, a click on the dark background or Escape.
   To remove after the event: delete this file's <script> tag (or just let it expire). */
(function () {
  "use strict";
  var KEY = "kv-flyer-xmas26";
  var END = Date.UTC(2026, 11, 12, 17, 0, 0); // 12.12.2026 18:00 Berlin (UTC+1)
  if (Date.now() > END) return;

  var EN = document.documentElement.lang === "en";
  var root = "/"; // site lives at the domain root (kiezvet.de)

  var T = EN ? {
    label: "Invitation: Christmas party & opening, Saturday 12 December, 2–6 pm, Friesenstraße 5",
    alt: "Invitation: Christmas party and opening party of KiezVet & UrbanVet on Saturday, 12 December, 2–6 pm at Friesenstraße 5, 10965 Berlin. Food and drinks for all guests, treats for your pets, and a painter draws portraits of your animals.",
    close: "Close"
  } : {
    label: "Einladung: Weihnachtsfest & Eröffnungsparty, Samstag 12.12., 14–18 Uhr, Friesenstraße 5",
    alt: "Herzliche Einladung zum Weihnachtsfest und zur Eröffnungsparty der Tierarztpraxis KiezVet & UrbanVet am Samstag, 12.12., von 14 bis 18 Uhr in der Friesenstraße 5, 10965 Berlin. Essen und Trinken für alle Gäste, Leckerlis für eure Vierbeiner und eine Malerin zeichnet Porträts eurer Tiere.",
    close: "Schließen"
  };

  function consentAnswered() { try { return !!window.localStorage.getItem("kv-consent"); } catch (e) { return true; } }

  function seen() { try { return !!window.sessionStorage.getItem(KEY); } catch (e) { return false; } }
  function markSeen() { try { window.sessionStorage.setItem(KEY, "1"); } catch (e) {} }

  var box, lastFocus;
  function close() {
    if (!box) return;
    box.hidden = true;
    document.documentElement.classList.remove("has-flyer");
    document.removeEventListener("keydown", onKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onKey(e) { if (e.key === "Escape") close(); }

  function show() {
    if (seen()) return;
    markSeen();
    var img = root + "assets/img/flyer-weihnachtsfest";
    lastFocus = document.activeElement;
    box = document.createElement("div");
    box.className = "flyer";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", T.label);
    box.innerHTML =
      '<div class="flyer-panel">' +
        '<button type="button" class="flyer-x" aria-label="' + T.close + '">&times;</button>' +
        '<picture>' +
          '<source type="image/webp" srcset="' + img + '-600.webp 600w, ' + img + '-1000.webp 1000w" sizes="(max-width: 700px) 92vw, 560px">' +
          '<img src="' + img + '.jpg" width="1000" height="1414" alt="' + T.alt + '">' +
        '</picture>' +
        '<button type="button" class="btn btn--primary flyer-close">' + T.close + '</button>' +
      '</div>';
    box.addEventListener("click", function (e) {
      if (e.target === box || e.target.closest(".flyer-x") || e.target.closest(".flyer-close")) close();
    });
    document.body.appendChild(box);
    document.documentElement.classList.add("has-flyer");
    document.addEventListener("keydown", onKey);
    box.querySelector(".flyer-x").focus({ preventScroll: true });
  }

  function start() { setTimeout(show, 400); }
  if (consentAnswered()) start();
  else document.addEventListener("kv:consent-answered", start, { once: true });
})();
