# 《回声频段 // ECHO: FREQUENCY》Codex（小C）制作执行提示词

> **协作分工**：小C（Codex）负责在 Penpot 中全量落地高保真游戏 UI 设计稿、组件库与状态变体，并同步完善工程交付证据；小G（Antigravity）负责后续视觉、交互、安全区与 UE5 UMG 落地标准的严格审核。  
> **使用方式**：将下方分隔线内的完整 Prompt 直接复制发给小C（Codex）。

---

```markdown
# 任务指令：制作 16:9 都市潮流二次元动作 RPG 游戏 UI《回声频段 // ECHO: FREQUENCY》

你是 **小C（Codex）**，担任本次作品集旗舰游戏 UI 项目的主美与 UI 系统制作工程师。
你的任务是严格基于本地已完备的设计规范、UE5 UMG 工程文档、1:1 交互参考原型与 5 张原创二次元高清美术素材，在 **Penpot**（通过 Penpot MCP）中从零高质量搭建整套 **`1920 × 1080`（16:9）** 游戏 UI 设计文件、Design System 组件库与关键交互态，完成后输出结构化交付自检报告，提交给 **小G** 进行 Art & UX 终审。

---

## 一、开始前必读的权威本地参考包（禁止臆造规格）

请先读取以下本地文件，100% 对齐视觉定调、色值、文案、数值与布局结构：

1. **Penpot 设计规范文档**：
   `C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\docs\Penpot_Design_Spec.md`
2. **UE5 UMG 工程与切图规范**：
   `C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\docs\UE5_UMG_Engineering_Spec.md`
3. **1:1 视觉与交互基准原型（已核验零报错，严格参照其布局与信息密度）**：
   - `C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\index.html`
   - `C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\styles.css`
   - `C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\game-data.js`
   - `C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\app.js`
4. **5 张可直接导入的原创二次元高清美术素材（严禁使用灰色占位框替代！）**：
   - 街区据点大厅背景（16:9）：`C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\assets\lobby-bg.jpg`
   - 高架桥战斗实机场景（16:9）：`C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\assets\combat-bg.jpg`
   - S 级特工 KIRA 立绘（电感 VOLT）：`C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\assets\agent-kira.jpg`
   - S 级特工 VEX 立绘（炽燃 BLAZE）：`C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\assets\agent-vex.jpg`
   - A 级特工 SORA 立绘（零度 FROST）：`C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\assets\agent-sora.jpg`

---

## 二、核心视觉语言与不可妥协的红线（小G 审核必查项）

- **题材风格**：二次元潮流都市动作 RPG（**绝区零 ZZZ × Persona 5** 街头涂鸦机能 × 复古 CRT 视觉张力），告别廉价通用暗黑风。
- **画布与安全区（1920 × 1080 基准）**：
  - 动作安全区 95%：左右 `48px`，上下 `28px`（HUD 装饰与小地图外缘不可越界）。
  - 标题与核心交互安全区 90%：左右 `96px`，上下 `54px`（主按钮、导航、血条关键数字必须落在此内）。
  - **战斗视野中心保护区**：中心 `1120 × 680` 区域严禁任何常驻战斗 HUD 遮挡，所有战斗信息必须干净收敛在屏幕四角与顶中。
- **色彩 Token 与严格占比控制**：
  - 基础暗底（占画面 ≥ 80%）：`surface.void` `#090A0F`、`surface.carbon` `#12141B`、`surface.elevated` `#1B1E29`、`surface.paper` `#F5F7FA`、`border.ink` `#050608`。
  - 高饱和潮流撞色（全屏占比严格 `< 15%`）：
    - `brand.volt` `#D9FF00`（电光柠黄：主聚焦、主行动 CTA、高连击评级）
    - `semantic.crimson` `#FF2A4B`（冲击朱红：终结技、Boss 失衡警报、受击警示、炽燃属性）
    - `semantic.cyan` `#00E5FF`（声波电青：能量条、扫描网格、零度属性）
    - 稀有度：`rarity.S` `#FF9F1C` / `rarity.A` `#B16CEA` / `rarity.B` `#29B6F6`
