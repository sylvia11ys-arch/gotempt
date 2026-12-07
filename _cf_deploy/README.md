# Cloudflare Workers static deploy (wispy-hat-7194)

`wrangler.toml` points `[assets].directory` at `../_cf_upload`.

## Prepare upload tree

```bash
# from repo root
rsync -a --delete ./site/ ./_cf_upload/
```

Or use `../scripts/prep_cf_upload.sh`.

## Deploy (manual — do not run from agents unless user asks)

```bash
cd _cf_deploy
npx wrangler deploy
```

`not_found_handling = "404-page"` serves `site/404.html` for unknown paths.
