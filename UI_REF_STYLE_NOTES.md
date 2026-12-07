# UI Ref Style Notes — prediction/research product family

日期：2026-10-15（Asia/Shanghai）

## 目标

Restyle gotempt 视觉语言，贴近：

| 参考 | 借什么（不抄内容/品牌） |
|------|-------------------------|
| Kalshi / Polymarket | 大胆但干净的 hero、市场卡、% 强调、充裕留白 |
| TipRanks | 分析页来源评分大数字、进度条（**仅 dashboard**） |
| MarketBeat | 研究列表卡（博客 hub） |
| CMC / CoinGecko | 看板 KPI 密度、表格紧凑、涨跌色 |

约束（用户跟进）：**美观 + 受众觉得简约**。首页偏 Kalshi/Polymarket 极简；看板才允许 TipRanks 密度。

## 设计决策

1. **单强调色**：主色 sky/blue `#2563eb`（深色 `#60a5fa`）。不用 Kalshi 紫锁扣；不再双色渐变 CTA。
2. **涨跌色**：绿 `#059669` / 红 `#dc2626`（深色略亮）。立场 chip 用 soft tint。
3. **首页空气感**：单栏 hero、大标题、一个主 CTA + 一个 ghost；去掉 hero 侧栏与 FAQ 堆砌；KPI 四格一条；近期提及 → **市场卡**（ticker、大 %、立场、方向对/错、来源）。
4. **市场卡**：映射 ledger 最近 6 条，不编造胜率；方向结果仍用现有 win/lose 规则。
5. **看板**：保留筛选 + 多 KPI + 来源评分大 % + 密表 + outcome chip；配色与全站对齐。
6. **博客**：hub 列表（一条一文），像研究站目录。
7. **保留**：1280px、light/dark、`gotempt-theme`、tempt logo、双语 ticker、GEO/meta、全页、ledger 驱动。

## 未做

- **未**部署 Cloudflare / Netlify
- **未**改 ledger 数据或胜率公式
- **未**复制参考站文案或品牌资产

## 变更文件

| 路径 | 说明 |
|------|------|
| `site/assets/site.css` | 极简色板、空气布局、市场卡、hub 列表 |
| `site/assets/theme.js` | theme-color 与新 bg 对齐 |
| `site/index.html` | 简洁 hero、KPI、市场卡条、精简 about |
| `site/dashboard.html` | 同色板 + TipRanks 密度评分/表 |
| `site/blog/index.html` | hub 列表卡 |
| `site/sources.html` | 继承新 chrome（无结构大改） |
| `gotempt-site.zip` | 由 `site/` 重建 |
| `UI_REF_STYLE_NOTES.md` | 本说明 |

## 本地预览

```bash
cd /workspace/stock-tracker/site
python3 -m http.server 4173
# http://127.0.0.1:4173/  ·  /dashboard.html  ·  /blog/  ·  /sources.html
```

部署由父流程执行（勿无人值守 Cloudflare）。
