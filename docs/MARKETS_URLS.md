# Instrument detail URLs

Shared quote-detail route used by Market snapshot rows, category list pages (“All →”), and the homepage daily index heatmap tiles:

```
/ticker/{TICKER}
```

Optional session query (heatmap tiles already append this when a day is selected):

```
/ticker/{TICKER}?date=YYYY-MM-DD
```

Examples:

- https://gotempt.com/ticker/GC (Gold)
- https://gotempt.com/ticker/BTC (Bitcoin)
- https://gotempt.com/ticker/NVDA
- https://gotempt.com/ticker/SPX?date=2026-12-03 (S&P 500, selected session)
- https://gotempt.com/ticker/002343.SZ (A-share)

Directory (no ticker): https://gotempt.com/ticker/

JS helper (already used by the heatmap): `Gotempt.instrumentHref(ticker, date?)`.
`Gotempt.instrumentUrl` is the same function.

Fallback if a new symbol is not yet pre-generated as `site/ticker/{TICKER}.html`:

```
/ticker/?t={TICKER}
```

Regenerate static shells after adding tickers to `prices_cache.json` or `global_indices.json`:

```
python3 _build/generate_instrument_pages.py
```

The detail page reads live figures from `prices_cache.json` (equities, metals, crypto) or `global_indices.json` (heatmap indices). It does not invent prices. If `?date=` has no close, it says so and shows the latest session instead.