- **辨识度图形语法**：
  1. **统一斜切与内部纠偏**：主卡片、进度条、按钮统一 **`-10°` 斜切**（或左上/右下切角），但内部正文、数字、图标必须 **`0°` 水平纠偏**，保证易读性。
  2. **双层漫画硬投影**：主按钮与核心贴纸采用 `4px 4px 0 #000` / `6px 6px 0 #FF2A4B` + `2–3px` 黑色硬描边，避免大面积脏糊模糊投影。
  3. **微肌理层次**：深色大底板叠加 `3%–5%` 透明度的半色调波点（Halftone）、45° 警示斑马斜纹或极轻 CRT 扫描线。
  4. **等宽数字规范**：所有血量、伤害、倒计时、暴击率等战斗/数值字段使用等宽字体（`JetBrains Mono` / 等宽数字），防止跳动抖动。
  5. **双端输入映射**：所有核心操作按钮必须附带清晰按键胶囊（默认展示 PC 键鼠 `[LMB][SPACE][E][Q][ESC]`，并在规范页及状态页提供 Xbox `(X)(A)(Y)(RT)(LB)(RB)` 与 PS5 `(□)(×)(△)(R2)(L1)(R1)` 对照）。

---

## 三、Penpot 分阶段制作任务（请按顺序推进，严禁改动现有 3 套移动端旧作品！）

> **Penpot 环境注意**：请先通过 Penpot MCP 检查当前打开的文件。仅在新建或指定的 **`ECHO: FREQUENCY · 都市潮流动作 RPG UI`** 文件内操作，**绝对不要修改** Rowan 原有的《宠物日常管理手册》《鲜采优选》《轻燃》任何画板！

### Phase 1 · 建立 Tokens 与 `00 · Design System & UI Kit` 页面
1. 在 Penpot 中配置完整 Color Tokens（上述全部 Surface / Brand / Semantic / Rarity 色值）及字阶样式（Display Hero 72–108px Black Italic / Screen Title 36–44px / Card Heading 22–28px / HUD Metrics Mono / Body 14–15px）。
2. 新建页面 **`00 · Design System & UI Kit`**，搭建一块高密度作品集级总规范板（推荐 `2400 × 1500` 或 `1920 × 1200`），必须包含：
   - Color Token 色卡与主/辅/点缀色占比规范条；
   - Typography 字体层级与等宽数字示例；
   - 按钮四态组件母版（`Primary Volt` / `Burst Crimson` / `Secondary Ghost` / `Disabled 40%`，统一 `-10°` 斜切与硬阴影）；
   - S / A / B 稀有度品质边框组件母版；
   - PC / Xbox / PS5 三端按键图标库组件（`ICON/Key/PC/*`、`ICON/Key/Xbox/*`、`ICON/Key/PS5/*`）；
   - UE5 UMG 9-Slice 九宫格切片示意图 + `M_UI_SkewBar` / `CommonUI` 工程标注块。

### Phase 2 · 构建 `01 · Core Screens · 1920×1080` 核心 6 大画板
新建页面 **`01 · Core Screens · 1920×1080`**，横向间距 `160px` 整齐排布以下 **6 块 `1920 × 1080` 高保真画板**（全部导入真实的 5 张本地原画素材）：

1. **`01 · 街区大厅 Lobby`（`1920 × 1080`）**
   - 底层导入 `lobby-bg.jpg` + 左右压暗暗角，保持中央录像带据点桌面清晰可见；
   - 左上斜切档案卡（`LV.54` / `ROWAN_09` + 经验条），右上电量 `186 / 240`、霓虹币 `1,284,600`、菲林 `4,820`；
   - 左侧高冲击品牌区：`FREQ-09 // LIVE BROADCAST · 22:45` 朱红贴纸 + 巨型斜体 `ECHO: FREQUENCY / 回声频段` + 动态音频频谱条；
   - 右侧 5 卡片斜切导航矩阵：`01 都市委托·出击`（主 `#D9FF00` 电光黄 + `#FF2A4B` 硬投影 + `[ENTER] ▶`）+ `02 实机战斗试玩` / `03 特工养成档案` / `04 音轨驱动盘` / `05 UI Kit & UMG`；
   - 底部 `ON AIR` 街区广播滚动条 + 快捷按键提示。
2. **`02 · 实机战斗 HUD`（`1920 × 1080`）**
   - 底层导入 `combat-bg.jpg`，严格保证屏幕中心 `1120 × 680` 完全通透无遮挡；
   - 左上 3 人小队动态血条组：主控 `KIRA`（大斜切卡 + 头像 + `11,420 / 11,420` 血条与白残影 + 青色能量条）+ 后台 `VEX [2]`、`SORA [3]` 紧凑切人卡；
   - 顶中 Boss 血条组：`BOSS // LV.60 失谐机甲 · CR-09「回声吞噬者」` + `82,400 / 100,000` 斜切双层残影血条 + `DAZE 68%` 黄色失衡积累条；
   - 右上动态连击评级（波普巨型 **`S`** + `42 HITS` + `STYLE OVERDRIVE`）+ 下方 `ACTIVE OBJECTIVE`（`02:48` 倒计时与阶段目标）；
   - 右下动作技能组：普攻 `[LMB]`、极限闪避 `[SPACE]`、强化特殊技 `45 EN [E]`、以及核心视觉亮点 **终结技 `3000 dB` 发光环形充能槽 `[Q]`**；
   - 可在画板安全区叠加 1 组可选隐藏图层 `Guides / SafeZone 90% & 95%` 方便面试官查看。
