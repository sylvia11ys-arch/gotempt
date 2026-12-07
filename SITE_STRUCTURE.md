# gotempt.com 站点结构

日期：2026-10-15（Asia/Shanghai）

## 页面地图

| 路径 | 角色 |
|------|------|
| `site/index.html` | **产品首页**（落地页）：实体介绍、KPI 快照、近期信号、博客精选、FAQ |
| `site/dashboard.html` | **分析看板**（原 BI）：筛选、来源评分、Chart.js、信号表 |
| `site/sources.html` | **监控来源实体页**：Serenity / Leto Bao / Jim Cramer / …（见 influencers.json） |
| `site/blog/index.html` | 博客列表 |
| `site/blog/methodology-winrate.html` | 胜率方法 + FAQ |
| `site/blog/digest-2026-10-cpo-ai.html` | 窗口主题节选（光通信/CPO、AI 替代） |
| `site/blog/monitored-sources.html` | 六大来源详解 |
| `site/data/ledger.json` | 看板与首页 KPI 数据源 |
| `site/assets/site.css` | 共享样式（浅/深色变量） |
| `site/assets/theme.js` | 主题切换（`localStorage` 键 `gotempt-theme`） |
| `site/sitemap.xml` / `site/robots.txt` | 发现与爬虫 |
| `site/CNAME` / `site/_headers` | 域名与缓存头 |

生产目录是 **`site/`**。仓库根目录的 `dashboard.html` 仍是可 `file://` 打开的离线内嵌副本；线上请以 `site/dashboard.html` 为准。

## GEO / 可发现性

详见 `docs/SEO_GEO_20261031.md`（2026-10-31 更新）。

**hreflang limitation:** 语种切换仅客户端（localStorage）；无独立 locale URL，故不做多 URL hreflang，仅 `html lang` + `x-default`/`en` alternate + `og:locale`。

## GEO / 可发现性（历史）

- 每页：`canonical`（`https://gotempt.com/...`）、Open Graph、meta description
- JSON-LD：Organization / WebSite（首页）、WebApplication（看板）、CollectionPage + Person 锚点（来源）、Blog / BlogPosting + FAQPage（博客）
- 语义标签：`header` / `nav` / `main` / `article` / `footer`；来源页稳定 `id` 锚点
- 博客：H1、TL;DR、Key takeaways、FAQ、引用与日期/作者
- 内链：首页 ↔ 分析 ↔ 博客 ↔ 来源（描述性锚文本）

## 本地预览

```bash
cd /workspace/stock-tracker/site
npx --yes serve -l 4173 .
# 打开 http://127.0.0.1:4173/
```

务必用本地静态服务器（`fetch('data/ledger.json')` 在 `file://` 下会失败）。

离线看板（内嵌数据）：

```bash
xdg-open /workspace/stock-tracker/dashboard.html
```

## 打包

```bash
cd /workspace/stock-tracker
rm -f gotempt-site.zip
(cd site && zip -r ../gotempt-site.zip .)
```

## 部署

只准备文件，不代为部署。可将整个 `site/` 拖到 Cloudflare Pages / Netlify，或：

```bash
npx wrangler pages deploy ./site --project-name=gotempt
```
