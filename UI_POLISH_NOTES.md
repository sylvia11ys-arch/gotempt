# UI Polish Notes — consistent width & density

日期：2026-10-15（Asia/Shanghai）

## 问题

首页 / 博客 / 来源用 `1120px` 内容宽，看板用 `1440px`，大屏上左右留白家族不一致：有的页「空」，有的页「满」。

## 宽度系统（统一）

| 场景 | Token / 值 | 用途 |
|------|------------|------|
| 阅读页 | `--content-max: 1180px` | 首页、博客、来源、页脚 |
| 看板 | `--content-max-wide` / `1280px` | dashboard 顶栏、免责条、主内容 |
| 水平内边距 | `--page-pad-x: 24px`（≤900px → 16px，≤560px → 14px） | 全站一致 |

看板比阅读页略宽（图表/表格需要），但不再用 1440 全宽拉开与首页的视觉断层。

## 密度与间距

- 区块间距：`--section-gap: 48px`（移动端 40px）
- 卡片：统一 `--card-pad: 18px 20px`、`--radius: 14px` / `--radius-lg: 16px`
- 网格 gap：KPI / card / source 对齐到 12–16px
- Hero：略收紧上下 padding，减少首页「上半空」感
- 看板：section 间距 22→40、KPI/图表/筛选卡片 padding 与站点卡片同族
- 导航胶囊：字号/padding 与站点 `site-nav` 对齐；站点 nav 加轻微 shadow

## 其它细调

- 浅色边框/阴影略柔化（`--border`、`--shadow` / `--shadow-sm`）
- 新增 `.page-intro` / `.lede` / `.card-title`，去掉博客列表与来源页部分内联样式
- 卡片 hover：边框 + 轻微抬升阴影（来源卡同理）
- **未**改业务逻辑、ledger、主题键 `gotempt-theme`
- **未**执行 Cloudflare 部署

## 变更文件

| 路径 | 说明 |
|------|------|
| `site/assets/site.css` | 布局 token、间距、卡片/导航/页脚宽度 |
| `site/dashboard.html` | 1440→1280，区块与卡片密度对齐 |
| `site/index.html` | 去掉 about 卡内联 padding |
| `site/sources.html` | `page-intro` |
| `site/blog/index.html` | `page-intro` + `card-title` |
| `gotempt-site.zip` | 由 `site/` 重建 |
| `UI_POLISH_NOTES.md` | 本说明 |

## 本地预览

```bash
cd /workspace/stock-tracker/site
python3 -m http.server 4173
# 打开 http://127.0.0.1:4173/
# 对比：/  ·  /blog/  ·  /sources.html  ·  /dashboard.html
# 切换主题确认 light/dark 下边距仍同族
```

或解压 zip 后同样起静态服务。部署由父流程执行（勿无人值守 Cloudflare）。
