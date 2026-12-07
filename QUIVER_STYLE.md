# QuiverQuant-style restyle notes

日期：2026-10-15（Asia/Shanghai）

## Intent

用户：类似 QuiverQuant，但不卖接口，直接形成看板在网页。

参考 [Quiver Quantitative](https://www.quiverquant.com/) 的 **数据看板产品站** 气质：深色友好、专业 quant chrome、首页展示活数据片段、主 CTA 打开看板。  
**刻意不做**：API / 定价 / developer 区块。

## Design decisions

| 项 | 决定 |
|----|------|
| 产品定位 | 首页 = landing + live snippets；`dashboard.html` = 主产品 |
| 主导航 | 首页 / 看板 / 笔记 / 来源（原「分析」「博客」改名） |
| 看板页内锚点 | 总览 · 评分 · 图 · 表（去掉「归因」顶栏入口；来源段仍在页底） |
| 主 CTA | 「打开看板」 |
| 布局 | max-width 1280px；市场卡 3→2→1；固定顶栏 `position:fixed` 保留 |
| Logo | `assets/logo.png` 透明底、无白底 chip；缓存 `?v=6` |
| 文案 | 白话中文、第一人称 / gotempt；少 AI 腔 |
| 数据 | 仍由 `data/ledger.json` 驱动；胜率公式未改 |

## Homepage structure

1. Hero 双栏：卖点 + **看板预览表**（最近 6 条）
2. KPI 摘要条
3. 近期提及卡片（3 列）
4. 「怎么用」三卡：看板 / 来源 / 笔记（非 API）
5. 笔记 teaser + CTA band「打开看板」

## Files touched

| 路径 | 说明 |
|------|------|
| `site/assets/site.css` | Quiver 产品 chrome、board-preview、product-strip、cta-band |
| `site/index.html` | 产品 landing + live preview / KPI / cards |
| `site/dashboard.html` | 看板命名、短锚点、页脚文案 |
| `site/sources.html` + `site/blog/*` | 导航与「笔记」命名对齐 |
| `gotempt-site.zip` | 由 `site/` 重建 |
| `QUIVER_STYLE.md` | 本说明 |

## Not done

- **未** Cloudflare / Netlify 部署
- **未**改 ledger / 胜率逻辑
- **未**抄 Quiver 文案或品牌资产

## Preview

```bash
cd /workspace/stock-tracker/site
python3 -m http.server 4173
# http://127.0.0.1:4173/
# http://127.0.0.1:4173/dashboard.html
# http://127.0.0.1:4173/blog/
# http://127.0.0.1:4173/sources.html
```

硬刷新（`?v=6`）以免旧 CSS/logo 缓存。
