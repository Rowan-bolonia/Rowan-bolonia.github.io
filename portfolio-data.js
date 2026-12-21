/**
 * Rowan 个人作品集核心数据配置（3 个真实 Penpot UI 项目 + Unreal Engine《遗弃之境》）
 * ==============================================================================
 * 所有项目图文、截图路径与个人资料均集中在此文件。
 * 后续若需补充《遗弃之境》实机截图或录屏视频，只需将文件放入 assets/ue-01/ 并修改下方对应路径。
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Rowan",
    handle: "ROWAN.STUDIO",
    edition: "PORTFOLIO 2026",
    role: "UI Designer & Unreal Engine Creator",
    roleZh: "UI 界面设计 · Unreal Engine 实时视觉交互",
    location: "All over the country/Remote",
    availability: "Open to Opportunities",
    heroBadge: "UI DESIGN × UNREAL ENGINE 5",
    heroTitleLines: [
      "用像素构建直觉，",
      "以光影重塑空间。"
    ],
    heroSubtitle:
      "专注于高完整度移动产品界面设计（UI）与虚幻引擎实时场景创作（Unreal Engine）。收录 3 套系统化高保真 UI 作品与 1 部 UE5 实时渲染项目《遗弃之境》。",
    statement:
      "好的数字作品既要经得起一像素一间距的近距离审视，也要在第一秒就传递出清晰的情绪与空间呼吸感。无论是贴近日常生活的移动应用，还是沉浸感拉满的虚幻引擎世界，本质都是对秩序、光影与人机体验的持续打磨。",
    stats: [
      { value: "03", label: "高保真 UI 完整作品" },
      { value: "01", label: "UE5 实时渲染项目" },
      { value: "40+", label: "沉淀核心交互界面" }
    ],
    toolStack: ["Penpot", "Figma", "Unreal Engine 5.8", "Blender 5.3", "Landscape", "NavMesh", "Design System"],
    capabilities: [
      {
        index: "01",
        tag: "INTERFACE",
        title: "移动端 UI 与设计系统",
        desc: "覆盖从品牌视觉定调、信息架构梳理到全流程状态变体与弹层规范的完整落地能力。",
        items: ["移动端高保真原型与多状态覆盖", "Design Token 与组件规范搭建", "复杂生活/交易场景的信息降噪", "清晰克制的数据可视化与排版层次"]
      },
      {
        index: "02",
        tag: "REAL-TIME 3D",
        title: "Unreal Engine 5 实时创作",
        desc: "在《遗弃之境》等三维实时项目中探索电影感灯光氛围、场景叙事与交互体验融合。",
        items: ["UE5 关卡构图（Blockout）与场景搭建", "Lumen 全局光照与体积雾情绪塑造", "PBR 材质表现与后期调色（Post Process）", "蓝图交互逻辑与实时帧率性能优化"]
      },
      {
        index: "03",
        tag: "EXPERIENCE",
        title: "跨媒介产品与视觉思维",
        desc: "将平面 UI 的精致秩序感与 3D 实时引擎的空间张力结合，打造有记忆点的数字产品。",
        items: ["多终端设计语言提炼与视觉统一", "2D 界面 HUD 与 3D 空间交互结合", "从需求洞察到可演示成品闭环交付", "兼顾设计还原度与研发落地效率"]
      }
    ],
    experience: [
      {
        period: "2025 — 2026",
        role: "独立 UI 设计师 & Unreal Engine 创作者",
        org: "Personal Studio · Selected Works",
        summary: "独立完成《宠物日常管理手册》《鲜采优选》《轻燃》三套全流程高保真移动端 UI 设计，并基于 Unreal Engine 5 推进实时渲染场景作品《遗弃之境》。"
      },
      {
        period: "2025 — 2026",
        role: "数字产品界面与交互视觉实践",
        org: "UI / UX & Real-time Exploration",
        summary: "围绕高频生活工具、品质零售电商与健康数据管理三大典型产品赛道，建立组件化设计规范与多状态原型体系。"
      }
    ],
    contact: {
      email: "bolonia055@gmail.com",
      wechat: "xu_c2en",
      socials: [
        { label: "Penpot", url: "https://design.penpot.app/" },
        { label: "Behance", url: "#" },
        { label: "ArtStation", url: "#" },
        { label: "GitHub", url: "https://github.com/Rowan-bolonia" }
      ],
      note: "如需查看 Penpot 原始设计源文件、《遗弃之境》实机演示视频或进一步交流合作，欢迎随时联系。"
    }
  },

  /**
   * 作品清单：3 个真实 Penpot UI 作品 + 1 个 Unreal Engine 作品《遗弃之境》
   */
  projects: [
    {
      id: "ui-01",
      number: "01",
      category: "ui",
      categoryLabel: "UI DESIGN",
      categoryZh: "移动产品 UI",
      isPlaceholder: false,
      themeTint: "#9E4735",
      title: "宠物日常管理手册",
      titleEn: "Pet Daily Care Handbook · Cat & Dog Edition",
      subtitle: "面向多宠家庭（布丁 & 栗子）的全周期精细照护移动应用，包含 10 大核心模块与 50+ 交互状态页。",
      year: "2026",
      role: "独立产品与 UI 设计",
      duration: "完整 10 模块高保真原型",
      platform: "iOS · 390×844",
      tools: ["Penpot", "Mobile UI", "Design System", "Multi-state Prototype"],
      accentLabel: "LIFESTYLE · MULTI-PET APP",
      cover: "assets/ui-01/cover.png",
      coverCaption: "Studio Preview · 10 页全览画廊（涵盖欢迎封面、今日照护、宠物档案、喂食饮水、红黑榜、医疗药箱、清洁预算与外出托付）",
      summary:
        "针对多宠家庭日常照护琐碎、换粮配比难算、医疗驱虫周期易遗忘以及外出托付交接混乱等痛点，打造了一本兼具杂志温度与工具效率的「宠物日常管理手册」。通过猫狗双宠无缝切换与 10 个闭环模块，将养宠日常转化为清晰、安心的仪式感体验。",
      metrics: [
        { value: "10 大模块", label: "覆盖饮食、医疗、护理、预算与托付全周期" },
        { value: "50+ 状态", label: "细化至打卡进度、筛选、换粮 Day 1–7 变体" },
        { value: "双宠架构", label: "支持「全部 / 布丁 / 栗子」一键视图切换" }
      ],
      context:
        "多宠家庭往往同时面临不同宠物的独立作息、饮水量、疫苗驱虫周期与饮食禁忌。市面上多数记录工具偏向冰冷表格或过度娱乐化社交，缺乏既能高效打卡、又能作为「家庭照护手册」在外出寄养/上门喂养时直接交给托付人的结构化体验。",
      approach:
        "视觉上采用温暖克制的「陶土砖红 #9E4735 + 暖宣纸 #FAF7F2 + 暖棕墨 #2C2420」编辑感色系，并搭配轻盈线稿插画与实拍质感卡片，消解健康/预算类页面的焦虑感。信息架构上首创「7 日换粮配比计算器」「居家自查 A/B/C/D 分级与常备药箱盘点」及「外出托付纯享截图模式」，让每个细节都服务于真实养宠场景。",
      uiSpec: {
        grid: "390×844 Mobile · 16px Safe Margin · Card Hierarchy",
        typography: "Noto Serif SC Editorial Headings + Clean Sans Body + Tabular Numbers",
        palette: ["#FAF7F2", "#9E4735", "#2C2420", "#E8DFD3"],
        highlights: [
          "顶部双宠胶囊切换器贯穿首页、档案与喂食模块，多宠记录互不干扰",
          "「饮食红黑榜 + 7日换粮配比」将克重比例可视化，滑动天数即时查看新旧粮克重",
          "「外出托付指南」提供应急联络、物资速查与上门喂养 SOP，支持纯享截图一键转发"
        ]
      },
      gallery: [
        {
          src: "assets/ui-01/cover.png",
          layout: "full",
          title: "01 / Studio Preview — 10 页全览视觉矩阵",
          caption: "从品牌封面到外出托付应急预案，十个核心页面在排版节奏、留白与暖纸色调上保持高度统一的画册质感。"
        },
        {
          src: "assets/ui-01/detail-1.png",
          layout: "half",
          title: "02 / 照护、档案与科学喂食（01–05）",
          caption: "聚焦每日照护进度环、宠物芯片与性格雷区档案、四时段喂食饮水记录以及饮食安全红黑榜与 7 日换粮计算。"
        },
        {
          src: "assets/ui-01/detail-2.png",
          layout: "half",
          title: "03 / 医疗、清洁、预算与托付闭环（06–10）",
          caption: "整合疫苗驱虫提醒、居家药箱盘点、分周期清洁打卡、环形图月度预算统计以及外出托付 SOP 指南。"
        }
      ],
      outcome:
        "在 Penpot 中完成了包含 10 大核心功能模块、多档打卡进度变体、编辑表单弹层与纯享截图模式在内的超完整高保真原型体系，验证了编辑美学与高频生活工具结合的高辨识度视觉范式。"
    },

    {
      id: "ui-02",
      number: "02",
      category: "ui",
      categoryLabel: "UI DESIGN",
      categoryZh: "生鲜零售 UI",
      isPlaceholder: false,
      themeTint: "#4B6339",
      title: "鲜采优选 · FRESH SELECT",
      titleEn: "Fresh Select — Farm-to-Table & Bulk Procurement App",
      subtitle: "兼具家庭源头直采与餐饮商户批量采购的生鲜电商移动体验，覆盖品质溯源、冷链履约与全交易闭环。",
      year: "2026",
      role: "主责 UI / 交互设计",
      duration: "13 主流程页 + 8 组业务弹层",
      platform: "iOS · 390×844",
      tools: ["Penpot", "E-commerce UI", "Component Kit", "User Flow"],
      accentLabel: "RETAIL · FRESH E-COMMERCE",
      cover: "assets/ui-02/cover.png",
      coverCaption: "核心逛购链路三联屏：02 首页（源头直采专区）、03 商品分类、04 搜索与筛选",
      summary:
        "《鲜采优选 · FRESH SELECT》围绕「新鲜看得见，采购更简单」的品牌核心，重新梳理了生鲜电商从发现选品、品质溯源查验、家庭加购到餐饮商户清单式批量采购的全链路体验，在克制清爽的自然森绿视觉下兼顾高效转化与信任感建立。",
      metrics: [
        { value: "13 主页面", label: "打通启动登录、逛购、溯源、批量采购至履约追踪" },
        { value: "8 组弹层", label: "覆盖批次质检报告、筛选、优惠券、批量加购与售后" },
        { value: "B+C 融合", label: "同时满足家庭日常买菜与餐饮商户清单式大宗备货" }
      ],
      context:
        "传统生鲜买菜 App 往往充斥高饱和促销弹窗与杂乱角标，削弱了食材本身的新鲜质感；同时，小型餐饮商户或社区团购用户在高频批量采买时，逐个点选 SKU 效率极低，缺少面向清单复购的专业工作台。",
      approach:
        "设计上克制地使用「源头森绿 #4B6339 + 暖白米底 #F7F6F1 + 鲜果橙价签 #D96B27」，把视觉焦点真正还给高清实拍果蔬食材。业务上设计了「品质溯源与批次质检报告弹层」强化信任背书，并专门打造「08 批量采购工作台」，支持餐饮店/早餐店常用清单模板与快速步进改量，显著缩短 B 端复购路径。",
      uiSpec: {
        grid: "390×844 Mobile · 2-Column Product Grid · Sticky Action Bar",
        typography: "Clean Modern Sans + Highlighted Price Numerals",
        palette: ["#F7F6F1", "#4B6339", "#23331A", "#D96B27"],
        highlights: [
          "商品卡片统一产地标签（如山东寿光 / 云南元谋）、规格克重与一键加购交互，扫描效率极高",
          "「批量采购」工作台内置餐饮商户常用采购清单与批量添加弹层，三步生成大宗采购单",
          "「确认订单」清晰区分普通配送与冷链预约时段，费用明细与预计送达一目了然"
        ]
      },
      gallery: [
        {
          src: "assets/ui-02/cover.png",
          layout: "full",
          title: "01 / 发现与选品核心链路（首页 · 分类 · 搜索）",
          caption: "大留白卡片配合自然果蔬摄影与清晰产地背书，降低生鲜电商常见的视觉噪音，让选购更从容。"
        },
        {
          src: "assets/ui-02/detail-1.png",
          layout: "half",
          title: "02 / 采购车、批量采购与冷链结算（07–09）",
          caption: "重点展示家庭采购清单小计、面向餐饮商户的「按清单批量采购工作台」及冷链预约配送确认页。"
        },
        {
          src: "assets/ui-02/detail-2.png",
          layout: "half",
          title: "03 / 全量页面与交互弹层架构总览",
          caption: "完整涵盖 13 个主流程界面、番茄/草莓多商品详情变体，以及批次质检报告、收货地址、售后申请等 8 组弹层状态。"
        }
      ],
      outcome:
        "构建了一套可直接交付研发的生鲜新零售移动端界面体系，将品牌信赖感、食材食欲感与 B/C 双端采购效率平衡在清爽克制的视觉秩序之中。"
    },

    {
      id: "ui-03",
      number: "03",
      category: "ui",
      categoryLabel: "UI DESIGN",
      categoryZh: "健康数据 UI",
      isPlaceholder: false,
      themeTint: "#5C4332",
      title: "轻燃 · 健康饮食与训练管理",
      titleEn: "Qingran — Mindful Nutrition & Training Companion",
      subtitle: "以温暖低焦虑视觉重构热量与营养追踪体验，打通今日饮食、餐食计划、训练联动与每周营养报告。",
      year: "2026",
      role: "独立 UI / 数据可视化设计",
      duration: "9 核心模块 + 5 款食谱详情 + 7 组弹层",
      platform: "iOS · 390×844",
      tools: ["Penpot", "Data Visualization", "Health UI", "Design Tokens"],
      accentLabel: "HEALTH · NUTRITION & DATA",
      cover: "assets/ui-03/cover.png",
      coverCaption: "核心日常三联屏：01 首页 · 今日饮食、02 餐食计划、03 健康食谱库",
      summary:
        "《轻燃》致力于打破传统减肥打卡 App 冰冷、严苛的「卡路里惩罚感」。通过「今天，也要好好吃饭」的品牌温度，将每日热量/蛋白质/碳水/脂肪进度、四餐计划编排、训练前后加餐建议与每周饮食趋势报告有机整合，让健康饮食成为可持续的生活方式。",
      metrics: [
        { value: "9 大核心页", label: "首页、餐食计划、食谱库、训练联动至周报闭环" },
        { value: "3 维营养图", label: "三大营养素环形图、每日柱状图与周趋势折线图" },
        { value: "5 套精选谱", label: "牛油果吐司、烤三文鱼餐盘等完整食材与步骤详情" }
      ],
      context:
        "许多健身与控卡用户在使用饮食记录工具时，容易被过于密集的数字表格和高对比警示色劝退；同时，训练日程与饮食安排在多数产品中彼此割裂，用户难以直观知道「训练前吃什么、训练后怎么补蛋白」。",
      approach:
        "视觉采用「燕麦白 #F7F4EE + 烘焙深咖 #4A3528 + 暖棕数据色 #8C735B」，搭配高质感深色食物视觉首图与大字号衬线/无衬线情感引导语（如「为今天安排好每一餐」「让每一餐配合你的训练」）。数据可视化区彻底去除冗余网格线，用克制的色阶呈现三大营养素比例、7 日热量波动及下周饮食调整建议。",
      uiSpec: {
        grid: "390×844 Mobile · Editorial Header + Modular Data Cards",
        typography: "Warm Display Headings + Crisp Tabular Metrics",
        palette: ["#F7F4EE", "#4A3528", "#8C735B", "#1E1916"],
        highlights: [
          "首页将「2,000 kcal 目标」与蛋白质/碳水/脂肪进度条精简为一屏可读的今日营养概览",
          "「训练与饮食」根据 18:30 训练时间自动给出训练前加餐、训练后主食蛋白搭配与休息日建议",
          "「每周饮食报告」结合折线趋势、最佳饮食日与常遗漏餐次，一键生成并分享周报卡片"
        ]
      },
      gallery: [
        {
          src: "assets/ui-03/cover.png",
          layout: "full",
          title: "01 / 每日饮食、计划与健康食谱（01–03）",
          caption: "从今日营养摄入总览到早/午/晚/加餐计划编排，再到按高蛋白/低脂/快手餐筛选的精致食谱库。"
        },
        {
          src: "assets/ui-03/detail-1.png",
          layout: "half",
          title: "02 / 训练联动、营养分析与周报可视化（06–08）",
          caption: "展示训练时间轴与加餐建议联动、三大营养素环形占比图、每日热量柱状统计与每周饮食趋势报告。"
        },
        {
          src: "assets/ui-03/detail-2.png",
          layout: "half",
          title: "03 / 健康食谱详情规范矩阵",
          caption: "烤三文鱼糙米餐盘、蓝莓燕麦碗、香烤鸡胸彩蔬沙拉等详情页统一宏量营养标注、食材份量与分步指南。"
        }
      ],
      outcome:
        "通过温暖克制的编辑排版与清晰可读的数据图表，成功让高频营养记录工具呈现出杂志级的生活美学与低压力的日常陪伴感。"
    },

    {
      id: "ue-01",
      number: "04",
      category: "ue",
      categoryLabel: "UNREAL ENGINE",
      categoryZh: "虚幻引擎 5.8 地编关卡",
      isPlaceholder: false,
      themeTint: "#D97745",
      title: "遗弃之境",
      titleEn: "Forsaken Realm — UE 5.8 Medieval Dusk Village Level & Interior Pipeline",
      subtitle: "基于 Unreal Engine 5.8 打造的黄昏中世纪废土山谷村庄关卡，实现 12 栋可进入室内陈设、水洼倒影氛围与 1080p 稳态 60 FPS 实机漫游。",
      year: "2026",
      role: "独立关卡地编 / 灯光氛围 / 模块化室内 / 性能调优",
      duration: "UE 5.8 全管线实机项目（M0–M10b）",
      platform: "PC / Unreal Engine 5.8 (DX11)",
      tools: ["Unreal Engine 5.8", "Blender 5.3", "Landscape", "NavMesh", "Python QA"],
      accentLabel: "UNREAL ENGINE 5.8 · LEVEL ART",
      cover: "assets/ue-01/keyart.jpg",
      coverCaption: "《遗弃之境》M10b 实机 PIE 主视角渲染（CAM_KeyArt_Lit · 1920×1080 · 59.999 FPS / 16.667 ms）",
      summary:
        "《遗弃之境》（Forsaken Realm）是基于 Unreal Engine 5.8 构建的第三人称可漫游中世纪黄昏废土村庄关卡。项目以山谷入村主路为视觉引导轴线，串联村口牌楼、古井篝火广场、酒馆大厅、11 栋功能各异的一层室内建筑，以及远景高地的哥特玫瑰窗废墟教堂与山巅城堡，在保留浓烈落日氛围的同时达成全机位 1080p 稳态 60 FPS。",
      metrics: [
        { value: "60.0 FPS", label: "5 大核心机位冷启动 PIE 实测 16.67 ms 满帧（超 33.3 ms 为 0）" },
        { value: "12 栋室内", label: "守卫室、铁匠铺、酒馆大厅、教堂祭坛等全可进入探索空间" },
        { value: "63,992 面", label: "Blender 5.3 合并 11 组室内家具网格、双 UV 与 91 凸包碰撞" }
      ],
      context:
        "项目围绕「黄昏时分被遗弃的边境山谷村落」展开世界观叙事：既要在宏观地标层面通过村口牌楼框景、石路积水反光、绯红纹章旗帜与山顶教堂剪影形成强烈的一眼记忆点，又要在微观探索层面让玩家以第三人称自由步入村内每一栋建筑，从翻倒的桌凳、铁匠淬火桶、药草柜台与倒下的祭坛烛台中读出环境故事。",
      approach:
        "工作流融合 Blender 5.3 资产建模与 Unreal Engine 5.8 工程化地编管线：外景依托山谷地形与积水石路构建由低到高的纵深构图，以暖橙晚霞、提灯、篝火与酒馆暖窗形成冷暖对比；室内采用模块化建筑外壳与按房间合并的原创家具网格，配合 32 m 剔除距离与 20.5 m 无阴影局部补光控制渲染开销。同时引入自动化 Python Remote Execution 脚本，对 4 m 主路净宽（515/515）、NavMesh 导航连通性（19/19）与 11 处室内入口盒测进行全量回归验证。",
      ueSpecs: [
        { label: "LEVEL", value: "/Game/ForsakenRealm/Maps/LV_ForsakenRealm_Main" },
        { label: "ENGINE", value: "Unreal Engine 5.8 · DX11 · 1920×1080 PIE" },
        { label: "LIGHTING", value: "黄昏大气散射 + 积水反射 + 提灯/篝火/无阴影室内局部补光" },
        { label: "ASSETS", value: "Blender 5.3 模块化外壳 + 11 组室内合并网格（63,992 Tris / 91 凸包）" },
        { label: "NAVIGATION", value: "第三人称实机漫游 · 主路 4 m 净宽 515/515 · NavMesh 19/19" },
        { label: "PERFORMANCE", value: "五机位均帧 59.999 FPS · 均帧耗时 16.667 ms · 最慢帧 16.742 ms" }
      ],
      gallery: [
        {
          src: "assets/ue-01/keyart.jpg",
          layout: "full",
          title: "01 / 黄昏主视角实机渲染（CAM_KeyArt · 60 FPS）",
          caption: "石路积水倒映落日暖霞，前景绯红纹章旗帜与提灯压景，视线沿主路自然聚焦至古井广场、玫瑰窗废墟教堂与山巅城堡。"
        },
        {
          src: "assets/ue-01/gate.jpg",
          layout: "half",
          title: "02 / 村口牌楼框景构图（CAM_A_Gate）",
          caption: "以入村木石门楼作为天然前景画框，两侧红旗对称收束视线，远景教堂尖塔与山顶堡垒层层递进。"
        },
        {
          src: "assets/ue-01/well.jpg",
          layout: "half",
          title: "03 / 古井广场与篝火节点（CAM_B_Well）",
          caption: "村落中轴线核心汇聚点，篝火与纹章旗帜照亮石井细节，仰视角强化废墟教堂与高地城堡的压迫感。"
        },
        {
          src: "assets/ue-01/tavern-hall.jpg",
          layout: "half",
          title: "04 / V12 酒馆大厅实机内景（59.998 FPS）",
          caption: "壁炉火光、吊灯烛台与木构梁柱营造浓郁中世纪室内氛围，兼顾可通行红毯动线与桌面细节陈设。"
        },
        {
          src: "assets/ue-01/top-overview.jpg",
          layout: "half",
          title: "05 / 山谷地形与全村动线鸟瞰（CAM_Top）",
          caption: "完整呈现东西山脊围合地形、入村 S 型石路主轴、建筑群疏密节奏与山顶教堂城堡高差布局。"
        },
        {
          src: "assets/ue-01/interiors-overview.jpg",
          layout: "full",
          title: "06 / M10b 全村 12 处一层室内探索接触表（V01–V11）",
          caption: "守卫室、铁匠铺、民居、长屋、谷仓、牧师居所、药草点、杂货铺、马厩及教堂中殿与祭坛，每栋建筑均独立完成环境叙事摆设与碰撞通道验证。"
        }
      ],
      outcome:
        "《遗弃之境》从 M0 工程搭建推进至 M10b 全村一层内景闭环，不仅完成了具有电影感黄昏氛围的外景与 12 栋可进入室内空间，还沉淀了 Blender 批量资产规范、32 m 剔除优化策略以及 Python 自动化多机位采样与性能压测流程，在 1080p 实机 PIE 中实现全机位稳定 60 FPS。"
    }
  ]
};