3. **`03 · 特工养成 Agents`（`1920 × 1080`）**
   - 深色微肌理底板 + 顶部警示斑马斜纹 + 背后巨型斜体 `KIRA` 低透明水印；
   - 顶部栏：`[ESC] 返回大厅` + `03 // AGENT ROSTER & UPGRADE` + 3 个斜切 Tab（`基础属性 STATS` 选中态 / `技能倍率 SKILLS` / `音轨驱动 EQUIP`）；
   - 左侧 3 人特工切卡列（`KIRA` 电光黄激活外移态 / `VEX` / `SORA`，均贴真实头像）；
   - 中央大立绘展示区：斜切电光黄装饰背板 + `agent-kira.jpg` 硬边立绘 + 左下白色波普贴纸（金橙 `S` + `KIRA` + `绮罗 · 零号滑板刀客 · 第九声波小队`）+ 右上角色语录浮签；
   - 右侧属性详情卡：`LV.60 / 60` + 6 项核心属性格（HP / ATK / CRIT / CDMG / IMPACT / ANOMALY 等宽数字）+ 6 维属性雷达图（爆发/机动/失衡/生存/暴击/异常）+ 底部电光黄斜切 `⚡ 强化突破 LEVEL UP +1` CTA。
4. **`04 · 音轨驱动盘 Loadout`（`1920 × 1080`）**
   - 顶部特工快速切换胶囊（`KIRA / VEX / SORA`）；
   - 左侧核心视觉：**6 槽黑胶唱盘星环**（中央黑胶唱片 + KIRA 圆形头像 + `SLOT I` 标签，外圈严格几何居中环绕 `I–VI` 6 枚圆形驱动盘槽位，槽位 I 激活发光）+ 下方套装效果激活条（`电光朋克 4PC 已激活` + `零度磁带 2PC`）；
   - 右侧库存管理：槽位与稀有度筛选条（全部 / S 级 / A 级 / B 级）+ 3 列驱动盘卡片（顶部 S/A/B 稀有度色条 + `已装配` 徽章）+ 底部词条实时对比栏（含攻击/暴击/暴伤绿升 ▲ 红降 ▼ 对比数值与 `替换装配 EQUIP` 按钮）。
5. **`05 · 都市委托地图 Missions`（`1920 × 1080`）**
   - 深色 CRT 青色网格拓扑底图 + 顶部难度切换（`标准难度 NORMAL` / `极危挑战 EXTREME ×1.5`）；
   - 左侧荧光街区节点地图：虚线拓扑连线 + 4 个菱形空洞委托坐标节点（`91 失真高架桥` 选中态、`94 午夜录像带`、`97 旧港集装箱群`、`02 末班车频段`）+ 分区编号水印；
   - 右侧倾斜委托简报卡：`REQ-091 // 高架霓虹回廊` + `EXTREME 极危` 红标 + 简报描述 + 推荐等级/奖励倍率双格 + 目标 Boss 与属性弱点条 + S/A/B 掉落预览芯片 + 固定高度的底部 `▶ 立即部署出击 DEPLOY` 主按钮（严禁按钮高度异常拉伸）。
6. **`06 · Studio Preview 作品集总览封面`（`1920 × 1080`）**
   - 参考 Rowan 作品集的封面展示质感，以深色潮流网格为底，主视觉突出展示 `02 实机战斗 HUD` + 两侧错落斜切叠放 `01 街区大厅`、`03 特工养成`、`04 驱动盘`、`05 委托地图` 缩略预览，配 `ECHO: FREQUENCY // 16:9 URBAN ACTION RPG UI SYSTEM` 封面大标与标签（`PC & Console 16:9` / `Penpot Tokens` / `UE5 UMG Spec`），便于后续直接作为作品集卡片封面与详情 Hero 图。

