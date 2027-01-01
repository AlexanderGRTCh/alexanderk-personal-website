// A single coarse hint from the immediately preceding page. No storage or beacon.
(function () {
  "use strict";
  function classify() {
    if (!document.referrer) return "direct_unknown";
    var previous;
    try { previous = new URL(document.referrer); } catch (_) { return "unavailable"; }
    if (previous.origin === window.location.origin) {
      if (/^\/(?:index(?:\.html)?)?$/.test(previous.pathname)) return "home";
      if (/^\/work(?:\.html|\/)?$/.test(previous.pathname)) return "work";
      if (/^\/projects\/?$/.test(previous.pathname)) return "projects";
      if (/^\/get-streakup(?:\.html|\/)?$/.test(previous.pathname)) return "redirect";
      return "internal";
    }
    var host = previous.hostname;
    var sources = {
      "google.com":"google", "google.ca":"google", "bing.com":"bing", "duckduckgo.com":"duckduckgo",
      "instagram.com":"instagram", "tiktok.com":"tiktok", "youtube.com":"youtube", "youtu.be":"youtube",
      "facebook.com":"facebook", "linkedin.com":"linkedin", "lnkd.in":"linkedin", "github.com":"github",
      "reddit.com":"reddit", "x.com":"x", "t.co":"x", "twitter.com":"x",
      "alexanderkemos.ca":"alexanderkemos", "ktisisarc.com":"ktisisarc", "ktisisarc.ca":"ktisisarc"
    };
    for (var key of Object.keys(sources)) {
      if (host === key || host.endsWith("." + key)) return sources[key];
    }
    return "other";
  }
  var via = classify();
  window.streakUpVia = via;
  var test = new URLSearchParams(window.location.search).get("su_test") === "1";
  document.querySelectorAll('a[href^="https://www.ktisisarc.com/su/web/ak_"], a.work-download[href^="/get-streakup?"]').forEach(function (a) {
    var link = new URL(a.href);
    link.searchParams.set("via", via);
    if (test) link.searchParams.set("su_test", "1");
    a.href = link.href;
  });
}());
