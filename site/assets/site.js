/* Cloudflare Web Analytics: prefer CF dashboard Analytics / Web Analytics for gotempt.com.
 * Do not invent a beacon token. When CF provides one, inject:
 *   <script defer src='https://static.cloudflareinsights.com/beacon.min.js'
 *     data-cf-beacon='{"token":"TOKEN"}'></script>
 * See ANALYTICS.md and site/stats.html (noindex). */
/* gotempt shared helpers — ledger, win-rate, header, i18n (zh/en/it/de/ja) */
(function (global) {
  var STANCE_LABEL_ZH = { bullish: '看多', bearish: '看空', neutral: '中性' };
  var SOURCE_SLUG = {
    "Serenity": "serenity",
    "Tigris": "tigris",
    "Jim Cramer": "jim-cramer",
    "Kevin Paffrath": "kevin-paffrath",
    "Timothy Sykes": "timothy-sykes",
    "Brian Shannon": "brian-shannon",
    "Joe Kunkle": "joe-kunkle",
    "Nathan Michaud": "nathan-michaud",
    "Gary Black": "gary-black",
    "Scott Redler": "scott-redler",
    "Beth Kindig": "beth-kindig",
    "Dan Zanger": "dan-zanger",
    "Ross Cameron": "ross-cameron",
    "Shay Huang": "shay-huang",
    "Mark Minervini": "mark-minervini",
    "Charlie Bilello": "charlie-bilello",
    "Pradeep Bonde": "pradeep-bonde",
    "Traderstewie": "traderstewie",
    "J.C. Parets": "jc-parets",
    "Guy Adami": "guy-adami",
    "AASFANS": "aasfans",
    "华尔街观察": "huaerjie-guancha",
    "爆量狙击手": "baoliang-jujishou",
    "库哥": "kuge",
    "财哥": "caige",
    "曹山石": "cao-shanshi",
    "爱玩股票": "aiwangupiao",
    "泰戈": "taige",
    "无心先生": "wuxin-xiansheng",
    "陆家嘴之眼": "lujiazui-zhiyan",
    "股易生": "guyisheng",
    "投研荟": "touyanhui",
    "nothing091": "nothing091",
    "小鱼儿": "xiaoyuer",
    "龍虎哥": "longhuge",
    "卢跃": "luyue",
    "老周横眉": "laozhou-hengmei",
    "A股趋势捕手": "a-gu-qushi-bushou",
    "河狸投研": "heli-touyan",
    "大A复盘日记": "da-a-fupan",
    "Ole S Hansen": "ole-s-hansen",
    "Nicky Shiels": "nicky-shiels",
    "Peter Brandt": "peter-brandt",
    "Luke Gromen": "luke-gromen",
    "Don Durrett": "don-durrett",
    "Peter Schiff": "peter-schiff",
    "Jordan Roy-Byrne": "jordan-roy-byrne",
    "Rick Rule": "rick-rule",
    "Otavio Costa": "otavio-costa",
    "Javier Blas": "javier-blas",
    "TF Metals Report": "tf-metals",
    "Santiago": "santiago",
    "Mining Stocks": "mining-stocks",
    "Rudy Havenstein": "rudy-havenstein",
    "Sunrise Trader": "sunrise-trader",
    "Peter Spina": "peter-spina",
    "Jim Bianco": "jim-bianco",
    "不是山谷": "bushi-shangu",
    "Jeroen Blokland": "jeroen-blokland",
    "Rashad Hajiyev": "rashad-hajiyev",
    "Michael Saylor": "michael-saylor",
    "PlanB": "planb",
    "Willy Woo": "willy-woo",
    "Lyn Alden": "lyn-alden",
    "交易员晴天": "qingtianbtc",
    "Anthony Pompliano": "anthony-pompliano",
    "Documenting Bitcoin": "documenting-bitcoin",
    "Cred": "cred",
    "Pentoshi": "pentoshi",
    "Dylan LeClair": "dylan-leclair",
    "nic carter": "nic-carter",
    "Adam Back": "adam-back",
    "Arthur Hayes": "arthur-hayes",
    "Marty Bent": "marty-bent",
    "Preston Pysh": "preston-pysh",
    "Raoul Pal": "raoul-pal",
    "Jameson Lopp": "jameson-lopp",
    "Saifedean Ammous": "saifedean-ammous",
    "Checkmate": "checkmate",
    "BTC Sessions": "btc-sessions",
  };
  var SOURCE_META = {
    "Serenity": { handle: "@aleabitoreddit", role: "光通信 / CPO / 半导体主题", role_en: "Optical / CPO / semis", category: "stocks", avatar: "/assets/avatars/serenity.jpg", bio: "Only on X, don’t trust fake accs AI/Semi Supply Chains Research Nothing is investment…", url: "https://x.com/aleabitoreddit" },
    "Tigris": { handle: "@tig88411109", role: "美股科技/医药个股估值与仓位", role_en: "US tech/pharma valuation & sizing", category: "stocks", avatar: "/assets/avatars/tigris.jpg", bio: "Fund Partner | Professor | CFA 30 yrs in buy-side investing 宏观、AI、半导体、周期与估值｜长文研究 Facts…", url: "https://x.com/tig88411109" },
    "Jim Cramer": { handle: "@jimcramer", role: "Mad Money / 盘中点评", role_en: "Mad Money / intraday callouts", category: "stocks", avatar: "/assets/avatars/jim-cramer.jpg", bio: "Host of @madmoneyoncnbc and I run the CNBC Investing Club. My new book is out now.", url: "https://x.com/jimcramer" },
    "Kevin Paffrath": { handle: "@realMeetKevin", role: "股市与地产 / YouTube（Meet Kevin）", role_en: "Stocks & real estate / YouTube", category: "stocks", avatar: "/assets/avatars/kevin-paffrath.jpg", bio: "Dad of 7. Stock & housing analyst. CEO of Reinvest, a 9-figure firm. 2M on YouTube.", url: "https://x.com/realMeetKevin" },
    "Timothy Sykes": { handle: "@timothysykes", role: "小盘动量 / 短线交易教育", role_en: "Small-cap momentum / education", category: "stocks", avatar: "/assets/avatars/timothy-sykes.jpg", bio: "I've made millions trading stocks from 136 countries/building 134 schools, now I teach.", url: "https://x.com/timothysykes" },
    "Brian Shannon": { handle: "@alphatrends", role: "技术分析 / Anchored VWAP", role_en: "Technical analysis / AVWAP", category: "stocks", avatar: "/assets/avatars/brian-shannon.jpg", bio: "Trader, Author, Orophile, Technical Analysis Multiple Timeframes. Only Price Pays®…", url: "https://x.com/alphatrends" },
    "Joe Kunkle": { handle: "@OptionsHawk", role: "期权流 / 个股警报", role_en: "Options flow / ticker alerts", category: "stocks", avatar: "/assets/avatars/joe-kunkle.jpg", bio: "Founder and CEO of OptionsHawk. Creator & Moderator of the Trading Hub.", url: "https://x.com/OptionsHawk" },
    "Nathan Michaud": { handle: "@InvestorsLive", role: "日内动量交易", role_en: "Day-trade momentum", category: "stocks", avatar: "/assets/avatars/nathan-michaud.jpg", bio: "Account is operated by InvestorsLive, LLC. Moderator at @IUTraders.", url: "https://x.com/InvestorsLive" },
    "Gary Black": { handle: "@garyblack00", role: "权益基金经理 / 财报点评", role_en: "Equity PM / earnings callouts", category: "stocks", avatar: "/assets/avatars/gary-black.jpg", bio: "Managing Partner, The Future Fund LLC, SEC registered investment adviser. CEO/CIO/PM.", url: "https://x.com/garyblack00" },
    "Scott Redler": { handle: "@RedDogT3", role: "技术位 / 盘中标的", role_en: "Technical levels / intraday", category: "stocks", avatar: "/assets/avatars/scott-redler.jpg", bio: "Founder of Red Dawg Mindset / Chief Strategist T3Live/T3TradingGroup, frequent…", url: "https://x.com/RedDogT3" },
    "Beth Kindig": { handle: "@Beth_Kindig", role: "科技股基本面点评", role_en: "Tech equity fundamentals", category: "stocks", avatar: "/assets/avatars/beth-kindig.jpg", bio: "Investor with higher returns than Wall Street's Old Boys Club. Audited portfolio…", url: "https://x.com/Beth_Kindig" },
    "Dan Zanger": { handle: "@DanZanger", role: "波段交易 / 图表形态", role_en: "Swing trading / chart patterns", category: "stocks", avatar: "/assets/avatars/dan-zanger.jpg", bio: "World Record Top Swing Trader Turned $10,775 to over $18,000,000. All posts are from my protégé Randy Opper (CM).", url: "https://x.com/DanZanger" },
    "Ross Cameron": { handle: "@WarriorTrading", role: "日内动量 / YouTube", role_en: "Day-trade momentum / YouTube", category: "stocks", avatar: "/assets/avatars/ross-cameron.jpg", bio: "Education, Scanners, Community for Day Traders", url: "https://x.com/WarriorTrading" },
    "Shay Huang": { handle: "@HumbledTrader18", role: "日内交易教育 / YouTube", role_en: "Day-trade education / YouTube", category: "stocks", avatar: "/assets/avatars/shay-huang.jpg", bio: "Stock trader & educator. 1.3M subs YouTube", url: "https://x.com/HumbledTrader18" },
    "Mark Minervini": { handle: "@markminervini", role: "SEPA 动量与交易教育", role_en: "SEPA momentum / education", category: "stocks", avatar: "/assets/avatars/mark-minervini.jpg", bio: "Author Trade Like A Stock Market Wizard and Think & Trade Like a Champion.", url: "https://x.com/markminervini" },
    "Charlie Bilello": { handle: "@charliebilello", role: "市场策略与宏观数据图", role_en: "Market strategy & macro charts", category: "stocks", avatar: "/assets/avatars/charlie-bilello.jpg", bio: "Chief Market Strategist @ Creative Planning", url: "https://x.com/charliebilello" },
    "Pradeep Bonde": { handle: "@PradeepBonde", role: "动量扫描与交易教育", role_en: "Momentum scans / education", category: "stocks", avatar: "/assets/avatars/pradeep-bonde.jpg", bio: "My profile is protected by Zulu Dick shrinking curse…", url: "https://x.com/PradeepBonde" },
    "Traderstewie": { handle: "@traderstewie", role: "技术交易与社区教育", role_en: "Technical trading / education", category: "stocks", avatar: "/assets/avatars/traderstewie.jpg", bio: "Making confident traders since 2009! Join the 'Art Of Trading' community today!", url: "https://x.com/traderstewie" },
    "J.C. Parets": { handle: "@JC_ParetsX", role: "技术分析 / All Star Charts", role_en: "Technical analysis / All Star Charts", category: "stocks", avatar: "/assets/avatars/jc-parets.jpg", bio: "I build puzzles", url: "https://x.com/JC_ParetsX" },
    "Guy Adami": { handle: "@GuyAdami", role: "Fast Money / 盘面点评", role_en: "Fast Money / market callouts", category: "stocks", avatar: "/assets/avatars/guy-adami.jpg", bio: "Co-Founder RiskReversal / CNBC Fast Money Original", url: "https://x.com/GuyAdami" },
    "AASFANS": { handle: "@AASFANS", role: "A股图表与个股观察", role_en: "A-share charts & stock notes", category: "ashare", avatar: "/assets/avatars/aasfans.jpg", bio: "多模态金融数据平台创始人，玄学爱好者，主攻A股市场，Tradingview图表分析师", url: "https://x.com/AASFANS" },
    "华尔街观察": { handle: "@cnfinancewatch", role: "A股热点个股与中美映射", role_en: "A-share named stocks & US-CN mapping", category: "ashare", avatar: "/assets/avatars/huaerjie-guancha.jpg", bio: "PhD | Professor | Investor || 证券行业资质试高分分析师 | 每日中美联动、权威研报与资金流、新闻事件、热度榜、期权异动映射与共振分析", url: "https://x.com/cnfinancewatch" },
    "爆量狙击手": { handle: "@ArchDeng007", role: "A股短线个股提示", role_en: "A-share short-term named-stock alerts", category: "ashare", avatar: "/assets/avatars/baoliang-jujishou.jpg", bio: "A股短线狙击手，聚焦核心。投资是一辈子的事，保持学习。", url: "https://x.com/ArchDeng007" },
    "库哥": { handle: "@kugo_A10", role: "A股硬科技个股实盘点评", role_en: "A-share hard-tech named-stock callouts", category: "ashare", avatar: "/assets/avatars/kuge.jpg", bio: "二十年资本市场沉浮，人生至暗时刻弄丢1000枚BTC。", url: "https://x.com/kugo_A10" },
    "财哥": { handle: "@Meiguyxs88", role: "A股短线个股低吸与差价", role_en: "A-share short-term dip-buy & scalp", category: "ashare", avatar: "/assets/avatars/caige.jpg", bio: "A股，每日一票，短线！", url: "https://x.com/Meiguyxs88" },
    "曹山石": { handle: "@caolei1", role: "财经评论 / A股科技与资金流", role_en: "A-share finance commentary", category: "ashare", avatar: "/assets/avatars/cao-shanshi.jpg", bio: "", url: "https://x.com/caolei1" },
    "爱玩股票": { handle: "@aiwangupiao", role: "全职交易 / A股盘面", role_en: "Full-time A-share trader", category: "ashare", avatar: "/assets/avatars/aiwangupiao.jpg", bio: "截止23年，我做股票已13年，职业炒股以此为生", url: "https://x.com/aiwangupiao" },
    "泰戈": { handle: "@sszcw", role: "A股个股目标价与诊股", role_en: "A-share named-stock targets", category: "ashare", avatar: "/assets/avatars/taige.jpg", bio: "心有猛虎，细嗅蔷薇！", url: "https://x.com/sszcw" },
    "无心先生": { handle: "@wuxin_sir", role: "A股硬科技个股持仓笔记", role_en: "A-share hard-tech position notes", category: "ashare", avatar: "/assets/avatars/wuxin-xiansheng.jpg", bio: "山脚布局，顶峰相见。只分享底层认知，不负责说服与情绪按摩", url: "https://x.com/wuxin_sir" },
    "陆家嘴之眼": { handle: "@EnisY", role: "A股盘中/收评与板块轮动", role_en: "A-share intraday & sector rotation", category: "ashare", avatar: "/assets/avatars/lujiazui-zhiyan.jpg", bio: "", url: "https://x.com/EnisY" },
    "股易生": { handle: "@guyisheng1", role: "A股/港股日评复盘", role_en: "A/H-share daily market reviews", category: "ashare", avatar: "/assets/avatars/guyisheng.jpg", bio: "股海老帅移民海外，分析世界主要股市！", url: "https://x.com/guyisheng1" },
    "投研荟": { handle: "@freearkshaw", role: "A股产业浪潮投研", role_en: "A-share industry research", category: "ashare", avatar: "/assets/avatars/touyanhui.jpg", bio: "20多年A股专业投研经验，前私募总经理", url: "https://x.com/freearkshaw" },
    "nothing091": { handle: "@nothingdx1", role: "A股题材量价与情绪", role_en: "A-share themes / volume-price", category: "ashare", avatar: "/assets/avatars/nothing091.jpg", bio: "分析 A 股盘面、题材、量价、情绪", url: "https://x.com/nothingdx1" },
    "小鱼儿": { handle: "@SYU77996", role: "大类资产与行业轮动", role_en: "Multi-asset / sector rotation", category: "ashare", avatar: "/assets/avatars/xiaoyuer.jpg", bio: "投资人、原科技企业高管。黄金、债券、商品、股票大类量化轮动", url: "https://x.com/SYU77996" },
    "龍虎哥": { handle: "@s_hxxtn", role: "龙虎榜与游资动向", role_en: "Longhu bang / hot money", category: "ashare", avatar: "/assets/avatars/longhuge.jpg", bio: "龍虎哥工作室", url: "https://x.com/s_hxxtn" },
    "卢跃": { handle: "@LuYueCycle", role: "宏观周期与跨资产观察", role_en: "Macro cycles / cross-asset", category: "ashare", avatar: "/assets/avatars/luyue.jpg", bio: "独立观察员 | 周期主义信徒 | 专注宏观政策与跨资产投资", url: "https://x.com/LuYueCycle" },
    "老周横眉": { handle: "@laozhouhengmei", role: "财经评论与市场观察", role_en: "Finance commentary / markets", category: "ashare", avatar: "/assets/avatars/laozhou-hengmei.jpg", bio: "CEO转自媒体人 | YouTube 10个月破30万订阅", url: "https://x.com/laozhouhengmei" },
    "A股趋势捕手": { handle: "@Aw3ff_", role: "A股趋势跟踪与仓位节奏", role_en: "A-share trend following / sizing", category: "ashare", avatar: "/assets/avatars/a-gu-qushi-bushou.jpg", bio: "A股技术复盘｜个人观点不作任何投资建议，风险自负｜私信私密入口 📩telegram", url: "https://x.com/Aw3ff_" },
    "河狸投研": { handle: "@beaverresearch5", role: "投研策略笔记", role_en: "Research strategy notes", category: "ashare", avatar: "/assets/avatars/heli-touyan.jpg", bio: "仙人  微信公众号：小河狸的研究策略", url: "https://x.com/beaverresearch5" },
    "大A复盘日记": { handle: "@kimberl69813919", role: "A股周末复盘与前瞻", role_en: "A-share weekend reviews", category: "ashare", avatar: "/assets/avatars/da-a-fupan.jpg", bio: "每天记点自己的小心情和碎碎念", url: "https://x.com/kimberl69813919" },
    "Ole S Hansen": { handle: "@Ole_S_Hansen", role: "大宗商品与贵金属策略", role_en: "Commodities & precious metals", category: "precious_metals", avatar: "/assets/avatars/ole-s-hansen.jpg", bio: "Head of Commodity Strategy focusing on the major markets. Views and opinions expressed…", url: "https://x.com/Ole_S_Hansen" },
    "Nicky Shiels": { handle: "@nixsa84", role: "贵金属与宏观（MKS PAMP）", role_en: "Metals & macro", category: "precious_metals", avatar: "/assets/avatars/nicky-shiels.jpg", bio: "Markets, Metals & Macro @ MKSPAMP. Tweets are my own.", url: "https://x.com/nixsa84" },
    "Peter Brandt": { handle: "@PeterLBrandt", role: "经典图表 / 期货", role_en: "Classical charting / futures", category: "precious_metals", avatar: "/assets/avatars/peter-brandt.jpg", bio: "Premier site for classical chart analysis of futures markets. Trader for five decades.…", url: "https://x.com/PeterLBrandt" },
    "Luke Gromen": { handle: "@LukeGromen", role: "宏观、黄金与美元体系", role_en: "Macro, gold & dollar system", category: "precious_metals", avatar: "/assets/avatars/luke-gromen.jpg", bio: "Founder & President, Forest for the Trees (FFTT). Author of The Mr. X Interviews.", url: "https://x.com/LukeGromen" },
    "Don Durrett": { handle: "@DonDurrett", role: "金银矿股观察", role_en: "Gold/silver miners", category: "precious_metals", avatar: "/assets/avatars/don-durrett.jpg", bio: "Sharing information on gold/silver miners and everything that impacts them.", url: "https://x.com/DonDurrett" },
    "Peter Schiff": { handle: "@PeterSchiff", role: "黄金与宏观硬货币叙事", role_en: "Gold & hard-money macro", category: "precious_metals", avatar: "/assets/avatars/peter-schiff.jpg", bio: "Chief Economist & Global Strategist", url: "https://x.com/PeterSchiff" },
    "Jordan Roy-Byrne": { handle: "@TheDailyGold", role: "金银矿股技术与基本面", role_en: "Gold/silver miners TA & fundamentals", category: "precious_metals", avatar: "/assets/avatars/jordan-roy-byrne.jpg", bio: "Finding high quality Gold & Silver stocks w/ 5 to 10-bagger potential", url: "https://x.com/TheDailyGold" },
    "Rick Rule": { handle: "@RealRickRule", role: "资源股与贵金属投资", role_en: "Resource & precious metals investing", category: "precious_metals", avatar: "/assets/avatars/rick-rule.jpg", bio: "President and CEO, Rule Investment Media LLC", url: "https://x.com/RealRickRule" },
    "Otavio Costa": { handle: "@TaviCosta", role: "宏观与金银仓位", role_en: "Macro & gold/silver positioning", category: "precious_metals", avatar: "/assets/avatars/otavio-costa.jpg", bio: "Founder & CEO of Azuria Capital LLC. Macro thinker…", url: "https://x.com/TaviCosta" },
    "Javier Blas": { handle: "@JavierBlas", role: "大宗商品专栏观察", role_en: "Commodities column / markets", category: "precious_metals", avatar: "/assets/avatars/javier-blas.jpg", bio: "Energy and commodities columnist at Bloomberg.", url: "https://x.com/JavierBlas" },
    "TF Metals Report": { handle: "@TFMetals", role: "金银市场复盘", role_en: "Gold/silver market reviews", category: "precious_metals", avatar: "/assets/avatars/tf-metals.jpg", bio: "Turd Ferguson… decent handle on the gold and silver markets.", url: "https://x.com/TFMetals" },
    "Santiago": { handle: "@SantiagoAuFund", role: "宏观硬资产观点", role_en: "Hard-asset macro views", category: "precious_metals", avatar: "/assets/avatars/santiago.jpg", bio: "If you can keep your head when all about you are losing theirs…", url: "https://x.com/SantiagoAuFund" },
    "Mining Stocks": { handle: "@miningstocks", role: "矿股投资笔记", role_en: "Mining stock notes", category: "precious_metals", avatar: "/assets/avatars/mining-stocks.jpg", bio: "Mining Stock investor. Wrote a e-book on how to invest in mining stocks.", url: "https://x.com/miningstocks" },
    "Rudy Havenstein": { handle: "@RudyHavenstein", role: "市场评论与宏观讽刺", role_en: "Markets commentary / macro", category: "precious_metals", avatar: "/assets/avatars/rudy-havenstein.jpg", bio: "Reichsbank President 1908-1923", url: "https://x.com/RudyHavenstein" },
    "Sunrise Trader": { handle: "@SunriseTrader", role: "趋势交易（含商品）", role_en: "Trend trading incl. commodities", category: "precious_metals", avatar: "/assets/avatars/sunrise-trader.jpg", bio: "Trader trading the trend. Trade in a state of grace.", url: "https://x.com/SunriseTrader" },
    "Peter Spina": { handle: "@goldseek", role: "黄金白银市场观察", role_en: "Gold/silver market notes", category: "precious_metals", avatar: "/assets/avatars/peter-spina.jpg", bio: "In Gold There Is Truth | Since 1995, President of GoldSeek", url: "https://x.com/goldseek" },
    "Jim Bianco": { handle: "@biancoresearch", role: "宏观利率与资产配置", role_en: "Macro rates & allocation", category: "precious_metals", avatar: "/assets/avatars/jim-bianco.jpg", bio: "Macro investment research", url: "https://x.com/biancoresearch" },
    "不是山谷": { handle: "@xinruzhishul", role: "黄金短线实盘记录", role_en: "Gold scalping journal", category: "precious_metals", avatar: "/assets/avatars/bushi-shangu.jpg", bio: "黄金5分钟短线｜实盘记录｜黄金现货", url: "https://x.com/xinruzhishul" },
    "Jeroen Blokland": { handle: "@jsblokland", role: "多元资产与黄金配置", role_en: "Multi-asset & gold allocation", category: "precious_metals", avatar: "/assets/avatars/jeroen-blokland.jpg", bio: "", url: "https://x.com/jsblokland" },
    "Rashad Hajiyev": { handle: "@hajiyev_rashad", role: "金银图表与贵金属评论", role_en: "Gold & silver chart commentary", category: "precious_metals", avatar: "/assets/avatars/rashad-hajiyev.jpg", bio: "Active investment management, analysis of financial markets as well as independent research. Posts are not investment advice!", url: "https://x.com/hajiyev_rashad" },
    "Michael Saylor": { handle: "@saylor", role: "比特币与 Strategy 储备", role_en: "Bitcoin & Strategy reserves", category: "bitcoin", avatar: "/assets/avatars/michael-saylor.jpg", bio: "Bitcoin is digital property | $BTC Hodler | Strategy Founder & Chairman.", url: "https://x.com/saylor" },
    "PlanB": { handle: "@100trillionUSD", role: "比特币周期与链上模型", role_en: "BTC cycles & on-chain models", category: "bitcoin", avatar: "/assets/avatars/planb.jpg", bio: "All models are wrong, some are useful. DYOR!", url: "https://x.com/100trillionUSD" },
    "Willy Woo": { handle: "@willywoo", role: "链上数据与市场结构", role_en: "On-chain & market structure", category: "bitcoin", avatar: "/assets/avatars/willy-woo.jpg", bio: "#Bitcoin class of 2013... onchain data, market structure, research since 2016.", url: "https://x.com/willywoo" },
    "Lyn Alden": { handle: "@LynAldenContact", role: "宏观财政与比特币叙事", role_en: "Fiscal macro & BTC", category: "bitcoin", avatar: "/assets/avatars/lyn-alden.jpg", bio: "Author of Broken Money & The Stolguard Incident. Investor with a blended…", url: "https://x.com/LynAldenContact" },
    "交易员晴天": { handle: "@qingtianbtc", role: "BTC / 黄金交易复盘", role_en: "BTC & gold trade reviews", category: "bitcoin", avatar: "/assets/avatars/qingtianbtc.jpg", bio: "$BTC $XAU 交易员 | 不是老师 | 从不删推 | 推特记录做单思路 | 坚持公开复盘", url: "https://x.com/qingtianbtc" },
    "Anthony Pompliano": { handle: "@APompliano", role: "比特币与宏观投资评论", role_en: "Bitcoin & macro investing", category: "bitcoin", avatar: "/assets/avatars/anthony-pompliano.jpg", bio: "Entrepreneur, investor, and lifelong learner.", url: "https://x.com/APompliano" },
    "Documenting Bitcoin": { handle: "@DocumentingBTC", role: "比特币要闻汇编", role_en: "Bitcoin news roundup", category: "bitcoin", avatar: "/assets/avatars/documenting-bitcoin.jpg", bio: "The ₿est of ₿itcoin", url: "https://x.com/DocumentingBTC" },
    "Cred": { handle: "@CryptoCred", role: "加密交易教育", role_en: "Crypto trading education", category: "bitcoin", avatar: "/assets/avatars/cred.jpg", bio: "Always trader, often shitposter, sometimes educator.", url: "https://x.com/CryptoCred" },
    "Pentoshi": { handle: "@Pentosh1", role: "加密宏观与仓位观察", role_en: "Crypto macro & positioning", category: "bitcoin", avatar: "/assets/avatars/pentoshi.jpg", bio: "full time larp", url: "https://x.com/Pentosh1" },
    "Dylan LeClair": { handle: "@DylanLeClair", role: "比特币策略与宏观", role_en: "Bitcoin strategy & macro", category: "bitcoin", avatar: "/assets/avatars/dylan-leclair.jpg", bio: "Bitcoin | Metaplanet Bitcoin Strategy", url: "https://x.com/DylanLeClair" },
    "nic carter": { handle: "@nic_carter", role: "比特币研究与评论", role_en: "Bitcoin research & commentary", category: "bitcoin", avatar: "/assets/avatars/nic-carter.jpg", bio: "", url: "https://x.com/nic_carter" },
    "Adam Back": { handle: "@adam3us", role: "比特币密码朋克与挖矿", role_en: "Cypherpunk / mining", category: "bitcoin", avatar: "/assets/avatars/adam-back.jpg", bio: "cypherpunk, cryptographer, privacy/ecash, inventor hashcash", url: "https://x.com/adam3us" },
    "Arthur Hayes": { handle: "@CryptoHayes", role: "加密宏观随笔", role_en: "Crypto macro essays", category: "bitcoin", avatar: "/assets/avatars/arthur-hayes.jpg", bio: "Arthur Hayes, CEO of Flop Labs & CIO Maelstrom", url: "https://x.com/CryptoHayes" },
    "Marty Bent": { handle: "@MartyBent", role: "比特币媒体与投资", role_en: "Bitcoin media & investing", category: "bitcoin", avatar: "/assets/avatars/marty-bent.jpg", bio: "Founder TFTC | Managing Partner Ten31", url: "https://x.com/MartyBent" },
    "Preston Pysh": { handle: "@PrestonPysh", role: "比特币与价值投资教育", role_en: "Bitcoin & value investing", category: "bitcoin", avatar: "/assets/avatars/preston-pysh.jpg", bio: "", url: "https://x.com/PrestonPysh" },
    "Raoul Pal": { handle: "@RaoulGMI", role: "宏观与加密指数时代", role_en: "Macro & exponential age", category: "bitcoin", avatar: "/assets/avatars/raoul-pal.jpg", bio: "Founder/CEO Global Macro Investor, RealVision.", url: "https://x.com/RaoulGMI" },
    "Jameson Lopp": { handle: "@lopp", role: "比特币安全与技术", role_en: "Bitcoin security & tech", category: "bitcoin", avatar: "/assets/avatars/jameson-lopp.jpg", bio: "Insights on security, privacy, technology, money · Co-founder & CSO CasaHODL", url: "https://x.com/lopp" },
    "Saifedean Ammous": { handle: "@saifedean", role: "比特币标准与奥地利学派", role_en: "Bitcoin Standard / Austrian econ", category: "bitcoin", avatar: "/assets/avatars/saifedean-ammous.jpg", bio: "Author of The Bitcoin Standard, The Fiat Standard, The Gold Standard & Principles of Economics!", url: "https://x.com/saifedean" },
    "Checkmate": { handle: "@_Checkmatey_", role: "比特币链上分析", role_en: "Bitcoin on-chain analysis", category: "bitcoin", avatar: "/assets/avatars/checkmate.jpg", bio: "", url: "https://x.com/_Checkmatey_" },
    "BTC Sessions": { handle: "@BTCsessions", role: "比特币教育 / YouTube", role_en: "Bitcoin education / YouTube", category: "bitcoin", avatar: "/assets/avatars/btc-sessions.jpg", bio: "Creator of BTC Sessions & Sovereign Sessions on YouTube.", url: "https://x.com/BTCsessions" },
  };

  var LANG_KEY = 'gotempt-lang';
  var LANGS = ['zh', 'en', 'it', 'de', 'ja'];
  var LANG_LABEL = { zh: '中文', en: 'EN', it: 'IT', de: 'DE', ja: 'JA' };
  var HTML_LANG = { zh: 'zh-CN', en: 'en', it: 'it', de: 'de', ja: 'ja' };

  var I18N = {
    zh: {
      'brand.sub': '行情 · 洞察',
      'nav.aria': '站点导航',
      'nav.cat': '分类',
      'nav.stocks': '股票',
      'nav.us': '美股',
      'nav.ashare': 'A股',
      'mkt.all': '全部',
      'mkt.us': '美股',
      'mkt.ashare': 'A股',
      'th.mkt': '市场',
      'pill.ashare': 'A股观察',
      'stocks.lede': '美股与 A 股：名称、代码、最新价、涨跌%。按市场类型筛选。',
      'nav.futures': '期货',
      'nav.crypto': '比特币',
      'nav.influencers': '名人观察',
      'nav.news': '新闻',
      'nav.about': '关于',
      'search.ph': '搜索代码 / 来源',
      'search.aria': '搜索',
      'theme.dark': '深色',
      'theme.light': '浅色',
      'theme.toLight': '切换到浅色模式',
      'theme.toDark': '切换到深色模式',
      'foot.blurb': '股票行情、主题新闻与名人观察。不构成投资建议。',
      'foot.cat': '分类',
      'foot.watch': '观察',
      'foot.site': '站点',
      'foot.dash': '名人观察',
      'foot.search': '搜索',
      'foot.method': '免责声明',
      'foot.contact': '联系我们',
      'foot.copy': '© 2026 gotempt · 仅供参考 · 过往表现不代表未来',
      'hero.kicker': '市场洞察',
      'hero.h1': '主题、标的与行情，一站看清',
      'hero.lead': 'gotempt 提供市场速览、主题新闻与名人观察。打开即用。内容仅供参考，不构成投资建议。',
      'btn.dash': '名人观察',
      'btn.inf': '名人观察',
      'btn.news': '新闻',
      'th.spark': '走势',
      'about.kicker': '关于 gotempt',
      'news.pageKicker': '主题与市场',
      'hero.recent': '最近动态',
      'hero.ledger': '站点数据',
      'hero.full': '全部动态 →',
      'sec.market': '市场速览',
      'sec.marketMeta': '美股 · A股 · 贵金属 · 加密',
      'sec.world': '全球市场',
      'sec.worldMeta': '主要股指 · 按交易日查看',
      'world.pickDay': '交易日',
      'world.prev': '上一交易日',
      'world.next': '下一交易日',
      'world.asof': '截至 {date} · {source}',
      'world.closed': '当日休市或暂无数据',
      'world.empty': '暂无全球股指数据',
      'world.up': '上涨',
      'world.down': '下跌',
      'world.na': '无数据',
      'world.us': '美国',
      'world.cn': '中国',
      'world.hk': '香港',
      'world.jp': '日本',
      'world.gb': '英国',
      'world.de': '德国',
      'world.fr': '法国',
      'world.kr': '韩国',
      'world.in': '印度',
      'world.au': '澳大利亚',
      'world.ca': '加拿大',
      'world.tw': '台湾',
      'idx.gspc': '标普500',
      'idx.dji': '道指',
      'idx.ixic': '纳指',
      'idx.ssec': '上证综指',
      'idx.szi': '深证成指',
      'idx.hsi': '恒生',
      'idx.n225': '日经225',
      'idx.ftse': '富时100',
      'idx.gdaxi': 'DAX',
      'idx.fchi': 'CAC 40',
      'idx.ks11': 'KOSPI',
      'idx.nsei': 'Nifty 50',
      'idx.axjo': 'ASX 200',
      'idx.gsptse': 'TSX',
      'idx.twii': '台湾加权',
      'more.all': '全部 →',
      'more.news': '全部新闻 →',
      'more.inf': '名人观察 →',
      'th.name': '名称',
      'th.ticker': '代码',
      'th.date': "日期",
      'th.summary': "摘要",
      'inf.empty': "近窗无收录提及（可能没发或无法核对个股）",
      'kpi.mentions': "提及",
      'kpi.win7': "近7天胜率",
      'th.last': '最新',
      'th.chg': '涨跌%',
      'th.source': '来源',
      'th.stance': '立场',
      'th.ret': '回报',
      'th.win': '胜率',
      'th.winAll': '全样本',
      'th.win7': '近7天',
      'th.win3': '近3天',
      'th.sample': '样本',
      'th.mentions': '提及',
      'th.who': '提及人',
      'th.usd': '提及数',
      'th.usdN': '窗口',
      'soon.title': '行情',
      'soon.fut': '贵金属期货行情（日更缓存）。',
      'soon.crypto': '加密行情（日更缓存）。',
      'name.gc': '黄金',
      'name.si': '白银',
      'name.pl': '铂金',
      'name.btc': '比特币',
      'name.eth': '以太坊',
      'name.sol': 'Solana',
      'name.hg': '铜',
      'name.pa': '钯金',
      'name.cl': '原油',
      'name.xau': '现货金',
      'name.xag': '现货银',
      'name.xrp': 'XRP',
      'name.bnb': 'BNB',
      'name.ada': 'Cardano',
      'name.doge': 'Dogecoin',
      'name.avax': 'Avalanche',
      'sec.news': '最新新闻',
      'news.mkt': '市场',
      'news.views': '观点 / 评级',
      'news.featTitle': "纳指100期货一度涨约0.7%，亚洲股市回升；司法部长布兰奇称目前没有英伟达或黄仁勋犯罪证据；本周加息25基点仍被充分定价",
      'news.chinaAshareOct31': 'A股收官走弱：沪指跌约1.4%失守3600，创业板约−4%、科创50约−5%；恒指反弹约1.5%',
      'news.applePalantirNov1': '周一开盘前瞻：苹果与Palantir财报将至，Alphabet纪录大跌后AI交易承压；SOXX周五约−9%',
      'news.oilGoldBtcNov1': '周末商品与加密：油价约104、布油约113；金价约3875企稳，比特币约7.75万美元',
      'news.applePalantirAhNov3': '苹果与Palantir财报均超预期但盘后约跌2%：道指收涨约0.4%，纳指跌约1.1%，SOXX约−3.4%',
      'news.oilPlungeIranNov3': '油价大跌约7–8%：美伊外交缓和预期；金价约涨1.8%至约3945，比特币约7.67万美元',
      'news.nasdaqSemisReboundNov4': '纳指约涨0.8%芯片反弹：标普结束三日连跌，苹果约跌1.9%，SOXX约涨2.6%',
      'news.goldYieldsBtcMidtermsNov4': '金价约跌0.5%至约3925：十年期美债收益率约4.95–4.97%，白银约跌2%，比特币约7.7–7.8万美元静待中期选举',
      'news.dowMidtermBlueWaveNov5': "道指约涨3%大涨1569点至约53356：民主党中期选举横扫国会，标普约+1.6%、纳指约+1.4%；苹果创新高、英伟达偏弱",
      'news.goldOilBtcPostMidtermsNov5': "金价约涨3.3%重返约4060美元：原油约跌9%（WTI约88），比特币中期选举后回升站上约8万美元",
'news.nasdaqAiSelloffNov6': "纳指约跌5.5%、标普约跌4.4%：AI抛售重挫华尔街，道指约−3.4%；英伟达约−8%、AMD约−14%，纳指进入技术性回调",
      'news.oilBtcGoldRiskoffNov6': "原油反弹（布油约+3.9%至约98美元）；比特币约跌5.5%至约7.6万美元；金价守住约4080美元一带",
      'news.nasdaqAiReboundNov7': "纳指约涨1.1%收复AI抛售部分失地：标普约+0.3%、道指约−0.5%；AMD约+11%、SOXX约+4.2%，全周仍录四连跌",
      'news.nfpGoldBtcNov7': "非农约增16.5万超预期推高加息押注：金价约跌1%至约4075；比特币守约7.5–7.6万美元；WTI约91、布油约98",
      'news.weekAheadCpiTechNov8': "下周展望：周二公布10月CPI、周五PPI；非农偏强后静待通胀，纳指仍处回调；周四七姐妹市值约蒸发1万亿美元",
      'news.goldPbocOilBtcNov8': "周末：金价约4069美元企稳（全周约+5%），中国央行连续第24个月增持约26吨；油价上周五约91/98；比特币约7.57万美元",
      'news.nasdaqFuturesNvidiaDojDec7': "纳指100期货一度涨约0.7%，亚洲股市回升；司法部长布兰奇称目前没有英伟达或黄仁勋犯罪证据；本周加息25基点仍被充分定价",
      'news.btcSteadiesGoldPqcDec7': "比特币周一早盘站稳约46403美元，自周日早间约43425美元回升；黄金现货3815.79美元，涨约0.6%；WTI大致持平；OpenAI与Anthropic将后量子加密迁移提前至2027上半年",
      'news.weekAheadFedCpiDec6': "下周展望：12月9日美联储议息（加息25基点仍被广泛定价）与沃什主席记者会，10日公布11月CPI；盘后有博通与Adobe财报；11日政府拨款到期",
      'news.btcGoldOilWeekendDec6': "比特币周末一度低见约40811美元（Coinbase），周日早间回升至约43425美元附近；黄金现货约3795美元，周五COMEX结算3783.30美元；WTI 83.15、布油91.63；霍尔木兹F-16事件待周一计价",
      'news.nasdaqAiSelloffDec5': "纳指跌约2.37%至约24187、标普约跌1.47%：英伟达约跌7.8%并推迟10-Q，芯片与AI股重挫；道指约跌0.77%至约50761",
      'news.nfpFedHikeDec5': "11月非农意外减少6000人（预期约增8.6万），失业率降至4.0%；10年期美债收益率约跌6个基点至5.016%；12月9日加息25基点押注仍约94%",
      'news.nasdaqCyberNvidiaDec4': "道指结束七连涨约跌0.2%至约51157；纳指约+0.3%：网络安全股大涨、英伟达国会听证偏弱；12月9日加息押注约91%",
      'news.goldBtcOilEncryptionDec4': "金价约涨2.6%至约3756美元创两周高位：比特币约跌13%逼近5.1万美元；原油走弱（WTI约84.36、布油约92.94）",
      'news.nasdaqAiSelloffOct31': '纳指跌约2.9%：亚马逊与英特尔财报加深AI开支担忧，十月纳指约跌5%',
      'news.weekAheadAppleOct31': '周末展望：美联储官员偏鹰、静待苹果财报与中期选举，下周还有非农',
      'hero.bannerRead': '阅读全文 →',
      'hero.bannerAria': '最新新闻',
      'news.featEx': "东京时间12月7日约9:03，彭博综述显示纳指100期货一度涨约0.7%，标普期货涨约0.3%；周日布兰奇称司法部目前没有英伟达或黄仁勋犯罪证据。不构成投资建议。",
      'news.oilGoldBtcOct30': '油价约102微跌、金价回落约4020：比特币跌向约7.9万美元',
      'news.oilGoldBtcOct31': '金价回落约3875–3890、油价升至约103–104：比特币约7.7万美元，币安遭约63亿美元攻击',
      'news.amznEarningsOct30': '亚马逊财报逊预期盘后大跌：Alphabet收跌约13%，纳指跌约1.4%',
      'news.fedHoldMsftGooglOct29': '联储按兵不动：标普涨约0.3%，微软财报走强、Alphabet盘后大跌，静待亚马逊',
      'news.oilGoldBtcOct29': '油价反弹至约102美元一带：金价约4040–4080震荡，比特币站上约8.1万美元',
      'news.fedDayChipsOct28': '联储议息日：标普涨约0.6%、纳指涨约1.2%，芯片领涨静待Alphabet／微软财报',
      'news.gold4060OilOct28': '金价涨约1.1%至约4060美元：油价再跌、比特币约8万美元一带，联储决议临近',
      'news.anthropicMetaOct27': 'AI融资潮再起：Anthropic递交IPO文件，标普涨约0.7%、费城半导体涨约2.8%',
      'news.featTitleOldOct22': '纳指跌约2.6%：AI开支疑虑再起，科技与芯片领跌',
      'news.goldOilSpacexOct26': '金价仍处4000下方：油价高位回落，SpaceX称完成400亿美元GPU融资',
      'news.weekOpenOct26': '周一开盘前瞻：美股期货企稳试探，联储／PCE与巨头财报同周登场',
      'news.gold4000OilOct27': '金价重返4000上方：油价连跌、比特币徘徊约8万美元，静待联储',
      'news.fedWeekOct25': '联储周前瞻：加息预期降温，Alphabet／微软／亚马逊财报考验AI开支',
      'news.appleNvdaBtcOct25': '苹果市值短暂超越英伟达：比特币约8.08万美元，静待联储',
      'news.dowOilOct23': '道指跌逾650点：油价再冲高，抛售从科技扩至防御板块',
      'news.goldOilBtcOct23': '金价跌破约4000美元：布油冲上约117，比特币徘徊8.1万美元',
      'news.oilBtcOct22': '布油冲上约113美元：中东风险推高油价，比特币与金价承压',
      'news.spacexOct21': '纳指涨约1%：SpaceX财报提振AI情绪，标普连涨三日',
      'news.metaTesla': 'Meta与特斯拉盘后交卷：广告超预期对决指引再定价',
      'news.dowOct20': '道指大涨与医疗领涨：油价回落、科技承压',
      'news.oilOct20': '油价自高位回落：中东外交预期降温油市',
      'news.nasdaqOct19': '纳指反弹与收益率抬升：AI 芯片回暖',
      'news.goldYld': '金价承压：美元与美债收益率抬升',
      'news.semi': '半导体连跌与「黑色星期一」纪念日',
      'news.gold': 'CPI 冲击后金价先抑后扬',
      'news.ppi': 'PPI 偏热后的美股：价值轮动',
      'news.oil': '油价偏紧与风险抛售',
      'news.cpo': '光通信与 CPO：AI 集群互连升温',
      'news.hbm': 'HBM 与存储：美光、海力士相关主题',
      'news.robot': '人形机器人与 SPAC：AGLT / CCXI',
      'news.cpo2': '光模块与激光器：800G 升级线索',
      'news.who': 'AI 替代叙事下的软件股',
      'news.small': '小盘动量：高波动交易日的共性',
      'news.how': '先进封装与 AI 加速器供应链',
      'news.len': 'Berkshire 与 Lennar（LEN）',
      'news.cadence': '内容仅供参考，不构成投资建议。',
      'rank.win': '胜率排行',
      'rank.winHint': '近7天胜率 · 提及',
      'rank.amt': '提及数排行',
      'rank.amtHint': '窗口内提及次数',
      'loading': '加载中…',
      'sec.topics': '常见主题',
      'pill.stocks': '美股观察',
      'pill.cpo': '光通信 / CPO',
      'pill.hbm': 'HBM / 存储',
      'pill.small': '小盘动量',
      'pill.btc': '比特币 / 加密',
      'pill.fut': '贵金属期货',
      'pill.gold': '黄金 / 白银',
      'pill.inf': '名人市场观点',
      'pill.news': '市场新闻',
      'foot.topicsAria': '主题标签',
      'seo.homeTitle': 'gotempt · 行情、新闻与名人观察',
      'seo.homeDesc': 'gotempt：美股、A股、黄金白银与比特币行情速览，以及主题新闻与公开名人观察。不构成投资建议。',
      'pill.method': '先进封装',
      'tag.stocks': '美股',
      'tag.ashare': 'A股',
      'tag.precious_metals': '贵金属',
      'tag.bitcoin': '比特币',
      'cta.h': '打开看板看明细',
      'cta.p': '按分类与代码筛选，查看图表、列表与市场速览。',
      'stance.bullish': '看多',
      'stance.bearish': '看空',
      'stance.neutral': '中性',
      'stance.mixed': '分歧',
      'about.h1': '关于',
      'about.lede': '股票行情、主题新闻与名人观察，集中在一个站点。',
      'about.whatTitle': '产品简介',
      'about.whatBody': 'gotempt 把市场速览、股票列表、主题新闻和名人观察放在同一站点，方便在浏览器里快速浏览行情与相关资讯。',
      'about.b1': '覆盖美股主题与行情速览',
      'about.b2': '主题新闻与人物观察页',
      'about.b3': '名人观察：来源卡片、胜率与趋势',
      'about.howTitle': '从哪里开始',
      'about.how1': '：观点与人物页',
      'about.how2': '：筛选、图表与明细',
      'about.how3': '：标的与行情速览',
      'about.how4': '：主题与市场资讯',
      'about.discTitle': '免责声明',
      'about.discBody': '本站内容仅供参考，不构成投资建议。市场有风险，过往表现不代表未来。',
      'about.contactTitle': '联系我们',
      'about.contactBody': '如有问题或反馈，请发邮件至：',
      'news.back': '← 新闻',
      'news.disclaimer': '内容仅供参考，不构成投资建议。',
      'news.pageH1': '新闻',
      'news.pageLede': '市场主题与标的观察：光通信、HBM、半导体与更多。不构成投资建议。',
            'th.ret1d': '1日',
      'th.ret3d': '3日',
      'th.ret7d': '7日',
      'th.xs1d': '超额1日',
      'th.xs3d': '超额3日',
      'th.xs7d': '超额7日',
      'th.bm': '基准',
      'th.retNow': '至今',
      'news.catAll': '全部分类',
      'news.ideas': '观点',
      'news.ratings': '评级',
      'news.filterPh': '过滤标题 / 代码',
      'stocks.filterPh': '过滤代码 / 名称',
      'badge.futures': '期货 · 贵金属',
      'badge.dash': '看板',
      'badge.notes': '笔记',
      'inf.lede': '公开来源卡片：市场、关注代码、提及与近7天胜率。点进详情页查看趋势。',
      'inf.list': '监控名单',
      'inf.trend': '趋势',
      'inf.trendMeta': '展示窗内提及与表现',
      'inf.trendMentions': '每日提及',
      'inf.trendCum': '累计提及',
      'inf.trendPerf': '表现趋势',
      'inf.trendPerfMeta': '滚动胜率与平均回报',
      'inf.trendWin7': '近7日胜率 %',
      'inf.trendAvg1d': '当日均回报 1日 %',
      'inf.trendAvg7d': '当日均回报 7日 %',
      'inf.trendEmpty': '暂无提及数据，无法绘制趋势图。',
      'inf.trendLabelDaily': '每日',
      'inf.trendLabelCum': '累计',
      'inf.bio': '个人介绍',
      'inf.viewOnX': '查看 X 主页',
      'foot.stats': '站点数据',
      'foot.sitemap': '站点地图',
      'stats.h1': '站点数据',
      'stats.lede': '访问量与地区分布请在 Cloudflare 控制台查看（Web Analytics / Analytics）。本页不嵌入第三方统计令牌。',
      'stats.cfTitle': 'Cloudflare Analytics',
      'stats.cfBody': 'gotempt.com 使用 Cloudflare。国家/地区与访问量在 CF 仪表盘 Analytics（以及可选的 Web Analytics）中可见。启用步骤见仓库 ANALYTICS.md。',
      'stats.note': '此页 noindex，不在主导航展示。',
      'sitemap.h1': '站点地图',
      'sitemap.lede': '公开页面一览（不含隐藏统计页）。',
      'err404.h1': '页面未找到',
      'err404.lede': '链接可能已失效，或地址有误。你可以回到首页，或查看新闻与看板。',
      'err404.home': '回首页',
      'dash.warn': '非投资建议。过往表现不代表未来。1日/3日/7日为提及日后第 N 个日历日相对提及价；超额=标的−基准（股票 SPY、贵金属 GC、比特币 BTC）。',
      'dash.loading': '正在加载…',
      'dash.loadFail': '无法加载数据：{msg}。请通过静态托管或本地服务器打开（勿直接用 file://）。',
      'dash.metaWindow': '窗口',
      'dash.metaGen': '生成',
      'dash.tabsAria': '看板分区',
      'dash.tabOverview': '总览',
      'dash.tabScores': '评分',
      'dash.tabCharts': '图',
      'dash.tabTable': '表',
      'dash.overview': '总览',
      'dash.filterSource': '来源',
      'dash.filterTicker': '股票',
      'dash.filterStance': '倾向',
      'dash.filterAll': '全部',
      'dash.filterPh': '搜索中文名 / 英文名 / ticker / 摘要 / 板块…',
      'dash.reset': '重置筛选',
      'dash.kpiMentions': '总提及',
      'dash.kpiLibrary': '全库',
      'dash.kpiTickers': '标的',
      'dash.kpiFiltered': '筛选',
      'dash.kpiWindow': '当前窗口',
      'dash.kpiWinRate': '整体胜率',
      'dash.kpiWL': '胜 {w} / 负 {l} · n={n}',
      'dash.kpiAvgRet': '平均涨跌',
      'dash.kpiAvgHint': '有价格样本均值',
      'dash.scores': '来源评分',
      'dash.scoresMeta': '胜率 = 看多且涨 / 看空且跌（有收益样本）',
      'dash.noSource': '无来源',
      'dash.mentions': '提及',
      'dash.sample': '样本',
      'dash.winLoss': '胜/负',
      'dash.avgRetShort': '均涨跌',
      'dash.winRatePct': '胜率 %',
      'dash.charts': '图表',
      'dash.chartsMeta': '随筛选实时更新',
      'dash.chartWin': '来源胜率',
      'dash.chartWinSub': '看多且涨 / 看空且跌',
      'dash.chartMentions': '提及次数 Top 10',
      'dash.chartMentionsSub': '名称 + ticker',
      'dash.chartStance': '立场分布',
      'dash.chartStanceSub': '看多 / 看空 / 中性',
      'dash.chartRets': '收益分布',
      'dash.chartRetsSub': '至今回报分布（%）',
      'dash.chartSector': '板块提及 Top 8',
      'dash.chartSectorSub': '按 sector',
      'dash.chartTimeline': '每日提及趋势',
      'dash.chartTimelineSub': '按提及日',
      'dash.detail': '明细',
      'dash.thTime': '提及时间',
      'dash.thCompany': '公司（中文+英文）',
      'dash.thSector': '板块',
      'dash.thPriceMention': '提及价',
      'dash.thPriceNow': '现价',
      'dash.thResult': '结果',
      'dash.thSummary': '摘要',
      'dash.thLink': '链接',
      'dash.sources': '来源',
      'dash.sourcesMeta': '跟踪账号与披露渠道',
      'dash.gaps': '数据缺口与说明（{n}）',
      'dash.emptyFilter': '当前筛选无数据',
      'dash.rows0': '0 条',
      'dash.rowsShow': '显示 {n} 条 · 点击表头排序',
      'dash.win': '胜',
      'dash.lose': '负',
      'dash.original': '原文',
      'dash.noSample': '无样本',
      'dash.none': '无',
      'dash.chartLabelWin': '胜率 %',
      'dash.chartLabelMentions': '提及次数',
      'dash.chartLabelCount': '条数',
      'dash.chartLabelDaily': '每日提及',
      'dash.tooltipWL': '胜 {w} / 负 {l}（n={n}）',
      'dash.emptyKey': '(空)',
      'dash.footTag': '行情与看板 · 非投资建议',
      'dash.footWin': '胜率：看多且涨 / 看空且跌；中性与无价格不计入。详见',
      'dash.footWinLink': '胜率笔记',
      'dash.footHome': '首页',
      'dash.footNotes': '笔记',
      'dash.footSources': '来源',
      'dash.footDisc': '仅供跟踪研究，不构成投资建议。',
      'dash.invalidLedger': '无效 ledger',
      'search.h1': '搜索',
      'search.lede': '按代码、公司或来源过滤。期货与加密行情尚未接入。',
      'search.phEx': '例如 NVDA / Serenity',
      'search.thDate': '日期',
      'search.typeHint': '输入关键词…',
      'search.noResults': '无结果',
      'sources.movedH1': '来源已迁走',
      'sources.movedLede': '公开观察者名单已移至名人观察。',
      'sources.movedBtn': '去名人观察',
      'qa.title': '问答 · gotempt',
      'qa.open': '打开问答',
      'qa.close': '关闭',
      'qa.placeholder': '问胜率、代码提及、新闻…',
      'qa.send': '发送',
      'qa.chip.win': '胜率',
      'qa.chip.ticker': '代码提及',
      'qa.chip.news': '最近新闻',
      'qa.welcome': '可问来源胜率、代码提及或最近新闻。回答仅来自本站公开数据，非 AI 荐股。',
      'qa.disclaimer': '不构成投资建议。仅供跟踪研究。',
      'qa.loading': '正在查询站点数据…',
      'qa.unmatched': '未匹配到站点数据。可前往：',
      'qa.link.dash': '名人观察',
      'qa.link.news': '新闻',
      'qa.link.inf': '名人观察',
      'qa.win.header': '来源胜率（展示窗）',
      'qa.win.row': '{source}：{rate}（n={n}，{wins}胜）',
      'qa.win.empty': '展示窗内暂无计分提及。',
      'qa.win.one': '{source} 展示窗胜率 {rate}（n={n}，{wins}胜 / {mentions} 条提及）',
      'qa.mention.header': '{ticker} 提及',
      'qa.mention.row': '{date} · {source} · {stance} · 回报 {ret}',
      'qa.mention.none': '展示窗内暂无 {ticker} 提及。',
      'qa.news.header': '最近新闻',
      'qa.price': '{ticker} 最新 {last}（{chg}）— 公开缓存价，非交易信号。',
      'qa.price.na': '{ticker} 暂无缓存价。',
      'qa.help': '试试下方快捷标签，或输入如「NVDA 提及」「Serenity 胜率」「新闻」。',
      'qa.about': 'gotempt 跟踪公开来源的标的提及与展示窗胜率，并提供主题新闻与看板。免费、无需登录。',
      'inst.back': '← 返回行情',
      'inst.quotes': '行情',
      'inst.asOf': '截至',
      'inst.asOfMeta': '报价缓存中的最近交易日',
      'inst.currency': '货币',
      'inst.session': '最近交易日',
      'inst.chart': '日线走势',
      'inst.chartMeta': '报价缓存中的每日收盘价',
      'inst.hist': '每日行情',
      'inst.close': '收盘',
      'inst.dayChg': '当日涨跌',
      'inst.high': '区间最高',
      'inst.low': '区间最低',
      'inst.relatedNews': '相关新闻',
      'inst.recentObs': '近期公开观点',
      'inst.noQuote': '当前缓存中暂无该标的报价。',
      'inst.noHist': '暂无日线记录。',
      'inst.noNews': '资料库中暂无相关新闻。',
      'inst.noObs': '展示窗内暂无该标的的公开观点。',
      'inst.noSession': '所选日期 {date} 暂无收盘记录，已改显示最近交易日。',
      'inst.sessionPick': '正在查看 {date} 这一交易日。',
      'inst.latest': '查看最新',
      'inst.context.us': '美股报价速览。数字来自站点报价缓存，仅供参考，不构成投资建议。',
      'inst.context.ashare': 'A股报价速览。数字来自站点报价缓存，仅供参考，不构成投资建议。',
      'inst.context.pm': '贵金属 / 能源报价速览。数字来自站点报价缓存，仅供参考，不构成投资建议。',
      'inst.context.crypto': '加密资产报价速览。数字来自站点报价缓存，仅供参考，不构成投资建议。',
      'inst.context.index': '全球主要股指报价速览。数字来自公开行情源的日线收盘，仅供参考，不构成投资建议。',
      'inst.context.other': '标的报价速览。数字来自站点报价缓存，仅供参考，不构成投资建议。',
      'inst.dirTitle': '标的行情',
      'inst.dirLede': '查看股票、股指、期货与加密资产的最新价、涨跌和日线走势。',
      'inst.dirAll': '全部缓存报价',
      'seo.instDirTitle': '标的行情 · gotempt',
      'seo.instDirDesc': 'gotempt 提供美股、A股、全球股指、黄金、原油与比特币等标的的每日报价与走势。不构成投资建议。',
      'load.fail': '加载失败'
    },
    en: {
      'brand.sub': 'Markets · Insights',
      'nav.aria': 'Site navigation',
      'nav.cat': 'Categories',
      'nav.stocks': 'Stocks',
      'nav.us': 'US stocks',
      'nav.ashare': 'China A-shares',
      'mkt.all': 'All',
      'mkt.us': 'US',
      'mkt.ashare': 'A-shares',
      'th.mkt': 'Market',
      'pill.ashare': 'A-share watch',
      'stocks.lede': 'US and China A-shares: name, ticker, last, change %. Filter by market type.',
      'nav.futures': 'Futures',
      'nav.crypto': 'Bitcoin',
      'nav.influencers': 'Influencers',
      'nav.news': 'News',
      'nav.about': 'About',
      'search.ph': 'Search ticker / source',
      'search.aria': 'Search',
      'theme.dark': 'Dark',
      'theme.light': 'Light',
      'theme.toLight': 'Switch to light mode',
      'theme.toDark': 'Switch to dark mode',
      'foot.blurb': 'Stock quotes, theme news, and influencer watches. Not investment advice.',
      'foot.cat': 'Categories',
      'foot.watch': 'Watch',
      'foot.site': 'Site',
      'foot.dash': 'Influencers',
      'foot.search': 'Search',
      'foot.method': 'Disclaimer',
      'foot.contact': 'Contact',
      'foot.copy': '© 2026 gotempt · For reference only · Past performance ≠ future',
      'hero.kicker': 'Market insights',
      'hero.h1': 'Themes, tickers, and quotes—in one place',
      'hero.lead': 'gotempt offers market snapshots, theme news, and influencer watches. Open and go. For reference only—not investment advice.',
      'btn.dash': 'Influencers',
      'btn.inf': 'Influencers',
      'btn.news': 'News',
      'th.spark': 'Trend',
      'about.kicker': 'About gotempt',
      'news.pageKicker': 'Themes & markets',
      'hero.recent': 'Recent activity',
      'hero.ledger': 'Site data',
      'hero.full': 'Full activity →',
      'sec.market': 'Market snapshot',
      'sec.marketMeta': 'US · A-shares · metals · crypto',
      'sec.world': 'Global markets',
      'sec.worldMeta': 'Major indices · pick a session',
      'world.pickDay': 'Session',
      'world.prev': 'Previous session',
      'world.next': 'Next session',
      'world.asof': 'As of {date} · {source}',
      'world.closed': 'No session or data for this day',
      'world.empty': 'Global index data is unavailable',
      'world.up': 'Up',
      'world.down': 'Down',
      'world.na': 'No data',
      'world.us': 'United States',
      'world.cn': 'China',
      'world.hk': 'Hong Kong',
      'world.jp': 'Japan',
      'world.gb': 'United Kingdom',
      'world.de': 'Germany',
      'world.fr': 'France',
      'world.kr': 'South Korea',
      'world.in': 'India',
      'world.au': 'Australia',
      'world.ca': 'Canada',
      'world.tw': 'Taiwan',
      'idx.gspc': 'S&P 500',
      'idx.dji': 'Dow',
      'idx.ixic': 'Nasdaq',
      'idx.ssec': 'Shanghai',
      'idx.szi': 'Shenzhen',
      'idx.hsi': 'Hang Seng',
      'idx.n225': 'Nikkei 225',
      'idx.ftse': 'FTSE 100',
      'idx.gdaxi': 'DAX',
      'idx.fchi': 'CAC 40',
      'idx.ks11': 'KOSPI',
      'idx.nsei': 'Nifty 50',
      'idx.axjo': 'ASX 200',
      'idx.gsptse': 'TSX',
      'idx.twii': 'TAIEX',
      'more.all': 'All →',
      'more.news': 'All news →',
      'more.inf': 'Influencers →',
      'th.name': 'Name',
      'th.ticker': 'Ticker',
      'th.date': "Date",
      'th.summary': "Summary",
      'inf.empty': "No mentions in the recent window (none posted or ticker not verified).",
      'kpi.mentions': "Mentions",
      'kpi.win7': "7d win rate",
      'th.last': 'Last',
      'th.chg': 'Chg%',
      'th.source': 'Source',
      'th.stance': 'Stance',
      'th.ret': 'Return',
      'th.win': 'Win rate',
      'th.winAll': 'All',
      'th.win7': '7d',
      'th.win3': '3d',
      'th.sample': 'Sample',
      'th.mentions': 'Mentions',
      'th.who': 'Who',
      'th.usd': 'Mentions',
      'th.usdN': 'Window',
      'soon.title': 'Quotes',
      'soon.fut': 'Precious-metal futures (daily cache).',
      'soon.crypto': 'Crypto quotes (daily cache).',
      'name.gc': 'Gold',
      'name.si': 'Silver',
      'name.pl': 'Platinum',
      'name.btc': 'Bitcoin',
      'name.eth': 'Ethereum',
      'name.sol': 'Solana',
      'name.hg': 'Copper',
      'name.pa': 'Palladium',
      'name.cl': 'Crude oil',
      'name.xau': 'Spot gold',
      'name.xag': 'Spot silver',
      'name.xrp': 'XRP',
      'name.bnb': 'BNB',
      'name.ada': 'Cardano',
      'name.doge': 'Dogecoin',
      'name.avax': 'Avalanche',
      'sec.news': 'Latest news',
      'news.mkt': 'Markets',
      'news.views': 'Views / ratings',
      'news.featTitle': "Nasdaq 100 futures rose as much as 0.7% after Friday’s AI selloff; AG Blanche says DOJ has no evidence Nvidia or Jensen Huang committed a crime; a 25 bp hike remains fully priced",
      'news.chinaAshareOct31': 'China A-shares end October soft: Shanghai ~−1.4% below 3,600, ChiNext ~−4%, STAR50 ~−5%; Hang Seng ~+1.5%',
      'news.applePalantirNov1': 'Monday open: Apple and Palantir earnings after Alphabet’s record drop; SOXX Friday ~−9%',
      'news.oilGoldBtcNov1': 'Weekend commodities: oil ~$104 / Brent ~$113; gold steadies near ~$3,875, Bitcoin ~$77.5k',
      'news.applePalantirAhNov3': 'Apple and Palantir beat estimates but slip ~2% after hours; Dow +~0.4%, Nasdaq ~−1.1%, SOXX ~−3.4%',
      'news.oilPlungeIranNov3': 'Oil plunges ~7–8% on US–Iran diplomacy hopes; gold ~+1.8% near ~$3,945, Bitcoin ~$76.7k',
      'news.nasdaqSemisReboundNov4': 'Nasdaq ~+0.8% as chips rebound on Election Day; S&P snaps 3-day skid, Apple ~−1.9%, SOXX ~+2.6%',
      'news.goldYieldsBtcMidtermsNov4': 'Gold ~−0.5% near ~$3,925 as 10y yields ~4.95–4.97%; silver ~−2%, Bitcoin steadies ~$77–78k into midterms',
      'news.dowMidtermBlueWaveNov5': "Dow ~+3% / +1,569 pts to ~53,356 after Democratic midterm sweep; S&P ~+1.6%, Nasdaq ~+1.4%; Apple ATH, NVDA soft",
      'news.goldOilBtcPostMidtermsNov5': "Gold ~+3.3% back above ~$4,060; oil ~−9% (WTI ~$88); Bitcoin reclaims ~$80k after midterm dump",
'news.nasdaqAiSelloffNov6': "Nasdaq ~−5.5% / S&P ~−4.4% in AI wipeout; Dow ~−3.4%; NVDA ~−8%, AMD ~−14%; Nasdaq enters correction",
      'news.oilBtcGoldRiskoffNov6': "Oil rebounds (Brent ~+3.9% ~$98); Bitcoin ~−5.5% to ~$76k; gold holds near ~$4,080 after AI risk-off",
      'news.nasdaqAiReboundNov7': "Nasdaq ~+1.1% as AI/chips rebound; S&P ~+0.3%, Dow ~−0.5%; AMD ~+11%, SOXX ~+4.2%—but 4th weekly loss",
      'news.nfpGoldBtcNov7': "Strong NFP (~165k) lifts Fed hike odds; gold ~−1% near ~$4,075; Bitcoin steadies ~$75–76k; oil ~flat (WTI ~$91, Brent ~$98)",
      'news.weekAheadCpiTechNov8': "Week ahead: Oct CPI Tuesday, PPI Friday after strong NFP; Nasdaq still in correction; Mag7 lost ~$1T Thursday",
      'news.goldPbocOilBtcNov8': "Weekend: gold steadies ~$4,069 after NFP fade (~+5% on week); PBOC buys for 24th month (~26t); oil last ~$91/$98; Bitcoin ~$75.7k",
      'news.nasdaqFuturesNvidiaDojDec7': "Nasdaq 100 futures rose as much as 0.7% after Friday’s AI selloff; AG Blanche says DOJ has no evidence Nvidia or Jensen Huang committed a crime; a 25 bp hike remains fully priced",
      'news.btcSteadiesGoldPqcDec7': "Bitcoin steadies around $46,403 after the weekend slide; spot gold $3,815.79, up 0.6%; WTI little changed; OpenAI and Anthropic bring post-quantum migration forward to the first half of 2027",
      'news.weekAheadFedCpiDec6': "Week ahead: Dec 9 FOMC (25 bp hike still widely priced) and Chair Warsh’s press conference; Nov CPI Dec 10; Broadcom and Adobe after the close; funding lapses Dec 11",
      'news.btcGoldOilWeekendDec6': "Bitcoin near $43,425 after a Coinbase weekend low of $40,810.66; spot gold about $3,795 after Friday’s COMEX settle of $3,783.30; WTI $83.15, Brent $91.63; Hormuz F-16 in focus into Monday",
      'news.nasdaqAiSelloffDec5': "Nasdaq −2.37% to 24,186.78, S&P −1.47% as Nvidia drops 7.8% on a delayed 10-Q; chips and AI sell off; Dow −0.77% to 50,760.79",
      'news.nfpFedHikeDec5': "November payrolls unexpectedly −6,000 (vs ~+86,000 expected), unemployment 4.0%; 10-year yield −6 bp to 5.016%; Dec 9 25 bp hike still ~94%",
      'news.nasdaqCyberNvidiaDec4': "Dow snaps 7-day rally (~−0.2% to 51,157); Nasdaq ~+0.3% as cyber stocks surge, Nvidia slips on Senate testimony; Dec 9 hike odds ~91%",
      'news.goldBtcOilEncryptionDec4': "Gold jumps ~2.6% to ~$3,756 (2-week high) as Bitcoin plunges ~13% toward ~$51k; oil slips (WTI ~$84.36, Brent ~$92.94) on supply glut",
      'news.nasdaqAiSelloffOct31': 'Nasdaq ~−2.9% as Amazon and Intel prints deepen AI-spend fears; October ~−5%',
      'news.weekAheadAppleOct31': 'Weekend outlook: hawkish Fed speak, Apple earnings and midterms next—plus NFP',
      'hero.bannerRead': 'Read article →',
      'hero.bannerAria': 'Latest news',
      'news.featEx': "As of about 9:03 a.m. Tokyo on Dec 7, a Bloomberg wrap had Nasdaq 100 futures up as much as 0.7% and S&P 500 futures up 0.3%. On Sunday, AG Blanche said DOJ has no evidence Nvidia or Huang committed a crime. Not investment advice.",
      'news.oilGoldBtcOct30': 'Oil soft near ~$102, gold slips toward ~$4,020; Bitcoin retreats near ~$79k',
      'news.oilGoldBtcOct31': 'Gold slides toward ~$3,875–$3,890, oil lifts near ~$103–$104; Bitcoin ~$77k after Binance ~$6.3B hack',
      'news.amznEarningsOct30': 'Amazon slides after hours on soft Q3 print; Alphabet ~−13%, Nasdaq ~−1.4%',
      'news.fedHoldMsftGooglOct29': 'Fed holds: S&P ~+0.3% as Microsoft beats and Alphabet slides after hours; Amazon next',
      'news.oilGoldBtcOct29': 'Oil rebounds toward ~$102 as gold chops near $4,040–$4,080; Bitcoin holds ~$81k after the Fed',
      'news.fedDayChipsOct28': 'Fed day: S&P ~+0.6%, Nasdaq ~+1.2% as chips lead into Alphabet/Microsoft earnings',
      'news.gold4060OilOct28': 'Gold jumps ~1.1% toward $4,060 as oil slides again; Bitcoin near $80k into the Fed',
      'news.anthropicMetaOct27': 'AI fundraising revival: Anthropic files for IPO as S&P rises ~0.7%, SOX jumps ~2.8%',
      'news.featTitleOldOct22': 'Nasdaq drops ~2.6% as AI spend doubts return; tech and chips lead losses',
      'news.goldOilSpacexOct26': 'Gold stays under $4,000 as oil eases from highs; SpaceX cites $40B GPU debt raise',
      'news.weekOpenOct26': 'Monday open: futures firm as Fed, PCE and megacap earnings stack the week',
      'news.gold4000OilOct27': 'Gold reclaims $4,000 as oil slides a second day; Bitcoin hovers near $80k ahead of the Fed',
      'news.fedWeekOct25': 'Fed week ahead: hike odds fade as Alphabet, Microsoft, Amazon earnings test AI spend',
      'news.appleNvdaBtcOct25': 'Apple briefly tops Nvidia in market value; Bitcoin near $80.8k ahead of the Fed',
      'news.dowOilOct23': 'Dow drops 650+ points as oil climbs; selloff spreads beyond tech',
      'news.goldOilBtcOct23': 'Gold breaks below ~$4,000 as Brent nears $117; Bitcoin hovers near $81k',
      'news.oilBtcOct22': 'Brent near $113 on Mid-East risk; Bitcoin and gold under pressure',
      'news.spacexOct21': 'Nasdaq jumps ~1% as SpaceX results lift AI mood; S&P logs 3-day win streak',
      'news.metaTesla': 'Meta and Tesla report after hours: ad beat meets guidance repricing',
      'news.dowOct20': 'Dow jumps as healthcare leads: oil eases while tech stays soft',
      'news.oilOct20': 'Oil retreats from highs on Mid-East diplomacy hopes',
      'news.nasdaqOct19': 'Nasdaq rebound meets rising yields: AI chips bounce',
      'news.goldYld': 'Gold under pressure: firmer dollar and yields',
      'news.semi': 'Chip losing streak into Black Monday anniversary',
      'news.gold': 'Gold sold off on hot inflation, then rebounded',
      'news.ppi': 'Hot PPI, then Dow-led value rotation',
      'news.oil': 'Tight oil and risk-off',
      'news.cpo': 'Optical & CPO: AI cluster interconnect heats up',
      'news.hbm': 'HBM & memory: Micron, SK Hynix themes',
      'news.robot': 'Humanoid robots & SPACs: AGLT / CCXI',
      'news.cpo2': 'Optical modules & lasers: 800G upgrade clues',
      'news.who': 'Software names under the AI-substitution narrative',
      'news.small': 'Small-cap momentum: what volatile sessions share',
      'news.how': 'Advanced packaging & AI accelerator supply chain',
      'news.len': 'Berkshire and Lennar (LEN)',
      'news.cadence': 'For reference only—not investment advice.',
      'rank.win': 'Win-rate ranking',
      'rank.winHint': '7d win rate · mentions',
      'rank.amt': 'Mention ranking',
      'rank.amtHint': 'Mention count in window',
      'loading': 'Loading…',
      'sec.topics': 'Popular topics',
      'pill.stocks': 'US stocks',
      'pill.cpo': 'Optical / CPO',
      'pill.hbm': 'HBM / memory',
      'pill.small': 'Small-cap momentum',
      'pill.btc': 'Bitcoin / crypto',
      'pill.fut': 'Precious metals',
      'pill.gold': 'Gold & silver',
      'pill.inf': 'Influencer market views',
      'pill.news': 'Market news',
      'foot.topicsAria': 'Topics',
      'seo.homeTitle': 'gotempt · Markets, News & Influencer Watches',
      'seo.homeDesc': 'gotempt is a markets site for US stocks, China A-shares, gold & silver, and Bitcoin—plus theme news and public influencer watches. Not investment advice.',
      'pill.method': 'Advanced packaging',
      'tag.stocks': 'US stocks',
      'tag.ashare': 'A-shares',
      'tag.precious_metals': 'Precious metals',
      'tag.bitcoin': 'Bitcoin',
      'cta.h': 'Open the board for detail',
      'cta.p': 'Filter by category and ticker; charts, tables, and market snapshots live on the dashboard.',
      'stance.bullish': 'Bullish',
      'stance.bearish': 'Bearish',
      'stance.neutral': 'Neutral',
      'stance.mixed': 'Mixed',
      'about.h1': 'About',
      'about.lede': 'Stock quotes, theme news, and influencer watches—on one website.',
      'about.whatTitle': 'Product overview',
      'about.whatBody': 'gotempt is a markets and insights site: US stocks, China A-shares, gold & silver, and Bitcoin snapshots, plus theme news and public influencer observation pages you can browse in the browser.',
      'about.b1': 'US market themes and quote snapshots',
      'about.b2': 'Theme news and influencer watch pages',
      'about.b3': 'Influencers: source cards, win rates, and trends',
      'about.howTitle': 'Where to start',
      'about.how1': ': people and viewpoints',
      'about.how2': ': filters, charts, and detail',
      'about.how3': ': tickers and quote snapshots',
      'about.how4': ': themes and market notes',
      'about.discTitle': 'Disclaimer',
      'about.discBody': 'Content is for reference only and is not investment advice. Markets involve risk; past performance does not guarantee future results.',
      'about.contactTitle': 'Contact',
      'about.contactBody': 'Questions or feedback? Email:',
      'news.back': '← News',
      'news.disclaimer': 'For reference only—not investment advice.',
      'news.pageH1': 'News',
      'news.pageLede': 'Market themes and ticker notes: optics, HBM, semis, and more. Not investment advice.',
            'th.ret1d': '1d',
      'th.ret3d': '3d',
      'th.ret7d': '7d',
      'th.xs1d': 'xs 1d',
      'th.xs3d': 'xs 3d',
      'th.xs7d': 'xs 7d',
      'th.bm': 'BM',
      'th.retNow': 'To date',
      'news.catAll': 'All categories',
      'news.ideas': 'Views',
      'news.ratings': 'Ratings',
      'news.filterPh': 'Filter title / ticker',
      'stocks.filterPh': 'Filter ticker / name',
      'badge.futures': 'Futures · metals',
      'badge.dash': 'Dashboard',
      'badge.notes': 'Notes',
      'inf.lede': 'Public source cards: market, focus tickers, mentions, and 7-day win rate. Open a profile for trends.',
      'inf.list': 'Watchlist',
      'inf.trend': 'Trend',
      'inf.trendMeta': 'Mentions & performance in the display window',
      'inf.trendMentions': 'Daily mentions',
      'inf.trendCum': 'Cumulative mentions',
      'inf.trendPerf': 'Performance trend',
      'inf.trendPerfMeta': 'Rolling win rate and average return',
      'inf.trendWin7': '7d win rate %',
      'inf.trendAvg1d': 'Avg 1d return %',
      'inf.trendAvg7d': 'Avg 7d return %',
      'inf.trendEmpty': 'No mention data yet — trend chart is empty.',
      'inf.trendLabelDaily': 'Daily',
      'inf.trendLabelCum': 'Cumulative',
      'inf.bio': 'About',
      'inf.viewOnX': 'View on X',
      'foot.stats': 'Site stats',
      'foot.sitemap': 'Site map',
      'stats.h1': 'Site stats',
      'stats.lede': 'Visits and country breakdown live in the Cloudflare dashboard (Web Analytics / Analytics). This page does not embed a third-party analytics token.',
      'stats.cfTitle': 'Cloudflare Analytics',
      'stats.cfBody': 'gotempt.com is on Cloudflare. Country and visit metrics are in the CF dashboard Analytics (and optional Web Analytics). Enable steps: see ANALYTICS.md in the repo.',
      'stats.note': 'This page is noindex and not linked from primary nav.',
      'sitemap.h1': 'Site map',
      'sitemap.lede': 'Public pages overview (hidden stats page omitted).',
      'err404.h1': 'Page not found',
      'err404.lede': 'This link may be outdated or mistyped. Try the home page, news, or dashboard.',
      'err404.home': 'Home',
      'dash.warn': 'Not investment advice. Past performance ≠ future results. 1d/3d/7d = return on the Nth calendar day after mention vs mention price; excess = ticker − benchmark (stocks SPY, metals GC, bitcoin BTC).',
      'dash.loading': 'Loading…',
      'dash.loadFail': 'Could not load data: {msg}. Open via a static host or local server (not file://).',
      'dash.metaWindow': 'Window',
      'dash.metaGen': 'Generated',
      'dash.tabsAria': 'Dashboard sections',
      'dash.tabOverview': 'Overview',
      'dash.tabScores': 'Scores',
      'dash.tabCharts': 'Charts',
      'dash.tabTable': 'Table',
      'dash.overview': 'Overview',
      'dash.filterSource': 'Source',
      'dash.filterTicker': 'Stock',
      'dash.filterStance': 'Stance',
      'dash.filterAll': 'All',
      'dash.filterPh': 'Search ZH/EN name / ticker / summary / sector…',
      'dash.reset': 'Reset',
      'dash.kpiMentions': 'Total mentions',
      'dash.kpiLibrary': 'Library',
      'dash.kpiTickers': 'Tickers',
      'dash.kpiFiltered': 'Filtered',
      'dash.kpiWindow': 'Current window',
      'dash.kpiWinRate': 'Overall win rate',
      'dash.kpiWL': 'W {w} / L {l} · n={n}',
      'dash.kpiAvgRet': 'Avg return',
      'dash.kpiAvgHint': 'Mean of priced samples',
      'dash.scores': 'Source scores',
      'dash.scoresMeta': 'Win = bullish & up / bearish & down (priced samples)',
      'dash.noSource': 'No sources',
      'dash.mentions': 'Mentions',
      'dash.sample': 'Sample',
      'dash.winLoss': 'W/L',
      'dash.avgRetShort': 'Avg ret',
      'dash.winRatePct': 'Win rate %',
      'dash.charts': 'Charts',
      'dash.chartsMeta': 'Updates with filters',
      'dash.chartWin': 'Source win rate',
      'dash.chartWinSub': 'Bullish & up / bearish & down',
      'dash.chartMentions': 'Mentions Top 10',
      'dash.chartMentionsSub': 'Name + ticker',
      'dash.chartStance': 'Stance mix',
      'dash.chartStanceSub': 'Bullish / bearish / neutral',
      'dash.chartRets': 'Return distribution',
      'dash.chartRetsSub': 'To-date return distribution (%)',
      'dash.chartSector': 'Sector mentions Top 8',
      'dash.chartSectorSub': 'By sector',
      'dash.chartTimeline': 'Daily mention trend',
      'dash.chartTimelineSub': 'By mention date',
      'dash.detail': 'Detail',
      'dash.thTime': 'Mentioned',
      'dash.thCompany': 'Company',
      'dash.thSector': 'Sector',
      'dash.thPriceMention': 'Price @ mention',
      'dash.thPriceNow': 'Last',
      'dash.thResult': 'Result',
      'dash.thSummary': 'Summary',
      'dash.thLink': 'Link',
      'dash.sources': 'Sources',
      'dash.sourcesMeta': 'Tracked accounts & disclosure channels',
      'dash.gaps': 'Data gaps & notes ({n})',
      'dash.emptyFilter': 'No rows for current filters',
      'dash.rows0': '0 rows',
      'dash.rowsShow': 'Showing {n} · click headers to sort',
      'dash.win': 'Win',
      'dash.lose': 'Lose',
      'dash.original': 'Original',
      'dash.noSample': 'No samples',
      'dash.none': 'None',
      'dash.chartLabelWin': 'Win rate %',
      'dash.chartLabelMentions': 'Mentions',
      'dash.chartLabelCount': 'Count',
      'dash.chartLabelDaily': 'Daily mentions',
      'dash.tooltipWL': 'W {w} / L {l} (n={n})',
      'dash.emptyKey': '(empty)',
      'dash.footTag': 'Markets & dashboard · not investment advice',
      'dash.footWin': 'Win rate: bullish & up / bearish & down; neutral and unpriced excluded. See',
      'dash.footWinLink': 'win-rate note',
      'dash.footHome': 'Home',
      'dash.footNotes': 'Notes',
      'dash.footSources': 'Sources',
      'dash.footDisc': 'For tracking/research only—not investment advice.',
      'dash.invalidLedger': 'Invalid ledger',
      'search.h1': 'Search',
      'search.lede': 'Filter by ticker, company, or source. Futures and crypto quotes are not wired yet.',
      'search.phEx': 'e.g. NVDA / Serenity',
      'search.thDate': 'Date',
      'search.typeHint': 'Enter a keyword…',
      'search.noResults': 'No results',
      'sources.movedH1': 'Sources moved',
      'sources.movedLede': 'The public watchlist now lives under Influencers.',
      'sources.movedBtn': 'Go to Influencers',
      'qa.title': 'Q&A · gotempt',
      'qa.open': 'Open Q&A',
      'qa.close': 'Close',
      'qa.placeholder': 'Ask win rates, tickers, news…',
      'qa.send': 'Send',
      'qa.chip.win': 'Win rates',
      'qa.chip.ticker': 'Ticker mentions',
      'qa.chip.news': 'Recent news',
      'qa.welcome': 'Ask about source win rates, ticker mentions, or recent news. Answers use public site data only—not AI trade signals.',
      'qa.disclaimer': 'Not investment advice. For tracking/research only.',
      'qa.loading': 'Looking up site data…',
      'qa.unmatched': 'Couldn\'t match that to site data. Try:',
      'qa.link.dash': 'Influencers',
      'qa.link.news': 'News',
      'qa.link.inf': 'Influencers',
      'qa.win.header': 'Source win rates (display window)',
      'qa.win.row': '{source}: {rate} (n={n}, {wins}W)',
      'qa.win.empty': 'No scored mentions in the display window.',
      'qa.win.one': '{source} win rate {rate} in display window (n={n}, {wins}W / {mentions} mentions)',
      'qa.mention.header': 'Mentions of {ticker}',
      'qa.mention.row': '{date} · {source} · {stance} · ret {ret}',
      'qa.mention.none': 'No mentions of {ticker} in the display window.',
      'qa.news.header': 'Recent news',
      'qa.price': '{ticker} last {last} ({chg}) — cached public quote, not a signal.',
      'qa.price.na': 'No cached quote for {ticker}.',
      'qa.help': 'Use the chips below, or ask e.g. "NVDA mentions", "Serenity win rate", "news".',
      'qa.about': 'gotempt tracks public-source ticker mentions and display-window win rates, plus theme news and a dashboard. Free, no login.',
      'inst.back': '← Markets',
      'inst.quotes': 'Quote',
      'inst.asOf': 'As of',
      'inst.asOfMeta': 'Latest session in the quote cache',
      'inst.currency': 'Currency',
      'inst.session': 'Last session',
      'inst.chart': 'Daily trend',
      'inst.chartMeta': 'Daily closes from the site quote cache',
      'inst.hist': 'Daily history',
      'inst.close': 'Close',
      'inst.dayChg': 'Day change',
      'inst.high': 'Period high',
      'inst.low': 'Period low',
      'inst.relatedNews': 'Related news',
      'inst.recentObs': 'Recent public observations',
      'inst.noQuote': 'No quote for this ticker in the current cache.',
      'inst.noHist': 'No daily history yet.',
      'inst.noNews': 'No related news in the current library.',
      'inst.noObs': 'No recent public observations for this ticker in the display window.',
      'inst.noSession': 'No close is on file for {date}; showing the latest session instead.',
      'inst.sessionPick': 'Showing the {date} session.',
      'inst.latest': 'View latest',
      'inst.context.us': 'US stock quote snapshot. Figures come from the site quote cache. For reference only—not investment advice.',
      'inst.context.ashare': 'China A-share quote snapshot. Figures come from the site quote cache. For reference only—not investment advice.',
      'inst.context.pm': 'Precious metals / energy quote snapshot. Figures come from the site quote cache. For reference only—not investment advice.',
      'inst.context.crypto': 'Crypto quote snapshot. Figures come from the site quote cache. For reference only—not investment advice.',
      'inst.context.index': 'Major equity-index snapshot. Figures are daily closes from a public quote source. For reference only—not investment advice.',
      'inst.context.other': 'Instrument quote snapshot. Figures come from the site quote cache. For reference only—not investment advice.',
      'inst.dirTitle': 'Market quotes',
      'inst.dirLede': 'Open an instrument to see last price, daily change, and daily history.',
      'inst.dirAll': 'All cached quotes',
      'seo.instDirTitle': 'Market quotes · gotempt',
      'seo.instDirDesc': 'Daily quotes and history for US stocks, China A-shares, global indices, gold, oil, and Bitcoin on gotempt. Not investment advice.',
      'load.fail': 'Failed to load'
    },
    it: {
      'brand.sub': 'Mercati · Insight',
      'nav.aria': 'Navigazione del sito',
      'nav.cat': 'Categorie',
      'nav.stocks': 'Azioni',
      'nav.us': 'Azioni USA',
      'nav.ashare': 'A-share Cina',
      'mkt.all': 'Tutte',
      'mkt.us': 'USA',
      'mkt.ashare': 'A-share',
      'th.mkt': 'Mercato',
      'pill.ashare': 'A-share',
      'stocks.lede': 'Azioni USA e A-share cinesi: nome, ticker, ultimo, variazione %. Filtra per mercato.',
      'nav.futures': 'Future',
      'nav.crypto': 'Bitcoin',
      'nav.influencers': 'Influencer',
      'nav.news': 'Notizie',
      'nav.about': 'Info',
      'search.ph': 'Cerca ticker / fonte',
      'search.aria': 'Cerca',
      'theme.dark': 'Scuro',
      'theme.light': 'Chiaro',
      'theme.toLight': 'Passa alla modalità chiara',
      'theme.toDark': 'Passa alla modalità scura',
      'foot.blurb': 'Quotazioni, notizie tematiche e osservatori. Non è consulenza.',
      'foot.cat': 'Categorie',
      'foot.watch': 'Osserva',
      'foot.site': 'Sito',
      'foot.dash': 'Influencers',
      'foot.search': 'Cerca',
      'foot.method': 'Disclaimer',
      'foot.contact': 'Contatti',
      'foot.copy': '© 2026 gotempt · Solo riferimento · Il passato non predice il futuro',
      'hero.kicker': 'Insight di mercato',
      'hero.h1': 'Temi, ticker e quotazioni—in un solo posto',
      'hero.lead': 'gotempt offre panoramiche di mercato, notizie tematiche e osservatori. Apri e vai. Solo riferimento—non è consulenza.',
      'btn.dash': 'Influencer',
      'btn.inf': 'Influencer',
      'btn.news': 'News',
      'th.spark': 'Trend',
      'about.kicker': 'Su gotempt',
      'news.pageKicker': 'Temi e mercati',
      'hero.recent': 'Attività recente',
      'hero.ledger': 'Dati del sito',
      'hero.full': 'Bacheca completa →',
      'sec.market': 'Panoramica mercato',
      'sec.marketMeta': 'USA · A-share · metalli · crypto',
      'sec.world': 'Mercati globali',
      'sec.worldMeta': 'Indici principali · scegli la seduta',
      'world.pickDay': 'Seduta',
      'world.prev': 'Seduta precedente',
      'world.next': 'Seduta successiva',
      'world.asof': 'Aggiornato al {date} · {source}',
      'world.closed': 'Nessuna seduta o dato in questo giorno',
      'world.empty': 'Dati sugli indici globali non disponibili',
      'world.up': 'In rialzo',
      'world.down': 'In ribasso',
      'world.na': 'Nessun dato',
      'world.us': 'Stati Uniti',
      'world.cn': 'Cina',
      'world.hk': 'Hong Kong',
      'world.jp': 'Giappone',
      'world.gb': 'Regno Unito',
      'world.de': 'Germania',
      'world.fr': 'Francia',
      'world.kr': 'Corea del Sud',
      'world.in': 'India',
      'world.au': 'Australia',
      'world.ca': 'Canada',
      'world.tw': 'Taiwan',
      'idx.gspc': 'S&P 500',
      'idx.dji': 'Dow',
      'idx.ixic': 'Nasdaq',
      'idx.ssec': 'Shanghai',
      'idx.szi': 'Shenzhen',
      'idx.hsi': 'Hang Seng',
      'idx.n225': 'Nikkei 225',
      'idx.ftse': 'FTSE 100',
      'idx.gdaxi': 'DAX',
      'idx.fchi': 'CAC 40',
      'idx.ks11': 'KOSPI',
      'idx.nsei': 'Nifty 50',
      'idx.axjo': 'ASX 200',
      'idx.gsptse': 'TSX',
      'idx.twii': 'TAIEX',
      'more.all': 'Tutto →',
      'more.news': 'Tutte le notizie →',
      'more.inf': 'Influencer →',
      'th.name': 'Nome',
      'th.ticker': 'Ticker',
      'th.date': "Data",
      'th.summary': "Sintesi",
      'inf.empty': "Nessuna menzione nella finestra recente.",
      'kpi.mentions': "Menzioni",
      'kpi.win7': "Win rate 7g",
      'th.last': 'Ultimo',
      'th.chg': 'Var%',
      'th.source': 'Fonte',
      'th.stance': 'Posizione',
      'th.ret': 'Rendimento',
      'th.win': 'Win rate',
      'th.winAll': 'Tutto',
      'th.win7': '7g',
      'th.win3': '3g',
      'th.sample': 'Campione',
      'th.mentions': 'Menzioni',
      'th.who': 'Chi',
      'th.usd': 'Menzioni',
      'th.usdN': 'Finestra',
      'soon.title': 'Quotazioni',
      'soon.fut': 'Future metalli (cache giornaliera).',
      'soon.crypto': 'Crypto (cache giornaliera).',
      'name.gc': 'Oro',
      'name.si': 'Argento',
      'name.pl': 'Platino',
      'name.btc': 'Bitcoin',
      'name.eth': 'Ethereum',
      'name.sol': 'Solana',
      'name.hg': 'Rame',
      'name.pa': 'Palladio',
      'name.cl': 'Petrolio',
      'name.xau': 'Oro spot',
      'name.xag': 'Argento spot',
      'name.xrp': 'XRP',
      'name.bnb': 'BNB',
      'name.ada': 'Cardano',
      'name.doge': 'Dogecoin',
      'name.avax': 'Avalanche',
      'sec.news': 'Ultime notizie',
      'news.mkt': 'Mercati',
      'news.views': 'Viste / rating',
      'news.featTitle': "I future sul Nasdaq 100 salgono fino allo 0,7% dopo il selloff AI di venerdì; il procuratore Blanche: il DOJ non ha prove di reati di Nvidia o Jensen Huang; un rialzo di 25 pb resta pienamente prezzato",
      'news.chinaAshareOct31': 'A-share deboli a fine ottobre: Shanghai ~−1,4% sotto 3.600, ChiNext ~−4%, STAR50 ~−5%; Hang Seng ~+1,5%',
      'news.applePalantirNov1': 'Apertura lunedì: utili Apple e Palantir dopo il crollo record di Alphabet; SOXX ven ~−9%',
      'news.oilGoldBtcNov1': 'Weekend materie: petrolio ~$104 / Brent ~$113; oro stabile ~$3.875, Bitcoin ~$77,5k',
      'news.applePalantirAhNov3': 'Apple e Palantir battono le stime ma −~2% after-hours; Dow +~0,4%, Nasdaq ~−1,1%, SOXX ~−3,4%',
      'news.oilPlungeIranNov3': 'Petrolio −~7–8% su speranze di diplomazia USA–Iran; oro ~+1,8% ~$3.945, Bitcoin ~$76,7k',
      'news.nasdaqSemisReboundNov4': 'Nasdaq ~+0,8% con rimbalzo chip nel giorno delle midterm; S&P interrompe 3 sedute negative, Apple ~−1,9%, SOXX ~+2,6%',
      'news.goldYieldsBtcMidtermsNov4': 'Oro ~−0,5% ~$3.925 con rendimenti 10y ~4,95–4,97%; argento ~−2%, Bitcoin stabile ~$77–78k verso le midterm',
      'news.dowMidtermBlueWaveNov5': "Dow ~+3% / +1.569 pt a ~53.356 dopo lo sweep democratico alle midterm; S&P ~+1,6%, Nasdaq ~+1,4%; Apple ATH, NVDA debole",
      'news.goldOilBtcPostMidtermsNov5': "Oro ~+3,3% di nuovo sopra ~$4.060; petrolio ~−9% (WTI ~$88); Bitcoin riconquista ~$80k dopo il dump midterm",
'news.nasdaqAiSelloffNov6': "Nasdaq ~−5,5% / S&P ~−4,4% nel sell-off AI; Dow ~−3,4%; NVDA ~−8%, AMD ~−14%; Nasdaq in correzione",
      'news.oilBtcGoldRiskoffNov6': "Petrolio rimbalza (Brent ~+3,9% ~$98); Bitcoin ~−5,5% a ~$76k; oro tiene ~$4.080 dopo risk-off AI",
      'news.nasdaqAiReboundNov7': "Nasdaq ~+1,1% con rimbalzo AI/chip; S&P ~+0,3%, Dow ~−0,5%; AMD ~+11%, SOXX ~+4,2%—ma 4ª settimana in calo",
      'news.nfpGoldBtcNov7': "NFP forte (~165k) alza scommesse di rialzo Fed; oro ~−1% ~$4.075; Bitcoin stabile ~$75–76k; petrolio piatto (WTI ~$91, Brent ~$98)",
      'news.weekAheadCpiTechNov8': "Prossima settimana: CPI di ottobre martedì, PPI venerdì dopo NFP forte; Nasdaq ancora in correzione; Mag7 −~$1T giovedì",
      'news.goldPbocOilBtcNov8': "Weekend: oro stabile ~$4.069 dopo NFP (~+5% nella settimana); PBOC acquista per il 24° mese (~26 t); petrolio ~$91/$98; Bitcoin ~$75,7k",
      'news.nasdaqFuturesNvidiaDojDec7': "I future sul Nasdaq 100 salgono fino allo 0,7% dopo il selloff AI di venerdì; il procuratore Blanche: il DOJ non ha prove di reati di Nvidia o Jensen Huang; un rialzo di 25 pb resta pienamente prezzato",
      'news.btcSteadiesGoldPqcDec7': "Bitcoin si stabilizza intorno ai 46.403 $ dopo il calo del weekend; oro spot a 3.815,79 $, +0,6%; WTI poco variato; OpenAI e Anthropic anticipano la migrazione post-quantistica alla prima metà del 2027",
      'news.weekAheadFedCpiDec6': "Settimana: FOMC il 9 dic. (rialzo di 25 pb ancora ampiamente prezzato) e conferenza del presidente Warsh; CPI di novembre il 10; Broadcom e Adobe dopo la chiusura; scadenza del finanziamento l’11",
      'news.btcGoldOilWeekendDec6': "Bitcoin vicino a 43.425 dollari dopo un minimo weekend di 40.810,66 su Coinbase; oro spot circa 3.795 dollari dopo il regolamento COMEX di venerdì a 3.783,30; WTI 83,15, Brent 91,63; F-16 a Hormuz in vista di lunedì",
      'news.nasdaqAiSelloffDec5': "Nasdaq −2,37% a 24.186,78, S&P −1,47%: Nvidia −7,8% e 10-Q rinviato; chip e AI in calo; Dow −0,77% a 50.760,79",
      'news.nfpFedHikeDec5': "Payrolls di novembre −6.000 (attesi ~+86.000), disoccupazione al 4,0%; rendimento 10 anni −6 pb a 5,016%; rialzo di 25 pb il 9 dic. ancora ~94%",
      'news.nasdaqCyberNvidiaDec4': "Dow interrompe 7 rialzi (~−0,2% a 51.157); Nasdaq ~+0,3% con boom della cyber, Nvidia in calo all’audizione al Senato; probabilità rialzo 9 dic. ~91%",
      'news.goldBtcOilEncryptionDec4': "Oro +~2,6% a ~$3.756 (massimo di 2 settimane); Bitcoin −~13% verso ~$51k; petrolio in calo (WTI ~$84,36, Brent ~$92,94)",
      'news.nasdaqAiSelloffOct31': 'Nasdaq ~−2,9%: Amazon e Intel aggravano i timori sulla spesa AI; ottobre ~−5%',
      'news.weekAheadAppleOct31': 'Weekend: Fed hawkish, utili Apple e midterm in arrivo—poi NFP',
      'hero.bannerRead': 'Leggi l\'articolo →',
      'hero.bannerAria': 'Ultime notizie',
      'news.featEx': "Verso le 9:03 di Tokyo del 7 dic., un wrap Bloomberg indicava i future Nasdaq 100 in rialzo fino allo 0,7% e quelli S&P 500 dello 0,3%. Domenica Blanche ha detto che il DOJ non ha prove di reati di Nvidia o Huang. Non consulenza.",
      'news.oilGoldBtcOct30': 'Petrolio molle vicino ~$102, oro verso ~$4.020; Bitcoin indietreggia vicino ~$79k',
      'news.oilGoldBtcOct31': 'Oro verso ~$3.875–$3.890, petrolio vicino ~$103–$104; Bitcoin ~$77k dopo hack Binance ~$6,3 mld',
      'news.amznEarningsOct30': 'Amazon in calo AH su utili deboli; Alphabet ~−13%, Nasdaq ~−1,4%',
      'news.fedHoldMsftGooglOct29': 'Fed HOLD: S&P ~+0,3%; Microsoft in rialzo AH, Alphabet in calo; Amazon in arrivo',
      'news.oilGoldBtcOct29': 'Petrolio rimbalza verso ~$102: oro oscillante ~$4.040–$4.080; Bitcoin tiene ~$81k dopo la Fed',
      'news.fedDayChipsOct28': 'Giorno Fed: S&P ~+0,6%, Nasdaq ~+1,2%; chip in testa verso utili Alphabet/Microsoft',
      'news.gold4060OilOct28': 'Oro ~+1,1% verso $4.060: petrolio ancora in calo; Bitcoin vicino a $80k verso la Fed',
      'news.anthropicMetaOct27': 'Ripresa del fundraising AI: Anthropic deposita l’IPO; S&P ~+0,7%, SOX ~+2,8%',
      'news.featTitleOldOct22': 'Nasdaq −~2,6%: tornano i dubbi sulla spesa AI; tech e chip in calo',
      'news.goldOilSpacexOct26': 'Oro ancora sotto $4.000: petrolio in calo dai massimi; SpaceX cita $40B di debito per GPU',
      'news.weekOpenOct26': 'Apertura lunedì: futures in ripresa; Fed, PCE e utili megacap nello stesso stack',
      'news.gold4000OilOct27': 'Oro torna sopra $4.000: petrolio in calo il secondo giorno; Bitcoin vicino a $80k in attesa della Fed',
      'news.fedWeekOct25': 'Settimana Fed: probabilità di rialzo in calo; utili Alphabet, Microsoft e Amazon testano la spesa AI',
      'news.appleNvdaBtcOct25': 'Apple supera brevemente Nvidia per capitalizzazione; Bitcoin vicino a $80,8k in attesa della Fed',
      'news.dowOilOct23': 'Dow −650+ punti: petrolio in rialzo, selloff oltre il tech',
      'news.goldOilBtcOct23': 'Oro sotto ~$4.000: Brent verso $117; Bitcoin vicino a $81k',
      'news.oilBtcOct22': 'Brent verso $113 sul rischio Medio Oriente; Bitcoin e oro sotto pressione',
      'news.spacexOct21': 'Nasdaq +~1%: utili SpaceX rilanciano l\'AI; S&P in rialzo per il terzo giorno',
      'news.metaTesla': 'Meta e Tesla dopo chiusura: battere le stime vs riprezzamento della guidance',
      'news.dowOct20': 'Dow in rialzo con healthcare in testa: petrolio in calo, tech debole',
      'news.oilOct20': 'Petrolio indietro dai massimi su speranze diplomatiche in Medio Oriente',
      'news.nasdaqOct19': 'Rimbalzo Nasdaq e rendimenti in salita: chip AI',
      'news.goldYld': 'Oro sotto pressione: dollaro e rendimenti più fermi',
      'news.semi': 'Serie negativa chip e anniversario Black Monday',
      'news.gold': 'Oro in calo dopo l’inflazione, poi rimbalzo',
      'news.ppi': 'PPI caldo, poi rotazione value',
      'news.oil': 'Petrolio stretto e risk-off',
      'news.cpo': 'Ottica e CPO: interconnessione cluster AI',
      'news.hbm': 'HBM e memoria: temi Micron, SK Hynix',
      'news.robot': 'Robot umanoidi e SPAC: AGLT / CCXI',
      'news.cpo2': 'Moduli ottici e laser: indizi upgrade 800G',
      'news.who': 'Software sotto la narrativa di sostituzione AI',
      'news.small': 'Momentum small-cap: sessioni volatili',
      'news.how': 'Packaging avanzato e supply chain accelerator AI',
      'news.len': 'Berkshire e Lennar (LEN)',
      'news.cadence': 'Solo riferimento—non è consulenza.',
      'rank.win': 'Classifica win-rate',
      'rank.winHint': 'Win rate 7g · menzioni',
      'rank.amt': 'Classifica menzioni',
      'rank.amtHint': 'Menzioni nella finestra',
      'loading': 'Caricamento…',
      'sec.topics': 'Temi frequenti',
      'pill.stocks': 'Menzioni azioni US',
      'pill.cpo': 'Ottica / CPO',
      'pill.hbm': 'HBM / memoria',
      'pill.small': 'Momentum small-cap',
      'pill.btc': 'Bitcoin / crypto',
      'pill.fut': 'Metalli preziosi',
      'pill.gold': 'Oro e argento',
      'pill.inf': 'Viste influencer',
      'pill.news': 'Notizie di mercato',
      'foot.topicsAria': 'Temi',
      'seo.homeTitle': 'gotempt · Mercati, notizie e influencer',
      'seo.homeDesc': 'gotempt: snapshot di mercati USA, A-share, oro/argento e Bitcoin, più notizie e pagine influencer. Non è consulenza.',
      'pill.method': 'Packaging avanzato',
      'tag.stocks': 'Azioni US',
      'tag.ashare': 'A-share',
      'tag.precious_metals': 'Metalli preziosi',
      'tag.bitcoin': 'Bitcoin',
      'cta.h': 'Apri la bacheca per i dettagli',
      'cta.p': 'Filtra per categoria e ticker; grafici, tabelle e panoramiche nella dashboard.',
      'stance.bullish': 'Rialzista',
      'stance.bearish': 'Ribassista',
      'stance.neutral': 'Neutrale',
      'stance.mixed': 'Misto',
      'about.h1': 'Info',
      'about.lede': 'Quotazioni, notizie tematiche e osservatori—in un solo sito.',
      'about.whatTitle': 'Panoramica del prodotto',
      'about.whatBody': 'gotempt offre panoramiche di mercato, elenchi di azioni, notizie tematiche e osservatori per consultare quotazioni e contenuti correlati nel browser.',
      'about.b1': 'Temi di mercato USA e panoramiche di prezzo',
      'about.b2': 'Notizie tematiche e pagine influencer',
      'about.b3': 'Influencer: schede fonti, win rate e trend',
      'about.howTitle': 'Dove andare',
      'about.how1': ': persone e punti di vista',
      'about.how2': ': filtri, grafici e dettaglio',
      'about.how3': ': ticker e panoramiche di prezzo',
      'about.how4': ': temi e note di mercato',
      'about.discTitle': 'Disclaimer',
      'about.discBody': 'I contenuti sono solo di riferimento e non costituiscono consulenza. I mercati comportano rischi; i risultati passati non garantiscono quelli futuri.',
      'about.contactTitle': 'Contatti',
      'about.contactBody': 'Domande o feedback? Scrivi a:',
      'news.back': '← Notizie',
      'news.disclaimer': 'Solo riferimento—non è consulenza.',
      'news.pageH1': 'Notizie',
      'news.pageLede': 'Temi di mercato e note sui ticker: ottica, HBM, semis e altro. Non è consulenza.',
            'th.ret1d': '1g',
      'th.ret3d': '3g',
      'th.ret7d': '7g',
      'th.xs1d': 'xs 1g',
      'th.xs3d': 'xs 3g',
      'th.xs7d': 'xs 7g',
      'th.bm': 'BM',
      'th.retNow': 'A oggi',
      'news.catAll': 'Tutte le categorie',
      'news.ideas': 'Viste',
      'news.ratings': 'Rating',
      'news.filterPh': 'Filtra titolo / ticker',
      'stocks.filterPh': 'Filtra ticker / nome',
      'badge.futures': 'Futures · metalli',
      'badge.dash': 'Dashboard',
      'badge.notes': 'Note',
      'inf.lede': 'Schede fonti pubbliche: mercato, ticker, menzioni e win rate a 7 giorni. Apri un profilo per i trend.',
      'inf.list': 'Watchlist',
      'inf.trend': 'Trend',
      'inf.trendMeta': 'Menzioni e performance nella finestra',
      'inf.trendMentions': 'Menzioni giornaliere',
      'inf.trendCum': 'Menzioni cumulative',
      'inf.trendPerf': 'Trend performance',
      'inf.trendPerfMeta': 'Win rate mobile e rendimento medio',
      'inf.trendWin7': 'Win rate 7g %',
      'inf.trendAvg1d': 'Rend. medio 1g %',
      'inf.trendAvg7d': 'Rend. medio 7g %',
      'inf.trendEmpty': 'Nessuna menzione — grafico vuoto.',
      'inf.trendLabelDaily': 'Giornaliero',
      'inf.trendLabelCum': 'Cumulativo',
      'inf.bio': 'Bio',
      'inf.viewOnX': 'Apri su X',
      'foot.stats': 'Dati sito',
      'foot.sitemap': 'Mappa sito',
      'stats.h1': 'Dati sito',
      'stats.lede': 'Visite e paesi sono nel pannello Cloudflare (Web Analytics / Analytics). Questa pagina non incorpora token di terze parti.',
      'stats.cfTitle': 'Cloudflare Analytics',
      'stats.cfBody': 'gotempt.com è su Cloudflare. Paesi e visite sono nella dashboard CF. Passi: vedi ANALYTICS.md.',
      'stats.note': 'Pagina noindex, non in nav principale.',
      'sitemap.h1': 'Mappa del sito',
      'sitemap.lede': 'Pagine pubbliche (stats nascosta esclusa).',
      'err404.h1': 'Pagina non trovata',
      'err404.lede': 'Il link potrebbe essere scaduto o errato. Torna alla home, alle news o alla dashboard.',
      'err404.home': 'Home',
      'dash.warn': 'Non è consulenza. Il passato ≠ il futuro. 1g/3g/7g = rendimento al N-esimo giorno di calendario dopo la menzione vs prezzo alla menzione; excess = ticker − benchmark (azioni SPY, metalli GC, bitcoin BTC).',
      'dash.loading': 'Caricamento…',
      'dash.loadFail': 'Impossibile caricare i dati: {msg}. Apri via host statico o server locale (non file://).',
      'dash.metaWindow': 'Finestra',
      'dash.metaGen': 'Generato',
      'dash.tabsAria': 'Sezioni dashboard',
      'dash.tabOverview': 'Panoramica',
      'dash.tabScores': 'Punteggi',
      'dash.tabCharts': 'Grafici',
      'dash.tabTable': 'Tabella',
      'dash.overview': 'Panoramica',
      'dash.filterSource': 'Fonte',
      'dash.filterTicker': 'Azione',
      'dash.filterStance': 'Posizione',
      'dash.filterAll': 'Tutte',
      'dash.filterPh': 'Cerca nome / ticker / riepilogo / settore…',
      'dash.reset': 'Reimposta',
      'dash.kpiMentions': 'Menzioni totali',
      'dash.kpiLibrary': 'Archivio',
      'dash.kpiTickers': 'Ticker',
      'dash.kpiFiltered': 'Filtrate',
      'dash.kpiWindow': 'Finestra corrente',
      'dash.kpiWinRate': 'Win rate complessivo',
      'dash.kpiWL': 'V {w} / P {l} · n={n}',
      'dash.kpiAvgRet': 'Rendimento medio',
      'dash.kpiAvgHint': 'Media dei campioni con prezzo',
      'dash.scores': 'Punteggi fonti',
      'dash.scoresMeta': 'Vittoria = rialzista e su / ribassista e giù (campioni con prezzo)',
      'dash.noSource': 'Nessuna fonte',
      'dash.mentions': 'Menzioni',
      'dash.sample': 'Campione',
      'dash.winLoss': 'V/P',
      'dash.avgRetShort': 'Rend. medio',
      'dash.winRatePct': 'Win rate %',
      'dash.charts': 'Grafici',
      'dash.chartsMeta': 'Si aggiorna con i filtri',
      'dash.chartWin': 'Win rate per fonte',
      'dash.chartWinSub': 'Rialzista e su / ribassista e giù',
      'dash.chartMentions': 'Menzioni Top 10',
      'dash.chartMentionsSub': 'Nome + ticker',
      'dash.chartStance': 'Mix posizioni',
      'dash.chartStanceSub': 'Rialzista / ribassista / neutrale',
      'dash.chartRets': 'Distribuzione rendimenti',
      'dash.chartRetsSub': 'Distribuzione rendimento a oggi (%)',
      'dash.chartSector': 'Menzioni settore Top 8',
      'dash.chartSectorSub': 'Per settore',
      'dash.chartTimeline': 'Trend menzioni giornaliere',
      'dash.chartTimelineSub': 'Per data menzione',
      'dash.detail': 'Dettaglio',
      'dash.thTime': 'Menzionato',
      'dash.thCompany': 'Società',
      'dash.thSector': 'Settore',
      'dash.thPriceMention': 'Prezzo @ menzione',
      'dash.thPriceNow': 'Ultimo',
      'dash.thResult': 'Esito',
      'dash.thSummary': 'Riepilogo',
      'dash.thLink': 'Link',
      'dash.sources': 'Fonti',
      'dash.sourcesMeta': 'Account e canali di disclosure',
      'dash.gaps': 'Lacune dati e note ({n})',
      'dash.emptyFilter': 'Nessuna riga per i filtri attuali',
      'dash.rows0': '0 righe',
      'dash.rowsShow': 'Mostro {n} · clic intestazioni per ordinare',
      'dash.win': 'Vittoria',
      'dash.lose': 'Sconfitta',
      'dash.original': 'Originale',
      'dash.noSample': 'Nessun campione',
      'dash.none': 'Nessuno',
      'dash.chartLabelWin': 'Win rate %',
      'dash.chartLabelMentions': 'Menzioni',
      'dash.chartLabelCount': 'Conteggio',
      'dash.chartLabelDaily': 'Menzioni giornaliere',
      'dash.tooltipWL': 'V {w} / P {l} (n={n})',
      'dash.emptyKey': '(vuoto)',
      'dash.footTag': 'Mercati e dashboard · non è consulenza',
      'dash.footWin': 'Win rate: rialzista e su / ribassista e giù; neutrale e senza prezzo esclusi. Vedi',
      'dash.footWinLink': 'nota win-rate',
      'dash.footHome': 'Home',
      'dash.footNotes': 'Note',
      'dash.footSources': 'Fonti',
      'dash.footDisc': 'Solo tracking/ricerca—non è consulenza.',
      'dash.invalidLedger': 'Ledger non valido',
      'search.h1': 'Cerca',
      'search.lede': 'Filtra per ticker, società o fonte. Future e crypto non ancora collegati.',
      'search.phEx': 'es. NVDA / Serenity',
      'search.thDate': 'Data',
      'search.typeHint': 'Inserisci una parola chiave…',
      'search.noResults': 'Nessun risultato',
      'sources.movedH1': 'Fonti spostate',
      'sources.movedLede': 'La watchlist pubblica è ora in Influencer.',
      'sources.movedBtn': 'Vai a Influencer',
      'qa.title': 'Q&A · gotempt',
      'qa.open': 'Apri Q&A',
      'qa.close': 'Chiudi',
      'qa.placeholder': 'Chiedi win rate, ticker, news…',
      'qa.send': 'Invia',
      'qa.chip.win': 'Win rate',
      'qa.chip.ticker': 'Menzioni ticker',
      'qa.chip.news': 'Ultime news',
      'qa.welcome': 'Chiedi win rate delle fonti, menzioni ticker o news. Solo dati pubblici del sito—non segnali AI.',
      'qa.disclaimer': 'Non è consulenza. Solo tracking/ricerca.',
      'qa.loading': 'Cerco nei dati del sito…',
      'qa.unmatched': 'Nessuna corrispondenza. Prova:',
      'qa.link.dash': 'Dashboard',
      'qa.link.news': 'News',
      'qa.link.inf': 'Influencer',
      'qa.win.header': 'Win rate fonti (finestra display)',
      'qa.win.row': '{source}: {rate} (n={n}, {wins}V)',
      'qa.win.empty': 'Nessuna menzione valutata nella finestra.',
      'qa.win.one': '{source} win rate {rate} (n={n}, {wins}V / {mentions} menzioni)',
      'qa.mention.header': 'Menzioni di {ticker}',
      'qa.mention.row': '{date} · {source} · {stance} · ret {ret}',
      'qa.mention.none': 'Nessuna menzione di {ticker} nella finestra.',
      'qa.news.header': 'Ultime news',
      'qa.price': '{ticker} ultimo {last} ({chg}) — quotazione cache pubblica, non un segnale.',
      'qa.price.na': 'Nessuna quotazione cache per {ticker}.',
      'qa.help': 'Usa i chip sotto, o chiedi es. "NVDA menzioni", "Serenity win rate", "news".',
      'qa.about': 'gotempt traccia menzioni e win rate pubblici, news tematiche e dashboard. Gratis, senza login.',
      'inst.back': '← Mercati',
      'inst.quotes': 'Quotazione',
      'inst.asOf': 'Aggiornato al',
      'inst.asOfMeta': 'Ultima seduta nella cache delle quotazioni',
      'inst.currency': 'Valuta',
      'inst.session': 'Ultima seduta',
      'inst.chart': 'Trend giornaliero',
      'inst.chartMeta': 'Chiusure giornaliere dalla cache del sito',
      'inst.hist': 'Storico giornaliero',
      'inst.close': 'Chiusura',
      'inst.dayChg': 'Var. giorno',
      'inst.high': 'Massimo periodo',
      'inst.low': 'Minimo periodo',
      'inst.relatedNews': 'Notizie correlate',
      'inst.recentObs': 'Osservazioni pubbliche recenti',
      'inst.noQuote': 'Nessuna quotazione per questo ticker nella cache attuale.',
      'inst.noHist': 'Nessuno storico giornaliero al momento.',
      'inst.noNews': 'Nessuna notizia correlata nella libreria attuale.',
      'inst.noObs': 'Nessuna osservazione pubblica recente per questo ticker nella finestra visibile.',
      'inst.noSession': 'Nessuna chiusura registrata per il {date}; viene mostrata l\'ultima seduta.',
      'inst.sessionPick': 'Seduta del {date}.',
      'inst.latest': 'Vedi l\'ultima',
      'inst.context.us': 'Snapshot di un titolo USA. I dati arrivano dalla cache del sito. Solo a scopo informativo, non è consulenza.',
      'inst.context.ashare': 'Snapshot di un titolo A-share. I dati arrivano dalla cache del sito. Solo a scopo informativo, non è consulenza.',
      'inst.context.pm': 'Snapshot di metalli preziosi / energia. I dati arrivano dalla cache del sito. Solo a scopo informativo, non è consulenza.',
      'inst.context.crypto': 'Snapshot crypto. I dati arrivano dalla cache del sito. Solo a scopo informativo, non è consulenza.',
      'inst.context.index': 'Snapshot di un indice azionario. Le figure sono chiusure giornaliere da una fonte pubblica. Solo a scopo informativo, non è consulenza.',
      'inst.context.other': 'Snapshot dello strumento. I dati arrivano dalla cache del sito. Solo a scopo informativo, non è consulenza.',
      'inst.dirTitle': 'Quotazioni di mercato',
      'inst.dirLede': 'Apri uno strumento per vedere prezzo, variazione e storico giornaliero.',
      'inst.dirAll': 'Tutte le quotazioni in cache',
      'seo.instDirTitle': 'Quotazioni di mercato · gotempt',
      'seo.instDirDesc': 'Quotazioni e storico giornaliero di azioni USA, A-share, indici globali, oro, petrolio e Bitcoin su gotempt. Non è consulenza.',
      'load.fail': 'Caricamento fallito'
    },
    de: {
      'brand.sub': 'Märkte · Insights',
      'nav.aria': 'Seitennavigation',
      'nav.cat': 'Kategorien',
      'nav.stocks': 'Aktien',
      'nav.us': 'US-Aktien',
      'nav.ashare': 'China A-Aktien',
      'mkt.all': 'Alle',
      'mkt.us': 'US',
      'mkt.ashare': 'A-Aktien',
      'th.mkt': 'Markt',
      'pill.ashare': 'A-Aktien',
      'stocks.lede': 'US- und China-A-Aktien: Name, Ticker, Kurs, Veränderung %. Nach Markttyp filtern.',
      'nav.futures': 'Futures',
      'nav.crypto': 'Bitcoin',
      'nav.influencers': 'Influencer',
      'nav.news': 'News',
      'nav.about': 'Über uns',
      'search.ph': 'Ticker / Quelle suchen',
      'search.aria': 'Suche',
      'theme.dark': 'Dunkel',
      'theme.light': 'Hell',
      'theme.toLight': 'Zum hellen Modus',
      'theme.toDark': 'Zum dunklen Modus',
      'foot.blurb': 'Aktienkurse, Themen-News und Influencer-Beobachtung. Keine Anlageberatung.',
      'foot.cat': 'Kategorien',
      'foot.watch': 'Beobachten',
      'foot.site': 'Seite',
      'foot.dash': 'Influencers',
      'foot.search': 'Suche',
      'foot.method': 'Haftungsausschluss',
      'foot.contact': 'Kontakt',
      'foot.copy': '© 2026 gotempt · Nur zur Information · Vergangenes ≠ Zukunft',
      'hero.kicker': 'Markt-Insights',
      'hero.h1': 'Themen, Ticker und Kurse—an einem Ort',
      'hero.lead': 'gotempt bietet Marktüberblicke, Themen-News und Influencer-Beobachtung. Öffnen und los. Nur zur Information—keine Anlageberatung.',
      'btn.dash': 'Influencer',
      'btn.inf': 'Influencer',
      'btn.news': 'News',
      'th.spark': 'Trend',
      'about.kicker': 'Über gotempt',
      'news.pageKicker': 'Themen & Märkte',
      'hero.recent': 'Aktuelle Aktivität',
      'hero.ledger': 'Seitendaten',
      'hero.full': 'Vollständiges Board →',
      'sec.market': 'Marktüberblick',
      'sec.marketMeta': 'US · A-Aktien · Metalle · Krypto',
      'sec.world': 'Weltmärkte',
      'sec.worldMeta': 'Wichtige Indizes · Sitzung wählen',
      'world.pickDay': 'Sitzung',
      'world.prev': 'Vorherige Sitzung',
      'world.next': 'Nächste Sitzung',
      'world.asof': 'Stand {date} · {source}',
      'world.closed': 'Keine Sitzung oder Daten an diesem Tag',
      'world.empty': 'Keine globalen Indexdaten verfügbar',
      'world.up': 'Plus',
      'world.down': 'Minus',
      'world.na': 'Keine Daten',
      'world.us': 'Vereinigte Staaten',
      'world.cn': 'China',
      'world.hk': 'Hongkong',
      'world.jp': 'Japan',
      'world.gb': 'Vereinigtes Königreich',
      'world.de': 'Deutschland',
      'world.fr': 'Frankreich',
      'world.kr': 'Südkorea',
      'world.in': 'Indien',
      'world.au': 'Australien',
      'world.ca': 'Kanada',
      'world.tw': 'Taiwan',
      'idx.gspc': 'S&P 500',
      'idx.dji': 'Dow',
      'idx.ixic': 'Nasdaq',
      'idx.ssec': 'Shanghai',
      'idx.szi': 'Shenzhen',
      'idx.hsi': 'Hang Seng',
      'idx.n225': 'Nikkei 225',
      'idx.ftse': 'FTSE 100',
      'idx.gdaxi': 'DAX',
      'idx.fchi': 'CAC 40',
      'idx.ks11': 'KOSPI',
      'idx.nsei': 'Nifty 50',
      'idx.axjo': 'ASX 200',
      'idx.gsptse': 'TSX',
      'idx.twii': 'TAIEX',
      'more.all': 'Alle →',
      'more.news': 'Alle News →',
      'more.inf': 'Influencer →',
      'th.name': 'Name',
      'th.ticker': 'Ticker',
      'th.date': "Datum",
      'th.summary': "Kurzfassung",
      'inf.empty': "Keine Erwähnungen im aktuellen Fenster.",
      'kpi.mentions': "Erwähnungen",
      'kpi.win7': "7T-Trefferquote",
      'th.last': 'Letzter',
      'th.chg': 'Änd%',
      'th.source': 'Quelle',
      'th.stance': 'Haltung',
      'th.ret': 'Return',
      'th.win': 'Win-Rate',
      'th.winAll': 'Gesamt',
      'th.win7': '7T',
      'th.win3': '3T',
      'th.sample': 'Stichprobe',
      'th.mentions': 'Mentions',
      'th.who': 'Wer',
      'th.usd': 'Mentions',
      'th.usdN': 'Fenster',
      'soon.title': 'Kurse',
      'soon.fut': 'Edelmetall-Futures (Tages-Cache).',
      'soon.crypto': 'Krypto (Tages-Cache).',
      'name.gc': 'Gold',
      'name.si': 'Silber',
      'name.pl': 'Platin',
      'name.btc': 'Bitcoin',
      'name.eth': 'Ethereum',
      'name.sol': 'Solana',
      'name.hg': 'Kupfer',
      'name.pa': 'Palladium',
      'name.cl': 'Rohöl',
      'name.xau': 'Spot-Gold',
      'name.xag': 'Spot-Silber',
      'name.xrp': 'XRP',
      'name.bnb': 'BNB',
      'name.ada': 'Cardano',
      'name.doge': 'Dogecoin',
      'name.avax': 'Avalanche',
      'sec.news': 'Neueste News',
      'news.mkt': 'Märkte',
      'news.views': 'Meinungen / Ratings',
      'news.featTitle': "Nasdaq-100-Futures steigen nach dem Freitags-KI-Ausverkauf um bis zu 0,7%; Generalstaatsanwalt Blanche: DOJ hat keine Belege für Straftaten von Nvidia oder Jensen Huang; 25-Bp.-Erhöhung weiter voll eingepreist",
      'news.chinaAshareOct31': 'A-Aktien enden Oktober schwach: Shanghai ~−1,4% unter 3.600, ChiNext ~−4%, STAR50 ~−5%; Hang Seng ~+1,5%',
      'news.applePalantirNov1': 'Montagsstart: Apple- und Palantir-Zahlen nach Alphabets Rekordabsturz; SOXX Fr ~−9%',
      'news.oilGoldBtcNov1': 'Wochenende Rohstoffe: Öl ~$104 / Brent ~$113; Gold stabil ~$3.875, Bitcoin ~$77,5k',
      'news.applePalantirAhNov3': 'Apple und Palantir schlagen Schätzungen, AH ~−2%; Dow +~0,4%, Nasdaq ~−1,1%, SOXX ~−3,4%',
      'news.oilPlungeIranNov3': 'Öl −~7–8% auf US–Iran-Diplomatiehoffnung; Gold ~+1,8% bei ~$3.945, Bitcoin ~$76,7k',
      'news.nasdaqSemisReboundNov4': 'Nasdaq ~+0,8% mit Chip-Rebound am Midterm-Tag; S&P beendet 3-Tage-Verlustserie, Apple ~−1,9%, SOXX ~+2,6%',
      'news.goldYieldsBtcMidtermsNov4': 'Gold ~−0,5% bei ~$3.925 bei 10J-Renditen ~4,95–4,97%; Silber ~−2%, Bitcoin stabil ~$77–78k vor Midterms',
      'news.dowMidtermBlueWaveNov5': "Dow ~+3% / +1.569 Pkt. auf ~53.356 nach demokratischem Midterm-Sweep; S&P ~+1,6%, Nasdaq ~+1,4%; Apple ATH, NVDA weich",
      'news.goldOilBtcPostMidtermsNov5': "Gold ~+3,3% zurück über ~$4.060; Öl ~−9% (WTI ~$88); Bitcoin zurück über ~$80k nach Midterm-Dump",
'news.nasdaqAiSelloffNov6': "Nasdaq ~−5,5% / S&P ~−4,4% im AI-Ausverkauf; Dow ~−3,4%; NVDA ~−8%, AMD ~−14%; Nasdaq in Korrektur",
      'news.oilBtcGoldRiskoffNov6': "Öl rebound (Brent ~+3,9% ~$98); Bitcoin ~−5,5% auf ~$76k; Gold hält ~$4.080 nach AI-Risk-off",
      'news.nasdaqAiReboundNov7': "Nasdaq ~+1,1% mit AI/Chip-Rebound; S&P ~+0,3%, Dow ~−0,5%; AMD ~+11%, SOXX ~+4,2%—aber 4. Wochenverlust",
      'news.nfpGoldBtcNov7': "Starkes NFP (~165k) hebt Fed-Hike-Wetten; Gold ~−1% bei ~$4.075; Bitcoin stabil ~$75–76k; Öl flach (WTI ~$91, Brent ~$98)",
      'news.weekAheadCpiTechNov8': "Woche voraus: Oktober-CPI Dienstag, PPI Freitag nach starkem NFP; Nasdaq weiter in Korrektur; Mag7 −~$1T am Donnerstag",
      'news.goldPbocOilBtcNov8': "Wochenende: Gold stabil ~$4.069 nach NFP (~+5% in der Woche); PBOC kauft im 24. Monat (~26 t); Öl zuletzt ~$91/$98; Bitcoin ~$75,7k",
      'news.nasdaqFuturesNvidiaDojDec7': "Nasdaq-100-Futures steigen nach dem Freitags-KI-Ausverkauf um bis zu 0,7%; Generalstaatsanwalt Blanche: DOJ hat keine Belege für Straftaten von Nvidia oder Jensen Huang; 25-Bp.-Erhöhung weiter voll eingepreist",
      'news.btcSteadiesGoldPqcDec7': "Bitcoin stabilisiert sich nach dem Wochenendrückgang bei etwa 46.403 $; Spotgold 3.815,79 $, +0,6 %; WTI kaum verändert; OpenAI und Anthropic ziehen die Post-Quantum-Migration auf das erste Halbjahr 2027 vor",
      'news.weekAheadFedCpiDec6': "Woche voraus: FOMC am 9. Dez. (25-Bp.-Erhöhung weiter weitgehend eingepreist) und Pressekonferenz von Chair Warsh; November-VPI am 10.; Broadcom und Adobe nach Börsenschluss; Finanzierung endet am 11.",
      'news.btcGoldOilWeekendDec6': "Bitcoin nahe 43.425 Dollar nach einem Coinbase-Wochenendtief von 40.810,66; Spotgold etwa 3.795 Dollar nach Freitags-COMEX-Settlement von 3.783,30; WTI 83,15, Brent 91,63; Hormuz-F-16 im Blick auf Montag",
      'news.nasdaqAiSelloffDec5': "Nasdaq −2,37% auf 24.186,78, S&P −1,47%: Nvidia −7,8% wegen verzögertem 10-Q; Chip- und KI-Aktien schwach; Dow −0,77% auf 50.760,79",
      'news.nfpFedHikeDec5': "November-Stellen unerwartet −6.000 (erwartet ~+86.000), Arbeitslosigkeit 4,0%; 10-Jahres-Rendite −6 Bp. auf 5,016%; 25-Bp.-Erhöhung am 9. Dez. weiter ~94%",
      'news.nasdaqCyberNvidiaDec4': "Dow beendet 7-Tage-Rally (~−0,2% auf 51.157); Nasdaq ~+0,3% mit Cyber-Rally, Nvidia weich nach Senatsanhörung; Zinserhöhungs-Wahrscheinlichkeit 9. Dez. ~91%",
      'news.goldBtcOilEncryptionDec4': "Gold ~+2,6% auf ~$3.756 (2-Wochen-Hoch); Bitcoin ~−13% Richtung ~$51k; Öl schwächer (WTI ~$84,36, Brent ~$92,94)",
      'news.nasdaqAiSelloffOct31': 'Nasdaq ~−2,9%: Amazon- und Intel-Zahlen verstärken AI-Ausgaben-Sorgen; Oktober ~−5%',
      'news.weekAheadAppleOct31': 'Wochenende: hawkishes Fed-Speak, Apple-Zahlen und Midterms—plus NFP',
      'hero.bannerRead': 'Artikel lesen →',
      'hero.bannerAria': 'Neueste Nachrichten',
      'news.featEx': "Gegen 9:03 Uhr Tokio am 7. Dez. zeigte ein Bloomberg-Wrap Nasdaq-100-Futures mit bis zu 0,7% und S&P-500-Futures mit 0,3%. Am Sonntag sagte Blanche, das DOJ habe keine Belege für Straftaten von Nvidia oder Huang. Keine Anlageberatung.",
      'news.oilGoldBtcOct30': 'Öl weich nahe ~$102, Gold Richtung ~$4.020; Bitcoin zurück nahe ~$79k',
      'news.oilGoldBtcOct31': 'Gold Richtung ~$3.875–$3.890, Öl nahe ~$103–$104; Bitcoin ~$77k nach Binance-Hack ~$6,3 Mrd.',
      'news.amznEarningsOct30': 'Amazon AH schwächer nach weichem Q3; Alphabet ~−13%, Nasdaq ~−1,4%',
      'news.fedHoldMsftGooglOct29': 'Fed hält: S&P ~+0,3%; Microsoft AH fester, Alphabet schwächer; Amazon als Nächstes',
      'news.oilGoldBtcOct29': 'Öl rebound Richtung ~$102: Gold schwankt nahe $4.040–$4.080; Bitcoin hält ~$81k nach der Fed',
      'news.fedDayChipsOct28': 'Fed-Tag: S&P ~+0,6%, Nasdaq ~+1,2%; Chips führen vor Alphabet/Microsoft-Zahlen',
      'news.gold4060OilOct28': 'Gold ~+1,1% Richtung $4.060: Öl fällt weiter; Bitcoin nahe $80k vor der Fed',
      'news.anthropicMetaOct27': 'AI-Fundraising-Revival: Anthropic reicht IPO ein; S&P ~+0,7%, SOX ~+2,8%',
      'news.featTitleOldOct22': 'Nasdaq −~2,6%: AI-Ausgaben-Zweifel zurück; Tech und Chips führen Verluste',
      'news.goldOilSpacexOct26': 'Gold weiter unter $4.000: Öl von Hochs zurück; SpaceX nennt $40B GPU-Schuldenfinanzierung',
      'news.weekOpenOct26': 'Montagseröffnung: Futures stabilisieren; Fed, PCE und Megacap-Zahlen in einer Woche',
      'news.gold4000OilOct27': 'Gold zurück über $4.000: Öl fällt den zweiten Tag; Bitcoin nahe $80k vor der Fed',
      'news.fedWeekOct25': 'Fed-Woche voraus: Zinserhöhungs-Wetten schwinden; Alphabet-, Microsoft- und Amazon-Zahlen prüfen AI-Ausgaben',
      'news.appleNvdaBtcOct25': 'Apple überholt Nvidia kurz bei Marktwert; Bitcoin nahe $80,8k vor der Fed',
      'news.dowOilOct23': 'Dow −650+ Punkte: Öl steigt; Verkaufswelle über Tech hinaus',
      'news.goldOilBtcOct23': 'Gold unter ~$4.000: Brent nahe $117; Bitcoin um $81k',
      'news.oilBtcOct22': 'Brent nahe $113 durch Nahost-Risiko; Bitcoin und Gold unter Druck',
      'news.spacexOct21': 'Nasdaq +~1%: SpaceX-Zahlen beleben AI-Stimmung; S&P mit 3-Tage-Serie',
      'news.metaTesla': 'Meta und Tesla after hours: Ad-Beat trifft Guidance-Neubewertung',
      'news.dowOct20': 'Dow springt an, Healthcare führt: Öl gibt nach, Tech bleibt weich',
      'news.oilOct20': 'Öl weicht von Hochs: Nahost-Diplomatie dämpft den Markt',
      'news.nasdaqOct19': 'Nasdaq-Rebound bei steigenden Renditen: AI-Chips',
      'news.goldYld': 'Gold unter Druck: festerer Dollar und Renditen',
      'news.semi': 'Chip-Verlustserie und Black-Monday-Jahrestag',
      'news.gold': 'Gold nach heißer Inflation unter Druck, dann Rebound',
      'news.ppi': 'Heißer PPI, dann Value-Rotation',
      'news.oil': 'Enge Ölmärkte und Risk-off',
      'news.cpo': 'Optik & CPO: AI-Cluster-Interconnect',
      'news.hbm': 'HBM & Memory: Micron-, SK-Hynix-Themen',
      'news.robot': 'Humanoide Roboter & SPACs: AGLT / CCXI',
      'news.cpo2': 'Optikmodule & Laser: 800G-Upgrade-Hinweise',
      'news.who': 'Software unter der AI-Substitutions-Narrative',
      'news.small': 'Small-Cap-Momentum: volatile Handelstage',
      'news.how': 'Advanced Packaging & AI-Accelerator-Supply-Chain',
      'news.len': 'Berkshire und Lennar (LEN)',
      'news.cadence': 'Nur zur Information—keine Anlageberatung.',
      'rank.win': 'Win-Rate-Ranking',
      'rank.winHint': '7T-Win-Rate · Mentions',
      'rank.amt': 'Erwähnungs-Ranking',
      'rank.amtHint': 'Mentions im Fenster',
      'loading': 'Laden…',
      'sec.topics': 'Häufige Themen',
      'pill.stocks': 'US-Aktien-Mentions',
      'pill.cpo': 'Optik / CPO',
      'pill.hbm': 'HBM / Memory',
      'pill.small': 'Small-Cap-Momentum',
      'pill.btc': 'Bitcoin / Krypto',
      'pill.fut': 'Edelmetalle',
      'pill.gold': 'Gold & Silber',
      'pill.inf': 'Influencer-Marktviews',
      'pill.news': 'Marktnachrichten',
      'foot.topicsAria': 'Themen',
      'seo.homeTitle': 'gotempt · Märkte, News & Influencer',
      'seo.homeDesc': 'gotempt: US-Aktien, A-Aktien, Gold/Silber und Bitcoin—plus Themennews und Influencer-Beobachtung. Keine Anlageberatung.',
      'pill.method': 'Advanced Packaging',
      'tag.stocks': 'US-Aktien',
      'tag.ashare': 'A-Aktien',
      'tag.precious_metals': 'Edelmetalle',
      'tag.bitcoin': 'Bitcoin',
      'cta.h': 'Board für Details öffnen',
      'cta.p': 'Nach Kategorie und Ticker filtern; Charts, Tabellen und Snapshots im Dashboard.',
      'stance.bullish': 'Bullisch',
      'stance.bearish': 'Bearisch',
      'stance.neutral': 'Neutral',
      'stance.mixed': 'Gemischt',
      'about.h1': 'Über uns',
      'about.lede': 'Aktienkurse, Themen-News und Influencer-Beobachtung—auf einer Website.',
      'about.whatTitle': 'Produktüberblick',
      'about.whatBody': 'gotempt bietet Marktüberblicke, Aktienlisten, Themen-News und Influencer-Beobachtung, damit Sie Kurse und passende Inhalte im Browser ansehen können.',
      'about.b1': 'US-Marktthemen und Kurs-Snapshots',
      'about.b2': 'Themen-News und Influencer-Seiten',
      'about.b3': 'Influencer: Quellenkarten, Trefferquoten und Trends',
      'about.howTitle': 'Wohin',
      'about.how1': ': Personen und Meinungen',
      'about.how2': ': Filter, Charts und Details',
      'about.how3': ': Ticker und Kurs-Snapshots',
      'about.how4': ': Themen und Marktnotizen',
      'about.discTitle': 'Haftungsausschluss',
      'about.discBody': 'Inhalte dienen nur der Information und sind keine Anlageberatung. Märkte bergen Risiken; vergangene Ergebnisse garantieren keine Zukunft.',
      'about.contactTitle': 'Kontakt',
      'about.contactBody': 'Fragen oder Feedback? E-Mail:',
      'news.back': '← News',
      'news.disclaimer': 'Nur zur Information—keine Anlageberatung.',
      'news.pageH1': 'News',
      'news.pageLede': 'Marktthemen und Ticker-Notizen: Optik, HBM, Halbleiter und mehr. Keine Anlageberatung.',
            'th.ret1d': '1T',
      'th.ret3d': '3T',
      'th.ret7d': '7T',
      'th.xs1d': 'xs 1T',
      'th.xs3d': 'xs 3T',
      'th.xs7d': 'xs 7T',
      'th.bm': 'BM',
      'th.retNow': 'Bisher',
      'news.catAll': 'Alle Kategorien',
      'news.ideas': 'Meinungen',
      'news.ratings': 'Ratings',
      'news.filterPh': 'Titel / Ticker filtern',
      'stocks.filterPh': 'Ticker / Name filtern',
      'badge.futures': 'Futures · Metalle',
      'badge.dash': 'Dashboard',
      'badge.notes': 'Notizen',
      'inf.lede': 'Öffentliche Quellenkarten: Markt, Fokus-Ticker, Mentions und 7-Tage-Trefferquote. Profil für Trends öffnen.',
      'inf.list': 'Watchlist',
      'inf.trend': 'Trend',
      'inf.trendMeta': 'Mentions & Performance im Anzeigefenster',
      'inf.trendMentions': 'Tägliche Mentions',
      'inf.trendCum': 'Kumulierte Mentions',
      'inf.trendPerf': 'Performance-Trend',
      'inf.trendPerfMeta': 'Rollierende Trefferquote und Ø-Rendite',
      'inf.trendWin7': '7T-Trefferquote %',
      'inf.trendAvg1d': 'Ø 1T-Rendite %',
      'inf.trendAvg7d': 'Ø 7T-Rendite %',
      'inf.trendEmpty': 'Keine Mentions — Trenddiagramm leer.',
      'inf.trendLabelDaily': 'Täglich',
      'inf.trendLabelCum': 'Kumuliert',
      'inf.bio': 'Profil',
      'inf.viewOnX': 'Auf X ansehen',
      'foot.stats': 'Seitendaten',
      'foot.sitemap': 'Sitemap',
      'stats.h1': 'Seitendaten',
      'stats.lede': 'Besuche und Länder liegen im Cloudflare-Dashboard (Web Analytics / Analytics). Diese Seite bettet kein Drittanbieter-Token ein.',
      'stats.cfTitle': 'Cloudflare Analytics',
      'stats.cfBody': 'gotempt.com läuft über Cloudflare. Länder und Besuche stehen im CF-Dashboard. Schritte: siehe ANALYTICS.md.',
      'stats.note': 'noindex, nicht in der Hauptnavigation.',
      'sitemap.h1': 'Sitemap',
      'sitemap.lede': 'Öffentliche Seiten (versteckte Stats-Seite ausgelassen).',
      'err404.h1': 'Seite nicht gefunden',
      'err404.lede': 'Der Link ist veraltet oder falsch. Zur Startseite, News oder Dashboard.',
      'err404.home': 'Startseite',
      'dash.warn': 'Keine Anlageberatung. Vergangenes ≠ Zukunft. 1T/3T/7T = Return am N-ten Kalendertag nach Erwähnung vs. Erwähnungspreis; Excess = Ticker − Benchmark (Aktien SPY, Metalle GC, Bitcoin BTC).',
      'dash.loading': 'Laden…',
      'dash.loadFail': 'Daten konnten nicht geladen werden: {msg}. Über Host oder lokalen Server öffnen (nicht file://).',
      'dash.metaWindow': 'Fenster',
      'dash.metaGen': 'Erzeugt',
      'dash.tabsAria': 'Dashboard-Bereiche',
      'dash.tabOverview': 'Übersicht',
      'dash.tabScores': 'Scores',
      'dash.tabCharts': 'Charts',
      'dash.tabTable': 'Tabelle',
      'dash.overview': 'Übersicht',
      'dash.filterSource': 'Quelle',
      'dash.filterTicker': 'Aktie',
      'dash.filterStance': 'Haltung',
      'dash.filterAll': 'Alle',
      'dash.filterPh': 'Name / Ticker / Summary / Sektor suchen…',
      'dash.reset': 'Zurücksetzen',
      'dash.kpiMentions': 'Mentions gesamt',
      'dash.kpiLibrary': 'Bibliothek',
      'dash.kpiTickers': 'Ticker',
      'dash.kpiFiltered': 'Gefiltert',
      'dash.kpiWindow': 'Aktuelles Fenster',
      'dash.kpiWinRate': 'Gesamt-Win-Rate',
      'dash.kpiWL': 'S {w} / N {l} · n={n}',
      'dash.kpiAvgRet': 'Ø Return',
      'dash.kpiAvgHint': 'Mittel gepreister Stichproben',
      'dash.scores': 'Quellen-Scores',
      'dash.scoresMeta': 'Sieg = bullisch & hoch / bearisch & runter (gepreiste Stichproben)',
      'dash.noSource': 'Keine Quellen',
      'dash.mentions': 'Mentions',
      'dash.sample': 'Stichprobe',
      'dash.winLoss': 'S/N',
      'dash.avgRetShort': 'Ø Ret',
      'dash.winRatePct': 'Win-Rate %',
      'dash.charts': 'Charts',
      'dash.chartsMeta': 'Aktualisiert mit Filtern',
      'dash.chartWin': 'Quellen-Win-Rate',
      'dash.chartWinSub': 'Bullisch & hoch / bearisch & runter',
      'dash.chartMentions': 'Mentions Top 10',
      'dash.chartMentionsSub': 'Name + Ticker',
      'dash.chartStance': 'Haltungsmix',
      'dash.chartStanceSub': 'Bullisch / bearisch / neutral',
      'dash.chartRets': 'Return-Verteilung',
      'dash.chartRetsSub': 'Bisherige Return-Verteilung (%)',
      'dash.chartSector': 'Sektor-Mentions Top 8',
      'dash.chartSectorSub': 'Nach Sektor',
      'dash.chartTimeline': 'Täglicher Mention-Trend',
      'dash.chartTimelineSub': 'Nach Mention-Datum',
      'dash.detail': 'Detail',
      'dash.thTime': 'Erwähnt',
      'dash.thCompany': 'Firma',
      'dash.thSector': 'Sektor',
      'dash.thPriceMention': 'Kurs @ Mention',
      'dash.thPriceNow': 'Letzter',
      'dash.thResult': 'Ergebnis',
      'dash.thSummary': 'Summary',
      'dash.thLink': 'Link',
      'dash.sources': 'Quellen',
      'dash.sourcesMeta': 'Getrackte Accounts & Disclosure',
      'dash.gaps': 'Datenlücken & Hinweise ({n})',
      'dash.emptyFilter': 'Keine Zeilen für aktuelle Filter',
      'dash.rows0': '0 Zeilen',
      'dash.rowsShow': '{n} angezeigt · Klick auf Kopf zum Sortieren',
      'dash.win': 'Sieg',
      'dash.lose': 'Niederlage',
      'dash.original': 'Original',
      'dash.noSample': 'Keine Stichprobe',
      'dash.none': 'Keine',
      'dash.chartLabelWin': 'Win-Rate %',
      'dash.chartLabelMentions': 'Mentions',
      'dash.chartLabelCount': 'Anzahl',
      'dash.chartLabelDaily': 'Tägliche Mentions',
      'dash.tooltipWL': 'S {w} / N {l} (n={n})',
      'dash.emptyKey': '(leer)',
      'dash.footTag': 'Märkte & Dashboard · keine Anlageberatung',
      'dash.footWin': 'Win-Rate: bullisch & hoch / bearisch & runter; neutral und ohne Kurs ausgeschlossen. Siehe',
      'dash.footWinLink': 'Win-Rate-Notiz',
      'dash.footHome': 'Home',
      'dash.footNotes': 'Notizen',
      'dash.footSources': 'Quellen',
      'dash.footDisc': 'Nur Tracking/Research—keine Anlageberatung.',
      'dash.invalidLedger': 'Ungültiges Ledger',
      'search.h1': 'Suche',
      'search.lede': 'Nach Ticker, Firma oder Quelle filtern. Futures und Krypto noch nicht angebunden.',
      'search.phEx': 'z. B. NVDA / Serenity',
      'search.thDate': 'Datum',
      'search.typeHint': 'Stichwort eingeben…',
      'search.noResults': 'Keine Treffer',
      'sources.movedH1': 'Quellen verschoben',
      'sources.movedLede': 'Die öffentliche Watchlist liegt jetzt unter Influencer.',
      'sources.movedBtn': 'Zu Influencer',
      'qa.title': 'Q&A · gotempt',
      'qa.open': 'Q&A öffnen',
      'qa.close': 'Schließen',
      'qa.placeholder': 'Win-Rate, Ticker, News fragen…',
      'qa.send': 'Senden',
      'qa.chip.win': 'Win-Rates',
      'qa.chip.ticker': 'Ticker-Mentions',
      'qa.chip.news': 'Aktuelle News',
      'qa.welcome': 'Fragen Sie nach Win-Rates, Ticker-Mentions oder News. Nur öffentliche Sitedaten—keine KI-Signale.',
      'qa.disclaimer': 'Keine Anlageberatung. Nur Tracking/Research.',
      'qa.loading': 'Suche in Sitedaten…',
      'qa.unmatched': 'Kein Treffer in den Sitedaten. Versuchen:',
      'qa.link.dash': 'Dashboard',
      'qa.link.news': 'News',
      'qa.link.inf': 'Influencer',
      'qa.win.header': 'Quellen-Win-Rates (Display-Fenster)',
      'qa.win.row': '{source}: {rate} (n={n}, {wins}S)',
      'qa.win.empty': 'Keine bewerteten Mentions im Display-Fenster.',
      'qa.win.one': '{source} Win-Rate {rate} (n={n}, {wins}S / {mentions} Mentions)',
      'qa.mention.header': 'Mentions von {ticker}',
      'qa.mention.row': '{date} · {source} · {stance} · Ret {ret}',
      'qa.mention.none': 'Keine Mentions von {ticker} im Display-Fenster.',
      'qa.news.header': 'Aktuelle News',
      'qa.price': '{ticker} zuletzt {last} ({chg}) — öffentlicher Cache-Kurs, kein Signal.',
      'qa.price.na': 'Kein Cache-Kurs für {ticker}.',
      'qa.help': 'Chips nutzen oder z. B. „NVDA Mentions“, „Serenity Win-Rate“, „News“ fragen.',
      'qa.about': 'gotempt trackt öffentliche Mentions und Win-Rates plus Themen-News und Dashboard. Kostenlos, ohne Login.',
      'inst.back': '← Märkte',
      'inst.quotes': 'Kurs',
      'inst.asOf': 'Stand',
      'inst.asOfMeta': 'Letzte Sitzung im Kurs-Cache',
      'inst.currency': 'Währung',
      'inst.session': 'Letzte Sitzung',
      'inst.chart': 'Tagestrend',
      'inst.chartMeta': 'Tagesschlüsse aus dem Kurs-Cache der Seite',
      'inst.hist': 'Tageshistorie',
      'inst.close': 'Schluss',
      'inst.dayChg': 'Tagesveränderung',
      'inst.high': 'Hoch im Zeitraum',
      'inst.low': 'Tief im Zeitraum',
      'inst.relatedNews': 'Verwandte Nachrichten',
      'inst.recentObs': 'Aktuelle öffentliche Beobachtungen',
      'inst.noQuote': 'Kein Kurs für dieses Ticker im aktuellen Cache.',
      'inst.noHist': 'Noch keine Tageshistorie.',
      'inst.noNews': 'Keine verwandten Nachrichten in der aktuellen Bibliothek.',
      'inst.noObs': 'Keine aktuellen öffentlichen Beobachtungen zu diesem Ticker im Anzeigefenster.',
      'inst.noSession': 'Kein Schlusskurs für {date} vorhanden; stattdessen die letzte Sitzung.',
      'inst.sessionPick': 'Anzeige der Sitzung vom {date}.',
      'inst.latest': 'Aktuellste Ansicht',
      'inst.context.us': 'US-Aktien-Kursschnappschuss. Zahlen stammen aus dem Kurs-Cache der Seite. Nur zur Orientierung, keine Anlageberatung.',
      'inst.context.ashare': 'A-Aktien-Kursschnappschuss. Zahlen stammen aus dem Kurs-Cache der Seite. Nur zur Orientierung, keine Anlageberatung.',
      'inst.context.pm': 'Edelmetall- / Energie-Kursschnappschuss. Zahlen stammen aus dem Kurs-Cache der Seite. Nur zur Orientierung, keine Anlageberatung.',
      'inst.context.crypto': 'Krypto-Kursschnappschuss. Zahlen stammen aus dem Kurs-Cache der Seite. Nur zur Orientierung, keine Anlageberatung.',
      'inst.context.index': 'Schnappschuss eines Leitindex. Zahlen sind Tagesschlüsse einer öffentlichen Quelle. Nur zur Orientierung, keine Anlageberatung.',
      'inst.context.other': 'Instrument-Kursschnappschuss. Zahlen stammen aus dem Kurs-Cache der Seite. Nur zur Orientierung, keine Anlageberatung.',
      'inst.dirTitle': 'Marktkurse',
      'inst.dirLede': 'Öffnen Sie ein Instrument für letzten Kurs, Tagesveränderung und Tageshistorie.',
      'inst.dirAll': 'Alle gecachten Kurse',
      'seo.instDirTitle': 'Marktkurse · gotempt',
      'seo.instDirDesc': 'Tageskurse und Historie für US-Aktien, A-Aktien, globale Indizes, Gold, Öl und Bitcoin auf gotempt. Keine Anlageberatung.',
      'load.fail': 'Laden fehlgeschlagen'
    },
    ja: {
      'brand.sub': '相場 · 洞察',
      'nav.aria': 'サイトナビ',
      'nav.cat': 'カテゴリ',
      'nav.stocks': '株式',
      'nav.us': '米株',
      'nav.ashare': '中国A株',
      'mkt.all': 'すべて',
      'mkt.us': '米株',
      'mkt.ashare': 'A株',
      'th.mkt': '市場',
      'pill.ashare': 'A株ウォッチ',
      'stocks.lede': '米株と中国A株：名称・コード・最新・騰落%。市場タイプで絞り込み。',
      'nav.futures': '先物',
      'nav.crypto': 'ビットコイン',
      'nav.influencers': 'インフルエンサー',
      'nav.news': 'ニュース',
      'nav.about': 'について',
      'search.ph': 'ティッカー / ソース検索',
      'search.aria': '検索',
      'theme.dark': 'ダーク',
      'theme.light': 'ライト',
      'theme.toLight': 'ライトモードへ',
      'theme.toDark': 'ダークモードへ',
      'foot.blurb': '株価、テーマニュース、インフルエンサー観察。投資助言ではありません。',
      'foot.cat': 'カテゴリ',
      'foot.watch': 'ウォッチ',
      'foot.site': 'サイト',
      'foot.dash': '観察リスト',
      'foot.search': '検索',
      'foot.method': '免責事項',
      'foot.contact': 'お問い合わせ',
      'foot.copy': '© 2026 gotempt · 参考情報のみ · 過去は将来を保証しません',
      'hero.kicker': 'マーケット洞察',
      'hero.h1': 'テーマ・銘柄・相場を一つの場所で',
      'hero.lead': 'gotempt は市場スナップショット、テーマニュース、インフルエンサー観察を提供します。開けばすぐ使えます。参考情報であり、投資助言ではありません。',
      'btn.dash': 'インフルエンサー',
      'btn.inf': 'インフルエンサー',
      'btn.news': 'ニュース',
      'th.spark': '推移',
      'about.kicker': 'gotempt について',
      'news.pageKicker': 'テーマと市場',
      'hero.recent': '最近の動向',
      'hero.ledger': 'サイトデータ',
      'hero.full': 'フルボード →',
      'sec.market': '市場スナップショット',
      'sec.marketMeta': '米株 · A株 · 貴金属 · 暗号',
      'sec.world': '世界の市場',
      'sec.worldMeta': '主要株価指数 · 取引日を選択',
      'world.pickDay': '取引日',
      'world.prev': '前の取引日',
      'world.next': '次の取引日',
      'world.asof': '{date} 時点 · {source}',
      'world.closed': 'この日は休場またはデータなし',
      'world.empty': '世界の株価指数データがありません',
      'world.up': '上昇',
      'world.down': '下落',
      'world.na': 'データなし',
      'world.us': '米国',
      'world.cn': '中国',
      'world.hk': '香港',
      'world.jp': '日本',
      'world.gb': '英国',
      'world.de': 'ドイツ',
      'world.fr': 'フランス',
      'world.kr': '韓国',
      'world.in': 'インド',
      'world.au': 'オーストラリア',
      'world.ca': 'カナダ',
      'world.tw': '台湾',
      'idx.gspc': 'S&P 500',
      'idx.dji': 'ダウ',
      'idx.ixic': 'ナスダック',
      'idx.ssec': '上海総合',
      'idx.szi': '深圳成分',
      'idx.hsi': 'ハンセン',
      'idx.n225': '日経225',
      'idx.ftse': 'FTSE 100',
      'idx.gdaxi': 'DAX',
      'idx.fchi': 'CAC 40',
      'idx.ks11': 'KOSPI',
      'idx.nsei': 'Nifty 50',
      'idx.axjo': 'ASX 200',
      'idx.gsptse': 'TSX',
      'idx.twii': '台湾加権',
      'more.all': 'すべて →',
      'more.news': 'すべてのニュース →',
      'more.inf': 'インフルエンサー →',
      'th.name': '名称',
      'th.ticker': 'コード',
      'th.date': "日付",
      'th.summary': "要約",
      'inf.empty': "直近ウィンドウに記載なし（投稿なし、または銘柄未確認）。",
      'kpi.mentions': "言及",
      'kpi.win7': "7日勝率",
      'th.last': '最新',
      'th.chg': '騰落%',
      'th.source': 'ソース',
      'th.stance': 'スタンス',
      'th.ret': 'リターン',
      'th.win': '勝率',
      'th.winAll': '全期間',
      'th.win7': '直近7日',
      'th.win3': '直近3日',
      'th.sample': 'サンプル',
      'th.mentions': '言及',
      'th.who': '言及者',
      'th.usd': '言及数',
      'th.usdN': '期間',
      'soon.title': '相場',
      'soon.fut': '貴金属先物（日次キャッシュ）。',
      'soon.crypto': '暗号資産（日次キャッシュ）。',
      'name.gc': '金',
      'name.si': '銀',
      'name.pl': 'プラチナ',
      'name.btc': 'ビットコイン',
      'name.eth': 'イーサリアム',
      'name.sol': 'Solana',
      'name.hg': '銅',
      'name.pa': 'パラジウム',
      'name.cl': '原油',
      'name.xau': '現物金',
      'name.xag': '現物銀',
      'name.xrp': 'XRP',
      'name.bnb': 'BNB',
      'name.ada': 'カルダノ',
      'name.doge': 'ドージコイン',
      'name.avax': 'アバランチ',
      'sec.news': '最新ニュース',
      'news.mkt': '市場',
      'news.views': '見解 / 評価',
      'news.featTitle': "金曜のAI売りを受けナスダック100先物は最大約0.7%高；ブランシュ司法長官はエヌビディアやジェンセン・フアンの犯罪証拠はないと表明；今週の0.25%利上げはなお完全に織り込み",
      'news.chinaAshareOct31': 'A株10月終盤軟調：上海総合約−1.4%で3600割れ、創業板約−4%、科創50約−5%；ハンセン約+1.5%',
      'news.applePalantirNov1': '月曜寄り付き：Alphabet過去最大級下落後にアップル・Palantir決算、SOXX金曜約−9%',
      'news.oilGoldBtcNov1': '週末コモディティ：原油約104ドル／ブレント約113ドル、金は約3875ドルで安定、BTC約7.75万ドル',
      'news.applePalantirAhNov3': 'アップルとPalantirは予想上回るも時間外約−2%：ダウ約+0.4%、ナスダック約−1.1%、SOXX約−3.4%',
      'news.oilPlungeIranNov3': '原油約7–8%急落：米イラン外交期待；金は約+1.8%で約3945ドル、BTC約7.67万ドル',
      'news.nasdaqSemisReboundNov4': 'ナスダック約+0.8%で半導体反発：S&Pは3日続落を止め、アップル約−1.9%、SOXX約+2.6%',
      'news.goldYieldsBtcMidtermsNov4': '金は約−0.5%で約3925ドル：10年債利回り約4.95–4.97%、銀約−2%、BTCは約7.7–7.8万ドルで中間選挙待ち',
      'news.dowMidtermBlueWaveNov5': "ダウ約+3%／+1569ポイントで約53356：民主党が中間選挙で上下院を制し、S&P約+1.6%、ナスダック約+1.4%；アップル最高値・NVDA軟調",
      'news.goldOilBtcPostMidtermsNov5': "金は約+3.3%で約4060ドル超え：原油約−9%（WTI約88ドル）、ビットコインは中間選挙後に約8万ドルを回復",
'news.nasdaqAiSelloffNov6': "ナスダック約−5.5%／S&P約−4.4%：AI売りで急落、ダウ約−3.4%；NVDA約−8%、AMD約−14%、ナスダックは調整入り",
      'news.oilBtcGoldRiskoffNov6': "原油反発（ブレント約+3.9%で約98ドル）；ビットコイン約−5.5%で約7.6万ドル；金は約4080ドル付近を維持",
      'news.nasdaqAiReboundNov7': "ナスダック約+1.1%でAI／半導体反発：S&P約+0.3%、ダウ約−0.5%；AMD約+11%、SOXX約+4.2%、週次は4週連続下落",
      'news.nfpGoldBtcNov7': "非農業部門雇用約16.5万人増で利上げ観測強まる：金は約−1%で約4075ドル；BTCは約7.5–7.6万ドル；WTI約91・ブレント約98",
      'news.weekAheadCpiTechNov8': "来週展望：火曜に10月CPI、金曜にPPI；強い雇用統計の後はインフレ待ち、ナスダックは調整継続；木曜にマグ7時価総額約1兆ドル減",
      'news.goldPbocOilBtcNov8': "週末：金は約4069ドルで安定（週間約+5%）、中国人民銀行が24カ月連続で約26トン追加；原油は先金曜約91/98ドル；BTC約7.57万ドル",
      'news.nasdaqFuturesNvidiaDojDec7': "金曜のAI売りを受けナスダック100先物は最大約0.7%高；ブランシュ司法長官はエヌビディアやジェンセン・フアンの犯罪証拠はないと表明；今週の0.25%利上げはなお完全に織り込み",
      'news.btcSteadiesGoldPqcDec7': "ビットコインは週末安の後、月曜朝方約46,403ドル付近で安定；金スポットは3,815.79ドル、約0.6%高；WTIはほぼ変わらず；OpenAIとAnthropicは耐量子暗号への移行を2027年上半期へ前倒し",
      'news.weekAheadFedCpiDec6': "来週展望：12月9日FOMC（0.25%利上げはなお広く織り込み）とウォーシュ議長会見、10日に11月CPI；引け後にブロードコムとアドビ決算；11日に政府資金期限",
      'news.btcGoldOilWeekendDec6': "ビットコインはCoinbaseで週末安値40,810.66ドルの後、約43,425ドル付近；金スポット約3,795ドル、金曜COMEX決済は3,783.30ドル；WTI 83.15、ブレント91.63；ホルムズのF-16は月曜の材料",
      'news.nasdaqAiSelloffDec5': "ナスダックは約2.37%安の24,186.78、S&P約1.47%安：エヌビディアは10-Q提出延期で約7.8%安、半導体・AI株安；ダウは約0.77%安の50,760.79",
      'news.nfpFedHikeDec5': "11月非農業部門雇用者数は予想外の6000人減（市場予想は約8.6万人増）、失業率は4.0%；米10年債利回りは約6bp低下の5.016%；12月9日0.25%利上げ確率はなお約94%",
      'news.nasdaqCyberNvidiaDec4': "ダウは7日続伸を止め約0.2%安の約51157；ナスダック約+0.3%でサイバー株急騰、エヌビディアは議会証言で軟調；12月9日利上げ確率約91%",
      'news.goldBtcOilEncryptionDec4': "金は約2.6%高の約3756ドルで2週間ぶり高値：ビットコイン約13%安で約5.1万ドル付近；原油はWTI約84.36、ブレント約92.94ドル",
      'news.nasdaqAiSelloffOct31': 'ナスダック約−2.9%：アマゾンとインテル決算でAI投資懸念が再燃、10月は約−5%',
      'news.weekAheadAppleOct31': '週末展望：FRB高官はタカ派、来週はアップル決算・中間選挙・雇用統計',
      'hero.bannerRead': '記事を読む →',
      'hero.bannerAria': '最新ニュース',
      'news.featEx': "12月7日東京時間約9:03のブルームバーグ要約では、ナスダック100先物は最大約0.7%高、S&P500先物は約0.3%高。日曜、ブランシュ氏は司法省にエヌビディアやフアン氏の犯罪証拠はないと述べた。投資助言ではない。",
      'news.oilGoldBtcOct30': '原油は約102ドルで軟化、金は約4020ドルへ：ビットコインは約7.9万ドル付近へ後退',
      'news.oilGoldBtcOct31': '金は約3875–3890ドルへ下落、原油は約103–104ドル：ビットコイン約7.7万ドル、Binanceで約63億ドル規模の攻撃',
      'news.amznEarningsOct30': 'アマゾン決算未達で時間外急落：Alphabet約−13%、ナスダック約−1.4%',
      'news.fedHoldMsftGooglOct29': 'FRB据え置き：S&P約0.3%高、マイクロソフトが時間外上昇・Alphabet急落、アマゾン待ち',
      'news.oilGoldBtcOct29': '原油が約102ドル帯へ反発：金は約4040–4080ドルで揉み合い、ビットコインは約8.1万ドルを維持',
      'news.fedDayChipsOct28': 'FRB決定日：S&P約0.6%高・ナスダック約1.2%高、半導体主導でAlphabet／マイクロソフト決算待ち',
      'news.gold4060OilOct28': '金約1.1%高で約4060ドル：原油は再下落、ビットコインは約8万ドル帯でFRB決定へ',
      'news.anthropicMetaOct27': 'AI資金調達が再熱：AnthropicがIPO申請、S&P約0.7%高・フィラデルフィア半導体約2.8%高',
      'news.featTitleOldOct22': 'ナスダック約2.6%安：AI投資懸念再燃、テック・半導体が主導安',
      'news.goldOilSpacexOct26': '金はなお4000ドル下方：原油が高値から反落、SpaceXが400億ドルGPU債務調達を言及',
      'news.weekOpenOct26': '月曜寄り前：米株先物が持ち直し試探、FRB／PCEとメガキャップ決算が同週',
      'news.gold4000OilOct27': '金が4000ドル上方を回復：原油は2日続落、ビットコインは約8万ドル付近でFRB待ち',
      'news.fedWeekOct25': 'FRB週の先読み：利上げ観測後退、Alphabet／マイクロソフト／アマゾン決算がAI投資を試す',
      'news.appleNvdaBtcOct25': 'アップル時価総額が一時エヌビディア超え：ビットコイン約8.08万ドル、FRB待ち',
      'news.dowOilOct23': 'ダウ650ポイント超安：原油再上昇、売りがテック外へ拡大',
      'news.goldOilBtcOct23': '金が約4000ドル割れ：ブレント約117ドル、ビットコインは約8.1万ドル付近',
      'news.oilBtcOct22': 'ブレント約113ドル：中東リスクで原油上昇、ビットコインと金は軟調',
      'news.spacexOct21': 'ナスダック約1%高：SpaceX決算がAIムード押し上げ、S&Pは3日続伸',
      'news.metaTesla': 'Metaとテスラが時間外発表：広告上振れとガイダンス再評価',
      'news.dowOct20': 'ダウ急伸・ヘルスケア主導：原油軟化、テックは低調な分化相場',
      'news.oilOct20': '原油が高値から反落：中東外交期待でWTI・ブレントとも下落',
      'news.nasdaqOct19': 'ナスダック反発と利回り上昇：AIチップ戻り',
      'news.goldYld': '金は圧迫：ドルと利回り上昇',
      'news.semi': '半導体連落とブラックマンデー記念日',
      'news.gold': 'CPI ショックで金が一時軟化、その後反発',
      'news.ppi': 'PPI 上振れ後のバリュー回帰',
      'news.oil': '原油ひっ迫とリスクオフ',
      'news.cpo': '光通信と CPO：AI クラスター相互接続',
      'news.hbm': 'HBM とメモリ：Micron、SK hynix テーマ',
      'news.robot': '人型ロボと SPAC：AGLT / CCXI',
      'news.cpo2': '光モジュールとレーザー：800G 更新の手がかり',
      'news.who': 'AI 代替ナラティブ下のソフトウェア株',
      'news.small': '小型株モメンタム：高ボラの共通点',
      'news.how': '先端パッケージと AI アクセラレータ供給網',
      'news.len': 'Berkshire と Lennar（LEN）',
      'news.cadence': '参考情報であり、投資助言ではありません。',
      'rank.win': '勝率ランキング',
      'rank.winHint': '直近7日勝率 · 言及',
      'rank.amt': '言及数ランキング',
      'rank.amtHint': 'ウィンドウ内の言及数',
      'loading': '読み込み中…',
      'sec.topics': 'よく見るテーマ',
      'pill.stocks': '米株メンション',
      'pill.cpo': '光通信 / CPO',
      'pill.hbm': 'HBM / メモリ',
      'pill.small': '小型株モメンタム',
      'pill.btc': 'ビットコイン / 暗号',
      'pill.fut': '貴金属先物',
      'pill.gold': '金・銀',
      'pill.inf': 'インフルエンサーの市場見解',
      'pill.news': '市場ニュース',
      'foot.topicsAria': 'トピック',
      'seo.homeTitle': 'gotempt · 相場・ニュース・インフルエンサー',
      'seo.homeDesc': 'gotemptは米株・A株・金銀・ビットコインの相場速覧とテーマニュース、公開インフルエンサー観察をまとめたサイトです。投資助言ではありません。',
      'pill.method': '先端パッケージ',
      'tag.stocks': '米株',
      'tag.ashare': 'A株',
      'tag.precious_metals': '貴金属',
      'tag.bitcoin': 'ビットコイン',
      'cta.h': 'ボードで詳細を見る',
      'cta.p': 'カテゴリやティッカーで絞り込み、チャート・一覧・市場概況をダッシュボードで。',
      'stance.bullish': '強気',
      'stance.bearish': '弱気',
      'stance.neutral': '中立',
      'stance.mixed': '混在',
      'about.h1': 'について',
      'about.lede': '株価、テーマニュース、インフルエンサー観察を一つのサイトに。',
      'about.whatTitle': 'サービス概要',
      'about.whatBody': 'gotempt は市場スナップショット、株式リスト、テーマニュース、インフルエンサー観察を提供し、ブラウザで相場と関連情報を見られます。',
      'about.b1': '米株テーマと相場スナップショット',
      'about.b2': 'テーマニュースと人物ウォッチ',
      'about.b3': 'インフルエンサー：ソースカード、勝率、トレンド',
      'about.howTitle': '使い方',
      'about.how1': '：人物と見解',
      'about.how2': '：絞り込み、チャート、明細',
      'about.how3': '：銘柄と相場スナップショット',
      'about.how4': '：テーマと市場メモ',
      'about.discTitle': '免責事項',
      'about.discBody': '本サイトの内容は参考情報であり、投資助言ではありません。市場にはリスクがあり、過去の実績は将来を保証しません。',
      'about.contactTitle': 'お問い合わせ',
      'about.contactBody': 'ご質問・ご意見はメールで：',
      'news.back': '← ニュース',
      'news.disclaimer': '参考情報であり、投資助言ではありません。',
      'news.pageH1': 'ニュース',
      'news.pageLede': '市場テーマと銘柄メモ：光通信、HBM、半導体など。投資助言ではありません。',
            'th.ret1d': '1日',
      'th.ret3d': '3日',
      'th.ret7d': '7日',
      'th.xs1d': '超過1日',
      'th.xs3d': '超過3日',
      'th.xs7d': '超過7日',
      'th.bm': '基準',
      'th.retNow': '累計',
      'news.catAll': 'すべての分類',
      'news.ideas': '見解',
      'news.ratings': '評価',
      'news.filterPh': 'タイトル / コードで絞り込み',
      'stocks.filterPh': 'コード / 名称で絞り込み',
      'badge.futures': '先物 · 貴金属',
      'badge.dash': 'ボード',
      'badge.notes': 'ノート',
      'inf.lede': '公開ソースカード：市場、注目銘柄、言及、直近7日勝率。詳細でトレンドを確認。',
      'inf.list': '監視リスト',
      'inf.trend': 'トレンド',
      'inf.trendMeta': '表示窓の言及とパフォーマンス',
      'inf.trendMentions': '日次言及',
      'inf.trendCum': '累計言及',
      'inf.trendPerf': 'パフォーマンス推移',
      'inf.trendPerfMeta': '移動勝率と平均リターン',
      'inf.trendWin7': '直近7日勝率 %',
      'inf.trendAvg1d': '当日平均1日リターン %',
      'inf.trendAvg7d': '当日平均7日リターン %',
      'inf.trendEmpty': '言及データがないためトレンド図は空です。',
      'inf.trendLabelDaily': '日次',
      'inf.trendLabelCum': '累計',
      'inf.bio': 'プロフィール',
      'inf.viewOnX': 'Xで見る',
      'foot.stats': 'サイトデータ',
      'foot.sitemap': 'サイトマップ',
      'stats.h1': 'サイトデータ',
      'stats.lede': '訪問数・国別は Cloudflare ダッシュボード（Web Analytics / Analytics）で確認。このページに第三者トークンは埋め込みません。',
      'stats.cfTitle': 'Cloudflare Analytics',
      'stats.cfBody': 'gotempt.com は Cloudflare 上。国・訪問は CF ダッシュボードで確認。手順は ANALYTICS.md。',
      'stats.note': 'noindex。メインナビには出しません。',
      'sitemap.h1': 'サイトマップ',
      'sitemap.lede': '公開ページ一覧（隠し統計ページは除く）。',
      'err404.h1': 'ページが見つかりません',
      'err404.lede': 'リンクが古い、または誤っている可能性があります。ホーム・ニュース・ダッシュボードへ。',
      'err404.home': 'ホーム',
      'dash.warn': '投資助言ではありません。過去実績≠将来。1日/3日/7日は言及日の翌第N暦日の言及価格比リターン；超過＝銘柄−ベンチマーク（株式 SPY、貴金属 GC、ビットコイン BTC）。',
      'dash.loading': '読み込み中…',
      'dash.loadFail': 'データを読み込めません：{msg}。静的ホストまたはローカルサーバーで開いてください（file:// 不可）。',
      'dash.metaWindow': '期間',
      'dash.metaGen': '生成',
      'dash.tabsAria': 'ボード区画',
      'dash.tabOverview': '概要',
      'dash.tabScores': 'スコア',
      'dash.tabCharts': 'チャート',
      'dash.tabTable': '表',
      'dash.overview': '概要',
      'dash.filterSource': 'ソース',
      'dash.filterTicker': '銘柄',
      'dash.filterStance': 'スタンス',
      'dash.filterAll': 'すべて',
      'dash.filterPh': '中文名 / 英文名 / ticker / 要約 / セクターを検索…',
      'dash.reset': 'リセット',
      'dash.kpiMentions': '総言及',
      'dash.kpiLibrary': '全庫',
      'dash.kpiTickers': '銘柄数',
      'dash.kpiFiltered': '絞り込み',
      'dash.kpiWindow': '現在の期間',
      'dash.kpiWinRate': '全体勝率',
      'dash.kpiWL': '勝 {w} / 負 {l} · n={n}',
      'dash.kpiAvgRet': '平均騰落',
      'dash.kpiAvgHint': '価格付きサンプル平均',
      'dash.scores': 'ソーススコア',
      'dash.scoresMeta': '勝率 = 強気かつ上昇 / 弱気かつ下落（価格付き）',
      'dash.noSource': 'ソースなし',
      'dash.mentions': '言及',
      'dash.sample': 'サンプル',
      'dash.winLoss': '勝/負',
      'dash.avgRetShort': '平均騰落',
      'dash.winRatePct': '勝率 %',
      'dash.charts': 'チャート',
      'dash.chartsMeta': '絞り込みに合わせて更新',
      'dash.chartWin': 'ソース勝率',
      'dash.chartWinSub': '強気かつ上昇 / 弱気かつ下落',
      'dash.chartMentions': '言及回数 Top 10',
      'dash.chartMentionsSub': '名称 + ticker',
      'dash.chartStance': 'スタンス分布',
      'dash.chartStanceSub': '強気 / 弱気 / 中立',
      'dash.chartRets': 'リターン分布',
      'dash.chartRetsSub': '累計リターン分布（%）',
      'dash.chartSector': 'セクター言及 Top 8',
      'dash.chartSectorSub': 'セクター別',
      'dash.chartTimeline': '日次言及トレンド',
      'dash.chartTimelineSub': '言及日別',
      'dash.detail': '明細',
      'dash.thTime': '言及時刻',
      'dash.thCompany': '会社名',
      'dash.thSector': 'セクター',
      'dash.thPriceMention': '言及価格',
      'dash.thPriceNow': '現在値',
      'dash.thResult': '結果',
      'dash.thSummary': '要約',
      'dash.thLink': 'リンク',
      'dash.sources': 'ソース',
      'dash.sourcesMeta': '追跡アカウントと開示チャネル',
      'dash.gaps': 'データ欠落と注記（{n}）',
      'dash.emptyFilter': '現在の絞り込みにデータなし',
      'dash.rows0': '0 件',
      'dash.rowsShow': '{n} 件表示 · ヘッダーをクリックで並べ替え',
      'dash.win': '勝',
      'dash.lose': '負',
      'dash.original': '原文',
      'dash.noSample': 'サンプルなし',
      'dash.none': 'なし',
      'dash.chartLabelWin': '勝率 %',
      'dash.chartLabelMentions': '言及回数',
      'dash.chartLabelCount': '件数',
      'dash.chartLabelDaily': '日次言及',
      'dash.tooltipWL': '勝 {w} / 負 {l}（n={n}）',
      'dash.emptyKey': '(空)',
      'dash.footTag': '相場とボード · 投資助言ではありません',
      'dash.footWin': '勝率：強気かつ上昇 / 弱気かつ下落；中立と価格なしは除外。詳細は',
      'dash.footWinLink': '勝率ノート',
      'dash.footHome': 'ホーム',
      'dash.footNotes': 'ノート',
      'dash.footSources': 'ソース',
      'dash.footDisc': '追跡・研究用のみ。投資助言ではありません。',
      'dash.invalidLedger': '無効な ledger',
      'search.h1': '検索',
      'search.lede': 'コード・会社・ソースで絞り込み。先物・暗号の相場は未接続です。',
      'search.phEx': '例: NVDA / Serenity',
      'search.thDate': '日付',
      'search.typeHint': 'キーワードを入力…',
      'search.noResults': '結果なし',
      'sources.movedH1': 'ソースは移動しました',
      'sources.movedLede': '公開ウォッチリストはインフルエンサーへ移りました。',
      'sources.movedBtn': 'インフルエンサーへ',
      'qa.title': 'Q&A · gotempt',
      'qa.open': 'Q&Aを開く',
      'qa.close': '閉じる',
      'qa.placeholder': '勝率・銘柄言及・ニュースを質問…',
      'qa.send': '送信',
      'qa.chip.win': '勝率',
      'qa.chip.ticker': '銘柄言及',
      'qa.chip.news': '最近のニュース',
      'qa.welcome': 'ソース勝率・銘柄言及・ニュースを質問できます。回答は公開サイトデータのみ—AI売買シグナルではありません。',
      'qa.disclaimer': '投資助言ではありません。追跡・研究用のみ。',
      'qa.loading': 'サイトデータを照会中…',
      'qa.unmatched': 'サイトデータに一致しません。こちらへ：',
      'qa.link.dash': 'ダッシュボード',
      'qa.link.news': 'ニュース',
      'qa.link.inf': 'インフルエンサー',
      'qa.win.header': 'ソース勝率（表示窓）',
      'qa.win.row': '{source}：{rate}（n={n}、{wins}勝）',
      'qa.win.empty': '表示窓にスコア付き言及がありません。',
      'qa.win.one': '{source} 表示窓の勝率 {rate}（n={n}、{wins}勝 / {mentions} 言及）',
      'qa.mention.header': '{ticker} の言及',
      'qa.mention.row': '{date} · {source} · {stance} · リターン {ret}',
      'qa.mention.none': '表示窓に {ticker} の言及はありません。',
      'qa.news.header': '最近のニュース',
      'qa.price': '{ticker} 最新 {last}（{chg}）— 公開キャッシュ価格でありシグナルではありません。',
      'qa.price.na': '{ticker} のキャッシュ価格はありません。',
      'qa.help': '下のチップを使うか、「NVDA 言及」「Serenity 勝率」「ニュース」などと聞いてください。',
      'qa.about': 'gotempt は公開ソースの銘柄言及と表示窓の勝率、テーマニュースとダッシュボードを提供。無料・ログイン不要。',
      'inst.back': '← 相場に戻る',
      'inst.quotes': '相場',
      'inst.asOf': '時点',
      'inst.asOfMeta': 'クォートキャッシュ上の直近セッション',
      'inst.currency': '通貨',
      'inst.session': '直近セッション',
      'inst.chart': '日足トレンド',
      'inst.chartMeta': 'サイトのクォートキャッシュにある日次終値',
      'inst.hist': '日次履歴',
      'inst.close': '終値',
      'inst.dayChg': '当日騰落',
      'inst.high': '期間高値',
      'inst.low': '期間安値',
      'inst.relatedNews': '関連ニュース',
      'inst.recentObs': '最近の公開の見解',
      'inst.noQuote': '現在のキャッシュにこの銘柄の価格はありません。',
      'inst.noHist': '日次履歴はまだありません。',
      'inst.noNews': '現在のライブラリに関連ニュースはありません。',
      'inst.noObs': '表示期間にこの銘柄の公開の見解はありません。',
      'inst.noSession': '{date} の終値はありません。直近セッションを表示します。',
      'inst.sessionPick': '{date} のセッションを表示しています。',
      'inst.latest': '最新を見る',
      'inst.context.us': '米株の相場スナップショット。数値はサイトのクォートキャッシュに基づきます。参考情報であり投資助言ではありません。',
      'inst.context.ashare': 'A株の相場スナップショット。数値はサイトのクォートキャッシュに基づきます。参考情報であり投資助言ではありません。',
      'inst.context.pm': '貴金属 / エネルギー相場のスナップショット。数値はサイトのクォートキャッシュに基づきます。参考情報であり投資助言ではありません。',
      'inst.context.crypto': '暗号資産の相場スナップショット。数値はサイトのクォートキャッシュに基づきます。参考情報であり投資助言ではありません。',
      'inst.context.index': '主要株価指数のスナップショット。数値は公開ソースの日次終値です。参考情報であり投資助言ではありません。',
      'inst.context.other': '銘柄の相場スナップショット。数値はサイトのクォートキャッシュに基づきます。参考情報であり投資助言ではありません。',
      'inst.dirTitle': '市場相場',
      'inst.dirLede': '銘柄を開いて最新値、騰落率、日次履歴を確認できます。',
      'inst.dirAll': 'キャッシュ済みの全相場',
      'seo.instDirTitle': '市場相場 · gotempt',
      'seo.instDirDesc': 'gotempt の米株、A株、世界の株価指数、金、原油、ビットコインなどの日次相場と履歴。投資助言ではありません。',
      'load.fail': '読み込み失敗'
    }
  };

  var SECTOR_LABELS = {
    "AI云/Neocloud": { en: "AI cloud / Neocloud", it: "AI cloud / Neocloud", de: "AI-Cloud / Neocloud", ja: "AIクラウド/Neocloud" },
    "AI安全/网安": { en: "AI security / cybersecurity", it: "Sicurezza AI / cyber", de: "AI-Sicherheit / Cyber", ja: "AIセキュリティ/サイバー" },
    "AI算力基础设施": { en: "AI compute infrastructure", it: "Infrastruttura AI compute", de: "AI-Compute-Infrastruktur", ja: "AI演算インフラ" },
    "AI软件/小盘动量": { en: "AI software / small-cap momentum", it: "Software AI / momentum small-cap", de: "AI-Software / Small-Cap-Momentum", ja: "AIソフト/小型株モメンタム" },
    "IT外包": { en: "IT outsourcing", it: "Outsourcing IT", de: "IT-Outsourcing", ja: "ITアウトソーシング" },
    "InP衬底": { en: "InP substrates", it: "Substrati InP", de: "InP-Substrate", ja: "InP基板" },
    "PC/服务器": { en: "PC / servers", it: "PC / server", de: "PC / Server", ja: "PC/サーバー" },
    "PCB": { en: "PCB", it: "PCB", de: "PCB", ja: "PCB" },
    "SPAC(拟合并Agility)": { en: "SPAC (proposed Agility merger)", it: "SPAC (fusione Agility proposta)", de: "SPAC (geplante Agility-Fusion)", ja: "SPAC（Agility合併予定）" },
    "SaaS": { en: "SaaS", it: "SaaS", de: "SaaS", ja: "SaaS" },
    "云/搜索/AI": { en: "Cloud / search / AI", it: "Cloud / search / AI", de: "Cloud / Suche / AI", ja: "クラウド/検索/AI" },
    "云/超大规模算力": { en: "Cloud / hyperscale compute", it: "Cloud / hyperscale", de: "Cloud / Hyperscale", ja: "クラウド/ハイパースケール" },
    "云/软件": { en: "Cloud / software", it: "Cloud / software", de: "Cloud / Software", ja: "クラウド/ソフト" },
    "互联网/AI": { en: "Internet / AI", it: "Internet / AI", de: "Internet / AI", ja: "インターネット/AI" },
    "互联网/云": { en: "Internet / cloud", it: "Internet / cloud", de: "Internet / Cloud", ja: "インターネット/クラウド" },
    "人形机器人(拟上市)": { en: "Humanoid robots (pre-IPO)", it: "Robot umanoidi (pre-IPO)", de: "Humanoide (pre-IPO)", ja: "人型ロボット（上場予定）" },
    "企业软件/云": { en: "Enterprise software / cloud", it: "Software enterprise / cloud", de: "Enterprise-Software / Cloud", ja: "企業ソフト/クラウド" },
    "传媒/AI影视": { en: "Media / AI film & TV", it: "Media / film AI", de: "Medien / AI Film & TV", ja: "メディア/AI映像" },
    "住宅建筑": { en: "Residential construction", it: "Edilizia residenziale", de: "Wohnungsbau", ja: "住宅建設" },
    "信息/法律服务": { en: "Info / legal services", it: "Info / servizi legali", de: "Info / Rechtsdienste", ja: "情報/法律サービス" },
    "债券ETF": { en: "Bond ETF", it: "ETF obbligazionari", de: "Anleihen-ETF", ja: "債券ETF" },
    "光互连/激光": { en: "Optical interconnect / lasers", it: "Interconnessione ottica / laser", de: "Optische Interconnects / Laser", ja: "光インターコネクト/レーザー" },
    "光子/激光器": { en: "Photonics / lasers", it: "Fotonica / laser", de: "Photonik / Laser", ja: "フォトニクス/レーザー" },
    "光模块/激光器": { en: "Optical modules / lasers", it: "Moduli ottici / laser", de: "Optikmodule / Laser", ja: "光モジュール/レーザー" },
    "光通信/激光器": { en: "Optical comms / lasers", it: "Comunicazioni ottiche / laser", de: "Optische Kommunikation / Laser", ja: "光通信/レーザー" },
    "创意软件": { en: "Creative software", it: "Software creativo", de: "Kreativsoftware", ja: "クリエイティブソフト" },
    "加密": { en: "Crypto", it: "Crypto", de: "Krypto", ja: "暗号資産" },
    "半导体": { en: "Semiconductors", it: "Semiconduttori", de: "Halbleiter", ja: "半導体" },
    "半导体/AI算力": { en: "Semiconductors / AI compute", it: "Semiconduttori / AI compute", de: "Halbleiter / AI-Compute", ja: "半導体/AI演算" },
    "半导体ETF": { en: "Semiconductor ETF", it: "ETF semiconduttori", de: "Halbleiter-ETF", ja: "半導体ETF" },
    "半导体存储": { en: "Semiconductor memory", it: "Memoria semiconduttori", de: "Halbleiterspeicher", ja: "半導体メモリ" },
    "存储/HBM": { en: "Memory / HBM", it: "Memoria / HBM", de: "Speicher / HBM", ja: "メモリ/HBM" },
    "存储/内存": { en: "Memory / DRAM", it: "Memoria / DRAM", de: "Speicher / DRAM", ja: "メモリ/DRAM" },
    "宏观/固收": { en: "Macro / fixed income", it: "Macro / reddito fisso", de: "Makro / Fixed Income", ja: "マクロ/債券" },
    "客服/BPO": { en: "Customer service / BPO", it: "Customer care / BPO", de: "Kundenservice / BPO", ja: "カスタマー/BPO" },
    "家电/并购": { en: "Appliances / M&A", it: "Elettrodomestici / M&A", de: "Haushaltsgeräte / M&A", ja: "家電/M&A" },
    "宽基ETF": { en: "Broad-market ETF", it: "ETF mercato ampio", de: "Breitmarkt-ETF", ja: "広義ETF" },
    "小盘HR科技/动量": { en: "Small-cap HR tech / momentum", it: "HR tech small-cap / momentum", de: "Small-Cap HR-Tech / Momentum", ja: "小型株HRテック/モメンタム" },
    "小盘制造/动量": { en: "Small-cap manufacturing / momentum", it: "Manifattura small-cap / momentum", de: "Small-Cap Fertigung / Momentum", ja: "小型株製造/モメンタム" },
    "小盘动量": { en: "Small-cap momentum", it: "Momentum small-cap", de: "Small-Cap-Momentum", ja: "小型株モメンタム" },
    "小盘动量/生物": { en: "Small-cap momentum / biotech", it: "Momentum small-cap / biotech", de: "Small-Cap-Momentum / Biotech", ja: "小型株モメンタム/バイオ" },
    "小盘动量/电商直播": { en: "Small-cap momentum / livestream e-comm", it: "Momentum small-cap / live e-comm", de: "Small-Cap-Momentum / Live-E-Comm", ja: "小型株モメンタム/ライブEC" },
    "小盘医药/动量": { en: "Small-cap pharma / momentum", it: "Pharma small-cap / momentum", de: "Small-Cap Pharma / Momentum", ja: "小型株医薬/モメンタム" },
    "小盘指数ETF": { en: "Small-cap index ETF", it: "ETF small-cap", de: "Small-Cap-Index-ETF", ja: "小型株指数ETF" },
    "小盘生物/动量": { en: "Small-cap biotech / momentum", it: "Biotech small-cap / momentum", de: "Small-Cap Biotech / Momentum", ja: "小型株バイオ/モメンタム" },
    "小盘科技/动量": { en: "Small-cap tech / momentum", it: "Tech small-cap / momentum", de: "Small-Cap Tech / Momentum", ja: "小型株テック/モメンタム" },
    "小盘能源服务/动量": { en: "Small-cap energy services / momentum", it: "Energy service small-cap / momentum", de: "Small-Cap Energiedienste / Momentum", ja: "小型株エネルギー/モメンタム" },
    "建站/创意": { en: "Website builders / creative", it: "Builder siti / creativo", de: "Website-Builder / Kreativ", ja: "サイト構築/クリエイティブ" },
    "显示面板/光互连(CPO)": { en: "Display panels / optical interconnect (CPO)", it: "Display / interconnect ottico (CPO)", de: "Displays / opt. Interconnect (CPO)", ja: "ディスプレイ/光インターコネクト(CPO)" },
    "晶圆代工": { en: "Foundry", it: "Fonderia (semiconductor)", de: "Foundry", ja: "ファウンドリ" },
    "比特币股票": { en: "Bitcoin equities", it: "Azioni Bitcoin", de: "Bitcoin-Aktien", ja: "ビットコイン株" },
    "比特币财资/优先股": { en: "Bitcoin treasury / preferreds", it: "Tesoreria Bitcoin / preferred", de: "Bitcoin-Treasury / Preferreds", ja: "ビットコイン財務/優先株" },
    "比特币财资/软件": { en: "Bitcoin treasury / software", it: "Tesoreria Bitcoin / software", de: "Bitcoin-Treasury / Software", ja: "ビットコイン財務/ソフト" },
    "法律/信息": { en: "Legal / information", it: "Legale / informazione", de: "Recht / Information", ja: "法律/情報" },
    "消费必需品": { en: "Consumer staples", it: "Beni di prima necessità", de: "Basiskonsumgüter", ja: "生活必需品" },
    "消费服饰": { en: "Apparel / fashion", it: "Abbigliamento", de: "Bekleidung", ja: "アパレル" },
    "消费电子": { en: "Consumer electronics", it: "Elettronica di consumo", de: "Unterhaltungselektronik", ja: "家電・ガジェット" },
    "生物科技/动量": { en: "Biotech / momentum", it: "Biotech / momentum", de: "Biotech / Momentum", ja: "バイオ/モメンタム" },
    "电动车": { en: "EVs", it: "Auto elettriche", de: "E-Autos", ja: "EV" },
    "电动车/AI": { en: "EVs / AI", it: "EV / AI", de: "E-Autos / AI", ja: "EV/AI" },
    "电动车/人形机器人": { en: "EVs / humanoid robots", it: "EV / robot umanoidi", de: "E-Autos / Humanoide", ja: "EV/人型ロボット" },
    "电商": { en: "E-commerce", it: "E-commerce", de: "E-Commerce", ja: "EC" },
    "电子/三季报": { en: "Electronics / Q3 earnings", it: "Elettronica / utili Q3", de: "Elektronik / Q3-Ergebnisse", ja: "電子/第3四半期決算" },
    "白银矿企": { en: "Silver miners", it: "Minatori argento", de: "Silberminen", ja: "銀鉱山" },
    "研究咨询": { en: "Research / consulting", it: "Ricerca / consulenza", de: "Research / Beratung", ja: "リサーチ/コンサル" },
    "科技/云": { en: "Tech / cloud", it: "Tech / cloud", de: "Tech / Cloud", ja: "テック/クラウド" },
    "移动医疗/动量": { en: "Mobile health / momentum", it: "Mobile health / momentum", de: "Mobile Health / Momentum", ja: "モバイルヘルス/モメンタム" },
    "素材库": { en: "Stock media libraries", it: "Librerie media", de: "Medienbibliotheken", ja: "素材ライブラリ" },
    "贵金属": { en: "Precious metals", it: "Metalli preziosi", de: "Edelmetalle", ja: "貴金属" },
    "贵金属/宏观": { en: "Precious metals / macro", it: "Metalli preziosi / macro", de: "Edelmetalle / Makro", ja: "貴金属/マクロ" },
    "软件/云": { en: "Software / cloud", it: "Software / cloud", de: "Software / Cloud", ja: "ソフト/クラウド" },
    "银矿": { en: "Silver mining", it: "Miniere d'argento", de: "Silberbergbau", ja: "銀鉱山" },
    "餐饮零售": { en: "Restaurants / retail", it: "Ristorazione / retail", de: "Gastronomie / Einzelhandel", ja: "外食/小売" },
  };


  function sectorLabel(zh) {
    if (!zh) return '';
    var lang = getLang();
    if (lang === 'zh') return zh;
    var row = SECTOR_LABELS[zh];
    if (!row) return zh;
    return row[lang] || row.en || zh;
  }

  /** Primary company name for current language: ZH primary on zh; EN (or ticker) otherwise. */
  function companyPrimary(m) {
    if (!m) return '';
    var zh = m.company_zh || '';
    var en = m.company || '';
    var lang = getLang();
    if (lang === 'zh') return zh || en || m.ticker || '';
    return en || zh || m.ticker || '';
  }

  /** Secondary bilingual companion: EN under ZH on zh; empty on non-zh (English-only). */
  function companySecondary(m) {
    if (!m) return '';
    var lang = getLang();
    if (lang !== 'zh') return '';
    var zh = m.company_zh || '';
    var en = m.company || '';
    if (en && en !== zh) return en;
    return '';
  }

  /** HTML for company cell: co-zh / co-en spans respecting language. */
  function companyCellHtml(m, escFn) {
    var esc = escFn || function (s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
      });
    };
    var primary = companyPrimary(m);
    var secondary = companySecondary(m);
    var lang = getLang();
    if (lang === 'zh') {
      var h = '<span class="co-zh">' + esc(primary) + '</span>';
      if (secondary) h += '<span class="co-en">' + esc(secondary) + '</span>';
      return h;
    }
    return '<span class="co-en">' + esc(primary) + '</span>';
  }


  /** Local icon map for crypto / futures (under /assets/logos/). */
  var LOCAL_TICKER_LOGO = {
    BTC: '/assets/logos/btc.svg',
    ETH: '/assets/logos/eth.svg',
    SOL: '/assets/logos/sol.svg',
    BNB: '/assets/logos/bnb.svg',
    XRP: '/assets/logos/xrp.svg',
    ADA: '/assets/logos/ada.svg',
    AVAX: '/assets/logos/avax.svg',
    DOGE: '/assets/logos/doge.svg',
    XAU: '/assets/logos/xau.svg',
    XAG: '/assets/logos/xag.svg',
    GC: '/assets/logos/gc.svg',
    SI: '/assets/logos/si.svg',
    PL: '/assets/logos/pl.svg',
    PA: '/assets/logos/pa.svg',
    HG: '/assets/logos/hg.svg',
    CL: '/assets/logos/cl.svg'
  };

  /** Cached equity logos (FMP PNGs mirrored under /assets/logos/eq/). */
  var EQUITY_LOCAL_LOGO = {
    '000001.SZ': '/assets/logos/eq/000001_SZ.png',
    '000002.SZ': '/assets/logos/eq/000002_SZ.png',
    '000568.SZ': '/assets/logos/eq/000568_SZ.png',
    '000592.SZ': '/assets/logos/eq/000592_SZ.png',
    '000823.SZ': '/assets/logos/eq/000823_SZ.png',
    '000858.SZ': '/assets/logos/eq/000858_SZ.png',
    '000995.SZ': '/assets/logos/eq/000995_SZ.png',
    '001219.SZ': '/assets/logos/eq/001219_SZ.png',
    '001309.SZ': '/assets/logos/eq/001309_SZ.png',
    '001318.SZ': '/assets/logos/eq/001318_SZ.png',
    '002086.SZ': '/assets/logos/eq/002086_SZ.png',
    '002097.SZ': '/assets/logos/eq/002097_SZ.png',
    '002185.SZ': '/assets/logos/eq/002185_SZ.png',
    '002223.SZ': '/assets/logos/eq/002223_SZ.png',
    '002300.SZ': '/assets/logos/eq/002300_SZ.png',
    '002307.SZ': '/assets/logos/eq/002307_SZ.png',
    '002317.SZ': '/assets/logos/eq/002317_SZ.png',
    '002343.SZ': '/assets/logos/eq/002343_SZ.png',
    '002354.SZ': '/assets/logos/eq/002354_SZ.png',
    '002368.SZ': '/assets/logos/eq/002368_SZ.png',
    '002376.SZ': '/assets/logos/eq/002376_SZ.png',
    '002415.SZ': '/assets/logos/eq/002415_SZ.png',
    '002428.SZ': '/assets/logos/eq/002428_SZ.png',
    '002436.SZ': '/assets/logos/eq/002436_SZ.png',
    '002594.SZ': '/assets/logos/eq/002594_SZ.png',
    '002860.SZ': '/assets/logos/eq/002860_SZ.png',
    '002889.SZ': '/assets/logos/eq/002889_SZ.png',
    '0700.HK': '/assets/logos/eq/0700_HK.png',
    '300015.SZ': '/assets/logos/eq/300015_SZ.png',
    '300059.SZ': '/assets/logos/eq/300059_SZ.png',
    '300122.SZ': '/assets/logos/eq/300122_SZ.png',
    '300124.SZ': '/assets/logos/eq/300124_SZ.png',
    '300199.SZ': '/assets/logos/eq/300199_SZ.png',
    '300255.SZ': '/assets/logos/eq/300255_SZ.png',
    '300308.SZ': '/assets/logos/eq/300308_SZ.png',
    '300369.SZ': '/assets/logos/eq/300369_SZ.png',
    '300383.SZ': '/assets/logos/eq/300383_SZ.png',
    '300442.SZ': '/assets/logos/eq/300442_SZ.png',
    '300494.SZ': '/assets/logos/eq/300494_SZ.png',
    '300502.SZ': '/assets/logos/eq/300502_SZ.png',
    '300633.SZ': '/assets/logos/eq/300633_SZ.png',
    '300750.SZ': '/assets/logos/eq/300750_SZ.png',
    '600030.SS': '/assets/logos/eq/600030_SS.png',
    '600036.SS': '/assets/logos/eq/600036_SS.png',
    '600258.SS': '/assets/logos/eq/600258_SS.png',
    '600276.SS': '/assets/logos/eq/600276_SS.png',
    '600330.SS': '/assets/logos/eq/600330_SS.png',
    '600519.SS': '/assets/logos/eq/600519_SS.png',
    '600698.SS': '/assets/logos/eq/600698_SS.png',
    '600754.SS': '/assets/logos/eq/600754_SS.png',
    '600802.SS': '/assets/logos/eq/600802_SS.png',
    '601012.SS': '/assets/logos/eq/601012_SS.png',
    '601166.SS': '/assets/logos/eq/601166_SS.png',
    '601188.SS': '/assets/logos/eq/601188_SS.png',
    '601288.SS': '/assets/logos/eq/601288_SS.png',
    '601318.SS': '/assets/logos/eq/601318_SS.png',
    '601328.SS': '/assets/logos/eq/601328_SS.png',
    '601398.SS': '/assets/logos/eq/601398_SS.png',
    '601899.SS': '/assets/logos/eq/601899_SS.png',
    '601939.SS': '/assets/logos/eq/601939_SS.png',
    '603089.SS': '/assets/logos/eq/603089_SS.png',
    '603258.SS': '/assets/logos/eq/603258_SS.png',
    '603278.SS': '/assets/logos/eq/603278_SS.png',
    '603533.SS': '/assets/logos/eq/603533_SS.png',
    '605058.SS': '/assets/logos/eq/605058_SS.png',
    '688008.SS': '/assets/logos/eq/688008_SS.png',
    '688235.SS': '/assets/logos/eq/688235_SS.png',
    'AAOI': '/assets/logos/eq/AAOI.png',
    'AAPL': '/assets/logos/eq/AAPL.png',
    'AIXI': '/assets/logos/eq/AIXI.png',
    'AMD': '/assets/logos/eq/AMD.png',
    'AMZN': '/assets/logos/eq/AMZN.png',
    'AVGO': '/assets/logos/eq/AVGO.png',
    'AXTI': '/assets/logos/eq/AXTI.png',
    'BABA': '/assets/logos/eq/BABA.png',
    'BURU': '/assets/logos/eq/BURU.png',
    'CBRS': '/assets/logos/eq/CBRS.png',
    'CCXI': '/assets/logos/eq/CCXI.png',
    'CDE': '/assets/logos/eq/CDE.png',
    'CLRO': '/assets/logos/eq/CLRO.png',
    'COHR': '/assets/logos/eq/COHR.png',
    'CRWV': '/assets/logos/eq/CRWV.png',
    'DELL': '/assets/logos/eq/DELL.png',
    'GOOG': '/assets/logos/eq/GOOG.png',
    'GOOGL': '/assets/logos/eq/GOOGL.png',
    'HL': '/assets/logos/eq/HL.png',
    'INTC': '/assets/logos/eq/INTC.png',
    'IREN': '/assets/logos/eq/IREN.png',
    'LITE': '/assets/logos/eq/LITE.png',
    'LLY': '/assets/logos/eq/LLY.png',
    'META': '/assets/logos/eq/META.png',
    'MRVL': '/assets/logos/eq/MRVL.png',
    'MSFT': '/assets/logos/eq/MSFT.png',
    'MSTR': '/assets/logos/eq/MSTR.png',
    'MU': '/assets/logos/eq/MU.png',
    'NBIS': '/assets/logos/eq/NBIS.png',
    'NCPL': '/assets/logos/eq/NCPL.png',
    'NKE': '/assets/logos/eq/NKE.png',
    'NVDA': '/assets/logos/eq/NVDA.png',
    'ORCL': '/assets/logos/eq/ORCL.png',
    'QQQ': '/assets/logos/eq/QQQ.png',
    'SBUX': '/assets/logos/eq/SBUX.png',
    'SKHY': '/assets/logos/eq/SKHY.png',
    'SNDK': '/assets/logos/eq/SNDK.png',
    'SPRC': '/assets/logos/eq/SPRC.png',
    'STRC': '/assets/logos/eq/STRC.png',
    'TCRT': '/assets/logos/eq/TCRT.png',
    'TLT': '/assets/logos/eq/TLT.png',
    'TSLA': '/assets/logos/eq/TSLA.png',
    'TSM': '/assets/logos/eq/TSM.png',
    'UST': '/assets/logos/eq/UST.png',
    'YMAT': '/assets/logos/eq/YMAT.png'
  };


  /**
   * Known company website domains for Clearbit logos.
   * Keys are uppercase Yahoo-style tickers (incl. .SS/.SZ/.HK).
   */
  var TICKER_LOGO_DOMAIN = {
    AAPL: 'apple.com', MSFT: 'microsoft.com', GOOGL: 'abc.xyz', GOOG: 'abc.xyz',
    AMZN: 'amazon.com', META: 'meta.com', NVDA: 'nvidia.com', TSLA: 'tesla.com',
    AMD: 'amd.com', INTC: 'intel.com', AVGO: 'broadcom.com', TSM: 'tsmc.com',
    MU: 'micron.com', SKHY: 'skhynix.com', ORCL: 'oracle.com', IBM: 'ibm.com',
    CRM: 'salesforce.com', ADBE: 'adobe.com', NFLX: 'netflix.com', DIS: 'disney.com',
    BA: 'boeing.com', NKE: 'nike.com', SBUX: 'starbucks.com', KO: 'coca-cola.com',
    PEP: 'pepsico.com', WMT: 'walmart.com', COST: 'costco.com', HD: 'homedepot.com',
    JPM: 'jpmorganchase.com', BAC: 'bankofamerica.com', GS: 'goldmansachs.com',
    V: 'visa.com', MA: 'mastercard.com', PYPL: 'paypal.com', SQ: 'block.xyz',
    UBER: 'uber.com', ABNB: 'airbnb.com', SHOP: 'shopify.com', SPOT: 'spotify.com',
    QQQ: 'invesco.com', SPY: 'ssga.com', IWM: 'ishares.com', TLT: 'ishares.com',
    SOXX: 'ishares.com', XLE: 'ssga.com', GLD: 'spdrgoldshares.com', SLV: 'ishares.com',
    MSTR: 'strategy.com', COIN: 'coinbase.com', HOOD: 'hood.com', PLTR: 'palantir.com',
    SNOW: 'snowflake.com', NET: 'cloudflare.com', DDOG: 'datadoghq.com', CRWD: 'crowdstrike.com',
    PANW: 'paloaltonetworks.com', ZS: 'zscaler.com', OKTA: 'okta.com', TWLO: 'twilio.com',
    SNAP: 'snap.com', PINS: 'pinterest.com', ROKU: 'roku.com', EA: 'ea.com',
    TTWO: 'take2games.com', RBLX: 'roblox.com', U: 'unity.com', PATH: 'uipath.com',
    AI: 'c3.ai', SMCI: 'supermicro.com', ARM: 'arm.com', ASML: 'asml.com',
    LRCX: 'lamresearch.com', AMAT: 'appliedmaterials.com', KLAC: 'kla.com',
    TXN: 'ti.com', QCOM: 'qualcomm.com', MRVL: 'marvell.com', ON: 'onsemi.com',
    ANET: 'arista.com', CSCO: 'cisco.com', ACN: 'accenture.com', NOW: 'servicenow.com',
    S: 'sentinelone.com', ESTC: 'elastic.co', MDB: 'mongodb.com', TEAM: 'atlassian.com',
    WDAY: 'workday.com', INTU: 'intuit.com', ADP: 'adp.com', PAYX: 'paychex.com',
    ISRG: 'intuitive.com', LLY: 'lilly.com', JNJ: 'jnj.com', PFE: 'pfizer.com',
    MRK: 'merck.com', ABBV: 'abbvie.com', UNH: 'unitedhealthgroup.com',
    CAT: 'caterpillar.com', DE: 'deere.com', GE: 'ge.com', HON: 'honeywell.com',
    LMT: 'lockheedmartin.com', RTX: 'rtx.com', NOC: 'northropgrumman.com',
    XOM: 'exxonmobil.com', CVX: 'chevron.com', COP: 'conocophillips.com',
    '0700.HK': 'tencent.com', '9999.HK': 'netease.com', '9988.HK': 'alibabagroup.com',
    '000001.SZ': 'bank.pingan.com', '601318.SS': 'pingan.com',
    '601398.SS': 'icbc.com.cn', '601288.SS': 'abchina.com', '601939.SS': 'ccb.com',
    '600519.SS': 'moutai.com.cn', '000858.SZ': 'wuliangye.com.cn',
    '300750.SZ': 'catl.com', '002594.SZ': 'byd.com', '601012.SS': 'longi.com',
    '300124.SZ': 'inovance.com', '002415.SZ': 'hikvision.com',
    '000568.SZ': 'lzlj.com', '600036.SS': 'cmbchina.com',
    '601166.SS': 'cib.com.cn', '000002.SZ': 'vanke.com',
    '600276.SS': 'hengrui.com', '300015.SZ': 'aierchina.com',
    AAOI: 'ao-inc.com', CRWV: 'coreweave.com', ASTS: 'ast-science.com',
    RKLB: 'rocketlabusa.com', JOBY: 'jobyaviation.com', LITE: 'lumentum.com',
    COHR: 'coherent.com', FN: 'fabricnet.com', CIEN: 'ciena.com',
    GILD: 'gilead.com', REGN: 'regeneron.com', VRTX: 'vrtx.com',
    TMO: 'thermofisher.com', DHR: 'danaher.com', ABT: 'abbott.com',
    AZN: 'astrazeneca.com', NVO: 'novonordisk.com',
    BABA: 'alibabagroup.com', BIDU: 'baidu.com', JD: 'jd.com', PDD: 'pinduoduo.com',
    NIO: 'nio.com', XPEV: 'xiaopeng.com', LI: 'lixiang.com',
    BURU: 'nuburu.com', GPN: 'globalpayments.com', CART: 'instacart.com',
    KMB: 'kimberly-clark.com', AG: 'firstmajestic.com', PSLV: 'sprott.com',
    /* High-freq A-share logos (ledger) — official corporate domains */
    '688836.SS': 'unitree.com',
    '300494.SZ': 'shengtian.com',
    '601188.SS': 'hljjt.com',
    '002086.SZ': 'dfhy.cc',
    '603089.SS': 'addchina.com',
    '002354.SZ': 'tianyushuke.com',
    '000592.SZ': '000592.com',
    '600802.SS': 'fjcement.com',
    '002343.SZ': 'ciwen.com.cn',
    '000823.SZ': 'gd-goworld.com',
    '002860.SZ': 'hzstarshuaier.com',
    '605058.SS': 'czaohong.com',
    '300369.SZ': 'nsfocus.com.cn',
    '300291.SZ': 'bainaqiancheng.com',
    '603258.SS': 'dianhun.cn',
    '600754.SS': 'jinjianghotels.com.cn',
    '600258.SS': 'btghotels.com',
    '001318.SZ': '6103758.com',
    '002300.SZ': 'npcable.com',
    '002376.SZ': 'snbc.cn',
    '601328.SS': 'bankcomm.com',
    '300059.SZ': 'eastmoney.com',
    '600030.SS': 'cs.ecitic.com',
    '001219.SZ': 'qdfood.com',
    '000995.SZ': 'huangtai.com.cn',
    '300255.SZ': 'hbcsbio.com',
    '300199.SZ': 'hybio.com.cn',
    '688235.SS': 'beigene.com',
    '300122.SZ': 'zhifeishengwu.com',
    '300308.SZ': 'innolight.com',
    '300502.SZ': 'eoptolink.com',
    '002185.SZ': 'ht-tech.com',
    '688008.SS': 'montage-tech.com',
    '300383.SZ': 'sinnet.com.cn',
    '300442.SZ': 'rangeidc.com',
    '300633.SZ': 'sonoscape.com.cn',
    '002223.SZ': 'yuwell.com',
    '601899.SS': 'zijinmining.com',
    '603278.SS': 'sddaye.com',
    '002097.SZ': 'sunward.com.cn',
    '002307.SZ': 'bxlq.com',
    '600698.SS': 'tyen.com.cn',
    '001309.SZ': 'twsc.com.cn',
    '002368.SZ': 'taiji.com.cn',
    '002889.SZ': 'easttop.com.cn',
    '603533.SS': 'zhangyue.com',
    '002436.SZ': 'fastprint.com.cn',
    '600330.SS': 'tdgcore.com',
    '002428.SZ': 'sino-ge.com',
    '002317.SZ': 'zspcl.com'
  };

  function tickerLogoLetter(ticker) {
    var t = String(ticker || '?').replace(/^\^/, '');
    var base = t.split('.')[0];
    if (/^\d+$/.test(base)) {
      var trimmed = base.replace(/^0+/, '');
      return (trimmed || base).slice(0, 1);
    }
    return (base || '?').slice(0, 1).toUpperCase();
  }

  function fmpSymbol(ticker) {
    var key = String(ticker || '').toUpperCase().replace(/^\^/, '');
    if (/^\d{6}$/.test(key)) {
      if (EQUITY_LOCAL_LOGO[key + '.SZ'] || TICKER_LOGO_DOMAIN[key + '.SZ']) return key + '.SZ';
      if (EQUITY_LOCAL_LOGO[key + '.SS'] || TICKER_LOGO_DOMAIN[key + '.SS']) return key + '.SS';
      return key + '.SS';
    }
    return key;
  }

  function tickerDomain(ticker) {
    var key = String(ticker || '').toUpperCase();
    var domain = TICKER_LOGO_DOMAIN[key];
    if (!domain && /^\d{6}$/.test(key)) {
      domain = TICKER_LOGO_DOMAIN[key + '.SZ'] || TICKER_LOGO_DOMAIN[key + '.SS'];
    }
    return domain || null;
  }

  /**
   * Logo candidates in order: crypto/futures local → equity local PNG →
   * FMP CDN → icon.horse(domain).
   */
  function tickerLogoCandidates(ticker) {
    if (!ticker) return [];
    var key = String(ticker).toUpperCase().replace(/^\^/, '');
    var out = [];
    var seen = {};
    function push(u) {
      if (!u || seen[u]) return;
      seen[u] = 1;
      out.push(u);
    }
    if (LOCAL_TICKER_LOGO[key]) {
      push(LOCAL_TICKER_LOGO[key]);
      return out;
    }
    var sym = fmpSymbol(key);
    if (EQUITY_LOCAL_LOGO[sym]) push(EQUITY_LOCAL_LOGO[sym]);
    if (EQUITY_LOCAL_LOGO[key]) push(EQUITY_LOCAL_LOGO[key]);
    if (/^[A-Z0-9][A-Z0-9._-]*$/.test(sym) && !/^(GC|SI|PL|PA|HG|CL|XAU|XAG)$/.test(sym)) {
      push('https://images.financialmodelingprep.com/symbol/' + encodeURIComponent(sym) + '.png');
    }
    var domain = tickerDomain(key);
    if (domain) push('https://icon.horse/icon/' + encodeURIComponent(domain));
    return out;
  }

  /** Primary logo URL (first candidate), or null. */
  function tickerLogoUrl(ticker) {
    var c = tickerLogoCandidates(ticker);
    return c.length ? c[0] : null;
  }

  /**
   * Small circular logo. Tries candidates in order onerror; then letter (unless skipFallback).
   */
  function tickerLogoHtml(ticker, opts) {
    opts = opts || {};
    var size = opts.size || 22;
    var skipFb = !!opts.skipFallback;
    var letter = opts.letter || tickerLogoLetter(ticker);
    var urls = tickerLogoCandidates(ticker);
    /* Always reserve a fixed-size slot so NAME text lines up even without a logo. */
    if (!urls.length) {
      if (skipFb) {
        return '<span class="tk-logo tk-logo-spacer" style="width:' + size + 'px;height:' + size + 'px" aria-hidden="true"></span>';
      }
      return '<span class="tk-logo tk-logo-onlyfb" style="width:' + size + 'px;height:' + size + 'px">' +
        '<span class="tk-logo-fb" aria-hidden="true">' + letter + '</span></span>';
    }
    var urlsAttr = urls.join('|').replace(/"/g, '&quot;');
    var onerr;
    if (skipFb) {
      /* Keep parent .tk-logo box (spacer) — never collapse the slot. */
      onerr = "var u=(this.dataset.urls||'').split('|'),i=+(this.dataset.i||0)+1;if(i<u.length){this.dataset.i=i;this.src=u[i];}else{this.style.display='none';if(this.parentElement)this.parentElement.classList.add('tk-logo-spacer');}";
    } else {
      onerr = "var u=(this.dataset.urls||'').split('|'),i=+(this.dataset.i||0)+1;if(i<u.length){this.dataset.i=i;this.src=u[i];}else{this.style.display='none';var f=this.nextElementSibling;if(f)f.style.display='inline-flex';}";
    }
    return '<span class="tk-logo" style="width:' + size + 'px;height:' + size + 'px">' +
      '<img src="' + urls[0] + '" alt="" width="' + size + '" height="' + size + '" loading="lazy" decoding="async" ' +
      'data-urls="' + urlsAttr + '" data-i="0" onerror="' + onerr + '" />' +
      (skipFb ? '' : '<span class="tk-logo-fb" style="display:none" aria-hidden="true">' + letter + '</span>') +
      '</span>';
  }

  /**
   * NAME cell: logo + primary (+ optional secondary bilingual line).
   * Pass row `m` with ticker/company fields, or {ticker, label} for futures/crypto.
   */
  function nameWithLogoHtml(m, opts) {
    opts = opts || {};
    m = m || {};
    var ticker = m.ticker || opts.ticker || '';
    var primary;
    var secondary = '';
    if (opts.label != null) {
      primary = opts.label;
    } else if (m.company != null || m.company_zh != null) {
      primary = companyPrimary(m);
      secondary = companySecondary(m);
    } else {
      primary = ticker;
    }
    var letterSrc = (m.company_zh || m.company || primary || ticker || '?');
    var letter = String(letterSrc).replace(/^\s+/, '').slice(0, 1);
    var logo = tickerLogoHtml(ticker, {
      size: opts.size || 22,
      letter: letter,
      skipFallback: !!opts.skipFallback
    });
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
      });
    }
    var text = '<span class="mw-name">' + esc(primary) + '</span>';
    if (secondary) text += '<div class="mw-ticker">' + esc(secondary) + '</div>';
    else if (opts.sub) text += '<div class="mw-ticker">' + esc(opts.sub) + '</div>';
    return '<div class="tk-name-cell">' + logo + '<div class="tk-name-text">' + text + '</div></div>';
  }


  function getLang() {
    try {
      var s = localStorage.getItem(LANG_KEY);
      if (LANGS.indexOf(s) >= 0) return s;
    } catch (e) {}
    return 'en';
  }

  function t(key) {
    var lang = getLang();
    var bag = I18N[lang] || I18N.zh;
    if (bag[key] != null) return bag[key];
    if (I18N.zh[key] != null) return I18N.zh[key];
    return key;
  }

  function stanceLabel(stance) {
    return t('stance.' + stance) || STANCE_LABEL_ZH[stance] || stance;
  }


  /** Show .i18n-block[data-lang] for current lang; it/de/ja fall back to en, then zh. */
  function applyI18nBlocks(root) {
    root = root || document;
    var lang = getLang();
    var all = root.querySelectorAll('.i18n-block[data-lang]');
    if (!all.length) return;
    var byParent = [];
    var map = typeof Map !== 'undefined' ? new Map() : null;
    var groups = {};
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      var p = el.parentNode;
      var key = p;
      if (map) {
        if (!map.has(p)) map.set(p, []);
        map.get(p).push(el);
      } else {
        var id = p._i18nGid || (p._i18nGid = 'g' + i);
        if (!groups[id]) groups[id] = [];
        groups[id].push(el);
      }
    }
    function activate(els) {
      var byLang = {};
      for (var j = 0; j < els.length; j++) {
        byLang[els[j].getAttribute('data-lang')] = els[j];
      }
      var pick = byLang[lang];
      if (!pick && lang !== 'zh') pick = byLang.en;
      if (!pick) pick = byLang.zh;
      for (var k = 0; k < els.length; k++) {
        if (els[k] === pick) els[k].classList.add('is-on');
        else els[k].classList.remove('is-on');
      }
    }
    if (map) {
      map.forEach(activate);
    } else {
      Object.keys(groups).forEach(function (id) { activate(groups[id]); });
    }
  }

  /** Re-entrancy guard: banner/lang listeners must not call applyI18n → dispatch → applyI18n. */
  var _i18nDispatching = false;


  function applyDocumentSeo() {
    try {
      var root = document.documentElement;
      if (!root) return;
      var lang = getLang();
      var titleKey = root.getAttribute('data-seo-title-key');
      var descKey = root.getAttribute('data-seo-desc-key');
      if (titleKey) {
        var t = tStr(titleKey);
        if (t) document.title = t;
        var ogt = document.querySelector('meta[property="og:title"]');
        if (ogt) ogt.setAttribute('content', t);
        var twt = document.querySelector('meta[name="twitter:title"]');
        if (twt) twt.setAttribute('content', t);
      }
      if (descKey) {
        var d = tStr(descKey);
        if (d) {
          var md = document.querySelector('meta[name="description"]');
          if (md) md.setAttribute('content', d);
          var ogd = document.querySelector('meta[property="og:description"]');
          if (ogd) ogd.setAttribute('content', d);
          var twd = document.querySelector('meta[name="twitter:description"]');
          if (twd) twd.setAttribute('content', d);
        }
      }
      var locMap = { en: 'en_US', zh: 'zh_CN', it: 'it_IT', de: 'de_DE', ja: 'ja_JP' };
      var ogLoc = document.querySelector('meta[property="og:locale"]');
      if (ogLoc && locMap[lang]) ogLoc.setAttribute('content', locMap[lang]);
    } catch (e) {}
  }
  function tStr(key) {
    try { return (typeof t === 'function') ? t(key) : null; } catch (e) { return null; }
  }

  function applyI18n(root, opts) {
    opts = opts || {};
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key) return;
      el.textContent = t(key);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    root.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });
    document.documentElement.setAttribute('lang', HTML_LANG[getLang()] || 'en');
    if (global.GotemptTheme && typeof global.GotemptTheme.refreshLabels === 'function') {
      global.GotemptTheme.refreshLabels();
    }
    applyI18nBlocks(root);
    applyDocumentSeo();
    // opts.silent: update labels without notifying listeners (avoids recursion).
    if (opts.silent || _i18nDispatching) return;
    _i18nDispatching = true;
    try {
      document.dispatchEvent(new CustomEvent('gotempt-langchange', { detail: { lang: getLang() } }));
    } finally {
      _i18nDispatching = false;
    }
  }

  function setLang(lang, persist) {
    if (LANGS.indexOf(lang) < 0) lang = 'en';
    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    }
    applyI18n(document);
    applyDocumentSeo();
    document.querySelectorAll('[data-lang-switch]').forEach(renderLangSwitch);
  }

  function renderLangSwitch(box) {
    if (!box) return;
    var cur = getLang();
    var opts = LANGS.map(function (code) {
      var sel = code === cur ? ' aria-selected="true"' : ' aria-selected="false"';
      return '<button type="button" role="option" class="lang-opt' + (code === cur ? ' active' : '') + '" data-lang="' + code + '"' + sel + '>' + LANG_LABEL[code] + '</button>';
    }).join('');
    box.classList.add('lang-dropdown');
    box.innerHTML =
      '<button type="button" class="lang-toggle" aria-haspopup="listbox" aria-expanded="false" title="Language">' +
        '<span class="lang-current">' + LANG_LABEL[cur] + '</span><span class="lang-caret" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="lang-menu" role="listbox" hidden>' + opts + '</div>';
    var toggle = box.querySelector('.lang-toggle');
    var menu = box.querySelector('.lang-menu');
    function close() {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      box.classList.remove('is-open');
    }
    function open() {
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      box.classList.add('is-open');
    }
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      if (menu.hidden) open(); else close();
    });
    menu.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var code = btn.getAttribute('data-lang');
        close();
        if (code && code !== getLang()) setLang(code, true);
        else renderLangSwitch(box);
      });
    });
    if (!box._langDocBound) {
      box._langDocBound = true;
      document.addEventListener('click', function (e) {
        if (!box.contains(e.target)) close();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') close();
      });
    }
  }

  function bindLang() {
    document.querySelectorAll('[data-lang-switch]').forEach(renderLangSwitch);
    applyI18n(document);
  }

  function isActiveSource(name) {
    return !!(name && (SOURCE_SLUG[name] || SOURCE_META[name]));
  }

  /** Mentions whose source is still on the current influencers roster. */
  function rosterMentions(mentions) {
    return (mentions || []).filter(function (m) { return isActiveSource(m && m.source); });
  }

  /**
   * Prefer live price_now vs price_at_mention when both exist and differ.
   * If prices are equal / missing compute, fall back to return_pct then
   * return_7d / return_3d / return_1d. Flat but priced → 0 (show 0.00%).
   * Only null (UI em dash) when truly unknown.
   */
  function effectiveReturnPct(row) {
    if (!row) return null;
    var pam = row.price_at_mention;
    var pn = row.price_now;
    var pamN = pam == null || pam === '' ? NaN : Number(pam);
    var pnN = pn == null || pn === '' ? NaN : Number(pn);
    var hasPrices = !isNaN(pamN) && !isNaN(pnN) && pamN !== 0;
    var identical = hasPrices && pamN === pnN;
    if (hasPrices && !identical) {
      var computed = ((pnN - pamN) / pamN) * 100;
      if (isFinite(computed)) return computed;
    }
    var keys = ['return_pct', 'return_7d', 'return_3d', 'return_1d'];
    for (var i = 0; i < keys.length; i++) {
      var r = row[keys[i]];
      if (r == null || r === '' || isNaN(Number(r))) continue;
      // Stamped 0 with identical prices / no later session → unknown, not a real flat.
      if (Number(r) === 0 && identical) continue;
      return Number(r);
    }
    return null;
  }

  function isWin(row) {
    if (!row || row.stance === 'neutral') return null;
    var ret = effectiveReturnPct(row);
    // Flat / ~0% is priced but not a hit or miss yet.
    if (ret == null || Math.abs(ret) < 1e-9) return null;
    if (row.stance === 'bullish') return ret > 0;
    if (row.stance === 'bearish') return ret < 0;
    return null;
  }

  function winStats(rows) {
    var scored = 0, wins = 0;
    rows.forEach(function (r) {
      var w = isWin(r);
      if (w === null) return;
      scored++;
      if (w) wins++;
    });
    return { n: scored, wins: wins, rate: scored ? wins / scored : null };
  }

  /** YYYY-MM-DD as-of from ledger meta.window_end, else max mention day, else today. */
  function ledgerAsOfDay(ledgerOrRows) {
    if (ledgerOrRows && ledgerOrRows.meta && ledgerOrRows.meta.window_end) {
      return String(ledgerOrRows.meta.window_end).slice(0, 10);
    }
    var rows = Array.isArray(ledgerOrRows) ? ledgerOrRows
      : (ledgerOrRows && ledgerOrRows.mentions) || [];
    var max = '';
    rows.forEach(function (r) {
      var d = (r.mentioned_at || '').slice(0, 10);
      if (d > max) max = d;
    });
    if (max) return max;
    var now = new Date();
    var m = now.getMonth() + 1, day = now.getDate();
    return now.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  /** Mentions with mentioned_at date >= asOfDay - days (calendar). */
  function filterMentionsByDays(rows, days, asOfDay) {
    asOfDay = (asOfDay || '').slice(0, 10);
    if (!asOfDay || !days) return rows.slice();
    var parts = asOfDay.split('-').map(Number);
    var dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    dt.setUTCDate(dt.getUTCDate() - days);
    var y = dt.getUTCFullYear();
    var m = dt.getUTCMonth() + 1;
    var d = dt.getUTCDate();
    var cutoff = y + '-' + (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d;
    return rows.filter(function (r) {
      var md = (r.mentioned_at || '').slice(0, 10);
      return md && md >= cutoff;
    });
  }

  /** Same hit definition as winStats, on mentions in the last `days` calendar days. */
  function winStatsWindow(rows, days, asOfDay) {
    return winStats(filterMentionsByDays(rows, days, asOfDay));
  }

  function fmtWinRate(ws) {
    if (!ws || ws.rate == null) return '<span class="na">—</span>';
    return '<span class="' + (ws.rate >= 0.5 ? 'pos' : 'neg') + '">' + (ws.rate * 100).toFixed(0) + '%</span>';
  }

  function fmtWinRatePlain(ws) {
    if (!ws || ws.rate == null) return '—';
    return (ws.rate * 100).toFixed(0) + '%';
  }

  var FX_NOTE = /台币|韩元|日元|港币|人民币|KRW|TWD|JPY|HKD|CNY|₩|¥/i;

  /** USD quote-sum proxy: sum(price_at_mention) excluding non-USD notes. Not trade volume. */
  function amountStats(rows) {
    var sum = 0, n = 0;
    rows.forEach(function (r) {
      var p = r.price_at_mention;
      if (p == null || isNaN(p)) return;
      if (FX_NOTE.test(r.price_note || '')) return;
      sum += Number(p);
      n++;
    });
    return { sum: sum, n: n };
  }

  function fmtUsdSum(v) {
    if (v == null || isNaN(v)) return '—';
    var n = Number(v);
    if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
    if (n >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K';
    return '$' + n.toFixed(0);
  }


  function fmtRetSpan(v) {
    if (v == null || v === '' || isNaN(Number(v))) return '<span class="na">—</span>';
    return '<span class="' + (Number(v) >= 0 ? 'pos' : 'neg') + '">' + fmtPct(v) + '</span>';
  }

  function fmtRetSpanForRow(row) {
    return fmtRetSpan(effectiveReturnPct(row));
  }

  /** Compact 1d/3d/7d + excess cells for mention rows. */
  function horizonCells(row) {
    return [1, 3, 7].map(function (h) {
      return '<td class="num">' + fmtRetSpan(row['return_' + h + 'd']) + '</td>';
    }).join('') + [1, 3, 7].map(function (h) {
      return '<td class="num">' + fmtRetSpan(row['excess_' + h + 'd']) + '</td>';
    }).join('');
  }

  function horizonHeaders(prefix) {
    prefix = prefix || '';
    var h = '';
    h += '<th class="num" data-sort="return_1d"' + (prefix ? ' data-i18n="th.ret1d"' : '') + '>1日</th>';
    h += '<th class="num" data-sort="return_3d"' + (prefix ? ' data-i18n="th.ret3d"' : '') + '>3日</th>';
    h += '<th class="num" data-sort="return_7d"' + (prefix ? ' data-i18n="th.ret7d"' : '') + '>7日</th>';
    h += '<th class="num" data-sort="excess_1d"' + (prefix ? ' data-i18n="th.xs1d"' : '') + '>超额1日</th>';
    h += '<th class="num" data-sort="excess_3d"' + (prefix ? ' data-i18n="th.xs3d"' : '') + '>超额3日</th>';
    h += '<th class="num" data-sort="excess_7d"' + (prefix ? ' data-i18n="th.xs7d"' : '') + '>超额7日</th>';
    return h;
  }

  function fmtPct(v, digits) {
    if (v == null || isNaN(v)) return '—';
    digits = digits == null ? 2 : digits;
    return (v >= 0 ? '+' : '') + Number(v).toFixed(digits) + '%';
  }

  function fmtPrice(v, cur) {
    if (v == null || isNaN(v)) return '—';
    var n = Number(v);
    if (Math.abs(n) >= 10000) return n.toLocaleString('en-US', { maximumFractionDigits: 0 });
    if (Math.abs(n) >= 1000) return n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return n.toFixed(2);
  }

  function priceEntry(prices, ticker) {
    var p = prices && prices[ticker];
    if (!p) return null;
    // Normalize quote-only catchup shape {price, asof} → price_now
    if (p.price_now == null && p.price != null) {
      return Object.assign({}, p, { price_now: Number(p.price) });
    }
    return p;
  }

  function histSeries(prices, ticker, maxPoints) {
    maxPoints = maxPoints || 22;
    var p = priceEntry(prices, ticker);
    if (!p || !p.hist) return [];
    var dates = Object.keys(p.hist).sort();
    if (dates.length > maxPoints) dates = dates.slice(dates.length - maxPoints);
    return dates.map(function (d) { return { d: d, v: Number(p.hist[d]) }; }).filter(function (x) { return isFinite(x.v); });
  }

  function sparklineSvg(prices, ticker, opts) {
    opts = opts || {};
    var series = histSeries(prices, ticker, opts.n || 22);
    if (series.length < 2) return '';
    var w = opts.w || 68, h = opts.h || 28, pad = 2;
    var vals = series.map(function (x) { return x.v; });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    var span = max - min || 1;
    var pts = vals.map(function (v, i) {
      var x = pad + (i / (vals.length - 1)) * (w - pad * 2);
      var y = pad + (1 - (v - min) / span) * (h - pad * 2);
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    var delta = vals[vals.length - 1] - vals[0];
    var cls = Math.abs(delta) < 1e-9 ? 'flat' : (delta > 0 ? 'up' : 'down');
    var stroke = cls === 'up' ? 'var(--bull)' : (cls === 'down' ? 'var(--bear)' : 'var(--muted)');
    return '<span class="sparkline ' + cls + '" title="' + series[0].d + ' → ' + series[series.length - 1].d + '">' +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true">' +
      '<polyline fill="none" stroke="' + stroke + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" points="' + pts + '"/>' +
      '</svg></span>';
  }

  /** Sparkline from a list of numeric values (oldest→newest). */
  function valuesSparklineSvg(vals, opts) {
    opts = opts || {};
    vals = (vals || []).filter(function (v) { return v != null && isFinite(Number(v)); }).map(Number);
    if (vals.length < 2) return '';
    var w = opts.w || 68, h = opts.h || 28, pad = 2;
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    var span = max - min || 1;
    var pts = vals.map(function (v, i) {
      var x = pad + (i / (vals.length - 1)) * (w - pad * 2);
      var y = pad + (1 - (v - min) / span) * (h - pad * 2);
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    var delta = vals[vals.length - 1] - vals[0];
    var cls = Math.abs(delta) < 1e-9 ? 'flat' : (delta > 0 ? 'up' : 'down');
    var stroke = cls === 'up' ? 'var(--bull)' : (cls === 'down' ? 'var(--bear)' : 'var(--muted)');
    return '<span class="sparkline ' + cls + '">' +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true">' +
      '<polyline fill="none" stroke="' + stroke + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" points="' + pts + '"/>' +
      '</svg></span>';
  }

  /**
   * Influencer sparkline for ranking tables.
   * kind='win' → rolling 7d win-rate %; kind='mentions' → cumulative mentions.
   */
  function sourceSparklineSvg(rows, kind) {
    kind = kind || 'win';
    var series = buildInfluencerTrendSeries(rows || []);
    if (!series.days || series.days.length < 2) return '';
    var vals = kind === 'mentions' ? series.cum : series.win7;
    // win7 may have nulls early — drop leading nulls, keep gaps as skip
    if (kind === 'win') {
      var cleaned = [];
      var started = false;
      for (var i = 0; i < vals.length; i++) {
        if (vals[i] == null) { if (started) continue; else continue; }
        started = true;
        cleaned.push(vals[i]);
      }
      vals = cleaned;
    }
    return valuesSparklineSvg(vals);
  }

  function dayChange(prices, ticker) {
    var p = priceEntry(prices, ticker);
    if (!p) return { last: null, chg: null };
    var hist = p.hist || {};
    var dates = Object.keys(hist).sort();
    if (dates.length >= 2) {
      var a = hist[dates[dates.length - 2]];
      var b = hist[dates[dates.length - 1]];
      return { last: b, chg: a ? ((b - a) / a) * 100 : null, date: dates[dates.length - 1] };
    }
    var last = p.price_now != null ? p.price_now : null;
    return { last: last, chg: null };
  }


  var PM_TICKERS = { XAU:1, XAG:1, GC:1, SI:1, PL:1, HG:1, CL:1, PA:1 };
  var CRYPTO_TICKERS = { BTC:1, ETH:1, SOL:1, XRP:1, BNB:1, ADA:1, DOGE:1, AVAX:1 };

  /** Stock market type: us | ashare | pm | crypto | other */
  function marketType(ticker, row) {
    var t = String(ticker || '').toUpperCase().trim();
    var note = (row && (row.price_note || '')) || '';
    var hay = t + ' ' + note;
    if (/\.SS\b|\.SZ\b|\.SH\b|人民币|CNY|A股|沪深/i.test(hay)) return 'ashare';
    if (/^\d{6}$/.test(t)) return 'ashare';
    if (PM_TICKERS[t] || /现货金|现货银|期货\/现货/.test(note)) return 'pm';
    if (CRYPTO_TICKERS[t] || (/BTC|比特币/.test(note) && !/黄金/.test(note))) return 'crypto';
    if (/\.(KS|TW|ST|PA|L|T|HK|TO|AX)$/.test(t)) return 'other';
    return 'us';
  }

  function isEquityMarket(mt) {
    return mt === 'us' || mt === 'ashare' || mt === 'other';
  }

  function latestByTicker(mentions) {
    var map = {};
    mentions.forEach(function (m) {
      var prev = map[m.ticker];
      if (!prev || (m.last_checked || m.mentioned_at || '') > (prev.last_checked || prev.mentioned_at || '')) {
        map[m.ticker] = m;
      }
    });
    return map;
  }

  var _ledgerRawPromise = null;
  var _pricesPromise = null;

  function loadLedger(base) {
    // Root-absolute URL avoids depth bugs on clean paths; base kept for API compat.
    // Ledger file may retain archive_window_days of history; UI uses display_window_days (~10).
    if (!_ledgerRawPromise) {
      _ledgerRawPromise = fetch('/data/ledger.json')
        .then(function (r) {
          if (!r.ok) throw new Error('ledger ' + r.status);
          return r.json();
        });
    }
    return _ledgerRawPromise.then(function (raw) {
      var data = {
        meta: Object.assign({}, raw.meta || {}),
        mentions: (raw.mentions || []).slice(),
        _archiveMentions: (raw.mentions || []).slice()
      };
      var we = (data.meta && data.meta.window_end) || '';
      var displayDays = (data.meta && data.meta.display_window_days) || 10;
      if (we && displayDays) {
        data.mentions = filterMentionsByDays(data.mentions, displayDays, we);
        // expose display bounds for hero / labels
        var parts = we.split('-').map(Number);
        var dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
        dt.setUTCDate(dt.getUTCDate() - displayDays);
        var y = dt.getUTCFullYear();
        var mo = dt.getUTCMonth() + 1;
        var da = dt.getUTCDate();
        data.meta.display_window_start = y + '-' + (mo < 10 ? '0' : '') + mo + '-' + (da < 10 ? '0' : '') + da;
        data.meta.display_window_end = we;
      } else {
        var ws = (data.meta && data.meta.window_start) || '';
        if (ws || we) {
          data.mentions = data.mentions.filter(function (m) {
            var d = (m.mentioned_at || '').slice(0, 10);
            if (ws && d < ws) return false;
            if (we && d > we) return false;
            return true;
          });
        }
      }
      return data;
    });
  }

  function loadPrices(base) {
    if (!_pricesPromise) {
      _pricesPromise = fetch('/data/prices_cache.json')
        .then(function (r) { return r.ok ? r.json() : {}; })
        .catch(function () { return {}; });
    }
    return _pricesPromise;
  }

  function bindDropdowns() {
    document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
      var btn = dd.querySelector('button, .nav-drop-btn');
      if (!btn || btn._bound) return;
      btn._bound = true;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = dd.classList.contains('open');
        document.querySelectorAll('.nav-dropdown.open').forEach(function (x) { x.classList.remove('open'); });
        document.querySelectorAll('.nav-flyout.open').forEach(function (x) { x.classList.remove('open'); });
        if (!open) dd.classList.add('open');
      });
    });
    document.querySelectorAll('.nav-flyout').forEach(function (fly) {
      var parent = fly.querySelector('.nav-flyout-parent');
      if (!parent || parent._flyBound) return;
      parent._flyBound = true;
      parent.addEventListener('click', function (e) {
        // Touch / narrow: toggle L2 without navigating away on first tap
        if (window.matchMedia('(hover: none), (max-width: 900px)').matches) {
          if (!fly.classList.contains('open')) {
            e.preventDefault();
            e.stopPropagation();
            document.querySelectorAll('.nav-flyout.open').forEach(function (x) {
              if (x !== fly) x.classList.remove('open');
            });
            fly.classList.add('open');
          }
          // second tap follows the link to /categories/stocks
        }
      });
    });
    document.addEventListener('click', function () {
      document.querySelectorAll('.nav-dropdown.open').forEach(function (x) { x.classList.remove('open'); });
      document.querySelectorAll('.nav-flyout.open').forEach(function (x) { x.classList.remove('open'); });
    });
  }

  function bindSearchForms() {
    document.querySelectorAll('form[data-site-search]').forEach(function (form) {
      if (form._bound) return;
      form._bound = true;
      form.addEventListener('submit', function (e) {
        var q = (form.querySelector('input[name="q"]') || {}).value || '';
        q = q.trim();
        if (!q) { e.preventDefault(); return; }
      });
    });
  }


  /* —— Floating Q&A chat (client-side, public JSON only) —— */
  var NEWS_CATALOG = [
    { href: '/news/nasdaq-futures-nvidia-doj-dec7', titleKey: 'news.nasdaqFuturesNvidiaDojDec7', date: '2026-12-07' },
    { href: '/news/btc-steadies-gold-pqc-dec7', titleKey: 'news.btcSteadiesGoldPqcDec7', date: '2026-12-07' },
    { href: '/news/week-ahead-fed-cpi-dec6', titleKey: 'news.weekAheadFedCpiDec6', date: '2026-12-06' },
    { href: '/news/btc-gold-oil-weekend-dec6', titleKey: 'news.btcGoldOilWeekendDec6', date: '2026-12-06' },
    { href: '/news/nasdaq-ai-selloff-dec5', titleKey: 'news.nasdaqAiSelloffDec5', date: '2026-12-05' },
    { href: '/news/nfp-fed-hike-dec5', titleKey: 'news.nfpFedHikeDec5', date: '2026-12-05' },
    { href: '/news/nasdaq-cyber-nvidia-dec4', titleKey: 'news.nasdaqCyberNvidiaDec4', date: '2026-12-04' },
    { href: '/news/gold-btc-oil-encryption-dec4', titleKey: 'news.goldBtcOilEncryptionDec4', date: '2026-12-04' },
    { href: '/news/week-ahead-cpi-tech-nov8', titleKey: 'news.weekAheadCpiTechNov8', date: '2026-11-08' },
    { href: '/news/gold-pboc-oil-btc-nov8', titleKey: 'news.goldPbocOilBtcNov8', date: '2026-11-08' },
    { href: '/news/nasdaq-ai-rebound-nov7', titleKey: 'news.nasdaqAiReboundNov7', date: '2026-11-07' },
    { href: '/news/nfp-gold-btc-nov7', titleKey: 'news.nfpGoldBtcNov7', date: '2026-11-07' },
    { href: '/news/nasdaq-ai-selloff-nov6', titleKey: 'news.nasdaqAiSelloffNov6', date: '2026-11-06' },
    { href: '/news/oil-btc-gold-riskoff-nov6', titleKey: 'news.oilBtcGoldRiskoffNov6', date: '2026-11-06' },
    { href: '/news/dow-midterm-blue-wave-nov5', titleKey: 'news.dowMidtermBlueWaveNov5', date: '2026-11-05' },
    { href: '/news/gold-oil-btc-post-midterms-nov5', titleKey: 'news.goldOilBtcPostMidtermsNov5', date: '2026-11-05' },
    { href: '/news/nasdaq-semis-rebound-nov4', titleKey: 'news.nasdaqSemisReboundNov4', date: '2026-11-04' },
    { href: '/news/gold-yields-btc-midterms-nov4', titleKey: 'news.goldYieldsBtcMidtermsNov4', date: '2026-11-04' },
    { href: '/news/apple-palantir-ah-reaction-nov3', titleKey: 'news.applePalantirAhNov3', date: '2026-11-03' },
    { href: '/news/oil-plunge-iran-gold-btc-nov3', titleKey: 'news.oilPlungeIranNov3', date: '2026-11-03' },
    { href: '/news/apple-palantir-week-open-nov1', titleKey: 'news.applePalantirNov1', date: '2026-11-01' },
    { href: '/news/oil-gold-btc-weekend-nov1', titleKey: 'news.oilGoldBtcNov1', date: '2026-11-01' },
    { href: '/news/china-ashare-hsi-oct31', titleKey: 'news.chinaAshareOct31', date: '2026-10-31' },
    { href: '/news/week-ahead-apple-midterms-oct31', titleKey: 'news.weekAheadAppleOct31', date: '2026-10-31' },
    { href: '/news/nasdaq-ai-selloff-oct31', titleKey: 'news.nasdaqAiSelloffOct31', date: '2026-10-31' },
    { href: '/news/gold-oil-btc-oct31', titleKey: 'news.oilGoldBtcOct31', date: '2026-10-31' },
    { href: '/news/amzn-earnings-market-oct30', titleKey: 'news.amznEarningsOct30', date: '2026-10-30' },
    { href: '/news/gold-oil-btc-oct30', titleKey: 'news.oilGoldBtcOct30', date: '2026-10-30' },
    { href: '/news/fed-hold-msft-googl-split-oct29', titleKey: 'news.fedHoldMsftGooglOct29', date: '2026-10-29' },
    { href: '/news/oil-rebound-gold-btc-fed-oct29', titleKey: 'news.oilGoldBtcOct29', date: '2026-10-29' },
    { href: '/news/fed-day-chips-earnings-oct28', titleKey: 'news.fedDayChipsOct28', date: '2026-10-28' },
    { href: '/news/gold-4060-oil-btc-fed-oct28', titleKey: 'news.gold4060OilOct28', date: '2026-10-28' },
    { href: '/news/anthropic-meta-ai-fundraising-oct27', titleKey: 'news.anthropicMetaOct27', date: '2026-10-27' },
    { href: '/news/gold-reclaim-4000-oil-btc-oct27', titleKey: 'news.gold4000OilOct27', date: '2026-10-27' },
    { href: '/news/week-open-fed-pce-earnings-oct26', titleKey: 'news.weekOpenOct26', date: '2026-10-26' },
    { href: '/news/gold-oil-spacex-btc-oct26', titleKey: 'news.goldOilSpacexOct26', date: '2026-10-26' },
    { href: '/news/fed-earnings-week-ahead-oct25', titleKey: 'news.fedWeekOct25', date: '2026-10-25' },
    { href: '/news/apple-nvidia-btc-fed-oct25', titleKey: 'news.appleNvdaBtcOct25', date: '2026-10-25' },
    { href: '/news/dow-oil-broad-selloff-oct23', titleKey: 'news.dowOilOct23', date: '2026-10-23' },
    { href: '/news/gold-sub-4000-oil-btc-oct23', titleKey: 'news.goldOilBtcOct23', date: '2026-10-23' },
    { href: '/news/nasdaq-ai-selloff-oct22', titleKey: 'news.featTitleOldOct22', date: '2026-10-22' },
    { href: '/news/oil-mid-east-btc-gold-oct22', titleKey: 'news.oilBtcOct22', date: '2026-10-22' },
    { href: '/news/nasdaq-spacex-ai-rally-oct21', titleKey: 'news.spacexOct21', date: '2026-10-21' },
    { href: '/news/meta-tesla-earnings-oct21', titleKey: 'news.metaTesla', date: '2026-10-21' },
    { href: '/news/dow-healthcare-oil-oct20', titleKey: 'news.dowOct20', date: '2026-10-20' },
    { href: '/news/oil-retreat-mideast-oct20', titleKey: 'news.oilOct20', date: '2026-10-20' },
    { href: '/news/gold-dollar-yields-oct20', titleKey: 'news.goldYld', date: '2026-10-20' },
    { href: '/news/nasdaq-ai-rebound-yields-oct19', titleKey: 'news.nasdaqOct19', date: '2026-10-19' },
    { href: '/news/semi-streak-black-monday-watch', titleKey: 'news.semi', date: '2026-10-19' },
    { href: '/news/oil-tight-riskoff-oct16', titleKey: 'news.oil', date: '2026-10-19' },
    { href: '/news/ppi-inflation-rotation', titleKey: 'news.ppi', date: '2026-10-16' },
    { href: '/news/gold-rebound-after-cpi', titleKey: 'news.gold', date: '2026-10-16' },
    { href: '/news/digest-cpo-ai', titleKey: 'news.cpo', date: '2026-10-15' },
    { href: '/news/hbm-memory-watch', titleKey: 'news.hbm', date: '2026-10-15' },
    { href: '/news/smallcap-momentum', titleKey: 'news.small', date: '2026-10-14' },
    { href: '/news/buffett-len-13g', titleKey: 'news.len', date: '2026-10-13' },
    { href: '/news/robotics-spac', titleKey: 'news.robot', date: '2026-10-12' }
  ];

  function qaEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function qaTpl(key, vars) {
    var s = t(key);
    if (!vars) return s;
    Object.keys(vars).forEach(function (k) {
      s = s.split('{' + k + '}').join(String(vars[k]));
    });
    return s;
  }

  function qaDiscHtml() {
    return '<span class="qa-disc">' + qaEsc(t('qa.disclaimer')) + '</span>';
  }

  function qaFindSource(q) {
    var lower = q.toLowerCase();
    var names = Object.keys(SOURCE_SLUG);
    var hit = null;
    names.forEach(function (name) {
      if (lower.indexOf(name.toLowerCase()) >= 0) hit = name;
      var slug = SOURCE_SLUG[name];
      if (slug && lower.indexOf(slug.replace(/-/g, ' ')) >= 0) hit = name;
      var meta = SOURCE_META[name];
      if (meta && meta.handle) {
        var h = String(meta.handle).replace(/^@/, '').toLowerCase();
        if (h && lower.indexOf(h) >= 0) hit = name;
      }
    });
    return hit;
  }

  function qaExtractTicker(q) {
    var m = q.toUpperCase().match(/\b([A-Z]{1,5}(?:\.(?:SS|SZ|SH|HK))?\b|\d{6}(?:\.(?:SS|SZ))?)/);
    if (!m) return null;
    var tkr = m[1];
    // ignore common English words mistaken as tickers
    var stop = { WIN:1, RATE:1, RATES:1, NEWS:1, WHAT:1, HOW:1, WHO:1, THE:1, AND:1, FOR:1, ASK:1, TOP:1, ALL:1, SEE:1, SHOW:1, LIST:1, HELP:1, ABOUT:1, OPEN:1, SEND:1 };
    if (stop[tkr]) return null;
    return tkr;
  }

  function qaLinksFallbackHtml() {
    return (
      '<p>' + qaEsc(t('qa.unmatched')) + '</p><ul>' +
      '<li><a href="/influencers/">' + qaEsc(t('qa.link.dash')) + '</a></li>' +
      '<li><a href="/news/">' + qaEsc(t('qa.link.news')) + '</a></li>' +
      '<li><a href="/influencers/">' + qaEsc(t('qa.link.inf')) + '</a></li>' +
      '</ul>' + qaDiscHtml()
    );
  }

  function qaAnswerWinRates(ledger, sourceName) {
    var rows = (ledger && ledger.mentions) || [];
    var by = {};
    rows.forEach(function (r) {
      if (!r.source) return;
      if (sourceName && r.source !== sourceName) return;
      (by[r.source] = by[r.source] || []).push(r);
    });
    var names = Object.keys(by);
    if (!names.length) {
      return '<p>' + qaEsc(t('qa.win.empty')) + '</p>' + qaDiscHtml();
    }
    if (sourceName) {
      var ws = winStats(by[sourceName] || []);
      var rate = fmtWinRatePlain(ws);
      var slug = SOURCE_SLUG[sourceName];
      var link = slug ? ' <a href="/influencers/' + qaEsc(slug) + '">' + qaEsc(sourceName) + '</a>' : qaEsc(sourceName);
      var msg = qaTpl('qa.win.one', {
        source: sourceName,
        rate: rate,
        n: ws.n || 0,
        wins: ws.wins || 0,
        mentions: (by[sourceName] || []).length
      });
      // replace plain source name with link once
      msg = qaEsc(msg).replace(qaEsc(sourceName), link);
      return '<p>' + msg + '</p>' + qaDiscHtml();
    }
    var ranked = names.map(function (n) {
      return { name: n, ws: winStats(by[n]), nMentions: by[n].length };
    }).filter(function (x) { return x.ws.n > 0; })
      .sort(function (a, b) {
        var ra = a.ws.rate == null ? -1 : a.ws.rate;
        var rb = b.ws.rate == null ? -1 : b.ws.rate;
        return rb - ra;
      })
      .slice(0, 8);
    if (!ranked.length) {
      return '<p>' + qaEsc(t('qa.win.empty')) + '</p>' + qaDiscHtml();
    }
    var html = '<p><strong>' + qaEsc(t('qa.win.header')) + '</strong></p><ul>';
    ranked.forEach(function (x) {
      var slug = SOURCE_SLUG[x.name];
      var label = slug
        ? '<a href="/influencers/' + qaEsc(slug) + '">' + qaEsc(x.name) + '</a>'
        : qaEsc(x.name);
      var line = qaTpl('qa.win.row', {
        source: x.name,
        rate: fmtWinRatePlain(x.ws),
        n: x.ws.n,
        wins: x.ws.wins
      });
      html += '<li>' + qaEsc(line).replace(qaEsc(x.name), label) + '</li>';
    });
    html += '</ul>' + qaDiscHtml();
    return html;
  }

  function qaAnswerMentions(ledger, ticker) {
    var rows = ((ledger && ledger.mentions) || []).filter(function (r) {
      return String(r.ticker || '').toUpperCase() === ticker;
    });
    rows.sort(function (a, b) {
      return String(b.mentioned_at || '').localeCompare(String(a.mentioned_at || ''));
    });
    if (!rows.length) {
      return '<p>' + qaEsc(qaTpl('qa.mention.none', { ticker: ticker })) + '</p>' + qaDiscHtml();
    }
    var html = '<p><strong>' + qaEsc(qaTpl('qa.mention.header', { ticker: ticker })) + '</strong></p><ul>';
    rows.slice(0, 6).forEach(function (r) {
      var date = String(r.mentioned_at || '').slice(0, 10);
      var stance = stanceLabel(r.stance);
      var ret = fmtPct(r.return_pct);
      var line = qaTpl('qa.mention.row', {
        date: date,
        source: r.source || '—',
        stance: stance,
        ret: ret
      });
      var slug = SOURCE_SLUG[r.source];
      var body = qaEsc(line);
      if (slug) {
        body = body.replace(qaEsc(r.source), '<a href="/influencers/' + qaEsc(slug) + '">' + qaEsc(r.source) + '</a>');
      }
      if (r.post_url) {
        body += ' <a href="' + qaEsc(r.post_url) + '" target="_blank" rel="noopener">↗</a>';
      }
      html += '<li>' + body + '</li>';
    });
    html += '</ul><p><a href="/influencers/">' + qaEsc(t('qa.link.dash')) + '</a> · <a href="/search?q=' + encodeURIComponent(ticker) + '">' + qaEsc(t('search.h1')) + '</a></p>';
    html += qaDiscHtml();
    return html;
  }

  function qaAnswerNews() {
    var html = '<p><strong>' + qaEsc(t('qa.news.header')) + '</strong></p><ul>';
    NEWS_CATALOG.forEach(function (n) {
      html += '<li><a href="' + qaEsc(n.href) + '">' + qaEsc(t(n.titleKey)) + '</a> <span style="color:var(--muted)">' + qaEsc(n.date) + '</span></li>';
    });
    html += '</ul><p><a href="/news/">' + qaEsc(t('qa.link.news')) + ' →</a></p>' + qaDiscHtml();
    return html;
  }

  function qaAnswerPrice(prices, ticker) {
    var dc = dayChange(prices, ticker);
    if (dc.last == null && !(prices && prices[ticker])) {
      return '<p>' + qaEsc(qaTpl('qa.price.na', { ticker: ticker })) + '</p>' + qaDiscHtml();
    }
    var last = fmtPrice(dc.last != null ? dc.last : (prices[ticker] && prices[ticker].price_now));
    var chg = dc.chg == null ? '—' : fmtPct(dc.chg);
    return '<p>' + qaEsc(qaTpl('qa.price', { ticker: ticker, last: last, chg: chg })) + '</p>' + qaDiscHtml();
  }

  function qaAnswerAbout() {
    return '<p>' + qaEsc(t('qa.about')) + '</p><p>' + qaEsc(t('qa.help')) + '</p>' + qaDiscHtml();
  }

  function qaClassify(q) {
    var s = String(q || '').trim();
    var lower = s.toLowerCase();
    var source = qaFindSource(s);
    var ticker = qaExtractTicker(s);
    var wantWin = /win\s*rate|winrate|胜率|勝率|trefferquote|tasso di successo/.test(lower);
    var wantNews = /\bnews\b|新闻|ニュース|nachrichten|notizie|headline/.test(lower);
    var wantMention = /mention|提及|言及|menzion|erwähn/.test(lower);
    var wantPrice = /price|quote|行情|价格|価格|preis|prezzo|last\b|最新价/.test(lower);
    var wantAbout = /what is|about gotempt|什么是|とは|was ist|cos'?è|help|帮助|ヘルプ|hilfe|aiuto/.test(lower);
    var wantTopTickers = /ticker mention|代码提及|銘柄言及|chip\.ticker|popular ticker|热门/.test(lower);

    if (wantAbout && !ticker && !source && !wantWin && !wantNews) return { kind: 'about' };
    if (wantNews && !ticker) return { kind: 'news' };
    if (wantWin || (source && /rate|胜|勝/.test(lower))) return { kind: 'win', source: source || null };
    if (source && !ticker && !wantMention && !wantPrice) return { kind: 'win', source: source };
    if (wantTopTickers && !ticker) return { kind: 'topTickers' };
    if (ticker && (wantMention || (!wantPrice && !wantWin))) return { kind: 'mentions', ticker: ticker };
    if (ticker && wantPrice) return { kind: 'price', ticker: ticker };
    if (ticker) return { kind: 'mentions', ticker: ticker };
    if (wantWin) return { kind: 'win', source: null };
    if (wantNews) return { kind: 'news' };
    if (wantAbout) return { kind: 'about' };
    return { kind: 'unmatched' };
  }

  function qaTopTickersHtml(ledger) {
    var counts = {};
    ((ledger && ledger.mentions) || []).forEach(function (r) {
      if (!r.ticker) return;
      counts[r.ticker] = (counts[r.ticker] || 0) + 1;
    });
    var ranked = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 8);
    if (!ranked.length) return qaLinksFallbackHtml();
    var html = '<p><strong>' + qaEsc(t('qa.chip.ticker')) + '</strong></p><ul>';
    ranked.forEach(function (tk) {
      html += '<li><a href="/search?q=' + encodeURIComponent(tk) + '">' + qaEsc(tk) + '</a> · ' + counts[tk] + '</li>';
    });
    html += '</ul>' + qaDiscHtml();
    return html;
  }

  function qaResolve(intent, ledger, prices) {
    if (intent.kind === 'win') return qaAnswerWinRates(ledger, intent.source);
    if (intent.kind === 'mentions') return qaAnswerMentions(ledger, intent.ticker);
    if (intent.kind === 'news') return qaAnswerNews();
    if (intent.kind === 'price') return qaAnswerPrice(prices, intent.ticker);
    if (intent.kind === 'about') return qaAnswerAbout();
    if (intent.kind === 'topTickers') return qaTopTickersHtml(ledger);
    return qaLinksFallbackHtml();
  }

  function initQaChat() {
    if (document.getElementById('qa-fab')) return;
    // skip ultra-minimal no-chrome pages if any; always show on main pages
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'qa-fab';
    fab.className = 'qa-fab';
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'qa-panel');
    fab.innerHTML = '?';
    fab.setAttribute('aria-label', t('qa.open'));

    var panel = document.createElement('div');
    panel.id = 'qa-panel';
    panel.className = 'qa-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', t('qa.title'));
    panel.innerHTML =
      '<div class="qa-head">' +
        '<h2 data-i18n="qa.title">' + qaEsc(t('qa.title')) + '</h2>' +
        '<button type="button" class="qa-x" data-qa-close aria-label="' + qaEsc(t('qa.close')) + '">×</button>' +
      '</div>' +
      '<div class="qa-msgs" data-qa-msgs></div>' +
      '<div class="qa-chips" data-qa-chips>' +
        '<button type="button" data-qa-chip="win rates">' + qaEsc(t('qa.chip.win')) + '</button>' +
        '<button type="button" data-qa-chip="ticker mentions">' + qaEsc(t('qa.chip.ticker')) + '</button>' +
        '<button type="button" data-qa-chip="recent news">' + qaEsc(t('qa.chip.news')) + '</button>' +
      '</div>' +
      '<form class="qa-form" data-qa-form>' +
        '<input type="text" name="q" autocomplete="off" data-i18n-placeholder="qa.placeholder" placeholder="' + qaEsc(t('qa.placeholder')) + '" />' +
        '<button type="submit" data-i18n="qa.send">' + qaEsc(t('qa.send')) + '</button>' +
      '</form>';

    document.body.appendChild(panel);
    document.body.appendChild(fab);

    var msgs = panel.querySelector('[data-qa-msgs]');
    var form = panel.querySelector('[data-qa-form]');
    var input = form.querySelector('input');
    var cache = { ledger: null, prices: null };

    function addBubble(html, who) {
      var div = document.createElement('div');
      div.className = 'qa-bubble ' + who;
      if (who === 'user') div.textContent = html;
      else div.innerHTML = html;
      msgs.appendChild(div);
      msgs.scrollTop = msgs.scrollHeight;
      return div;
    }

    function refreshChrome() {
      fab.setAttribute('aria-label', t('qa.open'));
      panel.setAttribute('aria-label', t('qa.title'));
      var h2 = panel.querySelector('.qa-head h2');
      if (h2) h2.textContent = t('qa.title');
      var closeBtn = panel.querySelector('[data-qa-close]');
      if (closeBtn) closeBtn.setAttribute('aria-label', t('qa.close'));
      input.setAttribute('placeholder', t('qa.placeholder'));
      var sendBtn = form.querySelector('button[type="submit"]');
      if (sendBtn) sendBtn.textContent = t('qa.send');
      var chips = panel.querySelectorAll('[data-qa-chip]');
      var chipKeys = ['qa.chip.win', 'qa.chip.ticker', 'qa.chip.news'];
      chips.forEach(function (btn, i) {
        if (chipKeys[i]) btn.textContent = t(chipKeys[i]);
      });
    }

    function ensureData() {
      return Promise.all([
        cache.ledger ? Promise.resolve(cache.ledger) : loadLedger().then(function (d) { cache.ledger = d; return d; }),
        cache.prices ? Promise.resolve(cache.prices) : loadPrices().then(function (d) { cache.prices = d; return d; })
      ]);
    }

    function ask(q) {
      q = String(q || '').trim();
      if (!q) return;
      addBubble(q, 'user');
      var loading = addBubble(qaEsc(t('qa.loading')), 'bot');
      var intent = qaClassify(q);
      // chips for top tickers
      if (/^ticker mentions$/i.test(q) || intent.kind === 'unmatched' && /ticker mention/i.test(q)) {
        intent = { kind: 'topTickers' };
      }
      if (/^win rates?$/i.test(q)) intent = { kind: 'win', source: null };
      if (/^recent news$/i.test(q)) intent = { kind: 'news' };

      ensureData().then(function (pair) {
        loading.innerHTML = qaResolve(intent, pair[0], pair[1]);
        msgs.scrollTop = msgs.scrollHeight;
      }).catch(function () {
        loading.innerHTML = '<p>' + qaEsc(t('load.fail')) + '</p>' + qaLinksFallbackHtml();
      });
    }

    function setOpen(open) {
      if (open) {
        panel.classList.add('open');
        fab.setAttribute('aria-expanded', 'true');
        if (!msgs.childNodes.length) {
          addBubble('<p>' + qaEsc(t('qa.welcome')) + '</p>' + qaDiscHtml(), 'bot');
        }
        setTimeout(function () { input.focus(); }, 50);
      } else {
        panel.classList.remove('open');
        fab.setAttribute('aria-expanded', 'false');
      }
    }

    fab.addEventListener('click', function () {
      setOpen(!panel.classList.contains('open'));
    });
    panel.querySelector('[data-qa-close]').addEventListener('click', function () { setOpen(false); });
    panel.querySelectorAll('[data-qa-chip]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ask(btn.getAttribute('data-qa-chip'));
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value;
      input.value = '';
      ask(q);
    });
    document.addEventListener('gotempt-langchange', function () {
      refreshChrome();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) setOpen(false);
    });
  }

  function boot() {
    bindDropdowns();
    bindSearchForms();
    bindLang();
    initQaChat();
    initWorldHeat();
    bindInstrumentRowClicks();
    if (document.getElementById('instMount')) {
      mountInstrumentPage({ mount: document.getElementById('instMount') });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // early apply from stored lang before paint if possible
  try {
    var early = localStorage.getItem(LANG_KEY);
    if (LANGS.indexOf(early) < 0) early = 'en';
    document.documentElement.setAttribute('lang', HTML_LANG[early] || 'en');
  } catch (e) {}


  var MKT_TAG_CATS = ['stocks', 'ashare', 'precious_metals', 'bitcoin'];

  /** Market-focus chip HTML for an influencer category (stocks/ashare/precious_metals/bitcoin). */
  function marketTagHtml(category, opts) {
    opts = opts || {};
    var cat = MKT_TAG_CATS.indexOf(category) >= 0 ? category : 'stocks';
    var key = 'tag.' + cat;
    var sm = opts.small ? ' tag-sm' : '';
    var label = t(key);
    return '<span class="tag-mkt tag-' + cat + sm + '" data-i18n="' + key + '">' + label + '</span>';
  }


  /** Small ticker chips (1–3). items: [{ticker,title}] or string tickers. */
  function tickerChipsHtml(items, opts) {
    opts = opts || {};
    if (!items || !items.length) return '';
    var sm = opts.small ? ' tag-sm' : '';
    return items.slice(0, 3).map(function (it) {
      var tkr = typeof it === 'string' ? it : (it && it.ticker);
      if (!tkr) return '';
      var title = (typeof it === 'object' && it.title) ? String(it.title) : '';
      var esc = title.replace(/"/g, '&quot;');
      return '<span class="tag-ticker' + sm + '" title="' + esc + '">' + tkr + '</span>';
    }).filter(Boolean).join('');
  }

  /** Top tickers for a source from ledger mentions, filled by SOURCE_META.tickers. */
  function focusTickersFor(name, mentions, n) {
    n = n || 3;
    var counts = {};
    var titles = {};
    (mentions || []).forEach(function (m) {
      if (m.source !== name || !m.ticker) return;
      counts[m.ticker] = (counts[m.ticker] || 0) + 1;
      if (!titles[m.ticker]) titles[m.ticker] = companyPrimary(m);
    });
    var ranked = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    var out = [];
    var seen = {};
    ranked.slice(0, n).forEach(function (tkr) {
      out.push({ ticker: tkr, title: titles[tkr] || '' });
      seen[tkr] = 1;
    });
    var meta = SOURCE_META[name] || {};
    (meta.tickers || []).forEach(function (it) {
      if (out.length >= n) return;
      var tkr = typeof it === 'string' ? it : it.ticker;
      if (!tkr || seen[tkr]) return;
      out.push({ ticker: tkr, title: (it && it.title) || '' });
      seen[tkr] = 1;
    });
    return out;
  }



  /** True if string has CJK ideographs (Chinese influencer display names). */
  function hasCjk(s) {
    return /[\u3400-\u9FFF\uF900-\uFAFF]/.test(String(s || ''));
  }

  /**
   * Visible SOURCE label: zh keeps Chinese roster name; non-zh uses @handle for
   * CJK names (never invent English translations). Latin names stay as-is.
   */
  function sourceDisplayName(name) {
    var meta = SOURCE_META[name] || {};
    var handle = meta.handle || '';
    if (getLang() !== 'zh' && hasCjk(name) && handle) {
      return handle.charAt(0) === '@' ? handle : ('@' + handle);
    }
    return name;
  }

  /** Short influencer intro for rank SOURCE gap: role, else clipped bio. */
  function sourceIntro(name) {
    var meta = SOURCE_META[name] || {};
    var lang = getLang();
    function clip(s, n) {
      s = String(s || '').replace(/\s+/g, ' ').trim();
      if (!s) return '';
      if (s.length <= n) return s;
      var cut = s.slice(0, n - 1);
      var sp = cut.lastIndexOf(' ');
      if (sp > n * 0.5) cut = cut.slice(0, sp);
      return cut + '\u2026';
    }
    if (lang === 'zh') {
      return meta.role || clip(meta.bio, 72) || meta.role_en || '';
    }
    /* non-zh: role_en / bio_en only — never invent EN names or leave raw CJK bio */
    if (meta.role_en) return meta.role_en;
    if (meta.bio_en) return clip(meta.bio_en, 90);
    if (meta.role && !hasCjk(meta.role)) return meta.role;
    if (meta.bio && !hasCjk(meta.bio)) return clip(meta.bio, 90);
    return '';
  }


  function sourceProfileUrl(name) {
    var meta = SOURCE_META[name] || {};
    var raw = meta.url || meta.primary_url || meta.profileUrl || meta.x || '';
    if (raw) {
      raw = String(raw).trim();
      if (/^https?:\/\//i.test(raw)) return raw;
      if (/^(x\.com|twitter\.com)\//i.test(raw)) return 'https://' + raw.replace(/^\/+/, '');
    }
    var handle = String(meta.handle || '').replace(/^@/, '').trim();
    if (handle) return 'https://x.com/' + encodeURIComponent(handle);
    return '';
  }

  /** Fuller bio for detail header aside — prefer public X bio; never invent. */
  function sourceBioFull(name) {
    var meta = SOURCE_META[name] || {};
    var bio = String(meta.bio || meta.intro || meta.x_bio || '').replace(/\s+/g, ' ').trim();
    if (bio) return bio;
    /* Fall back to existing short role/tagline so the aside is not empty. */
    return sourceIntro(name) || '';
  }

  function renderInfluencerDetailBio(name) {
    var host = document.getElementById('infBio');
    if (!host) return;
    var bio = sourceBioFull(name);
    var url = sourceProfileUrl(name);
    if (!bio && !url) {
      host.hidden = true;
      host.innerHTML = '';
      return;
    }
    host.hidden = false;
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
      });
    }
    var parts = [];
    parts.push('<p class="inf-bio-label" data-i18n="inf.bio">' + esc(t('inf.bio')) + '</p>');
    if (bio) parts.push('<p class="inf-bio-text">' + esc(bio) + '</p>');
    if (url) {
      parts.push(
        '<a class="inf-bio-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="inf-bio-x" aria-hidden="true">𝕏</span>' +
        '<span data-i18n="inf.viewOnX">' + esc(t('inf.viewOnX')) + '</span>' +
        '</a>'
      );
    }
    host.innerHTML = parts.join('');
    /* Keep left identity aligned with zh 本名 / non-zh @handle preference. */
    var meta = SOURCE_META[name] || {};
    var h1 = document.querySelector('.inf-detail-head h1');
    if (h1) {
      var tag = h1.querySelector('.tag-mkt');
      var label = sourceDisplayName(name);
      h1.textContent = '';
      h1.appendChild(document.createTextNode(label + ' '));
      if (tag) h1.appendChild(tag);
    }
    var handleEl = document.querySelector('.inf-detail-head .handle');
    if (handleEl && meta.handle) {
      var h = String(meta.handle);
      handleEl.textContent = h.charAt(0) === '@' ? h : ('@' + h);
    }
  }

  function sourceRole(name) {
    return sourceIntro(name);
  }

  function sourceAvatar(name) {
    var meta = SOURCE_META[name] || {};
    return meta.avatar || '';
  }

  function quoteSummary(row) {
    if (!row) return '';
    var lang = getLang();
    var en = row.quote_summary_en || '';
    var zh = row.quote_summary || '';
    if (lang === 'zh') return zh;
    if (en) return en;
    return zh;
  }


  function renderRankSourceCell(name) {
    var meta = SOURCE_META[name] || {};
    var slug = SOURCE_SLUG[name];
    var href = slug ? ('/influencers/' + slug) : '#';
    var avatar = meta.avatar || '';
    var intro = sourceIntro(name);
    var handle = meta.handle || '';
    var label = sourceDisplayName(name);
    var fbLetter = String(label || name || '?').replace(/^@/, '').slice(0, 1);
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
      });
    }
    var img = avatar
      ? ('<img class="rank-avatar" src="' + avatar + '" alt="" width="36" height="36" loading="lazy" decoding="async" />')
      : '<span class="rank-avatar rank-avatar-fallback" aria-hidden="true">' + fbLetter + '</span>';
    /* Intro fills SOURCE→TREND gap (role_en / bio_en for non-zh). */
    var roleHtml = intro ? ('<div class="rank-role">' + esc(intro) + '</div>') : '';
    /* Avoid duplicating @handle when it is already the primary label (non-zh CJK). */
    var showHandleSub = handle && label !== handle && label !== ('@' + String(handle).replace(/^@/, ''));
    var handleHtml = showHandleSub ? ('<div class="rank-handle">' + esc(handle) + '</div>') : '';
    var metaHtml = roleHtml ? ('<div class="rank-meta">' + roleHtml + '</div>') : '';
    return '<div class="rank-source">' + img +
      '<div class="rank-id">' +
      '<a class="rank-name-link" href="' + href + '">' + esc(label) + '</a>' +
      handleHtml +
      '</div>' + metaHtml + '</div>';
  }

  function renderInfCardHead(name, opts) {
    opts = opts || {};
    var meta = SOURCE_META[name] || {};
    var slug = SOURCE_SLUG[name];
    var href = slug ? ('/influencers/' + slug) : '#';
    var avatar = meta.avatar || '';
    var role = sourceRole(name);
    var handle = meta.handle || '';
    var label = sourceDisplayName(name);
    var fbLetter = String(label || name || '?').replace(/^@/, '').slice(0, 1);
    var img = avatar
      ? ('<img class="inf-avatar" src="' + avatar + '" alt="" width="48" height="48" loading="lazy" decoding="async" />')
      : '<span class="inf-avatar inf-avatar-fallback" aria-hidden="true">' + fbLetter + '</span>';
    var roleHtml = role ? ('<div class="role">' + role + '</div>') : '';
    var showHandleSub = handle && label !== handle && label !== ('@' + String(handle).replace(/^@/, ''));
    var handleHtml = showHandleSub ? ('<div class="handle">' + handle + '</div>') : '';
    return '<div class="inf-card-head">' + img +
      '<div class="inf-card-id">' +
      '<h3><a href="' + href + '">' + label + '</a></h3>' +
      handleHtml +
      roleHtml +
      '</div></div>';
  }

  function influencerHref(name) {
    var slug = SOURCE_SLUG[name];
    return slug ? ('/influencers/' + slug) : null;
  }

  function influencerLinkHtml(name, opts) {
    opts = opts || {};
    var href = influencerHref(name);
    var label = opts.label != null ? opts.label : sourceDisplayName(name);
    var cls = opts.className ? (' class="' + opts.className + '"') : '';
    if (!href) return String(label == null ? '' : label);
    return '<a href="' + href + '"' + cls + '>' + String(label) + '</a>';
  }

  function dashboardHrefForSource(name) {
    if (!name) return '/dashboard';
    return '/dashboard?source=' + encodeURIComponent(name);
  }

  function categoryOfSource(name) {
    var meta = SOURCE_META[name];
    return (meta && meta.category) || 'stocks';
  }


  /* ---- Influencer detail trend charts (Chart.js lazy) ---- */
  var _infChartJsPromise = null;
  var _infCharts = {};

  function loadChartJsShared() {
    if (typeof global.Chart !== 'undefined') return Promise.resolve();
    if (_infChartJsPromise) return _infChartJsPromise;
    _infChartJsPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js';
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('chart.js')); };
      document.head.appendChild(s);
    });
    return _infChartJsPromise;
  }

  function infChartColors() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      tick: dark ? '#8fa3bf' : '#64748b',
      grid: dark ? 'rgba(36,50,71,.7)' : 'rgba(148,163,184,.35)',
      border: dark ? 'rgba(36,50,71,.8)' : 'rgba(226,232,240,.9)',
      bar: dark ? 'rgba(96,165,250,.55)' : 'rgba(37,99,235,.55)',
      line: dark ? '#60a5fa' : '#2563eb',
      win: dark ? 'rgba(52,211,153,.9)' : 'rgba(5,150,105,.9)',
      ret1: dark ? 'rgba(251,191,36,.9)' : 'rgba(180,83,9,.85)',
      ret7: dark ? 'rgba(248,113,113,.85)' : 'rgba(220,38,38,.75)'
    };
  }

  function destroyInfChart(id) {
    if (_infCharts[id]) {
      try { _infCharts[id].destroy(); } catch (e) {}
      delete _infCharts[id];
    }
  }

  function dayKey(iso) {
    return (iso || '').slice(0, 10);
  }

  function enumerateDays(start, end) {
    var out = [];
    if (!start || !end) return out;
    var a = new Date(start + 'T00:00:00Z');
    var b = new Date(end + 'T00:00:00Z');
    if (isNaN(a) || isNaN(b) || a > b) return out;
    var guard = 0;
    while (a <= b && guard < 400) {
      out.push(a.toISOString().slice(0, 10));
      a.setUTCDate(a.getUTCDate() + 1);
      guard++;
    }
    return out;
  }

  function buildInfluencerTrendSeries(rows) {
    var byDay = {};
    (rows || []).forEach(function (r) {
      var d = dayKey(r.mentioned_at);
      if (!d) return;
      if (!byDay[d]) byDay[d] = [];
      byDay[d].push(r);
    });
    var keys = Object.keys(byDay).sort();
    if (!keys.length) {
      return { days: [], daily: [], cum: [], win7: [], avg1d: [], avg7d: [] };
    }
    var days = enumerateDays(keys[0], keys[keys.length - 1]);
    var daily = [];
    var cum = [];
    var win7 = [];
    var avg1d = [];
    var avg7d = [];
    var running = 0;
    var windowRows = [];
    days.forEach(function (d) {
      var list = byDay[d] || [];
      daily.push(list.length);
      running += list.length;
      cum.push(running);
      windowRows = windowRows.concat(list);
      // keep only last 7 calendar days in rolling window
      var cutoff = new Date(d + 'T00:00:00Z');
      cutoff.setUTCDate(cutoff.getUTCDate() - 6);
      var cutStr = cutoff.toISOString().slice(0, 10);
      windowRows = windowRows.filter(function (r) { return dayKey(r.mentioned_at) >= cutStr; });
      var ws = winStats(windowRows);
      win7.push(ws.rate == null ? null : +(ws.rate * 100).toFixed(1));
      function avgField(field) {
        var xs = list.map(function (r) { return r[field]; }).filter(function (v) { return v != null && !isNaN(Number(v)); }).map(Number);
        if (!xs.length) return null;
        return +(xs.reduce(function (a, b) { return a + b; }, 0) / xs.length).toFixed(2);
      }
      avg1d.push(avgField('return_1d'));
      avg7d.push(avgField('return_7d'));
    });
    return { days: days, daily: daily, cum: cum, win7: win7, avg1d: avg1d, avg7d: avg7d };
  }

  function ensureInfluencerTrendMount(host) {
    if (!host) return null;
    if (host.querySelector('[data-inf-trend]')) return host;
    host.innerHTML =
      '<div class="inf-trend" data-inf-trend>' +
        '<div class="inf-trend-grid">' +
          '<div class="inf-trend-card">' +
            '<div class="inf-trend-head"><h3 data-i18n="inf.trendMentions">Daily mentions</h3><span class="meta" data-i18n="inf.trendMeta">Mentions & performance in the display window</span></div>' +
            '<div class="inf-trend-empty" data-inf-empty hidden data-i18n="inf.trendEmpty">No mention data yet — trend chart is empty.</div>' +
            '<div class="inf-trend-box"><canvas data-inf-canvas="mentions" aria-label="Mentions trend"></canvas></div>' +
          '</div>' +
          '<div class="inf-trend-card">' +
            '<div class="inf-trend-head"><h3 data-i18n="inf.trendPerf">Performance trend</h3><span class="meta" data-i18n="inf.trendPerfMeta">Rolling win rate and average return</span></div>' +
            '<div class="inf-trend-empty" data-inf-empty-perf hidden data-i18n="inf.trendEmpty">No mention data yet — trend chart is empty.</div>' +
            '<div class="inf-trend-box"><canvas data-inf-canvas="perf" aria-label="Performance trend"></canvas></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    applyI18n(host);
    return host;
  }

  function renderInfluencerTrend(host, rows) {
    if (!host) return Promise.resolve();
    ensureInfluencerTrendMount(host);
    var series = buildInfluencerTrendSeries(rows || []);
    var emptyEls = host.querySelectorAll('[data-inf-empty], [data-inf-empty-perf]');
    var boxes = host.querySelectorAll('.inf-trend-box');
    if (!series.days.length) {
      emptyEls.forEach(function (el) { el.hidden = false; });
      boxes.forEach(function (el) { el.hidden = true; });
      destroyInfChart('inf-mentions');
      destroyInfChart('inf-perf');
      return Promise.resolve();
    }
    emptyEls.forEach(function (el) { el.hidden = true; });
    boxes.forEach(function (el) { el.hidden = false; });

    return loadChartJsShared().then(function () {
      if (typeof global.Chart === 'undefined') return;
      var Chart = global.Chart;
      var cc = infChartColors();
      Chart.defaults.color = cc.tick;
      Chart.defaults.borderColor = cc.border;
      Chart.defaults.font.family = '"Inter","PingFang SC","Noto Sans SC","Segoe UI",system-ui,sans-serif';

      var cMent = host.querySelector('[data-inf-canvas="mentions"]');
      var cPerf = host.querySelector('[data-inf-canvas="perf"]');
      destroyInfChart('inf-mentions');
      destroyInfChart('inf-perf');

      if (cMent) {
        _infCharts['inf-mentions'] = new Chart(cMent, {
          type: 'bar',
          data: {
            labels: series.days,
            datasets: [
              {
                type: 'bar',
                label: t('inf.trendLabelDaily'),
                data: series.daily,
                backgroundColor: cc.bar,
                borderRadius: 4,
                maxBarThickness: 18,
                yAxisID: 'y'
              },
              {
                type: 'line',
                label: t('inf.trendLabelCum'),
                data: series.cum,
                borderColor: cc.line,
                backgroundColor: 'transparent',
                tension: 0.25,
                pointRadius: 0,
                borderWidth: 2,
                yAxisID: 'y1'
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 12 } } },
            scales: {
              x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8, font: { size: 10 } } },
              y: { beginAtZero: true, ticks: { stepSize: 1, font: { size: 10 } }, grid: { color: cc.grid }, title: { display: false } },
              y1: { position: 'right', beginAtZero: true, grid: { drawOnChartArea: false }, ticks: { font: { size: 10 } } }
            }
          }
        });
      }

      if (cPerf) {
        _infCharts['inf-perf'] = new Chart(cPerf, {
          type: 'line',
          data: {
            labels: series.days,
            datasets: [
              {
                label: t('inf.trendWin7'),
                data: series.win7,
                borderColor: cc.win,
                backgroundColor: 'transparent',
                tension: 0.25,
                pointRadius: 0,
                borderWidth: 2,
                yAxisID: 'y'
              },
              {
                label: t('inf.trendAvg1d'),
                data: series.avg1d,
                borderColor: cc.ret1,
                backgroundColor: 'transparent',
                tension: 0.25,
                pointRadius: 0,
                borderWidth: 1.5,
                borderDash: [4, 3],
                yAxisID: 'y1',
                spanGaps: true
              },
              {
                label: t('inf.trendAvg7d'),
                data: series.avg7d,
                borderColor: cc.ret7,
                backgroundColor: 'transparent',
                tension: 0.25,
                pointRadius: 0,
                borderWidth: 1.5,
                borderDash: [2, 2],
                yAxisID: 'y1',
                spanGaps: true
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 12, font: { size: 11 } } } },
            scales: {
              x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8, font: { size: 10 } } },
              y: {
                min: 0, max: 100,
                ticks: { callback: function (v) { return v + '%'; }, font: { size: 10 } },
                grid: { color: cc.grid }
              },
              y1: {
                position: 'right',
                grid: { drawOnChartArea: false },
                ticks: { callback: function (v) { return v + '%'; }, font: { size: 10 } }
              }
            }
          }
        });
      }

      // Re-color on theme toggle without full page reload
      if (!host._infThemeBound) {
        host._infThemeBound = true;
        document.addEventListener('gotempt-themechange', function () {
          renderInfluencerTrend(host, rows);
        });
      }
    }).catch(function () { /* chart.js failed — leave empty quietly */ });
  }



  /* —— Home hero news banner carousel (v41 autoplay) —— */
  function newsIndexUrl(base) {
    var b = document.getElementById('heroBanner');
    var path = (b && b.getAttribute('data-news-index')) || '/data/news_index.json';
    if (base == null) base = '';
    return base.replace(/\/$/, '') + path;
  }

  function renderBannerSlide(item, index, active) {
    var titles = item.titles || {};
    var langs = ['zh', 'en', 'it', 'de', 'ja'];
    var blocks = langs.map(function (lang) {
      var on = lang === getLang() ? ' is-on' : '';
      var title = titles[lang] || titles.en || titles.zh || item.slug || '';
      if (item.titleKey) {
        var tk = t(item.titleKey);
        if (tk && tk !== item.titleKey) title = tk;
        if (titles[lang]) title = titles[lang];
      }
      return '<div class="i18n-block' + on + '" data-lang="' + lang + '"><h2 class="hb-title">' + qaEsc(title) + '</h2></div>';
    }).join('');
    var href = item.href || ('/news/' + item.slug);
    var cover = item.cover || '';
    var date = item.date || '';
    return '<a class="hb-slide' + (active ? ' is-active' : '') + '" href="' + qaEsc(href) + '" data-slug="' + qaEsc(item.slug || '') + '" data-index="' + index + '" aria-hidden="' + (active ? 'false' : 'true') + '">' +
      '<img class="hb-img" src="' + qaEsc(cover) + '" alt="" width="1280" height="720" loading="' + (index === 0 ? 'eager' : 'lazy') + '" decoding="async" />' +
      '<div class="hb-shade" aria-hidden="true"></div>' +
      '<div class="hb-copy">' +
      '<span class="hb-kicker">' + qaEsc(t('news.mkt')) + '</span>' +
      (date ? ('<time class="hb-date" datetime="' + qaEsc(date) + '">' + qaEsc(date) + '</time>') : '') +
      '<div class="i18n-switch">' + blocks + '</div>' +
      '<span class="hb-cta">' + qaEsc(t('hero.bannerRead')) + '</span>' +
      '</div></a>';
  }

  function initHomeBanner(opts) {
    opts = opts || {};
    var root = document.getElementById('heroBanner');
    if (!root || root._hbBound) return;
    root._hbBound = true;
    var track = document.getElementById('hbTrack') || root.querySelector('.hb-track');
    if (!track) return;
    var dots = document.getElementById('hbDots') || root.querySelector('.hb-dots');
    var prev = document.getElementById('hbPrev') || root.querySelector('.hb-prev');
    var next = document.getElementById('hbNext') || root.querySelector('.hb-next');
    var idx = 0;
    var timer = null;
    var interval = opts.interval || 4500;
    var hovering = false;
    var focused = false;

    function slides() { return Array.prototype.slice.call(track.querySelectorAll('.hb-slide')); }
    function dotEls() { return dots ? Array.prototype.slice.call(dots.querySelectorAll('.hb-dot')) : []; }
    function canAutoplay() {
      if (slides().length < 2) return false;
      if (hovering || focused) return false;
      try {
        if (document.hidden) return false;
      } catch (e) {}
      return true;
    }

    function go(n) {
      var list = slides();
      if (!list.length) return;
      idx = ((n % list.length) + list.length) % list.length;
      list.forEach(function (el, i) {
        var on = i === idx;
        el.classList.toggle('is-active', on);
        el.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
      dotEls().forEach(function (d, i) {
        d.classList.toggle('is-active', i === idx);
        d.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
    }
    function nextSlide() { go(idx + 1); }
    function prevSlide() { go(idx - 1); }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function start() {
      stop();
      if (!canAutoplay()) return;
      timer = setInterval(function () {
        if (!canAutoplay()) { stop(); return; }
        nextSlide();
      }, interval);
    }

    function bindUi() {
      if (root._hbUi) {
        // dots rebuilt — rebind dot clicks only
        if (dots && !dots._hbDots) {
          dots._hbDots = true;
          dots.addEventListener('click', onDotClick);
        }
        return;
      }
      root._hbUi = true;
      function onDotClick(e) {
        var btn = e.target.closest && e.target.closest('.hb-dot');
        if (!btn) return;
        go(parseInt(btn.getAttribute('data-index'), 10) || 0);
        start();
      }
      if (dots) {
        dots._hbDots = true;
        dots.addEventListener('click', onDotClick);
      }
      if (prev) prev.addEventListener('click', function (e) { e.preventDefault(); prevSlide(); start(); });
      if (next) next.addEventListener('click', function (e) { e.preventDefault(); nextSlide(); start(); });
      root.addEventListener('mouseenter', function () { hovering = true; stop(); });
      root.addEventListener('mouseleave', function () { hovering = false; start(); });
      root.addEventListener('focusin', function () { focused = true; stop(); });
      root.addEventListener('focusout', function (e) {
        // only resume when focus leaves the banner entirely
        var to = e.relatedTarget;
        if (to && root.contains(to)) return;
        focused = false;
        start();
      });
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) stop();
        else start();
      });
      document.addEventListener('gotempt-langchange', function () {
        applyI18n(root, { silent: true });
        applyI18nBlocks(root);
        slides().forEach(function (slide) {
          var cta = slide.querySelector('.hb-cta');
          if (cta) cta.textContent = t('hero.bannerRead');
          var k = slide.querySelector('.hb-kicker');
          if (k) k.textContent = t('news.mkt');
        });
      });
    }

    function applyItems(items) {
      items = (items || []).slice(0, 3);
      if (!items.length || !track) return;
      track.innerHTML = items.map(function (it, i) { return renderBannerSlide(it, i, i === 0); }).join('');
      if (dots) {
        dots.innerHTML = items.map(function (_, i) {
          return '<button type="button" class="hb-dot' + (i === 0 ? ' is-active' : '') + '" role="tab" aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-label="Slide ' + (i + 1) + '" data-index="' + i + '"></button>';
        }).join('');
        dots._hbDots = false;
      }
      idx = 0;
      bindUi();
      applyI18n(root, { silent: true });
      applyI18nBlocks(root);
      go(0);
      start();
    }

    bindUi();
    go(0);
    start();
    // Kick again shortly in case first paint / fetch race paused us
    setTimeout(start, 200);

    var url = newsIndexUrl(opts.base || '');
    fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('news_index ' + r.status);
      return r.json();
    }).then(function (data) {
      var items = (data && (data.carousel || data.articles)) || [];
      if (data && data.carousel && data.carousel.length) items = data.carousel;
      else items = items.slice(0, 3);
      if (items.length) applyItems(items);
      else start();
    }).catch(function () { start(); });
  }

  function bootHomeBanner() {
    if (document.getElementById('heroBanner')) initHomeBanner({});
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootHomeBanner);
  } else {
    bootHomeBanner();
  }


  /**
   * Aggregate roster mentions by ticker for the current display window.
   * Mentions count = unique people who mentioned the ticker.
   * Stance = majority of those people (latest mention per person); ties → mixed.
   */
  function aggregateTickerMentions(rows, limit) {
    limit = limit == null ? 6 : limit;
    var byTicker = {};
    (rows || []).forEach(function (m) {
      if (!m || !m.ticker || !m.source) return;
      if (!isActiveSource(m.source)) return;
      var t = m.ticker;
      if (!byTicker[t]) byTicker[t] = {};
      var prev = byTicker[t][m.source];
      if (!prev || (m.mentioned_at || '') > (prev.mentioned_at || '')) {
        byTicker[t][m.source] = m;
      }
    });
    var out = [];
    Object.keys(byTicker).forEach(function (ticker) {
      var people = byTicker[ticker];
      var names = Object.keys(people);
      var bull = 0, bear = 0, neu = 0;
      names.forEach(function (n) {
        var st = people[n].stance || 'neutral';
        if (st === 'bullish') bull++;
        else if (st === 'bearish') bear++;
        else neu++;
      });
      var stance = 'mixed';
      if (bull > bear && bull >= neu) stance = 'bullish';
      else if (bear > bull && bear >= neu) stance = 'bearish';
      else if (neu > bull && neu > bear) stance = 'neutral';
      else if (bull === bear && bull > 0) stance = 'mixed';
      else if (bull > 0) stance = 'bullish';
      else if (bear > 0) stance = 'bearish';
      else stance = 'neutral';
      names.sort(function (a, b) {
        return (people[b].mentioned_at || '').localeCompare(people[a].mentioned_at || '');
      });
      var latest = '';
      names.forEach(function (n) {
        var at = people[n].mentioned_at || '';
        if (at > latest) latest = at;
      });
      out.push({
        ticker: ticker,
        mentions: names.length,
        stance: stance,
        who: names,
        whoRows: names.map(function (n) { return people[n]; }),
        latest_at: latest,
        bull: bull,
        bear: bear,
        neutral: neu
      });
    });
    out.sort(function (a, b) {
      return (b.mentions - a.mentions) || (b.latest_at || '').localeCompare(a.latest_at || '') || a.ticker.localeCompare(b.ticker);
    });
    return limit > 0 ? out.slice(0, limit) : out;
  }

  /** Avatar stack for who-mentioned column. */
  function renderWhoAvatars(names, opts) {
    opts = opts || {};
    var max = opts.max == null ? 5 : opts.max;
    names = names || [];
    var show = names.slice(0, max);
    var extra = names.length - show.length;
    var parts = show.map(function (name) {
      var href = influencerHref(name);
      var av = sourceAvatar(name);
      var tip = sourceDisplayName(name);
      var fb = String(tip || name || '?').replace(/^@/, '').slice(0, 1);
      var inner = av
        ? ('<img class="bp-who-av" src="' + av + '" alt="" width="22" height="22" loading="lazy" decoding="async" title="' + tip.replace(/"/g, '&quot;') + '" />')
        : ('<span class="bp-who-av bp-who-fallback" title="' + tip.replace(/"/g, '&quot;') + '">' + fb + '</span>');
      if (href) return '<a href="' + href + '" title="' + tip.replace(/"/g, '&quot;') + '">' + inner + '</a>';
      return inner;
    });
    if (extra > 0) {
      var moreTips = names.slice(max).map(sourceDisplayName).join(', ');
      parts.push('<span class="bp-who-more" title="' + moreTips.replace(/"/g, '&quot;') + '">+' + extra + '</span>');
    }
    // CSS row-reverse: put first (most recent) visually leftmost by reversing DOM order
    return '<span class="bp-who-stack">' + parts.reverse().join('') + '</span>';
  }


  function instrumentHref(symbol, date) {
    var s = String(symbol || '').replace(/^\./, '');
    if (!s) return '/categories/stocks';
    var url = '/ticker/' + encodeURIComponent(s);
    if (date) url += '?date=' + encodeURIComponent(date);
    return url;
  }

  function formatSessionDate(iso, lang) {
    if (!iso) return '';
    var p = iso.split('-').map(Number);
    if (p.length < 3 || !p[0]) return iso;
    var y = p[0], m = p[1], d = p[2];
    lang = lang || getLang();
    if (lang === 'zh' || lang === 'ja') return y + '年' + m + '月' + d + '日';
    var monthsEn = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    var monthsDe = ['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sep.','Okt.','Nov.','Dez.'];
    var monthsIt = ['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
    if (lang === 'de') return d + '. ' + monthsDe[m - 1] + ' ' + y;
    if (lang === 'it') return d + ' ' + monthsIt[m - 1] + ' ' + y;
    return monthsEn[m - 1] + ' ' + d + ', ' + y;
  }

  function heatTone(chg) {
    if (chg == null || isNaN(chg)) return 'is-na';
    var a = Math.abs(Number(chg));
    if (a < 0.05) return 'is-flat';
    var dir = chg >= 0 ? 'up' : 'down';
    var lvl = a >= 1.5 ? '3' : (a >= 0.5 ? '2' : '1');
    return 'is-' + dir + '-' + lvl;
  }

  /* Squarified treemap (Bruls / squarify). items: [{size, ...}] */
  function squarify(items, x, y, w, h) {
    var out = [];
    var list = (items || []).filter(function (it) { return it && it.size > 0; }).slice();
    if (!list.length || w <= 0 || h <= 0) return out;
    var area = w * h;
    var total = 0;
    list.forEach(function (it) { total += it.size; });
    if (!total) return out;
    list.forEach(function (it) { it._a = (it.size / total) * area; });

    function worst(row, len) {
      if (!row.length || len <= 0) return Infinity;
      var s = 0, minA = Infinity, maxA = 0;
      for (var i = 0; i < row.length; i++) {
        var a = row[i]._a;
        s += a;
        if (a < minA) minA = a;
        if (a > maxA) maxA = a;
      }
      var len2 = len * len;
      return Math.max((len2 * maxA) / (s * s), (s * s) / (len2 * minA));
    }

    function layoutRow(row, rx, ry, rw, rh) {
      var s = 0;
      row.forEach(function (it) { s += it._a; });
      var horiz = rw >= rh;
      var side = s / (horiz ? rh : rw);
      var t = 0;
      row.forEach(function (it) {
        if (horiz) {
          var hh = it._a / side;
          out.push({ item: it, x: rx, y: ry + t, w: side, h: hh });
          t += hh;
        } else {
          var ww = it._a / side;
          out.push({ item: it, x: rx + t, y: ry, w: ww, h: side });
          t += ww;
        }
      });
    }

    function step(rest, rx, ry, rw, rh) {
      if (!rest.length) return;
      var horiz = rw >= rh;
      var len = horiz ? rh : rw;
      var row = [];
      while (rest.length) {
        var trial = row.concat([rest[0]]);
        if (row.length && worst(trial, len) > worst(row, len)) break;
        row = trial;
        rest.shift();
      }
      layoutRow(row, rx, ry, rw, rh);
      var used = 0;
      row.forEach(function (it) { used += it._a; });
      if (horiz) {
        var usedW = used / rh;
        step(rest, rx + usedW, ry, rw - usedW, rh);
      } else {
        var usedH = used / rw;
        step(rest, rx, ry + usedH, rw, rh - usedH);
      }
    }

    step(list, x, y, w, h);
    return out;
  }

  function whEsc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderWorldHeat(data, date) {
    var host = document.getElementById('worldHeat');
    if (!host || !data) return;
    var gap = 3;
    var w = host.clientWidth || host.offsetWidth || 0;
    var h = host.clientHeight || 236;
    if (w < 40) return;
    var indices = data.indices || [];
    var items = indices.map(function (idx) {
      var row = null;
      (idx.daily || []).forEach(function (d) {
        if (d.date === date) row = d;
      });
      return {
        size: idx.size || 1,
        idx: idx,
        row: row
      };
    });
    var rects = squarify(items, 0, 0, w, h);
    var html = '';
    rects.forEach(function (r) {
      var pad = gap / 2;
      var tw = Math.max(0, r.w - gap);
      var th = Math.max(0, r.h - gap);
      if (tw < 8 || th < 8) return;
      var idx = r.item.idx;
      var row = r.item.row;
      var chg = row ? row.chg_pct : null;
      var last = row ? row.close : null;
      var tone = heatTone(chg);
      var compact = tw < 96 || th < 62;
      var tiny = tw < 72 || th < 48;
      var country = t(idx.countryKey || ('world.' + String(idx.country || '').toLowerCase()));
      var name = t(idx.nameKey || ('idx.' + String(idx.id || '').toLowerCase()));
      if (name === idx.nameKey) name = idx.short || idx.name || idx.ticker;
      if (country === idx.countryKey) country = idx.country || '';
      var ticker = idx.ticker || String(idx.symbol || '').replace(/^\./, '');
      var href = instrumentHref(ticker, date);
      var chgTxt = chg == null ? '—' : fmtPct(chg);
      var lastTxt = last == null ? '' : fmtPrice(last);
      var labelParts = [country, name, date];
      if (chg != null) labelParts.push(chgTxt);
      if (lastTxt) labelParts.push(lastTxt);
      if (chg == null) labelParts.push(t('world.closed'));
      var cls = 'wh-tile ' + tone + (compact ? ' is-compact' : '') + (tiny ? ' is-tiny' : '');
      html += '<a class="' + cls + '" href="' + whEsc(href) + '"'
        + ' style="left:' + (r.x + pad).toFixed(2) + 'px;top:' + (r.y + pad).toFixed(2) + 'px;width:' + tw.toFixed(2) + 'px;height:' + th.toFixed(2) + 'px;"'
        + ' data-ticker="' + whEsc(ticker) + '" data-date="' + whEsc(date) + '"'
        + ' title="' + whEsc(labelParts.filter(Boolean).join(' · ')) + '"'
        + ' aria-label="' + whEsc(labelParts.filter(Boolean).join(', ')) + '">';
      html += '<span class="wh-country">' + whEsc(country) + '</span>';
      html += '<span class="wh-name">' + whEsc(name) + '</span>';
      html += '<span class="wh-chg">' + whEsc(chgTxt) + '</span>';
      if (lastTxt) html += '<span class="wh-last">' + whEsc(lastTxt) + '</span>';
      html += '</a>';
    });
    host.innerHTML = html || '<p class="na">' + whEsc(t('world.empty')) + '</p>';
    host.setAttribute('aria-label', t('sec.world') + ' · ' + formatSessionDate(date));
  }

  function updateWorldHeatChrome(data, date) {
    var sel = document.getElementById('whDate');
    var prev = document.getElementById('whPrev');
    var next = document.getElementById('whNext');
    var foot = document.getElementById('whFoot');
    var dates = (data && data.dates) || [];
    var lang = getLang();
    if (sel && sel.options.length !== dates.length) {
      sel.innerHTML = dates.map(function (d) {
        return '<option value="' + whEsc(d) + '">' + whEsc(formatSessionDate(d, lang)) + '</option>';
      }).join('');
    } else if (sel) {
      Array.prototype.forEach.call(sel.options, function (opt) {
        opt.textContent = formatSessionDate(opt.value, lang);
      });
    }
    if (sel) sel.value = date;
    var i = dates.indexOf(date);
    if (prev) prev.disabled = i <= 0;
    if (next) next.disabled = i < 0 || i >= dates.length - 1;
    if (foot) {
      var src = (data && data.source) || 'CNBC';
      var line = t('world.asof').replace('{date}', formatSessionDate(date, lang)).replace('{source}', src);
      var asEl = foot.querySelector('[data-wh-asof]');
      if (asEl) asEl.textContent = line;
    }
  }

  function initWorldHeat() {
    var host = document.getElementById('worldHeat');
    if (!host || host._whBound) return;
    host._whBound = true;
    var state = { data: null, date: null };

    function paint() {
      if (!state.data || !state.date) return;
      updateWorldHeatChrome(state.data, state.date);
      renderWorldHeat(state.data, state.date);
    }

    function setDate(d) {
      var dates = (state.data && state.data.dates) || [];
      if (!dates.length) return;
      if (dates.indexOf(d) < 0) d = dates[dates.length - 1];
      state.date = d;
      paint();
    }

    var sel = document.getElementById('whDate');
    var prev = document.getElementById('whPrev');
    var next = document.getElementById('whNext');
    if (sel) sel.addEventListener('change', function () { setDate(sel.value); });
    if (prev) prev.addEventListener('click', function () {
      var dates = (state.data && state.data.dates) || [];
      var i = dates.indexOf(state.date);
      if (i > 0) setDate(dates[i - 1]);
    });
    if (next) next.addEventListener('click', function () {
      var dates = (state.data && state.data.dates) || [];
      var i = dates.indexOf(state.date);
      if (i >= 0 && i < dates.length - 1) setDate(dates[i + 1]);
    });
    document.addEventListener('gotempt-langchange', function () {
      if (state.data) {
        // rebuild option labels
        var s = document.getElementById('whDate');
        if (s) s.innerHTML = '';
        paint();
      }
    });
    var resizeTimer = null;
    function onResize() {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(paint, 80);
    }
    window.addEventListener('resize', onResize);
    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(onResize);
      ro.observe(host);
    }

    fetch('/data/global_indices.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('global_indices ' + r.status);
        return r.json();
      })
      .then(function (data) {
        state.data = data || {};
        var dates = state.data.dates || [];
        if (!dates.length && state.data.indices) {
          var set = {};
          state.data.indices.forEach(function (idx) {
            (idx.daily || []).forEach(function (d) { if (d.date) set[d.date] = 1; });
          });
          dates = Object.keys(set).sort();
          state.data.dates = dates;
        }
        state.date = state.data.as_of && dates.indexOf(state.data.as_of) >= 0
          ? state.data.as_of
          : (dates[dates.length - 1] || '');
        paint();
      })
      .catch(function () {
        host.innerHTML = '<p class="na">' + whEsc(t('world.empty')) + '</p>';
      });
  }


  var INSTRUMENT_NAME_KEYS = {
    GC: 'name.gc', SI: 'name.si', PL: 'name.pl', PA: 'name.pa', HG: 'name.hg',
    CL: 'name.cl', XAU: 'name.xau', XAG: 'name.xag',
    BTC: 'name.btc', ETH: 'name.eth', SOL: 'name.sol', BNB: 'name.bnb',
    XRP: 'name.xrp', ADA: 'name.ada', AVAX: 'name.avax', DOGE: 'name.doge'
  };

  var INSTRUMENT_NEWS_ALIASES = {
    GC: ['gold', '黄金', '金价', '现货金', 'oro'],
    XAU: ['gold', '黄金', '金价', '现货金', 'spot gold'],
    SI: ['silver', '白银', 'argento', 'silber'],
    XAG: ['silver', '白银', 'spot silver', '现货银'],
    CL: ['crude', 'wti', 'brent', 'oil', '原油', 'petrolio'],
    BTC: ['bitcoin', '比特币', 'ビットコイン'],
    ETH: ['ethereum', '以太'],
    NVDA: ['nvidia', '英伟达'],
    AAPL: ['apple', '苹果'],
    TSLA: ['tesla', '特斯拉'],
    MSFT: ['microsoft', '微软'],
    AMZN: ['amazon', '亚马逊'],
    META: ['meta', 'facebook'],
    GOOGL: ['google', 'alphabet', '谷歌'],
    GOOG: ['google', 'alphabet', '谷歌'],
    SPX: ['s&p 500', 's&p500', 'sp500', '标普', '标普500'],
    DJI: ['dow jones', 'dow ', '道指', '道琼斯'],
    IXIC: ['nasdaq', '纳指', '纳斯达克'],
    SSEC: ['shanghai composite', '上证'],
    SZI: ['shenzhen', '深证', '深成'],
    HSI: ['hang seng', '恒生'],
    N225: ['nikkei', '日经'],
    FTSE: ['ftse'],
    GDAXI: ['dax'],
    FCHI: ['cac 40', 'cac40'],
    KS11: ['kospi'],
    NSEI: ['nifty'],
    AXJO: ['asx 200', 'asx200'],
    GSPTSE: ['tsx'],
    TWII: ['taiex', '台湾加权', '加权指数']
  };

  function instrumentUrl(symbol, date) {
    return instrumentHref(symbol, date);
  }

  function instrumentSlug(symbol) {
    return String(symbol || '').replace(/^\./, '').trim();
  }

  function parseInstrumentTicker() {
    var preset = document.documentElement.getAttribute('data-ticker') || '';
    if (preset) return instrumentSlug(preset);
    var path = (location.pathname || '').replace(/\/+$/, '');
    var m = path.match(/\/ticker\/([^/]+)$/i);
    if (m && m[1] && !/^index\.html$/i.test(m[1])) {
      try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
    }
    var q = '';
    try { q = new URLSearchParams(location.search).get('t') || ''; } catch (e2) {}
    return instrumentSlug(q);
  }

  function parseInstrumentDate() {
    try { return new URLSearchParams(location.search).get('date') || ''; } catch (e) { return ''; }
  }

  function instrumentName(ticker, row, indexRec) {
    var tkr = instrumentSlug(ticker);
    var key = INSTRUMENT_NAME_KEYS[tkr.toUpperCase()];
    if (key) return t(key);
    if (indexRec && indexRec.nameKey) {
      var n = t(indexRec.nameKey);
      if (n && n !== indexRec.nameKey) return n;
      return indexRec.short || indexRec.name || tkr;
    }
    if (row) {
      var lang = getLang();
      if (lang === 'zh') return row.company_zh || row.company || tkr;
      return row.company || row.company_zh || tkr;
    }
    return tkr;
  }

  function escInst(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function instrumentNameLinkHtml(m, opts) {
    opts = opts || {};
    m = m || {};
    var ticker = m.ticker || opts.ticker || '';
    var href = instrumentHref(ticker);
    return '<a class="mw-inst-link" href="' + escInst(href) + '">' + nameWithLogoHtml(m, opts) + '</a>';
  }

  function instrumentTickerLinkHtml(ticker) {
    var href = instrumentHref(ticker);
    return '<a class="mw-ticker-link" href="' + escInst(href) + '">' + escInst(ticker) + '</a>';
  }

  function instrumentRowOpen(ticker) {
    var href = instrumentHref(ticker);
    return '<tr class="mw-row-click" data-href="' + escInst(href) + '" tabindex="0">';
  }

  function bindInstrumentRowClicks() {
    if (document.__gotemptInstRows) return;
    document.__gotemptInstRows = true;
    document.addEventListener('click', function (e) {
      var tr = e.target.closest && e.target.closest('tr.mw-row-click[data-href]');
      if (!tr) return;
      if (e.target.closest('a,button,input,textarea,select')) return;
      var href = tr.getAttribute('data-href');
      if (href) location.href = href;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var tr = e.target.closest && e.target.closest('tr.mw-row-click[data-href]');
      if (!tr || e.target !== tr) return;
      if (e.key === ' ') e.preventDefault();
      var href = tr.getAttribute('data-href');
      if (href) location.href = href;
    });
  }

  var _indicesPromise = null;
  function loadGlobalIndices() {
    if (!_indicesPromise) {
      _indicesPromise = fetch('/data/global_indices.json')
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { return null; });
    }
    return _indicesPromise;
  }

  var _newsPromise = null;
  function loadNewsIndex() {
    if (!_newsPromise) {
      _newsPromise = fetch('/data/news_index.json')
        .then(function (r) { return r.ok ? r.json() : { articles: [] }; })
        .catch(function () { return { articles: [] }; });
    }
    return _newsPromise;
  }

  function findIndexRecord(data, ticker) {
    if (!data || !data.indices) return null;
    var raw = instrumentSlug(ticker);
    var variants = {};
    [raw, raw.toUpperCase(), raw.toLowerCase()].forEach(function (v) {
      if (v) variants[v] = 1;
    });
    for (var i = 0; i < data.indices.length; i++) {
      var idx = data.indices[i];
      var keys = [idx.ticker, idx.id, idx.symbol, instrumentSlug(idx.symbol), instrumentSlug(idx.ticker)];
      for (var j = 0; j < keys.length; j++) {
        if (keys[j] && variants[String(keys[j])] || (keys[j] && variants[String(keys[j]).toUpperCase()])) {
          return idx;
        }
      }
    }
    return null;
  }

  function resolvePriceTicker(prices, ticker) {
    if (!prices || !ticker) return ticker;
    if (prices[ticker]) return ticker;
    var up = String(ticker).toUpperCase();
    if (prices[up]) return up;
    var keys = Object.keys(prices);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].toUpperCase() === up) return keys[i];
    }
    return ticker;
  }

  function sessionQuote(entry, date) {
    if (!entry) return { last: null, chg: null, date: date || null };
    var hist = entry.hist || {};
    var dates = Object.keys(hist).sort();
    if (date && hist[date] != null) {
      var i = dates.indexOf(date);
      var last = Number(hist[date]);
      var prev = i > 0 ? Number(hist[dates[i - 1]]) : null;
      var chg = (prev && isFinite(prev)) ? ((last - prev) / prev) * 100 : null;
      return { last: last, chg: chg, date: date, fromSession: true };
    }
    if (dates.length >= 2) {
      var a = hist[dates[dates.length - 2]];
      var b = hist[dates[dates.length - 1]];
      return { last: b, chg: a ? ((b - a) / a) * 100 : null, date: dates[dates.length - 1] };
    }
    if (dates.length === 1) {
      return { last: hist[dates[0]], chg: null, date: dates[0] };
    }
    return { last: entry.price_now != null ? entry.price_now : null, chg: null, date: null };
  }

  function dailyChartSvg(series, opts) {
    opts = opts || {};
    series = (series || []).filter(function (x) { return x && isFinite(Number(x.v)); });
    if (series.length < 2) return '';
    var w = opts.w || 720, h = opts.h || 280;
    var padL = 52, padR = 16, padT = 16, padB = 32;
    var vals = series.map(function (x) { return Number(x.v); });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    var span = max - min || 1;
    function xPos(i) {
      return padL + (i / (series.length - 1)) * (w - padL - padR);
    }
    function yPos(v) {
      return padT + (1 - (v - min) / span) * (h - padT - padB);
    }
    var pts = vals.map(function (v, i) { return xPos(i).toFixed(1) + ',' + yPos(v).toFixed(1); }).join(' ');
    var area = padL.toFixed(1) + ',' + (h - padB).toFixed(1) + ' ' + pts + ' ' + xPos(series.length - 1).toFixed(1) + ',' + (h - padB).toFixed(1);
    var delta = vals[vals.length - 1] - vals[0];
    var stroke = Math.abs(delta) < 1e-9 ? 'var(--muted)' : (delta > 0 ? 'var(--bull)' : 'var(--bear)');
    var ticks = [max, (max + min) / 2, min];
    var grid = ticks.map(function (tv) {
      var y = yPos(tv).toFixed(1);
      return '<line x1="' + padL + '" y1="' + y + '" x2="' + (w - padR) + '" y2="' + y + '" stroke="var(--border)" stroke-width="1"/>' +
        '<text x="' + (padL - 8) + '" y="' + (Number(y) + 4) + '" text-anchor="end" fill="var(--muted)" font-size="11">' + escInst(fmtPrice(tv)) + '</text>';
    }).join('');
    var xLabels = [0, Math.floor((series.length - 1) / 2), series.length - 1].map(function (i) {
      return '<text x="' + xPos(i).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" fill="var(--muted)" font-size="11">' + escInst(series[i].d) + '</text>';
    }).join('');
    var lastX = xPos(series.length - 1), lastY = yPos(vals[vals.length - 1]);
    var mark = '';
    if (opts.markDate) {
      for (var i = 0; i < series.length; i++) {
        if (series[i].d === opts.markDate) {
          mark = '<circle class="inst-mark" cx="' + xPos(i).toFixed(1) + '" cy="' + yPos(vals[i]).toFixed(1) + '" r="5" fill="' + stroke + '" />';
          break;
        }
      }
    }
    var hit = series.map(function (pt, i) {
      return '<circle class="inst-hit" data-i="' + i + '" cx="' + xPos(i).toFixed(1) + '" cy="' + yPos(vals[i]).toFixed(1) + '" r="7" fill="transparent">' +
        '<title>' + escInst(pt.d + ' · ' + fmtPrice(pt.v)) + '</title></circle>';
    }).join('');
    return '<div class="inst-chart-svg-wrap">' +
      '<svg class="inst-chart-svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + escInst(t('inst.chart')) + '">' +
      grid + xLabels +
      '<polygon fill="' + stroke + '" fill-opacity="0.12" points="' + area + '"/>' +
      '<polyline fill="none" stroke="' + stroke + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="' + pts + '"/>' +
      '<circle cx="' + lastX.toFixed(1) + '" cy="' + lastY.toFixed(1) + '" r="3.5" fill="' + stroke + '"/>' +
      mark + hit +
      '</svg></div>';
  }

  function marketBackHref(mt, isIndex) {
    if (isIndex) return '/#worldMarkets';
    if (mt === 'pm') return '/categories/futures';
    if (mt === 'crypto') return '/categories/crypto';
    if (mt === 'us' || mt === 'ashare' || mt === 'other') return '/categories/stocks';
    return '/ticker/';
  }

  function relatedNewsHtml(articles, ticker, names) {
    var lang = getLang();
    var tkr = instrumentSlug(ticker).toUpperCase();
    var aliases = (INSTRUMENT_NEWS_ALIASES[tkr] || []).concat(names || []);
    var re = new RegExp('(?:^|[^A-Z0-9.])' + tkr.replace(/[^A-Z0-9]/g, '\\$&') + '(?:[^A-Z0-9.]|$)');
    var hits = (articles || []).filter(function (a) {
      var blob = [a.slug, a.href].concat(Object.values(a.titles || {})).join(' ').toUpperCase();
      if (tkr.length >= 2 && re.test(blob)) return true;
      for (var i = 0; i < aliases.length; i++) {
        var al = String(aliases[i] || '').trim();
        if (al.length >= 3 && blob.indexOf(al.toUpperCase()) >= 0) return true;
      }
      return false;
    }).slice(0, 5);
    if (!hits.length) return '<p class="na">' + escInst(t('inst.noNews')) + '</p>';
    return '<ul class="inst-news-list">' + hits.map(function (a) {
      var title = (a.titles && (a.titles[lang] || a.titles.en || a.titles.zh)) || a.slug;
      var href = a.href || ('/news/' + a.slug);
      var cover = a.cover ? '<img src="' + escInst(a.cover) + '" alt="" width="72" height="48" loading="lazy" />' : '';
      return '<li><a href="' + escInst(href) + '">' + cover + '<span><strong>' + escInst(title) + '</strong><time>' + escInst(a.date || '') + '</time></span></a></li>';
    }).join('') + '</ul>';
  }

  function relatedObsHtml(mentions, ticker) {
    var tkr = instrumentSlug(ticker).toUpperCase();
    var rows = (mentions || []).filter(function (m) {
      return String(m.ticker || '').toUpperCase() === tkr;
    }).sort(function (a, b) {
      return (b.mentioned_at || '').localeCompare(a.mentioned_at || '');
    }).slice(0, 6);
    if (!rows.length) return '<p class="na">' + escInst(t('inst.noObs')) + '</p>';
    return '<ul class="inst-obs-list">' + rows.map(function (m) {
      var slug = SOURCE_SLUG[m.source];
      var who = sourceDisplayName(m.source) || m.source;
      var href = slug ? ('/influencers/' + slug) : '';
      var nameHtml = href ? ('<a href="' + escInst(href) + '">' + escInst(who) + '</a>') : escInst(who);
      var st = stanceLabel(m.stance);
      var cls = m.stance || '';
      var q = quoteSummary(m) || '';
      var day = (m.mentioned_at || '').slice(0, 10);
      return '<li><div class="inst-obs-meta">' + nameHtml +
        ' <span class="stance ' + escInst(cls) + '">' + escInst(st) + '</span>' +
        ' <time>' + escInst(day) + '</time></div>' +
        (q ? ('<p>' + escInst(q) + '</p>') : '') + '</li>';
    }).join('') + '</ul>';
  }

  var _instMounted = null;

  function mountInstrumentPage(opts) {
    _instMounted = opts || _instMounted || {};
    var mount = (_instMounted.mount) || document.getElementById('instMount');
    if (!mount) return Promise.resolve();
    return Promise.all([loadPrices(''), loadLedger(''), loadGlobalIndices(), loadNewsIndex()])
      .then(function (pair) {
        renderInstrumentPage(mount, pair[0], pair[1], pair[2], pair[3]);
      })
      .catch(function (e) {
        console.error(e);
        mount.innerHTML = '<p class="na">' + escInst(t('load.fail')) + '</p>';
      });
  }

  function renderInstrumentPage(mount, prices, ledger, indicesData, newsData) {
    var rawTicker = parseInstrumentTicker();
    if (!rawTicker) {
      renderInstrumentDirectory(mount, prices, ledger, indicesData);
      return;
    }
    var priceTicker = resolvePriceTicker(prices, rawTicker);
    var entry = priceEntry(prices, priceTicker);
    var indexRec = findIndexRecord(indicesData, rawTicker) || findIndexRecord(indicesData, priceTicker);
    if (!entry && indexRec) {
      var hist = {};
      (indexRec.daily || []).forEach(function (d) {
        if (d && d.date && d.close != null && isFinite(Number(d.close))) hist[d.date] = Number(d.close);
      });
      entry = {
        price_now: indexRec.last,
        hist: hist,
        source: indexRec.source,
        last_date: indexRec.last_date,
        kind: 'index'
      };
      priceTicker = indexRec.ticker || instrumentSlug(rawTicker);
    }
    var byT = latestByTicker((ledger && ledger.mentions) || []);
    var mention = byT[priceTicker] || byT[rawTicker] || byT[String(rawTicker).toUpperCase()] || null;
    var name = instrumentName(priceTicker, mention, indexRec);
    var mt = indexRec ? 'index' : marketType(priceTicker, mention);
    var sessionDate = parseInstrumentDate();
    var histDates = entry && entry.hist ? Object.keys(entry.hist).sort() : [];
    if (sessionDate && histDates.indexOf(sessionDate) < 0) {
      /* keep the requested date for the empty-session note, but quote falls back */
    }
    var sq = sessionQuote(entry, histDates.indexOf(sessionDate) >= 0 ? sessionDate : '');
    if (indexRec && sq.date && indexRec.daily) {
      for (var di = 0; di < indexRec.daily.length; di++) {
        if (indexRec.daily[di].date === sq.date && indexRec.daily[di].chg_pct != null) {
          sq.chg = Number(indexRec.daily[di].chg_pct);
          break;
        }
      }
    }
    var latestDate = histDates.length ? histDates[histDates.length - 1] : (entry && entry.last_date) || '';
    var currency = (entry && entry.currency) || (indexRec ? '' : '');
    var chgHtml = sq.chg == null ? '<span class="na">—</span>'
      : '<span class="' + (sq.chg >= 0 ? 'pos' : 'neg') + '">' + fmtPct(sq.chg) + '</span>';
    var lastHtml = sq.last != null ? fmtPrice(sq.last) : '—';
    var ctxKey = 'inst.context.' + (mt === 'index' ? 'index' : (mt || 'other'));
    if (!I18N.en[ctxKey] && !(I18N[getLang()] && I18N[getLang()][ctxKey])) ctxKey = 'inst.context.other';
    var backHref = marketBackHref(mt, !!indexRec);
    var series = histDates.map(function (d) { return { d: d, v: entry.hist[d] }; });
    var windowSeries = series.length > 90 ? series.slice(series.length - 90) : series;
    var chart = windowSeries.length >= 2 ? dailyChartSvg(windowSeries, { markDate: sq.date }) : '<p class="na">' + escInst(t('inst.noHist')) + '</p>';
    var hi = null, lo = null;
    windowSeries.forEach(function (pt) {
      if (hi == null || pt.v > hi) hi = pt.v;
      if (lo == null || pt.v < lo) lo = pt.v;
    });
    var histRows = '';
    if (histDates.length) {
      var show = histDates.slice().reverse().slice(0, 30);
      histRows = show.map(function (d, i, arr) {
        // arr is newest-first; previous close is the next older date in original order
        var older = histDates[histDates.indexOf(d) - 1];
        var close = entry.hist[d];
        var chg = (older && entry.hist[older]) ? ((close - entry.hist[older]) / entry.hist[older]) * 100 : null;
        if (indexRec && indexRec.daily) {
          for (var k = 0; k < indexRec.daily.length; k++) {
            if (indexRec.daily[k].date === d && indexRec.daily[k].chg_pct != null) {
              chg = Number(indexRec.daily[k].chg_pct);
              break;
            }
          }
        }
        var ch = chg == null ? '—' : fmtPct(chg);
        var cls = chg == null ? '' : (chg >= 0 ? 'pos' : 'neg');
        var hl = (d === sq.date) ? ' class="is-session"' : '';
        return '<tr' + hl + '><td>' + escInst(d) + '</td><td class="num">' + escInst(fmtPrice(close)) + '</td><td class="num ' + cls + '">' + ch + '</td></tr>';
      }).join('');
    }
    var logo = nameWithLogoHtml({ ticker: priceTicker, company: name }, { label: name, size: 40, skipFallback: true });
    var tag = indexRec
      ? '<span class="tag-mkt">' + escInst(t(indexRec.countryKey || 'inst.quotes')) + '</span>'
      : (mt === 'pm' ? '<span class="tag-mkt tag-precious_metals">' + escInst(t('tag.precious_metals')) + '</span>'
        : mt === 'crypto' ? '<span class="tag-mkt tag-bitcoin">' + escInst(t('nav.crypto')) + '</span>'
        : mt === 'ashare' ? '<span class="tag-mkt tag-ashare">' + escInst(t('mkt.ashare')) + '</span>'
        : mt === 'us' ? '<span class="tag-mkt tag-stocks">' + escInst(t('mkt.us')) + '</span>'
        : '');
    var dateNote = '';
    if (sessionDate && histDates.indexOf(sessionDate) < 0) {
      dateNote = '<p class="inst-date-miss">' + escInst(t('inst.noSession').replace('{date}', sessionDate)) + '</p>';
    } else if (sessionDate && latestDate && sessionDate !== latestDate) {
      dateNote = '<p class="inst-date-pick">' + escInst(t('inst.sessionPick').replace('{date}', sessionDate)) +
        ' <a href="' + escInst(instrumentHref(priceTicker)) + '">' + escInst(t('inst.latest')) + '</a></p>';
    }
    var articles = (newsData && newsData.articles) || [];
    var aliasNames = [name];
    var html = '';
    html += '<a class="back-link" href="' + escInst(backHref) + '">' + escInst(t('inst.back')) + '</a>';
    html += '<header class="page-intro inst-hero with-icon">';
    html += '<div class="pi-icon inst-logo">' + logo + '</div>';
    html += '<div class="pi-text"><h1>' + escInst(name) + ' <span class="inst-sym">' + escInst(priceTicker) + '</span> ' + tag + '</h1>';
    html += '<p class="lede">' + escInst(t(ctxKey)) + '</p>';
    html += dateNote;
    html += '</div></header>';
    if (!entry) {
      html += '<p class="na inst-empty">' + escInst(t('inst.noQuote')) + '</p>';
    } else {
      html += '<div class="kpi-strip kpi-product inst-kpis">';
      html += '<div class="kpi"><div class="label" data-i18n="th.last">' + escInst(t('th.last')) + '</div><div class="value">' + lastHtml + '</div></div>';
      html += '<div class="kpi"><div class="label" data-i18n="th.chg">' + escInst(t('th.chg')) + '</div><div class="value">' + chgHtml + '</div></div>';
      html += '<div class="kpi"><div class="label">' + escInst(t('inst.session')) + '</div><div class="value inst-asof">' + escInst(sq.date || latestDate || '—') + '</div></div>';
      html += '<div class="kpi"><div class="label">' + escInst(t('inst.currency')) + '</div><div class="value">' + escInst(currency || '—') + '</div></div>';
      if (hi != null) html += '<div class="kpi"><div class="label">' + escInst(t('inst.high')) + '</div><div class="value">' + escInst(fmtPrice(hi)) + '</div></div>';
      if (lo != null) html += '<div class="kpi"><div class="label">' + escInst(t('inst.low')) + '</div><div class="value">' + escInst(fmtPrice(lo)) + '</div></div>';
      html += '</div>';
      html += '<section class="inst-card" aria-label="' + escInst(t('inst.chart')) + '">';
      html += '<div class="section-head"><h2>' + escInst(t('inst.chart')) + '</h2><span class="meta">' + escInst(t('inst.chartMeta')) + '</span></div>';
      html += chart + '</section>';
      html += '<section class="inst-card inst-hist-card" aria-label="' + escInst(t('inst.hist')) + '">';
      html += '<div class="section-head"><h2>' + escInst(t('inst.hist')) + '</h2><span class="meta">' + escInst(t('inst.asOfMeta')) + '</span></div>';
      if (histRows) {
        html += '<div class="rank-table-wrap inst-hist-wrap"><table class="rank-table inst-hist"><thead><tr>' +
          '<th>' + escInst(t('th.date')) + '</th><th class="num">' + escInst(t('inst.close')) + '</th><th class="num">' + escInst(t('inst.dayChg')) + '</th>' +
          '</tr></thead><tbody>' + histRows + '</tbody></table></div>';
      } else {
        html += '<p class="na">' + escInst(t('inst.noHist')) + '</p>';
      }
      html += '</section>';
    }
    html += '<div class="inst-split">';
    html += '<section class="inst-card"><div class="section-head"><h2>' + escInst(t('inst.relatedNews')) + '</h2></div>' +
      relatedNewsHtml(articles, priceTicker, aliasNames) + '</section>';
    html += '<section class="inst-card"><div class="section-head"><h2>' + escInst(t('inst.recentObs')) + '</h2></div>' +
      relatedObsHtml((ledger && ledger.mentions) || [], priceTicker) + '</section>';
    html += '</div>';
    mount.innerHTML = html;
    var title = name + ' (' + priceTicker + ') · ' + t('inst.quotes') + ' · gotempt';
    var desc = name + ' (' + priceTicker + ') — ' + t('th.last') + ' ' + (sq.last != null ? fmtPrice(sq.last) : '—') +
      (sq.chg != null ? ' (' + fmtPct(sq.chg) + ')' : '') +
      (sq.date ? ' · ' + t('inst.asOf') + ' ' + sq.date : '') + '. ' + t('inst.context.other');
    document.title = title;
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', title);
    var twt = document.querySelector('meta[name="twitter:title"]');
    if (twt) twt.setAttribute('content', title);
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', desc);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', desc);
    applyI18n(mount, { silent: true });
  }

  function renderInstrumentDirectory(mount, prices, ledger, indicesData) {
    document.title = t('seo.instDirTitle');
    var byT = latestByTicker((ledger && ledger.mentions) || []);
    function rowFor(ticker, label, rec) {
      var entry = priceEntry(prices, ticker);
      var sq;
      if (rec && rec.daily) {
        var hist = {};
        rec.daily.forEach(function (d) { if (d.date && d.close != null) hist[d.date] = d.close; });
        sq = sessionQuote({ hist: hist, price_now: rec.last }, '');
        if (rec.chg_pct != null && sq.date === rec.last_date) sq.chg = rec.chg_pct;
        else if (rec.daily.length) {
          var lastD = rec.daily[rec.daily.length - 1];
          if (lastD && lastD.chg_pct != null) sq.chg = lastD.chg_pct;
        }
      } else {
        sq = sessionQuote(entry, '');
      }
      var chgHtml = sq.chg == null ? '<span class="na">—</span>'
        : '<span class="' + (sq.chg >= 0 ? 'pos' : 'neg') + '">' + fmtPct(sq.chg) + '</span>';
      var href = instrumentHref(ticker);
      return instrumentRowOpen(ticker) +
        '<td>' + instrumentNameLinkHtml({ ticker: ticker, company: label }, { label: label, skipFallback: true, size: 20 }) + '</td>' +
        '<td class="mw-ticker">' + instrumentTickerLinkHtml(ticker) + '</td>' +
        '<td class="num mw-last">' + (sq.last != null ? fmtPrice(sq.last) : '—') + '</td>' +
        '<td class="num">' + chgHtml + '</td></tr>';
    }
    function table(title, rows) {
      if (!rows) return '';
      return '<section class="inst-card inst-dir-card"><div class="section-head"><h2>' + escInst(title) + '</h2></div>' +
        '<div class="rank-table-wrap"><table class="mw-table cat-table"><thead><tr>' +
        '<th>' + escInst(t('th.name')) + '</th><th>' + escInst(t('th.ticker')) + '</th>' +
        '<th class="num">' + escInst(t('th.last')) + '</th><th class="num">' + escInst(t('th.chg')) + '</th>' +
        '</tr></thead><tbody>' + rows + '</tbody></table></div></section>';
    }
    var idxRows = ((indicesData && indicesData.indices) || []).map(function (idx) {
      var label = instrumentName(idx.ticker, null, idx);
      return rowFor(idx.ticker, label, idx);
    }).join('');
    var fut = ['GC', 'SI', 'PL', 'PA', 'HG', 'CL', 'XAU', 'XAG'].map(function (tk) {
      return rowFor(tk, instrumentName(tk));
    }).join('');
    var cry = ['BTC', 'ETH', 'SOL', 'BNB', 'XRP', 'ADA', 'AVAX', 'DOGE'].map(function (tk) {
      return rowFor(tk, instrumentName(tk));
    }).join('');
    var eqKeys = Object.keys(prices || {}).filter(function (tk) {
      return isEquityMarket(marketType(tk, byT[tk]));
    }).sort();
    var eqRows = eqKeys.map(function (tk) {
      return rowFor(tk, instrumentName(tk, byT[tk]));
    }).join('');
    var html = '<header class="page-intro"><div class="pi-text">';
    html += '<h1>' + escInst(t('inst.dirTitle')) + '</h1>';
    html += '<p class="lede">' + escInst(t('inst.dirLede')) + '</p></div></header>';
    html += table(t('sec.world'), idxRows);
    html += table(t('nav.futures'), fut);
    html += table(t('nav.crypto'), cry);
    html += table(t('inst.dirAll'), eqRows);
    mount.innerHTML = html;
    applyI18n(mount, { silent: true });
  }

  document.addEventListener('gotempt-langchange', function () {
    if (document.getElementById('instMount') && _instMounted !== null) {
      mountInstrumentPage(_instMounted);
    }
  });


  global.Gotempt = {
    STANCE_LABEL: STANCE_LABEL_ZH,
    SOURCE_SLUG: SOURCE_SLUG,
    SOURCE_META: SOURCE_META,
    marketTagHtml: marketTagHtml,
    tickerChipsHtml: tickerChipsHtml,
    focusTickersFor: focusTickersFor,
    categoryOfSource: categoryOfSource,
    isActiveSource: isActiveSource,
    rosterMentions: rosterMentions,
    aggregateTickerMentions: aggregateTickerMentions,
    renderWhoAvatars: renderWhoAvatars,
    effectiveReturnPct: effectiveReturnPct,
    isWin: isWin,
    winStats: winStats,
    ledgerAsOfDay: ledgerAsOfDay,
    filterMentionsByDays: filterMentionsByDays,
    winStatsWindow: winStatsWindow,
    fmtWinRate: fmtWinRate,
    fmtWinRatePlain: fmtWinRatePlain,
    amountStats: amountStats,
    fmtUsdSum: fmtUsdSum,
    fmtPct: fmtPct,
    fmtRetSpan: fmtRetSpan,
    fmtRetSpanForRow: fmtRetSpanForRow,
    horizonCells: horizonCells,
    horizonHeaders: horizonHeaders,
    fmtPrice: fmtPrice,
    dayChange: dayChange,
    priceEntry: priceEntry,
    histSeries: histSeries,
    sparklineSvg: sparklineSvg,
    valuesSparklineSvg: valuesSparklineSvg,
    sourceSparklineSvg: sourceSparklineSvg,
    marketType: marketType,
    isEquityMarket: isEquityMarket,
    latestByTicker: latestByTicker,
    loadLedger: loadLedger,
    renderInfluencerTrend: renderInfluencerTrend,
    influencerHref: influencerHref,
    renderInfCardHead: renderInfCardHead,
    renderRankSourceCell: renderRankSourceCell,
    initHomeBanner: initHomeBanner,
    quoteSummary: quoteSummary,
    sourceAvatar: sourceAvatar,
    sourceRole: sourceRole,
    sourceIntro: sourceIntro,
    sourceDisplayName: sourceDisplayName,
    sourceProfileUrl: sourceProfileUrl,
    sourceBioFull: sourceBioFull,
    renderInfluencerDetailBio: renderInfluencerDetailBio,
    influencerLinkHtml: influencerLinkHtml,
    dashboardHrefForSource: dashboardHrefForSource,
    buildInfluencerTrendSeries: buildInfluencerTrendSeries,
    loadPrices: loadPrices,
    t: t,
    getLang: getLang,
    setLang: setLang,
    applyI18n: applyI18n,
    applyDocumentSeo: applyDocumentSeo,
    applyI18nBlocks: applyI18nBlocks,
    stanceLabel: stanceLabel,
    sectorLabel: sectorLabel,
    companyPrimary: companyPrimary,
    companySecondary: companySecondary,
    companyCellHtml: companyCellHtml,
    tickerLogoHtml: tickerLogoHtml,
    tickerLogoCandidates: tickerLogoCandidates,
    tickerLogoUrl: tickerLogoUrl,
    nameWithLogoHtml: nameWithLogoHtml,
    SECTOR_LABELS: SECTOR_LABELS,
    LANGS: LANGS,
    LANG_KEY: LANG_KEY,
    initWorldHeat: initWorldHeat,
    instrumentHref: instrumentHref,
    instrumentUrl: instrumentUrl,
    instrumentSlug: instrumentSlug,
    parseInstrumentTicker: parseInstrumentTicker,
    instrumentName: instrumentName,
    instrumentRowOpen: instrumentRowOpen,
    instrumentNameLinkHtml: instrumentNameLinkHtml,
    instrumentTickerLinkHtml: instrumentTickerLinkHtml,
    bindInstrumentRowClicks: bindInstrumentRowClicks,
    dailyChartSvg: dailyChartSvg,
    mountInstrumentPage: mountInstrumentPage
  };
})(window);
