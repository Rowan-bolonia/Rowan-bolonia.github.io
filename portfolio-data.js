/**
 * Rowan 个人作品集核心数据配置（5 个真实 Penpot UI 项目 + Unreal Engine《遗弃之境》）
 * ==============================================================================
 * 所有项目图文、截图路径与个人资料均集中在此文件。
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
      "专注于游戏界面设计（Game UI）、B 端企业级 AI 工作台、高完整度移动产品界面（Mobile UI）与虚幻引擎实时场景创作（Unreal Engine）。收录 5 套系统化高保真 UI 作品与 1 部 UE5.8 实时渲染项目《遗弃之境》。",
    statement:
      "好的数字作品既要经得起一像素一间距的近距离审视，也要在第一秒就传递出清晰的情绪与空间呼吸感。无论是高张力的 16:9 动作游戏 HUD、精密可控的 B 端 AI 数据中台、贴近日常的移动应用，还是沉浸感拉满的虚幻引擎世界，本质都是对秩序、光影与人机体验的持续打磨。",
    stats: [
      { value: "05", label: "高保真 UI 完整作品" },
      { value: "01", label: "UE5 实时渲染项目" },
      { value: "60+", label: "沉淀核心交互界面" }
    ],
    toolStack: ["Penpot", "Figma", "B2B / AI Agent UX", "Unreal Engine 5.8", "UE5 UMG / CommonUI", "Hardware Lumen", "Blender 5.3", "Design System"],
    capabilities: [
      {
        index: "01",
        tag: "INTERFACE",
        title: "游戏 UI、B 端 AI 中台与移动端设计系统",
        desc: "覆盖 16:9 动作游戏 HUD、桌面端复杂多栏 B 端 AI 工作台与多赛道移动产品全流程高保真界面设计。",
        items: ["16:9 游戏 HUD 安全区、UE5 UMG 9-Slice 与 CommonUI 双端映射", "1440×900 B 端复杂数据表格、人机协同审批流与 AI Copilot 架构", "Design Token、母版组件库与极端边界态（空态/限流/骨架屏）闭环", "高完整度可交互 Web 原型与清晰克制的数据可视化"]
      },
      {
        index: "02",
        tag: "REAL-TIME 3D",
        title: "Unreal Engine 5.8 实时创作",
        desc: "在《遗弃之境》V3.9 等三维实时项目中探索 Hardware Lumen 光影、海岸孤城叙事与工程化验收管线。",
        items: ["UE 5.8 海岸地形塑形与大规模孤城关卡搭建", "Hardware Lumen + Hit Lighting 与 7.6° 黄昏光影", "Path Tracer 64spp + OIDN 离线级室内与石雕精渲", "NavMesh 全程实走校验与 Python 自动化性能压测"]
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
        summary: "独立完成《回声频段》16:9 都市动作 RPG 游戏 UI、《脉络智枢》B 端企业级 AI 数据中台及《宠物日常管理手册》《鲜采优选》《轻燃》共五套高保真 UI 设计，并基于 Unreal Engine 5.8 打造实时渲染场景作品《遗弃之境》V3.9。"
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
      resumePdf: "assets/Rowan_Resume.pdf",
      resumeFilename: "Rowan_个人简历.pdf",
      socials: [
        { label: "Penpot", url: "https://design.penpot.app/" },
        { label: "GitHub", url: "https://github.com/Rowan-bolonia" }
      ],
      note: "如需查看 Penpot 原始设计源文件、《遗弃之境》实机演示视频或进一步交流合作，欢迎下载个人简历或随时联系。"
    }
  },

  /**
   * 作品清单：5 个真实 Penpot UI 作品（16:9 游戏 UI + B 端企业级 AI 中台 + 3 套移动产品 UI）+ 1 个 Unreal Engine 作品《遗弃之境》
   */
  projects: [
    {
      id: "ui-04",
      number: "01",
      category: "ui",
      categoryLabel: "GAME UI",
      categoryZh: "16:9 都市潮流动作 RPG 游戏 UI",
      isPlaceholder: false,
      themeTint: "#D9FF00",
      title: "回声频段 // ECHO: FREQUENCY",
      titleEn: "ECHO: FREQUENCY — 16:9 Urban Action RPG Game UI System & UE5 UMG Spec",
      subtitle: "面向 PC 与主机 16:9 宽屏的二次元潮流都市动作 RPG 全套界面系统，涵盖 11 张 Penpot 终审画板、34 个母版组件、PC/Xbox/PS5 三端映射、UE5 UMG 切图规范与可在线试玩的 16:9 交互原型。",
      year: "2026",
      role: "游戏 UI 设计 / 交互原型 / UE5 UMG 规范",
      duration: "11 张 1920×1080 画板 · 34 组件母版",
      platform: "PC / Console · 1920×1080 (16:9)",
      tools: ["Penpot", "Game UI", "UE5 UMG", "CommonUI", "Interactive Demo"],
      accentLabel: "URBAN ACTION RPG · PC & CONSOLE 16:9",
      cover: "assets/ui-04/06-cover.jpg",
      coverCaption: "Studio Preview 总览封面：中央主视觉展示带 Boss 失谐机甲 CR-09 的实机战斗 HUD，四周汇集街区大厅、特工养成、音轨驱动盘与都市委托网络。",
      liveDemo: {
        url: "projects/echo-frequency/index.html",
        label: "在线试玩 16:9 交互原型",
        desc: "包含 6 大可交互界面、Boss CR-09 弱点部位点击打击、金光弹刀/红光极限闪避预警与过载二阶段、PC/Xbox/PS5 键位切换及 6 槽黑胶词条对比。"
      },
      summary:
        "《回声频段 // ECHO: FREQUENCY》是一套面向 PC 与主机 16:9 宽屏的都市潮流二次元动作 RPG 游戏 UI 系统。作品从街头涂鸦机能与复古 CRT 视觉出发，以「暗底 ≥80%、高饱和撞色 <15%」的严格控色比例与「-10° 统一斜切 + 内部 0° 水平纠偏 + 硬描边双层错位阴影」的图形语法，构建出从街区据点大厅、实机战斗 HUD、特工养成、6 槽黑胶驱动盘到都市委托地图与 UE5 UMG 工程规范的完整闭环。",
      metrics: [
        { value: "11 张画板", label: "涵盖 6 大核心 1920×1080 主屏、4 大关键动态状态与组件规范板" },
        { value: "13 Tokens", label: "Penpot 语义色板 + 34 个分级母版组件 + PC/Xbox/PS5 三端按键库" },
        { value: "≤25 DC", label: "配套 UE5 UMG 9-Slice 切图、M_UI_SkewBar 残影材质与 CommonUI 路由规范" }
      ],
      context:
        "16:9 动作 RPG 中，强潮流风格极易与高速战斗视野冲突，且跨 PC/主机界面须前置满足双端映射与 UE5 UMG 性能约束。",
      goals: [
        "打造高辨识度二次元潮流界面，同时保障中心战斗视野通透可读",
        "打通大厅、委托、实机战斗、养成、驱动盘主循环与 4 大动态反馈态",
        "交付 Penpot 组件令牌、UE5 UMG 切图规范与浏览器可玩 16:9 原型"
      ],
      decisions: [
        {
          title: "安全区与控色铁律",
          detail: "1920×1080 严格守住 90%/95% 安全线与中心 1120×680 视野；暗底 ≥80%、撞色 <15%，统一 -10° 斜切与 0° 水平纠偏。"
        },
        {
          title: "跨端组件与 UMG 前置",
          detail: "沉淀 13 Tokens、34 母版与 PC/Xbox/PS5 键帽库；制定 9-Slice、残影血条材质与战斗 HUD ≤25 DrawCalls 规范。"
        },
        {
          title: "体验审校与实机迭代",
          detail: "修正满级强化冲突、消除地图压线、新增驱动盘破 4 件套预警，并升级 Boss CR-09 弱点锁敌与金光弹刀交互。"
        }
      ],
      approach:
        "严守 1920×1080 安全区与中心 1120×680 战斗视野，以 13 Tokens、34 母版与 UE5 UMG 规范前置落地，并通过多轮审校补齐破套装预警、Boss CR-09 弱点锁敌与金光弹反交互。",
      uiSpec: {
        grid: "1920×1080 (16:9) · Action Safe 95% / Title Safe 90% · Center 1120×680 Clear",
        typography: "Inter Tight 900 Italic Hero + Noto Sans SC UI + JetBrains Mono Tabular Metrics",
        palette: ["#090A0F", "#12141B", "#D9FF00", "#FF2A4B", "#00E5FF", "#FF9F1C"],
        highlights: [
          "13 项 Penpot Color Tokens 与 34 个规范母版（四态斜切按钮、S/A/B 稀有度框、三端键帽全集）",
          "战斗 HUD 四角收敛：3 人小队动态切人、Boss CR-09 双层残影血条与失衡槽、S 级连击评级与 3000dB 终结技充能环",
          "完整关键状态设计：CHAIN ATTACK 0.15× 时停劈屏、19% 低血受击 + Xbox 切换、Boss 弱点锁敌与金光弹反预警、驱动盘 4PC 破套装警示"
        ]
      },
      ueSpecs: [
        { label: "DESIGN BASE / DPI", value: "1920×1080 (DPI 1.0) · 4K 2.0x · 21:9 SafeZone 四角象限锚定" },
        { label: "9-SLICE & ATLAS", value: "128×64 斜切按钮 0.25 切角 · 128×128 白模灰度框动态染色复用 S/A/B 品质" },
        { label: "UI SHADERS", value: "M_UI_SkewBar (UV Shear + smoothstep + 0.35s 残影) · M_UI_RadialGauge · RetainerBox CRT" },
        { label: "COMMONUI INPUT", value: "UCommonActivatableWidgetStack 三层栈 · OnInputMethodChanged 自动切换 PC / Xbox / PS5" },
        { label: "MOTION TIMING", value: "Hover 80–120ms Ease Out Expo · 卡片 Stagger 30ms · Chain Attack 140ms 劈屏时停" },
        { label: "PERF BUDGET", value: "战斗 HUD ≤ 25 DrawCalls · 静态节点 Hit Test Invisible · 背包使用 TileView 对象池" }
      ],
      gallery: [
        {
          src: "assets/ui-04/06-cover.jpg",
          layout: "full",
          title: "01 / Studio Preview — 16:9 游戏 UI 系统总览封面",
          caption: "中央聚焦带 Boss 失谐机甲 CR-09 的实机战斗 HUD，四周错落呈现街区大厅、特工养成、音轨驱动盘与都市委托网络。"
        },
        {
          src: "assets/ui-04/01-lobby.jpg",
          layout: "half",
          title: "02 / 街区据点主大厅（Lobby · 1920×1080）",
          caption: "复古音像据点背景配高对比电光黄主行动卡、斜切档案与货币栏、动态频谱及底部 ON AIR 街区广播。"
        },
        {
          src: "assets/ui-04/02-combat.jpg",
          layout: "half",
          title: "03 / 实机战斗 HUD（Combat · 中心 1120×680 视野保护）",
          caption: "正面直面声波机甲 Boss CR-09，四角收纳 3 人小队动态血条、Boss 残影血条与失衡槽、S 级连击评级及 3000dB 终结技环。"
        },
        {
          src: "assets/ui-04/03-agents.jpg",
          layout: "half",
          title: "04 / 特工档案与养成（Agents · LV.58/60）",
          caption: "-10° 斜切硬边大立绘搭配巨型低透明水印、波普角色贴纸、6 维等宽属性面板与六边形雷达图。"
        },
        {
          src: "assets/ui-04/04-loadout.jpg",
          layout: "half",
          title: "05 / 音轨驱动盘装备系统（Loadout · 6 槽黑胶星环）",
          caption: "中央 6 槽黑胶唱盘环绕 + 2PC/4PC 套装激活条，右侧区分闪电/同心波/双轴磁带 3 套专属盘芯图标与词条实时对比。"
        },
        {
          src: "assets/ui-04/05-missions.jpg",
          layout: "half",
          title: "06 / 都市空洞委托网络（Missions · CRT 拓扑地图）",
          caption: "青色荧光城市拓扑网格标定 4 处空洞委托坐标，右侧简报卡整合危级标签、Boss 弱点、稀有度掉落与固定高度出击 CTA。"
        },
        {
          src: "assets/ui-04/state-a-chain.jpg",
          layout: "half",
          title: "07 / State A — CHAIN ATTACK 连携技 0.15× 时停劈屏态",
          caption: "打满失衡槽后触发标志性电光黄/朱红斜切劈屏倒计时，夹缝透出时停压暗的 Boss 核心，VEX 与 SORA 斜切连携卡即时切人。"
        },
        {
          src: "assets/ui-04/state-b-xbox.jpg",
          layout: "half",
          title: "08 / State B — 19% 低血受击红框警示 + Xbox 手柄输入态",
          caption: "全屏四周朱红受击暗角、KIRA 残影低血与 -1,850 HP 告警，全局按键无缝切换为 Xbox 彩色手柄图标（X/A/Y/RT/LB/RB/B）。"
        },
        {
          src: "assets/ui-04/state-c-compare.jpg",
          layout: "half",
          title: "09 / State C — 驱动盘替换词条差异与破套装系统警示",
          caption: "并排对比当前与目标驱动盘，清晰呈现攻击/暴击/暴伤红降绿升差值，并主动预警「替换后将失去电光朋克 4 件套（4PC→3PC）」。"
        },
        {
          src: "assets/ui-04/state-d-boss-parry.jpg",
          layout: "full",
          title: "10 / State D — Boss CR-09 弱点锁敌、过载二阶段与金光弹反预警态",
          caption: "二阶段 46,200 HP 过载血条叠加双肩低音炮青色干扰环、胸口 45° 菱形弱点准星（×1.8 CRIT）及标志性电光黄十字星金光弹反预警横条，层次错落零碰撞。"
        },
        {
          src: "assets/ui-04/00-uikit.jpg",
          layout: "full",
          title: "11 / Design System & UE5 UMG 切图工程规范板",
          caption: "汇总 13 个 Color Tokens 控比、四态斜切按钮层级、S/A/B 品质框、字阶与等宽数字规范、9-Slice 示意图及 PC/Xbox/PS5 映射矩阵。"
        }
      ],
      outcome:
        "交付 11 张 1920×1080 Penpot 终审画板、UE5 UMG 工程规范，以及支持 Boss 弱点打击与金光弹反的 16:9 在线可交互原型，补齐游戏 UI 与引擎落地拼图。"
    },

    {
      id: "ui-05",
      number: "02",
      category: "ui",
      categoryLabel: "B2B AI UI",
      categoryZh: "B 端企业级 AI 数据洞察与智能体中台",
      isPlaceholder: false,
      themeTint: "#2563EB",
      title: "脉络智枢 // NEXUS AI OPS",
      titleEn: "NEXUS AI OPS — Enterprise AI Data Intelligence & Agent Governance Platform",
      subtitle: "面向大型零售与供应链企业的桌面端 AI 数据洞察与智能体协同中台，涵盖实时 KPI 看板、9 列复杂数据表、人机协同审批流（Human-in-the-Loop）、AI Copilot 深度归因、权限熔断治理与 3 大工程边界态。",
      year: "2026",
      role: "独立 B 端产品与 AI 交互设计",
      duration: "10 张终审画板 · 18 Tokens · 18 母版",
      platform: "Desktop Web · 1440×900",
      tools: ["Penpot", "B2B SaaS", "AI Agent UX", "Data Table", "Design System"],
      accentLabel: "ENTERPRISE AI · DATA & AGENT OPS",
      cover: "assets/ui-05/06-cover.png",
      coverCaption: "Studio Preview 总览封面：冷瓷精密企业级风格，中央展示实时指标总览看板，两侧汇集多栏数据洞察表、智能体审批流、AI 对话协控与策略权限治理。",
      summary:
        "《脉络智枢 // NEXUS AI OPS》是一套面向企业级零售运营的桌面端 AI 数据洞察与智能体协同中台。作品以「冷瓷精密工程感（中性表面 ≥88%、语义/AI 点缀 ≤12%）」构建严格 8px 栅格秩序，完整打通从实时异动发现、复杂多栏数据筛选、超额高风险人工兜底审批（Human-in-the-Loop）到 Copilot 深度归因与智能体权限熔断的 B 端闭环。",
      metrics: [
        { value: "10 张画板", label: "涵盖 5 大 1440×900 核心业务屏、3 大关键边界态、规范板与总览封面" },
        { value: "18 Tokens", label: "语义化企业色板 + 18 个分级母版组件 + 48px 标准多栏表格解剖" },
        { value: "HITL 闭环", label: "打通 ≤¥50 万自动放行与超额人工审批、二次审计确认与一键熔断治理" }
      ],
      context:
        "企业引入 AI 智能体处理定价、风控与补货决策时，既面临复杂多栏数据的扫读效率瓶颈，又普遍担忧 AI 越权误操作；常规聊天框式 AI 缺乏可追溯数据依据、风险分流与人工兜底审计机制。",
      goals: [
        "建立高扫读效率的 1440×900 B 端工作台，让异常波动与高风险待办 3 秒内定位",
        "设计「AI 自动归因 + 金额阈值分流 + 人工审批二次校验」的人机协同闭环",
        "补齐桌面端 ⌘K 快捷流、API 限流降级、筛选空态与骨架屏等完整工程边界态"
      ],
      decisions: [
        {
          title: "精密表格与等宽数据秩序",
          detail: "严格 8px 栅格与 48px 行高，文本左对齐、金额/偏离度/置信度等宽右对齐；配套筛选 Chip、勾选批量操作浮条与分页闭环。"
        },
        {
          title: "人机协同与超额风控分流",
          detail: "审批画布显性区分「≤¥50 万自动放行旁路」与「超额人工卡点」，右侧抽屉并排呈现变更前后毛利/日增收对比与审计二次确认。"
        },
        {
          title: "可信 AI 协控与熔断治理",
          detail: "Copilot 展开思考链并附可点击数据引用，右侧同步生成可审批预案；策略中心明示只读/读写权限、置信度滑块与一键熔断开关。"
        }
      ],
      approach:
        "以冷瓷白+钴蓝/靛蓝精密企业语言统一 228px 导航+56px 顶栏骨架，聚焦多栏等宽数字表格、金额阈值人机协同审批流、可信思考链 Copilot 与权限熔断治理。",
      uiSpec: {
        grid: "1440×900 Desktop Web · 228px Rail + 56px Topbar · 8px Grid / 48px Table Row",
        typography: "Noto Sans SC UI + Inter Headings + JetBrains Mono Right-Aligned Tabular Data",
        palette: ["#F8FAFC", "#FFFFFF", "#0F172A", "#2563EB", "#4F46E5", "#0891B2"],
        highlights: [
          "18 项语义 Color Tokens 与 18 个规范母版，中性背景严格 ≥88%，高风险琥珀/朱红仅作精准语义聚焦",
          "沿工单 OPS-2026-0891 贯通全链路数据一致性（¥682,400 / 36 门店 / 124 SKU / 毛利率 18.2%→22.6%）",
          "完整覆盖高风险二次确认弹窗、⌘K 全局命令面板及「API 限流告警 + 筛选空态 + 骨架屏加载」三合一异常态"
        ]
      },
      gallery: [
        {
          src: "assets/ui-05/06-cover.png",
          layout: "full",
          title: "01 / Studio Preview — B 端企业级 AI 数据洞察中台总览封面",
          caption: "以冷瓷精密网格为底，中央聚焦实时指标总览看板，四周汇集异动数据表、智能体审批流、AI 协控与权限治理。"
        },
        {
          src: "assets/ui-05/01-dashboard.png",
          layout: "half",
          title: "02 / 实时指标总览看板（1440×900）",
          caption: "4 张 KPI + 迷你折线卡、GMV 实际达成 vs AI 预测双曲线异常标注、右侧 AI 实时归因侧栏与高优先级动态队列。"
        },
        {
          src: "assets/ui-05/02-datatable.png",
          layout: "half",
          title: "03 / 复杂多栏数据洞察表格（1440×900）",
          caption: "多维复合筛选 Chip、勾选 3 行亮起的批量操作浮条、9 列右对齐等宽金额/偏离度/置信度条与完整分页器。"
        },
        {
          src: "assets/ui-05/03-workflow.png",
          layout: "half",
          title: "04 / 智能体审批流与人机协同画布（1440×900）",
          caption: "5 节点流程图含「≤¥50 万自动放行旁路」与高亮人工审批卡点，右侧决策抽屉展示变更前后指标对比与合规核查。"
        },
        {
          src: "assets/ui-05/04-copilot.png",
          layout: "half",
          title: "05 / AI 对话协控与深度归因工作台（1440×900）",
          caption: "左侧 OpsCopilot 展示可折叠思考链与内联 SKU 引用，右侧联动生成归因分解图、TOP 5 异常表与一键发起审批预案。"
        },
        {
          src: "assets/ui-05/05-governance.png",
          layout: "half",
          title: "06 / 智能体策略与权限治理中心（1440×900）",
          caption: "顶部在线率/Token 配额/人工介入率三联卡，下方 2×2 智能体卡片清晰管理放行上限、置信度阈值、读写权限与一键熔断。"
        },
        {
          src: "assets/ui-05/state-a-confirm.png",
          layout: "half",
          title: "07 / State A — 高风险调价审批二次确认弹窗",
          caption: "超出 ¥500,000 自动阈值时强制弹出二次校验框，明示门店/SKU/金额影响、操作人审计留痕与必填审批备注。"
        },
        {
          src: "assets/ui-05/state-b-cmdk.png",
          layout: "half",
          title: "08 / State B — ⌘K 全局命令面板与智能体即时唤起",
          caption: "桌面端高频键盘快捷入口，输入关键词同步分组呈现 AI 即时分析指令、匹配看板与待审批工单。"
        },
        {
          src: "assets/ui-05/state-c-empty-skeleton.png",
          layout: "half",
          title: "09 / State C — 异常边界态（限流降级 / 筛选空态 / 骨架屏）",
          caption: "同屏呈现顶部 API 同步延迟限流告警、禁用导出态、表格筛选无匹配结果空态引导以及右侧详情抽屉标准骨架屏。"
        },
        {
          src: "assets/ui-05/00-uikit.png",
          layout: "full",
          title: "10 / Design System & B2B UI Kit 企业级界面规范板",
          caption: "系统汇总 18 项语义 Color Tokens、5 级等宽数据字阶、五态按钮与筛选组件、状态/风险徽章、智能体头像及 48px 标准数据行解剖。"
        }
      ],
      outcome:
        "完整沉淀 10 张高保真 B 端终审画板、18 项语义色板与 18 个母版组件，全面验证桌面端高密度数据排版、人机协同审批闭环与异常边界态掌控能力。"
    },

    {
      id: "ui-01",
      number: "03",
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
        "多宠家庭喂食、驱虫与换粮配比易混淆，外出托付口头交接隐患多；现有工具偏冰冷表格或泛社区，缺结构化“家庭照护手册”。",
      goals: [
        "建立猫狗双宠隔离且可总览的架构，高频打卡 3 秒内完成",
        "将换粮克重、药箱盘点等隐性经验转化为可视化计算工具",
        "输出可一键转发给亲友/宠托师的标准外出托付 SOP"
      ],
      decisions: [
        {
          title: "全局双宠视图切换",
          detail: "高频页顶部贯通「全部 / 布丁 / 栗子」胶囊切换器，单宠深度记录与双宠聚合进度无缝切换、互不干扰。"
        },
        {
          title: "去焦虑编辑杂志风",
          detail: "用暖宣纸与陶土砖红替代诊所蓝，搭配轻线稿与实拍卡片，消解医疗提醒与月度预算页的阅读压迫感。"
        },
        {
          title: "场景化痛点工具箱",
          detail: "设计 7 日换粮配比滑块、居家自查分级与药箱效期盘点，以及一键去冗余的「外出托付纯享截图模式」。"
        }
      ],
      approach:
        "以暖宣纸+陶土砖红杂志风重构高频工具，贯通双宠切换架构，并用 7 日换粮计算器、药箱分级盘点及外出托付纯享截图模式解决真实养宠卡点。",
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
        "在 Penpot 沉淀 10 大核心模块与 50+ 细颗粒状态及编辑弹层原型，兼顾高频工具效率与杂志级生活温度。"
    },

    {
      id: "ui-02",
      number: "04",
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
        "传统生鲜 App 促销红弹窗与角标噪音重、削弱食材信任感；餐饮小 B 商户高频批量补货时，逐个点选 SKU 链路冗长低效。",
      goals: [
        "以清爽源头视觉与透明溯源机制，强化新鲜感与选品扫描效率",
        "为餐饮小 B 商户打通不干扰家庭用户的清单式极速批采路径",
        "交付覆盖逛购、溯源、批量加购至冷链履约的研发级组件规范"
      ],
      decisions: [
        {
          title: "视觉降噪归还食材",
          detail: "以森绿与暖米白为底，鲜果橙严控在价格与主 CTA，统一产地背书、克重规格与一键加购卡片层级。"
        },
        {
          title: "质量背书决策前置",
          detail: "提炼「品质溯源与批次质检报告弹层」，在加购决策当下直接提供产地批次与检疫透明背书。"
        },
        {
          title: "B+C 融合批采工作台",
          detail: "独立规划「08 批量采购」常用清单与步进改量三步闭环；确认订单页显性区分普通配送与冷链预约时段。"
        }
      ],
      approach:
        "用源头森绿+米白底视觉降噪，将品质溯源与批次质检弹层前置，并独立打造餐饮常用清单批量采购工作台与冷链透明结算链路。",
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
        "系统产出 13 主流程页与 8 组业务弹层组件体系，实现品牌新鲜感、质量信赖度与 B/C 双端采购效率的平衡。"
    },

    {
      id: "ui-03",
      number: "05",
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
        "多数控卡工具用高对比警报色制造“热量焦虑”，导致用户短期流失；且训练日程与饮食记录割裂，练前练后不知如何配餐。",
      goals: [
        "重构低压力的每日热量与三大营养素追踪，提升可持续打卡黏性",
        "打通训练时间轴与四餐配餐联动，直接给出可执行饮食方案",
        "建立轻量化多维营养图表与每周饮食复盘正反馈"
      ],
      decisions: [
        {
          title: "温和去焦虑情绪定调",
          detail: "采用燕麦白、烘焙深咖与暖棕数据色替代红绿警报，用质感食物主图与温和文案消解工具冷感。"
        },
        {
          title: "首屏降维与四餐编排",
          detail: "将 2,000 kcal 目标与蛋白/碳水/脂肪收敛为一屏概览，搭配按高蛋白/快手筛选的食谱库降低记录阻力。"
        },
        {
          title: "训练联动与极简可视化",
          detail: "围绕 18:30 训练节点自动匹配练前加餐与练后补给；去除冗余网格线呈现环图/柱图/周趋势并支持周报分享。"
        }
      ],
      approach:
        "以燕麦白+烘焙深咖弱化控卡焦虑，收敛首页热量与营养概览，打通训练时间轴配餐建议，并用极简无网格线多维图表沉淀周报正反馈。",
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
        "完成 9 大核心模块、5 套标准食谱详情、7 组弹层及 3 维轻量图表体系，让高频控卡工具具备杂志级陪伴质感。"
    },

    {
      id: "ue-01",
      number: "06",
      category: "ue",
      categoryLabel: "UNREAL ENGINE",
      categoryZh: "虚幻引擎 5.8 场景与地编",
      isPlaceholder: false,
      themeTint: "#D98A45",
      title: "遗弃之境 · V3.9 弃港与荒败街区",
      titleEn: "The Forsaken Realm — UE 5.8 Hardware Lumen & Path Tracer (v3.9-scene-final)",
      subtitle: "基于 Unreal Engine 5.8（DX12 / Hardware Lumen + Path Tracer）打造的临海绝壁中世纪孤城与搁浅弃港关卡，涵盖 35 组建筑群、207.9 m 全程实机漫游、30s 1080p 实机精剪宣传片与 10 镜 2880p 超采样成品。",
      year: "2026",
      role: "独立关卡地编 / 灯光渲染 / 资产与自动化 QA",
      duration: "UE 5.8 终版（v3.9-scene-final）",
      platform: "PC / Unreal Engine 5.8 (DX12 · SM6)",
      tools: ["Unreal Engine 5.8", "Hardware Lumen", "Nanite", "Path Tracer", "Blender 5.3", "Python QA"],
      accentLabel: "UNREAL ENGINE 5.8 · V3.9 FINAL",
      cover: "assets/ue-01/01-harbor-fortress.jpg",
      coverCaption: "《遗弃之境》V3.9 终稿主视觉：废土海港搁浅残船与悬崖孤城（UE 5.8 Hardware Lumen · 2880×1620 超采样至 1080p）",
      summary:
        "《遗弃之境》（The Forsaken Realm · v3.9-scene-final）是基于 Unreal Engine 5.8（DX12 / SM6 / Hardware Lumen）打造的临海绝壁中世纪废土孤城与弃港实机关卡。项目以 7.6° 金色黄昏余晖贯通西南搁浅残船栈桥、海湾防波城墙、密林拒马村门、水井余烬集市、紧凑中世纪主街、可进入壁炉酒馆与山顶哥特大教堂，完整打通从海港登岸至教堂门廊 207.93 m 无缝第三人称漫游体验。",
      metrics: [
        { value: "35 组建筑", label: "12 栋核心楼 + 22 栋街区楼 + F08 遗迹，含 27,880 HISM 植被/散件" },
        { value: "207.9 m", label: "栈桥默认出生实走至教堂前廊（3,810 帧零掉落、48/48 NavMesh 贯通）" },
        { value: "33.7–45.5", label: "DX12 SM6 硬件 Lumen + Hit Lighting 1080p Epic 十镜实测 FPS" }
      ],
      context:
        "V3.9 终版在既有中世纪废土村庄基础上向西南海岸延伸，重塑了 70,281 个地形采样点以开凿海湾、弯坡与堤岸，构建出「搁浅残船与破损栈桥 → 密林门楼拒马防线 → 水井余烬集市与中世纪主街 → 山顶哥特主教堂与海崖城堡」四段递进式空间叙事。既追求 7.6° 落日金海与冷色港湾水面的强氛围视觉冲击，也要求每一处海岸坡脚散石、栈桥木板与室内门道均经得起第三人称近距离实走检验。",
      approach:
        "渲染端全面升级至 DX12 / SM6 硬件 Lumen 与反射 Hit Lighting（Epic 1080p 实时运行，10 张精修外景以 2880×1620 超采样导出），并对酒馆壁炉内景与哥特玫瑰花窗采用独立 MRQ 进程执行 Path Tracer 64spp + OIDN 2.3.1 降噪精渲。资产与工程端结合 Blender 5.3 原创 12.1×4.0 m 横倾 16° 残船、塌瓦屋顶、封窗木板、撕裂摊棚与 Nanite 双 UV 网格，配套 Python Remote Execution 自动化脚本完成 2,358 个散件逐顶点零离地扫描、636+222 段 4 m 净宽扫掠、207.93 m 逐帧走测与十镜时序性能回归。",
      ueSpecs: [
        { label: "BUILD / LEVEL", value: "v3.9-scene-final · /Game/ForsakenRealm/Maps/LV_ForsakenRealm_Main" },
        { label: "RENDER PIPELINE", value: "UE 5.8 · DX12 SM6 · Hardware Lumen + Hit Lighting + Path Tracer 64spp (OIDN)" },
        { label: "WORLD & ASSETS", value: "1,018,081 地形采样 · 35 组建筑 · 683 静态网格 + 27,880 HISM · Blender 5.3 Nanite" },
        { label: "LIGHTING MOOD", value: "7.6° 落日金色余晖 · 港湾水洼反射 · 提灯/余烬炭圈与壁炉暖光引导" },
        { label: "PLAYABILITY QA", value: "207.93 m 实走 74.09 s（3,810 帧零阻塞）· 48/48 NavMesh · 2,358 散件零离地" },
        { label: "BENCHMARK", value: "1080p Epic 100% 渲染十镜实测 33.66–45.52 FPS（21.97–29.71 ms · 显存峰值 7.65 GiB）" }
      ],
      video: {
        src: "assets/ue-01/forsaken-realm-30s.mp4",
        poster: "assets/ue-01/01-harbor-fortress.jpg",
        caption: "《遗弃之境》V3.9 实机演示精剪片（30s · 1080p 24fps）：完整串联海港残船、黄昏栈桥、绝壁孤城、村门水洼、中世纪主街、水井集市、壁炉酒馆、哥特玫瑰花窗与全景鸟瞰。"
      },
      gallery: [
        {
          src: "assets/ue-01/01-harbor-fortress.jpg",
          layout: "full",
          title: "01 / 废土海港搁浅残船与悬崖孤城（Lumen 2880p 超采样）",
          caption: "横倾 16° 搁浅残船、破帆渔网与断链锚定冷色海湾前景，熄灭烽火塔后方展开悬崖防波城墙、哥特大教堂与山巅双塔。"
        },
        {
          src: "assets/ue-01/02-pier-sunset.jpg",
          layout: "half",
          title: "02 / 黄昏栈桥、木吊机与金色海面（Lumen 2880p 超采样）",
          caption: "7.6° 落日逆光勾勒栈桥破口、港口木吊机与悬灯剪影，成为第三人称玩家默认登岸出发的视觉起点。"
        },
        {
          src: "assets/ue-01/03-seacliff-fortress.jpg",
          layout: "half",
          title: "03 / 临海绝壁防波城墙与修道院双塔（Lumen 2880p 超采样）",
          caption: "35 组层叠半木结构建筑群依海崖防波城墙盘踞而起，与后方修道院钟楼、圆锥哨塔及冷峻山脊形成史诗天际线。"
        },
        {
          src: "assets/ue-01/04-forest-gate.jpg",
          layout: "half",
          title: "04 / 密林村门拒马防线与石板水洼倒影（Lumen 2880p 超采样）",
          caption: "石拱门楼、木质拒马防线与双侧暖光提灯收束视线，湿润石板路的水洼精准映射硬件 Lumen Hit Lighting 暖光倒影。"
        },
        {
          src: "assets/ue-01/05-wasteland-market.jpg",
          layout: "half",
          title: "05 / 废土水井集市、余烬篝火与大教堂（Lumen 2880p 超采样）",
          caption: "破损撕裂摊棚、压低至地面的循环火烟炭圈与散落货箱共同构建荒败村落中轴广场，远景仰望哥特主教堂。"
        },
        {
          src: "assets/ue-01/06-cathedral-sea.jpg",
          layout: "half",
          title: "06 / 哥特钟楼尖塔俯瞰落日金海（Lumen 2880p 超采样）",
          caption: "高位机位呈现哥特石雕钟楼、锥形木石塔顶与错落屋瓦，背景铺展波光粼粼的落日金色海平面。"
        },
        {
          src: "assets/ue-01/07-medieval-street.jpg",
          layout: "half",
          title: "07 / 紧凑中世纪主街纵深与哥特主教堂（Lumen 2880p 超采样）",
          caption: "绯红纹章连旗、木构连廊、封窗钉板与两列暖灯共同压缩街道纵深感，自然引导视线直达井市与主教堂。"
        },
        {
          src: "assets/ue-01/08-epic-aerial.jpg",
          layout: "full",
          title: "08 / 海港至大教堂全景鸟瞰与全地形展示（Lumen 2880p 超采样）",
          caption: "1,018,081 采样地形一镜尽收：西南搁浅残船与海湾栈桥沿密林弯坡盘旋进入悬崖孤城，完整展示 207.9 m 探索动线。"
        },
        {
          src: "assets/ue-01/09-tavern-pathtracer.jpg",
          layout: "half",
          title: "09 / 酒馆壁炉暖光内景（Path Tracer 64spp + OIDN 2.3.1）",
          caption: "独立 MRQ 路径追踪精渲，细腻还原壁炉火光、木梁纹理、吧台瓶罐与完整原创桌椅家具陈设的物理漫反射阴影。"
        },
        {
          src: "assets/ue-01/10-rosewindow-pathtracer.jpg",
          layout: "half",
          title: "10 / 哥特教堂玫瑰花窗与石雕特写（Path Tracer 64spp + OIDN 2.3.1）",
          caption: "路径追踪特写呈现风化砖石质感、镂空玫瑰花窗几何结构与木质脚手架在低角度黄昏光下的真实微阴影细节。"
        }
      ],
      outcome:
        "《遗弃之境》V3.9 终版实现了从单村落原型到「海港—孤城—室内」一体化完整海岸关卡的跨越：不仅交付了 30s 1080p 实机演示精剪片与 10 张 2880p 超采样 Hardware Lumen / Path Tracer 64spp 电影级成图，更通过自动化脚本完成 207.93 m 实走、2,358 散件零离地复扫及 DX12 Epic 十镜 33.7–45.5 FPS 稳态性能封版。"
    }
  ]
};
