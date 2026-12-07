# 美股舆情跟踪账本 — 使用说明

> **仅供跟踪研究，不构成投资建议。** Not investment advice.

## 目录文件

| 文件 | 说明 |
|---|---|
| `ledger.json` | 结构化提及记录（机器可读） |
| `ledger.md` | 中文可读表格 |
| `dashboard.html` | 单文件本地看板（浏览器打开即可） |
| `prices_cache.json` | Yahoo Finance 价格缓存（更新用） |
| `README.md` | 本说明 |

路径（两份同步）：

- Bot store：`/cursor/stores/store-8f105bd0-13a5-46a1-85d6-0b4da9bf4da4/stock-tracker/`
- Workspace：`/workspace/stock-tracker/`

## 跟踪来源

### 股票
1. **Serenity** — X [@aleabitoreddit](https://x.com/aleabitoreddit)（`1940360837547565056`）；光通信 / CPO / 半导体主题
2. **Tigris** — X [@tig88411109](https://x.com/tig88411109)（`809013582`）；美股科技/医药个股估值与仓位
3. **Jim Cramer** — X [@jimcramer](https://x.com/jimcramer)（`14216123`）；Mad Money / 盘中点评
4. **Kevin Paffrath** — X [@realMeetKevin](https://x.com/realMeetKevin)（`23847960`）；股市与地产 / YouTube（Meet Kevin）
5. **Timothy Sykes** — X [@timothysykes](https://x.com/timothysykes)（`11247222`）；小盘动量 / 短线交易教育
6. **Brian Shannon** — X [@alphatrends](https://x.com/alphatrends)（`15246621`）；技术分析 / Anchored VWAP
7. **Joe Kunkle** — X [@OptionsHawk](https://x.com/OptionsHawk)（`61342056`）；期权流 / 个股警报
8. **Nathan Michaud** — X [@InvestorsLive](https://x.com/InvestorsLive)（`15971805`）；日内动量交易
9. **Gary Black** — X [@garyblack00](https://x.com/garyblack00)（`1161703589942878208`）；权益基金经理 / 财报点评
10. **Scott Redler** — X [@RedDogT3](https://x.com/RedDogT3)（`455824771`）；技术位 / 盘中标的
11. **Beth Kindig** — X [@Beth_Kindig](https://x.com/Beth_Kindig)（`499993648`）；科技股基本面点评
12. **Leto Bao** — X [@leto_bao](https://x.com/leto_bao)（`1279731337578967040`）；AI 替代与科技观察
13. **Ross Cameron** — X [@WarriorTrading](https://x.com/WarriorTrading)（`3063418949`）；日内动量 / YouTube
14. **Shay Huang** — X [@HumbledTrader18](https://x.com/HumbledTrader18)（`1069121623968468993`）；日内交易教育 / YouTube
15. **Mark Minervini** — X [@markminervini](https://x.com/markminervini)（`105353526`）；SEPA 动量与交易教育
16. **Charlie Bilello** — X [@charliebilello](https://x.com/charliebilello)（`1413027896`）；市场策略与宏观数据图
17. **Pradeep Bonde** — X [@PradeepBonde](https://x.com/PradeepBonde)（`3399637907`）；动量扫描与交易教育
18. **Traderstewie** — X [@traderstewie](https://x.com/traderstewie)（`52166809`）；技术交易与社区教育
19. **J.C. Parets** — X [@JC_ParetsX](https://x.com/JC_ParetsX)（`97334517`）；技术分析 / All Star Charts
20. **Guy Adami** — X [@GuyAdami](https://x.com/GuyAdami)（`39264827`）；Fast Money / 盘面点评

### A股（个人 · category=`ashare`）
21. **AASFANS** — X [@AASFANS](https://x.com/AASFANS)（`4530016427`）；A股图表与个股观察
22. **华尔街观察** — X [@cnfinancewatch](https://x.com/cnfinancewatch)（`137332930`）；A股热点个股与中美映射
23. **爆量狙击手** — X [@ArchDeng007](https://x.com/ArchDeng007)（`1995395762994421760`）；A股短线个股提示
24. **库哥** — X [@kugo_A10](https://x.com/kugo_A10)（`1777640072202039296`）；A股硬科技个股实盘点评
25. **财哥** — X [@Meiguyxs88](https://x.com/Meiguyxs88)（`1932411346009853952`）；A股短线个股低吸与差价
26. **曹山石** — X [@caolei1](https://x.com/caolei1)（`297811887`）；财经评论 / A股科技与资金流
27. **爱玩股票** — X [@aiwangupiao](https://x.com/aiwangupiao)（`256065509`）；全职交易 / A股盘面
28. **实战小欣** — X [@elena555pl](https://x.com/elena555pl)（`1349238932`）；A股个股盘中解读
29. **蟹老板** — X [@BoosKrabs](https://x.com/BoosKrabs)（`1852959373108424704`）；A股研报与板块点评
30. **陆家嘴之眼** — X [@EnisY](https://x.com/EnisY)（`36120873`）；A股盘中/收评与板块轮动
31. **股易生** — X [@guyisheng1](https://x.com/guyisheng1)（`1414462449298800641`）；A股/港股日评复盘
32. **投研荟** — X [@freearkshaw](https://x.com/freearkshaw)（`2362854433`）；A股产业浪潮投研
33. **nothing091** — X [@nothingdx1](https://x.com/nothingdx1)（`896010980005629954`）；A股题材量价与情绪
34. **小鱼儿** — X [@SYU77996](https://x.com/SYU77996)（`1609897027709861888`）；大类资产与行业轮动
35. **龍虎哥** — X [@s_hxxtn](https://x.com/s_hxxtn)（`1305374184`）；龙虎榜与游资动向
36. **卢跃** — X [@LuYueCycle](https://x.com/LuYueCycle)（`1498255542342631427`）；宏观周期与跨资产观察
37. **老周横眉** — X [@laozhouhengmei](https://x.com/laozhouhengmei)（`1721381996960845824`）；财经评论与市场观察
38. **A股趋势捕手** — X [@Aw3ff_](https://x.com/Aw3ff_)（`1753207569865482240`）；A股趋势跟踪与仓位节奏
39. **河狸投研** — X [@beaverresearch5](https://x.com/beaverresearch5)（`993275248807100416`）；投研策略笔记
40. **大A复盘日记** — X [@kimberl69813919](https://x.com/kimberl69813919)（`1965505422930182145`）；A股周末复盘与前瞻

详见 `ASHARE_SOURCES.md`（晨间 routine 用 X user_id）。A股显示名：`财哥`=@Meiguyxs88（X「就一票（财哥轻语）」）；其余按 X 公开本名/网名。

### 贵金属（期货分类 · 个人）
41. **Ole S Hansen** — X [@Ole_S_Hansen](https://x.com/Ole_S_Hansen)（`334571039`）；大宗商品与贵金属策略
42. **Nicky Shiels** — X [@nixsa84](https://x.com/nixsa84)（`97703606`）；贵金属与宏观（MKS PAMP）
43. **Peter Brandt** — X [@PeterLBrandt](https://x.com/PeterLBrandt)（`247857712`）；经典图表 / 期货
44. **Luke Gromen** — X [@LukeGromen](https://x.com/LukeGromen)（`2936015319`）；宏观、黄金与美元体系
45. **Don Durrett** — X [@DonDurrett](https://x.com/DonDurrett)（`368059065`）；金银矿股观察
46. **Peter Schiff** — X [@PeterSchiff](https://x.com/PeterSchiff)（`56562803`）；黄金与宏观硬货币叙事
47. **Jordan Roy-Byrne** — X [@TheDailyGold](https://x.com/TheDailyGold)（`89366087`）；金银矿股技术与基本面
48. **Rick Rule** — X [@RealRickRule](https://x.com/RealRickRule)（`824634606305505280`）；资源股与贵金属投资
49. **Otavio Costa** — X [@TaviCosta](https://x.com/TaviCosta)（`2584103654`）；宏观与金银仓位
50. **Javier Blas** — X [@JavierBlas](https://x.com/JavierBlas)（`1647573157`）；大宗商品专栏观察
51. **TF Metals Report** — X [@TFMetals](https://x.com/TFMetals)（`249834807`）；金银市场复盘
52. **Santiago** — X [@SantiagoAuFund](https://x.com/SantiagoAuFund)（`583517629`）；宏观硬资产观点
53. **Mining Stocks** — X [@miningstocks](https://x.com/miningstocks)（`29372407`）；矿股投资笔记
54. **Rudy Havenstein** — X [@RudyHavenstein](https://x.com/RudyHavenstein)（`1358146357`）；市场评论与宏观讽刺
55. **Sunrise Trader** — X [@SunriseTrader](https://x.com/SunriseTrader)（`787439438964068352`）；趋势交易（含商品）
56. **Peter Spina** — X [@goldseek](https://x.com/goldseek)（`207690854`）；黄金白银市场观察
57. **Jim Bianco** — X [@biancoresearch](https://x.com/biancoresearch)（`188369814`）；宏观利率与资产配置
58. **不是山谷** — X [@xinruzhishul](https://x.com/xinruzhishul)（`1790024297375023104`）；黄金短线实盘记录
59. **Jeroen Blokland** — X [@jsblokland](https://x.com/jsblokland)（`51689310`）；多元资产与黄金配置
60. **Rashad Hajiyev** — X [@hajiyev_rashad](https://x.com/hajiyev_rashad)（`1202197485948735490`）；金银图表与贵金属评论

### 比特币（个人）
61. **Michael Saylor** — X [@saylor](https://x.com/saylor)（`244647486`）；比特币与 Strategy 储备
62. **PlanB** — X [@100trillionUSD](https://x.com/100trillionUSD)（`918804624303382528`）；比特币周期与链上模型
63. **Willy Woo** — X [@willywoo](https://x.com/willywoo)（`13418472`）；链上数据与市场结构
64. **Lyn Alden** — X [@LynAldenContact](https://x.com/LynAldenContact)（`823766058909761536`）；宏观财政与比特币叙事
65. **交易员晴天** — X [@qingtianbtc](https://x.com/qingtianbtc)（`1377527441321644032`）；BTC / 黄金交易复盘
66. **Anthony Pompliano** — X [@APompliano](https://x.com/APompliano)（`339061487`）；比特币与宏观投资评论
67. **Documenting Bitcoin** — X [@DocumentingBTC](https://x.com/DocumentingBTC)（`1337780902680809474`）；比特币要闻汇编
68. **Cred** — X [@CryptoCred](https://x.com/CryptoCred)（`899558268795842561`）；加密交易教育
69. **Pentoshi** — X [@Pentosh1](https://x.com/Pentosh1)（`1138993163706753029`）；加密宏观与仓位观察
70. **Dylan LeClair** — X [@DylanLeClair](https://x.com/DylanLeClair)（`1649128015`）；比特币策略与宏观
71. **nic carter** — X [@nic_carter](https://x.com/nic_carter)（`420308365`）；比特币研究与评论
72. **Adam Back** — X [@adam3us](https://x.com/adam3us)（`213236426`）；比特币密码朋克与挖矿
73. **Arthur Hayes** — X [@CryptoHayes](https://x.com/CryptoHayes)（`983993370048630785`）；加密宏观随笔
74. **Marty Bent** — X [@MartyBent](https://x.com/MartyBent)（`375707743`）；比特币媒体与投资
75. **Preston Pysh** — X [@PrestonPysh](https://x.com/PrestonPysh)（`538399586`）；比特币与价值投资教育
76. **Raoul Pal** — X [@RaoulGMI](https://x.com/RaoulGMI)（`2453385626`）；宏观与加密指数时代
77. **Jameson Lopp** — X [@lopp](https://x.com/lopp)（`23618940`）；比特币安全与技术
78. **Saifedean Ammous** — X [@saifedean](https://x.com/saifedean)（`18469669`）；比特币标准与奥地利学派
79. **Checkmate** — X [@_Checkmatey_](https://x.com/_Checkmatey_)（`951920334831173632`）；比特币链上分析
80. **BTC Sessions** — X [@BTCsessions](https://x.com/BTCsessions)（`2298103730`）；比特币教育 / YouTube

完整句柄与分类见 `influencers.json` / `site/data/influencers.json`。

## 显示与回填窗口

站点与账本统一使用约 **近 10 日** 窗口（`meta.window_start` / `window_end`）。新来源只回填该窗；`site.js` 的 `loadLedger` 会按窗口过滤展示。

## 显示与回填窗口

站点与账本统一使用约 **近 10 日** 窗口（`meta.window_start` / `window_end`）。新来源只回填该窗；`site.js` 的 `loadLedger` 会按窗口过滤展示。

## 显示与回填窗口

站点与账本统一使用约 **近 10 日** 窗口（`meta.window_start` / `window_end`）。新来源只回填该窗；`site.js` 的 `loadLedger` 会按窗口过滤展示。

## 显示与回填窗口

站点与账本统一使用约 **近 10 日** 窗口（`meta.window_start` / `window_end`）。新来源只回填该窗；`site.js` 的 `loadLedger` 会按窗口过滤展示。

### 预测对照指标（prediction metrics）

- **至今** `return_pct`：相对提及锚定价的累计涨跌
- **1日 / 3日 / 7日** `return_1d|3d|7d`：提及日后第 N 个日历日（对应该日后最近交易日收盘）相对提及价的涨跌
- **超额** `excess_1d|3d|7d`：同期标的涨跌 − 基准涨跌
  - 美股 / 默认股票 → **SPY**
  - A股（category=`ashare` 或 `.SS`/`.SZ`）→ **000300.SS**（CSI300；Yahoo 历史不足时超额留空）
  - 贵金属 → **GC**（现货金 / 黄金期货缓存）
  - 比特币相关 → **BTC**
- 标的与基准为同一缓存键时超额显示为 —

## 每日更新流程（建议）

1. 用 X 工具拉取近 1–2 日帖（全名单含股票 / 贵金属 / 比特币，见 `influencers.json`）：
   - `get_users_posts`（各 user id，`start_time` 设为上次截止）
   - 或 `search_posts_all`：`from:handle ($OR NVDA OR stock …)`
2. Buffett：查 EDGAR 新 13F/13G/13D 与 CNBC；勿指望 X。
3. Ross：优先 YouTube RSS `UCBayuhgYpKNbhJxfExYkPfA` 标题中的 `$TICKER`，辅以创作者索引交叉验证。
4. 提取 `$TICKER`、公司名、板块、倾向（bullish/bearish/neutral）、日期、帖子 URL、一两句摘要。
5. 用 Yahoo Finance（或 Google Finance）补 `price_at_mention` / `price_now` / `return_pct`。
6. 追加到 `ledger.json` 的 `mentions` 数组（保持 `id` 唯一，建议 `{source前缀}-{YYYYMMDD}-{ticker小写}`）。
7. 同步刷新 `ledger.md` 与 `dashboard.html`（看板可内嵌 JSON，或同目录读 `ledger.json`——用 `file://` 打开时请用内嵌副本）。
8. **两处目录都写一份**（store + workspace）。

### 倾向判定启发式

- 看多：加仓、sold out、demand、undervalued、largest position、看好产能/护城河
- 看空：Put、被AI取代、崩溃、卖出、泡沫（针对该标的）
- 中性：事实转述、澄清、比较基准、无明显方向

### 价格注意

- 提及价取「提及日或之前最近交易日收盘」近似
- 非美股：`SKHY`→`000660.KS`，`SIVE`→`SIVE.ST`，`TEP.PA` 等需单独处理
- 未上市（如 `AGLT`）留空并写 `price_note`

## 看板

本地双击或：

```bash
# macOS
open /workspace/stock-tracker/dashboard.html
# 或任意浏览器打开该文件
```

看板支持按来源/股票筛选；顶部汇总各来源条数与胜率占位（需后续定义「胜」：如看多且涨跌>0）。

## 缺口（诚实记录）

- Warren Buffett：@WarrenBuffett 长期停更；近14日无X发帖。窗口内可核对标的主要来自Berkshire 2026-10-07 LEN Schedule 13G/A；Q2 13F（2026-08-14）已超出~14日窗故未整表入库；10/14–10/15无新13G/13D
- Ross Cameron：官方X @WarriorTrading 10/14–10/15无帖。YouTube RSS 404；频道页可见新视频 2RozFNg-Z6I（标题+247% halt），字幕/描述被429拦截；AEHL由标题涨幅与当日停牌追踪交叉推断
- Leopold (@leopoldasch) 近窗仍无帖，0条提及
- Trump 10/14多为视频帖/治安议题，无$TICKER或明确美股点名；Truth Social未取到正文
- Leto Bao 10/14多为上海/新加坡税负与社保对比，无明确个股代码
- Serenity 10/14仅1条CPO澄清帖（AUO MicroLED路径）；原CPO主帖(2110315297374937103)API Not Found，疑删除
- AGLT尚未独立交易，价格空白
- SKHY用000660.KS韩元；SIVE用SIVE.ST瑞典克朗；AUO用2409.TW台币
- TEP.PA / WKL 等欧股报价仍不稳定
- 涨跌为近似：用提及日或之前最近收盘 vs 现价，非精确盘中点价
- 胜率统计需后续有足够持有期后再算，当前看板为占位
- 小盘动量股（BIYA/SXTC/MNDR/AEHL等）波动极大，提及价为日收盘近似，盘中点价可能差一个数量级

生成时间：2026-10-15T08:20:00+08:00

## Daily news → home banner

Publishing steps (incl. refreshing the home 3-slide carousel via `site/data/news_index.json`) are in [`docs/NEWS_PUBLISH.md`](docs/NEWS_PUBLISH.md).
