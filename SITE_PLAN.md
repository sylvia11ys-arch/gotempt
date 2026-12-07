# gotempt.com 站点计划（TipRanks 风格 IA）

日期：2026-10-15（Asia/Shanghai）

## 定位

公开来源提及账本 + 网页看板。气质接近 TipRanks 的「市场小表 / 名人买卖 / 新闻分栏」，但**不卖接口**。数据仍由 `site/data/ledger.json` 驱动胜率与提及。

## 信息架构

| 主导航 | 说明 |
|--------|------|
| **分类** ▾ | 股票（ledger 价）/ 期货（即将接入）/ 比特币（即将接入） |
| **名人观察** | Buy/Sell 双表 + 六人名单 + 标的 screener → 详情 / `dashboard.html` |
| **新闻** | 卡片网格 + 分类过滤；约每三天更新 |
| **关于** | 产品说明与免责 |

顶栏另有：**搜索**（`search.html`）、主题切换、透明 `logo.png`。

深度看板 `dashboard.html` **不再**把「总览 / 评分 / 图 / 表」放进主导航；这些只作为看板页内 `page-tabs`。

## 首页区块

1. Hero 短文案 + CTA「打开看板」「名人观察」+ 最近提及预览  
2. 三类迷你表（Name / Ticker / Last / Chg%）— 股票有数，其余诚实占位  
3. 新闻：featured + 市场 / 观点·评级列；注明 ~每三天  
4. 名人胜率排行（ledger）  
5. SEO/GEO 关键词 pills  
6. 深色多列页脚  

## 页面清单

```
site/index.html
site/about.html
site/search.html
site/dashboard.html          # 深度看板（页内 tabs）
site/categories/{stocks,futures,crypto}.html
site/influencers/index.html + {serenity,leto-bao,leopold,trump,warren-buffett,ross-cameron}.html
site/news/index.html + 9 篇文章
site/blog/*                  # 旧笔记保留，导航已对齐
site/sources.html            # 跳转说明 → 名人观察
site/assets/{site.css,site.js,theme.js,logo.png}  ?v=7
site/data/{ledger.json,prices_cache.json}
```

## 技术约定

- 共享 `assets/site.css` + `theme.js` + `site.js`
- Logo 透明底；深色模式 CSS `invert`；缓存 `?v=7`
- 文案：白话中文，少 AI 腔
- **不**做 Cloudflare / Netlify 部署（只打包）

## 打包

```bash
cd /workspace/stock-tracker
rm -f gotempt-site.zip
(cd site && zip -r ../gotempt-site.zip .)
```

## 本地预览

```bash
cd /workspace/stock-tracker/site
python3 -m http.server 4173
# http://127.0.0.1:4173/
# http://127.0.0.1:4173/influencers/
# http://127.0.0.1:4173/news/
# http://127.0.0.1:4173/dashboard.html
# http://127.0.0.1:4173/categories/stocks.html
```

硬刷新以免旧 CSS（`?v=7`）。
