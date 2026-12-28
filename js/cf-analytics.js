/* Cloudflare Web Analytics. Replace CF_ANALYTICS_TOKEN_PLACEHOLDER with the real token. */
(function () {
  var CF_ANALYTICS_TOKEN = "CF_ANALYTICS_TOKEN_PLACEHOLDER";
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_ANALYTICS_TOKEN }));
  document.head.appendChild(s);
})();
