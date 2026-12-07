# Analytics (gotempt.com)

Prefer **Cloudflare** analytics already available on the zone for `gotempt.com` (CF account used for this site). Do **not** invent a fake in-site dashboard or a fake beacon token.

## What is available today

1. **Cloudflare dashboard → Analytics** (zone `gotempt.com`): requests, bandwidth, and **country / visits** style traffic views for the zone. This works for traffic that already goes through Cloudflare (Pages / proxy).
2. **Cloudflare Web Analytics** (optional, free product): privacy-friendly site analytics with a small beacon. Can be enabled for `gotempt.com` from the CF dashboard without putting analytics in the main nav.

## Enable Cloudflare Web Analytics (when you want the beacon)

1. Log into Cloudflare (account that owns `gotempt.com`, e.g. Sylvia11ys).
2. Open **Web Analytics** (or **Analytics & Logs → Web Analytics**, depending on UI).
3. **Add a site** → choose `gotempt.com` (or paste the hostname).
4. Cloudflare shows a **beacon snippet** with a real `token=…`. Copy that snippet only — never invent a token.
5. Paste the snippet before `</body>` on site pages (or inject via Cloudflare Pages / Worker / Transform Rule). A placeholder comment already lives in `site/stats.html`.
6. Confirm hits in the Web Analytics dashboard (visits, countries, referers as provided by CF).

## In-site “站点数据” page

- URL: `/stats.html` (obscure, **noindex**, **Disallow** in `robots.txt`).
- Linked only from the **footer copyright line** as tiny text (`foot.stats`), not from L1 nav.
- Explains that real visit/country data is in Cloudflare; does not embed a token until one is created.

## Human site map

- `/site-map.html` — public HTML map of crawlable pages; tiny footer link (`foot.sitemap`).
- Machine sitemap: `/sitemap.xml` (referenced by `robots.txt`). Stats page is omitted from the XML sitemap.
