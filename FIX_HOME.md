# FIX_HOME — logo chip + homepage market grid

日期：2026-10-15（Asia/Shanghai）

## 问题

1. Logo 仍显示白底矩形（红圈）：虽 PNG 透明，但 `.logo-chip` 包装 + 旧 CSS/缓存让用户看到白盒。
2. 首页「近期市场」不像产品首页：不像 3 列卡栅格，更像竖排文字/空侧栏。

## 修复（简约）

### Logo
- 去掉所有 HTML 里的 `.logo-chip`，只留 `<img class="site-logo" …>`
- CSS：无背景/边框/内边距；`background:transparent !important`；深色 `filter:invert(1)`；`height:32px; max-width:none` 覆盖全局 `img{max-width:100%}`
- `logo.png` 去噪透明边；全站 `?v=4`（含 favicon）
- `_headers`：`/assets/*` → `max-age=300, must-revalidate`（避免白 chip CSS 粘住）

### 首页市场卡
- `.markets-strip`：`display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; width:100%`
- ≥901px 强制 3 列；≤900px 2 列；≤560px 1 列
- `.market-card` / `.signal-card`：flex 列卡（边框+内边距）；禁止 `display:block` 文字堆
- `mc-top`：ticker 左、大 % 右同一行
- 静态 6 张 skeleton 卡（JS 加载前布局可见）
- Hero：短文案 + 单一主 CTA「看分析看板」；KPI 全宽

## 未做

- **未** Cloudflare / Netlify 部署

## 产物

- `gotempt-site.zip`（由 `site/` 重建）
