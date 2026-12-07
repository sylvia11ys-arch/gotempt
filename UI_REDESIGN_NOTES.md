# UI Redesign Notes — gotempt 美股舆情看板

日期：2026-10-15（Asia/Shanghai）

## 目标

把看板从「深色数据表」升级为接近 Seeking Alpha / TipRanks / TradingView 风格的分析产品页，并加入浅色/深色主题切换。

## 主要改动

1. **浅色 + 深色主题**
   - CSS 变量双套：`[data-theme="light"]` / `[data-theme="dark"]`
   - 右上角可见切换按钮（☀️/🌙）
   - 偏好写入 `localStorage` 键 `gotempt-theme`
   - 无已存偏好时跟随系统 `prefers-color-scheme`
   - `<head>` 内联脚本在首屏前应用主题，减少闪烁
   - 切换主题时图表色板随 `refresh()` 重绘

2. **产品化布局**
   - Sticky 顶栏：品牌标 `g`、标题、分区导航（总览 / 评分 / 图表 / 明细 / 来源）、主题按钮
   - 醒目免责声明条（非投资建议）
   - KPI 卡片网格（提及数、各来源条数、整体胜率、平均涨跌）
   - **来源评分面板**（TipRanks 风格）：每来源胜率圆环/分数、进度条、胜负样本与均涨跌
   - 6 块 Chart.js 图：来源胜率、提及 Top10（中英双语标签）、立场、收益分布、板块、每日趋势
   - 信号明细表（可排序、双语公司名）
   - 来源归因区 + 页脚免责与胜率定义

3. **双语股票名**
   - 优先 `company_zh`（ledger 字段），否则 `COMPANY_ZH` 兜底映射，再回退英文 `company`
   - 表格：中文主名 + 英文副行；筛选下拉与图表标签：`中文 (TICKER)`

4. **逻辑未改**
   - 胜率仍为：看多且 `return_pct>0`，或看空且 `return_pct<0`；中性/无价格不计
   - 未编造胜率；全部来自 `ledger.json` / 内嵌副本
   - 筛选、排序、缺口说明保留

## 更新的文件

| 路径 | 说明 |
|------|------|
| `dashboard.html` | 本地离线版（内嵌 ledger，可直接 `file://` 打开） |
| `site/index.html` | 部署版（`fetch('data/ledger.json')`） |
| `site/data/ledger.json` | 部署数据（含 `company_zh`） |
| `ledger.json` | 已与 site 数据对齐（含 `company_zh`） |
| `UI_REDESIGN_NOTES.md` | 本说明 |
| `_build/generate_dashboard.py` | 从同一模板再生成两份 HTML 的脚本（可选） |

## 如何预览

**本地离线：**

```bash
# macOS / Linux 用浏览器打开
open /workspace/stock-tracker/dashboard.html
# 或
xdg-open /workspace/stock-tracker/dashboard.html
```

**站点目录（推荐，与线上一致）：**

```bash
cd /workspace/stock-tracker/site
npx --yes serve -l 4173 .
# 打开 http://127.0.0.1:4173
```

## 部署（未代为执行）

`site/` 已准备好；凭证未配置时不要无人值守部署。任选：

- Cloudflare Pages：拖拽上传整个 `site/`，或  
  `npx wrangler pages deploy ./site --project-name=gotempt`
- Netlify：拖拽 `site/`，或 `npx netlify-cli deploy --dir=site --prod`
- 详见 `site/README.md`

重新生成 HTML（改模板后）：

```bash
python3 /workspace/stock-tracker/_build/generate_dashboard.py
```

---

## 2026-10-15 多页站点

生产站已重构为多页（首页 / 博客 / 来源 / 看板），见 `SITE_STRUCTURE.md`。  
根目录 `dashboard.html` 仍为离线内嵌副本；**线上入口为 `site/index.html`，分析页为 `site/dashboard.html`。**
