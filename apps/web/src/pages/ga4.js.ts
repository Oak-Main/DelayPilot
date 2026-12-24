/**
 * `/ga4.js` — Google Analytics 4 and the question that comes before it, as an EXTERNAL same-origin
 * file, because the served `script-src` refuses inline scripts.
 *
 * NOTHING GOOGLE LOADS UNTIL THIS SCRIPT SAYS SO. It adds the gtag.js loader itself:
 *
 *   · a saved answer wins: "yes" loads it, "no" does not;
 *   · with no saved answer, Cloudflare's `/cdn-cgi/trace` on this same address says which country the
 *     request came from. In the EU, EEA, UK and Switzerland, and wherever the country is unknown,
 *     the visitor is asked first. Everywhere else Analytics loads as before.
 *
 * The question is one short line per paragraph on purpose: a wrapped line sits over different page
 * content than the line above it, and the axe contrast rule then cannot decide.
 *
 * The answer is kept in this browser under `dp-analytics`. Every visitor gets an "Analytics choice"
 * button in the footer to change it; saying no also deletes the `_ga` cookies already set.
 *
 * The measurement ID is this site's own GA4 property. GA4 tools configured at the Cloudflare edge
 * (Zaraz) were measured to record no sessions, so the in-page tag is the one that counts.
 */

import type { APIRoute } from 'astro'

/** This site's GA4 measurement ID. */
export const GA4_MEASUREMENT_ID = 'G-PH0X9DNQ3J'

/** EU 27, their outermost regions, EEA, UK with Crown dependencies and Gibraltar, Switzerland. */
const ASK_FIRST =
  'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE ' +
  'AX GF GP MF MQ RE YT IS LI NO GB GG JE IM GI CH'

/** No build-time interpolation beyond the constants, so its bytes are stable from build to build. */
const SOURCE = `(function () {
  var ID = "${GA4_MEASUREMENT_ID}", KEY = "dp-analytics", ASK = "${ASK_FIRST}".split(" ");
  var box, loaded = false;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", ID);
    var tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(tag);
  }

  function clearCookies() {
    var hosts = ["", "; domain=" + location.hostname, "; domain=." + location.hostname];
    document.cookie.split(";").forEach(function (part) {
      var name = part.split("=")[0].trim();
      if (!/^_ga/.test(name)) return;
      hosts.forEach(function (host) {
        document.cookie = name + "=; max-age=0; path=/" + host;
      });
    });
  }

  function choose(answer) {
    try { localStorage.setItem(KEY, answer); } catch (e) {}
    box.remove();
    box = undefined;
    if (answer === "yes") {
      window["ga-disable-" + ID] = false;
      load();
    } else {
      window["ga-disable-" + ID] = true;
      clearCookies();
    }
  }

  function button(text, answer) {
    var el = document.createElement("button");
    el.type = "button";
    el.className = "dp-button dp-button--secondary";
    el.textContent = text;
    el.addEventListener("click", function () { choose(answer); });
    return el;
  }

  function line(words) {
    var el = document.createElement("p");
    el.textContent = words;
    return el;
  }

  function ask(focus) {
    if (!box) {
      box = document.createElement("section");
      box.className = "dpx-consent";
      box.setAttribute("aria-label", "Analytics choice");
      var text = line("May Google Analytics count this visit?");
      var note = line("It sets cookies only if you allow it.");
      var link = document.createElement("a");
      link.href = "/privacy/";
      link.textContent = "Privacy";
      var row = document.createElement("div");
      row.append(button("Allow", "yes"), button("No thanks", "no"), link);
      box.append(text, note, row);
      document.querySelector("header").before(box);
    }
    if (focus) box.querySelector("button").focus();
  }

  var list = document.querySelector("[data-dp-legal]");
  if (list) {
    var item = document.createElement("li"), open = document.createElement("button");
    open.type = "button";
    open.className = "dpx-footer__link dpx-footer__button";
    open.textContent = "Analytics choice";
    open.addEventListener("click", function () { ask(true); });
    item.append(open);
    list.append(item);
  }

  var answer = saved();
  if (answer === "yes") load();
  else if (answer !== "no")
    fetch("/cdn-cgi/trace")
      .then(function (r) { return r.ok ? r.text() : ""; })
      .catch(function () { return ""; })
      .then(function (text) {
        var found = /^loc=([A-Z]{2})$/m.exec(text);
        var place = found ? found[1] : "XX";
        if (saved() || loaded) return;
        if (place === "XX" || ASK.indexOf(place) >= 0) ask(false);
        else load();
      });
})();
`

export const GET: APIRoute = () =>
  new Response(SOURCE, {
    headers: {
      'Content-Type': 'text/javascript; charset=utf-8',
    },
  })
