/* Cloudflare Web Analytics (Cloudflare dashboard token). */
(function () {
  var CF_ANALYTICS_TOKEN = "03c2d758fcee4c20b5e4aa56dc45f663";
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_ANALYTICS_TOKEN }));
  document.head.appendChild(s);
})();