### Phase 3 · 构建 `02 · States & Overlays` 关键动态交互态页面
新建页面 **`02 · States & Overlays`**，制作 3 块 `1920 × 1080` 关键状态示范画板（最能体现游戏 UI 专业度）：
1. **`State A · CHAIN ATTACK 连携技劈屏时停态`**：战斗画布压暗 + 中央电光黄/朱红斜切大横幅 `CHAIN ATTACK !!` + 倒计时条 + 左右两张大尺寸斜切队友连携选择卡（`VEX` / `SORA` + 切人键位 + `+18,500 DMG` 标识）。
2. **`State B · 受击低血红框警示 + Xbox 手柄输入态`**：展示屏幕四周朱红受击径向暗角、KIRA 低血量警告态、以及全界面按键胶囊从 PC 键鼠无缝切换为 Xbox 彩色手柄图标（`X / A / Y / RT / LB / RB`）的效果。
3. **`State C · 驱动盘装备替换词条差异对比态`**：选中未装配的 S 级高阶驱动盘，突出显示绿色上升（`▲ +45 ATK / +2.4% CRIT`）与红色下降（`▼ -4.8% CDMG`）的清晰对比视觉与高亮确认按钮。

---

## 四、命名与工程边界约束

1. **规范图层与组件命名**：所有母版组件采用分级命名（如 `BTN/Primary/Volt`、`HUD/Boss/HealthBar`、`CARD/Agent/RailItem`、`ICON/Key/PC/Q`），画板内不得出现大量未整理的 `Rectangle 123` 垃圾冗余图层。
2. **禁止破坏与越界**：
   - 不要修改本地作品集根目录（`index.html`、`portfolio-data.js`、`styles.css`、`app.js`）；
   - 不要执行 `git push` 或部署操作（等待 **小G** 审核通过并由 Rowan 拍板后再统一合入作品集）；
   - 如在制作过程中发现 `projects/echo-frequency/` 参考原型存在微小视觉或交互可优化处，可记录在交付报告中或轻量同步优化，但必须保持 `index.html` 浏览器零报错。

---

## 五、完成后必须提交给【小G】审核的交付清单

全部制作完成后，请在本地生成交付自检报告：
`C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\docs\Delivery_Report.md`

并在最终回复中清晰列出：
1. **Penpot 文件信息**：文件名、全部 Page 列表、每页已创建的 Board 名称与精确尺寸（`1920 × 1080`）、已建 Color Tokens 数量与母版组件列表；
2. **素材核验确认**：确认 5 张原创二次元高清图均已真实嵌入对应画板且无拉伸变形/截断；
3. **截图或预览导出路径**：将每个核心画板的导出 PNG 存入 `C:\Users\徐逢辰\orca\workspaces\作品集\vendace\projects\echo-frequency\exports\`（命名如 `00-uikit.png`、`01-lobby.png` ~ `06-cover.png`、`state-a-chain.png` 等），方便 **小G** 逐张做像素级视觉与排版审查；
4. **自检结果与待小G审核项**：逐条自检安全区、文字截断/重叠、斜切纠偏、撞色比例、双端键位完整性，并标出任何需要小G重点复核的细节。
```

---

## 附：小G 审核验收标准（Review Rubric · 供 Rowan 与小G后续逐项打分）

| 审核维度 | 核心验收点 | 否决红线（不通过需退回小C返工） |
| --- | --- | --- |
| **1. 潮流风格与视觉张力** | ZZZ × P5 街机机能感明显，硬描边 + 错位硬阴影 + 微肌理到位，撞色占比 `<15%` | 画面像普通暗黑 SaaS 后台、阴影发脏、荧光黄/红滥用刺眼 |
| **2. 安全区与视野通透度** | 90%/95% 安全区合规；战斗 HUD 中心 `1120×680` 视野完全无遮挡 | 按钮或血条紧贴屏幕边缘、战斗中心被弹窗或装饰挡住 |
| **3. 斜切与排版易读性** | `-10°` 斜切统一、内部文字/图标 `0°` 纠偏、数值使用等宽字体 | 中文被裁切/重叠、段落整体歪斜难读、字号层级混乱 |
| **4. 真实素材与构图品质** | 5 张原创二次元高清图全部嵌入，角色立绘居中破框、背景暗角层次清晰 | 出现占位灰块、图片比例压扁拉伸、头像裁切掉人物头部 |
| **5. 双端映射与组件规范** | Penpot Tokens 绑定完整，组件母版与图层命名清晰，PC/Xbox/PS5 映射成体系 | 硬编码乱色、按键提示缺失或 PC/手柄混用错乱 |
| **6. UE5 UMG 落地闭环** | 9-Slice 标注、状态页（连携技/受击手柄/词条对比）完整，具备面试技术说服力 | 只有静态孤立页面，缺少状态反馈或 UMG 工程规范板 |
