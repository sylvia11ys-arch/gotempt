# Daily news publish → home banner carousel

When publishing the day’s news articles, **also refresh the home 3-slide banner**.

## Shared index

`site/data/news_index.json` is the source of truth for the home carousel:

- `carousel` — newest **3** articles (order = slide order)
- `articles` — full newest-first catalog (optional helper for Q&A / tools)
- Each item: `slug`, `href`, `cover`, `date`, `cat`, `titleKey`, `titles` (`zh`/`en`/`it`/`de`/`ja`)

The home hero (`#heroBanner`) SSR-renders the current top 3, then **fetches** `/data/news_index.json` on load so a JSON-only update still swaps slides after deploy.

## Checklist (each publish)

1. Write article HTML under `site/news/<slug>.html` with unique cover at `site/assets/news-covers/<slug>.jpg`.
2. Prepend the card on `site/news/index.html`.
3. Prepend into `site/data/news_index.json` → set `carousel` to the newest **3**; bump `updated`.
4. Add/refresh i18n `titleKey` strings in `site/assets/site.js` (all 5 langs) and prepend `NEWS_CATALOG`.
5. Update the home news block in `site/index.html`: keep one featured story plus a short recent list in a single side column (about 4 items; **5 stories total**). Do not dump the archive onto the homepage — full history stays on `/news/`. Side-list thumbs must be real `<img class="nc-mini-thumb">` tags pointing at `assets/news-covers/<slug>.jpg` (do not rely only on CSS `data-cover` rules; missing rules used to fall back to the same `markets.jpg`). Every visible story needs a unique, topic-specific cover; never reuse one image for multiple slugs.
6. SSR slides in `site/index.html` `#hbTrack` should match the top 3 (or rely on JSON fetch after deploy).
7. Sync + deploy: `scripts/prep_cf_upload.sh` then `cd _cf_deploy && npx wrangler deploy` (worker `wispy-hat-7194` → https://gotempt.com/).

## Routine note

Any scheduled “daily news” routine must include steps 3–5 (especially `news_index.json` carousel) so the home banner rotates with that day’s top articles—not only the news list page.
