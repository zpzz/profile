// 网站公开内容在这里维护。video 留空时展示截图。
const site = {
  "name": "张鹏展",
  "email": "1457389694@qq.com",
  "phone": "17817136798",
  "wechat": "17817136798",
  "birth": "2000.12.03",
  "education": "韶关学院 · 软件工程"
};

const projects = [
  {
    "id": "smc",
    "category": "extension",
    "categoryLabel": "浏览器插件 · 社媒数据采集",
    "title": "社媒助手",
    "subtitle": "小红书、抖音、快手，装上插件就能采。",
    "description": "面向日常社媒数据采集的 Chrome 扩展。在小红书笔记页可下载无水印图/视频、复制笔记信息、导出评论；博主页可复制博主信息、导出笔记数据；Popup 支持按链接批量采集博主、作品与评论，并导出 Excel / 下载素材。同步覆盖抖音、快手同类能力。",
    "tech": [
      "Chrome 扩展 / WXT",
      "小红书 · 抖音 · 快手",
      "批量导出 / 无水印下载"
    ],
    "cover": "assets/cases/smc-xhs-note.png",
    "coverCaption": "小红书笔记页 · 下载素材、复制信息、导出评论",
    "coverMode": "single",
    "images": [
      "assets/cases/smc-xhs-note.png",
      "assets/cases/smc-xhs-profile.jpg",
      "assets/cases/smc-popup.png",
      "assets/cases/smc-task.png"
    ],
    "captions": [
      "小红书笔记页 · 植入下载视频/图片、复制笔记信息、导出评论",
      "小红书博主页 · 复制博主信息、导出笔记数据与任务进度",
      "Popup · 批量采集入口（博主 / 笔记 / 评论）",
      "任务完成 · 导出 Excel 与下载素材"
    ],
    "video": "",
    "imageGroups": [
      { "label": "页面植入", "start": 0, "count": 2 },
      { "label": "批量任务", "start": 2, "count": 2 }
    ],
    "workflow": [
      "安装扩展",
      "打开目标页面",
      "单条采集或批量任务",
      "导出 Excel / 下载素材"
    ],
    "features": [
      {
        "title": "页面内一键操作",
        "text": "在小红书笔记、博主详情等页面植入按钮，下载无水印媒体、复制结构化信息、导出评论。"
      },
      {
        "title": "批量采集任务",
        "text": "Popup 中按博主链接或作品链接批量采集，支持数量限制，完成后导出数据与素材。"
      },
      {
        "title": "多平台覆盖",
        "text": "开源版已支持小红书、抖音、快手的下载、作品/评论/创作者数据采集。"
      },
      {
        "title": "本地扩展即可用",
        "text": "基于 WXT 构建；开发者模式加载即可使用，减少为小流量采集搭复杂爬虫环境的成本。"
      }
    ],
    "note": "截图来自项目文档（docs/images）。仅供学习交流展示；使用需遵守平台规则与当地法律法规。"
  },
  {
    "id": "afribid",
    "category": "fullstack",
    "categoryLabel": "Web 买家端 + 运营后台",
    "title": "AFRIBID · 汽车拍卖网站",
    "subtitle": "买家选车竞拍，运营管库存、拍卖与订单。",
    "description": "面向区域车源流通的汽车拍卖平台。买家端支持按品牌、价格、拍卖状态筛选车源并参与竞拍或一口价询价；运营后台覆盖车辆建档、发布上下架、拍卖管理、客户、保证金与订单，两端共用同一套库存与交易数据。",
    "tech": [
      "Web 买家端",
      "运营管理后台",
      "拍卖 / 一口价 / 询价"
    ],
    "cover": "assets/cases/afribid-home.png",
    "coverMode": "single",
    "images": [
      "assets/cases/afribid-home.png",
      "assets/cases/afribid-mobile.png",
      "assets/cases/afribid-admin.png"
    ],
    "captions": [
      "官网首页 · 品牌故事、找车入口与即将开拍车辆",
      "买家端 · 搜索筛选、分类标签与车辆卡片列表",
      "运营后台 · 车辆编号、品牌车型、销售方式与发布状态"
    ],
    "video": "",
    "demoUrl": "http://zpz.whaleshub.cn/",
    "imageGroups": [
      { "label": "官网首页", "start": 0, "count": 1 },
      { "label": "买家端", "start": 1, "count": 1 },
      { "label": "运营后台", "start": 2, "count": 1 }
    ],
    "workflow": [
      "运营录入车源",
      "发布拍卖 / 一口价",
      "买家筛选出价",
      "成交与订单"
    ],
    "features": [
      {
        "title": "买家端找车与出价",
        "text": "按品牌、价格、拍卖状态筛选车辆，支持竞拍与一口价询价。"
      },
      {
        "title": "运营后台管库存",
        "text": "车辆建档、发布上下架、拍卖与订单同一套库存数据。"
      },
      {
        "title": "拍卖与订单协同",
        "text": "拍卖管理、客户、保证金、订单与报价模块串联，从挂牌到成交有完整链路。"
      }
    ],
    "note": "演示环境可打开买家端首页；截图覆盖官网、买家端与运营后台。"
  },
  {
    "id": "launcher",
    "category": "fullstack",
    "categoryLabel": "后台 + Web + Android",
    "title": "星幕 TV · 多端桌面系统",
    "subtitle": "在浏览器里编排，在电视上呈现。",
    "description": "面向智能电视和 Android 机顶盒，将后台服务、Web 配置与 Android 桌面连接起来。通过网页编排频道、栏目与轮播，发布后由终端拉取配置、渲染和缓存。",
    "tech": [
      "Node.js",
      "Web 配置",
      "Kotlin / Compose"
    ],
    "cover": "assets/cases/launcher-preview.jpg",
    "coverMode": "single",
    "images": [
      "assets/cases/launcher-android-series.jpg",
      "assets/cases/launcher-android.jpg",
      "assets/cases/launcher-android-grid.jpg",
      "assets/cases/launcher-web-editor.jpg",
      "assets/cases/launcher-web-banner.jpg",
      "assets/cases/launcher-web-theme.jpg",
      "assets/cases/launcher-web-versions.jpg",
      "assets/cases/launcher-preview.jpg",
      "assets/cases/launcher-web-movies.jpg",
      "assets/cases/launcher-web-series.jpg"
    ],
    "captions": [
      "Android 客户端 · 电视剧频道与海报分组布局",
      "Android 客户端 · 应用首页与本机应用入口",
      "Android 客户端 · 六列应用网格与多行滚动",
      "Web 配置前端 · 频道编排、实时预览与海报属性",
      "Web 配置前端 · Banner 内容、自动轮播与时间间隔",
      "Web 配置前端 · 背景、文字与焦点主题色",
      "Web 配置前端 · 发布版本与恢复草稿",
      "电视网页预览 · 原创演示内容",
      "电视网页预览 · 电影频道的轮播与竖版片单",
      "电视网页预览 · 电视剧频道的分组与大卡布局"
    ],
    "video": "assets/videos/星幕Launcher.mp4",
    "features": [
      {
        "title": "可视化配置",
        "text": "品牌主题、频道排序、海报编排和轮播设置，在网页中完成并预览。"
      },
      {
        "title": "发布与版本管理",
        "text": "草稿、配置校验、版本发布及历史恢复，串起内容更新流程。"
      },
      {
        "title": "Android 大屏体验",
        "text": "Compose 桌面、遥控焦点、本机应用启动、配置刷新和离线缓存。"
      }
    ],
    "note": "图片分别标注 Android 模拟器、Web 配置前端与电视网页预览；影视条目和数据用于功能演示。案例展示桌面、应用启动和配置分发链路，未接入正式影视内容播放。",
    "imageGroups": [
      {
        "label": "Android 客户端",
        "start": 0,
        "count": 3
      },
      {
        "label": "Web 配置前端",
        "start": 3,
        "count": 4
      },
      {
        "label": "电视网页预览",
        "start": 7,
        "count": 3
      }
    ],
    "coverCaption": "电视网页预览 · 原创演示内容"
  },
  {
    "id": "llzh",
    "category": "fullstack",
    "categoryLabel": "Web 工作台 · AI 标书",
    "title": "小铃铛 · 智能投标",
    "subtitle": "解析招标文件，分步生成专业标书。",
    "description": "面向投标场景的智能标书工作台。首页汇总进行中项目、本月生成量、待审核标书与知识库；AI 写标书覆盖招标文件解析、目录与正文生成、技术偏离表与导出；配套标书审核、智能标讯与数据管理，把格式规范、知识沉淀和生成额度放在同一套流程里。",
    "tech": [
      "Web 工作台",
      "AI 写标书 / 审核",
      "知识库与额度管理"
    ],
    "cover": "assets/cases/llzh-home-stack.png",
    "coverCaption": "官网首页长图 · 产品定位与投标痛点破局",
    "coverMode": "single",
    "images": [
      "assets/cases/llzh-home-stack.png",
      "assets/cases/llzh-landing.png",
      "assets/cases/llzh-painpoints.png",
      "assets/cases/llzh-dashboard.png",
      "assets/cases/llzh-write.png"
    ],
    "captions": [
      "官网首页长图 · 产品定位与投标痛点破局",
      "产品首屏 · 专业标书与工作台入口",
      "痛点破局 · 文件难读、风险难察、数据隐患、排版费时",
      "工作台首页 · 项目概况、趋势与额度使用",
      "AI 写标书 · 招标文件解析与分步编制"
    ],
    "video": "",
    "demoUrl": "https://www.llzh.net/",
    "imageGroups": [
      { "label": "官网", "start": 0, "count": 3 },
      { "label": "工作台", "start": 3, "count": 1 },
      { "label": "写标书", "start": 4, "count": 1 }
    ],
    "workflow": [
      "上传招标文件",
      "解析与生成目录",
      "生成正文 / 偏离表",
      "审核导出",
      "知识库沉淀"
    ],
    "features": [
      {
        "title": "分步 AI 写标书",
        "text": "从招标文件解析、生成目录与正文，到技术偏离表和导出，按货物 / 工程 / 服务类型推进。"
      },
      {
        "title": "工作台总览",
        "text": "汇总进行中项目、本月生成标书、待审核数量与知识库规模，并展示近 15 天生成趋势。"
      },
      {
        "title": "额度与知识库",
        "text": "跟踪 AI 写标书字数、投标检查次数与知识库空间，便于控制用量并复用历史材料。"
      },
      {
        "title": "审核与标讯",
        "text": "配套标书审核、智能标讯与数据管理，把写稿、检查与信息跟踪放在同一产品里。"
      }
    ],
    "note": "演示环境：https://www.llzh.net/ 。截图为线上产品界面。"
  },
  {
    "id": "cashier",
    "category": "fullstack",
    "categoryLabel": "React 前端 + Spring Boot 服务端",
    "title": "青禾收银 · 门店交易管理",
    "subtitle": "商品、库存、订单与现金，围绕一笔交易协同。",
    "description": "面向零售门店的收银与经营管理系统，由 React 管理后台和 Kotlin / Spring Boot 服务端组成，配套 Android 收银端。围绕商品建档、库存进出、交易结算、退款退货、会员营销与交班盘点组织日常工作，金额和交易规则由服务端统一处理。",
    "tech": [
      "React / TypeScript",
      "Kotlin / Spring Boot",
      "PostgreSQL / H2"
    ],
    "cover": "assets/cases/cashier-products.jpg",
    "coverMode": "single",
    "images": [
      "assets/cases/cashier-products.jpg"
    ],
    "captions": [
      "真实管理后台 · 商品、条码、会员价与可售库存 · 演示环境"
    ],
    "video": "",
    "workflow": [
      "商品建档",
      "库存入库",
      "报价结算",
      "退款与验收",
      "交班盘点"
    ],
    "features": [
      {
        "title": "商品与库存台账",
        "text": "维护分类、商品编码、条码、零售价和会员价；支持 CSV 预检导入、入库及库存成本流水。"
      },
      {
        "title": "服务端统一结算",
        "text": "集中计算订单报价、优惠和金额分摊，保存成交快照；金额使用整数分处理，覆盖退款尾差。"
      },
      {
        "title": "交易查单与幂等",
        "text": "支持现金记账和模拟支付、订单查询及未知结果恢复，使用幂等写入避免重复提交产生重复交易。"
      },
      {
        "title": "退款与实物回库",
        "text": "支持部分或整单退款，将资金退款和退货验收分开记录，验收后再处理实物库存。"
      },
      {
        "title": "会员、营销与交班",
        "text": "管理会员档案、营销活动、班次和现金盘点，结合员工权限、经营报表与审计记录追溯操作。"
      },
      {
        "title": "管理端与收银端",
        "text": "响应式 Web 后台提供门店管理入口，服务端承载业务规则，Android 端配套本地数据与收银操作。"
      }
    ],
    "note": "截图为项目保存的真实后台演示界面。当前为单商户、单门店 P0；真实支付、刷脸、电子秤和打印硬件尚未接通，Android 端仍需真机验收。"
  },
  {
    "id": "cocktail",
    "category": "mini",
    "categoryLabel": "微信小程序 · 鸡尾酒助手",
    "title": "Cocktail / 酒方",
    "subtitle": "问口味、查配方，也管得住自己的酒柜。",
    "description": "面向鸡尾酒爱好者的移动端产品。首页聚合今日推荐与功能入口；AI 问答根据口味偏好推荐配方；调配工作台按材料、技法等步骤引导；酒柜模块管理自有酒款。设计稿覆盖首页、问答、工作台、配方与我的酒柜等核心界面。",
    "tech": [
      "微信小程序",
      "AI 问答 / 配方推荐",
      "酒柜与工作台"
    ],
    "cover": "assets/cases/cocktail-home.png",
    "coverCaption": "首页 · AI 调酒入口、今日推荐与功能宫格",
    "coverMode": "phones",
    "images": [
      "assets/cases/cocktail-home.png",
      "assets/cases/cocktail-ai.png",
      "assets/cases/cocktail-cabinet.png",
      "assets/cases/cocktail-recipe.png",
      "assets/cases/cocktail-mine.png"
    ],
    "captions": [
      "首页 · AI 调酒入口、今日推荐与功能宫格",
      "AI 问答 · 口味偏好对话与配方推荐卡片",
      "调配工作台 · 选材料、AI 风味分析与分步引导",
      "配方详情 · 材料用量与调制步骤",
      "我的酒柜 · 自有酒款与库存管理"
    ],
    "video": "",
    "demoUrl": "http://118.25.145.193:3000/#/auth",
    "imageGroups": [
      { "label": "首页", "start": 0, "count": 1 },
      { "label": "AI 问答", "start": 1, "count": 1 },
      { "label": "工作台", "start": 2, "count": 1 },
      { "label": "配方", "start": 3, "count": 1 },
      { "label": "酒柜", "start": 4, "count": 1 }
    ],
    "workflow": [
      "首页找灵感",
      "AI 问答推荐",
      "工作台选材",
      "查看完整配方",
      "写入我的酒柜"
    ],
    "features": [
      {
        "title": "AI 口味对话",
        "text": "用自然语言描述清爽、酸味等偏好，返回带基酒、风味与酒精度的推荐卡片，并可进入完整配方。"
      },
      {
        "title": "分步调配工作台",
        "text": "按材料、技法等步骤推进；选择基酒后给出 AI 风味分析，帮助判断适合的酒款方向。"
      },
      {
        "title": "今日推荐与入口聚合",
        "text": "首页展示热门配方，并快速进入问答、工作台、酒柜等核心能力。"
      },
      {
        "title": "酒柜管理",
        "text": "记录自有酒款，方便对照配方检查手头材料。"
      }
    ],
    "note": "演示环境：打开后进入登录页，账号 admin，密码 123456。截图来自酒方设计 mockup；线上演示可对照界面与交互。"
  },
  {
    "id": "cocktail-kb",
    "category": "fullstack",
    "categoryLabel": "Web 管理台 + 数据 / AI 服务",
    "title": "鸡尾酒配方数据采集",
    "subtitle": "爬取、清洗、向量化，再交给鸡尾酒助手问答。",
    "description": "鸡尾酒知识库管理台：从 MixMyth / TheCocktailDB 拉取配方，清洗后写入本地库；支持按来源筛选、中英文搜索、Excel 与材料清单导出。配方经 BGE-M3 向量化后可做语义检索，并接入鸡尾酒助手完成查库推荐或定制特调对话。",
    "tech": [
      "配方爬取 / 清洗",
      "BGE-M3 向量检索",
      "鸡尾酒助手问答"
    ],
    "cover": "assets/cases/cocktail-kb.png",
    "coverCaption": "知识库管理台 · 爬取、清洗、向量化与助手入口",
    "coverMode": "single",
    "images": [
      "assets/cases/cocktail-kb.png"
    ],
    "captions": [
      "知识库管理台 · 爬取、清洗、向量化与助手入口"
    ],
    "video": "",
    "demoUrl": "http://118.25.145.193:8000/",
    "workflow": [
      "选择站点爬取",
      "数据清洗入库",
      "向量化",
      "语义检索 / 助手问答",
      "导出 Excel / 材料清单"
    ],
    "features": [
      {
        "title": "多源配方采集",
        "text": "对接 MixMyth、TheCocktailDB 等来源，一键爬取并写入本地知识库，可按来源与名称筛选。"
      },
      {
        "title": "清洗与导出",
        "text": "材料补英文名、AI 分类与重复归并；支持导出全部 Excel 与材料清单，方便后续核对。"
      },
      {
        "title": "向量化与语义检索",
        "text": "BGE-M3 按配方切 chunk 入库，支持「清爽的」这类语义查询，而不只靠关键词。"
      },
      {
        "title": "鸡尾酒助手",
        "text": "查库回答经典做法，也可按口味定制特调；与知识库、向量检索同一套数据闭环。"
      }
    ],
    "note": "演示环境可直接打开管理台：http://118.25.145.193:8000/ 。与 Cocktail / 酒方 C 端共用同一套配方知识库能力。"
  },
  {
    "id": "retro",
    "category": "app",
    "categoryLabel": "Android APP",
    "title": "RetroLaunch · 游戏启动器",
    "subtitle": "让掌机里的游戏，拥有自己的主场。",
    "description": "为 Android 掌机打造的本地游戏库与启动入口。将散落的游戏文件整理为可浏览的资料库，结合元数据、搜索筛选与手柄操作，把选择游戏到交接模拟器的流程衔接起来。",
    "tech": [
      "Kotlin",
      "Jetpack Compose",
      "本地游戏库"
    ],
    "cover": "assets/cases/retro-01.jpg",
    "coverMode": "single",
    "images": [
      "assets/cases/retro-01.jpg",
      "assets/cases/retro-02.jpg"
    ],
    "captions": [
      "游戏库界面 · 开发版演示数据",
      "筛选界面 · 开发版演示数据"
    ],
    "video": "",
    "features": [
      {
        "title": "本地游戏整理",
        "text": "扫描游戏目录、解析元数据，将文件转成可以浏览的游戏库。"
      },
      {
        "title": "掌机操作体验",
        "text": "围绕手柄焦点、搜索与筛选设计导航，适合横屏设备。"
      },
      {
        "title": "外部模拟器交接",
        "text": "支持配置模拟器与启动参数，将游戏交给对应的外部应用。"
      }
    ],
    "note": "截图为开发版真实界面，游戏资料为示例数据；用于说明本地媒体库与启动器开发能力，不提供游戏文件或模拟器下载。"
  },
  {
    "id": "furni",
    "category": "app",
    "categoryLabel": "Android APP",
    "title": "家具调色助手",
    "subtitle": "把调色经验，变成随手可用的工具。",
    "description": "面向家具饰面、皮革与金属修复场景的 Android 辅助工具，将照片取色、材料方案、试调参考与干透复拍整合到移动端，让专业工作中的颜色处理更方便。",
    "tech": [
      "Kotlin / Compose",
      "CameraX",
      "行业工具"
    ],
    "cover": "assets/cases/furni-01.jpg",
    "coverMode": "phones",
    "images": [
      "assets/cases/furni-01.jpg",
      "assets/cases/furni-02.jpg",
      "assets/cases/furni-03.jpg"
    ],
    "captions": [
      "照片精细点取色 · 功能界面实拍",
      "材料配方与逐步加色 · 功能界面实拍",
      "目标色微调 · 功能界面实拍"
    ],
    "video": "",
    "features": [
      {
        "title": "照片取色辅助",
        "text": "拍摄或导入照片，支持点取色、区域圈选及灰卡白平衡辅助。"
      },
      {
        "title": "材料与试调参考",
        "text": "管理本地材料方案，生成按份数表达的屏幕试调参考与加色顺序。"
      },
      {
        "title": "复拍色差比较",
        "text": "通过照片比较目标色和复拍色，提示色差与偏色方向。"
      }
    ],
    "note": "截图为已保存的开发版实机界面，可能与后续版本入口布局不同。配色结果用于辅助参考，最终颜色需结合材料与实际打样确认。"
  },
  {
    "id": "football",
    "category": "mini",
    "categoryLabel": "微信小程序",
    "title": "趣伴云起 · 活动组织",
    "subtitle": "从报名到同行，少一点群里的反复统计。",
    "description": "面向运动、户外与朋友聚会的活动组织小程序，串联创建活动、报名候补、分组拼车、费用整理和活动记录，让组织者把时间留给活动本身。",
    "tech": [
      "原生微信小程序",
      "云函数",
      "云数据库"
    ],
    "cover": "assets/cases/football-home.png",
    "coverMode": "phones",
    "images": [
      "assets/cases/football-home.png",
      "assets/cases/football-detail.png",
      "assets/cases/football-create.png"
    ],
    "captions": [
      "活动首页 · 发起入口与我的活动列表",
      "活动详情 · 时间地点、报名名单与分享入口",
      "发起活动 · 活动信息、历史选项与类型填写"
    ],
    "video": "",
    "features": [
      {
        "title": "报名候补",
        "text": "满员候补、退出递补与代报名，减少手工维护名单。"
      },
      {
        "title": "分组与拼车",
        "text": "支持自选或随机分组，管理车位和搭车安排。"
      },
      {
        "title": "费用整理",
        "text": "费用凭证、AA 汇总和付款登记，采用线下收款与人工核账。"
      }
    ],
    "note": "案例截图由用户提供，展示活动首页、活动详情与发起活动页面。所述功能依据开发代码整理；不表示已正式发布，未宣称接入微信支付。"
  },
  {
    "id": "stone",
    "category": "mini",
    "categoryLabel": "微信小程序",
    "title": "天涯美石 · 赏石交流",
    "subtitle": "连接藏石、石友与地域协会。",
    "description": "围绕藏石展示、地域协会与石友交流构建的原生微信社区，包含个人藏石、图片动态、公开留言、会员申请和多角色审核，让兴趣社区有内容，也有秩序。",
    "tech": [
      "原生微信小程序",
      "Node.js",
      "SQLite / CloudBase"
    ],
    "cover": "assets/cases/stone-design.jpg",
    "coverMode": "single",
    "images": [
      "assets/cases/stone-design.jpg",
      "assets/cases/stone-photo.jpg"
    ],
    "captions": [
      "界面设计示意 · 内容均为演示示例",
      "藏石示例素材 · 非真实运营藏品证明"
    ],
    "video": "",
    "features": [
      {
        "title": "藏石与图片社区",
        "text": "个人藏石展示、图片动态、公开留言与内容关联。"
      },
      {
        "title": "协会会员流程",
        "text": "会员材料申请、关系展示与协会藏石授权，围绕角色分配权限。"
      },
      {
        "title": "内容审核链路",
        "text": "普通用户、协会管理员和平台管理员协作处理审核、举报和申诉。"
      }
    ],
    "note": "展示为设计稿及示例素材，非真机运行截图。代码包含社区、多角色审核与云端适配；未宣称完成正式发布或已有真实运营用户。"
  }
];
